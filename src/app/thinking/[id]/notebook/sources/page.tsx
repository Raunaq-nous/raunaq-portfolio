import type { Metadata } from 'next';
import Link from 'next/link';
import Shell from '@/components/Shell';
import { Btn, Img } from '@/components/ui';
import { asset } from '@/lib/asset';
import { notebookHome, notebookTitle, notes } from '@/data/notes';
import { notebookSources } from '@/lib/notebooks';

export const dynamicParams = false;
export const generateStaticParams = () => Object.values(notebookHome).map((id) => ({ id }));
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params; return { title: `${notebookTitle[notes[id].notebook!]}, sources` }; }

export default async function Sources({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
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
