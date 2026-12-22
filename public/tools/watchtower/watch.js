// How bright a story is: 60% how sure, 40% how big. The same sum as src/processing/llm_stages.py.
export const big = (c, e) => Math.min(1, (e.usd < c.scale[0] ? 0.2 : e.usd < c.scale[1] ? 0.4 : e.usd < c.scale[2] ? 0.7 : 1) + (e.boost || 0));
export const bright = (c, e) => Math.round((0.6 * e.sure + 0.4 * big(c, e)) * 100) / 100;
export const seen = (c, s) => c.events.filter((e) => !s.off.includes(e.topic));
export const lit = (c, s) => seen(c, s).filter((e) => bright(c, e) >= s.bar).sort((a, b) => bright(c, b) - bright(c, a));
export const total = (c) => c.noise.length + c.events.reduce((a, e) => a + e.told.filter((x) => x[3] < 36).length, 0);
export const usd = (v) => (v >= 1000 ? `$${(v / 1000).toFixed(2).replace(/0$/, '')} billion` : `$${v} million`);
export const ago = (h) => (h < 24 ? `${h} hours ago` : h < 48 ? 'yesterday' : `${Math.round(h / 24)} days ago`);
export const LADDER = [[0, 'Rumour'], [0.2, 'Being considered'], [0.4, 'On file'], [0.6, 'Several sources agree'], [0.8, 'Approved'], [1, 'Happening']];
