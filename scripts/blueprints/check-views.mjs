#!/usr/bin/env node
// Browser checks for the blueprint pages: role views show and hide the right sections (A5),
// keyboard operation, ?view=, no-JavaScript and print show everything, zero serious or critical
// accessibility issues in light and dark, and no horizontal scrolling at 375 px.
// Usage: node scripts/blueprints/check-views.mjs [base-url]   (default http://localhost:8765/raunaq-portfolio)
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(require('node:child_process').execSync('npm root -g').toString().trim() + '/playwright')); }
const { default: AxeBuilder } = await import('@axe-core/playwright');

const BASE = process.argv[2] || 'http://localhost:8765/raunaq-portfolio';
const BUILD_OF = { learning: 'hyper-personalized-learning', career: 'career-os', prediction: 'hitman', records: 'bhoomi-setu', portfolio: 'portfolio-dashboard', workplan: 't-minus', approvals: 'approval-workflow-agents', value: 'cartograph', opportunity: 'opportunity-finder', simulator: 'future-probability-simulator', readiness: 'readiness-checker', twin: 'generative-scheduler', benchmark: 'benchmark-library', cost: 'costline' };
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
const visibleSections = (page) =>
  page.$$eval('.bp-sec[data-section]', (els) => els.filter((e) => getComputedStyle(e).display !== 'none').map((e) => e.getAttribute('data-section')));

