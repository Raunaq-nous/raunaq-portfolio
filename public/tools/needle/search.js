// Finding passages by their words. The server version compares meaning as well; this one needs no key and shows its working.
const STOP = new Set('a an and are as at be been but by can could did do does for from had has have how i if in into is it its me my of on or our over per should so than that the their them there they this to up us was we were what when where which who will with would you your much many quickly really get still there’s say'.split(' '));
export const stem = (w) => w.replace(/’/g, "'").replace(/'s$/, '').replace(/(ations?|ings?|ies|ed|es|s|e|y)$/, (m, _, i) => (i > 2 ? '' : m));
const words = (t) => t.toLowerCase().match(/[a-z0-9£%][a-z0-9'’£%]*/g) || [];
// Reading order, with lines a PDF broke in two put back together.
export const lines = (p) => { const L = p.text.split('\n').filter((x) => x.trim() && x !== 'Body:'); return p.type !== 'pdf' ? L : L.reduce((a, x, i) => (i > 1 && !/[.!?:]$/.test(a.at(-1)) && a.at(-1).length > 55 ? [...a.slice(0, -1), a.at(-1) + ' ' + x] : [...a, x]), []); };
export const place = (p) => (p.page ? `page ${p.page}` : p.slide ? `slide ${p.slide}` : p.sheet ? `sheet “${p.sheet}”` : p.type === 'email' ? 'email' : 'document');
export const read = (q) => { const all = words(q); return { kept: [...new Set(all.filter((w) => !STOP.has(w)))], left: [...new Set(all.filter((w) => STOP.has(w)))] }; };
export const rank = (pages, q) => { const Q = read(q).kept.map(stem), D = pages.map((p) => words(p.file.replace(/\.\w+$/, '') + ' ' + lines(p).join(' ')).map(stem)), avg = D.reduce((a, d) => a + d.length, 0) / D.length || 1;
  const df = (w) => D.filter((d) => d.includes(w)).length;
  return pages.map((p, i) => { const parts = Q.map((w) => { const n = D[i].filter((x) => x === w).length, f = df(w); return n ? Math.log(1 + (D.length - f + 0.5) / (f + 0.5)) * (n * 2.2) / (n + 1.2 * (0.25 + 0.75 * D[i].length / avg)) : 0; }); return { p, i, score: parts.reduce((a, b) => a + b, 0), hits: parts.filter(Boolean).length, parts }; }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score); };
export const best = (p, q) => { const Q = read(q).kept.map(stem); const c = lines(p).slice(p.type === 'email' ? 4 : 0).flatMap((l) => (p.type === 'excel' ? [l] : l.match(/[^.!?]+[.!?]?/g) || [l])).map((s) => s.trim()).filter((s) => s.length > 12); return c.map((s) => [s, new Set(words(s).map(stem).filter((w) => Q.includes(w))).size]).sort((a, b) => b[1] - a[1])[0]?.[0] || lines(p)[0]; };
const same = (a, b) => a.toLowerCase().replace(/[^a-z0-9]/g, '') === b.toLowerCase().replace(/[^a-z0-9]/g, '');
// An answer is a list of claims. Each one holds the exact words it rests on and where they are.
export const answer = (c, q, types = []) => { const ok = (p) => !types.length || types.includes(p.type), pages = c.pages.filter(ok), r = rank(pages, q), k = c.ask.find((x) => same(x.q, q));
  if (k) { const claims = k.claims.map(([text, file, quote, tag]) => ({ text, quote, tag, page: c.pages.findIndex((p) => p.file === file && lines(p).join(' ').includes(quote)) })), kept = claims.filter((x) => ok(c.pages[x.page])); if (kept.length) return { q, written: true, claims: kept, hidden: claims.length - kept.length, rank: r }; }
  const near = r.filter((x) => x.hits >= Math.min(2, read(q).kept.length) && x.score > r[0].score * 0.35).slice(0, 3);
  return { q, written: false, claims: near.map(({ p }) => ({ text: null, quote: best(p, q), page: c.pages.indexOf(p) })), rank: r }; };
export const split = (text, size = 800, over = 200) => { const out = []; for (let i = 0; i < text.length; i += size - over) { out.push(text.slice(i, i + size)); if (i + size >= text.length) break; } return out; };
