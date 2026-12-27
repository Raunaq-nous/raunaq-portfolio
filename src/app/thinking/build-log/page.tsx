import type { Metadata } from 'next';
import Link from 'next/link';
import Shell from '@/components/Shell';
import { NextBook, Spread } from '@/components/Spread';
import { getAnyProject } from '@/data/projects';
import { isSpur } from '@/data/spur';
import { BUILD_OF, blueprintList } from '@/lib/blueprints';
import { across, logOf } from '@/lib/tours';

export const metadata: Metadata = { title: 'What fourteen builds taught me', description: across.intro };

export default function BuildLog() {
  return (
    <Shell>
      <Spread id="build-log" title={across.title} line={across.intro} contents={[['What kept breaking', '#broke'], ['What kept saving me', '#saved'], ['What connects them', '#connect'], ['The fourteen', '#fourteen']]} />
      <section className="section split" id="broke"><h2 className="title">What kept breaking</h2><ol className="steps">{across.broke.map(([t, d], i) => <li key={t}><span className="n">{i + 1}</span><div><h4>{t}</h4><p className="muted">{d}</p></div></li>)}</ol></section>
      <section className="section split" id="saved"><h2 className="title">What kept saving me</h2><ol className="steps">{across.learned.map((t, i) => <li key={t}><span className="n">{i + 1}</span><p className="lede">{t}</p></li>)}</ol></section>
      <section className="section split" id="connect"><h2 className="title">What connects them</h2><ol className="steps">{across.connect.map(([t, d], i) => <li key={t}><span className="n">{i + 1}</span><div><h4>{t}</h4><p className="muted">{d}</p></div></li>)}</ol></section>
      <section className="section" id="fourteen"><div className="head"><h2 className="display long">The fourteen</h2></div>
        <ul className="roles">{blueprintList().map((b) => { const slug = BUILD_OF[b.slug]; return <li key={b.slug}><Link href={isSpur(slug) ? `/work/${slug}/blueprint/` : `/work/${slug}/#story`} className="fourteen"><h3 className="title">{getAnyProject(slug)!.name}</h3><p>{logOf(b.slug)!.hook}</p></Link></li>; })}</ul></section>
      <NextBook id="build-log" />
    </Shell>
  );
}
