import type { Metadata } from 'next';
import Shell, { Top } from '@/components/Shell';
import DesignWall, { type Wall } from '@/components/DesignWall';
import { groups } from '@/data/tools';
import { studios } from '@/data/studios';
import design from '@/data/design.json';

export const metadata: Metadata = { title: 'Design', description: 'Every picture, screen, mockup and brand page made for the 37 tools and this site.' };

type Raw = { src: string; thumb: string; w: number; h: number; kind: string; title?: string };
const all = design as Record<string, Raw[]>;
const rank = ['Artwork', 'Screens', 'On a phone', 'Page designs', 'First version'];
const kinds: [string, string[]][] = [
  ['Pictures', ['Artwork', 'Pictures', 'Book covers']],
  ['Screens', ['Screens', 'Page designs', 'Pages', 'Website']],
  ['On a phone', ['On a phone']],
  ['Brand', ['Brand book', 'Story', 'Posts']],
  ['Early ideas', ['Ideas']],
  ['First versions', ['First version']],
];

export default function Design() {
  const tool = (s: string): Wall => {
    // The new screens carry their names in studios.ts, in the same order.
    const pieces = all[s].map((p) => ({ ...p, title: p.title ?? studios[s].screens[Number(p.src.match(/new-(\d+)/)![1]) - 1]?.[1] ?? 'Screen' }));
    // The main picture leads; the rest keep their order inside each kind.
    const first = pieces.findIndex((p) => p.title === 'Main picture');
    const rest = pieces.filter((p, i) => i !== first).sort((a, b) => rank.indexOf(a.kind) - rank.indexOf(b.kind));
    return { id: s, name: studios[s].name, line: studios[s].line, href: `/work/${s}/`, pieces: [pieces[first], ...rest] };
  };
  const plain = (id: string, name: string, line: string): Wall => ({ id, name, line, pieces: all[id].map((p) => ({ ...p, title: p.title ?? '' })) });
  const walls = [
    ...groups.flatMap((g) => g.slugs).map(tool).sort((a, b) => Number(b.id === 'forward-deployed') - Number(a.id === 'forward-deployed')).sort((a, b) => Number(b.id === 'software-factory') - Number(a.id === 'software-factory')),
    plain('family', 'Three brands, side by side', 'SPUR Labs, Haus Nous and COS: what they share, and what they do not.'),
    plain('spur-labs', 'SPUR Labs', 'A white scale model, with one blue part. The brand book, a short story, posts and the website.'),
    plain('haus-brand', 'Haus Nous', 'One question, its branches, and the one that matters in green.'),
    plain('cos-brand', 'COS', 'A climbing wall. The person and the next move are orange.'),
    plain('site', 'This website', 'Five first ideas, the home page that won, every main page and the book covers.'),
  ];
  const n = walls.reduce((t, w) => t + w.pieces.length, 0);
  return (
    <Shell>
      <Top title="Design">
        <p className="lede">Every tool has its own look. Here is all of it: {n} pictures, screens, mockups, brand pages and first versions, tool by tool. Click any one to see it full size.</p>
      </Top>
      <DesignWall walls={walls} kinds={kinds} />
      <p className="muted" style={{ padding: '48px 0 0' }}>Most names, companies and numbers on the tool screens are made up for the demos.</p>
      <div style={{ height: 'var(--section)' }} />
    </Shell>
  );
}
