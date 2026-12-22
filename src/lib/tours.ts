import { studios } from '@/data/studios';
// Build-time reader for each tool's walkthrough (public/media/projects/<slug>/tour.json), stack scan and build log.
import fs from 'node:fs';
import path from 'node:path';
import { mediaFor, hasCaptures } from '@/data/assets';
import type { Shot } from '@/components/Shots';

const PUB = path.join(process.cwd(), 'public');
const json = (p: string) => (fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : null);

export interface Tour {
  name: string; repo: string | null; tagline: string; problem: string; how: string[]; features: string[]; ai?: string[];
  stack?: Record<string, string>; demo?: string; poster?: string; live?: string | null; run?: string; notes?: string;
  screens: { src: string; title: string; caption: string; designed?: boolean }[];
}
export const tourOf = (slug: string): Tour | null => json(path.join(PUB, 'media/projects', slug, 'tour.json'));

/** Reads width and height from a JPEG header so images never shift the page. */
function jpegSize(file: string): [number, number] {
  const b = fs.readFileSync(file);
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
  return [1600, 1000];
}
const DEMO = /\s*Illustrative screen on a synthetic demo case\.\s*/;

/** Real screens only. The old site's own promotional page for each tool (s00) is replaced by these new pages. */
export function shotsOf(slug: string, name: string): Shot[] {
  const t = tourOf(slug);
  const raw = t
    ? t.screens.map((s) => ({ src: `/${s.src}`, title: s.title, caption: s.caption }))
    : hasCaptures(slug) ? mediaFor(slug, name).screenshots.map((s) => ({ src: s.asset!.src, title: s.label, caption: CAPTIONS[s.asset!.src.split('/').pop()!] ?? '' })) : [];
  return raw
    .filter((s) => !s.src.includes('s00-landing') && fs.existsSync(path.join(PUB, s.src)))
    .map((s) => { const [w, h] = jpegSize(path.join(PUB, s.src)); return { ...s, caption: s.caption.replace(DEMO, '').trim(), demo: DEMO.test(s.caption), w, h }; });
}
const CAPTIONS: Record<string, string> = {
  '02-onboarding-role.jpg': 'Setting up a profile starts with the kind of role you are in, and tailors the rest of the questions to it.',
  '01-login.jpg': 'The sign-in screen.',
  '03-onboarding-profile.jpg': 'Who you are, where you are and how long you have worked. Everything can be edited later.',
  '04-invite.jpg': 'Joining by invite.',
};

export interface Stack { layers: { id: string; label: string }[]; nodes: { id: string; label: string; layer: string; role?: string }[]; features?: string[] }
export const stackOf = (slug: string): Stack | null => json(path.join(PUB, 'media/projects', slug, 'stack.json'));

export interface Log { hook: string; stats: [string, string][]; why?: string; built?: string; broke?: string; tested?: string; learned?: string; open?: string }
const logs = json(path.join(process.cwd(), 'content/build-logs.json'));
export const logOf = (blueprint?: string): Log | null => (blueprint ? logs[blueprint] ?? null : null);
export const across = logs.across as { title: string; intro: string; broke: [string, string][]; learned: string[]; connect: [string, string][] };

/** Screens of the redesigned interface, taken by scripts/screens.mjs. */
export function studioShots(slug: string): Shot[] {
  const st = studios[slug]; if (!st) return [];
  return st.screens.map(([, title, caption], i) => ({ src: `/media/projects/${slug}/new-${i + 1}.jpg`, title, caption, demo: false, w: 2880, h: 1800 })).filter((s) => fs.existsSync(path.join(PUB, s.src)));
}
