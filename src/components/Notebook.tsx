'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { Arrow } from './Rail';

export interface Leaf { id: string; title: string; sec: string; meta: string[]; cues: string; body: string; summary: string; stickies: { c: string; h: string }[]; links: { id: string; t: string }[] }
/** A lab notebook you page through: the note's margin on the left, the note itself on the right. */
export default function Notebook({ leaves, sections, style, where, next }: { leaves: Leaf[]; sections: { id: string; name: string }[]; style: CSSProperties; /** Set for a booklet chapter: its name. Every page is then in the HTML, not only the open one. */ where?: string; next?: { href: string; label: string } }) {
  const [at, setAt] = useState(0), [dir, setDir] = useState(0), [all, setAll] = useState(false), [index, setIndex] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const go = useCallback((n: number, push = true) => {
    setAt((was) => { const to = Math.max(0, Math.min(leaves.length - 1, n)); setDir(to > was ? 1 : to < was ? -1 : 0); if (push && to !== was) history.replaceState(null, '', `#${leaves[to].id}`); return to; });
    setIndex(false);
    const y = top.current?.getBoundingClientRect().top ?? 0;
    if (y < -40) top.current!.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [leaves]);
  useEffect(() => {
    const f = () => { const i = leaves.findIndex((l) => l.id === location.hash.slice(1)); if (i >= 0) { go(i, false); top.current?.scrollIntoView(); } };
    f(); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f);
  }, [go, leaves]);
  useEffect(() => {
    if (all) return;
    const k = (e: KeyboardEvent) => { if ((e.target as HTMLElement).closest('input,textarea,[tabindex="0"]') || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'ArrowRight') go(at + 1); if (e.key === 'ArrowLeft') go(at - 1); };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [at, all, go]);
  const jump = (e: MouseEvent) => { const a = (e.target as HTMLElement).closest('a'); const h = a?.getAttribute('href'); if (!all && h?.startsWith('#')) { const i = leaves.findIndex((l) => l.id === h.slice(1)); if (i >= 0) { e.preventDefault(); go(i); } } };
  const one = (l: Leaf, i: number) => (
    <article key={l.id} id={all || where ? l.id : undefined} hidden={!!where && !all && i !== at} className={`leafs${dir && !all ? (dir > 0 ? ' fwd' : ' rev') : ''}`}>
      <div className="leaf left"><p className="where">{where ?? sections.find((s) => s.id === l.sec)?.name}</p><h2 className="title">{l.title}</h2><p className="meta">{l.meta.map((m) => <span key={m}>{m}</span>)}</p>
        {l.cues && <p className="cues">{l.cues}</p>}
        {l.stickies.map((s, j) => <p key={j} className={`sticky ${s.c}`} dangerouslySetInnerHTML={{ __html: s.h }} />)}
        {l.links.length > 0 && <div className="rel"><p className="muted">Goes with</p>{l.links.map((x) => <a key={x.id} href={`#${x.id}`}>{x.t}</a>)}</div>}
      </div>
      <div className="leaf right"><div className="prose" dangerouslySetInnerHTML={{ __html: l.body }} />{l.summary && <p className="sum" dangerouslySetInnerHTML={{ __html: l.summary }} />}<p className="folio">{i + 1}</p></div>
    </article>
  );
  return (
    <div className="nb" ref={top} style={style} onClick={jump}>
      <div className="nb-bar">
        {!where && <button type="button" className="btn" aria-expanded={index} onClick={() => setIndex(!index)}>{index ? 'Close index' : 'Index'}</button>}
        <button type="button" className="btn" aria-pressed={all} onClick={() => setAll(!all)}>{all ? 'Turn pages' : 'Show as one page'}</button>
        {!all && <div className="rounds"><span className="muted" aria-live="polite">{at + 1} of {leaves.length}</span><button type="button" className="round" aria-label="Previous entry" disabled={!at} onClick={() => go(at - 1)}><Arrow back /></button><button type="button" className="round" aria-label="Next entry" disabled={at === leaves.length - 1} onClick={() => go(at + 1)}><Arrow /></button></div>}
      </div>
      {index && <div className="nb-index">{sections.map((s) => { const own = leaves.map((l, i) => [l, i] as const).filter(([l]) => l.sec === s.id); return own.length ? <div key={s.id}><h3 className="name">{s.name}</h3><ul>{own.map(([l, i]) => <li key={l.id}><a href={`#${l.id}`} aria-current={i === at || undefined} onClick={() => all && setIndex(false)}>{l.title}</a></li>)}</ul></div> : null; })}</div>}
      <div className="nb-tabs" aria-label="Sections">{sections.map((s) => { const i = leaves.findIndex((l) => l.sec === s.id); return i < 0 ? null : <a key={s.id} href={`#${leaves[i].id}`} aria-current={!all && leaves[at].sec === s.id ? 'true' : undefined}>{s.name}</a>; })}</div>
      {all || where ? leaves.map(one) : one(leaves[at], at)}
      {next && (all || at === leaves.length - 1) && <p className="nb-next"><a className="btn primary" href={next.href}>{next.label}</a></p>}
    </div>
  );
}
