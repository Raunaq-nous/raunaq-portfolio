// How a sentence fades. S is the number of days until you would still know it nine times out of ten.
export const R = (t, S) => (1 + (19 / 81) * (Math.max(0, t) / S)) ** -0.5;
export const wait = (S, r = 0.9) => (81 / 19) * S * (r ** -2 - 1);
export const grow = (S, r) => S * (1 + 1.4 * (1 + 4 * (1 - r))), slip = (S) => Math.max(1, S * 0.4); // a simple stand-in for a full scheduler
export const mem = (p, log = [], day) => { let S = p.s, at = 0, n = 0; for (const [id, d, ok] of log) if (id === p.id && d <= day) { const r = R(d - at, S); S = ok ? grow(S, r) : slip(S); at = d; n++; } const r = R(day - at, S); return { S, at, n, r, next: at + Math.max(1, Math.round(wait(S))), due: day >= at + Math.max(1, Math.round(wait(S))) }; };
export const all = (c, log, day) => c.page.map((p) => ({ ...p, ...mem(p, log, day) }));
// Answer everything on the day it is asked, up to a last day.
export const good = (c, last) => { const log = []; for (let d = 1; d <= last; d++) for (const p of all(c, log, d)) if (p.due) log.push([p.id, d, 1]); return log; };
export const ink = (r) => Math.max(0.07, Math.min(1, (r - 0.62) / 0.33));
