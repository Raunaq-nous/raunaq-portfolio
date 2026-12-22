'use client';
import Link from 'next/link';
import { useState } from 'react';
import { asset } from '@/lib/asset';
import { tone, type Volume } from '@/data/shelf';

/** A shelf of real books. Point at a spine and the book turns to face you. */
export default function Shelf({ books }: { books: Volume[] }) {
  const [on, setOn] = useState(0);
  const b = books[on];
  return (
    <div className="shelf-wrap">
      <ul className="shelf">
        {books.map((v, i) => (
          <li key={v.id} className={i === on ? 'on' : ''} style={tone(v)} onMouseEnter={() => setOn(i)}>
            <Link href={v.href} onFocus={() => setOn(i)} onClick={(e) => { if (i !== on && matchMedia('(hover: none) and (min-width: 821px)').matches) { e.preventDefault(); setOn(i); } }}>
              <span className="book">
                <span className="spine" aria-hidden><span>{v.short}</span><i /></span>
                <span className="cover">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={asset(`/media/books/${v.id}.webp`)} alt="" loading={i < 5 ? 'eager' : 'lazy'} /><b>{v.title}</b></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="shelf-note" aria-live="polite"><p className="muted">{b.kind}</p><p className="title">{b.line}</p><Link className="btn primary" href={b.href}>Open it</Link></div>
    </div>
  );
}
