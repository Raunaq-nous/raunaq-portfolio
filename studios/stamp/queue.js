// Why a five minute question takes three weeks. A busy desk makes a queue, and the queue is the wait.
const DAY = 480, AGAIN = [0.12, 0.02]; // minutes in a working day; how many requests come back because something was wrong
export const busy = (d, k) => (d.day * (1 + AGAIN[k]) * (k ? d.now : d.old)) / DAY;
export const waits = (d, k) => { const r = busy(d, k), t = (k ? d.now : d.old) / DAY; return (r / (1 - r)) * t; }; // days, one desk, everyday ups and downs
export const pile = (d, k) => d.day * (1 + AGAIN[k]) * waits(d, k); // Little: how many wait = how many come in a day × how long they wait
export const trip = (c, k) => { let t = c.gather[k]; const S = [{ n: 'Papers', a: 0, b: t }]; for (const d of c.desks) { const w = waits(d, k), z = (k ? d.now : d.old) / DAY; S.push({ n: d.n, who: d.who, a: t, b: t + w, c: t + w + z }); t += w + z; } return { S, days: t }; };
export const looked = (c, k) => c.desks.reduce((a, d) => a + (k ? d.now : d.old), 0), DECIDE = 5; // minutes to decide, either way
export const times = (r) => r / (1 - r);
// Three thousand imagined requests, always the same ones.
export const many = (c, k, n = 3000, seed = 7) => { let s = seed; const R = () => ((s = (s * 48271) % 2147483647), s / 2147483647), out = []; for (let i = 0; i < n; i++) { let t = c.gather[k] * (0.7 + 0.6 * R()); for (const d of c.desks) { const r = busy(d, k), z = (k ? d.now : d.old) / DAY; t += z + (R() < r ? (-Math.log(1 - R()) * z) / (1 - r) : 0); } out.push(t); } out.sort((a, b) => a - b); return { half: out[n / 2], nine: out[n * 0.9], all: out }; };
