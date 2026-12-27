import type { Metadata } from 'next';
import Link from 'next/link';
import Shell from '@/components/Shell';
import Shelf from '@/components/Shelf';
import { Img } from '@/components/ui';
import { shelf, tone, volume } from '@/data/shelf';
import { researchThreads } from '@/data/research';
import { notebookHome, notebookTitle, threadBuild } from '@/data/notes';
import { getProject } from '@/data/projects';
import { notebookIds, renderNotebook } from '@/lib/notebooks';
import { bookletCard, bookletIds } from '@/lib/booklets';

export const metadata: Metadata = { title: 'Curiosities', description: 'A shelf of ideas, research notebooks and the log of what fourteen builds taught me.' };

export default function Curiosities() {
  return (
    <Shell>
      <div className="top shelf-top"><h1 className="display">Curiosities</h1><p className="lede">Thirteen books I am still writing. Most of them turned into something I built.</p></div>
      <Shelf books={shelf} />
      <section className="section"><div className="head"><h2 className="display long">The notebooks</h2><p className="muted">Everything I read and tried along the way, with a source behind every claim. The dated ones are never quietly rewritten.</p></div>
        <div className="desk">{bookletIds.map((id) => { const b = bookletCard(id); return (
          <Link key={id} href={`/thinking/${id}/notebook/`} className="openbook" style={tone(volume(id))}>
            <span className="leaf left"><Img src={`/media/books/${id}.webp`} alt="" /><span className="title">{notebookTitle[id]}</span></span>
            <span className="leaf right"><span className="muted">{b.title}</span><span className="peek" dangerouslySetInnerHTML={{ __html: b.peek }} /><span className="count">{b.chapters} chapters, {b.entries} pages, {b.sources} sources</span></span>
          </Link>); })}{notebookIds.map((id) => { const home = notebookHome[id], nb = renderNotebook(id, home), v = volume(home), first = nb.leaves[0]; return (
          <Link key={id} href={`/thinking/${home}/notebook/`} className="openbook" style={tone(v)}>
            <span className="leaf left"><Img src={`/media/books/${home}.webp`} alt="" /><span className="title">{notebookTitle[id]}</span></span>
            <span className="leaf right"><span className="muted">{first.title}</span><span className="peek" dangerouslySetInnerHTML={{ __html: first.body.replace(/<sup>.*?<\/sup>/g, "").replace(/<\/?a\b[^>]*>/g, "") }} /><span className="count">{nb.entries} entries, {nb.sources} sources</span></span>
          </Link>); })}</div></section>
      <section className="section"><div className="head"><h2 className="display long">Open questions</h2></div>
        <div>{researchThreads.map((t) => <details className="more" key={t.id} id={t.id}><summary className="title">{t.title}</summary><div className="stack-20"><p className="lede" data-only="calm">{t.calm}</p><p className="lede" data-only="nerd">{t.nerd}</p><p><Link className="text-link" href={`/work/${threadBuild[t.id]}/`}>Where it shows up: {getProject(threadBuild[t.id])!.name}</Link></p></div></details>)}</div></section>
    </Shell>
  );
}
