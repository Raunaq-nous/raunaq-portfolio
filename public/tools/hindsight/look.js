// Which notes belong to the moment you are at, and which past jobs did a thing and how they went.
export const moment = (c, d) => { let k = 0; for (let i = 0; i < c.moments.length; i++) if (d <= c.moments[i][1]) k = i; return k; };
export const inGlass = (c, d) => { const k = moment(c, d); return c.notes.filter((n) => n.at === k).sort((a, b) => b.cost - a.cost); };
const stem = (w) => w.toLowerCase().replace(/[^a-z]/g, '').replace(/(ing|ies|ed|es|s)$/, '');
export const find = (c, q) => { const W = q.split(/\s+/).map(stem).filter((w) => w.length > 2); if (!W.length) return []; return c.notes.map((n) => { const T = `${n.t} ${n.say} ${n.words}`.split(/\s+/).map(stem), hit = W.filter((w) => T.some((t) => t === w || (w.length > 3 && t.startsWith(w)))).length; return { n, score: Math.round((hit / W.length) * 100) }; }).filter((r) => r.score).sort((a, b) => b.score - a.score || b.n.cost - a.n.cost); };
export const habits = (c) => c.habits.map(([n, did]) => { const av = (v) => { const L = c.over.filter((_, i) => did[i] === v); return L.length ? L.reduce((a, b) => a + b, 0) / L.length : null; }, yes = av(1), no = av(0); return { n, did, yes, no, gap: no - yes, count: did.filter(Boolean).length }; }).sort((a, b) => b.gap - a.gap);
export const total = (c) => c.notes.reduce((a, n) => a + n.cost, 0);
export const money = (c, v) => c.cur + Math.round(v).toLocaleString('en-GB');
