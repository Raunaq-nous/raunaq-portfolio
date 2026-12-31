import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Shell from '@/components/Shell';
import Shots from '@/components/Shots';
import Signature from '@/components/Signature';
import { Btn, Img, LinkCard, Paras, ToolTile } from '@/components/ui';
import { asset } from '@/lib/asset';
import { getProject, parseProcess, projects, relatedProjects, splitSystemLabel } from '@/data/projects';
import { groupOf, order, statusLine, toolLine } from '@/data/tools';
import { nerdBuckets, roomBuckets } from '@/data/buckets';
import { ToNerd } from '@/components/Mode';
import { curiosities } from '@/data/curiosities';
import { notebookTitle, notes, sentence } from '@/data/notes';
import { studios } from '@/data/studios';
import { stars } from '@/data/stars';
import { liveUrl } from '@/data/live';
import Film from '@/components/Film';
import Walkthrough, { type Walk } from '@/components/Walkthrough';
import walks from '@/data/walkthroughs.json';
import Architecture from '@/components/Architecture';
import { architectures } from '@/data/architectures';
import FactoryDemoSlide from '@/components/FactoryDemoSlide';
import { FACTORY_DEMO_SLUGS } from '@/data/factoryDemo';
import { BLUEPRINT_OF } from '@/lib/blueprints';
import { logOf, shotsOf, stackOf, studioShots, tourOf } from '@/lib/tours';

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: studios[slug]?.name ?? getProject(slug)?.name, description: studios[slug]?.line ?? toolLine[slug] };
}

const chapters = [['why', 'Why I built it'], ['built', 'What I built'], ['broke', 'What broke'], ['tested', 'How I tested it'], ['learned', 'What I took away'], ['open', 'Still open']] as const;
/** "Early warning: spending shape…" becomes a name and a line. */
function feature(f: string) {
  const i = f.indexOf(': ');
  return i > 0 && i < 44 ? { name: f.slice(0, i), text: f.slice(i + 2) } : { name: '', text: f };
}
/** True when a line only repeats words the page already says. */
const echoes = (x: string, page: string) => { const w = (v: string) => v.toLowerCase().match(/[a-z0-9]{4,}/g) ?? []; const have = new Set(w(page)); return w(x).filter((k) => have.has(k)).length / Math.max(1, w(x).length) > 0.95; };
const label = (s: string) => ({ ai: 'AI', frontend: 'Front end', backend: 'Back end', data: 'Data', deploy: 'Deployment' } as Record<string, string>)[s] ?? s.charAt(0).toUpperCase() + s.slice(1);

