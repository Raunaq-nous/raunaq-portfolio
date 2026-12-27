import {html, render, useState, useEffect, useRef, useMemo} from './preact.js';
import {WORLDS, LINES, IDEAS, SOURCES, EVIDENCE, DEPTHS, MAKING} from './data.js';

const DRAW = {
  kitchen: 'M8 20h28v12a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8zM36 23h7M16 14c0-4 3-3 3-7M26 14c0-4 3-3 3-7',
  cricket: 'M9 40l8-8M15 34L34 11c2-2 7 2 5 5L20 38zM36 34a4 4 0 1 0 .1 0',
  music: 'M17 36V11l22-4v25M17 18l22-4M17 36a5 5 0 1 1-5-5h5zM39 32a5 5 0 1 1-5-5h5z',
  shop: 'M7 20l4-11h26l4 11M7 20c0 6 8 6 8.500 0 .5 6 8 6 8.500 0 .5 6 8 6 8.500 0 .5 6 8.500 6 8.500 0M11 25v16h26V25M20 41V31h8v10',
  ward: 'M19 8h10v11h11v10H29v11H19V29H8V19h11z',
  site: 'M8 41h32M12 41V9h22M12 17l8-8M34 9v11M29 20h10v8H29z'};
const SCREENS = [['start', 'Start'], ['test', 'Eye test'], ['see', 'The lens'], ['proof', 'Second opinion'], ['check', 'Check-up'], ['book', 'Your notebook']];
const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private window: kept until the page closes */ } };
const kept = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const Icon = ({w}) => html`<svg viewBox="0 0 48 48" aria-hidden="true"><path d=${DRAW[w]}/></svg>`;
const Lens = ({w, on, pick}) => html`<button class="lensb" aria-pressed=${on} onClick=${() => pick(w)}><span class="glass" style=${{background: WORLDS[w].lens}}><${Icon} w=${w}/></span>${WORLDS[w].name}</button>`;

function Start({me}) {
  return html`<header class="hero"><div class="in"><div><h1 class="op"><span>Same idea.</span><span class="far">Your eyes.</span></h1>
    <p>A hard idea is often a clear idea seen through someone else’s glasses. Tell this what you know, and it brings the idea into focus through that.</p>
    <div class="row"><a class="btn main" href="#/test">Take the eye test</a><a class="btn" href="#/see/alarm">Try a lens now</a></div></div>
    <img src="art/frame.webp" width="1536" height="1024" alt="An optician’s test frame. A teapot, a ball and a tree are blurred behind it and sharp through its two lenses."/></div></header>
  <div class="chartband"><div><span class="op a">E</span><span class="op b">See it big</span><span class="op c">Then a little finer</span><span class="op d">Then as fine as the experts have it</span>
    <p class="e">Every idea here is taught like an eye chart: eight lines, from a picture you know down to the exact detail.</p></div></div>
  <main><section><h2 class="op big">What happens in the room</h2><div class="how">
    ${[['test', 'Eye test', 'Four quick choices find the world you know and how you like things explained.'], ['see/alarm', 'The lens', 'Move your lens over a page of textbook. It turns into your world.'], ['proof', 'Second opinion', 'What the method rests on, with each source graded, and where the evidence is thin.'], ['check/alarm', 'Check-up', 'A question, with hints before any answer. It comes back before you forget.']].map(([h, t, x]) => html`<a href=${'#/' + h}><b class="op">${t}</b><span>${x}</span></a>`)}</div></section></main>`;
}

const AB = [
  {k: 'form', t: 'Which one is clearer?', a: ['picture', 'A sourdough starter grows a tenth each hour, and the new part grows too. By morning it is over the top of the jar.'], b: ['numbers', '100, then 110, then 121, then 133. After 25 rounds it is 1,083, not 350.']},
  {k: 'size', t: 'And now?', a: ['plain', 'A test for something rare will mostly raise false alarms.'], b: ['full', 'When only 1 in 100 has it, a test that catches 90% and wrongly flags 9% is right about once in eleven.']},
];
const GOALS = ['Explain it to someone else', 'Use it at work', 'Pass an exam', 'Just understand it'];

