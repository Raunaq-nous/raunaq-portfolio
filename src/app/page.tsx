import Link from 'next/link';
import type { CSSProperties } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import HeroReel from '@/components/HeroReel';
import HashMoves from '@/components/HashMoves';
import GitHub from '@/components/GitHub';
import Stars from '@/components/Stars';
import LiveApps from '@/components/LiveApps';
import Rail from '@/components/Rail';
import { Img, ToolTile } from '@/components/ui';
import { groups } from '@/data/tools';
import { studios } from '@/data/studios';
import { getProject, getAnyProject } from '@/data/projects';
import { SPUR_URL, spurCount, spurHref } from '@/data/spur';
import { asks, notes, roleShort, sentence } from '@/data/notes';
import { curiosities } from '@/data/curiosities';

const pins: [string, number, number][] = [['opportunity-map', 17.4, 89], ['generative-scheduler', 38.7, 80.5], ['risk-analysis', 60.5, 71.7], ['cockpit', 82.2, 62]];
const builds = groups.reduce((n, g) => n + g.slugs.length, 0);
// Photo positions at 1440 and at 390, both from Figma: left, top, width, height.
const cloud: { src: string; alt: string; d: number[]; m: number[]; pos?: string }[] = [
  { src: '/media/memories/parikshit/structure.jpg', alt: 'The satellite structure, mid-assembly', d: [150, 220, 220, 310], m: [-30, 80, 120, 170] },
  { src: '/media/memories/parikshit/coil-rig.jpg', alt: 'Coil test rig in the lab', d: [400, 90, 250, 168], m: [70, 10, 130, 90] },
  { src: '/media/memories/parikshit/ground-station.jpg', alt: 'Up on the ground station antenna tower', d: [1096, 110, 220, 330], m: [296, 80, 120, 160] },
  { src: '/media/memories/parikshit/test-chamber.jpg', alt: 'Hardware on a test chamber plate', d: [780, 50, 250, 168], m: [230, 0, 130, 90] },
  { src: '/media/memories/parikshit/sil-board-part1.jpg', alt: 'Blackboard with the software in the loop design', d: [80, 600, 270, 190], m: [-20, 390, 140, 96] },
  { src: '/media/memories/madcue/stories.jpg', alt: 'Featured and fiction stories on Madcue', d: [400, 710, 300, 198], m: [60, 500, 150, 100] },
  { src: '/media/memories/madcue/facebook.jpg', alt: 'Madcue on Facebook, 9.1K followers', d: [1090, 570, 290, 190], m: [280, 390, 140, 94] },
  { src: '/media/art/satellite.webp', alt: 'Model of a nano-satellite inside three control rings', d: [820, 690, 190, 280], m: [225, 480, 110, 150] },
];

