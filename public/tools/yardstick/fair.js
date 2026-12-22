// Making a comparison fair: the same size, money, year and place. The place factor is 60% wages and 40% materials.
import { INDEX, FX } from './data/jobs.js';
export const FIX = [['size', 'Same size'], ['year', 'Same year'], ['money', 'Same money'], ['place', 'Same place']];
export const factor = (c, p, k) => ({ size: c.size / p.size, year: INDEX[c.year] / INDEX[p.year], money: FX[p.cur] / FX[c.cur], place: 0.6 * p.wage + 0.4 * p.mat })[k];
export const value = (c, p, f = {}) => FIX.reduce((v, [k]) => v * factor(c, p, k) ** (f[k] === true ? 1 : f[k] || 0), p.raw);
export const ALL = { size: true, year: true, money: true, place: true };
export const pct = (v, q) => { const a = [...v].sort((x, y) => x - y), i = (a.length - 1) * q, l = Math.floor(i); return a[l] + (a[Math.min(a.length - 1, l + 1)] - a[l]) * (i - l); };
export const rank = (c, f) => c.peers.filter((p) => value(c, p, f) > c.mine).length + 1;
export const odd = (c) => c.parts.filter((x) => x.mine > Math.max(...x.them)), off = (c) => odd(c).reduce((a, x) => a + x.mine - pct(x.them, 0.5), 0);
// Halves go to the even number, as Python does.
const even = (v) => { const f = Math.floor(v), d = v - f; return Math.abs(d - 0.5) < 1e-9 ? f + (f % 2) : Math.round(v); };
const TIER = { regulator: 90, utility: 90, government: 90, academic: 90, public_filing: 80, oem: 70, epc: 70, media_reputable: 60, media: 50, blog: 40 };
// How far to trust a source, out of 100: who says so, can you trace it, does it agree, is it independent.
export const trust = ([, org, date, author, table]) => { const prov = TIER[org] ?? 50, tr = Math.max(0, Math.min(100, 70 + (table ? 10 : 0) - (date ? 0 : 15) - (author || ['regulator', 'utility', 'government'].includes(org) ? 0 : 10))); return Math.max(0, Math.min(100, even(0.35 * prov + 0.35 * tr + 0.2 * 70 + 0.1 * 70))); };
export const m = (c, v, d = 1) => (v < 0 ? '−' : '') + c.cur + Math.abs(v).toFixed(Math.abs(v) < 1 ? 2 : d) + 'm', nth = (n) => ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'][n];
