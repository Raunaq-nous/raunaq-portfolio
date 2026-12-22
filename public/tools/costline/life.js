// The cost of keeping something: amount times price, every year, with prices rising, for as long as you keep it.
export const base = (c) => Object.fromEntries(c.knobs.map((k) => [k[0], k[5]]));
export const amount = (c, l, s = {}) => { const b = base(c), k = { ...b, ...(s.k || {}) }; let q = l.qty, r = l.rate; if (l.k?.includes('cups')) q *= k.cups / b.cups; if (l.k?.includes('price')) r *= k.price; return { q, r }; };
export const inYear = (c, l, y, s) => { const { q, r } = amount(c, l, s); if (l.kind === 'buy') return y === 0 ? q * r : 0; if (y === 0) return 0; if (l.at && y !== l.at) return 0; if (l.every && (y % l.every || y === 0)) return 0; return q * r * (1 + l.grow) ** (y - 1); };
export const flat = (c, l, n, s) => { const { q, r } = amount(c, l, s); if (l.kind === 'buy') return q * r; const t = l.at ? (n >= l.at ? 1 : 0) : l.every ? Math.floor((n - 0.001) / l.every) : n; return q * r * t; };
// Years can be part years, so the ice grows smoothly.
export const upTo = (c, l, n, s) => { let t = inYear(c, l, 0, s); for (let y = 1; y <= Math.ceil(n); y++) { const f = l.at || l.every ? (y < n || (y === n && l.at) ? 1 : 0) : Math.min(1, n - y + 1); t += inYear(c, l, y, s) * f; } return t; };
export const cost = (c, o, n, s) => { const P = { buy: 0, use: 0, care: 0, waste: 0, again: 0, rise: 0, spare: 0 }; for (const l of o.lines) { const f = l.kind === 'buy' ? upTo(c, l, n, s) : amount(c, l, s).q * amount(c, l, s).r * (l.at || l.every ? count(l, n) : n), t = upTo(c, l, n, s); P[l.kind] += f; P.rise += t - f; } P.spare = P.buy * o.spare; const tot = Object.values(P).reduce((a, b) => a + b, 0), back = o.left ? o.lines[0].qty * o.lines[0].rate * o.left ** n * (n > 0 ? 1 : 0) : 0; return { P, tot, back, net: tot - back }; };
const count = (l, n) => { let k = 0; for (let y = 1; y <= Math.ceil(n); y++) if ((l.at ? y === l.at : y % l.every === 0) && (y < n || (y === n && l.at))) k++; return k; };
export const tip = (c, o) => o.lines.filter((l) => l.kind === 'buy').reduce((a, l) => a + l.qty * l.rate, 0);
// The first moment the dear one has cost less in all.
export const cross = (c, s) => { const [a, b] = c.options; for (let m = 1; m <= c.max * 12; m++) if (cost(c, b, m / 12, s).net < cost(c, a, m / 12, s).net) return m; return null; };
export const when = (m) => (m == null ? null : m < 24 ? `${m} month${m > 1 ? 's' : ''}` : `${(m / 12).toFixed(1).replace('.0', '')} years`);
export const money = (c, v) => { const a = Math.abs(v), t = a >= 1e6 ? (a / 1e6).toFixed(2) + 'm' : a >= 1000 ? (Math.round(a / (a < 10000 ? 10 : 100)) * (a < 10000 ? 10 : 100)).toLocaleString('en-GB') : a < 10 ? a.toFixed(2) : Math.round(a).toLocaleString('en-GB'); return (v < 0 ? '−' : '') + c.cur + t; };