const browser = await chromium.launch();
// ---------- views, per blueprint and per view
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  for (const slug of SLUGS) {
    await page.goto(`${BASE}/work/${BUILD_OF[slug]}/`);
    await page.waitForSelector('[data-blueprint][data-active-view]');
    const all = await page.$$eval('.bp-sec[data-section]', (els) => els.map((e) => e.getAttribute('data-section')));
    for (const view of ['full', ...ROLES]) {
      await page.click(`#bp-view-${view}`);
      const shown = await visibleSections(page);
      const want = view === 'full' ? all : all.filter((t) => (A5[t] || ROLES).includes(view));
      const ok = JSON.stringify(shown) === JSON.stringify(want);
      ok ? pass(`${slug} ${view}: ${shown.length} sections`) : fail(`${slug} ${view}: shown ${JSON.stringify(shown)} want ${JSON.stringify(want)}`);
      // open gaps: full shows the plain list of all rows; a role view shows only its own row
      const gaps = await page.evaluate((v) => {
        const vis = (e) => e && getComputedStyle(e).display !== 'none';
        const full = document.querySelector('.bp-gaps-full');
        const roles = [...document.querySelectorAll('.bp-gap-role')].filter(vis).map((e) => e.getAttribute('data-only-view'));
        return { full: vis(full), fullItems: full ? full.children.length : 0, roles };
      }, view);
      const gapsOk = view === 'full' ? gaps.full && gaps.fullItems >= 4 && gaps.roles.length === 0 : !gaps.full && gaps.roles.length === 1 && gaps.roles[0] === view;
      gapsOk ? pass(`${slug} ${view}: open gaps`) : fail(`${slug} ${view}: open gaps ${JSON.stringify(gaps)}`);
      if (view !== 'full') {
        const url = new URL(page.url());
        url.searchParams.get('view') === view ? pass(`${slug} ${view}: url`) : fail(`${slug} ${view}: url is ${page.url()}`);
      }
    }
  }
  // ?view= deep link
  await page.goto(`${BASE}/work/bhoomi-setu/?view=ai`);
  await page.waitForSelector('[data-active-view="ai"]');
  const sel = await page.getAttribute('#bp-view-ai', 'aria-selected');
  sel === 'true' ? pass('?view=ai selects AI engineer') : fail('?view=ai did not select AI engineer');
  // keyboard: arrows move and select, focus follows, aria-selected stays in sync
  await page.goto(`${BASE}/work/bhoomi-setu/`);
  await page.waitForSelector('[data-active-view="full"]');
  await page.focus('#bp-view-full');
  await page.keyboard.press('ArrowRight');
  let st = await page.evaluate(() => ({ focus: document.activeElement?.id, sel: document.querySelector('[role=tab][aria-selected=true]')?.id, view: document.querySelector('[data-blueprint]')?.dataset.activeView }));
  st.focus === 'bp-view-product' && st.sel === 'bp-view-product' && st.view === 'product' ? pass('keyboard: ArrowRight selects Product manager') : fail('keyboard ArrowRight ' + JSON.stringify(st));
  await page.keyboard.press('End');
  st = await page.evaluate(() => ({ sel: document.querySelector('[role=tab][aria-selected=true]')?.id }));
  st.sel === 'bp-view-deployment' ? pass('keyboard: End selects Deployment engineer') : fail('keyboard End ' + JSON.stringify(st));
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('Home');
  st = await page.evaluate(() => ({ sel: document.querySelector('[role=tab][aria-selected=true]')?.id }));
  st.sel === 'bp-view-full' ? pass('keyboard: Home selects Full blueprint') : fail('keyboard Home ' + JSON.stringify(st));
  await page.focus('#bp-view-architecture');
  await page.keyboard.press('Enter');
  st = await page.evaluate(() => document.querySelector('[data-blueprint]')?.dataset.activeView);
  st === 'architecture' ? pass('keyboard: Enter selects the focused view') : fail('keyboard Enter ' + st);
  await page.focus('#bp-view-ai');
  await page.keyboard.press(' ');
  st = await page.evaluate(() => document.querySelector('[data-blueprint]')?.dataset.activeView);
  st === 'ai' ? pass('keyboard: Space selects the focused view') : fail('keyboard Space ' + st);
  // print: everything visible even with a role view selected
  await page.goto(`${BASE}/work/future-probability-simulator/?view=deployment`);
  await page.waitForSelector('[data-active-view="deployment"]');
  await page.emulateMedia({ media: 'print' });
  const pAll = await page.$$eval('.bp-sec[data-section]', (els) => els.length);
  const pShown = (await visibleSections(page)).length;
  const pGaps = await page.$eval('.bp-gaps-full', (e) => getComputedStyle(e).display !== 'none');
  pAll === pShown && pGaps ? pass(`print: all ${pShown} sections and every open gap visible`) : fail(`print: ${pShown}/${pAll} sections, gaps list ${pGaps}`);
  await page.close();
}
// ---------- no JavaScript
{
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  for (const slug of SLUGS) {
    await page.goto(`${BASE}/work/${BUILD_OF[slug]}/?view=product`);
    const all = await page.$$eval('.bp-sec[data-section]', (els) => els.length);
    const shown = (await visibleSections(page)).length;
    const gaps = await page.$eval('.bp-gaps-full', (e) => getComputedStyle(e).display !== 'none');
    all === shown && gaps ? pass(`no-JS ${slug}: all ${shown} sections visible`) : fail(`no-JS ${slug}: ${shown}/${all} visible, gaps ${gaps}`);
  }
  await ctx.close();
}
// ---------- accessibility (light = calm, dark = nerd) and 375 px
const PAGES = ['work/', ...SLUGS.map((s) => `work/${BUILD_OF[s]}/`)];
for (const mode of ['calm', 'nerd']) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript((m) => { try { localStorage.setItem('site-mode', m); } catch (e) {} }, mode);
  const page = await ctx.newPage();
  for (const p of PAGES) {
    await page.goto(`${BASE}/${p}`);
    await page.waitForSelector('main');
    const r = await new AxeBuilder({ page }).include(p === 'work/' ? '.bp-prose' : '#blueprint').analyze();
    const bad = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    bad.length === 0 ? pass(`axe ${mode} ${p}: 0 serious or critical`) : fail(`axe ${mode} ${p}: ${bad.map((v) => `${v.id} (${v.nodes.length})`).join(', ')}`);
  }
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  for (const p of PAGES) {
    await page.goto(`${BASE}/${p}`);
    await page.waitForSelector('main');
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    sw <= 375 ? pass(`375px ${p}: no horizontal scroll`) : fail(`375px ${p}: page is ${sw}px wide`);
  }
  await ctx.close();
}
await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`${results.length - failed.length}/${results.length} checks passed`);
for (const f of failed.slice(0, 40)) console.log('FAIL', f.what);
fs.writeFileSync('.blueprints-pack/views-report.json', JSON.stringify(results, null, 1));
process.exit(failed.length ? 1 : 0);
