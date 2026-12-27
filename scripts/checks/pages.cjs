// Opens every page at 1440 and 390 px: script errors, missing files, sideways scrolling and WCAG A/AA.
// Usage: node scripts/checks/pages.cjs http://localhost:4173/raunaq-portfolio   (serve out/ under /raunaq-portfolio)
// A second argument such as 0/3 checks one third of the pages, so parts can run side by side.
const BASE=process.argv[2]||'http://localhost:4173/raunaq-portfolio';
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
const R=path.join(__dirname,'../../out');const pages=[];
(function w(d){for(const f of fs.readdirSync(d,{withFileTypes:true})){if(/^(_next|classic|media|notebooks|atlas|blueprints|builds|curiosities|research|past-battles|404)$/.test(f.name))continue;const p=path.join(d,f.name);if(f.isDirectory())w(p);else if(f.name==='index.html'&&!fs.readFileSync(p,'utf8').includes('<title>Moved'))pages.push(d.slice(R.length)+'/');}})(R);
(async()=>{const b=await chromium.launch();const q=[];const [sh,of]=(process.argv[3]||'0/1').split('/').map(Number);for(const p of pages.filter((_,i)=>i%of===sh))for(const W of [1440,390])q.push([p,W]);const agg={};
await Promise.all(Array.from({length:6},async()=>{const c=await b.newContext({reducedMotion:'reduce'});const g=await c.newPage();let cur='';
 g.on('pageerror',e=>console.log(cur,'ERR',e.message));g.on('response',r=>r.status()>=400&&console.log(cur,r.status(),r.url()));
 while(q.length){const [p,W]=q.shift();cur=p+W;await g.setViewportSize({width:W,height:900});await g.goto(BASE+p);
 const o=await g.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0)console.log(cur,'overflow',o);
 const small=await g.evaluate(()=>[...document.querySelectorAll('.sig .card, .sig .chart')].filter(e=>{const v=e.closest('.vis').getBoundingClientRect(),r=e.getBoundingClientRect();return r.left<v.left+4||r.right>v.right-4||r.top<v.top+4||r.bottom>v.bottom-4}).map(e=>e.textContent.slice(0,30)));if(small.length)console.log(cur,'sig overflow',small.join('|'));
 if(!p.includes('notebook')||W===390){await g.evaluate(axe);const v=await g.evaluate(()=>axe.run(document,{runOnly:['wcag2a','wcag2aa']}).then(r=>r.violations.map(v=>[v.id,v.nodes.length,v.nodes[0].html.slice(0,130)])));for(const [i,n,h] of v){(agg[i]??={n:0,pages:new Set(),h}).n+=n;agg[i].pages.add(p);}}}
}));
console.log(pages.length,'pages');for(const [k,v] of Object.entries(agg))console.log(k,v.n,'on',v.pages.size,[...v.pages].slice(0,3).join(' '),v.h);await b.close()})()
