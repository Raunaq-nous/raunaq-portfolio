import Link from 'next/link';
import type { ReactNode } from 'react';
import { Img } from './ui';
import { shelf, tone, volume } from '@/data/shelf';

/** The opening of a book: cover plate on the left page, title page on the right. */
export function Spread({ id, title, line, facts, contents, children }: { id: string; title?: string; line?: string; facts?: [string, ReactNode][]; contents?: [string, string][]; children?: ReactNode }) {
  const v = volume(id);
  return (
    <div className="spread" style={tone(v)}>
      <div className="plate"><Img eager src={`/media/books/${id}.webp`} alt="" /></div>
      <div className="titlepage">
        <Link className="back" href="/thinking/">Back to the shelf</Link>
        <h1 className="display long">{title ?? v.title}</h1>
        <p className="lede">{line ?? v.line}</p>
        {contents && <ol className="contents">{contents.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}</ol>}
        {children}
        {facts && <dl>{facts.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
      </div>
    </div>
  );
}

/** The next book along, at the end of every volume. */
export function NextBook({ id }: { id: string }) {
  const n = shelf[(shelf.findIndex((v) => v.id === id) + 1) % shelf.length];
  return <section className="section"><Link className="nextbook" href={n.href} style={tone(n)}><span><span className="muted">Next on the shelf</span><span className="display long">{n.title}</span></span><Img src={`/media/books/${n.id}.webp`} alt="" /></Link></section>;
}