function Test({me, set}) {
  const [n, go] = useState(0), blur = [15, 9, 4.500, 1.500, 0][n], pick = (k, v) => { set({...me, [k]: v}); go(n + 1); };
  return html`<main><div class="test"><div aria-live="polite">
    <div class="dots" aria-hidden="true">${[0, 1, 2, 3].map(i => html`<i class=${i < n ? 'on' : ''}></i>`)}</div>
    ${n === 0 && html`<h1 class="op big">Which world do you know best?</h1><p class="lead">Pick a lens. Everything after this is seen through it.</p><div class="rack">${Object.keys(WORLDS).map(w => html`<${Lens} w=${w} on=${false} pick=${v => pick('world', v)}/>`)}</div>`}
    ${(n === 1 || n === 2) && (q => html`<h1 class="op big">Better with one, or with two?</h1><p class="lead">${q.t} There is no wrong answer.</p><div class="ab">${[q.a, q.b].map((o, i) => html`<button onClick=${() => pick(q.k, o[0])}><i class="op">${i + 1}</i><span>${o[1]}</span></button>`)}</div>`)(AB[n - 1])}
    ${n === 3 && html`<h1 class="op big">What do you want to do with it?</h1><div class="opts">${GOALS.map(g => html`<button onClick=${() => pick('goal', g)}>${g}</button>`)}</div>`}
    ${n === 4 && html`<h1 class="op big">Here is your prescription.</h1><div class="slip" style=${{marginTop: '26px'}}><dl><dt>Lens</dt><dd>${WORLDS[me.world].name}</dd><dt>Start with</dt><dd>${me.form === 'numbers' ? 'The numbers, then the picture' : 'The picture, then the numbers'}</dd><dt>Detail</dt><dd>${me.size === 'full' ? 'All eight lines open' : 'Fine print closed until you want it'}</dd><dt>So you can</dt><dd>${me.goal}</dd></dl><div class="row"><a class="btn" style=${{background: '#15110F', color: '#fff'}} href="#/see/alarm">Look through it</a></div></div><p style=${{marginTop: '18px'}}><button class="btn" onClick=${() => go(0)}>Test again</button></p>`}
    ${n > 0 && n < 4 && html`<p style=${{marginTop: '22px'}}><button class="btn" onClick=${() => go(n - 1)}>Back</button></p>`}</div>
    <div class="wall" aria-hidden="true">${[['E', 150], ['S A', 96], ['M E I D', 62], ['E A Y O U R', 40], ['E Y E S N O W', 27], ['C L E A R', 19]].map(([t, s]) => html`<span class="op" style=${{fontSize: s + 'px', filter: `blur(${blur * Math.sqrt(s) / 9}px)`, margin: '6px 0'}}>${t}</span>`)}</div></div></main>`;
}

function Ring({x, y, r}) {
  return html`<div class="ring" style=${{left: x + 'px', top: y + 'px', width: r * 2 + 32 + 'px', height: r * 2 + 32 + 'px'}}><svg viewBox="-100 -100 200 200">${Array.from({length: 36}, (_, i) => html`<path d=${`M0 -98V${i % 3 ? -94.500 : -92}`} stroke="#15110F" stroke-width="1" transform=${`rotate(${i * 10})`}/>`)}</svg></div>`;
}

