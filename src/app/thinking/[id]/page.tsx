import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import Layers from '@/components/Layers';
import { NextBook, Spread } from '@/components/Spread';
import { tone, volume } from '@/data/shelf';
import { Img, Paras, ToolTile } from '@/components/ui';
import Link from 'next/link';
import { curiosities } from '@/data/curiosities';
import { researchThreads } from '@/data/research';
import { notebookTitle, notes, sentence } from '@/data/notes';
import { getProject } from '@/data/projects';
import { groups } from '@/data/tools';
import { renderNotebook } from '@/lib/notebooks';
import { bookletCard, bookletIds } from '@/lib/booklets';

export const dynamicParams = false;
export const generateStaticParams = () => curiosities.map((c) => ({ id: c.id }));
const get = (id: string) => curiosities.find((c) => c.id === id)!;
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params; return { title: sentence(get(id).title), description: notes[id].hook }; }

export default async function Curiosity({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = get(id), n = notes[id];
  const threads = researchThreads.filter((t) => t.id === c.thread || (id === 'agentic-ai-industries' && t.id !== 'career-simulation'));
  const long = bookletIds.includes(id) ? bookletCard(id) : null;
  const nb = long ?? (n.notebook ? renderNotebook(n.notebook, id) : null);
  const many = n.built.length > 6;
  return (
    <Shell>
      <Spread id={id} title={sentence(c.title)} contents={[['What I see', '#see'], ['What I’m doing about it', '#doing'], ['Two layers of the same idea', '#layers'], ...(nb ? [['The notebook inside', '#notebook'] as [string, string]] : []), ...(threads.length || n.questions.length ? [['Still open', '#open'] as [string, string]] : []), ['What came out of it', '#built']]}
        facts={[['Since', n.since], ['My role in it', n.kind], ['Status', c.status === 'ACTIVE' ? 'Active' : 'Ongoing'], ['Builds from it', n.built.length]]} />
      <section className="section"><p className="epigraph">{c.thesis}</p></section>
      <section className="section split" id="see"><h2 className="title">What I see</h2><p className="lede">{n.see}</p></section>
      <section className="section split" id="doing" style={{ paddingTop: 72 }}><h2 className="title">What I’m doing about it</h2><p className="lede">{n.doing}</p></section>
      {n.threads && <section className="section"><div className="tiles even">{n.threads.map((t) => <div key={t.title} className="panel"><h2 className="title">{t.title}</h2><div className="stack-20"><p>{t.see}</p><p className="muted">{t.doing}</p></div></div>)}</div></section>}
      <section className="section split" id="layers"><h2 className="title">Two layers of the same idea</h2><Layers plain={<Paras text={c.calm} />} deep={<><Paras text={c.nerd} /><div className="pills" style={{ paddingTop: 12 }}>{c.tags.map((t) => <span className="pill" key={t}>{t}</span>)}</div></>} /></section>
      {nb && <section className="section" id="notebook"><Link href={`/thinking/${id}/notebook/`} className="openbook wide" style={tone(volume(id))}><span className="leaf left"><Img src={`/media/books/${id}.webp`} alt="" /><span className="title">{notebookTitle[n.notebook!]}</span></span><span className="leaf right"><span className="title">{long ? 'Open the booklet' : 'Open the notebook'}</span><span className="muted">{long ? `${long.chapters} chapters, ${long.entries} pages and ${long.sources} graded sources.` : `${nb.entries} dated entries and ${nb.sources} sources, each captured and rated.`}</span><span className="count">{nb.sections.map((s) => s.name).join(', ')}</span></span></Link></section>}
      {(threads.length > 0 || n.questions.length > 0) && <section className="section" id="open"><div className="head"><h2 className="title">Still open</h2></div>{n.questions.map((q) => <p key={q} className="title" style={{ maxWidth: '22em', marginBottom: 44 }}>{q}</p>)}{threads.map((t) => <details key={t.id} className="more"><summary className="name">{t.title}</summary><div className="stack-20"><p>{t.calm}</p><p className="muted">{t.nerd}</p></div></details>)}</section>}
      <section className="section" id="built"><div className="head"><h2 className="title">What came out of it</h2></div>
        {many ? <div className="index" style={{ gridTemplateColumns: '2fr 1fr' }}>{groups.map((g) => { const s = g.slugs.filter((x) => n.built.includes(x)); return s.length ? <div key={g.id}><h3>{g.label}, {s.length}</h3><ul className={s.length > 12 ? 'cols' : ''}>{s.map((x) => <li key={x}><Link href={`/work/${x}/`}>{getProject(x)!.name}</Link></li>)}</ul></div> : null; })}</div>
          : <div className="tiles one">{n.built.map((s) => <ToolTile key={s} slug={s} />)}</div>}</section>
      <NextBook id={id} />
    </Shell>
  );
}
