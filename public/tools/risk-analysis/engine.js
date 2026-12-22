// Runs the plan thousands of times. Each run rolls every task and every risk, then finds the longest path.
const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const tri = (u, [a, m, b]) => { if (b <= a) return m; const f = (m - a) / (b - a); return u < f ? a + Math.sqrt(u * (b - a) * (m - a)) : b - Math.sqrt((1 - u) * (b - a) * (b - m)); };
export const path = (tasks, D) => { const ef = {}, from = {}; for (const t of tasks) { let s = 0; for (const a of t.after) if (ef[a] > s) { s = ef[a]; from[t.id] = a; } ef[t.id] = s + D[t.id]; } let last = tasks[0].id; for (const t of tasks) if (ef[t.id] > ef[last]) last = t.id; const crit = []; for (let x = last; x; x = from[x]) crit.push(x); return { end: ef[last], ef, crit }; };
const wide = (d, k) => [Math.max(1, d[1] - (d[1] - d[0]) * k), d[1], d[1] + (d[2] - d[1]) * k];
export const STAGES = [['A first idea', 2.2], ['A sketch', 1.6], ['Drawn up', 1.2], ['Quotes in hand', 1]];
export const RUNS = 4000;
export const chance = (r, s) => (s.off.includes(r.id) ? 0 : s.fix.includes(r.id) ? r.fix.p : s.p[r.id] ?? r.p);
const memo = new Map();
export const run = (c, s, { trail = 0, without } = {}) => { const key = JSON.stringify([c.id, s.off, s.fix, s.p, s.stage, trail, without]); if (memo.has(key)) return memo.get(key);
  const k = STAGES[s.stage][1], R = rng(42), T = c.tasks, K = c.risks, ends = [], costs = [], list = [], crit = {}, trails = []; const pr = K.map((r) => (r.id === without ? 0 : chance(r, s))), base = path(T, Object.fromEntries(T.map((t) => [t.id, t.d[1]]))).end, spend = K.reduce((a, r) => a + (s.fix.includes(r.id) && r.id !== without ? r.fix.cost : 0), 0);
  for (let i = 0; i < RUNS; i++) { const D = {}; for (const t of T) D[t.id] = tri(R(), wide(t.d, k)); let money = c.budget * tri(R(), wide(c.spread.map((x) => x * 100), k).map((x) => x / 100)) + spend, add = 0; const xs = i < trail ? [path(T, D).end] : null, hits = [];
    K.forEach((r, j) => { const a = R(), b = R(), m = R(); if (a < pr[j]) { const d = tri(b, r.d); D[r.on] += d; add += d; money += tri(m, r.cost); hits.push(j); } if (xs) xs.push(path(T, D).end); });
    const P = path(T, D); P.crit.forEach((x) => { crit[x] = (crit[x] || 0) + 1; }); ends.push(P.end); list.push(base + add); costs.push(money + Math.max(0, P.end - base) * c.day); if (xs) trails.push({ xs, hits }); }
  const o = { ends, costs, list, base, trails, crit: Object.fromEntries(T.map((t) => [t.id, (crit[t.id] || 0) / RUNS])), S: [...ends].sort((a, b) => a - b), M: [...costs].sort((a, b) => a - b), L: [...list].sort((a, b) => a - b) }; if (memo.size > 200) memo.clear(); memo.set(key, o); return o; };
export const q = (S, p) => S[Math.min(S.length - 1, Math.floor(p * S.length))];
export const by = (S, d) => { let a = 0, b = S.length; while (a < b) { const m = (a + b) >> 1; if (S[m] <= d) a = m + 1; else b = m; } return a / S.length; };
// What each risk is worth: how much the cautious date moves when it is taken away.
export const drivers = (c, s) => { const o = run(c, s); return c.risks.map((r) => { const w = run(c, s, { without: r.id }); return { r, days: q(o.S, 0.8) - q(w.S, 0.8), odds: by(w.S, s.promise) - by(o.S, s.promise), money: q(o.M, 0.8) - q(w.M, 0.8) }; }).sort((a, b) => b.odds - a.odds); };
export const day = (c, n) => { const d = new Date(c.start + 'T12:00:00Z'); let k = Math.max(0, Math.round(n)); while (k > 0) { d.setUTCDate(d.getUTCDate() + 1); if (d.getUTCDay() % 6) k--; } return d; };
export const date = (c, n) => day(c, n).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
export const odds = (p) => { const n = Math.round(p * 10); return p < 0.02 ? 'almost no chance' : p < 0.075 ? '1 in 20' : n === 10 ? (p > 0.985 ? 'almost certain' : 'better than 9 in 10') : `${Math.max(1, n)} in 10`; };
export const health = (c) => { const T = c.tasks, next = new Set(T.flatMap((t) => t.after)); return [['Every task leads somewhere', T.filter((t) => !next.has(t.id)).length === 1], ['Every task waits for something', T.filter((t) => !t.after.length).length === 1], ['No task is longer than 60 days', T.every((t) => t.d[1] <= 60)], ['No task goes round in a circle', T.every((t, i) => t.after.every((a) => T.findIndex((x) => x.id === a) < i))], ['Every risk touches a task', c.risks.every((r) => T.some((t) => t.id === r.on))], ['Every risk has an owner', c.risks.every((r) => r.who)]]; };
