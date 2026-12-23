'use client';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';

/** The architecture diagram. The picture opens the live one: zoom, search, follow a path, dark or light, export. */
export default function Architecture({ slug, name, title, w, h, small }: { slug: string; name: string; title: string; w: number; h: number; small?: boolean }) {
  const [open, set] = useState(false), box = useRef<HTMLDialogElement>(null), file = asset(`/architecture/${slug}.html`);
  useEffect(() => {
    const d = box.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  return (
    <>
      <button type="button" className={`archi${small ? ' small' : ''}`} onClick={() => set(true)} aria-label={`${name}, ${title}. Open the architecture diagram`}>
        <span className="sheet">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(`/architecture/${slug}.webp`)} alt={`Architecture of ${name} in three layers: the people who use it, the services that do the work, and what it runs on`} width={w} height={h} loading="lazy" decoding="async" />
        </span>
        {small ? <span className="cap"><span className="name">{name}</span><span className="muted">{title.charAt(0).toUpperCase() + title.slice(1)}</span></span> : <span className="btn primary zoom">Open and zoom</span>}
      </button>
      <dialog ref={box} className="box archibox" aria-label={`${name}, architecture`} onClose={() => set(false)}>
        {open && (
          <>
            <div className="bar">
              <span className="muted">Scroll to move. Use + and − to zoom. Click a box to see what it touches.</span>
              <div className="btns"><a className="btn" href={file} target="_blank" rel="noreferrer">Open in its own tab</a><button className="btn" type="button" onClick={() => set(false)}>Close</button></div>
            </div>
            <iframe src={file} title={`${name}, architecture diagram`} />
          </>
        )}
      </dialog>
    </>
  );
}
