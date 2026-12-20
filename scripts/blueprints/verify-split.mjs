#!/usr/bin/env node
// Proves the content files are a byte-exact split of the pack: strips front matter, puts the
// internal passages back from the git-ignored store, and compares with the pack's own slices.
// Usage: node scripts/blueprints/verify-split.mjs [pack]
import fs from 'node:fs';
const PACK = process.argv[2] || '.blueprints-pack/BLUEPRINTS_BUILD_PACK.md';
const STORE = '.blueprints-pack/internal';
const pack = fs.readFileSync(PACK, 'utf8').split('\n');
const strip = (s) => s.replace(/^---\n[\s\S]*?\n---\n/, '');
const restore = (s) =>
  s
    .replace(/^\| <!-- visibility: internal id=([\w-]+) --><!-- \/visibility --> \|[ |]*$/gm, (_, id) => fs.readFileSync(`${STORE}/${id}.md`, 'utf8').replace(/\n$/, ''))
    .replace(/<!-- visibility: internal id=([\w-]+) -->\n<!-- \/visibility -->/g, (_, id) => fs.readFileSync(`${STORE}/${id}.md`, 'utf8').replace(/\n$/, ''));
const idx = (pred, from = 0) => pack.findIndex((l, i) => i >= from && pred(l));
const sep = (i) => idx((l) => l === '---', i + 1);
const slices = {};
const begin = idx((l) => l.startsWith('<!-- BEGIN BLUEPRINT CONTENT'));
slices._index = pack.slice(begin + 1, sep(begin)).join('\n');
pack.forEach((l, i) => {
  const m = l.match(/^## \d+\. .+ \{#([\w-]+)\}$/);
  if (m) slices[m[1]] = pack.slice(i, sep(i)).join('\n');
});
const d = idx((l) => l.startsWith('## Across all fourteen'));
slices._across = pack.slice(d, idx((l) => l.startsWith('<!-- END BLUEPRINT CONTENT'))).join('\n');
const e = idx((l) => l.startsWith('# Part E:'));
slices._bibliography = pack.slice(e + 1, sep(e)).join('\n');
let bad = 0;
for (const [name, want] of Object.entries(slices)) {
  const got = restore(strip(fs.readFileSync(`content/blueprints/${name}.md`, 'utf8'))).replace(/\n$/, '');
  const ok = got === want;
  if (!ok) bad++;
  console.log(`${ok ? 'identical' : 'DIFFERS  '} ${name} (${want.length} chars)`);
}
console.log(bad ? `${bad} file(s) differ` : 'all content files are byte-exact splits of the pack');
process.exit(bad ? 1 : 0);
