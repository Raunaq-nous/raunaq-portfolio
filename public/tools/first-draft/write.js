// How close two sentences are, by the words they share. Common words count for nothing.
const STOP = new Set('a an and are as at be by can do each every for from have how in is it no not of on one or our so that the their there they this to us we what when where who will with you your must they’ll than then only'.split(' '));
const bag = (t) => { const b = {}; for (const w of t.toLowerCase().match(/[a-zà-ÿ0-9.%]+/g) || []) { const x = w.replace(/\.$/, '').replace(/(ing|ed|es|s)$/, ''); if (!STOP.has(w) && x.length > 1) b[x] = (b[x] || 0) + 1; } return b; };
export const close = (a, b) => { const A = bag(a), B = bag(b); let d = 0, x = 0, y = 0; for (const k in A) { d += A[k] * (B[k] || 0); x += A[k] ** 2; } for (const k in B) y += B[k] ** 2; return x && y ? d / Math.sqrt(x * y) : 0; };
export const paras = (c, s) => [...c.draft, ...s.added.map((id) => c.fill[id])];
export const body = (d, s) => s.text[d.id] ?? (s.brief.includes(d.id) ? d.brief : d.text);
export const answered = (c, s, id) => paras(c, s).find((d) => d.asks.includes(id));
export const missing = (c, s) => c.asks.filter((a) => !answered(c, s, a.id));
export const words = (c, s) => paras(c, s).reduce((a, d) => a + body(d, s).split(/\s+/).length, 0);
export const ranked = (c, a) => c.past.map((p) => ({ p, v: close(a.text, p.q) })).sort((x, y) => y.v - x.v);
