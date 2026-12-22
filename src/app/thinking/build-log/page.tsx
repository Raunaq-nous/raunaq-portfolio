import type { Metadata } from 'next';
import Link from 'next/link';
import Shell, { Top } from '@/components/Shell';
import { Img, LinkCard } from '@/components/ui';
import { getProject } from '@/data/projects';
import { BUILD_OF, blueprintList } from '@/lib/blueprints';
import { across, logOf } from '@/lib/tours';

export const metadata: Metadata = { title: 'What fourteen builds taught me', description: across.intro };

export default function BuildLog() {
  return (
    <Shell>
      <Top long title={across.title}><p className="lede">{across.intro}</p></Top>
      <div className="vis tall"><Img eager className="fill" src="/media/art/fourteen.webp" alt="Fourteen white cubes on a test rig, one of them cracked and glowing blue" /></div>
      <section className="section split"><h2 className="title">What kept breaking</h2><ol className="steps">{across.broke.map(([t, d], i) => <li key={t}><span className="n">{i + 1}</span><div><h4>{t}</h4><p className="muted">{d}</p></div></li>)}</ol></section>
      <section className="section split"><h2 className="title">What kept saving me</h2><ol className="steps">{across.learned.map((t, i) => <li key={t}><span className="n">{i + 1}</span><p className="lede">{t}</p></li>)}</ol></section>
      <section className="section split"><h2 className="title">What connects them</h2><ol className="steps">{across.connect.map(([t, d], i) => <li key={t}><span className="n">{i + 1}</span><div><h4>{t}</h4><p className="muted">{d}</p></div></li>)}</ol></section>
      <section className="section"><div className="head"><h2 className="display long">The fourteen</h2></div>
        <ul className="roles">{blueprintList().map((b) => { const slug = BUILD_OF[b.slug]; return <li key={b.slug}><Link href={`/work/${slug}/#story`} className="fourteen"><h3 className="title">{getProject(slug)!.name}</h3><p>{logOf(b.slug)!.hook}</p></Link></li>; })}</ul></section>
      <section className="section"><div className="tiles even"><LinkCard blue href="/thinking/across/" title="Across the builds" text="The longer version, with the evidence." /><LinkCard href="/thinking/method/" title="The shared method" text="How the blueprints work, and the vocabulary behind them." /></div></section>
    </Shell>
  );
}
