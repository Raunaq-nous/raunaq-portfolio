import { LATE } from './data/cases.js';
export const over = (r) => r.a / r.b - 1; export const late = (r) => LATE[r.id];
const med = (a) => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
export const summary = (c) => ({ n: c.recs.length, promised: c.recs.reduce((a, r) => a + r.b, 0), cost: c.recs.reduce((a, r) => a + r.a, 0), over: med(c.recs.map(over)), late: med(c.recs.map(late)), kept: c.recs.filter((r) => over(r) <= 0.05 && late(r) <= 3).length });
export const sorted = (c, k = 'over') => c.recs.slice().sort((a, b) => (k === 'n' ? a.n.localeCompare(b.n) : k === 'late' ? late(b) - late(a) : k === 'cost' ? b.a - a.a : over(b) - over(a)));
export const issues = (c) => c.recs.flatMap((r) => r.went.map(([t, kind, v, pub, page], i) => ({ r, t, kind, v, pub, page, code: `${r.id.slice(0, 2).toUpperCase()}${i + 1}` })));
