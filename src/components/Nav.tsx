'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowNE, GITHUB, LINKEDIN } from './links';
import { ModeToggle } from './Mode';

const items = [['/', 'Home'], ['/work/', 'Builds'], ['/design/', 'Design'], ['/strategy/', 'Strategy'], ['/beyond/', 'Beyond'], ['/thinking/', 'Curiosities']];

export default function Nav() {
  const path = usePathname() || '/';
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const on = (h: string) => (h === '/' ? path === '/' : path.startsWith(h.slice(0, -1)));
  return (
    <header>
      <a className="skip" href="#main">Skip to content</a>
      <nav className="nav" aria-label="Main" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
        <button className="menu" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <ul id="menu" className={open ? 'open' : ''}>
          {items.map(([h, l]) => (
            <li key={h}><Link href={h} aria-current={on(h) ? 'page' : undefined} onClick={() => setOpen(false)}>{l}</Link></li>
          ))}
        </ul>
        <div className="btns">
          <ModeToggle />
          <a className="btn gh" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn primary" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Message me<ArrowNE /></a>
        </div>
      </nav>
    </header>
  );
}
