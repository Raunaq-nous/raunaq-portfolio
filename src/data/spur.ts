// Spur Labs is its own company and site. Its capital-project tools are not listed one by one here:
// the portfolio shows one Spur Labs section, and every old link to one of these tools goes to spurlabsai.com.
export const SPUR_URL = 'https://spurlabsai.com/';

/** Portfolio slug -> the tool's page on spurlabsai.com (null: no page of its own there yet, so the home page). */
export const spurTools: Record<string, string | null> = {
  'opportunity-map': 'opportunity-map',
  'generative-concepts': 'generative-concepts',
  costline: 'cost-line',
  'generative-scheduler': 'generative-scheduling',
  'digital-twin': 'generative-twin',
  't-minus': 'stage-gate',
  'risk-analysis': 'risk-analysis',
  precedent: 'precedent',
  'outturn-forecast': 'outturn',
  forensic: 'forensic',
  hindsight: 'hindsight',
  pit: null,
  cockpit: 'cockpit',
  pulse: 'alignment-room',
  'portfolio-dashboard': null,
  'approval-workflow-agents': null,
  'readiness-checker': null,
};

export const isSpur = (slug: string) => slug in spurTools;
export const spurHref = (slug?: string) => (slug && spurTools[slug] ? `${SPUR_URL}#tool/${spurTools[slug]}` : SPUR_URL);
export const spurCount = Object.keys(spurTools).length;
