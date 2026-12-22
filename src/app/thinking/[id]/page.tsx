import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import Signature from '@/components/Signature';
import { Img, LinkCard, Paras, ToolTile } from '@/components/ui';
import Link from 'next/link';
import { curiosities } from '@/data/curiosities';
import { researchThreads } from '@/data/research';
import { notebookTitle, notes, sentence } from '@/data/notes';
import { getProject } from '@/data/projects';
import { groups } from '@/data/tools';
import { renderNotebook } from '@/lib/notebooks';

export const dynamicParams = false;
export const generateStaticParams = () => curiosities.map((c) => ({ id: c.id }));
const get = (id: string) => curiosities.find((c) => c.id === id)!;
export function generateMetadata({ params }: { params: { id: string } }): Metadata { return { title: sentence(get(params.id).title), description: notes[params.id].hook }; }

export default function Curiosity({ params: { id } }: { params: { id: string } }) {
  const c = get(id), n = notes[id];
  const threads = researchThreads.filter((t) => t.id === c.thread || (id === 'agentic-ai-industries' && t.id !== 'career-simulation'));
  const nb = n.notebook ? renderNotebook(n.notebook, id) : null;
  const many = n.built.length > 6;
  return (
    <Shell>
      <div className="top"><h1 className="display long">{sentence(c.title)}</h1><p className="lede">{n.hook}</p></div>
      {n.art ? <div className="vis tall"><Img eager className="fill" src={`/media/art/${n.art}.webp`} alt="" /></div> : <div className="toolhero"><Signature slug={n.sig!} /></div>}
      <dl className="facts"><div><dt>Since</dt><dd>{n.since}</dd></div><div><dt>My role in it</dt><dd>{n.kind}</dd></div><div><dt>Status</dt><dd>{c.status === 'ACTIVE' ? 'Active' : 'Ongoing'}</dd></div><div><dt>Builds from it</dt><dd>{n.built.length}</dd></div></dl>
      <section className="section"><p className="title" style={{ maxWidth: '22em' }}>{c.thesis}</p></section>
      <section className="section split"><h2 className="title">What I see</h2><p className="lede">{n.see}</p></section>
      <section className="section split" style={{ paddingTop: 72 }}><h2 className="title">What I’m doing about it</h2><p className="lede">{n.doing}</p></section>
      {n.threads && <section className="section"><div className="tiles even">{n.threads.map((t) => <div key={t.title} className="panel"><h2 className="title">{t.title}</h2><div className="stack-20"><p>{t.see}</p><p className="muted">{t.doing}</p></div></div>)}</div></section>}
      <section className="section split"><h2 className="title">In my own words</h2><div className="stack-20"><Paras text={c.calm} /></div></section>
      <section className="section split"><h2 className="title">Under the hood</h2><div className="stack-20 muted"><Paras text={c.nerd} /><div className="pills" style={{ paddingTop: 12, color: 'var(--ink)' }}>{c.tags.map((t) => <span className="pill" key={t}>{t}</span>)}</div></div></section>
      {nb && <section className="section"><LinkCard blue href={`/thinking/${id}/notebook/`} title={`Open the notebook: ${notebookTitle[n.notebook!]}`} text={`${nb.entries} dated entries and ${nb.sources} sources, each captured and rated.`} /></section>}
      {(threads.length > 0 || n.questions.length > 0) && <section className="section"><div className="head"><h2 className="title">Still open</h2></div>{n.questions.map((q) => <p key={q} className="title" style={{ maxWidth: '22em', marginBottom: 44 }}>{q}</p>)}{threads.map((t) => <details key={t.id} className="more"><summary className="name">{t.title}</summary><div className="stack-20"><p>{t.calm}</p><p className="muted">{t.nerd}</p></div></details>)}</section>}
      <section className="section"><div className="head"><h2 className="title">What came out of it</h2></div>
        {many ? <div className="index" style={{ gridTemplateColumns: '2fr 1fr' }}>{groups.map((g) => { const s = g.slugs.filter((x) => n.built.includes(x)); return s.length ? <div key={g.id}><h3>{g.label}, {s.length}</h3><ul className={s.length > 12 ? 'cols' : ''}>{s.map((x) => <li key={x}><Link href={`/work/${x}/`}>{getProject(x)!.name}</Link></li>)}</ul></div> : null; })}</div>
          : <div className="tiles one">{n.built.map((s) => <ToolTile key={s} slug={s} />)}</div>}</section>
    </Shell>
  );
}
