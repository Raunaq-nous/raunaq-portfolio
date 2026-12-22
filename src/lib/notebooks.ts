// Build-time reader for the research notebooks. The content stays in public/notebooks/<id>/notebook-data.js,
// where the tools in /tools and the evidence capture workflow write it; the pages are drawn here.
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
const DIR = path.join(process.cwd(), 'public/notebooks');
type Block = { t: 'p' | 'ul' | 'quote' | 'table' | 'kv' | 'fig' | 'code'; x?: string; items?: string[]; by?: string; rows?: string[][]; id?: string };
interface Page { id: string; sec: string; title: string; kind?: string; body?: Block[]; stage?: string; stamp?: string; date?: string; cues?: string[]; summary?: string; links?: string[]; stickies?: { c: string; x: string }[] }
interface NB {
  meta: { title: string; subtitle: string; author: string; updated: string; started: string };
  sections: { id: string; name: string }[]; pages: Page[];
  refs: Record<string, { n: number; title: string; url: string; origin: string }>;
  evidence: Record<string, { claims: string[]; terms: string[]; pages: string[]; confidence: string; why: string }>;
}
export const notebookIds = ['before-the-tender', 'career-os', 'ai-sport'];
const cache = new Map<string, NB>();
function load(id: string): NB {
  if (!cache.has(id)) {
    const s = fs.readFileSync(path.join(DIR, id, 'notebook-data.js'), 'utf8');
    const from = s.indexOf('{', s.indexOf('window.NB'));
    cache.set(id, JSON.parse(s.slice(from).trim().replace(/;\s*$/, '')));
  }
  return cache.get(id)!;
}
const figs = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content/notebooks/figures.json'), 'utf8')) as Record<string, Record<string, string>>;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function inline(nb: NB, src: string, s: string) {
  return esc(s)
    .replace(/\s*\[@([^\]]+)\]/g, (_, k: string) =>
      k.split(/[;,]\s*@?/).map((key) => { const r = nb.refs[key.trim()]; return r ? `<sup><a href="${src}#r${r.n}" title="${esc(r.title)}">${r.n}</a></sup>` : ''; }).join(' '))
    .replace(/\[\[(\w+)\]\]/g, (_, p: string) => `<a href="#${p}">${p}</a>`)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/==(.+?)==/g, '<mark>$1</mark>').replace(/\{\{(.+?)\}\}/g, '<em>$1</em>').replace(/~~(.+?)~~/g, '<s>$1</s>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}
function block(nb: NB, id: string, src: string, b: Block) {
  const f = (s = '') => inline(nb, src, s);
  switch (b.t) {
    case 'p': return `<p>${f(b.x)}</p>`;
    case 'ul': return `<ul>${b.items!.map((i) => `<li>${f(i)}</li>`).join('')}</ul>`;
    case 'quote': return `<blockquote>${f(b.x)}</blockquote><p class="muted">${f(b.by)}</p>`;
    case 'code': return `<div class="bp-scroll" tabindex="0"><pre><code>${esc(b.x!)}</code></pre></div>`;
    case 'fig': {
      const fig = figs[id]?.[b.id!];
      if (!fig) throw new Error(`notebook ${id}: no figure ${b.id}`);
      return fig.startsWith('<svg') ? `<div class="fig" role="img" aria-label="Diagram: ${esc(b.id!)}">${fig}</div>` : `<div class="fig">${fig}</div>`;
    }
    case 'kv': return `<div class="bp-scroll" tabindex="0"><table><tbody>${b.rows!.map(([k, v]) => `<tr><th>${f(k)}</th><td>${f(v)}</td></tr>`).join('')}</tbody></table></div>`;
    case 'table': return `<div class="bp-scroll" tabindex="0"><table><thead><tr>${b.rows![0].map((c) => `<th>${f(c)}</th>`).join('')}</tr></thead><tbody>${b.rows!.slice(1).map((r) => `<tr>${r.map((c) => `<td>${f(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    default: throw new Error(`notebook ${id}: unknown block ${(b as Block).t}`);
  }
}
const words = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

export function renderNotebook(id: string, home: string) {
  const nb = load(id);
  const src = `${BASE}/thinking/${home}/notebook/sources/`;
  const titles = new Map(nb.pages.map((p) => [p.id, p.title]));
  const entry = (p: Page) => {
    const body = (p.body ?? []).map((b) => block(nb, id, src, b)).join('');
    const meta = [p.id, p.stamp && words(p.stamp), p.stage && words(p.stage.toUpperCase()), p.date].filter(Boolean).map((m) => `<span>${esc(m as string)}</span>`).join('');
    return `<article class="entry" id="${p.id}"><h3 class="title">${esc(p.title)}</h3><p class="meta">${meta}</p>${p.cues ? `<p class="cues">${p.cues.map(esc).join(' ')}</p>` : ''}<div class="prose" style="margin-top:26px">${body}${p.summary ? `<p><b>${inline(nb, src, p.summary)}</b></p>` : ''}</div>${p.stickies ? `<div class="notes">${p.stickies.map((s) => `<p class="${s.c === 'yellow' ? 'blue' : s.c === 'pink' ? 'warm' : ''}">${inline(nb, src, s.x)}</p>`).join('')}</div>` : ''}${p.links?.length ? `<p class="meta" style="margin-top:22px"><span>Related</span>${p.links.filter((l) => titles.has(l)).map((l) => `<a class="text-link" href="#${l}">${esc(titles.get(l)!)}</a>`).join('')}</p>` : ''}</article>`;
  };
  const intro = nb.pages.find((p) => p.kind === 'bookplate');
  const sections = nb.sections.map((s) => { const pages = nb.pages.filter((p) => p.sec === s.id); return { ...s, count: pages.length, html: pages.map(entry).join('') }; });
  const placed = new Set(nb.sections.map((s) => s.id));
  const loose = nb.pages.filter((p) => !placed.has(p.sec) && !p.kind);
  return {
    meta: nb.meta, sections, loose: loose.map(entry).join(''), entries: nb.pages.filter((p) => p.kind !== 'bookplate' && p.kind !== 'toc').length, sources: Object.keys(nb.refs).length,
    intro: (intro?.body ?? []).map((b) => block(nb, id, src, b)).join('') + (intro?.stickies ?? []).map((s) => `<p class="muted">${esc(s.x)}</p>`).join(''),
  };
}

const LEVELS = ['HIGH', 'MODERATE', 'LOW', 'VERYLOW'];
export function notebookSources(id: string) {
  const nb = load(id);
  const file = path.join(DIR, id, 'evidence/captured.json');
  const cap = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')).items : {};
  return Object.values(nb.refs).sort((a, b) => a.n - b.n).map((r) => {
    const e = nb.evidence[r.n] ?? { claims: [], terms: [], pages: [], confidence: 'MODERATE', why: '' };
    const c = cap[r.n];
    const missed = c?.ok && e.terms.length > 0 && !(c.found ?? []).length;
    // Same grading rule as before: a page that would not load, or did not carry the phrase, is rated down.
    let level = e.confidence, why = e.why;
    if (c && c.ok === false && !c.img) { level = 'VERYLOW'; why = 'page could not be captured'; }
    else if (missed) { level = LEVELS[Math.min(3, LEVELS.indexOf(level) + 1)]; why += '; rated down, phrase not found on capture'; }
    else why += c?.ok ? '; phrase confirmed on capture' : '; screenshot pending';
    const has = (f?: string) => (f && fs.existsSync(path.join(DIR, id, 'evidence', f)) ? `/notebooks/${id}/evidence/${f}` : null);
    let host = 'Supplied report';
    try { host = new URL(r.url).hostname.replace(/^www\./, ''); } catch {}
    return { ...r, host, level: ({ HIGH: 'High', MODERATE: 'Moderate', LOW: 'Low', VERYLOW: 'Very low' } as Record<string, string>)[level], why, claims: e.claims, terms: e.terms, thumb: has(c?.thumb ?? c?.img), full: has(c?.img), pages: e.pages };
  });
}
