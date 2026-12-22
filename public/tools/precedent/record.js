// Only cards that were checked are counted. Everything is per person, so big and small can stand together.
import { cards } from './data/record.js';
const memo = new Map(); export const all = (c) => memo.get(c.id) || (memo.set(c.id, cards(c)), memo.get(c.id)); export const rec = (c) => all(c).filter((k) => k.checked);
export const mid = (a, p = 0.5) => { const s = a.slice().sort((x, y) => x - y), i = p * (s.length - 1), k = Math.floor(i); return s[k] + ((s[k + 1] ?? s[k]) - s[k]) * (i - k); };
export const today = (k) => 1.028 ** (2025 - k.year);
export const each = (c) => rec(c).map((k) => ({ k, v: (k.paid / k.n) * today(k) })).sort((a, b) => a.v - b.v);
// Something is missing when more than half of the others paid for it.
export const gaps = (c) => { const R = rec(c); return c.gaps.map(([name, , , per], i) => { const H = R.filter((k) => k.extra[i]); return { i, name, n: H.length, of: R.length, cost: H.length ? Math.round((mid(H.map((k) => (k.extra[i] * today(k)) / (per ? k.n : 1))) * (per ? c.n : 1)) / 10) * 10 : 0, miss: H.length > R.length / 2, who: H.map((k) => k.i) }; }).sort((a, b) => b.n - a.n); };
export const missing = (c) => gaps(c).filter((g) => g.miss); export const whole = (c) => c.total + missing(c).reduce((a, g) => a + g.cost, 0);
export const shares = (c) => c.parts.map(([name, mine], i) => { const S = rec(c).map((k) => k.parts[i] / k.parts.reduce((a, b) => a + b, 0)); return { name, mine, lo: mid(S, 0.1), hi: mid(S, 0.9), m: mid(S), S }; });
export const practice = (c) => { const R = rec(c); return c.does.map(([name], i) => { const a = R.filter((k) => k.did[i]), b = R.filter((k) => !k.did[i]), A = mid(a.map((k) => k.paid / k.planned - 1)), B = mid(b.map((k) => k.paid / k.planned - 1)); return { name, n: a.length, a: A, b: B, counts: B - A > 0.03 }; }); };
export const money = (c, v) => c.cur + (v < 1000 ? Math.round(v) : Math.round(v / 10) * 10).toLocaleString('en-GB');
