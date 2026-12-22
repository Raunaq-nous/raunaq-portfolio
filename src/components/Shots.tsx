'use client';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';
import { Arrow } from './Rail';

export interface Shot { src: string; title: string; caption: string; demo: boolean; w: number; h: number }

/** Real screens in tinted, rounded frames. First one full width, then alternating pairs. Click for full size. */
export default function Shots({ shots, name }: { shots: Shot[]; name: string }) {
  const [i, setI] = useState<number | null>(null);
  const box = useRef<HTMLDialogElement>(null);
  const open = i !== null;
  useEffect(() => {
    const d = box.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  const go = (d: number) => setI((n) => (n === null ? n : (n + d + shots.length) % shots.length));
  const size = (k: number) => {
    if (k === 0) return 'full';
    if (k === shots.length - 1 && k % 2 === 1) return 'full';
    return ['w7', 'w5', 'w5', 'w7'][(k - 1) % 4];
  };
  const s = i === null ? null : shots[i];
  return (
    <>
      <div className="shots">
        {shots.map((x, k) => (
          <button key={x.src} type="button" className={`shot ${size(k)}`} onClick={() => setI(k)} aria-label={`${x.title}. View full size`}>
            <span className="frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(x.src)} alt={`${name}: ${x.title}`} width={x.w} height={x.h} loading="lazy" decoding="async" />
            </span>
            <span className="cap" style={{ display: 'block' }}>
              <span className="name" style={{ display: 'block' }}>{x.title}</span>
              <span className="muted" style={{ display: 'block', marginTop: 6 }}>{x.caption}</span>
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={box} className="box" aria-label={`${name} screens`} onClose={() => setI(null)}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        {s && (
          <>
            <div className="bar">
              <span className="muted">{i! + 1} of {shots.length}</span>
              <div className="btns" style={{ alignItems: 'center' }}>
                <button className="round" style={{ width: 48, height: 48 }} type="button" aria-label="Previous screen" onClick={() => go(-1)}><Arrow back /></button>
                <button className="round" style={{ width: 48, height: 48 }} type="button" aria-label="Next screen" onClick={() => go(1)}><Arrow /></button>
                <button className="btn" type="button" onClick={() => setI(null)}>Close</button>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="stage"><img src={asset(s.src)} alt={`${name}: ${s.title}`} /></div>
            <div className="say"><p className="name">{s.title}</p><p className="muted" style={{ marginTop: 6 }}>{s.caption}{s.demo ? ' Shown on a made-up demo case.' : ''}</p></div>
          </>
        )}
      </dialog>
    </>
  );
}
