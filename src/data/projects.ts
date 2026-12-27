import { builds, type Build } from './builds';
import { studios } from './studios';
import { isSpur } from './spur';

interface ProjectMeta {
  slug: string;
  /** Short descriptive category, drawn from the build's own description. */
  category: string;
  /** Order in the Selected Work sequence on the home page. */
  featured?: number;
}

const meta: Record<string, ProjectMeta> = {
  'financial-modelling': { slug: 'abacus', category: 'Financial modeling' },
  'solar-cost': { slug: 'groundwork', category: 'Investment modeling' },
  scheduling: { slug: 'digital-twin', category: 'Generative digital twin' },
  'capital-allocation': { slug: 'watchtower', category: 'Portfolio monitoring' },
  'rag-engine': { slug: 'needle', category: 'Document intelligence' },
  workplan: { slug: 'blueprint', category: 'Planning' },
  'haus-nous': { slug: 'haus-nous', category: 'Strategy platform', featured: 4 },
  survey: { slug: 'pulse', category: 'Stakeholder alignment' },
  'solar-benchmark': { slug: 'yardstick', category: 'Benchmarking' },
  proposal: { slug: 'first-draft', category: 'Document generation' },
  'bolo-english': { slug: 'bolo-english', category: 'Spoken English' },
  'parents-health': { slug: 'maate', category: 'Preventive health' },
  hitman: { slug: 'hitman', category: 'Sport and prediction' },
  'career-os': { slug: 'career-os', category: 'Careers and job search' },
  'bhoomi-setu': { slug: 'bhoomi-setu', category: 'Land records and evidence' },
  'momentum-os': { slug: 'momentum-os', category: 'Personal productivity' },
  pit: { slug: 'pit', category: 'Capital projects research' },
  cartograph: { slug: 'cartograph', category: 'Asset performance', featured: 2 },
  't-minus': { slug: 't-minus', category: 'Stage gates and turnarounds' },
  cockpit: { slug: 'cockpit', category: 'Execution control' },
  'hyper-personalized-learning': { slug: 'hyper-personalized-learning', category: 'Personal learning' },
  'portfolio-dashboard': { slug: 'portfolio-dashboard', category: 'Portfolio performance' },
  'approval-workflow-agents': { slug: 'approval-workflow-agents', category: 'Approval workflows' },
  'readiness-checker': { slug: 'readiness-checker', category: 'Readiness assurance' },
  'opportunity-map': { slug: 'opportunity-map', category: 'Project origination' },
  'generative-concepts': { slug: 'generative-concepts', category: 'Concept generation' },
  'costline': { slug: 'costline', category: 'Cost estimation' },
  'generative-scheduler': { slug: 'generative-scheduler', category: 'Schedule generation' },
  'risk-analysis': { slug: 'risk-analysis', category: 'Risk quantification' },
  'precedent': { slug: 'precedent', category: 'Comparable-project benchmarking' },
  'outturn-forecast': { slug: 'outturn-forecast', category: 'Cost and schedule forecasting' },
  'forensic': { slug: 'forensic', category: 'Project recovery' },
  'hindsight': { slug: 'hindsight', category: 'Lessons learned' },
};

export interface Project extends Build {
  slug: string;
  number: string;
  category: string;
  featured?: number;
}

/** Every build, Spur Labs tools included: for names in write-ups that still mention them. */
export const allProjects: Project[] = builds.map((b, i) => ({
  ...b,
  ...meta[b.id],
  name: studios[meta[b.id].slug]?.name ?? b.name, // the redesigned tool's name wins
  number: String(i + 1).padStart(2, '0'),
}));

/** The builds that have a room on this site. Spur Labs tools live on spurlabsai.com instead. */
export const projects: Project[] = allProjects.filter((p) => !isSpur(p.slug));

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Any build by slug, Spur Labs tools included. */
export function getAnyProject(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function relatedProjects(p: Project, count = 3): Project[] {
  const tags = new Set(p.tags.map((t) => t.toLowerCase()));
  return projects
    .filter((o) => o.slug !== p.slug)
    .map((o) => ({ o, score: o.tags.filter((t) => tags.has(t.toLowerCase())).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((x) => x.o);
}

/** Strips the backtick system label from nerd copy: "`label`. Rest" -> { label, text }. */
export function splitSystemLabel(nerd: string): { label?: string; text: string } {
  const m = nerd.match(/^`([^`]+)`\.\s*([\s\S]*)$/);
  return m ? { label: m[1], text: m[2] } : { text: nerd };
}

export interface ProcessStep {
  label: string;
  text: string;
}

/** Splits a build's process write-up into labelled steps plus free notes. */
export function parseProcess(process?: string): { intro?: string; steps: ProcessStep[]; notes: string[] } {
  if (!process) return { steps: [], notes: [] };
  const blocks = process.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const steps: ProcessStep[] = [];
  const notes: string[] = [];
  let intro: string | undefined;

  blocks.forEach((block, i) => {
    const m = block.match(/^(?:\d+\.\s*)?([A-Z][A-Z0-9 +&/().-]{2,}?)(?::|\n)\s*([\s\S]*)$/);
    if (m && m[1] === m[1].toUpperCase()) {
      steps.push({ label: m[1].trim(), text: m[2].trim() });
    } else if (i === 0 && block.endsWith(':')) {
      intro = block.replace(/:$/, '');
    } else {
      notes.push(block);
    }
  });
  return { intro, steps, notes };
}
