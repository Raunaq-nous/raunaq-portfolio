import type { CSSProperties } from 'react';
import { curiosities } from './curiosities';
import { modelFamilies } from './mentalModels';
import { notes, sentence } from './notes';

/** Every curiosity and reference is a book. Colours are sampled from its cover art. */
export interface Volume { id: string; href: string; title: string; short: string; line: string; kind: string; spine: string; ink: string; edge: string; w: number; h: number }
const look: Record<string, [short: string, spine: string, ink: string, edge: string, w: number, h: number]> = {
  'agentic-ai-industries': ['Agentic AI in heavy industry', '#123fd0', '#ffffff', '#dfe6ff', 104, 1],
  'ai-sports': ['AI that understands sport', '#b5271c', '#fff6e6', '#f6e3d6', 78, 0.94],
  'career-os': ['Experience, not years', '#0d5a33', '#f3f7ea', '#dcebd9', 88, 0.98],
  'ai-strategy-platform': ['AI-first consulting', '#38122f', '#f6a564', '#f3ddd5', 66, 0.9],
  'software-factory': ['The software factory', '#0a4bd8', '#ffffff', '#dfe8fb', 92, 0.97],
  'forward-deployed': ['Forward deployed', '#f0761c', '#1d1206', '#fbe6d2', 102, 0.93],
  'teaching-one-person': ['Teaching one person', '#cf2c1c', '#fff4e6', '#faeedb', 74, 0.98],
  'skills-book': ['The open skills book', '#0b6e58', '#f5f2e8', '#d9ebe5', 94, 0.99],
  'hyper-personal-compute': ['Compute for one person', '#f5c400', '#14120a', '#fdf1bf', 58, 0.96],
  'build-log': ['What fourteen builds taught me', '#ee4d1c', '#fff4ec', '#dbe6ec', 84, 1],
  models: ['Mental models', '#17174a', '#c6bbff', '#e7e2fb', 72, 0.92],
  method: ['The shared method', '#a4d4ea', '#2c343b', '#e4f2f9', 62, 0.97],
  across: ['Across the builds', '#ef1a80', '#fff0f6', '#fbdfeb', 70, 0.9],
  bibliography: ['Bibliography', '#0e5f5e', '#f0e6d6', '#dceae8', 96, 0.99],
};
const vol = (id: string, href: string, title: string, line: string, kind: string): Volume => { const [short, spine, ink, edge, w, h] = look[id]; return { id, href, title, short, line, kind, spine, ink, edge, w, h }; };
const idea = (id: string) => { const c = curiosities.find((x) => x.id === id)!, n = notes[id]; return vol(id, `/thinking/${id}/`, sentence(c.title), n.hook, n.notebook ? 'Idea, with a research notebook inside' : 'Idea'); };
export const shelf: Volume[] = [
  idea('agentic-ai-industries'), idea('ai-sports'), idea('career-os'), idea('ai-strategy-platform'),
  idea('software-factory'), idea('forward-deployed'), idea('teaching-one-person'), idea('skills-book'), idea('hyper-personal-compute'),
  vol('build-log', '/thinking/build-log/', 'What fourteen builds taught me', 'What kept breaking, and what kept saving me.', 'Build log'),
  vol('models', '/thinking/models/', 'Mental models', `${modelFamilies.reduce((a, f) => a + f.models.length, 0)} ideas I keep within reach, one line each.`, 'Reference'),
  vol('method', '/thinking/method/', 'The shared method', 'How the blueprints work, and the vocabulary behind them.', 'Reference'),
  vol('across', '/thinking/across/', 'Across the builds', 'What the blueprints say when you read them side by side.', 'Reference'),
  vol('bibliography', '/thinking/bibliography/', 'Bibliography', 'Every source the blueprints rest on.', 'Reference'),
];
export const volume = (id: string) => shelf.find((v) => v.id === id)!;
/** The book's colours as CSS variables. */
export const tone = (v: Volume) => ({ '--spine': v.spine, '--on': v.ink, '--edge': v.edge, '--w': `${v.w}px`, '--h': v.h }) as CSSProperties;
