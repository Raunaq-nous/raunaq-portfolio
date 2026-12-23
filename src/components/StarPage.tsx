import { stars } from '@/data/stars';
import Shell from './Shell';
import { Img, LinkCard } from './ui';
/** A star product before its build is added: what it is, how it works, and what will be here. */
export default function StarPage({ slug }: { slug: string }) {
  const s = stars.find((x) => x.slug === slug)!, other = stars.find((x) => x.slug !== slug)!;
  return (
    <Shell>
      <div className="top"><h1 className="display">{s.name}</h1><p className="lede">{s.line}</p></div>
      <div className="starhero"><Img src={`/media/art/${s.art}.webp`} alt="" eager /></div>
      <section className="section split"><h2 className="title">What it is</h2><p className="lede">{s.what}</p></section>
      <section className="section split"><h2 className="title">How it works</h2><ol className="steps">{s.how.map(([n, t], i) => <li key={n}><span className="n">{i + 1}</span><div className="stack-6"><h3 className="name">{n}</h3><p className="muted">{t}</p></div></li>)}</ol></section>
      {s.parts && <section className="section"><div className="head"><h2 className="title">What it builds first</h2></div><div className="stars">{s.parts.map((p) => <div key={p.id} id={p.id} className={`star ${p.id}`}><Img src={`/media/art/${p.art}.webp`} alt="" /><div><h3 className="title">{p.name}</h3><p>{p.line}</p></div></div>)}</div></section>}
      <section className="section split"><h2 className="title">Coming to this page</h2><ul className="lines lede">{s.coming.map((c) => <li key={c}>{c}</li>)}</ul></section>
      <section className="section"><div className="tiles even"><LinkCard blue href={`/work/${other.slug}/`} title={other.name} text={other.line} /><LinkCard href="/work/" title="All 32 builds" text="The tools that taught the factory how to build." /></div></section>
    </Shell>
  );
}
