import g from '@/data/github.json';
import { GITHUB, ArrowNE } from './links';
const d = g as typeof g & Partial<{ longest: number; current: number; active: number; best: { date: string; n: number }; from: string; levels: string }>;
const n = (x: number) => x.toLocaleString('en-US'), day = (x: string) => new Date(x + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
/** A year of building, read from the public GitHub profile before each deploy. */
export default function GitHub() {
  const cards = [
    [n(d.contributions), 'contributions in the last year'], ['33', 'AI tools built'],
    d.longest ? [`${d.longest} days`, 'longest streak'] : null, d.current ? [`${d.current} ${d.current === 1 ? 'day' : 'days'}`, 'current streak'] : null,
    d.active ? [n(d.active), 'days with something built'] : null, d.best ? [n(d.best.n), `contributions on the busiest day, ${day(d.best.date)}`] : null,
    [n(d.repos), `repositories, ${d.publicRepos} of them public`],
  ].filter((x): x is string[] => !!x).slice(0, 6);
  const start = d.from ? new Date(d.from + 'T00:00:00Z').getUTCDay() : 0;
  return (
    <section className="section gh-stats" id="github">
      <div className="head"><h2 className="display">A year<br />of building</h2><a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer">See it on GitHub<ArrowNE /></a></div>
      <div className="nums">{cards.map(([a, b]) => <div className="num" key={b}><b>{a}</b><span className="muted">{b}</span></div>)}</div>
      {d.levels && <div className="cal"><svg viewBox={`0 0 ${Math.ceil((d.levels.length + start) / 7) * 13 - 3} 88`} role="img" aria-label={`Every day of the year, darker where more was built. ${n(d.contributions)} contributions.`}>{[...d.levels].map((l, i) => <rect key={i} className={`l${l}`} x={Math.floor((i + start) / 7) * 13} y={((i + start) % 7) * 13} width="10" height="10" rx="3" />)}</svg></div>}
    </section>
  );
}
