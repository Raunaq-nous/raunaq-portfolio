// Work out where each needle points. Up is normal. The further it leans, the rarer that is among others at the same point.
import { OTHERS } from './data/panel.js';
export const spi = (p) => p.seen / p.plan, earned = (p) => ((p.budget + p.extra) * p.seen) / 100, cpi = (p) => earned(p) / p.spent;
export const forecast = (p) => (p.budget + p.extra) / cpi(p); export const lateWeeks = (p) => p.weeks / spi(p) - p.weeks;
const phi = (z) => 0.5 * (1 + Math.sign(z) * Math.sqrt(1 - Math.exp((-2 * z * z) / Math.PI))), pct = (v, [m, s]) => Math.round(phi((v - m) / s) * 100);
const seed = (p, k) => { let h = k * 97; for (const ch of p.id) h = (h * 31 + ch.charCodeAt(0)) % 997; return 22 + (h % 46); };
export const nine = (p) => [pct(p.plan - p.seen, OTHERS.behind), pct(1 / cpi(p) - 1, OTHERS.spend), pct(p.told - p.seen, OTHERS.tell), pct(p.near, OTHERS.near), pct(p.plan - p.ready, [OTHERS.ready[0] + 4, OTHERS.ready[1] * 1.6]), pct(p.extra / p.budget, [0.03, 0.04]), p.view ? 94 : seed(p, 1), p.view ? 71 : seed(p, 2), p.view ? 83 : seed(p, 3)].map((v) => Math.min(99, Math.max(1, v)));
export const RULES = [['More than 5 points behind the plan', (p) => p.plan - p.seen > 5], ['Will cost 8% more than agreed', (p) => forecast(p) > (p.budget + p.extra) * 1.08], ['Report and photos differ by more than 5', (p) => p.told - p.seen > 5], ['Two or more near misses per thousand hours', (p) => p.near >= 2], ['People far behind the building', (p) => p.plan - p.ready > 20], ['Three of the nine signs are rare', (p) => nine(p).filter((v) => v >= 90).length >= 3]];
export const fired = (p) => RULES.filter((r) => r[1](p)); export const needle = (p) => { const w = nine(p).slice(0, 3), a = ((w.reduce((a, b) => a + b, 0) / 3 - 50) / 50) * 74; return a < 0 ? a * 0.25 : a; };
export const lit = (c) => c.list.filter((p) => fired(p).length >= 3); export const fixes = (p) => p.fix.map(([n, d, k]) => ({ n, days: d, cost: k, worth: d * p.day - k })).sort((a, b) => b.worth - a.worth);
export const money = (c, v, d = 0) => c.cur + v.toLocaleString('en-GB', { maximumFractionDigits: d }) + c.unit;
