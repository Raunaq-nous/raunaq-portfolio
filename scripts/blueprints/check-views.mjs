#!/usr/bin/env node
// Browser checks for the blueprints, which live inside each build's room on the home page: role
// views show and hide the right sections (A5), ?view= and old addresses open the right room, the
// shared material sits above the builds, zero serious or critical accessibility issues in calm and
// nerd mode, and no horizontal scrolling at 375 px.
// Usage: node scripts/blueprints/check-views.mjs [base-url]   (default http://localhost:8765/raunaq-portfolio)
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(require('node:child_process').execSync('npm root -g').toString().trim() + '/playwright')); }
const { default: AxeBuilder } = await import('@axe-core/playwright');

const BASE = process.argv[2] || 'http://localhost:8765/raunaq-portfolio';
const BUILD_OF = { learning: 'hyper-personalized-learning', career: 'career-os', prediction: 'hitman', records: 'bhoomi-setu', portfolio: 'portfolio-dashboard', workplan: 't-minus', approvals: 'approval-workflow-agents', value: 'cartograph', opportunity: 'opportunity-map', simulator: 'risk-analysis', readiness: 'readiness-checker', twin: 'generative-scheduler', benchmark: 'precedent', cost: 'costline' };
const SLUGS = fs.readdirSync('content/blueprints').filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => f.replace('.md', ''));
// A5: which sections each view shows ("Open gaps and fixes", the research tables and "Problems and learnings" show in all)
const A5 = {
  'The problem': ['product'],
  'Product design': ['product'],
  Architecture: ['architecture'],
  'Where AI sits': ['ai'],
  'How it improves': ['product', 'ai'],
  'How to build it': ['ai', 'architecture'],
  Testing: ['ai', 'architecture', 'deployment'],
  'Security hardening': ['ai', 'deployment'],
  'Deployment and environments': ['deployment'],
  'Problems and learnings': ['product', 'ai', 'architecture', 'deployment'],
  'Open gaps and fixes': ['product', 'ai', 'architecture', 'deployment'],
  'Research foundation': ['product', 'ai', 'architecture', 'deployment'],
  'Research pressure test': ['product', 'ai', 'architecture', 'deployment'],
};
const ROLES = ['product', 'ai', 'architecture', 'deployment'];
const results = [];
const fail = (what) => results.push({ ok: false, what });
const pass = (what) => results.push({ ok: true, what });
const sections = (page) => page.$$eval('#rinfo .rbp-sec > h4', (els) => els.map((e) => e.textContent));
const openRoom = async (page, url) => {
  await page.goto(url);
  await page.waitForSelector('#rmodal.show #rinfo .rpane h3', { timeout: 15000 });
  await page.waitForTimeout(500); // let the room's fade-in finish before measuring colours
};
const tab = async (page, t) => { await page.evaluate((x) => document.querySelector(`#rinfo .rtabs [data-t="${x}"]`).click(), t); await page.waitForTimeout(150); };

