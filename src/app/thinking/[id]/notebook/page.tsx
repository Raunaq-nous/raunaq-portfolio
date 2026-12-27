import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import Pages from '@/components/Notebook';
import { NextBook, Spread } from '@/components/Spread';
import { tone, volume } from '@/data/shelf';
import { Btn } from '@/components/ui';
import { notebookHome, notebookTitle, notes } from '@/data/notes';
import { renderNotebook } from '@/lib/notebooks';
import { bookletIds } from '@/lib/booklets';
import BookletHome from '@/components/Booklet';

export const dynamicParams = false;
export const generateStaticParams = () => Object.values(notebookHome).map((id) => ({ id }));
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params; return { title: `${notebookTitle[notes[id].notebook!]}, research notebook` }; }
const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default async function Notebook({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (bookletIds.includes(id)) return <BookletHome id={id} />;
  const nbId = notes[id].notebook!, nb = renderNotebook(nbId, id);
  return (
    <Shell>
      <Spread id={id} title={notebookTitle[nbId]} line={`${nb.meta.subtitle}.`} facts={[['Entries', nb.entries], ['Sources', nb.sources], ['Started', day(nb.meta.started)], ['Last updated', day(nb.meta.updated)]]}>
        <div className="btns"><Btn primary href="#read">Start reading</Btn><Btn href={`/thinking/${id}/notebook/sources/`}>See every source</Btn><Btn href={`/thinking/${id}/`}>The idea behind it</Btn></div>
      </Spread>
      <section className="section split"><h2 className="title">How this notebook is kept</h2><div className="prose" dangerouslySetInnerHTML={{ __html: nb.intro }} /></section>
      <section className="section" id="read"><Pages leaves={nb.leaves} sections={nb.sections} style={tone(volume(id))} /></section>
      <NextBook id={id} />
    </Shell>
  );
}
