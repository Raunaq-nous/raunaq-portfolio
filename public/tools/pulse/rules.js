// The same checks as backend/agents/validator.py, word for word, so they run on every keystroke.
export const WORDS = [['\\b(obviously|clearly|of course)\\b', 'tells people the answer', 'Leading'], ['\\b(should|must|have to)\\b', 'tells people what is right', 'Pushing'], ['\\b(amazing|terrible|awful)\\b', 'has the opinion built in', 'Loaded']];
export const PRIVATE = ['\\b(social security|ssn|credit card)\\b', '\\b(full name|home address)\\b'];
export const LIMITS = { same: 0.9, min: 3, over: 1.2 };
// Python's difflib ratio.
export const alike = (a, b) => { const f = (a0, a1, b0, b1) => { let n = 0, x = a0, y = b0, row = {}; for (let i = a0; i < a1; i++) { const r = {}; for (let j = b0; j < b1; j++) if (a[i] === b[j]) { const k = (r[j] = (row[j - 1] || 0) + 1); if (k > n) { n = k; x = i - k + 1; y = j - k + 1; } } row = r; } return n ? n + f(a0, x, b0, y) + f(x + n, a1, y + n, b1) : 0; }; return a.length + b.length ? (2 * f(0, a.length, 0, b.length)) / (a.length + b.length) : 1; };
export const flags = (q, all = []) => { const o = [], t = q.text; for (const [re, why, kind] of WORDS) for (const m of t.matchAll(new RegExp(re, 'gi'))) o.push({ kind, at: m.index, word: m[0], why: `“${m[0]}” ${why}.` }); for (const re of PRIVATE) for (const m of t.matchAll(new RegExp(re, 'gi'))) o.push({ kind: 'Private', at: m.index, word: m[0], why: `“${m[0]}” is private. You cannot ask this without safeguards.`, stop: true });
  const twin = all.find((x) => x.id !== q.id && all.indexOf(x) < all.indexOf(q) && alike(x.text, t) >= LIMITS.same); if (twin) o.push({ kind: 'Repeat', at: 0, word: '', why: `You already asked this in question ${all.indexOf(twin) + 1}.`, twin: twin.id }); return o; };
export const parts = (t, fl) => { const o = []; let i = 0; [...fl].filter((f) => f.word).sort((a, b) => a.at - b.at).forEach((f) => { if (f.at < i) return; o.push([t.slice(i, f.at)], [f.word, f]); i = f.at + f.word.length; }); o.push([t.slice(i)]); return o; };
// How far the answer may be from the truth, 19 times in 20, when n of N people reply.
export const error = (n, N) => 1.96 * Math.sqrt((0.25 / n) * Math.max(0, (N - n) / Math.max(1, N - 1)));
export const SECS = { Scale: 8, Choice: 10, 'Choose any': 12, Recommend: 8, 'Open answer': 35, Price: 25, 'Best and worst': 30 };
