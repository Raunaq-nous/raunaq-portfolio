// Planning logic for the studio: everything is a pure function of a plan.
// Recorded options come from the Python engine (data/*.json). When someone edits a
// plan, `solve` below replans it in the browser and `audit` re-checks the result.
export const acts = (p) => p.items.length * p.steps.length;

// Serial list scheduling: longest remaining chain first, then a fixed set of
// seeded variations, keeping the shortest plan.
export function solve(p, counts, tries = 24) {
  const n = p.items.length, m = p.steps.length, dur = p.steps.map((s) => s.days), total = dur.reduce((a, b) => a + b, 0);
  const next = p.items.map(() => []); p.items.forEach((it, i) => it.after.forEach((b) => next[b].push(i)));
  const tail = Array(n).fill(null); const chain = (i, seen = new Set()) => { if (tail[i] != null) return tail[i]; if (seen.has(i)) throw new Error('These links form a loop'); seen.add(i); return (tail[i] = total + Math.max(0, ...next[i].map((j) => chain(j, new Set(seen))))); };
  p.items.forEach((_, i) => chain(i));
  const rnd = rng(7); let best = null;
  for (let k = 0; k < tries; k++) {
    const rank = p.items.map((_, i) => tail[i] * (k ? 1 + (rnd() - 0.5) * 0.5 : 1) - i * 1e-3);
    const free = p.teams.map((_, t) => Array(counts[t]).fill(0)), step = Array(n).fill(0), ready = Array(n).fill(0), starts = p.items.map(() => []), end = Array(n).fill(null);
    for (let left = n * m; left > 0; left--) {
      let pick = null;
      for (let i = 0; i < n; i++) { const s = step[i]; if (s >= m) continue; if (s === 0 && p.items[i].after.some((b) => end[b] == null)) continue;
        const r = s === 0 ? Math.max(0, ...p.items[i].after.map((b) => end[b])) : ready[i]; const t = p.steps[s].team; const at = t == null ? r : Math.max(r, Math.min(...free[t]));
        const rest = rank[i] - dur.slice(0, s).reduce((a, b) => a + b, 0); if (!pick || at < pick.at - 1e-9 || (Math.abs(at - pick.at) < 1e-9 && rest > pick.rest)) pick = { i, s, t, at, rest }; }
      const { i, s, t, at } = pick, f = at + dur[s]; starts[i][s] = at; ready[i] = f; step[i]++; if (step[i] === m) end[i] = f;
      if (t != null) { const q = free[t]; let c = -1; q.forEach((v, j) => { if (v <= at + 1e-9 && (c < 0 || v > q[c])) c = j; }); q[c] = f; }
    }
    const days = Math.max(...end); if (!best || days < best.days) best = { days, starts };
  }
  return price(p, counts, best);
}
export function price(p, counts, { days, starts }) {
  const labour = p.steps.reduce((a, s) => a + (s.team == null ? 0 : s.days * 8 * p.teams[s.team].people * p.teams[s.team].rate * p.items.length), 0);
  const setup = p.teams.reduce((a, t, i) => a + t.setup * counts[i], 0);
  const chain = longest(p); const busy = Math.max(...p.teams.map((_, i) => load(p, i) / counts[i]));
  return { teams: counts, days, starts, labour, setup, running: Math.round(days * p.running), cost: Math.round(labour + setup + days * p.running), floor: Math.max(chain, busy) };
}
const load = (p, t) => p.steps.reduce((a, s) => a + (s.team === t ? s.days * p.items.length : 0), 0);
const longest = (p) => { const d = p.steps.reduce((a, s) => a + s.days, 0), memo = {}; const f = (i) => memo[i] ?? (memo[i] = d + Math.max(0, ...p.items[i].after.map(f))); return Math.max(...p.items.map((_, i) => f(i))); };
export const combos = (p) => p.teams.reduce((a, t) => a.flatMap((c) => Array.from({ length: t.max }, (_, i) => [...c, i + 1])), [[]]);
export const replan = (p) => ({ ...p, edited: true, options: combos(p).map((c) => solve(p, c, 10)) });
export const rng = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

