// How likely (signs, each fading as it gets old), how well it fits (your questions, your weights), and the first day it could happen.
export const fades = (d) => Math.pow(0.5, d / 90);
export const likely = (j) => { let no = 1, cut = 0; for (const [, s, d] of j.signs) s > 0 ? (no *= 1 - s * fades(d)) : (cut += -s * fades(d)); return Math.max(0, 1 - no - cut); };
export const fit = (c, j, w = c.ask.map((a) => a[1])) => { const T = w.reduce((a, b) => a + b, 0) || 1; return j.fit.reduce((a, f, i) => a + f * w[i], 0) / T; };
export const score = (c, j, w) => Math.round(likely(j) * 40 + fit(c, j, w) * 6);
export const ranked = (c, w) => c.jars.map((j) => ({ j, s: score(c, j, w), l: likely(j), f: fit(c, j, w) })).sort((a, b) => b.s - a.s);
// Needs run side by side, except the last one, which waits for all the others.
export const first = (j) => { const side = j.needs.filter((n) => !n[3]), last = j.needs.filter((n) => n[3]), gate = side.slice().sort((a, b) => b[1] - a[1])[0]; return { gate, days: gate[1] + last.reduce((a, n) => a + n[1], 0), next: side.slice().sort((a, b) => b[1] - a[1])[1] }; };
export const stage = (s) => (s >= 70 ? 4 : s >= 57 ? 3 : s >= 52 ? 2 : s >= 44 ? 1 : 0);
export const when = (days) => new Date(Date.UTC(2026, 0, 12) + days * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
