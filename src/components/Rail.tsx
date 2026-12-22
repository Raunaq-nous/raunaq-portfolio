'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Heading with arrows over a sideways row of cards. */
export default function Rail({ title, label, children }: { title: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  useEffect(() => {
    const el = ref.current!;
    const f = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    f();
    el.addEventListener('scroll', f, { passive: true });
    window.addEventListener('resize', f);
    return () => { el.removeEventListener('scroll', f); window.removeEventListener('resize', f); };
  }, []);
  const go = (d: number) => {
    const el = ref.current!;
    const card = el.firstElementChild as HTMLElement;
    el.scrollBy({ left: d * (card.offsetWidth + 28), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <>
      <div className="head">
        <h2 className="display">{title}</h2>
        <div className="rounds">
          <button className="round" type="button" aria-label={`Previous ${label}`} disabled={edge.start} onClick={() => go(-1)}><Arrow back /></button>
          <button className="round" type="button" aria-label={`Next ${label}`} disabled={edge.end} onClick={() => go(1)}><Arrow /></button>
        </div>
      </div>
      <div className="rail" ref={ref} tabIndex={0} role="region" aria-label={title}>{children}</div>
    </>
  );
}

export function Arrow({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden style={back ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M2.5 9h13M10 3.5L15.5 9 10 14.5" />
    </svg>
  );
}
