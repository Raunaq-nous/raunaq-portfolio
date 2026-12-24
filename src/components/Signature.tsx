import type { JSX, ReactNode } from 'react';
import { studios } from '@/data/studios';
import { Img } from './ui';

// One visual per tool. Either a piece of artwork from the Figma page or a small, real moment from
// the tool itself. Every figure is read off that tool's own screens or its build log.

const Art = ({ src, alt = '', pos, children }: { src: string; alt?: string; pos?: string; children?: ReactNode }) => (
  <div className="vis grey"><Img className="fill" src={src} alt={alt} position={pos} />{children && <div className="sig">{children}</div>}</div>
);
const Box = ({ tone, line, light, children }: { tone: string; line?: boolean; light?: boolean; children: ReactNode }) => (
  <div className={`vis ${tone}${line ? ' line' : ''}`}><div className={`sig${light ? ' light' : ''}`}>{children}</div></div>
);
const Rows = ({ rows, on }: { rows: [string, string][]; on?: number }) => (
  <div className="rows">{rows.map(([a, b], i) => <div className={`r${i === on ? ' on' : ''}`} key={a}><span className={i === on ? '' : 'm'}>{a}</span><b>{b}</b></div>)}</div>
);
const Bars = ({ v, on, label }: { v: number[]; on: number; label?: (i: number) => ReactNode }) => (
  <div className="bars">{v.map((h, i) => <i key={i} className={i === on ? 'on' : ''} style={{ height: `${h}%` }}>{label?.(i)}</i>)}</div>
);

