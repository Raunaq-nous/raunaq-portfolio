'use client';
import { useEffect, useRef, useState } from 'react';
/** A long list you can search. The list itself is static HTML, so it works without this. */
export default function Catalogue({ html, label }: { html: string; label: string }) {
  const [q, setQ] = useState(''), [n, setN] = useState<number | null>(null), ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = q.trim().toLowerCase(); let c = 0;
    ref.current!.querySelectorAll('li').forEach((li) => { const hit = !t || li.textContent!.toLowerCase().includes(t); li.hidden = !hit; if (hit) c++; });
    ref.current!.querySelectorAll('ul').forEach((ul) => { const none = ![...ul.children].some((x) => !(x as HTMLElement).hidden); ul.hidden = none; const h = ul.previousElementSibling as HTMLElement | null; if (h && /^H[1-4]$/.test(h.tagName)) h.hidden = none; });
    setN(t ? c : null);
  }, [q]);
  return <><div className="find"><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={label} aria-label={label} /><span className="muted" aria-live="polite">{n === null ? '' : n ? `${n} found` : 'Nothing matches'}</span></div><div ref={ref} className="prose catalogue" dangerouslySetInnerHTML={{ __html: html }} /></>;
}
