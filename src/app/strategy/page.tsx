import type { Metadata } from 'next';
import Link from 'next/link';
import Shell, { Top } from '@/components/Shell';
import { LinkCard } from '@/components/ui';
import { asks, roleShort } from '@/data/notes';
import { battles } from '@/data/battles';
import { places } from '@/data/geo';

export const metadata: Metadata = { title: 'Strategy', description: 'Strategy work across energy, infrastructure, consumer, logistics and technology, role by role and project by project.' };
const toolFor: Record<string, string> = { 'Proposal-Builder': '/work/first-draft/', 'Survey-Tool': 'https://spurlabsai.com/#tool/alignment-room', 'Haus-Nous': '/work/haus-nous/' };

export default function Strategy() {
  const roles = battles.filter((b) => roleShort[b.id]);
  const count = roles.reduce((a, b) => a + (b.keyProjects?.length ?? 0), 0);
  return (
    <Shell>
      <Top title="Expensive questions"><p className="lede">Someone has a very big question and a lot riding on it. I help them get to an answer they can act on. Five roles and {count} projects, newest first.</p></Top>
      <div className="rail" tabIndex={0} role="region" aria-label="Questions">{asks.map((a) => <a key={a.q} href={`#${a.to}`} className={`ask ${a.tone}`}><h2 className="title">{a.q}</h2><p>{a.by}</p></a>)}</div>
      {roles.map((b) => {
        const s = roleShort[b.id];
        return (
          <section key={b.id} id={b.id} className="section">
            <div className="head"><h2 className="display long">{s.name}</h2><p className="muted">{b.role}<br />{b.period.replace('–', 'to')}, {b.location.replace(' / ', ' and ')}</p></div>
            <div className="split"><p className="lede" style={{ gridColumn: '1 / -1', maxWidth: 980 }}>{b.description}</p></div>
            {b.highlights && <div className="tiles three" style={{ marginTop: 44 }}>{b.highlights.map((h) => <div key={h.label} className="fact"><p className="muted">{h.label}</p><p className="name">{h.value}</p></div>)}</div>}
            {b.keyProjects && <div style={{ marginTop: 72 }}><h3 className="title" style={{ marginBottom: 32 }}>{b.keyProjects.length} projects</h3><div className="projects">{b.keyProjects.map((k) => (
              <article key={k.description} className="proj"><h4 className="name">{k.problem}</h4><p style={{ color: 'inherit' }}>{k.industry}{k.geos?.length ? `, ${k.geos.map((g) => places[g].label).join(' and ')}` : ''}</p><p>{k.description}</p></article>
            ))}</div></div>}
            <dl className="kv" style={{ marginTop: 56 }}>
              <div><dt>Industries</dt><dd className="pills">{b.industries.map((i) => <span className="pill" key={i}>{i}</span>)}</dd></div>
              {b.problemStatements && <div><dt>Problems</dt><dd>{b.problemStatements.join(', ')}</dd></div>}
              {b.frameworks && <div><dt>Methods</dt><dd>{b.frameworks.join(', ')}</dd></div>}
              {b.tools && <div><dt>Tools built here</dt><dd>{b.tools.map((t, i) => <span key={t.url}>{i > 0 && ', '}<Link className="text-link" href={toolFor[t.url.split('/').pop()!]}>{t.label}</Link></span>)}</dd></div>}
            </dl>
          </section>
        );
      })}
      <section className="section"><div className="tiles even"><LinkCard blue href="/beyond/" title="Before strategy" text="A student satellite, and a storytelling startup." /><LinkCard href="/about/" title="About me" text="Education, certificates and the tools I reach for." /></div></section>
    </Shell>
  );
}