function View({idea, me, set}) {
  const I = IDEAS[idea], W = I.worlds[me.world], box = useRef(), [size, setSize] = useState([1000, 430]), [at, setAt] = useState(null), [dial, turn] = useState(34), grab = useRef(false);
  useEffect(() => { const f = () => box.current && setSize([box.current.clientWidth, box.current.clientHeight]); f(); const o = new ResizeObserver(f); o.observe(box.current); return () => o.disconnect(); }, []);
  useEffect(() => { setAt(null); turn(34); }, [idea]);
  const [w, h] = size, x = at ? at[0] : w * (w < 700 ? .5 : .3), y = at ? at[1] : h * .5, far = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 40, r = dial >= 98 ? far : 60 + (far * .9 - 60) * (dial / 100) ** 1.500 + Math.min(w, h) * .12;
  const move = e => { const b = box.current.getBoundingClientRect(); setAt([Math.max(0, Math.min(w, e.clientX - b.left)), Math.max(0, Math.min(h, e.clientY - b.top))]); };
  return html`<div class="trays">${Object.keys(WORLDS).map(k => html`<${Lens} w=${k} on=${k === me.world} pick=${v => set({...me, world: v})}/>`)}</div>
    <div class="caps"><span>Behind: the textbook</span><span>Through your ${WORLDS[me.world].name.toLowerCase()} lens</span></div>
    <div class="view" ref=${box} style=${{'--g': `color-mix(in srgb, ${WORLDS[me.world].lens} 34%, #fff)`}} onPointerDown=${e => { grab.current = true; if (e.pointerType === 'mouse') e.currentTarget.setPointerCapture(e.pointerId); move(e); }} onPointerMove=${e => (grab.current || e.pointerType === 'mouse') && move(e)} onPointerUp=${() => { grab.current = false; }} onPointerCancel=${() => { grab.current = false; }}>
      <div class="lay far" aria-hidden=${dial >= 98}><p>${I.book}</p></div>
      <div class="lay front" style=${{clipPath: `circle(${r}px at ${x}px ${y}px)`}}><p>${W.pic}</p></div>
      ${dial < 98 && html`<${Ring} x=${x} y=${y} r=${r}/>`}</div>
    <div class="dial"><span>Small lens</span><input type="range" min="0" max="100" value=${dial} aria-label="Size of the lens" onInput=${e => turn(+e.target.value)}/><button class="btn main" onClick=${() => turn(dial >= 98 ? 34 : 100)}>${dial >= 98 ? 'Lift the lens' : 'See it all clearly'}</button></div>`;
}

function Alarm({W}) {
  const [real, set] = useState(10), hit = Math.round(real * .9), wrong = Math.round((1000 - real) * .09), dots = useMemo(() => { const a = Array(1000).fill(''); let s = 7; const spot = () => { do { s = (s * 16807) % 2147483647; } while (a[s % 1000]); return s % 1000; }; for (let i = 0; i < real; i++) a[spot()] = i < hit ? 'hit' : 'miss'; for (let i = 0; i < wrong; i++) a[spot()] = 'wrong'; return a; }, [real]);
  return html`<div class="toy"><div class="eggs" role="img" aria-label=${`1,000 ${W.c[0]}: ${hit} rightly flagged, ${wrong} wrongly flagged`}>${dots.map(c => html`<i class=${c}></i>`)}</div>
    <div class="key"><span><i style=${{background: 'var(--red)'}}></i>${hit} flagged and real</span><span><i style=${{background: '#F2B53A'}}></i>${wrong} flagged by mistake</span><span><i style=${{border: '2px solid var(--red)'}}></i>${real - hit} missed</span></div>
    <label>How many of the 1,000 ${W.c[0]} are really ${W.c[1]}: ${real}<input type="range" min="2" max="400" value=${real} onInput=${e => set(+e.target.value)}/></label>
    <p class="say">Of those flagged, <b>${Math.round(hit / (hit + wrong) * 100)}%</b> are real. The test is the same. Only how common it is has changed.</p></div>`;
}
function Growth({W}) {
  const [n, set] = useState(12), X = i => 50 + i * 17, top = 1100, Y = v => 250 - v / top * 230, line = f => Array.from({length: n + 1}, (_, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(f(i))}`).join('');
  const c = Math.round(100 * 1.1 ** n), s = 100 + 10 * n;
  return html`<div class="toy"><svg viewBox="0 0 560 285" role="img" aria-label=${`After ${n} ${W.r}: ${c} with compounding, ${s} in a straight line`}><path d="M50 250H480M50 250V15" stroke="var(--mut)" fill="none"/>${[500, 1000].map(v => html`<g><path d=${`M50 ${Y(v)}H480`} stroke="var(--line)"/><text x="42" y=${Y(v) + 5} text-anchor="end">${v.toLocaleString('en-GB')}</text></g>`)}<text x="42" y=${Y(100) + 5} text-anchor="end">100</text>
    <path d=${line(i => 100 + 10 * i)} fill="none" stroke="var(--mut)" stroke-width="4"/><path d=${line(i => 100 * 1.1 ** i)} fill="none" stroke="var(--red)" stroke-width="6" stroke-linecap="round"/><text x=${X(n) + 10} y=${Math.min(Y(c), Y(s) - 20) + 5} style=${{fontWeight: 700}}>${c.toLocaleString('en-GB')}</text><text x=${X(n) + 10} y=${Y(s) + 5}>${s} expected</text><text x="480" y="275" text-anchor="end">${W.r}</text></svg>
    <label>${n} ${W.r}<input type="range" min="1" max="25" value=${n} onInput=${e => set(+e.target.value)}/></label><p class="say">After ${n} ${W.r}: <b>${c.toLocaleString('en-GB')}</b> ${W.c}. Most people guess nearer ${s}.</p></div>`;
}
const DICE = (() => { let s = 20; const u = () => (s = (s * 16807) % 2147483647) / 2147483647, z = () => Math.sqrt(-2 * Math.log(u())) * Math.cos(6.283185 * u()); return Array.from({length: 100}, () => [z(), z(), z()]); })();
function Luck({W}) {
  const [k, set] = useState(50), l = k / 100, val = (d, j) => 50 + 13 * (Math.sqrt(1 - l) * d[0] + Math.sqrt(l) * d[j]), all = DICE.map(d => [val(d, 1), val(d, 2)]).sort((a, b) => b[0] - a[0]), best = all.slice(0, 10), avg = (a, i) => a.reduce((t, x) => t + x[i], 0) / a.length, Y = v => 250 - (v - 10) / 80 * 235, one = Math.round(avg(best, 0)), two = Math.round(avg(best, 1));
  return html`<div class="toy"><svg viewBox="0 0 560 290" role="img" aria-label=${`The best ten average ${one} the first time and ${two} the second time`}>${all.slice(10).map(p => html`<g fill="var(--mut)" opacity=".38"><circle cx="130" cy=${Y(p[0])} r="4.500"/><circle cx="430" cy=${Y(p[1])} r="4.500"/></g>`)}${best.map(p => html`<g><path d=${`M130 ${Y(p[0])}L430 ${Y(p[1])}`} stroke="var(--red)" stroke-width="2.500"/><circle cx="130" cy=${Y(p[0])} r="7" fill="var(--red)"/><circle cx="430" cy=${Y(p[1])} r="7" fill="var(--red)"/></g>`)}
    <path d=${`M130 ${Y(50)}H430`} stroke="var(--ink)" stroke-dasharray="5 6"/><text x="280" y=${Y(50) + 20} text-anchor="middle">average</text><text x="130" y="282" text-anchor="middle">First ${W.r}</text><text x="430" y="282" text-anchor="middle">Next ${W.r}</text><text x="112" y=${Y(one) + 5} text-anchor="end" style=${{fontWeight: 700, fontSize: '22px'}}>${one}</text><text x="448" y=${Y(two) + 5} style=${{fontWeight: 700, fontSize: '22px'}}>${two}</text></svg>
    <label>How much of a result is luck: ${k}%<input type="range" min="0" max="100" value=${k} onInput=${e => set(+e.target.value)}/></label><p class="say">The best ten of 100 ${W.c} averaged ${one}. Next ${W.r} the same ten averaged <b>${two}</b>. ${k === 0 ? 'With no luck at all, nothing slips.' : k === 100 ? 'All luck: back to average.' : 'Nobody changed anything.'}</p></div>`;
}
function Narrow({W}) {
  const [cap, set] = useState(W.cap), low = Math.min(...cap), top = Math.max(...W.cap) * 1.2, [said, say] = useState('');
  useEffect(() => { set(W.cap); say(''); }, [W]);
  const add = i => { const c = cap.map((v, j) => j === i ? Math.round(v * 1.300 + .4) : v), now = Math.min(...c); set(c); say(now > low ? `You helped the slowest step. Output rose from ${low} to ${now}.` : `Output is still ${low}. The slowest step did not change.`); };
  return html`<div class="toy"><div class="stn">${W.st.map((s, i) => html`<div class=${cap[i] === low ? 'slow' : ''}><div class="bar"><i style=${{height: Math.min(100, cap[i] / top * 100) + '%'}}></i></div><b>${s}</b><br/>${cap[i]}<br/><button onClick=${() => add(i)} aria-label=${'Add help at ' + s}>Add help</button></div>`)}</div>
    <p class="say" aria-live="polite">What comes out: <b>${low}</b> ${W.c}. ${said}</p>${cap !== W.cap && html`<p class="small" style=${{marginTop: '10px'}}><button class="btn" onClick=${() => { set(W.cap); say(''); }}>Start again</button></p>`}</div>`;
}
const TOYS = {alarm: Alarm, growth: Growth, luck: Luck, narrow: Narrow};

