#!/usr/bin/env node
// Splits the blueprints build pack into content files, mechanically. Nothing is retyped: every
// output line is copied from the pack. Passages listed in the (git-ignored) internal spec are moved
// into the git-ignored internal store and replaced by visibility markers, because this repository is
// public and those passages must not be published until released.
//
// Usage: node scripts/blueprints/split-pack.mjs [pack] [internal-spec]
//   defaults: .blueprints-pack/BLUEPRINTS_BUILD_PACK.md  .blueprints-pack/internal-spec.json
import fs from 'node:fs';
import path from 'node:path';

const PACK = process.argv[2] || '.blueprints-pack/BLUEPRINTS_BUILD_PACK.md';
const SPEC = process.argv[3] || '.blueprints-pack/internal-spec.json';
const OUT = 'content/blueprints';
const STORE = '.blueprints-pack/internal';

const lines = fs.readFileSync(PACK, 'utf8').split('\n');
const spec = fs.existsSync(SPEC) ? JSON.parse(fs.readFileSync(SPEC, 'utf8')) : [];
const find = (pred, from = 0) => {
  for (let i = from; i < lines.length; i++) if (pred(lines[i], i)) return i;
  return -1;
};
const sepAfter = (i) => find((l) => l === '---', i + 1);
const q = (s) => JSON.stringify(s);

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(STORE, { recursive: true });

// ---- Part B: from the line after the BEGIN marker to the line before the next separator
const begin = find((l) => l.startsWith('<!-- BEGIN BLUEPRINT CONTENT'));
const partC = find((l) => l.startsWith('# Part C:'));
const bEnd = sepAfter(begin);
const partB = lines.slice(begin + 1, bEnd).join('\n');
fs.writeFileSync(path.join(OUT, '_index.md'), `---\nslug: "index"\ntitle: "Fourteen AI tools, rebuilt as blueprints"\n---\n${partB}\n`);

// ---- Part C: one file per chapter, from its "## N." heading to the line before the next separator
const internal = [];
const chapters = [];
let i = partC;
while (true) {
  const h = find((l) => /^## \d+\. /.test(l), i + 1);
  if (h < 0 || h > find((l) => l.startsWith('# Part D:'))) break;
  const end = sepAfter(h);
  const body = lines.slice(h, end);
  const m = body[0].match(/^## (\d+)\. (.+?) \{#([\w-]+)\}$/);
  if (!m) throw new Error('Unexpected chapter heading: ' + body[0]);
  const [, order, title, slug] = m;
  const hl = body.find((l) => l.startsWith('> **Headline:**'));
  const headline = hl.replace('> **Headline:**', '').trim();
  const overview = {};
  for (const key of ['Problem', 'Users', 'Maths', 'Stack', 'Runs in', 'Maturity']) {
    const row = body.find((l) => l.startsWith(`| ${key} |`));
    if (!row) throw new Error(`${slug}: overview row ${key} missing`);
    overview[key] = row.slice(`| ${key} |`.length).replace(/\|\s*$/, '').trim();
  }
  // internal passages
  let text = body.slice();
  const mine = spec.filter((s) => s.slug === slug);
  let n = 0;
  for (const s of mine) {
    const sh = text.findIndex((l) => l === `### ${s.section}`);
    if (sh < 0) throw new Error(`${slug}: section ${s.section} not found`);
    let se = text.findIndex((l, k) => k > sh && (l.startsWith('### ') || l.startsWith('<!-- views:')));
    if (se < 0) se = text.length;
    const id = `${slug}-${++n}`;
    const open = `<!-- visibility: internal id=${id} -->`;
    const close = '<!-- /visibility -->';
    let a;
    let b;
    if (s.kind === 'section') {
      a = sh + 1;
      while (a < se && text[a] === '') a++;
      b = se;
      while (b > a && text[b - 1] === '') b--;
    } else {
      a = text.findIndex((l, k) => k > sh && k < se && l.startsWith(s.prefix));
      if (a < 0) throw new Error(`${slug}: passage not found: ${s.kind} in ${s.section}`);
      b = a + 1;
      if (s.kind !== 'row') while (b < se && text[b] !== '' && !text[b].startsWith('- ') && !text[b].startsWith('|')) b++;
    }
    const passage = text.slice(a, b);
    fs.writeFileSync(path.join(STORE, `${id}.md`), passage.join('\n') + '\n');
    let replacement;
    if (s.kind === 'row') {
      const cols = (passage[0].match(/\|/g) || []).length - 1;
      replacement = [`| ${open}${close} |` + ' |'.repeat(cols - 1)];
    } else {
      replacement = [open, close];
    }
    text.splice(a, b - a, ...replacement);
    internal.push({ id, slug, title, section: s.section, kind: s.kind, lines: passage.length });
  }
  const fm = [
    '---',
    `slug: ${q(slug)}`,
    `title: ${q(title)}`,
    `order: ${Number(order)}`,
    `headline: ${q(headline)}`,
    'overview:',
    ...Object.entries(overview).map(([k, v]) => `  ${q(k)}: ${q(v)}`),
    '---',
  ];
  fs.writeFileSync(path.join(OUT, `${slug}.md`), fm.join('\n') + '\n' + text.join('\n') + '\n');
  chapters.push({ order: Number(order), slug, title, lines: body.length, internal: mine.length });
  i = end;
}

// ---- Part D: from "## Across all fourteen" to the line before the END marker
const dStart = find((l) => l.startsWith('## Across all fourteen'));
const dEnd = find((l) => l.startsWith('<!-- END BLUEPRINT CONTENT'));
fs.writeFileSync(path.join(OUT, '_across.md'), `---\nslug: "across"\ntitle: "Across all fourteen"\n---\n${lines.slice(dStart, dEnd).join('\n')}\n`);

// ---- Part E: from the line after "# Part E: Bibliography" to the line before the next separator
const eStart = find((l) => l.startsWith('# Part E:'));
const eEnd = sepAfter(eStart);
fs.writeFileSync(path.join(OUT, '_bibliography.md'), `---\nslug: "bibliography"\ntitle: "Bibliography"\n---\n${lines.slice(eStart + 1, eEnd).join('\n')}\n`);

fs.writeFileSync(path.join(STORE, 'manifest.json'), JSON.stringify(internal, null, 1));
console.log(`chapters: ${chapters.length}`);
for (const c of chapters) console.log(`  ${String(c.order).padStart(2)} ${c.slug.padEnd(12)} ${c.lines} lines, ${c.internal} internal passages`);
console.log(`internal passages: ${internal.length} (stored in ${STORE}, not committed)`);
