// node scripts/github-stats.mjs : the contribution calendar GitHub shows on the public profile, turned into the numbers on the home page.
// Runs before every deploy and once a day. If GitHub cannot be read, the last saved file stays.
import fs from 'node:fs';
const user = 'Raunaq-nous', file = 'src/data/github.json', old = JSON.parse(fs.readFileSync(file, 'utf8'));
export function read(html) {
  const tips = Object.fromEntries([...html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*([\d,]+|No) contributions?/g)].map((m) => [m[1], m[2] === 'No' ? 0 : +m[2].replace(/,/g, '')]));
  const days = [...html.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/g)].map(([td]) => { const g = (k) => td.match(new RegExp(`\\b${k}="([^"]*)"`))?.[1]; return { date: g('data-date'), n: tips[g('id')] ?? 0, level: +g('data-level') }; }).sort((a, b) => a.date.localeCompare(b.date));
  const total = +html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1].replace(/,/g, '');
  if (days.length < 300 || !total) throw new Error(`calendar not understood: ${days.length} days, total ${total}`);
  let run = 0, longest = 0; for (const d of days) { run = d.n ? run + 1 : 0; longest = Math.max(longest, run); }
  let current = 0; for (let i = days.length - 1 - (days.at(-1).n ? 0 : 1); i >= 0 && days[i].n; i--) current++; // today may not have started yet
  const best = days.reduce((a, b) => (b.n > a.n ? b : a));
  return { contributions: total, longest, current, active: days.filter((d) => d.n).length, best: { date: best.date, n: best.n }, from: days[0].date, levels: days.map((d) => d.level).join('') };
}
if (process.argv[1]?.endsWith('github-stats.mjs')) try {
  const r = await fetch(`https://github.com/users/${user}/contributions`, { headers: { 'x-requested-with': 'XMLHttpRequest' } }); if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const s = read(await r.text()), u = await fetch(`https://api.github.com/users/${user}`, { headers: process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {} }).then((x) => (x.ok ? x.json() : {}));
  const out = { ...old, ...s, publicRepos: u.public_repos ?? old.publicRepos, read: new Date().toISOString().slice(0, 10) }; fs.writeFileSync(file, JSON.stringify(out) + '\n'); console.log({ ...out, levels: out.levels.length });
} catch (e) { console.log(`::warning::GitHub numbers not refreshed, keeping ${old.read}: ${e.message}`); }
