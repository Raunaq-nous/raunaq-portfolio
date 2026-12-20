#!/usr/bin/env node
// Shared pages: every line of text in Part B (index), Part D (across) and Part E (bibliography)
// must appear in the shared material the home page shows above the builds (home-data.json). Usage: node scripts/blueprints/check-shared-pages.mjs <out-dir>
import fs from 'node:fs';
const OUT = process.argv[2] || 'out';
const decode = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d))).replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const mdText = (s) => norm(s.replace(/<!--[\s\S]*?-->/g, '').replace(/\\([*_|#\\])/g, (_, c) => `\u0000${c.charCodeAt(0)}\u0000`).replace(/!?\[([^\]]*)\]\((?:[^()\s]|\((?:[^()\s])*\))*\)/g, '$1').replace(/\*\*|__/g, '').replace(/(^|[^\w*])\*([^*\s][^*]*?)\*(?=[^\w*]|$)/g, '$1$2').replace(/`/g, '').replace(/\{#[\w-]+\}/g, '').replace(/^#+ /, '').replace(/^\s*(?:[-*]|\d+\.) /, '').replace(/\u0000(\d+)\u0000/g, (_, n) => String.fromCharCode(Number(n))));
const pages = { _index: 'method', _across: 'across', _bibliography: 'sources' };
const SHARED = JSON.parse(fs.readFileSync(`${OUT}/home-data.json`, 'utf8')).shared;
let bad = 0;
for (const [file, route] of Object.entries(pages)) {
  const md = fs.readFileSync(`content/blueprints/${file}.md`, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '');
  const main = SHARED[route];
  const visible = norm(decode(main.replace(/<\/?(?:a|em|strong|code|span|sup|sub|b|i)(?:\s[^>]*)?>/g, '').replace(/<[^>]+>/g, ' ')));
  const units = [];
  for (const line of md.split('\n')) {
    if (!line.trim() || line === '---' || /^\|[\s|:-]+\|$/.test(line) || line.startsWith('<!--')) continue;
    if (line.startsWith('|')) line.split('|').slice(1, -1).forEach((c) => mdText(c) && units.push(mdText(c)));
    else if (mdText(line)) units.push(mdText(line));
  }
  const missing = units.filter((u) => !visible.includes(u));
  if (missing.length) bad++;
  console.log(`${route}: ${units.length - missing.length}/${units.length} text units present${missing.length ? '  MISSING: ' + JSON.stringify(missing.slice(0, 3)) : ''}`);
}
process.exit(bad ? 1 : 0);