export const key = (o) => o.teams.join('-');
export const find = (p, counts) => p.options.find((o) => key(o) === counts.join('-'));
export const now = (p) => find(p, p.teams.map((t) => t.now));
export const front = (p) => p.options.filter((o) => !p.options.some((q) => (q.days <= o.days && q.cost < o.cost) || (q.days < o.days && q.cost <= o.cost))).sort((a, b) => a.days - b.days);
export const cheapest = (p, by = Infinity) => p.options.filter((o) => o.days <= by).sort((a, b) => a.cost - b.cost || a.days - b.days)[0];
export const fastest = (p) => [...p.options].sort((a, b) => a.days - b.days || a.cost - b.cost)[0];
export const mix = (p, o) => p.teams.map((t, i) => `${t.name} ×${o.teams[i]}`).join(', ');
export const end = (p, o, i, s = p.steps.length - 1) => o.starts[i][s] + p.steps[s].days;

// Why does this step start when it does?
export function why(p, o, i, s) {
  const at = o.starts[i][s], E = 1e-6;
  if (at < E) return { kind: 'start', text: 'It starts on the first day. Nothing is holding it.' };
  if (s > 0 && Math.abs(end(p, o, i, s - 1) - at) < E) return { kind: 'step', from: [i, s - 1], text: `It starts as soon as ${p.steps[s - 1].name.toLowerCase()} is finished here.` };
  if (s === 0) for (const b of p.items[i].after) if (Math.abs(end(p, o, b) - at) < E) return { kind: 'link', from: [b, p.steps.length - 1], text: `It waits for ${p.items[b].name} to finish first.` };
  const t = p.steps[s].team;
  if (t != null) for (let j = 0; j < p.items.length; j++) for (let k = 0; k < p.steps.length; k++) if (p.steps[k].team === t && !(j === i && k === s) && Math.abs(end(p, o, j, k) - at) < E) return { kind: 'team', team: t, from: [j, k], text: `${o.teams[t] > 1 ? `${o.teams[t] === 2 ? 'Both' : `All ${o.teams[t]}`} ${p.teams[t].name.toLowerCase().replace(/s$/, '')}s are` : `The ${p.teams[t].name.toLowerCase()} ${/s$/.test(p.teams[t].name) ? 'are' : 'is'}`} busy until ${p.items[j].name} is done.` };
  return { kind: 'gap', text: 'It could start a little earlier without changing the finish.' };
}
export function critical(p, o) {
  let i = 0; p.items.forEach((_, j) => { if (end(p, o, j) > end(p, o, i)) i = j; }); let cur = [i, p.steps.length - 1]; const path = [], held = {};
  for (let g = 0; g < 500; g++) { path.unshift(cur); const w = why(p, o, ...cur); if (w.kind === 'team') held[w.team] = (held[w.team] || 0) + 1; if (!w.from) break; cur = w.from; }
  const top = Object.entries(held).sort((a, b) => b[1] - a[1])[0]; return { path, set: new Set(path.map((x) => x.join('.'))), held, bind: top ? +top[0] : null };
}
export function usage(p, o, t) { const d = Array(Math.ceil(o.days)).fill(0); p.steps.forEach((s, k) => { if (s.team === t) p.items.forEach((_, i) => { for (let x = Math.floor(o.starts[i][k]); x < o.starts[i][k] + s.days; x++) d[x]++; }); }); return d; }
export const busy = (p, o, t) => load(p, t) / (o.teams[t] * o.days);

