// Two invented plans. Each has sixty finished ones to stand next to, made up by the small formula at the bottom.
const D = (y, m, d) => Date.UTC(y, m - 1, d);
export const PLANS = [
  { id: 'kitchen', title: 'A new kitchen', who: 'Starts 5 October', cur: '£', weeks: 6, cost: 18000, start: D(2026, 10, 5), due: [D(2026, 12, 14), 'your mother arrives'], things: 'kitchens', seed: 113, mid: [1.5, 1.27], spread: [0.27, 0.2],
    traits: [['walls', 'A wall is coming down', 0.34, 0.2, 0.12], ['live', 'You will live there during it', 0.55, 0.12, 0.04], ['crew', 'Same builder, done one with you before', 0.27, -0.16, -0.07], ['drawn', 'Everything chosen before day one', 0.4, -0.18, -0.12], ['luck', 'You are very organised', 0.05, 0, 0]], mine: {},
    list: [['Late worktop', 0.3, 2, 300], ['Surprise behind the wall', 0.35, 1.5, 1400], ['You change your mind', 0.4, 1, 900], ['Somebody is ill', 0.2, 1, 0]],
    levels: [['You', 0.5, 'To plan your evenings'], ['Your mother', 0.8, 'She has to book a train'], ['The bank', 0.95, 'It only wants to hear once']], done: [['Measured', 1], ['Layout agreed', 1], ['Units ordered', 0.6], ['Tiles and taps chosen', 0.2], ['Electrics drawn', 0]] },
  { id: 'move', title: 'Moving the office', who: '80 desks, starts 2 February', cur: '£', weeks: 10, cost: 64000, start: D(2026, 2, 2), due: [D(2026, 5, 29), 'the old lease ends'], things: 'office moves', seed: 1195, mid: [1.42, 1.33], spread: [0.3, 0.24],
    traits: [['fit', 'The new place needs building work', 0.45, 0.2, 0.18], ['net', 'New internet line needed', 0.6, 0.12, 0.03], ['split', 'You move in two halves', 0.3, -0.15, 0.03], ['lead', 'One person has the final word', 0.35, -0.17, -0.1], ['luck', 'Your team is unusually good', 0.05, 0, 0]], mine: {},
    list: [['Internet line is late', 0.45, 3, 2500], ['Desks arrive late', 0.3, 2, 0], ['Permit takes longer', 0.25, 3, 1800], ['More power needed', 0.3, 1.5, 6500]],
    levels: [['The team', 0.5, 'To pick a moving day'], ['Your boss', 0.8, 'To stop asking'], ['The landlord', 0.95, 'The lease will not wait']], done: [['Space measured', 1], ['Desk plan agreed', 0.7], ['Movers booked', 0.4], ['Internet ordered', 0.1], ['Power checked', 0]] },
];
const rng = (s) => () => ((s = (s * 48271) % 2147483647) / 2147483647);
const PLACES = ['Ash', 'Beck', 'Cole', 'Dale', 'Elm', 'Ford', 'Glen', 'Hill', 'Isle', 'Jay', 'Kirk', 'Lane', 'Mill', 'Nook', 'Oak', 'Park', 'Quay', 'Row', 'Shaw', 'Vale'], KIND = ['Street', 'Road', 'Lane'];
export const past = (c) => { const r = rng(c.seed * 7919 + 1), g = () => (r() + r() + r() + r() + r() + r() - 3) / 0.7071; return Array.from({ length: 60 }, (_, i) => { const t = {}; let a = 0, b = 0; for (const [id, , sh, w, m] of c.traits) { t[id] = r() < sh ? 1 : 0; a += (t[id] - sh) * w; b += (t[id] - sh) * m; } const z = g(), k = g(); return { name: `${PLACES[i % 20]} ${KIND[(i / 20) | 0]}`, t, w: c.mid[0] * Math.exp(a + z * c.spread[0] * 0.8), m: c.mid[1] * Math.exp(b + (0.6 * z + 0.8 * k) * c.spread[1] * 0.85) }; }); };
// Forty earlier forecasts: what was promised, and where the truth landed inside that forecast (0 is best, 1 is worst).
export const FORECASTS = (() => { const r = rng(4242); return Array.from({ length: 40 }, (_, i) => Math.min(0.995, Math.max(0.005, (i + 0.15 + r() * 1.3) / 40.6))); })();
