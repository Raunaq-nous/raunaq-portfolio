import { CASES } from './data/books.js'; import * as M from './memory.js';
let bad = 0; const ok = (v, t) => { console.log(v ? 'PASS' : 'FAIL', t); if (!v) bad++; };
ok(Math.abs(M.R(7, 7) - 0.9) < 1e-9, 'after S days you still know it nine times in ten'); ok(Math.abs(M.wait(12) - 12) < 1e-9, 'so the wait for nine in ten is S'); ok(M.grow(5, 0.8) > M.grow(5, 0.95), 'remembering late helps more'); ok(M.slip(5) < 5, 'forgetting shortens the wait');
for (const c of CASES) { const log = M.good(c, 30), a = M.all(c, [], 30), b = M.all(c, log, 30); console.log('  ', c.id, a.map((x) => x.r.toFixed(2)), b.map((x) => x.r.toFixed(2)), log.length, 'questions', c.page.map((p) => log.filter((l) => l[0] === p.id).map((l) => l[1]).join('/'))); ok(b.every((x) => x.r >= 0.88), 'asked on the day, everything is still there after a month'); ok(a.every((x, i) => x.r < b[i].r), 'not asked, it fades'); ok(log.length <= 20, 'at most 20 questions in 30 days'); }
process.exit(bad ? 1 : 0);
