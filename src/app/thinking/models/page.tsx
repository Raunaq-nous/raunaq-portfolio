import type { Metadata } from 'next';
import Shell, { Top } from '@/components/Shell';
import { modelFamilies } from '@/data/mentalModels';

export const metadata: Metadata = { title: 'Mental models' };
export default function Models() {
  const n = modelFamilies.reduce((a, f) => a + f.models.length, 0);
  return (
    <Shell>
      <Top title="Mental models"><p className="lede">{n} ideas I keep within reach, one line each.</p><nav className="btns" aria-label="Families">{modelFamilies.map((f) => <a key={f.id} className="btn" href={`#${f.id}`}>{f.label}</a>)}</nav></Top>
      {modelFamilies.map((f, i) => <section key={f.id} id={f.id} className={i ? 'section' : ''}><div className="head"><h2 className="title">{f.label}</h2></div><div className="feats">{f.models.map((m) => <div key={m.name}><h3 className="name">{m.name}</h3><p>{m.line}</p></div>)}</div></section>)}
    </Shell>
  );
}
