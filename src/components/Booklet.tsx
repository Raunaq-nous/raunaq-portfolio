import Link from 'next/link';
import Shell from './Shell';
import { NextBook, Spread } from './Spread';
import { Btn } from './ui';
import { tone, volume } from '@/data/shelf';
import { booklet, chapterHref } from '@/lib/booklets';

const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
/** The front of a long booklet: cover, contents by part, and the way in. */
export default function BookletHome({ id }: { id: string }) {
  const b = booklet(id), pages = b.chapters.reduce((n, c) => n + c.leaves.length, 0);
  return (
    <Shell>
      <Spread id={id} title={b.meta.title} line={`${b.meta.subtitle}.`} facts={[['Chapters', b.chapters.length], ['Pages', pages], ['Sources', b.sources.length], ['Last checked', day(b.meta.updated)]]}>
        <div className="btns"><Btn primary href={chapterHref(id, b.chapters[0].id)}>Start reading</Btn><Btn href={`/thinking/${id}/notebook/sources/`}>See every source</Btn><Btn href={`/thinking/${id}/`}>The idea behind it</Btn></div>
      </Spread>
      <section className="section toc" style={tone(volume(id))}>
        {b.parts.map((p, i) => <div key={p} className="toc-part"><h2 className="title">{p}</h2><ol>{b.chapters.map((c, n) => c.part === i && <li key={c.id}><Link href={chapterHref(id, c.id)}><span className="n">{n + 1}</span><span><b>{c.title}</b><span className="muted">{c.intro}</span></span><span className="muted pp">{c.leaves.length} {c.leaves.length === 1 ? 'page' : 'pages'}</span></Link></li>)}</ol></div>)}
      </section>
      <section className="section"><div className="tiles three">
        <Link className="link-card" href={chapterHref(id, 'path')}><span className="title">{b.path.title}</span><span className="muted">{b.path.steps.length} steps, each with what to read</span></Link>
        <Link className="link-card" href={chapterHref(id, 'practice')}><span className="title">Practice</span><span className="muted">{b.chapters.flatMap((c) => c.leaves.flatMap((l) => l.checks)).length} questions, answers hidden</span></Link>
        <Link className="link-card" href={chapterHref(id, 'words')}><span className="title">The words</span><span className="muted">{b.terms.length} terms in plain language</span></Link>
      </div></section>
      <NextBook id={id} />
    </Shell>
  );
}