const Ideas = ({idea, to}) => html`<div class="ideas">${Object.keys(IDEAS).map(k => html`<a href=${`#/${to}/${k}`} aria-current=${k === idea ? 'page' : null}>${IDEAS[k].short}</a>`)}</div>`;

function See({idea, me, set}) {
  const I = IDEAS[idea], W = I.worlds[me.world], Toy = TOYS[idea], [open, show] = useState(me.size === 'full'), src = SOURCES[I.src];
  useEffect(() => show(me.size === 'full'), [idea, me.size]);
  const numbers = html`<ol class="st">${I.steps.map(s => html`<li>${s}</li>`)}</ol><${Toy} W=${W} key=${idea + me.world}/>`;
  const line = {
    0: html`${W.pic}`, 1: html`<div class="mapt" style=${{'--g': `color-mix(in srgb, ${WORLDS[me.world].lens} 60%, #fff)`}}>${I.left.map((l, i) => html`<div><span>${l}</span><i></i><b>${W.map[i]}</b></div>`)}</div>`,
    2: numbers, 3: W.breaks, 4: html`${I.real} <span class="mut small">[${src[0]}] ${src[1]}, ${src[2]}.</span>`, 5: W.use, 6: I.tech, 7: html`${I.q}<p style=${{marginTop: '20px'}}><a class="btn main" href=${'#/check/' + idea}>Answer it, with hints</a></p>`};
  const order = me.form === 'numbers' ? [2, 0, 1, 3, 4, 5, 6, 7] : [0, 1, 2, 3, 4, 5, 6, 7], shown = open ? order : order.filter(i => i !== 6);
  return html`<main><h1 class="op big">${I.name}</h1><p class="lead" style=${{marginTop: '12px'}}>Move the lens over the page. Change the lens and the same idea turns into another world.</p><${Ideas} idea=${idea} to="see"/><${View} idea=${idea} me=${me} set=${set}/>
    <div class="chart"><h2 class="op big">Now read down the chart</h2><p class="lead" style=${{margin: '10px 0 30px'}}>Each line is a little finer than the one above.${me.form === 'numbers' ? ' You liked numbers first, so they come first.' : ''}</p>
    ${shown.map((i, n) => html`<div class="ln"><span class="n op">${n + 1}</span><div class="t"><h3>${LINES[i]}</h3>${line[i]}</div></div>`)}
    ${!open && html`<p style=${{marginTop: '10px'}}><button class="btn" onClick=${() => show(true)}>Open the fine print</button></p>`}</div></main>`;
}

function Proof() {
  return html`<main><h1 class="op big">Get a second opinion</h1><p class="lead" style=${{marginTop: '12px'}}>An easy explanation can still be wrong. So every claim carries its source, and every source carries a grade.</p>
    <div class="grades">${[['A', 'The source itself: a study, a standard, an official figure.'], ['B', 'Good reporting by people who checked.'], ['C', 'Weak or unchecked. Replaced, or marked and explained.']].map(([g, t]) => html`<div><b class="op">${g}</b>${t}</div>`)}</div>
    <h2 class="op big" style=${{marginBottom: '26px'}}>Why teach this way?</h2>${EVIDENCE.map(e => html`<article class=${'ev ' + (e.against ? 'no' : '')}><span class="grade op" title=${'Grade ' + e.g}>${e.g}</span><div><h3>${e.claim}</h3><p>${e.found}</p><p class="mut small" style=${{marginTop: '8px'}}>${e.who}</p></div><p class="so"><b>${e.against ? 'A warning we kept.' : 'What we did with it.'}</b><br/>${e.so}</p></article>`)}
    <section><h2 class="op big">Behind the four ideas</h2>${Object.values(SOURCES).map(s => html`<article class="ev"><span class="grade op">${s[0]}</span><div><h3 style=${{fontSize: '21px'}}>${s[1]}</h3><p class="mut">${s[2]}</p></div></article>`)}</section></main>`;
}

function Check({idea, me, done, setDone}) {
  const I = IDEAS[idea], [hint, setHint] = useState(0), [no, setNo] = useState([]), ok = done[idea], days = [1, 3, 7, 16, 35, 90];
  useEffect(() => { setHint(0); setNo([]); }, [idea]);
  const pick = i => { if (i === I.right) setDone({...done, [idea]: Date.now()}); else { setNo([...no, i]); setHint(Math.min(4, hint + 1)); } };
  return html`<main><h1 class="op big">Check-up</h1><p class="lead" style=${{marginTop: '12px'}}>No answer straight away. First a hint, then a stronger one.</p><${Ideas} idea=${idea} to="check"/>
    <h2 style=${{fontSize: 'clamp(24px,2.8vw,36px)', lineHeight: 1.25, maxWidth: '900px', marginTop: '40px'}}>${I.q}</h2>
    <div class="opts">${I.options.map((o, i) => html`<button disabled=${!!ok || no.includes(i)} class=${ok && i === I.right ? 'yes' : no.includes(i) ? 'no' : ''} onClick=${() => pick(i)}>${o}</button>`)}</div>
    <div aria-live="polite">${!ok && I.hints.slice(0, hint).map((h, i) => html`<p class="hint"><b>Hint ${i + 1}.</b> ${h}</p>`)}</div>
    ${!ok && hint < 4 && html`<button class="btn" onClick=${() => setHint(hint + 1)}>${hint ? 'A stronger hint' : 'Give me a hint'}</button>`}
    ${ok && html`<div><p class="hint" style=${{borderColor: 'var(--green)'}}><b>Yes.</b> ${I.why}</p><section style=${{marginTop: '46px'}}><h2 class="op big">See you again on</h2><p class="lead" style=${{marginTop: '10px'}}>Each time you get it right, the gap gets longer.</p><div class="back">${days.map((d, i) => html`<div class=${i ? '' : 'on'}><b class="op">${new Date(ok + d * 864e5).getDate()}</b>${new Date(ok + d * 864e5).toLocaleDateString('en-GB', {month: 'long'})}</div>`)}</div></section>
      <div class="row" style=${{marginTop: '30px'}}>${Object.keys(IDEAS).filter(k => !done[k]).slice(0, 1).map(k => html`<a class="btn main" href=${'#/see/' + k}>Next: ${IDEAS[k].short}</a>`)}<button class="btn" onClick=${() => { const d = {...done}; delete d[idea]; setDone(d); setHint(0); setNo([]); }}>Ask me again</button></div></div>`}</main>`;
}

const BOOKS = [['The Software Factory', 'From one sentence to a tool that has been checked.', 'software-factory', '#8FB4F2'], ['Forward Deployed', 'How engineers build inside a customer’s company.', 'forward-deployed', '#F2A35E'], ['Teaching one person', 'How this toolkit teaches, and the research behind it.', 'teaching-one-person', '#F28C78']];
function Book({me}) {
  const [f, set] = useState({topic: '', depth: 'standard', level: 'new to it'}), on = k => e => set({...f, [k]: e.target.value}), [did, say] = useState('');
  const text = `Topic: ${f.topic || 'your topic'}\nGoal: ${me.goal || 'just understand it'}\nLevel: ${f.level}\nDepth: ${DEPTHS[f.depth][0]}\nThe world I know best: ${WORLDS[me.world].name}\nExplanations I like: ${me.form === 'numbers' ? 'worked numbers first' : 'a picture first'}, ${me.size === 'full' ? 'with full detail' : 'in plain words'}`;
  const home = location.hostname.endsWith('github.io') ? '../../thinking/' : 'https://raunaq-nous.github.io/raunaq-portfolio/thinking/';
  return html`<main><h1 class="op big">Now any topic you like</h1><p class="lead" style=${{marginTop: '12px'}}>The four ideas here were written ahead of time. The toolkit does this for whatever you type, and binds it into a notebook.</p>
    <div class="plan"><div><div class="f"><label>What do you want to learn?<input value=${f.topic} onInput=${on('topic')} placeholder="How electricity grids stay balanced"/></label>
      <label>Where are you starting?<select value=${f.level} onChange=${on('level')}>${['new to it', 'know the basics', 'use it at work', 'want expert depth'].map(o => html`<option value=${o}>${o[0].toUpperCase() + o.slice(1)}</option>`)}</select></label>
      <label>How deep?<select value=${f.depth} onChange=${on('depth')}>${Object.entries(DEPTHS).map(([k, d]) => html`<option value=${k}>${d[0]}, ${d[1]}</option>`)}</select></label></div>
      <div class="slip" style=${{marginTop: '26px'}}><b class="op" style=${{fontSize: '26px'}}>Your order</b><p style=${{whiteSpace: 'pre-line', margin: '12px 0 20px', overflowWrap: 'anywhere'}}>${text}</p><button class="btn" onClick=${() => navigator.clipboard.writeText(text).then(() => say('Copied. Paste it into the toolkit.'), () => say('Copying is blocked here. Select the text instead.'))}>Copy this order</button><p class="small" role="status" style=${{marginTop: '10px'}}>${did}</p></div>
      <p class="mut small" style=${{marginTop: '16px'}}>Paste the order into the toolkit and it writes the whole notebook. It runs on any computer with Python, with any model you pick, open or paid, in the cloud or on your own machine.</p></div>
      <div><h2 class="op" style=${{fontSize: '38px', marginBottom: '16px'}}>What it does with that</h2><ol class="mk">${MAKING.map(([a, b]) => html`<li><span><b>${a}</b>${b}</span></li>`)}</ol></div></div>
    <section><h2 class="op big">Three finished notebooks</h2><p class="lead" style=${{marginTop: '10px'}}>Real ones, open to read.</p><div class="books">${BOOKS.map(([t, x, h, c]) => html`<a href=${home + h + '/notebook/'} style=${{'--c': c}}><b class="op">${t}</b>${x}<em>Open it</em></a>`)}</div></section></main>`;
}

function App() {
  const [hash, setHash] = useState(location.hash), [me, setMe] = useState(() => ({world: 'kitchen', form: 'picture', size: 'plain', ...kept('lens-me', {})})), [done, setDone] = useState(() => kept('lens-done', {}));
  useEffect(() => { const f = () => { setHash(location.hash); scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  useEffect(() => { const n = document.querySelector('nav'), t = n.querySelector('[aria-current]'); if (t) n.scrollLeft = t.offsetLeft - n.clientWidth / 2 + t.offsetWidth / 2; }, [hash]);
  const set = m => { setMe(m); keep('lens-me', m); }, mark = d => { setDone(d); keep('lens-done', d); };
  const [, at = 'start', id] = hash.split('/'), idea = IDEAS[id] ? id : 'alarm', here = SCREENS.some(s => s[0] === at) ? at : 'start', P = {me, set, idea, done, setDone: mark};
  const look = () => { const r = document.documentElement, dark = r.dataset.look ? r.dataset.look === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; r.dataset.look = dark ? 'light' : 'dark'; try { localStorage.setItem('lens-look', r.dataset.look); } catch (e) { /* kept until the page closes */ } };
  return html`<nav aria-label="Rooms"><a class="me" href="#/start" aria-label="Hyperpersonalized Learning, start"><svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#E43E26"/><circle cx="16" cy="16" r="9" fill="none" stroke="#FFF8EE" stroke-width="4"/></svg><span>Hyperpersonalized Learning</span></a>
    ${SCREENS.map(([k, t]) => html`<a class="t" href=${'#/' + k + (k === 'see' || k === 'check' ? '/' + idea : '')} aria-current=${k === here ? 'page' : null}>${t}</a>`)}<button onClick=${look} aria-label="Switch between light and dark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg></button></nav>
    ${{start: () => html`<${Start} ...${P}/>`, test: () => html`<${Test} ...${P}/>`, see: () => html`<${See} ...${P}/>`, proof: () => html`<${Proof}/>`, check: () => html`<${Check} ...${P}/>`, book: () => html`<${Book} ...${P}/>`}[here]()}
    <footer>The people and numbers in the examples are made up to teach the idea. The studies are real. Your choices stay in this browser.</footer>`;
}
render(html`<${App}/>`, document.getElementById('app'));