export default async function Tool({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const t = tourOf(slug), shots = shotsOf(slug, p.name), studio = studios[slug], fresh = studioShots(slug), stack = stackOf(slug), bp = BLUEPRINT_OF[slug], arch = architectures[slug], walk = (walks as Record<string, Walk>)[slug], log = logOf(bp);
  const live = liveUrl(slug);
  const repo = p.github ?? (t?.repo ? `https://github.com/${t.repo}` : null);
  const nerd = splitSystemLabel(p.nerd), proc = parseProcess(p.process);
  // The write-ups share sentences with the walkthroughs; each fact appears once per page.
  const key = (x: string) => x.toLowerCase().replace(/[^a-z0-9]/g, '');
  const said = key([t?.problem, ...(t?.features ?? []), ...(t?.how ?? [])].join(' '));
  const steps = proc.steps.filter((s) => !said.includes(key(s.text)));
  const intro = (t?.problem ? p.calm.replace(t.problem, '') : p.calm).trim();
  const extra = [p.punchline, t?.tagline].filter((x, i, a): x is string => !!x && a.indexOf(x) === i && !echoes(x, `${p.calm} ${t?.problem ?? ''} ${toolLine[slug]}`));
  const thoughts = curiosities.filter((c) => notes[c.id].built.includes(slug));
  const tech = nerdBuckets.find((b) => b.id === roomBuckets[slug].nerd)!;
  const star = stars.find((s) => s.slug === slug);
  const demoCase = shots.some((s) => s.demo);
  const at = order.indexOf(slug);
  const next = order[(at + 1) % order.length];
  const near = [next, ...relatedProjects(p, 6).map((r) => r.slug), ...groupOf(slug).slugs].filter((s, i, a) => s !== slug && a.indexOf(s) === i).slice(0, 3);
  const facts: [string, string][] = [
    ['Status', statusLine[p.status]],
    ...(studio && studio.name !== p.name ? [['First called', p.name] as [string, string]] : []),
    ['Part of', groupOf(slug).label],
    ['Field', p.category],
    ['AI used', tech.label],
    ...(p.origin === 'aranca' ? [['Built', 'While at Aranca'] as [string, string]] : p.origin === 'bain' ? [['Built', 'While at Bain & Company'] as [string, string]] : []),
    ...(t && t.name.toLowerCase() !== p.name.toLowerCase() ? [['In the app', t.name] as [string, string]] : []),
  ];

  return (
    <Shell>
      <div className="top">
        <h1 className={`display${(studio?.name ?? p.name).length > 24 ? ' long' : ''}`}>{studio?.name ?? p.name}</h1>
        <p className="lede">{studio?.line ?? toolLine[slug]}</p>
        <div className="btns">
          {studio && <a className="btn primary" href={asset(`/tools/${slug}/index.html`)}>{studio.ask}</a>}
          {FACTORY_DEMO_SLUGS.has(slug) && <Btn href="#factory-demo">Demo slide &amp; video</Btn>}
          {walk && <Btn href="#walkthrough">Watch the walkthrough</Btn>}
          {live && <Btn href={live} primary={!studio}>Open the live app</Btn>}
          {t?.demo && !studio && <Btn href="#demo" primary={!live}>Watch the demo</Btn>}
          {!t?.demo && shots.length > 0 && <Btn href="#screens" primary={!live && !studio}>See the screens</Btn>}
          {log && <Btn href="#story">How it was built</Btn>}
          {arch && <Btn href="#architecture">Architecture</Btn>}
          {repo && <Btn href={repo}>Code</Btn>}
        </div>
      </div>

      {studio ? <Film slug={slug} name={studio.name} /> : <div className="toolhero"><Signature slug={slug} /></div>}
      <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>

      {FACTORY_DEMO_SLUGS.has(slug) && <FactoryDemoSlide />}

      <section className="section split">
        <h2 className="title">{t?.problem ? 'The problem' : 'What it is'}</h2>
        <div className="stack-20">
          {t?.problem && <p className="lede">{t.problem}</p>}
          <div className={`stack-20 ${t?.problem ? 'muted' : 'lede'}`}>{intro && <Paras text={intro} />}</div>
          {extra.map((x) => <p key={x} className="muted">{x}</p>)}
        </div>
      </section>

      {walk && (
        <section className="section" id="walkthrough">
          <div className="head"><div><h2 className="title">How it works, screen by screen</h2><p className="muted" style={{ marginTop: 10 }}>The real tool, in use. Press any part of the script to jump there.</p></div></div>
          <Walkthrough slug={slug} name={studio?.name ?? p.name} walk={walk} />
        </section>
      )}

      {fresh.length > 0 && (
        <section className="section" id="screens">
          <div className="head"><h2 className="title">The screens</h2><p className="muted">The people and companies in them are made up.</p></div>
          <Shots shots={fresh} name={studio.name} />
        </section>
      )}

      {shots.length > 0 && (
        <section className="section" id={studio ? 'first-version' : 'screens'}>
          <div className="head"><h2 className="title">{studio ? 'The first version' : 'The screens'}</h2>{demoCase && <p className="muted">These use made-up demo cases, so no client data appears.</p>}</div>
          <Shots shots={shots} name={p.name} />
        </section>
      )}

      {t?.demo && (
        <section className="section" id="demo">
          <div className="head"><h2 className="title">{studio ? 'The first version, running' : 'Watch it run'}</h2><p className="muted">Recorded from the running app.</p></div>
          <video className="film" src={asset(`/${t.demo}`)} poster={t.poster ? asset(`/${t.poster}`) : undefined} controls playsInline preload="none" />
        </section>
      )}

      {t?.how?.length ? (
        <section className="section split">
          <h2 className="title">How it works</h2>
          <ol className="steps">{t.how.map((h, i) => <li key={i}><span className="n">{i + 1}</span><p className="lede">{h}</p></li>)}</ol>
        </section>
      ) : null}

      {t?.features?.length ? (
        <section className="section">
          <div className="head"><h2 className="title">What it does</h2></div>
          <div className="feats">{t.features.map((f) => { const x = feature(f); return <div key={f}>{x.name && <h3 className="name">{x.name}</h3>}<p className={x.name ? '' : 'solo'}>{x.text}</p></div>; })}</div>
        </section>
      ) : null}

      {star?.way && (
        <section className="section split">
          <h2 className="title">How it goes to work</h2>
          <ol className="steps">{star.way.map(([n, x], i) => <li key={n}><span className="n">{i + 1}</span><div className="stack-6"><h3 className="name">{n}</h3><p className="muted">{x}</p></div></li>)}</ol>
        </section>
      )}
      {star?.parts && (
        <section className="section">
          <div className="head"><h2 className="title">What it builds first</h2></div>
          <div className="stars">{star.parts.map((x) => <a key={x.id} id={x.id} href={asset(x.href)} className={`star ${x.id}`}><Img src={`/media/art/${x.art}.webp`} alt="" /><div><h3 className="title">{x.name}</h3><p>{x.line}</p></div></a>)}</div>
        </section>
      )}

      {log && (
        <section className="section" id="story">
          <div className="head"><h2 className="display long" style={{ maxWidth: '13em' }}>How it was built</h2></div>
          <p className="title" style={{ maxWidth: '24em', marginBottom: 56 }}>{log.hook}</p>
          <div className="nums">{log.stats.map(([n, l]) => <div className="num" key={l}><b>{n}</b><span className="muted">{l}</span></div>)}</div>
          <div className="chapters">{chapters.map(([k, h]) => log[k] && <div key={k} className="split"><h3 className="name">{h}</h3><p className="lede">{log[k]}</p></div>)}</div>
          {bp && <div style={{ marginTop: 56 }}><LinkCard blue href={`/work/${slug}/blueprint/`} title="Read the full blueprint" text="The whole record: problem, product design, architecture, testing, security, deployment and what is still open. Read it whole, or as one role." /></div>}
        </section>
      )}

      {arch && (
        <section className="section" id="architecture">
          <div className="head"><div><h2 className="title">The architecture</h2><p className="muted" style={{ marginTop: 10 }}>Who uses it, what does the work, and what it runs on.</p></div><Link className="btn" href="/work/architecture/">All 37 architectures</Link></div>
          <Architecture slug={slug} name={studio?.name ?? p.name} title={arch.title} w={arch.w} h={arch.h} />
          <div className="feats two">{arch.notes.map(([h, x]) => <div key={h}><h3 className="name">{h}</h3>{x.map((y) => <p key={y}>{y}</p>)}</div>)}</div>
        </section>
      )}

      <section className="section split" data-only="calm">
        <h2 className="title">Under the hood</h2>
        <div className="lede"><ToNerd>How the AI works, the stack layer by layer, and how to run it yourself. That is the technical version, in nerd mode.</ToNerd></div>
      </section>
      <section className="section split" data-only="nerd">
        <h2 className="title">Under the hood</h2>
        <div>
          <div className="block stack-20">{nerd.label && <p className="pill">{nerd.label}</p>}<div className="lede stack-20"><Paras text={nerd.text.replace(/`/g, '')} /></div><p className="muted">{tech.blurb}</p></div>
          {t?.ai?.length ? <div className="block"><h4>What the AI does</h4><ul className="lines">{t.ai.map((a) => <li key={a}>{a}</li>)}</ul></div> : null}
          {steps.length > 0 && <div className="block"><h4>{proc.intro ?? 'Step by step'}</h4><ol className="lines">{steps.map((s) => <li key={s.label}><b>{s.label.charAt(0) + s.label.slice(1).toLowerCase()}.</b> <span className="muted">{s.text}</span></li>)}</ol></div>}
          {proc.notes.length > 0 && <div className="block stack-20 muted">{proc.notes.map((n) => <p key={n}>{n}</p>)}</div>}
          {t?.stack && <div className="block"><h4>Built with</h4><dl className="kv">{Object.entries(t.stack).filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{label(k)}</dt><dd>{v}</dd></div>)}</dl></div>}
          {stack && <div className="block"><h4>Layer by layer</h4><dl className="kv">{stack.layers.filter((l) => stack.nodes.some((n) => n.layer === l.id)).map((l) => <div key={l.id}><dt>{l.label}</dt><dd className="pills">{stack.nodes.filter((n) => n.layer === l.id).map((n) => <span className="pill" key={n.id}>{n.label}</span>)}</dd></div>)}</dl>{stack.features?.length ? <ul className="lines" style={{ marginTop: 24 }}>{stack.features.map((f) => <li key={f}>{f}</li>)}</ul> : null}</div>}
          {!t?.stack && !stack && <div className="block"><h4>Built with</h4><div className="pills">{p.tags.map((x) => <span className="pill" key={x}>{x}</span>)}</div></div>}
          {(t?.run || t?.notes) && (
            <div className="block">
              {t.run && <details className="more"><summary className="name">Run it yourself</summary><div className="prose"><pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}><code>{t.run}</code></pre></div></details>}
              {t.notes && <details className="more"><summary className="name">About these screens</summary><div className="muted" style={{ overflowWrap: 'anywhere' }}>{t.notes}</div></details>}
            </div>
          )}
        </div>
      </section>

      {thoughts.length > 0 && (
        <section className="section">
          <div className="head"><h2 className="title">The thinking behind it</h2></div>
          <div className={`tiles ${thoughts.some((c) => notes[c.id].notebook) ? 'even' : 'one'}`}>
            {thoughts.map((c) => <LinkCard key={c.id} href={`/thinking/${c.id}/`} title={sentence(c.title)} text={notes[c.id].hook} />)}
            {thoughts.filter((c) => notes[c.id].notebook).map((c) => <LinkCard key={`${c.id}-nb`} href={`/thinking/${c.id}/notebook/`} title="The research notebook" text={`${notebookTitle[notes[c.id].notebook!]}. Every source captured and rated.`} />)}
          </div>
        </section>
      )}

      <section className="section">
        <div className="head"><h2 className="title">Next up</h2><Link className="btn" href="/work/">All 37 builds</Link></div>
        <div className="tiles three">{near.map((s) => <ToolTile key={s} slug={s} />)}</div>
      </section>
    </Shell>
  );
}
