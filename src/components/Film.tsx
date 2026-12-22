'use client';
import { useRef, useState } from 'react';
import { asset } from '@/lib/asset';

/** A tool's film. One big button to start it, then the browser's own controls. */
export default function Film({ slug, name }: { slug: string; name: string }) {
  const v = useRef<HTMLVideoElement>(null), [on, set] = useState(false), at = (f: string) => asset(`/media/projects/${slug}/film.${f}`);
  return (
    <div className="movie">
      <video ref={v} src={at('mp4')} poster={at('webp')} controls={on} playsInline preload="none" onPlay={() => set(true)} aria-label={`${name}, the film`}><track kind="captions" src={at('vtt')} srcLang="en" label="English" /></video>
      {!on && <button type="button" onClick={() => { set(true); v.current?.play(); }}><svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path d="M1 1.5v15l14-7.5z" fill="currentColor" /></svg>Watch the film</button>}
    </div>
  );
}
