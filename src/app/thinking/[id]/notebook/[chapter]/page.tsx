import type { Metadata } from 'next';
import Link from 'next/link';
import Shell from '@/components/Shell';
import Pages from '@/components/Notebook';
import { Btn } from '@/components/ui';
import { tone, volume } from '@/data/shelf';
import { asset } from '@/lib/asset';
import { booklet, bookletIds, chapterHref, chapterLeaves, checksHtml, extras, pageAt, rich } from '@/lib/booklets';

type P = { params: Promise<{ id: string; chapter: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => bookletIds.flatMap((id) => [...booklet(id).chapters.map((c) => c.id), ...extras].map((chapter) => ({ id, chapter })));
const name: Record<string, string> = { words: 'The words', practice: 'Practice' };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { id, chapter } = await params, b = booklet(id), c = b.chapters.find((x) => x.id === chapter);
  return { title: `${c?.title ?? name[chapter] ?? b.path.title}, ${b.meta.title}`, description: c?.intro };
}

export default async function BookletChapter({ params }: P) {
  const { id, chapter } = await params;
  const b = booklet(id), at = b.chapters.findIndex((c) => c.id === chapter), c = b.chapters[at], home = `/thinking/${id}/notebook/`;
  const back = <Link className="text-link" href={home}>{b.meta.title}</Link>;
  if (chapter === 'words') {
    const groups = [...new Set(b.terms.map((t) => t.group))];
    return <Shell><div className="top chap"><p>{back}</p><h1 className="display">The words</h1><p className="lede">Every term in the booklet, in plain language first.</p></div>
      {groups.map((g) => <section key={g} className="section split"><h2 className="title">{g}</h2><dl className="words">{b.terms.filter((t) => t.group === g).map((t) => <div key={t.term}><dt>{t.term}{t.short && <span className="muted">, {t.short}</span>}</dt><dd><p>{t.plain}</p>{(t.tech || t.example) && <details><summary>In detail</summary>{t.tech && <p>{t.tech}</p>}{t.example && <p className="muted">For example: {t.example}</p>}</details>}</dd></div>)}</dl></section>)}</Shell>;
  }
  if (chapter === 'practice') return <Shell><div className="top chap"><p>{back}</p><h1 className="display">Practice</h1><p className="lede">Say your answer out loud, then open it. Come back to the ones you missed tomorrow.</p></div>
    {b.chapters.map((x) => { const q = x.leaves.flatMap((l) => l.checks); return q.length > 0 && <section key={x.id} className="section split"><h2 className="title"><Link href={chapterHref(id, x.id)}>{x.title}</Link></h2><div className="prose" dangerouslySetInnerHTML={{ __html: checksHtml(id, q) }} /></section>; })}</Shell>;
  if (chapter === 'path') return <Shell><div className="top chap"><p>{back}</p><h1 className="display long">{b.path.title}</h1><p className="lede">{b.path.intro}</p></div>
    {(b.path.phases?.length ?? 0) > 0 && <dl className="phases">{b.path.phases!.map((p) => <div key={p.name}><dt>{p.name}</dt><dd><span className="muted">Steps {p.from} to {p.to}</span><br />{p.what}</dd></div>)}</dl>}
    <ol className="steps">{b.path.steps.map((s, i) => <li key={s.title}><span className="n">{i + 1}</span><div className="stack-20"><div className="stack-6"><h2 className="title">{s.title}</h2><p>{s.what}</p></div>{s.how.length > 0 && <ul className="how">{s.how.map((h) => <li key={h} dangerouslySetInnerHTML={{ __html: rich(id, h) }} />)}</ul>}{s.success.length > 0 && <p><span className="muted">You are done when: </span>{s.success.join(' ')}</p>}{s.read.length > 0 && <p className="muted">Read {s.read.map((r, j) => { const p = pageAt(id, r); return <span key={r}>{j > 0 && ', '}<Link className="text-link" href={p.href}>{p.title}</Link></span>; })}</p>}</div></li>)}</ol></Shell>;
  const next = b.chapters[at + 1];
  const leaves = chapterLeaves(id, c);
  return (
    <Shell>
      <div className="top chap"><p>{back}<span className="muted">, chapter {at + 1} of {b.chapters.length}</span></p><h1 className="display long">{c.title}</h1><p className="lede">{c.intro}</p></div>
      <noscript><style>{'.leafs[hidden]{display:grid!important;margin-top:24px}.nb-bar{display:none}'}</style></noscript>
      <Pages leaves={leaves} sections={leaves.map((l) => ({ id: l.id, name: l.title }))} style={tone(volume(id))} where={c.title} next={next ? { href: asset(chapterHref(id, next.id)), label: `Next chapter: ${next.title}` } : { href: asset(chapterHref(id, 'practice')), label: 'Try the practice questions' }} />
      <div className="btns" style={{ marginTop: 48 }}><Btn href={home}>All chapters</Btn>{at > 0 && <Btn href={chapterHref(id, b.chapters[at - 1].id)}>Previous chapter</Btn>}<Btn href={`${home}sources/`}>Every source</Btn></div>
    </Shell>
  );
}
