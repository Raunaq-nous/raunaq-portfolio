// Build-time reader for the long booklets. Each one is a file in content/booklets, and each chapter is its own page.
import fs from 'node:fs';
import path from 'node:path';
import type { Leaf } from '@/components/Notebook';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
type Body =
  | { t: 'p' | 'say' | 'quote' | 'code'; x: string; who?: string; by?: string; why?: string }
  | { t: 'ul' | 'ol'; items: string[] }
  | { t: 'table'; title: string; cols: string[]; rows: string[][]; note?: string }
  | { t: 'note'; kind: 'note' | 'warn'; title: string; lines: string[] }
  | { t: 'lens'; title: string; picture: string; pairs: string[][]; rungs: [string, string][] }
  | { t: 'fig'; src: string; alt: string; cap: string; w?: number; h?: number };
interface Page { id: string; title: string; line?: string; body: Body[]; checks: [string, string][]; hooks: string[] }
export interface Chapter { id: string; part: number; label?: string; title: string; intro: string; leaves: Page[] }
export interface Source { id: string; title: string; by: string; date: string; url: string; grade: 'A' | 'B' | 'C'; claim: string }
interface Booklet {
  meta: { title: string; subtitle: string; updated: string }; parts: string[]; chapters: Chapter[]; sources: Source[];
  path: { title: string; intro: string; phases?: { name: string; from: number; to: number; what: string }[]; steps: { title: string; what: string; how: string[]; success: string[]; read: string[] }[] };
  terms: { term: string; short: string; plain: string; tech: string; example: string; group: string }[];
}
export const bookletIds = ['software-factory', 'forward-deployed', 'teaching-one-person', 'skills-book'];
export const extras = ['words', 'practice', 'path'] as const;
export const grades = { A: 'First-hand', B: 'Second-hand', C: 'Weak' };
const cache = new Map<string, Booklet>();
export function booklet(id: string): Booklet {
  if (!cache.has(id)) cache.set(id, JSON.parse(fs.readFileSync(path.join(process.cwd(), `content/booklets/${id}.json`), 'utf8')));
  return cache.get(id)!;
}
export const chapterHref = (id: string, c: string) => `/thinking/${id}/notebook/${c}/`;
/** Where a page lives, by its id: chapter and title. */
export function pageAt(id: string, leaf: string) { for (const c of booklet(id).chapters) { const l = c.leaves.find((x) => x.id === leaf); if (l) return { chapter: c, title: l.title, href: `${chapterHref(id, c.id)}#${leaf}` }; } throw new Error(`${id}: no page ${leaf}`); }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Inline marks, and [S12] style citations turned into numbered links. */
export function rich(id: string, s: string) {
  const src = booklet(id).sources, n = new Map(src.map((x, i) => [x.id, i + 1]));
  const keep: string[] = [];
  return esc(s)
    .replace(/`([^`]+)`/g, (_, c) => { keep.push(c); return `\u0000${keep.length - 1}\u0000`; })
    .replace(/\s*((?:\[(?:[A-Z]\d+|B\d+-S\d+)\])+)/g, (m, g: string) => { const l = [...g.matchAll(/\[([^\]]+)\]/g)].map(([, k]) => n.get(k) ? `<sup><a href="${BASE}/thinking/${id}/notebook/sources/#r${n.get(k)}" title="${esc(src[n.get(k)! - 1].title)}">${n.get(k)}</a></sup>` : null); return l.includes(null) ? m : l.join(' '); })
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*([^*\s][^*]*?)\*/g, '<em>$1</em>')
    .replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${keep[+i]}</code>`);
}
function draw(id: string, b: Body): string {
  const f = (s = '') => rich(id, s);
  switch (b.t) {
    case 'p': return `<p>${f(b.x)}</p>`;
    case 'quote': return `<blockquote>${f(b.x)}</blockquote><p class="muted">${f(b.by)}</p>`;
    case 'say': return `<p class="said"><span>${esc(b.who!)}</span>${f(b.x)}</p>`;
    case 'code': return `<div class="bp-scroll" tabindex="0"><pre><code>${esc(b.x)}</code></pre></div>${b.why ? `<p class="muted">${f(b.why)}</p>` : ''}`;
    case 'ul': case 'ol': return `<${b.t}>${b.items.map((i) => `<li>${f(i)}</li>`).join('')}</${b.t}>`;
    case 'note': return `<aside class="aside ${b.kind}"><h3>${f(b.title.charAt(0).toUpperCase() + b.title.slice(1))}</h3>${b.lines.map((l) => `<p>${f(l)}</p>`).join('')}</aside>`;
    case 'fig': { const im = `<img src="${BASE}${b.src}" alt="${esc(b.alt)}" loading="lazy"${b.w ? ` width="${b.w}" height="${b.h}"` : ''}>`; return `<figure class="${b.w ? 'drawn' : 'screen'}">${im}<figcaption>${f(b.cap)}</figcaption></figure>`; }
    case 'table': return `${b.title ? `<h3>${f(b.title)}</h3>` : ''}<div class="bp-scroll" tabindex="0"><table${b.cols.length > 4 ? ' class="wide"' : ''}><thead><tr>${b.cols.map((c) => `<th>${f(c)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${f(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${b.note ? `<p class="muted">${f(b.note)}</p>` : ''}`;
    case 'lens': return `<section class="lens"><h3>${f(b.title)}</h3>${b.picture ? `<p class="pic">${f(b.picture)}</p>` : ''}${b.pairs.length ? `<dl class="match">${b.pairs.map(([x, y]) => `<div><dt>${f(x)}</dt><dd>${f(y)}</dd></div>`).join('')}</dl>` : ''}${b.rungs.map(([h, x]) => `<div class="rung">${h ? `<h4>${esc(h)}</h4>` : ''}<p>${f(x)}</p></div>`).join('')}</section>`;
  }
}
/** The left page's question: the page's own line, unless the text already opens with it. */
const plain = (s = '') => s.replace(/\s*\[(?:[A-Z]\d+|B\d+-S\d+)\]/g, '').replace(/\*\*/g, '').replace(/\s+([.,])/g, '$1').trim();
const cue = (l: Page) => { const t = plain(l.line); return !t || l.body.some((b) => b.t === 'p' && plain(b.x).includes(t.slice(0, 60))) ? plain(l.checks[0]?.[0]) : t; };
const count = (s: string) => s.replace(/<[^>]+>/g, ' ').split(/\s+/).length;
export const checksHtml = (id: string, checks: [string, string][]) => checks.map(([q, a]) => `<details class="check"><summary>${rich(id, q)}</summary><p>${rich(id, a)}</p></details>`).join('');
export function chapterLeaves(id: string, c: Chapter): Leaf[] {
  return c.leaves.map((l) => {
    const body = l.body.map((b) => draw(id, b)).join('');
    return { id: l.id, sec: l.id, title: l.title, meta: [`${Math.max(1, Math.round(count(body) / 220))} minute read`], cues: cue(l), body: body + (l.checks.length ? `<section class="checks"><h3>Check yourself</h3>${checksHtml(id, l.checks)}</section>` : ''), summary: '', stickies: l.hooks.map((h) => ({ c: '', h: rich(id, h) })), links: [] };
  });
}
/** What the shelf and the idea page need to show about a booklet. */
export function bookletCard(id: string) {
  const b = booklet(id), first = chapterLeaves(id, b.chapters[0])[0];
  return { entries: b.chapters.reduce((n, c) => n + c.leaves.length, 0), chapters: b.chapters.length, sources: b.sources.length, sections: b.parts.map((name) => ({ id: name, name })), title: first.title,
    peek: b.chapters[0].leaves[0].body.flatMap((x) => x.t === 'p' ? [`<p>${rich(id, x.x).replace(/<sup>.*?<\/sup>/g, '')}</p>`] : []).slice(0, 3).join('') };
}
