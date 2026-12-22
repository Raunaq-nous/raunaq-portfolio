import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import { NextBook, Spread } from '@/components/Spread';
import { tone, volume } from '@/data/shelf';
import { modelFamilies } from '@/data/mentalModels';

export const metadata: Metadata = { title: 'Mental models' };
export default function Models() {
  const n = modelFamilies.reduce((a, f) => a + f.models.length, 0);
  return (
    <Shell>
      <Spread id="models" line={`${n} ideas I keep within reach, one line each.`} contents={modelFamilies.map((f) => [f.label, `#${f.id}`])} />
      {modelFamilies.map((f) => <section key={f.id} id={f.id} className="section drawer" style={tone(volume('models'))}><div className="head"><h2 className="display long">{f.label}</h2><p className="muted">{f.models.length} cards</p></div><ul className="cards">{f.models.map((m) => <li key={m.name}><h3 className="name">{m.name}</h3><p>{m.line}</p></li>)}</ul></section>)}
      <NextBook id="models" />
    </Shell>
  );
}
