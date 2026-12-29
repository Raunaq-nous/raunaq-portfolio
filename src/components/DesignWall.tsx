'use client';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { asset } from '@/lib/asset';
import { Arrow } from './Rail';

export interface Piece { src: string; thumb: string; w: number; h: number; kind: string; title: string }
export interface Wall { id: string; name: string; line: string; href?: string; pieces: Piece[] }

/** Every design on one page: a strip for each tool, a filter by kind, and a full-size view. */
export default function DesignWall({ walls, kinds }: { walls: Wall[]; kinds: [label: string, kinds: string[]][] }) {
  const [kind, setKind] = useState('');
  const [at, setAt] = useState<[wall: string, i: number] | null>(null);
  const [shape, setShape] = useState('');
  const box = useRef<HTMLDialogElement>(null), stage = useRef<HTMLDivElement>(null);
  const shown = useMemo(() => {
    const want = kinds.find(([l]) => l === kind)?.[1];
    return walls.map((w) => ({ ...w, pieces: want ? w.pieces.filter((p) => want.includes(p.kind)) : w.pieces })).filter((w) => w.pieces.length);
  }, [walls, kinds, kind]);
  const wall = at && shown.find((w) => w.id === at[0]), piece = wall && wall.pieces[at[1]], open = !!piece;
  useEffect(() => {
    const d = box.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  const go = (d: number) => { if (wall && at) { setShape(''); setAt([wall.id, (at[1] + d + wall.pieces.length) % wall.pieces.length]); } };
  return (
    <>
      <div className="wallbar">
        <div className="btns" role="group" aria-label="Show">
          {['', ...kinds.map(([l]) => l)].map((l) => <button key={l} type="button" className="btn" aria-pressed={kind === l} onClick={() => setKind(l)}>{l || 'Everything'}</button>)}
        </div>
        <select aria-label="Go to a tool" value="" onChange={(e) => document.getElementById(e.target.value)?.scrollIntoView()}>
          <option value="">Go to a tool</option>
          {shown.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
        </select>
      </div>
      {shown.map((w) => (
        <section key={w.id} id={w.id} className="wall" aria-label={w.name}>
          <div className="head">
            <div className="who"><h2 className="title">{w.name}</h2><p className="muted">{w.line}</p></div>
            {w.href && <Link className="btn to" href={w.href}>Open its page</Link>}
          </div>
          <div className="strip" tabIndex={0} role="region" aria-label={`${w.name}, ${w.pieces.length} pictures`}>
            {w.pieces.map((p, i) => (
              <button key={p.src} type="button" onClick={() => { setShape(''); setAt([w.id, i]); }} aria-label={`${p.title}, ${p.kind}. View full size`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <span className="pic"><img src={asset(p.thumb)} alt="" width={p.w} height={p.h} loading="lazy" decoding="async" /></span>
                <span className="t" style={{ width: 0, minWidth: '100%' }}>{p.title}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
      <dialog ref={box} className="box" aria-label="Full size" onClose={() => setAt(null)} onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}>
        {piece && wall && at && (
          <>
            <div className="bar">
              <span className="muted">{at[1] + 1} of {wall.pieces.length}</span>
              <div className="btns" style={{ alignItems: 'center' }}>
                <button className="round" style={{ width: 48, height: 48 }} type="button" aria-label="Previous picture" onClick={() => go(-1)}><Arrow back /></button>
                <button className="round" style={{ width: 48, height: 48 }} type="button" aria-label="Next picture" onClick={() => go(1)}><Arrow /></button>
                <button className="btn" type="button" onClick={() => setAt(null)}>Close</button>
              </div>
            </div>
            <div ref={stage} className={`stage${shape}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={piece.src} src={asset(piece.src)} alt={`${wall.name}: ${piece.title}`} onLoad={(e) => { const { naturalWidth: a, naturalHeight: b } = e.currentTarget; setShape(b > a * 2.3 ? (b > a * 15 || a < 800 ? ' tall thin' : ' tall') : ''); if (stage.current) stage.current.scrollTop = 0; }} />
            </div>
            <div className="say"><p className="name">{wall.name}: {piece.title}</p><p className="muted" style={{ marginTop: 6 }}>{piece.kind}</p></div>
          </>
        )}
      </dialog>
    </>
  );
}
