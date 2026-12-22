// Add first, then divide. Never the other way round.
const add = (L, i) => L.reduce((a, p) => a + p[i], 0);
export const sum = (parts) => { const plan = add(parts, 1), done = add(parts, 2), spent = add(parts, 3), whole = add(parts, 4); return { plan, done, spent, whole, i: done / plan, c: done / spent, end: whole / (done / spent) }; };
export const everything = (c) => sum(c.list.flatMap((p) => p.parts)), mean = (c) => c.list.reduce((a, p) => a + sum(p.parts).i, 0) / c.list.length;
export const RED = 0.9, bad = (p) => sum(p.parts).i < RED, worst = (p) => [...p.parts].sort((a, b) => a[2] / a[1] - b[2] / b[1])[0], reds = (c) => c.list.filter(bad), H = (v) => Math.round(v * 100);
// Two crates: a small one that is late and a big one that is on time.
export const pair = (a, b, C = 1000, D = 1000) => ({ right: (b + D) / (a + C), wrong: (b / a + D / C) / 2 });
// A job planned for 10 months that will take 12. pv and ev follow the same S shape.
const S = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
export const late = (m, plan = 10, real = 12) => { const ev = S(m / real), pv = S(m / plan); return { ev, pv, work: pv ? ev / pv : 1, time: m ? ((m / real) * plan) / m : 1 }; };