export default function Home() {
  const thinkOrder = ['agentic-ai-industries', 'ai-sports', 'career-os'];
  return (
    <>
      <HashMoves />
      <div className="hero">
        <Nav />
        <Stars slim />
        <HeroReel />
        <div className="foot">
          <h1 className="wordmark">raunaq rakesh</h1>
          <p>I solve expensive problems by day and build AI tools by night. <span>Project Leader at Bain &amp; Company, Mumbai and Gurugram.</span></p>
        </div>
      </div>

      <main id="main" className="page">
        <section className="after-hero" id="builds" aria-label="Selected builds">
          <div className="tiles even"><ToolTile slug="cartograph" /><ToolTile slug="abacus" /></div>
          <div className="tiles a"><ToolTile slug="bhoomi-setu" /><ToolTile slug="hitman" /></div>
          <div className="set" style={{ marginTop: 56 }}>
            <h3 className="title">Spur Labs.<br />AI for capital projects.</h3>
            <a href={SPUR_URL} className="tile" target="_blank" rel="noopener noreferrer" aria-label="Spur Labs, on its own site">
              <div className="vis"><Img className="fill" src="/media/art/stages.webp" alt="One site in four stages, from raw ground to running plant" /></div>
              <div className="cap"><p className="name" style={{ color: 'inherit', margin: 0 }}>Spur Labs</p><p>{spurCount} connected tools, from the first signal to the running plant. They live on the Spur Labs site.</p></div>
            </a>
            <PinLayer />
          </div>
          <div className="tiles b" style={{ marginTop: 56 }}><ToolTile slug="first-draft" /><ToolTile slug="needle" /></div>
          <div className="tiles c"><ToolTile slug="maate" /><ToolTile slug="watchtower" /></div>
        </section>

        <LiveApps />

        <GitHub />

        <section className="section">
          <div className="head"><h2 className="display"><Link href="/work/">All {builds} builds</Link></h2></div>
          <div className="index">
            {groups.map((g) => (
              <div key={g.id}>
                <h3>{g.label}, {g.slugs.length}</h3>
                <ul className={g.slugs.length > 12 ? 'cols' : ''}>{g.slugs.map((s) => <li key={s}><Link href={`/work/${s}/`}>{studios[s]?.name ?? getProject(s)!.name}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="strategy">
          <Rail title="Expensive questions" label="question">
            {asks.map((a) => <Link key={a.q} href={`/strategy/#${a.to}`} className={`ask ${a.tone}`}><h3 className="title">{a.q}</h3><p>{a.by}</p></Link>)}
          </Rail>
          <ul className="roles" style={{ marginTop: 52 }}>
            {Object.entries(roleShort).map(([id, r]) => (
              <li key={id}><Link href={`/strategy/#${id}`}><span className="muted">{r.years}</span><h3 className="title">{r.name}</h3><div><span className="name">{r.role}</span><p>{r.line}</p></div></Link></li>
            ))}
          </ul>
        </section>

        <section className="section" id="beyond">
          <div className="cloud">
            {cloud.map((c) => <figure key={c.src} className="ph" style={{ '--l': `${(c.d[0] / 14.4).toFixed(2)}%`, '--t': `${c.d[1]}px`, '--w': `${c.d[2]}px`, '--h': `${c.d[3]}px`, '--ml': `${(c.m[0] / 3.9).toFixed(2)}%`, '--mt': `${c.m[1]}px`, '--mw': `${c.m[2]}px`, '--mh': `${c.m[3]}px` } as CSSProperties}><Img src={c.src} alt={c.alt} /></figure>)}
            <div className="mid"><h2 className="display"><Link href="/beyond/">Beyond<br />the job</Link></h2><p>A student satellite, a storytelling startup, and the things that keep me curious.</p></div>
          </div>
          <div className="tiles even" style={{ marginTop: 40 }}>
            <Link href="/beyond/#parikshit" className="stack-6"><h3 className="name">Parikshit, a student satellite</h3><p className="muted" style={{ maxWidth: 560 }}>I led attitude control for a nanosatellite built by students under ISRO guidance: holding it to one degree per second at 28,800 km/h. It led to four IEEE papers, three of them as lead author.</p></Link>
            <Link href="/beyond/#madcue" className="stack-6"><h3 className="name">Madcue, stories by strangers</h3><p className="muted" style={{ maxWidth: 560 }}>I co-founded a storytelling platform in college. It grew to 150+ independent creators and 70,000 monthly viewers, and the audience tripled in eight months.</p></Link>
          </div>
        </section>

        <section className="section" id="thinking">
          <Rail title="What I think about" label="idea">
            <Think href="/thinking/build-log/" art="fourteen" title="What fourteen builds taught me" sub="Build log" />
            {thinkOrder.map((id) => { const c = curiosities.find((x) => x.id === id)!; return <Think key={id} href={`/thinking/${id}/`} art={notes[id].art!} title={sentence(c.title)} sub={`Curiosity, since ${notes[id].since}`} />; })}
          </Rail>
        </section>

        <section className="section about" id="about">
          <div className="ph"><Img src="/media/portrait/raunaq-rakesh.jpg" alt="Raunaq Rakesh at a desk, holding a cat" /></div>
          <div className="panel">
            <h2 className="title">I like problems that don’t come with instructions. The kind where you have to work out the question before you can touch the answer.</h2>
            <div className="stack-20"><p className="muted">Before any of this I was working out how to stop a nanosatellite from tumbling in orbit. I swapped angular velocities for cash flows, but the job is basically the same. Take something tangled and make it make sense.</p><Link href="/about/" className="text-link">More about me</Link></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function PinLayer() {
  return <>{pins.map(([s, x, y]) => <a key={s} className="pin" href={spurHref(s)} target="_blank" rel="noopener noreferrer" style={{ left: `${x}%`, top: `calc((100% - 77px) * ${y / 100})` }}>{studios[s]?.name ?? getAnyProject(s)!.name}</a>)}</>;
}
function Think({ href, art, title, sub }: { href: string; art: string; title: string; sub: string }) {
  return <Link href={href} className="tile think"><div className="vis"><Img className="fill" src={`/media/art/${art}.webp`} alt="" /></div><div className="cap"><h3 className="name">{title}</h3><p>{sub}</p></div></Link>;
}
