import { LinkCard } from '@/components/ui';
import { liveApps } from '@/data/live';
import { getProject } from '@/data/projects';

/** The apps you can open and use right now, each on its own address. */
export default function LiveApps() {
  return (
    <section className="section" id="live">
      <div className="head"><div><h2 className="title">Open the live apps</h2><p className="muted" style={{ marginTop: 10 }}>These run on their own addresses and open in a new tab.</p></div></div>
      <div className="tiles three">{liveApps.map((a) => <LinkCard key={a.url} href={a.url} title={a.name ?? getProject(a.slug!)!.name} text={a.text} />)}</div>
    </section>
  );
}
