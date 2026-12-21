// Data for the static home page (home/index.html), generated from the site's own data at build
// time: the knowledge map behind the brain rows, the memory photos for the palace and the
// experience boxes, the details behind each product build room, and the shared build method.
import { brainLinks, brainNodes, brainRegions } from '@/data/brain';
import { battles } from '@/data/battles';
import { buildVideos, mediaFor, memories } from '@/data/assets';
import { projects } from '@/data/projects';
import { BLUEPRINT_OF, renderBlueprint, renderPage } from '@/lib/blueprints';
import { places } from '@/data/geo';
import fs from 'node:fs';
import path from 'node:path';

export const dynamic = 'force-static';

// The walkthrough for a build, written when its real screens were captured (see the capture brief).
// First-person build logs, written from the blueprints (content/build-logs.json).
const LOGS = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content/build-logs.json'), 'utf8'));

function readTour(slug: string) {
  const f = path.join(process.cwd(), 'public/media/projects', slug, 'tour.json');
  try {
    return JSON.parse(fs.readFileSync(f, 'utf8'));
  } catch {
    return null;
  }
}

export function GET() {
  const strip = (s: string) => s.replace(/^\//, '');
  const roles = battles.map((b) => ({
    id: b.id,
    company: b.company,
    memories: memories
      .filter((m) => m.role === b.id)
      .map((m) => ({ src: strip(m.src), alt: m.alt, year: m.year, w: m.width, h: m.height, video: m.video ? strip(m.video) : undefined, url: m.url, paper: m.id.startsWith('paper-') })),
    scenes: (b.keyProjects ?? []).map((k, i) => ({
      n: i + 1,
      industry: k.industry,
      problem: k.problem ?? '',
      description: k.description,
      geos: (k.geos ?? []).map((g) => places[g]?.label ?? g),
    })),
  }));
  const builds = projects.map((p) => ({
    name: p.name,
    slug: p.slug,
    category: p.category,
    status: p.status,
    calm: p.calm,
    punchline: p.punchline,
    github: p.github,
    live: p.live,
    shots: mediaFor(p.slug, p.name)
      .screenshots.map((s) => s.asset)
      .filter(Boolean)
      .map((a) => ({ src: strip(a!.src), alt: a!.alt })),
    videos: buildVideos[p.slug] ?? {},
    tour: readTour(p.slug),
    log: BLUEPRINT_OF[p.slug] ? LOGS[BLUEPRINT_OF[p.slug]] ?? null : null,
    blueprint: BLUEPRINT_OF[p.slug]
      ? (() => {
          const r = renderBlueprint(BLUEPRINT_OF[p.slug]);
          return { title: r.meta.title, preamble: r.preambleHtml, sections: r.sections };
        })()
      : null,
  }));
  const brain = {
    regions: brainRegions,
    nodes: brainNodes.map((n) => ({ ...n, image: n.image ? strip(n.image) : undefined })),
    links: brainLinks.filter((l) => l.kind === 'fact'),
  };
  // What holds across the builds: the shared method, what repeated across all fourteen, and the sources.
  const shared = {
    method: renderPage('_index').html,
    across: renderPage('_across').html,
    sources: renderPage('_bibliography').html,
    log: LOGS.across,
  };
  return Response.json({ brain, roles, builds, shared });
}
