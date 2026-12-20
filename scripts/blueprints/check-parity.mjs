#!/usr/bin/env node
// Content parity: every "###" heading, every table row, every formula block and every number token
// of each Part C chapter must appear in that blueprint's rendered page.
// Usage: node scripts/blueprints/check-parity.mjs <out-dir> [pack]
//   Run against an internal build (BLUEPRINTS_INTERNAL=1) for full parity. Against the public build,
//   passages withheld for review are reported separately instead of counted as missing.
import fs from 'node:fs';
const OUT = process.argv[2] || 'out';
const PACK = process.argv[3] || '.blueprints-pack/BLUEPRINTS_BUILD_PACK.md';
const STORE = '.blueprints-pack/internal';
// each blueprint lives on its build's page
const BUILD_OF = { learning: 'hyper-personalized-learning', career: 'career-os', prediction: 'hitman', records: 'bhoomi-setu', portfolio: 'portfolio-dashboard', workplan: 't-minus', approvals: 'approval-workflow-agents', value: 'cartograph', opportunity: 'opportunity-map', simulator: 'risk-analysis', readiness: 'readiness-checker', twin: 'generative-scheduler', benchmark: 'precedent', cost: 'costline' };

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const mdText = (s) =>
  norm(
    s
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/\\([*_|#\\])/g, (_, c) => `\u0000${c.charCodeAt(0)}\u0000`)
      .replace(/!?\[([^\]]*)\]\((?:[^()\s]|\((?:[^()\s])*\))*\)/g, '$1')
      .replace(/\*\*|__/g, '')
      .replace(/(^|[^\w*])\*([^*\s][^*]*?)\*(?=[^\w*]|$)/g, '$1$2')
      .replace(/`/g, '')
      .replace(/\u0000(\d+)\u0000/g, (_, n) => String.fromCharCode(Number(n))),
  );
const numbers = (s) => s.match(/\d+(?:[.,]\d+)*(?:%|×)?/g) || [];

const pack = fs.readFileSync(PACK, 'utf8').split('\n');
const chapters = [];
pack.forEach((l, i) => {
  const m = l.match(/^## (\d+)\. (.+) \{#([\w-]+)\}$/);
  if (m) {
    const end = pack.findIndex((x, k) => k > i && x === '---');
    chapters.push({ slug: m[3], title: m[2], md: pack.slice(i, end).join('\n') });
  }
});
const withheldIds = fs.existsSync(`${STORE}/manifest.json`) ? JSON.parse(fs.readFileSync(`${STORE}/manifest.json`, 'utf8')) : [];

const HOME = JSON.parse(fs.readFileSync(`${OUT}/home-data.json`, 'utf8'));
let failures = 0;
const rows = [];
for (const ch of chapters) {
  // The blueprint as the home page shows it inside the build's room (from home-data.json).
  const b = HOME.builds.find((x) => x.slug === BUILD_OF[ch.slug]).blueprint;
  const art = b.preamble + b.sections.map((x) => `<h4>${x.title}</h4>${x.html}`).join('');
  const formulas = [...art.matchAll(/<pre class="bp-formula"[^>]*><code>([\s\S]*?)<\/code><\/pre>/g)].map((m) => norm(decode(m[1])));
  const visible = norm(decode(art.replace(/<div class="bp-gap-role"[\s\S]*?<\/div>/g, ' ').replace(/<\/?(?:a|em|strong|code|span|sup|sub|b|i)(?:\s[^>]*)?>/g, '').replace(/<[^>]+>/g, ' ')));
  const isPublic = visible.includes('Security specifics withheld pending review.');
  // passages withheld in this (public) build are taken out of the expectation and listed
  let md = ch.md;
  let withheld = 0;
  if (isPublic) {
    for (const w of withheldIds.filter((x) => x.slug === ch.slug)) {
      const frag = fs.readFileSync(`${STORE}/${w.id}.md`, 'utf8').replace(/\n$/, '');
      if (md.includes(frag)) {
        md = md.replace(frag, '');
        withheld++;
      }
    }
  }
  const lines = md.split('\n');
  const prose = md.replace(/^(\s*)\d+\. /gm, '$1');
  const headings = lines.filter((l) => l.startsWith('### ')).map((l) => mdText(l.slice(4)));
  const tableRows = lines
    .filter((l) => /^\|.*\|$/.test(l) && !/^\|[\s|:-]+\|$/.test(l) && !/^\|\s*View\s*\|\s*Gap\s*\|\s*Fix\s*\|$/.test(l))
    .map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
  const inGaps = (() => {
    const s = lines.findIndex((l) => l === '### Open gaps and fixes');
    const e = lines.findIndex((l, k) => k > s && l.startsWith('<!-- views:'));
    return new Set(lines.slice(s, e).filter((l) => l.startsWith('|')));
  })();
  const fences = md.match(/```text\n([\s\S]*?)```/g) || [];
  const expectFormulas = fences.map((f) => norm(f.replace(/^```text\n/, '').replace(/```$/, '')));

  const hFound = headings.filter((h) => visible.includes(h)).length;
  let rFound = 0;
  const missingRows = [];
  for (const cells of tableRows) {
    const raw = '|' + cells.join('|') + '|';
    let check = cells;
    // the View column of "Open gaps and fixes" is renderer data, never displayed
    if ([...inGaps].some((g) => g.replace(/\s/g, '') === raw.replace(/\s/g, ''))) check = cells.slice(1);
    const ok = check.every((c) => !mdText(c) || visible.includes(mdText(c)));
    if (ok) rFound++;
    else missingRows.push(check.map(mdText).find((c) => c && !visible.includes(c)));
  }
  const fFound = expectFormulas.filter((f) => formulas.includes(f)).length;
  const textOnly = mdText(prose.replace(/```text\n[\s\S]*?```/g, ' ').replace(/^\|\s*View\s*\|\s*Gap\s*\|\s*Fix\s*\|$/gm, '').replace(/^\| (?:product|ai|architecture|deployment) \|/gm, '|'));
  const expNums = numbers(textOnly + ' ' + expectFormulas.join(' '));
  const gotNums = numbers(visible + ' ' + formulas.join(' '));
  const pool = new Map();
  for (const n of gotNums) pool.set(n, (pool.get(n) || 0) + 1);
  let nFound = 0;
  const missingNums = [];
  for (const n of expNums) {
    const k = pool.get(n) || 0;
    if (k > 0) {
      nFound++;
      pool.set(n, k - 1);
    } else missingNums.push(n);
  }
  const ok = hFound === headings.length && rFound === tableRows.length && fFound === expectFormulas.length && nFound === expNums.length;
  if (!ok) failures++;
  rows.push({ slug: ch.slug, title: ch.title, headings: [headings.length, hFound], rows: [tableRows.length, rFound], formulas: [expectFormulas.length, fFound], numbers: [expNums.length, nFound], withheld, ok, missingRows: missingRows.slice(0, 3), missingNums: missingNums.slice(0, 8) });
}
const pad = (s, n) => String(s).padEnd(n);
console.log(pad('blueprint', 30) + pad('### headings', 14) + pad('table rows', 12) + pad('formulas', 10) + pad('numbers', 12) + 'withheld');
for (const r of rows) {
  const f = ([a, b]) => `${a}/${b}`;
  console.log(pad(r.title, 30) + pad(f(r.headings), 14) + pad(f(r.rows), 12) + pad(f(r.formulas), 10) + pad(f(r.numbers), 12) + r.withheld + (r.ok ? '' : '  MISMATCH'));
  if (!r.ok) console.log('   missing rows:', r.missingRows, ' missing numbers:', r.missingNums);
}
fs.writeFileSync(`.blueprints-pack/parity-${OUT.replace(/\W/g, '_')}.json`, JSON.stringify(rows, null, 1));
console.log(failures ? `${failures} blueprint(s) do not match` : 'every blueprint matches: expected counts equal found counts');
process.exit(failures ? 1 : 0);
