// How much do you know after a try of this size? Every try takes away part of the doubt that is left.
import { WAYS } from './data/shelf.js';
export const inside = (c, d) => c.tries.filter((t) => t[1] <= d); export const know = (c, d) => 1 - inside(c, d).reduce((a, t) => a * (1 - t[3]), 1); export const cost = (c, d) => inside(c, d).reduce((a, t) => a + t[2], 0); export const ENOUGH = 0.75;
export const right = (c) => { for (let d = 1; d <= 30; d++) if (know(c, d) >= ENOUGH) return d; return 30; };
export const match = (text) => { const T = text.toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/); return WAYS.map((w) => ({ w, hits: w.words.filter((x) => T.includes(x)) })).filter((m) => m.hits.length).sort((a, b) => b.hits.length - a.hits.length).slice(0, 3); };
export const R = (d) => Math.min(430, 60 * Math.sqrt(d)); export const money = (c, v) => (v ? c.cur + v.toLocaleString('en-GB') : 'nothing');
export const days = (d) => (d < 14 ? `${d} days` : d % 7 === 0 || d > 60 ? (d > 60 ? `${Math.round(d / 30)} months` : `${d / 7} weeks`) : `${d} days`);
