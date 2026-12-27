import type { Metadata } from 'next';
import Link from 'next/link';
import Shell from '@/components/Shell';
import { Btn, Img } from '@/components/ui';
import { asset } from '@/lib/asset';
import { notebookHome, notebookTitle, notes } from '@/data/notes';
import { notebookSources } from '@/lib/notebooks';
import { booklet, bookletIds, grades } from '@/lib/booklets';

export const dynamicParams = false;
export const generateStaticParams = () => Object.values(notebookHome).map((id) => ({ id }));
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params; return { title: `${notebookTitle[notes[id].notebook!]}, sources` }; }

export default async function Sources({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (bookletIds.includes(id)) return <Graded id={id} />;
  const nb = notes[id].notebook!, list = notebookSources(nb);
  const by = (l: string) => list.filter((s) => s.level === l).length;
  return (
    <Shell>
      <div className="top"><h1 className="display long">{list.length} sources</h1><p className="lede">Behind {notebookTitle[nb]}. Each page was captured and rated for how far it can be trusted: {by('High')} high, {by('Moderate')} moderate, {by('Low')} low, {by('Very low')} very low.</p><div className="btns"><Btn href={`/thinking/${id}/notebook/`}>Back to the notebook</Btn></div></div>
      <ol className="sources">{list.map((s) => (
        <li key={s.n} id={`r${s.n}`}>
          {s.thumb ? <a href={asset(s.full ?? s.thumb)} target="_blank" rel="noopener noreferrer"><Img src={s.thumb} alt={`Screenshot of ${s.title}`} w={400} h={250} /></a> : <div className="none">{s.host}</div>}
          <div className="stack-6" style={{ paddingTop: 16 }}>
            <h2 className="name" style={{ fontSize: 20 }}>{s.n}. {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> : s.title}</h2>
            <p className="small">{s.level} confidence <span className="muted">{s.why}</span></p>
            {s.claims.length > 0 && <details className="small"><summary style={{ cursor: 'pointer' }}>What it backs up</summary><div className="stack-6 muted" style={{ paddingTop: 8 }}>{s.claims.map((c) => <p key={c}>{c.replace(/[*=~{}]{2}/g, '')}</p>)}{s.terms.length > 0 && <p>Phrases checked: {s.terms.join(', ')}</p>}<p>{s.pages.map((p, i) => <span key={p}>{i > 0 && ', '}<Link className="text-link" href={`/thinking/${id}/notebook/#${p}`}>Entry {p}</Link></span>)}</p></div></details>}
          </div>
        </li>
      ))}</ol>
    </Shell>
  );
}

/** A booklet's sources: a plain graded list. */
function Graded({ id }: { id: string }) {
  const { sources: list, meta } = booklet(id);
  const by = (g: string) => list.filter((s) => s.grade === g).length;
  return (
    <Shell>
      <div className="top"><h1 className="display long">{list.length} sources</h1><p className="lede">Behind {meta.title}. Each one is graded: {by('A')} first-hand (A), {by('B')} second-hand but reputable (B), {by('C')} weak or unchecked (C).</p><div className="btns"><Btn href={`/thinking/${id}/notebook/`}>Back to the booklet</Btn></div></div>
      <ol className="graded">{list.map((s, i) => (
        <li key={s.id} id={`r${i + 1}`}><span className="n">{i + 1}</span><span className={`grade ${s.grade}`} title={grades[s.grade]}>{s.grade}</span>
          <div className="stack-6"><h2 className="name">{s.url ? <a className="text-link" href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> : s.title}</h2><p className="muted">{[s.by, s.date].filter(Boolean).join(', ')}</p><p>{s.claim}</p></div></li>
      ))}</ol>
    </Shell>
  );
}
