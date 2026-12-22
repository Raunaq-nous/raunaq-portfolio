import type { Metadata } from 'next';
import Link from 'next/link';
import Shell, { Top } from '@/components/Shell';
import Signature from '@/components/Signature';
import { Img, LinkCard } from '@/components/ui';
import { curiosities } from '@/data/curiosities';
import { researchThreads } from '@/data/research';
import { notebookHome, notebookTitle, notes, sentence, threadBuild } from '@/data/notes';
import { getProject } from '@/data/projects';
import { notebookIds, renderNotebook } from '@/lib/notebooks';

export const metadata: Metadata = { title: 'What I think about', description: 'Curiosities, research notebooks and the log of what fourteen builds taught me.' };

export default function Thinking() {
  const list = ['agentic-ai-industries', 'ai-sports', 'career-os', 'ai-strategy-platform', 'hyper-personal-compute'].map((id) => curiosities.find((c) => c.id === id)!);
  return (
    <Shell>
      <Top title="What I think about"><p className="lede">The questions I keep going back to. Most of them turned into something I built.</p></Top>
      <Link href="/thinking/build-log/" className="tile"><div className="vis tall"><Img eager className="fill" src="/media/art/fourteen.webp" alt="Fourteen white cubes on a test rig, one of them cracked and glowing blue" /></div><div className="cap"><h2 className="name">What fourteen builds taught me</h2><p>Build log</p></div></Link>
      <div className="tiles even" style={{ marginTop: 56 }}>{list.map((c) => { const n = notes[c.id]; return <Link key={c.id} href={`/thinking/${c.id}/`} className="tile">{n.art ? <div className="vis"><Img className="fill" src={`/media/art/${n.art}.webp`} alt="" /></div> : <Signature slug={n.sig!} />}<div className="cap"><h2 className="name">{sentence(c.title)}</h2><p>{n.hook}</p></div></Link>; })}</div>
      <section className="section"><div className="head"><h2 className="display long">The notebooks</h2><p className="muted">Kept the way a lab notebook is kept: dated, sourced, and never quietly rewritten.</p></div>
        <div className="tiles three">{notebookIds.map((id, i) => { const nb = renderNotebook(id, notebookHome[id]); return <LinkCard key={id} blue={i === 0} href={`/thinking/${notebookHome[id]}/notebook/`} title={notebookTitle[id]} text={`${nb.entries} entries, ${nb.sources} sources`} />; })}</div></section>
      <section className="section"><div className="head"><h2 className="display long">Open questions</h2></div>
        <div>{researchThreads.map((t) => <details className="more" key={t.id} id={t.id}><summary className="title">{t.title}</summary><div className="stack-20"><p className="lede">{t.calm}</p><p className="muted">{t.nerd}</p><p><Link className="text-link" href={`/work/${threadBuild[t.id]}/`}>Where it shows up: {getProject(threadBuild[t.id])!.name}</Link></p></div></details>)}</div></section>
      <section className="section"><div className="tiles even"><LinkCard href="/thinking/method/" title="The shared method" text="How the fourteen blueprints work, and the vocabulary behind them." /><LinkCard href="/thinking/across/" title="Across the builds" text="What the blueprints say when you read them side by side." /><LinkCard href="/thinking/bibliography/" title="Bibliography" text="Every source the blueprints rest on." /><LinkCard href="/thinking/models/" title="Mental models" text="Eight families of ideas I keep within reach." /></div></section>
    </Shell>
  );
}
