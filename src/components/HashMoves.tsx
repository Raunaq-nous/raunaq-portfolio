'use client';
import { useEffect } from 'react';
import { asset } from '@/lib/asset';

/** Links shared from the old one-page site (#build/abacus, #cur-ai-sport) still land in the right place. */
const cur: Record<string, string> = { 'agentic-ai': 'agentic-ai-industries', 'ai-first-consulting': 'ai-strategy-platform', 'experience-not-years': 'career-os', 'ai-sport': 'ai-sports', 'hyper-personal-compute': 'hyper-personal-compute' };
const spots: Record<string, string> = { experience: '/strategy/', curiosities: '/thinking/', 'build-log': '/thinking/build-log/' };
export default function HashMoves() {
  useEffect(() => {
    const go = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      const to = h.startsWith('build/') ? `/work/${h.slice(6)}/` : h.startsWith('cur-') && cur[h.slice(4)] ? `/thinking/${cur[h.slice(4)]}/` : spots[h];
      if (to) location.replace(asset(to));
    };
    go();
    addEventListener('hashchange', go);
    return () => removeEventListener('hashchange', go);
  }, []);
  return null;
}
