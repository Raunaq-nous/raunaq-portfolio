'use client';
import { useRef, useState } from 'react';
import { asset } from '@/lib/asset';

export type Walk = { length: number; scenes: { t: number; title: string; text: string }[] };
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** The tool in use, screen by screen, with the words beside it. Press any part of the script to jump there. */
export default function Walkthrough({ slug, name, walk }: { slug: string; name: string; walk: Walk }) {
  const v = useRef<HTMLVideoElement>(null), [on, set] = useState(false), [now, tick] = useState(-1), at = (f: string) => asset(`/media/projects/${slug}/demo-tour.${f}`);
  const go = (t: number) => { const x = v.current; if (!x) return; set(true); const jump = () => { x.currentTime = t + 0.05; }; if (x.readyState) jump(); else x.addEventListener('loadedmetadata', jump, { once: true }); void x.play(); };
  return (
    <div className="walk">
      <div className="movie">
        <video ref={v} src={at('mp4')} poster={at('webp')} controls={on} playsInline preload="none" onPlay={() => set(true)} onTimeUpdate={(e) => { const s = e.currentTarget.currentTime; tick(walk.scenes.findLastIndex((x) => x.t <= s + 0.1)); }} aria-label={`${name}, a walkthrough of every screen`}><track kind="captions" src={at('vtt')} srcLang="en" label="English" /></video>
        {!on && <button type="button" onClick={() => go(0)}><svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path d="M1 1.5v15l14-7.5z" fill="currentColor" /></svg>Watch the walkthrough</button>}
      </div>
      <ol className="script" aria-label="The script">
        {walk.scenes.map((s, i) => <li key={i}><button type="button" onClick={() => go(s.t)} aria-current={now === i || undefined}><b>{s.title}</b><i>{clock(s.t)}</i><span>{s.text}</span></button></li>)}
      </ol>
    </div>
  );
}