// Checked from the plan alone, never from the planner's own bookkeeping.
export function audit(p, o) {
  const E = 1e-6; let steps = 0, links = 0, bad = [];
  p.items.forEach((it, i) => { p.steps.forEach((s, k) => { if (k) { steps++; if (o.starts[i][k] < end(p, o, i, k - 1) - E) bad.push(`${it.name}: ${s.name} starts too early`); } }); it.after.forEach((b) => { links++; if (o.starts[i][0] < end(p, o, b) - E) bad.push(`${it.name} starts before ${p.items[b].name} is finished`); }); });
  const peaks = p.teams.map((t, i) => Math.max(0, ...usage(p, o, i))); peaks.forEach((v, i) => { if (v > o.teams[i]) bad.push(`${p.teams[i].name}: ${v} needed, ${o.teams[i]} available`); });
  return { ok: !bad.length, bad, steps, links, peaks, placed: o.starts.flat().length };
}
// Replay the plan many times with uncertain durations, keeping its order of work.
export function risk(p, o, low, high, runs = 1000) {
  const n = p.items.length, m = p.steps.length, order = []; for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) order.push([i, k]); order.sort((a, b) => o.starts[a[0]][a[1]] - o.starts[b[0]][b[1]] || a[1] - b[1] || a[0] - b[0]);
  const r = rng(42), out = [], f = (-low) / (high - low);
  const tri = () => { const u = r(); return u < f ? low + Math.sqrt(u * (high - low) * -low) : high - Math.sqrt((1 - u) * (high - low) * high); };
  for (let q = 0; q < runs; q++) { const fin = Array.from({ length: n }, () => Array(m).fill(0)), free = p.teams.map((_, t) => Array(o.teams[t]).fill(0)); let max = 0;
    for (const [i, k] of order) { let at = k ? fin[i][k - 1] : Math.max(0, ...p.items[i].after.map((b) => fin[b][m - 1])); const t = p.steps[k].team; let c = 0; if (t != null) { free[t].forEach((v, j) => { if (v < free[t][c]) c = j; }); at = Math.max(at, free[t][c]); } const e = at + p.steps[k].days * (1 + tri()); fin[i][k] = e; if (t != null) free[t][c] = e; if (e > max) max = e; } out.push(max); }
  out.sort((a, b) => a - b); const at = (x) => out[Math.min(runs - 1, Math.floor(x * runs))]; return { runs: out, p10: at(0.1), p50: at(0.5), p80: at(0.8), p90: at(0.9), chance: (d) => out.filter((v) => v <= d).length / runs };
}

// The cheapest plan that still makes the finish date in 8 runs out of 10.
export const safest = (p, low, high) => [...p.options].filter((o) => o.days <= p.deadline).sort((a, b) => a.cost - b.cost).find((o) => risk(p, o, low, high, 300).p80 <= p.deadline);

export const odds = (r, d) => { const c = r.chance(d) * 100; return c < 1 ? 'Under 1%' : c > 99 ? 'Over 99%' : Math.round(c) + '%'; };
export const bundle = (p, o) => ({ schema: 'workpackage-bundle/1', project: { name: p.title }, resources: { crews: p.teams.map((t, i) => ({ name: t.name, available: o.teams[i], persons_per_crew: t.people, cost_per_person_hour: t.rate })) },
  recipes: [{ name: p.unit, operations: p.steps.map((s) => ({ name: s.name, duration_hours: s.days * 8, ...(s.team == null ? {} : { crew: p.teams[s.team].name }) })) }], elements: p.items.map((it, i) => ({ id: `i${i}`, name: it.name, recipe: p.unit })), precedences: p.items.flatMap((it, i) => it.after.map((b) => ({ before: `i${b}`, after: `i${i}` }))) });
