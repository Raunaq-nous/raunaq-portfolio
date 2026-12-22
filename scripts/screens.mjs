// node scripts/screens.mjs <base url serving /public> [slug...] : screens of each hosted tool at double size
import { createRequire } from 'node:module'; import fs from 'node:fs'; const { chromium } = createRequire(import.meta.url)('playwright');
const [base, ...only] = process.argv.slice(2), src = fs.readFileSync('src/data/studios.ts', 'utf8').replace(/export interface.*\n/, '').replace(/: Record<string, Studio>/, ''), { studios } = await import('data:text/javascript,' + encodeURIComponent(src));
const b = await chromium.launch(); let bad = 0;
await Promise.all(Object.entries(studios).filter(([s]) => !only.length || only.includes(s)).flatMap(([slug, st]) => st.screens.map(async ([hash, title, , click], i) => { const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }); p.on('pageerror', (e) => { bad++; console.log(slug, hash, e.message); }); await p.goto(`${base}/tools/${slug}/index.html${hash}`); if (click) await p.click(click); await p.waitForTimeout(8500); await p.screenshot({ path: `public/media/projects/${slug}/new-${i + 1}.jpg`, type: 'jpeg', quality: 82 }); console.log(slug, i + 1, title); })));
await b.close(); process.exit(bad ? 1 : 0);