const sig: Record<string, () => JSX.Element> = {
  'digital-twin': () => <Art src="/media/art/floors.webp" pos="50% 60%"><span className="play"><i /> Apr 09, 2030</span></Art>,
  needle: () => <Art src="/media/art/needle.webp" pos="50% 45%" />,
  maate: () => <Art src="/media/art/maate.webp" pos="40% 40%" />,
  watchtower: () => <div className="vis ink"><Img className="fill" src="/media/art/map.webp" alt="" /></div>,
  'generative-scheduler': () => <div className="vis ink"><Img className="fill" src="/media/art/twin-screen.webp" alt="" /></div>,
  'bhoomi-setu': () => (
    <Art src="/media/art/land.webp" pos="50% 45%">
      <span className="float" style={{ left: '9%', top: '22%' }}><span className="m">Old record</span><b>1.20 acre</b></span>
      <span className="float" style={{ right: '14%', bottom: '24%' }}><span className="m">Survey entry</span><b>1.02 acre</b></span>
    </Art>
  ),
  'risk-analysis': () => (
    <Box tone="warm" line>
      <Bars v={[5, 5, 8, 15, 25, 39, 55, 74, 90, 100, 95, 82, 65, 48, 33, 22, 13, 8, 5, 5]} on={12} label={(i) => (i === 9 ? <span style={{ left: '-3.4em', transform: 'none' }}>Likely cost<br />$2,633M</span> : i === 12 ? <span>Safe to commit to<br /><b>$2,730M</b></span> : null)} />
    </Box>
  ),
  hitman: () => (
    <Box tone="cool" line>
      <div className="card"><p className="q">Who bowls the 19th?</p><p className="m">They need 22 from 12 balls with three wickets left.</p><div className="two"><span className="b on">Strike bowler now</span><span className="b">Save him for the 20th</span></div></div>
    </Box>
  ),
  'opportunity-map': () => (
    <Box tone="cool" line>
      <div className="chart">
        <p className="q s" style={{ marginBottom: '1.1em' }}>What sets the date?</p>
        {([['Gas turbine slots', 92, '+8 mo'], ['Transformers', 74, '+3 mo'], ['Gas supply', 74, '+3 mo'], ['Contractor backlog', 28, '+3 mo'], ['Craft labour', 49, '+2 mo'], ['Interconnection', 60, 'Clear']] as [string, number, string][]).map(([a, w, b], i) => (
          <div className={`gr${i === 0 ? ' on' : ''}`} key={a}><span>{a}</span><span className="track"><i className={i === 0 ? 'on' : ''} style={{ left: 0, width: `${w}%` }} /></span><b>{b}</b></div>
        ))}
      </div>
    </Box>
  ),
  'generative-concepts': () => (
    <Box tone="warm" line>
      <div className="chips">{['Fixed platform', 'Compliant tower', 'SPAR', 'FPSO', 'Tension leg platform', 'Semi-submersible', 'Subsea tieback', 'Jack-up', 'Gravity base'].map((c, i) => <span className={`b${i === 4 ? ' on' : ''}`} key={c}>{c}</span>)}</div>
    </Box>
  ),
  costline: () => (
    <Box tone="blue">
      <div className="card"><Rows rows={[['Jacket and topside', '$45.0M'], ['Deck equipment', '$25.0M'], ['Installation', '$22.5M'], ['Hook-up and commissioning', '$15.0M'], ['Piles', '$12.0M'], ['Direct costs', '$119.5M']]} on={5} /></div>
    </Box>
  ),
  't-minus': () => (
    <Box tone="ink" light>
      <div className="rings">{([['Scope', 100], ['Freeze', 100], ['Planning', 89], ['Contracts', 69], ['Safety', 64], ['Execution', 0]] as [string, number][]).map(([l, p], i) => (
        <div key={l}><svg viewBox="0 0 100 100" aria-hidden><circle cx="50" cy="50" r="42" fill="none" stroke="#2b2927" strokeWidth="7" /><circle cx="50" cy="50" r="42" fill="none" stroke={i === 2 ? '#3d66ff' : '#fff'} strokeWidth="7" strokeLinecap={p ? 'round' : 'butt'} strokeDasharray={`${p * 2.639} 263.9`} transform="rotate(-90 50 50)" /><text x="50" y="57" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="500">{p}%</text></svg><span className="m">{l}</span></div>
      ))}</div>
    </Box>
  ),
  pit: () => (
    <Box tone="cool" line>
      <div className="card wide"><p className="q s">Flamanville 3</p><p>The reactor pressure vessel lid was found to have <mark>excess carbon concentration in the steel</mark>, requiring complete replacement.</p><Rows rows={[['Publisher', 'ASN Technical Assessment']]} /></div>
    </Box>
  ),
  precedent: () => (
    <Box tone="warm" line>
      <div className="chart"><p className="q s">The cost looks normal. The dates do not.</p><p className="m" style={{ margin: '0.5em 0 1.6em' }}>One estimate against 16 comparable plants, by cost per kW</p>
        <div className="dots">{[10, 17, 20, 21, 24, 37, 44, 47, 49, 53, 58, 60, 72, 74, 83, 92].map((x, i) => <i key={i} style={{ left: `${x}%` }} />)}<u style={{ left: '34%' }} /></div>
        <p style={{ color: 'var(--blue)', marginLeft: '28%', marginTop: '0.6em' }}><b>$1,967, this estimate</b></p></div>
    </Box>
  ),
  'outturn-forecast': () => (
    <Box tone="cool" line>
      <div className="chart"><p className="q s">$2,360M is the estimate.<br />$2,832M is the number that holds.</p>
        <div className="track" style={{ height: '3.4em', margin: '2.4em 0 0.8em' }}><i style={{ left: '5%', width: '85%', opacity: 0.14 }} /><i style={{ left: '34%', width: '32%', opacity: 0.9 }} /><i className="on" style={{ left: '77%', width: '1.1em' }} /></div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }} className="m"><span>P5, $2,314M</span><b style={{ color: 'var(--blue)' }}>P80</b><span>P95, $2,915M</span></div></div>
    </Box>
  ),
  forensic: () => (
    <Box tone="ink">
      <div className="card"><p className="q">2 of 8</p><p className="m">checks passed by the draft business case</p><Rows rows={[['Register is complete', 'Pass'], ['Expected value arithmetic', 'Fail'], ['Adding percentiles', 'Fail'], ['Cost of delay included', 'Fail']]} on={0} /></div>
    </Box>
  ),
  hindsight: () => (
    <Box tone="grey">
      <div className="card wide"><p className="m">Commission order, page 37</p><p style={{ fontSize: '1.25em', lineHeight: 1.4 }}>…firm delivery positions for both combustion turbines were <mark>reserved under a signed slot agreement prior to the final investment decision</mark>…</p><Rows rows={[['Source check', 'Verified on page']]} on={0} /></div>
    </Box>
  ),
  'readiness-checker': () => (
    <Box tone="cool" line>
      <div style={{ textAlign: 'center' }}><div className="files">{Array.from({ length: 13 }, (_, i) => <i key={i} className={i === 8 ? 'on' : ''} />)}</div><p className="q" style={{ marginTop: '1em' }}>13 files. About 27 seconds.</p><p className="m" style={{ marginTop: '0.4em' }}>On a laptop, with a quote behind every rating</p></div>
    </Box>
  ),
  cartograph: () => (
    <Box tone="warm" line>
      <div className="chart"><p className="q s" style={{ marginBottom: '1.2em' }}>Sometimes the answer is no.</p>
        {([['Gross benefit', 0, 100, '£576k', 0], ['Enabling work', 24, 76, '−£439k', 0], ['Building it', 0, 29.5, '−£170k', 0], ['Running it', 0, 34.7, '−£200k', 0], ['Net benefit', 0, 40.5, '−£233k', 1]] as [string, number, number, string, number][]).map(([a, , w, b, on]) => <div className={`gr${on ? ' on' : ''}`} key={a}><span>{a}</span><span className="track"><i className={on ? 'on' : ''} style={{ left: 0, width: `${w}%` }} /></span><b>{b}</b></div>)}</div>
    </Box>
  ),
  pulse: () => (
    <Box tone="blue">
      <div className="card"><p className="q s">What would change their decision?</p><p className="m">Owners and developers of gas-fired power plants</p><Rows rows={[['People to ask', '100'], ['Confidence', '95%'], ['Margin of error', '±5%'], ['Questions', '15 to 20']]} /></div>
    </Box>
  ),
  cockpit: () => (
    <Box tone="ink">
      <div className="card wide"><p className="q s">Three projects, five flags</p><Rows rows={[['Pinewood 345 kV', '45 days late'], ['Mesa Ridge Energy Center', '43 days late'], ['Harbor Point AI Campus', '18 days late']]} on={0} /></div>
    </Box>
  ),
  'portfolio-dashboard': () => (
    <Box tone="cool" line>
      <div style={{ textAlign: 'center' }}><p className="big s"><span style={{ color: 'var(--muted)' }}>0.924</span> <span style={{ color: 'var(--blue)' }}>0.188</span></p><p className="m" style={{ marginTop: '1.4em' }}>A healthy looking portfolio index,<br />traced down to the one package dragging it</p></div>
    </Box>
  ),
  'approval-workflow-agents': () => (
    <Box tone="warm" line>
      <div className="card"><Rows rows={[['Agents', 'Prepare it'], ['Rules', 'Escalate exceptions'], ['A named person', 'Decides']]} on={2} /><div className="two"><span className="b on">Approve</span><span className="b">Send back</span></div></div>
    </Box>
  ),
  abacus: () => (
    <Box tone="warm" line>
      <div><Bars5 /><p className="m" style={{ textAlign: 'center', marginTop: '1.2em' }}>Five years of revenue, built from a company name</p></div>
    </Box>
  ),
  groundwork: () => (
    <Box tone="cool" line>
      <div className="card"><p className="m">A 100 MW solar plant, per kilowatt</p><p className="q">$2,450</p><Rows rows={[['Modules', '$898'], ['Structure', '$276'], ['Going market price', '$2,127']]} on={0} /></div>
    </Box>
  ),
  yardstick: () => (
    <Box tone="grey">
      <div className="card"><p className="q s">$0.10M per megawatt over the median</p><Rows rows={[['Your project', '$1.282M'], ['Median of 24 plants', '$1.181M'], ['Left unexplained', '$0.053M']]} on={2} /></div>
    </Box>
  ),
  blueprint: () => (
    <Box tone="blue" light>
      <div className="chart"><p className="q" style={{ marginBottom: '1.1em' }}>One paragraph in.<br />A plan out.</p>
        {[[0, 26], [14, 30], [32, 24], [44, 38], [70, 30]].map(([l, w], i) => <div className="track" key={i} style={{ marginTop: '0.75em', background: 'rgb(255 255 255 / 0.14)' }}><i style={{ left: `${l}%`, width: `${w}%`, background: '#fff' }} /></div>)}</div>
    </Box>
  ),
  'haus-nous': () => (
    <Box tone="cool" line>
      <div style={{ width: '32em', maxWidth: '88cqw' }}><p style={{ marginLeft: 'auto', width: 'fit-content', background: 'var(--blue)', color: '#fff', borderRadius: '1.6em', padding: '0.9em 1.4em' }}>Design market entry plan for Southeast Asia</p>
        <div className="card" style={{ marginTop: '1em', width: '25em' }}><p className="q s">Three tools for this</p><Rows rows={[['1', 'Market Entry Analyzer'], ['2', 'Competitive Intel Engine'], ['3', 'Financial Model Builder']]} /></div></div>
    </Box>
  ),
  'first-draft': () => (
    <Box tone="ink">
      <div className="card"><p className="q s">Four workstreams, mapped</p><p className="m">The agent stops here until you have read its reasoning.</p><div className="two"><span className="b on">Approve</span><span className="b">Reject</span></div></div>
    </Box>
  ),
  'hyper-personalized-learning': () => (
    <Box tone="grey">
      <div className="deck">{[2, 1, 0].map((n) => <div className="card" key={n} style={{ transform: `translate(${n * 1.1}em, ${-n * 1.1}em) rotate(${n * 2.4}deg)`, background: n === 1 ? 'var(--blue)' : '#fff' }}>{n === 0 && <><p className="q">Still remember it a month later?</p><p className="m">111 self-test cards, drawn from 516 sources, for one reader.</p></>}</div>)}</div>
    </Box>
  ),
  'career-os': () => (
    <Box tone="warm" line>
      <div className="card"><p className="q s">What kind of role are you in?</p><Rows rows={[['Strategy, consulting', '→'], ['AI, ML, tech', '→'], ['Product', '→'], ['Design', '→']]} on={1} /></div>
    </Box>
  ),
  'momentum-os': () => <div className="vis"><Img className="fill" src="/media/projects/momentum-os/s09-home-level.jpg" alt="" position="50% 30%" /></div>,
  compute: () => (
    <Box tone="cool" line>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 4em)', gap: '1em' }}>{Array.from({ length: 24 }, (_, i) => <span key={i} style={{ height: '4em', borderRadius: i === 15 ? '50%' : '1em', background: i === 15 ? 'var(--blue)' : '#dcdfe5' }} />)}</div>
    </Box>
  ),
};
function Bars5() {
  const v = [15, 21, 27.3, 34.13, 40.95];
  return <div className="bars" style={{ gap: '1.4em', height: '17em' }}>{v.map((n, i) => <i key={n} className={i === 4 ? 'on' : ''} style={{ width: '3.6em', height: `${(n / 40.95) * 86}%`, borderRadius: '1.1em' }}><span style={{ left: '50%', transform: 'translateX(-50%)' }}>${n < 28 ? n : n.toFixed(1)}M</span></i>)}</div>;
}

export default function Signature({ slug }: { slug: string }) {
  if (studios[slug]) return <Art src={`/media/art/tools/${slug}.webp`} />;
  return (sig[slug] ?? sig.compute)();
}
