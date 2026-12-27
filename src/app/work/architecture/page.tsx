import type { Metadata } from 'next';
import Link from 'next/link';
import Shell, { Top } from '@/components/Shell';
import Architecture from '@/components/Architecture';
import { architectures } from '@/data/architectures';
import { getProject } from '@/data/projects';
import { studios } from '@/data/studios';
import { groups } from '@/data/tools';

const count = groups.reduce((n, g) => n + g.slugs.length, 0);

export const metadata: Metadata = { title: `All ${count} architectures`, description: 'One diagram for every tool: who uses it, what does the work, and what it runs on.' };

export default function Page() {
  return (
    <Shell>
      <Top title={`All ${count} architectures`}>
        <p className="lede">One diagram for every tool, always in the same three layers. Who uses it is on top, what does the work is in the middle, and what it runs on is at the bottom. Open one to zoom in and follow a path.</p>
        <nav className="btns" aria-label="Groups">{groups.map((g) => <a key={g.id} className="btn" href={`#${g.id}`}>{g.label}, {g.slugs.length}</a>)}<Link className="btn" href="/work/">Back to the builds</Link></nav>
      </Top>
      {groups.map((g, i) => (
        <section key={g.id} id={g.id} style={{ paddingTop: i ? 'var(--section)' : 0 }}>
          <div className="head"><h2 className="title">{g.title}</h2></div>
          <div className="archis">{g.slugs.map((s) => { const a = architectures[s]; return <Architecture key={s} small slug={s} name={studios[s]?.name ?? getProject(s)!.name} title={a.title} w={a.w} h={a.h} />; })}</div>
        </section>
      ))}
      <p className="muted" style={{ marginTop: 56, maxWidth: '44em' }}>The layers come from ArchiMate, a standard way to describe systems. The diagrams are drawn with Archify, which is open source, from each tool’s own code and documents.</p>
    </Shell>
  );
}
