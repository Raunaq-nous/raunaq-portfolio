'use client';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';
import { Arrow } from './Rail';

export interface Piece { src: string; thumb: string; w: number; h: number; alt: string }

/** Every design in one mixed wall. Click a picture to see it full size. */
export default function DesignWall({ pieces }: { pieces: Piece[] }) {
  const [at, setAt] = useState<number | null>(null);
  const box = useRef<HTMLDialogElement>(null);
  const open = at !== null;
  useEffect(() => {
    const d = box.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  const go = (d: number) => setAt((n) => (n === null ? n : (n + d + pieces.length) % pieces.length));
  return (
    <>
      <div className="dump">
        {pieces.map((p, i) => (
          <button key={p.thumb} type="button" onClick={() => setAt(i)} aria-label={`${p.alt}. View full size`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(p.thumb)} alt="" width={p.w} height={p.h} loading={i < 4 ? 'eager' : 'lazy'} decoding="async" />
          </button>
        ))}
      </div>
      <dialog ref={box} className="box" aria-label="Full size" onClose={() => setAt(null)} onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}>
        {at !== null && (
          <>
            <div className="bar">
              <span className="muted">{at + 1} of {pieces.length}</span>
              <div className="btns" style={{ alignItems: 'center' }}>
                <button className="round" style={{ width: 48, height: 48 }} type="button" aria-label="Previous picture" onClick={() => go(-1)}><Arrow back /></button>
                <button className="round" style={{ width: 48, height: 48 }} type="button" aria-label="Next picture" onClick={() => go(1)}><Arrow /></button>
                <button className="btn" type="button" onClick={() => setAt(null)}>Close</button>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="stage"><img key={at} src={asset(pieces[at].src)} alt={pieces[at].alt} /></div>
            <div className="say" />
          </>
        )}
      </dialog>
    </>
  );
}
