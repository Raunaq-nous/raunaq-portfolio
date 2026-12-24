'use client';
import { useEffect, useState } from 'react';

/*
 * Calm and nerd: the same site at two depths. Calm is plain words for anyone; nerd is the technical version
 * for a technical reader. One switch in the nav sets it for the whole site and remembers it. Blocks marked
 * data-only="calm" or data-only="nerd" show in their mode only (see globals.css), so the two never sit side by side.
 */
type Mode = 'calm' | 'nerd';
const KEY = 'rr-theme';
const EVENT = 'rr-mode';
const read = (): Mode => (typeof document !== 'undefined' && document.documentElement.dataset.mode === 'nerd' ? 'nerd' : 'calm');

export function setMode(m: Mode) {
  document.documentElement.dataset.mode = m;
  try { localStorage.setItem(KEY, m); } catch {}
  window.dispatchEvent(new Event(EVENT));
}

function useMode(): Mode {
  const [m, setM] = useState<Mode>('calm');
  useEffect(() => {
    const on = () => setM(read());
    on();
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return m;
}

export function ModeToggle() {
  const m = useMode();
  return (
    <div className="mode" role="group" aria-label="How to read this site">
      <button type="button" aria-pressed={m === 'calm'} onClick={() => setMode('calm')} title="Calm: plain words, for anyone">Calm</button>
      <button type="button" aria-pressed={m === 'nerd'} onClick={() => setMode('nerd')} title="Nerd: the technical version" className="n">&lt;nerd/&gt;</button>
    </div>
  );
}

/** A pointer from a calm block to its technical version. */
export function ToNerd({ children }: { children: React.ReactNode }) {
  return (
    <p className="to-nerd">
      <span>{children}</span>
      <button type="button" className="btn" onClick={() => { setMode('nerd'); }}>Switch to <span className="n">&lt;nerd/&gt;</span></button>
    </p>
  );
}
