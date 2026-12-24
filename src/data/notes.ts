// Curiosity notes: what I see, what I am doing about it, and the questions still open.
export interface Note {
  hook: string; see: string; doing: string; art?: string; sig?: string; since: string; kind: string;
  threads?: { title: string; see: string; doing: string }[];
  built: string[]; questions: string[]; notebook?: string;
}
export const notes: Record<string, Note> = {
  'agentic-ai-industries': {
    art: 'turbine', since: '2025', kind: 'Builder, practitioner, researcher',
    hook: 'Huge analytical workloads, still mostly done by hand.',
    see: 'Energy, infrastructure and mining run on spreadsheets, unsearchable documents and financial models rebuilt for every engagement.',
    doing: 'Building working AI tools, not research demos: a multi-agent financial modeling engine, RAG for contracts and regulation, a workplan generator, a scheduling platform and an allocation trigger system. Each began as a frustration, not a product idea.',
    threads: [
      { title: 'Watching the whole portfolio', see: 'Large organisations rarely see their whole project portfolio in real time. Budgets, schedules, milestones and risk registers exist, but they are scattered across systems, formats and teams.', doing: 'A tracker that watches the portfolio continuously, spots slippage, broken dependencies and forming overruns, and flags failures and reallocation opportunities before the quarterly review would.' },
      { title: 'Before the tender', see: 'Capital projects announce themselves years before the tender. Resource plans, grid queues, permits, filings and audits show what is forming and what is failing, but they sit in different places, and the lessons from one project rarely reach the next decision.', doing: 'Rebuilding the Foresight as one engine: it reads the public record, tests whether forming projects can be built by their date, turns trouble on live projects into lessons with receipts, and ranks the decisions each lesson should change. The research behind it lives in a notebook with 150 captured, confidence-rated sources.' },
    ],
    built: ['opportunity-map', 'generative-concepts', 'costline', 'generative-scheduler', 'risk-analysis', 'precedent', 'outturn-forecast', 'forensic', 'hindsight', 'cockpit', 'digital-twin', 'portfolio-dashboard', 'approval-workflow-agents', 'readiness-checker', 't-minus', 'cartograph', 'pulse', 'pit', 'abacus', 'needle', 'blueprint', 'watchtower'],
    questions: ['Can a forming project’s earliest credible date be computed from public evidence?'],
    notebook: 'before-the-tender',
  },
  'ai-strategy-platform': {
    sig: 'haus-nous', since: '2024', kind: 'Builder',
    hook: 'What happens to consulting once the analytical grunt work is automated?',
    see: 'Judgment stays human. Research, framework selection and first-draft models do not have to.',
    doing: 'A platform with a natural-language console for business problems, a growing marketplace of purpose-built AI tools across strategy, operations, finance, research and innovation, and an AI-enhanced framework library. Deliberately not a chatbot on a database.',
    built: ['haus-nous'], questions: [],
  },
  'career-os': {
    art: 'tree', since: '2025', kind: 'Builder',
    hook: 'Time served is a poor proxy for problems solved.',
    see: 'Two people with the same years can have learned very different amounts. The better unit is how many real problems you have pushed through.',
    doing: 'The Career Operating System. The first half works today: it finds the job, shows the gap and helps you prove what you have done. The second half, where you practise the real decisions of a job before you have it, is designed and comes next.',
    built: ['career-os'], questions: [], notebook: 'career-os',
  },
  'ai-sports': {
    art: 'pitch', since: '2025', kind: 'Builder',
    hook: 'Every match is a chain of decisions. Nobody grades the fan’s calls fairly.',
    see: 'The giants built brilliant explainers: answers from archives, AI highlights, live win probability. None of them scores the fan’s own judgement before the result is known.',
    doing: 'Good Call, a free decision game across cricket, football, F1, tennis and basketball: make the call at a high-leverage moment, lock it, then get graded on decision quality and calibration, with a receipt for every number. The research behind it lives in a notebook with 146 captured, confidence-rated sources.',
    built: ['hitman'], questions: ['Can a fan’s read be graded fairly before the outcome is known?'], notebook: 'ai-sport',
  },
  'hyper-personal-compute': {
    sig: 'compute', since: '2026', kind: 'Thinking about',
    hook: 'Most technology is designed for an average user who doesn’t exist.',
    see: 'Laptops, apps, chips and the cloud are sized for everyone, so they fit nobody in particular.',
    doing: 'Exploring an ecosystem built around one person: products, applications, processors and compute tailored to the individual and how they work. The first build toward it is a learning book written for one reader.',
    built: ['hyper-personalized-learning'], questions: [],
  },
};
/** Curiosity titles in sentence case, to match every other heading. */
export const sentence = (t: string) => t.replace(/ (Large|Capital|Heavy|Industries|That|Actually|Understands|Sport|Should|Not|Be|Measured|In|Years|Compute|Digital|Ecosystems|Strategy|Consulting|Platform)\b/g, (m) => m.toLowerCase());
export const notebookTitle: Record<string, string> = { 'before-the-tender': 'Before the Tender', 'career-os': 'Experience Should Not Be Measured in Years', 'ai-sport': 'AI That Actually Understands Sport' };
export const notebookHome: Record<string, string> = { 'before-the-tender': 'agentic-ai-industries', 'career-os': 'career-os', 'ai-sport': 'ai-sports' };
export const threadBuild: Record<string, string> = { 'multi-agent-finance': 'abacus', 'document-intelligence': 'needle', 'portfolio-intelligence': 'watchtower', 'career-simulation': 'career-os' };
/** Strategy cards on the home page: one engagement, phrased as the question it answered. */
export const asks = [
  { q: 'Where should a global drinks company start in ready-to-drink?', by: 'Go-to-market, FMCG', tone: 'blue', to: 'aranca' },
  { q: 'What should a port operator bid, on three continents at once?', by: 'Bid strategy, logistics', tone: 'ink', to: 'aranca' },
  { q: 'What do you charge for carbon exchange software with nothing to compare it to?', by: 'Pricing, climate tech', tone: 'cool', to: 'aranca' },
  { q: 'Which acquisitions, in which order, make an IT firm worth backing?', by: 'M&A roadmap, private equity', tone: 'warm', to: 'aranca' },
  { q: 'How does a $10B conglomerate enter India in three sectors at once?', by: 'Market entry and M&A, industrial', tone: 'blue', to: 'tecnova' },
  { q: 'Which partners should a global cloud provider bet on in India?', by: 'Market entry, cloud', tone: 'ink', to: 'evalueserve' },
];
export const roleShort: Record<string, { years: string; name: string; role: string; line: string }> = {
  bain: { years: '2025 to now', name: 'Bain & Company', role: 'Project Leader', line: 'Investment decisions in oil and gas, solar, nuclear, mining and infrastructure, with C-suites and boards.' },
  aranca: { years: '2022 to 2025', name: 'Aranca', role: 'Engagement Lead, Growth Advisory', line: '12+ mandates for Fortune 500 and PE-backed clients across EMEA, North America and APAC.' },
  evalueserve: { years: '2020 to 2021', name: 'Evalueserve', role: 'Business Analyst', line: 'Competitive intelligence and market entry for Fortune 1000 technology firms.' },
  tecnova: { years: '2019 to 2020', name: 'Tecnova India', role: 'Strategy Analyst', line: 'India entry for global companies, including a $10B French conglomerate.' },
  delbomblr: { years: '2018 to 2019', name: 'Delbomblr', role: 'Founder’s Office', line: 'Product development at a pre-seed startup.' },
};
/** Craft: what the non-work years left behind. */
export const craft: [string, string][] = [
  ['Stories can change the world', 'The belief Madcue was built on.'],
  ['Brand identity and visual language', 'Built from zero for Madcue.'],
  ['Editorial voice', 'Madcue sections: In & Out, Food for Thought, Fiction, In The House.'],
  ['Creator communities', '150+ independent creators.'],
  ['Interviews with outliers', 'Gavin Aung Than, Abhilash Tomy, Tashi Malik.'],
  ['Satellites and control', 'Attitude control for a nano-satellite at 28,800 km/hr.'],
  ['Cricket, read ball by ball', 'The idea behind Good Call, which began as Hitman.'],
  ['Caring from a distance', 'The reason behind Maate.'],
  ['Systems, not motivation', 'The tagline of Momentum.'],
];
