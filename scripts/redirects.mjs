#!/usr/bin/env node
// Old addresses. Each gets a tiny page that forwards to where the content lives now, so links shared
// from earlier versions of the site keep working. Runs after `next build`.
import fs from 'node:fs';
import path from 'node:path';

const BASE = '/raunaq-portfolio';
const build = { learning: 'hyper-personalized-learning', career: 'career-os', prediction: 'hitman', records: 'bhoomi-setu', portfolio: 'portfolio-dashboard', workplan: 't-minus', approvals: 'approval-workflow-agents', value: 'cartograph', opportunity: 'opportunity-map', simulator: 'risk-analysis', readiness: 'readiness-checker', twin: 'generative-scheduler', benchmark: 'precedent', cost: 'costline' };
const moves = {
  'atlas/': '/beyond/', 'builds/': '/work/', 'research/': '/thinking/', 'curiosities/': '/thinking/', 'past-battles/': '/strategy/',
  'work/kavach/': '/work/', 'work/critical-path/': '/work/',
  'blueprints/': '/thinking/method/', 'blueprints/across/': '/thinking/across/', 'blueprints/bibliography/': '/thinking/bibliography/',
  ...Object.fromEntries(Object.entries(build).map(([b, p]) => [`blueprints/${b}/`, `/work/${p}/blueprint/`])),
  ...Object.fromEntries(Object.entries({ 'before-the-tender': 'agentic-ai-industries', 'career-os': 'career-os', 'ai-sport': 'ai-sports' }).flatMap(([n, c]) => [[`notebooks/${n}/`, `/thinking/${c}/notebook/sources/`], [`notebooks/${n}/notebook.html`, `/thinking/${c}/notebook/`]])),
  // booklet chapters that no longer exist: to the front of the book
  ...Object.fromEntries(Object.entries({ 'software-factory': 'n0 w0 c3 n4 n10 t8 jn', 'forward-deployed': 'part-9 part-10 part-11 part-13 part-17 part-19 part-20', 'teaching-one-person': 'the-look' }).flatMap(([b, ids]) => ids.split(' ').map((c) => [`thinking/${b}/notebook/${c}/`, `/thinking/${b}/notebook/`]))),
};
for (const [from, to] of Object.entries(moves)) {
  const file = path.join('out', from.endsWith('.html') ? from : `${from}index.html`);
  const target = path.join('out', to, 'index.html');
  if (fs.existsSync(file)) throw new Error(`redirect would overwrite a real page: ${file}`);
  if (!fs.existsSync(target)) throw new Error(`redirect points nowhere: ${from} -> ${to}`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `<!doctype html><html lang="en"><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${BASE}${to}"><meta http-equiv="refresh" content="0; url=${BASE}${to}"><p>This page moved to <a href="${BASE}${to}">${to}</a>.</p></html>\n`);
}
console.log(`redirects: ${Object.keys(moves).length} old addresses forwarded`);