const day0 = () => { const d = new Date(); d.setHours(8, 0, 0, 0); d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7)); return d; };
export const dateOf = (n) => { const d = day0(); let k = Math.floor(n); d.setDate(d.getDate() + Math.floor(k / 5) * 7 + (k % 5)); return d; };
export const csv = (p, o) => ['Item,Step,Team,Start day,Finish day,Critical', ...p.items.flatMap((it, i) => p.steps.map((s, k) => [it.name, s.name, s.team == null ? '' : p.teams[s.team].name, o.starts[i][k] + 1, end(p, o, i, k), critical(p, o).set.has(`${i}.${k}`) ? 'yes' : ''].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')))].join('\n');
export function msproject(p, o) { const x = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]); const iso = (d, h) => { const q = dateOf(d); return `${q.getFullYear()}-${String(q.getMonth() + 1).padStart(2, '0')}-${String(q.getDate()).padStart(2, '0')}T${h}:00:00`; }; const m = p.steps.length, id = (i, k) => i * (m + 1) + k + 2;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<Project xmlns="http://schemas.microsoft.com/project"><Name>${x(p.title)}</Name><StartDate>${iso(0, '08')}</StartDate><Tasks>${p.items.map((it, i) => `<Task><UID>${id(i, -1)}</UID><ID>${id(i, -1)}</ID><Name>${x(it.name)}</Name><OutlineLevel>1</OutlineLevel><Summary>1</Summary></Task>` + p.steps.map((s, k) => `<Task><UID>${id(i, k)}</UID><ID>${id(i, k)}</ID><Name>${x(s.name)}</Name><OutlineLevel>2</OutlineLevel><Start>${iso(o.starts[i][k], '08')}</Start><Finish>${iso(end(p, o, i, k) - 1, '17')}</Finish><Duration>PT${s.days * 8}H0M0S</Duration>${(k ? [id(i, k - 1)] : it.after.map((b) => id(b, m - 1))).map((q) => `<PredecessorLink><PredecessorUID>${q}</PredecessorUID><Type>1</Type></PredecessorLink>`).join('')}</Task>`).join('')).join('')}</Tasks><Resources>${p.teams.map((t, i) => `<Resource><UID>${i + 1}</UID><ID>${i + 1}</ID><Name>${x(t.name)}</Name><MaxUnits>${o.teams[i]}</MaxUnits></Resource>`).join('')}</Resources></Project>`; }

// A plan for anything countable: "launch 20 clinics", "train 8 regions".
export function fromWords(text) {
  const m = text.match(/(\d{1,3})\s+(?:new\s+|more\s+)?([a-z-]+(?:\s+[a-z-]+)?)/i); if (!m) return null; const n = Math.min(40, Math.max(2, +m[1])); const noun = m[2].toLowerCase().split(/\s+(?:in|by|before|for|to|across|with|without|while|from|on|at|over|and)\b/)[0].trim(); const unit = /ies$/.test(noun) ? noun.replace(/ies$/, 'y') : /(?:sh|ch|x|ss)es$/.test(noun) ? noun.replace(/es$/, '') : noun.replace(/s$/, '');
  const Unit = unit[0].toUpperCase() + unit.slice(1);
  return { id: 'own', title: text.replace(/[.?!]$/, '').replace(/^(please |can you |help me |plan (the |to )?)+/i, '').replace(/^./, (c) => c.toUpperCase()).slice(0, 60), field: 'Your plan', unit, ask: text, goal: `Complete ${n} ${noun} with the smallest set of teams that meets the finish date. The steps, durations and rates below are starting assumptions to edit.`, stack: 0,
    items: Array.from({ length: n }, (_, i) => ({ name: `${Unit} ${i + 1}`, after: [] })), steps: [{ name: 'Prepare', days: 3, team: 0 }, { name: 'Deliver', days: 8, team: 1 }, { name: 'Check', days: 2, team: 2 }, { name: 'Hand over', days: 1, team: 0 }],
    teams: [{ name: 'Coordinators', people: 2, rate: 55, now: 1, max: 2, setup: 6000 }, { name: 'Delivery team', people: 4, rate: 60, now: 2, max: 5, setup: 24000 }, { name: 'Reviewers', people: 2, rate: 65, now: 1, max: 2, setup: 5000 }], running: 2400, deadline: Math.round((n * 8) / 3 + 12) };
}
