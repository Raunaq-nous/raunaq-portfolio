// The outside view: look at how the others ended, and read yours off that.
import { past, FORECASTS } from './data/plans.js';
const memo = new Map(); export const refs = (c) => memo.get(c.id) || (memo.set(c.id, past(c)), memo.get(c.id));
export const q = (a, p) => { const s = a.slice().sort((x, y) => x - y), i = p * (s.length - 1), k = Math.floor(i); return s[k] + ((s[k + 1] ?? s[k]) - s[k]) * (i - k); };
// A difference only counts when enough of the others had it. The fewer there are, the less it moves the answer.
export const trait = (c, id, key) => { const R = refs(c), A = R.filter((r) => r.t[id]).map((r) => r[key]), n = A.length, enough = n >= 10 && R.length - n >= 10; return { n, enough, f: enough ? Math.exp(Math.log(q(A, 0.5) / q(R.map((r) => r[key]), 0.5)) * (n / (n + 10))) : 1 }; };
export const factor = (c, mine, key) => c.traits.reduce((a, [id]) => a * (mine?.[id] ? trait(c, id, key).f : 1), 1);
export const outcomes = (c, s, key = 'w') => { const f = factor(c, s.mine, key), base = key === 'w' ? c.weeks : c.cost; return refs(c).map((r) => ({ r, v: r[key] * f * base })).sort((a, b) => a.v - b.v); };
export const say = (c, s, p, key = 'w') => q(outcomes(c, s, key).map((o) => o.v), p);
export const chance = (c, s, v, key = 'w') => outcomes(c, s, key).filter((o) => o.v <= v + 1e-9).length / 60;
// Your own list of worries, added up properly: every mix of them, with its chance.
export const inside = (c, key = 'w') => { let P = [[key === 'w' ? c.weeks : c.cost, 1]]; for (const [, p, w, m] of c.list) P = P.flatMap(([v, k]) => [[v, k * (1 - p)], [v + (key === 'w' ? w : m), k * p]]); P.sort((a, b) => a[0] - b[0]); return P; };
export const insideAt = (c, p, key) => { let a = 0; for (const [v, k] of inside(c, key)) { a += k; if (a >= p - 1e-9) return v; } return 0; };
export const landed = (p) => FORECASTS.filter((f) => f <= p).length;
export const WEEK = 7 * 864e5; export const day = (t) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
export const startBy = (c, s, p) => c.due[0] - Math.ceil(say(c, s, p)) * WEEK;
export const show = (c, v, key) => (key === 'm' ? c.cur + (Math.round(v / 100) * 100).toLocaleString('en-GB') : `${Math.ceil(v - 0.05)} weeks`);