const browser = await chromium.launch();
// ---------- views, per blueprint and per view
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  for (const slug of SLUGS) {
    await openRoom(page, `${BASE}/#build/${BUILD_OF[slug]}`);
    const story = await page.evaluate(() => ({ on: document.querySelector('#rinfo .rtabs .on')?.dataset.t, steps: document.querySelectorAll('#rinfo .st-line li').length }));
    story.on === 'story' && story.steps >= 5 ? pass(`${slug}: room opens on the story, ${story.steps} steps`) : fail(`${slug}: story ${JSON.stringify(story)}`);
    await tab(page, 'blueprint');
    await page.click('#rinfo [data-bpv="full"]');
    const all = await sections(page);
    all.length >= 12 ? pass(`${slug}: blueprint inside the room, ${all.length} sections`) : fail(`${slug}: only ${all.length} sections in the room`);
    for (const view of ['full', ...ROLES]) {
      await page.click(`#rinfo [data-bpv="${view}"]`);
      const shown = await sections(page);
      const want = view === 'full' ? all : all.filter((t) => (A5[t] || ROLES).includes(view));
      JSON.stringify(shown) === JSON.stringify(want) ? pass(`${slug} ${view}: ${shown.length} sections`) : fail(`${slug} ${view}: shown ${JSON.stringify(shown)} want ${JSON.stringify(want)}`);
      // open gaps: full shows the plain list of all rows; a role view shows only its own row
      const gaps = await page.evaluate(() => ({
        full: document.querySelectorAll('#rinfo .bp-gaps-full li').length,
        roles: [...document.querySelectorAll('#rinfo .bp-gap-role')].map((e) => e.getAttribute('data-only-view')),
      }));
      const ok = view === 'full' ? gaps.full >= 4 && gaps.roles.length === 0 : gaps.full === 0 && gaps.roles.length === 1 && gaps.roles[0] === view;
      ok ? pass(`${slug} ${view}: open gaps`) : fail(`${slug} ${view}: open gaps ${JSON.stringify(gaps)}`);
    }
    await page.click('#rinfo [data-bpv="full"]');
  }
  // ?view= and the old addresses
  await openRoom(page, `${BASE}/?view=ai#build/bhoomi-setu`);
  await tab(page, 'blueprint');
  const sel = await page.$eval('#rinfo [aria-selected="true"]', (e) => e.getAttribute('data-bpv'));
  sel === 'ai' ? pass('?view=ai opens the AI engineer view') : fail(`?view=ai selected ${sel}`);
  for (const [from, title] of [['work/risk-analysis/', 'Future Probability Simulator'], ['blueprints/records/', 'Land Records Verifier'], ['work/t-minus/', 'Work Plan Optimizer']]) {
    await openRoom(page, `${BASE}/${from}`);
    const t = await page.$eval('#rinfo .rpane h3', (e) => e.textContent);
    t === title ? pass(`/${from} opens ${title}`) : fail(`/${from} opened ${t}`);
  }
  for (const id of ['bp-across', 'bp-top', 'bp-method', 'bp-sources']) {
    await page.goto(`${BASE}/#${id}`);
    await page.waitForFunction((i) => { const e = document.getElementById(i); return e && e.closest('#modal.show'); }, id, { timeout: 15000 }).then(
      () => pass(`#${id}: shared material opens in the build log panel`),
      () => fail(`#${id}: not found or not opened`),
    );
  }
  await page.close();
}
// ---------- accessibility (calm and nerd) and 375 px
for (const mode of ['calm', 'nerd']) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript((m) => { try { localStorage.setItem('rr-theme', m); } catch (e) {} }, mode);
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`);
  await page.waitForSelector('#bp-log');
  const r0 = await new AxeBuilder({ page }).include('#bxacross').include('#rooms').analyze();
  const b0 = r0.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  b0.length === 0 ? pass(`axe ${mode} builds section: 0 serious or critical`) : fail(`axe ${mode} builds section: ${b0.map((v) => `${v.id} (${v.nodes.length})`).join(', ')}`);
  for (const slug of SLUGS) {
    await openRoom(page, `${BASE}/#build/${BUILD_OF[slug]}`);
    const r = await new AxeBuilder({ page }).include('#rinfo').analyze();
    await tab(page, 'blueprint');
    const r2 = await new AxeBuilder({ page }).include('#rinfo').analyze();
    r.violations.push(...r2.violations);
    const bad = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    bad.length === 0 ? pass(`axe ${mode} ${slug}: 0 serious or critical`) : fail(`axe ${mode} ${slug}: ${bad.map((v) => `${v.id} (${v.nodes.length})`).join(', ')}`);
  }
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`);
  const sw0 = await page.evaluate(() => document.documentElement.scrollWidth);
  sw0 <= 375 ? pass('375px home: no horizontal scroll') : fail(`375px home: page is ${sw0}px wide`);
  for (const slug of SLUGS) {
    await openRoom(page, `${BASE}/#build/${BUILD_OF[slug]}`);
    for (const t of ['story', 'blueprint']) {
    await tab(page, t);
    const w = await page.evaluate(() => {
      const p = document.querySelector('#rinfo .rpane');
      return { doc: document.documentElement.scrollWidth, pane: p.scrollWidth, box: p.clientWidth };
    });
    w.doc <= 375 && w.pane <= w.box + 1 ? pass(`375px ${slug} ${t}: no horizontal scroll`) : fail(`375px ${slug} ${t}: ${JSON.stringify(w)}`);
    }
  }
  await ctx.close();
}
await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`${results.length - failed.length}/${results.length} checks passed`);
for (const f of failed.slice(0, 40)) console.log('FAIL', f.what);
fs.mkdirSync('.blueprints-pack', { recursive: true });
fs.writeFileSync('.blueprints-pack/views-report.json', JSON.stringify(results, null, 1));
process.exit(failed.length ? 1 : 0);
