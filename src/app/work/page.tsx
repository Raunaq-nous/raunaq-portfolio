import type { Metadata } from 'next';
import Shell, { Top } from '@/components/Shell';
import { LinkCard, ToolTile } from '@/components/ui';
import LiveApps from '@/components/LiveApps';
import Stars from '@/components/Stars';
import { groups } from '@/data/tools';
import { calmBuckets, nerdBuckets, roomBuckets } from '@/data/buckets';

export const metadata: Metadata = { title: 'All 36 builds', description: 'Every AI tool, each with its own page: what it does, the real screens, and how it was built.' };

export default function Work() {
  const all = groups.flatMap((g) => g.slugs);
  const tech = nerdBuckets.map((b) => ({ b, slugs: all.filter((s) => roomBuckets[s]?.nerd === b.id) })).filter((x) => x.slugs.length);
  return (
    <Shell>
      <Top title="All 36 builds">
        <p className="lede">Every tool has its own page: what it does, the real screens, and how it was built. Fourteen of them tell the whole story, including what broke.</p>
        <nav className="btns" aria-label="Groups" data-only="calm">{groups.map((g) => <a key={g.id} className="btn" href={`#${g.id}`}>{g.label}, {g.slugs.length}</a>)}<a className="btn" href="#live">Live apps</a></nav>
        <nav className="btns" aria-label="AI technology" data-only="nerd">{tech.map(({ b, slugs }) => <a key={b.id} className="btn" href={`#ai-${b.id}`}>{b.label}, {slugs.length}</a>)}<a className="btn" href="#live">Live apps</a></nav>
      </Top>
      <section id="stars" style={{ paddingBottom: 'var(--section)' }}><div className="head"><div><h2 className="title">Star products</h2><p className="muted" style={{ marginTop: 10 }}>The three that everything else led to. Open any of them and try it.</p></div></div><Stars /></section>
      <div style={{ paddingBottom: 'var(--section)' }}><LiveApps /></div>
      <div data-only="nerd">
        <div className="head"><div><h2 className="title">By AI technology</h2><p className="muted" style={{ marginTop: 10 }}>All 36 builds, grouped by the kind of AI each one mostly uses.</p></div></div>
        {tech.map(({ b, slugs }) => (
          <div key={b.id} id={`ai-${b.id}`} className="bucket">
            <div className="stack-6"><h3 className="name">{b.label}</h3><p className="muted">{b.blurb}</p></div>
            <div className={`tiles ${slugs.length === 1 ? 'one' : slugs.length % 3 === 0 ? 'three' : 'even'}`}>{slugs.map((s) => <ToolTile key={s} slug={s} />)}</div>
          </div>
        ))}
      </div>
      <div data-only="calm">
      {groups.map((g, gi) => {
        const buckets = calmBuckets.filter((b) => g.slugs.some((s) => roomBuckets[s].calm === b.id));
        return (
          <section key={g.id} id={g.id} style={{ paddingTop: gi ? 'var(--section)' : 0 }}>
            <div className="head"><div><h2 className="title">{g.title}</h2><p className="muted" style={{ marginTop: 10 }}>{g.blurb}</p></div></div>
            {gi === 2 ? <div className="tiles three">{g.slugs.map((s) => <ToolTile key={s} slug={s} />)}</div> : buckets.map((b) => {
              const slugs = g.slugs.filter((s) => roomBuckets[s].calm === b.id);
              return (
                <div key={b.id} className="bucket">
                  <div className="stack-6"><h3 className="name">{b.label}</h3><p className="muted">{b.blurb}</p></div>
                  <div className={`tiles ${slugs.length === 1 ? 'one' : slugs.length % 3 === 0 ? 'three' : 'even'}`}>{slugs.map((s) => <ToolTile key={s} slug={s} />)}</div>
                </div>
              );
            })}
          </section>
        );
      })}
      </div>
      <section className="section"><div className="tiles three">
        <LinkCard blue href="/work/architecture/" title="All 36 architectures" text="One diagram for every tool, in the same three layers. Open it, zoom in and follow a path." />
        <LinkCard href="/thinking/build-log/" title="What fourteen builds taught me" text="The same problems kept turning up in different clothes. This is the log." />
        <LinkCard href="/thinking/method/" title="How the builds are made" text="The shared method, the vocabulary and the maths, written so each tool can be built again from scratch." />
      </div></section>
    </Shell>
  );
}
