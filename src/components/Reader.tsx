'use client';
import { useState } from 'react';

interface Sec { title: string; views: string[] | null; html: string }
/** The full blueprint, whole or as one role. */
export default function Reader({ sections, preamble, views }: { sections: Sec[]; preamble: string; views: { key: string; label: string }[] }) {
  const [v, setV] = useState('full');
  const show = (s: Sec) => v === 'full' || !s.views || s.views.includes(v);
  const id = (i: number) => `s${i + 1}`;
  return (
    <>
      <div className="tabs" role="group" aria-label="Read the blueprint as">{views.map((x) => <button key={x.key} type="button" aria-pressed={v === x.key} onClick={() => setV(x.key)}>{x.label}</button>)}</div>
      <div className="read" data-view={v}>
        <aside aria-label="In this blueprint">{sections.map((s, i) => show(s) && <a key={i} href={`#${id(i)}`}>{s.title}</a>)}</aside>
        <div>
          {preamble.trim() && <div className="prose sec" dangerouslySetInnerHTML={{ __html: preamble }} />}
          {sections.map((s, i) => <section key={i} id={id(i)} className="prose sec" hidden={!show(s)}><h2>{s.title}</h2><div className="prose" dangerouslySetInnerHTML={{ __html: s.html }} /></section>)}
        </div>
      </div>
    </>
  );
}
