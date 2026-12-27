import type { Metadata } from 'next';
import Reader from '@/components/Reader';
import Shell from '@/components/Shell';
import { Btn } from '@/components/ui';
import { getAnyProject } from '@/data/projects';
import { isSpur, spurHref } from '@/data/spur';
import { BLUEPRINT_OF, VIEWS, renderBlueprint } from '@/lib/blueprints';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(BLUEPRINT_OF).map((slug) => ({ slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${getAnyProject(slug)!.name} blueprint` };
}
/** The write-up opens with its own title, headline and summary table; the page header already shows all three. */
const rest = (h: string) => h.replace(/<h2[\s\S]*?<\/h2>/, '').replace(/<blockquote>[\s\S]*?<\/blockquote>/, '').replace(/<div class="bp-scroll"[^>]*>\s*<table>[\s\S]*?<\/table>\s*<\/div>/, '');

export default async function Blueprint({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getAnyProject(slug)!;
  const b = renderBlueprint(BLUEPRINT_OF[slug]);
  const over = Object.entries(b.meta.overview ?? {});
  return (
    <Shell>
      <div className="top">
        <h1 className="display long">{p.name}, the blueprint</h1>
        <p className="lede">{b.meta.headline}</p>
        <div className="btns">{isSpur(slug) ? <Btn href={spurHref(slug)}>{p.name} on Spur Labs</Btn> : <Btn href={`/work/${slug}/`}>Back to {p.name}</Btn>}<Btn href="/thinking/method/">The shared method</Btn><Btn href="/thinking/bibliography/">Sources</Btn></div>
      </div>
      {over.length > 0 && <dl className="kv" style={{ maxWidth: 1000, marginBottom: 72 }}>{over.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.replace(/\*\*|`/g, '')}</dd></div>)}</dl>}
      <Reader sections={b.sections} preamble={over.length ? rest(b.preambleHtml) : b.preambleHtml} views={VIEWS.map((v) => ({ ...v }))} />
    </Shell>
  );
}
