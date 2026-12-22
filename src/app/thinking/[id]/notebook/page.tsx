import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import { Btn } from '@/components/ui';
import { notebookHome, notebookTitle, notes } from '@/data/notes';
import { renderNotebook } from '@/lib/notebooks';

export const dynamicParams = false;
export const generateStaticParams = () => Object.values(notebookHome).map((id) => ({ id }));
export function generateMetadata({ params }: { params: { id: string } }): Metadata { return { title: `${notebookTitle[notes[params.id].notebook!]}, research notebook` }; }
const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function Notebook({ params: { id } }: { params: { id: string } }) {
  const nbId = notes[id].notebook!, nb = renderNotebook(nbId, id);
  return (
    <Shell>
      <div className="top"><h1 className="display long">{notebookTitle[nbId]}</h1><p className="lede">{nb.meta.subtitle}. {nb.entries} entries, {nb.sources} sources. Started {day(nb.meta.started)}, last updated {day(nb.meta.updated)}.</p><div className="btns"><Btn primary href={`/thinking/${id}/notebook/sources/`}>See every source</Btn><Btn href={`/thinking/${id}/`}>The idea behind it</Btn></div></div>
      <div className="read">
        <aside aria-label="Sections">{nb.sections.map((s) => <a key={s.id} href={`#sec-${s.id}`}>{s.name}</a>)}</aside>
        <div>
          <div className="prose" style={{ marginBottom: 72 }} dangerouslySetInnerHTML={{ __html: nb.intro }} />
          {nb.sections.map((s) => <section key={s.id} id={`sec-${s.id}`} className="sec"><h2 className="display long" style={{ marginBottom: 40 }}>{s.name}</h2><div dangerouslySetInnerHTML={{ __html: s.html }} /></section>)}
          {nb.loose && <section className="sec" dangerouslySetInnerHTML={{ __html: nb.loose }} />}
        </div>
      </div>
    </Shell>
  );
}
