// What it should cost: amount times price for each part, then the builder's own costs and profit on top.
export const part = (p, s = {}) => { const q = s.qty?.[p.id] ?? p.qty, k = s.rate?.[p.id] ?? 1, lo = q * p.lo * k, hi = q * p.hi * k; return { q, k, lo, hi, mid: (lo + hi) / 2, asked: p.asked, mk: [lo * p.mk[0], lo * p.mk[1]] }; };
export const over = (c) => Object.values(c.rate).reduce((a, b) => a + b, 0);
export const total = (c, s) => { const P = c.parts.map((p) => part(p, s)), t = (k) => P.reduce((a, x) => a + x[k], 0), o = over(c); return { lo: t('lo') * (1 + o), hi: t('hi') * (1 + o), mid: t('mid') * (1 + o), other: [t('lo') * o, t('hi') * o], asked: t('asked') + c.askedOther, sub: [t('lo'), t('hi')] }; };
// Outside the fair range by more than a tenth is worth a question.
export const flag = (p, s) => { const x = part(p, s); return x.asked > x.hi * 1.1 ? 'high' : x.asked < x.lo * 0.9 ? 'low' : ''; };
export const odd = (c, s) => c.parts.filter((p) => flag(p, s)).sort((a, b) => Math.abs(part(b, s).asked - part(b, s).mid) - Math.abs(part(a, s).asked - part(a, s).mid));
export const npv = (y, n, r) => (y * (1 - (1 + r) ** -n)) / r;
export const later = (c, s) => { const t = total(c, s), one = (i, b) => c.yearly.reduce((a, y) => a + y[i], 0) + b * c.share[i]; return { year: [one(1, t.lo), one(2, t.hi)], all: [npv(one(1, t.lo), c.years, c.disc), npv(one(2, t.hi), c.years, c.disc)] }; };
export const money = (c, v) => c.cur + Math.round(v).toLocaleString('en-GB'), near = (c, v) => c.cur + (Math.round(v / 100) * 100).toLocaleString('en-GB');
// What the asked price would buy at the top of the fair price.
export const buys = (p, s) => { const x = part(p, s); return x.asked / (p.hi * x.k); };
