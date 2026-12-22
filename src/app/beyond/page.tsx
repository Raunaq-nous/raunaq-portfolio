import type { Metadata } from 'next';
import Shell, { Top } from '@/components/Shell';
import { Btn, Img, LinkCard, Paras } from '@/components/ui';
import { asset } from '@/lib/asset';
import { battles, type Battle } from '@/data/battles';
import { memories } from '@/data/assets';
import { papers } from '@/data/research';
import { places } from '@/data/geo';
import { craft } from '@/data/notes';

export const metadata: Metadata = { title: 'Beyond the job', description: 'Parikshit, a student nano-satellite, and Madcue, a storytelling startup.' };

function Role({ b, title, art }: { b: Battle; title: string; art?: string }) {
  const photos = memories.filter((m) => m.role === b.id && !m.id.startsWith('paper-'));
  const span = b.id === 'parikshit' ? ['', '', '', 'w', 'h', 'h'] : ['w', '', '', 'w'];
  const orderBy = b.id === 'parikshit' ? ['parikshit-structure', 'parikshit-ground-station', 'art', 'parikshit-test-chamber', 'parikshit-coil-rig', 'parikshit-sil-board-1', 'parikshit-sil-board-2'] : photos.map((p) => p.id);
  const spans = b.id === 'parikshit' ? ['', '', '', 'w', '', 'h', 'h'] : span;
  return (
    <section id={b.id} className="section">
      <div className="head"><h2 className="display long">{title}</h2><p className="muted">{b.role}<br />{b.period.replace('–', 'to')}, {b.location.replace(' / ', ' and ')}</p></div>
      <div className="lede stack-20" style={{ maxWidth: 980 }}><Paras text={b.description} /></div>
      <div className="tiles three" style={{ marginTop: 44 }}>{b.highlights!.map((h) => <div key={h.label} className="fact"><p className="muted">{h.label}</p><p className="name">{h.value}</p></div>)}</div>
      <div className="photos" style={{ marginTop: 72 }}>{orderBy.map((id, i) => {
        if (id === 'art') return art ? <figure key={id}><div className="im"><Img src={art} alt="Model of the nano-satellite inside three control rings" /></div><figcaption>The job, in one picture: three axes, held still</figcaption></figure> : null;
        const m = photos.find((p) => p.id === id)!;
        return <figure key={id} className={spans[i]}><div className="im">{m.video ? <video src={asset(m.video)} poster={asset(m.src)} controls playsInline preload="none" aria-label={m.alt} /> : <Img src={m.src} alt={m.alt} w={m.width} h={m.height} />}</div><figcaption>{m.alt}, {m.year}</figcaption></figure>;
      })}</div>
      <div style={{ marginTop: 72 }}><h3 className="title" style={{ marginBottom: 32 }}>The work</h3><div className="projects">{b.keyProjects!.map((k) => <article className="proj" key={k.description}><h4 className="name">{k.problem}</h4><p style={{ color: 'inherit' }}>{k.industry}{k.geos?.length ? `, ${k.geos.map((g) => places[g].label).join(' and ')}` : ''}</p><p>{k.description}</p></article>)}</div></div>
      <dl className="kv" style={{ marginTop: 56 }}><div><dt>Problems</dt><dd>{b.problemStatements!.join(', ')}</dd></div><div><dt>Methods</dt><dd>{b.frameworks!.join(', ')}</dd></div></dl>
      {b.id === 'madcue' && <div className="btns" style={{ marginTop: 32 }}>{b.links!.map((l) => <Btn key={l.url} href={l.url}>{l.label}</Btn>)}</div>}
    </section>
  );
}

export default function Beyond() {
  const sat = battles.find((b) => b.id === 'parikshit')!, mad = battles.find((b) => b.id === 'madcue')!;
  return (
    <Shell>
      <Top title="Beyond the job"><p className="lede">A student satellite, a storytelling startup, and the things that keep me curious.</p>
        <nav className="btns" aria-label="On this page"><Btn href="#parikshit">Parikshit</Btn><Btn href="#papers">The papers</Btn><Btn href="#madcue">Madcue</Btn></nav></Top>
      <div style={{ marginTop: 'calc(var(--section) * -1)' }}><Role b={sat} title="Parikshit, a student satellite" art="/media/art/satellite.webp" /></div>
      <section id="papers" className="section">
        <div className="head"><h2 className="display long">Four papers</h2><p className="muted">All on IEEE Xplore. Three as lead author.</p></div>
        <div className="tiles even">{papers.map((p) => (
          <article key={p.id} className="tile">
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="vis cool" style={{ display: 'block' }} aria-label={`${p.formalTitle} on IEEE Xplore`}><span className="shot-in"><Img src={`/media/snapshots/paper-${p.id}.jpg`} alt="" w={1400} h={1018} /></span></a>
            <div className="cap stack-20">
              <h3 className="title" style={{ fontSize: 32 }}>{p.calmTitle}</h3>
              <p className="lede" style={{ color: 'var(--ink)', fontSize: 18 }}>{p.calm}</p>
              <details className="more"><summary className="name">The engineering version</summary><div className="stack-20"><p>{p.nerdTitle.replace(/^`[^`]+`:?\s*/, '').replace(/^./, (c) => c.toUpperCase())}</p><p>{p.nerd}</p></div></details>
              <dl className="kv"><div><dt>Title</dt><dd>{p.formalTitle}</dd></div><div><dt>Presented at</dt><dd>{p.conference}, {p.location}, {p.dates}</dd></div><div><dt>Authors</dt><dd>{p.authors.join(', ')}{p.leadAuthor ? ' (lead author: Raunaq Rakesh)' : ''}</dd></div><div><dt>DOI</dt><dd><a className="text-link" href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer">{p.doi}</a></dd></div></dl>
            </div>
          </article>
        ))}</div>
      </section>
      <Role b={mad} title="Madcue, stories by strangers" />
      <section className="section"><div className="head"><h2 className="title">What stayed with me</h2></div><div className="feats">{craft.map(([a, c]) => <div key={a}><h3 className="name">{a}</h3><p>{c}</p></div>)}</div></section>
      <section className="section"><div className="tiles even"><LinkCard blue href="/thinking/" title="What I think about" text="Five curiosities, three research notebooks." /><LinkCard href="/work/hitman/" title="Prediction Scorer" text="Cricket, graded on the decision." /></div></section>
    </Shell>
  );
}
