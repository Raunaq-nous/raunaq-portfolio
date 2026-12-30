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
    doing: 'COS, a career operating system. You practise hard moments from real work and see what each choice leads to. It writes you a book from your own work, finds the job, shows the gap and helps you prove what you have done.',
    built: ['career-os'], questions: [], notebook: 'career-os',
  },
  'ai-sports': {
    art: 'pitch', since: '2025', kind: 'Builder',
    hook: 'Every match is a chain of decisions. Nobody grades the fan’s calls fairly.',
    see: 'The giants built brilliant explainers: answers from archives, AI highlights, live win probability. None of them scores the fan’s own judgement before the result is known.',
    doing: 'Good Call, a free decision game across cricket, football, F1, tennis and basketball: make the call at a high-leverage moment, lock it, then get graded on decision quality and calibration, with a receipt for every number. The research behind it lives in a notebook with 146 captured, confidence-rated sources.',
    built: ['hitman'], questions: ['Can a fan’s read be graded fairly before the outcome is known?'], notebook: 'ai-sport',
  },
  'software-factory': {
    art: 'star-factory', since: '2026', kind: 'Builder, researcher',
    hook: 'AI writes software fast. Who checks that it is right?',
    see: 'Anyone can now ask for a tool and get one in minutes. It opens, it looks finished, and the numbers can still be wrong. The slow part has moved from writing the code to trusting it.',
    doing: 'Studying how software earns trust: from the first software factories in 1969 to the ones run by AI today. The aim is a way for anyone to ask for a tool in one sentence and know for themselves that it is right.',
    built: ['software-factory'], questions: ['Can someone who cannot read code still know that a tool is right?'], notebook: 'software-factory',
  },
  'forward-deployed': {
    art: 'star-forward', since: '2026', kind: 'Builder, researcher',
    hook: 'What if one engineer could carry a whole platform into a company?',
    see: 'Many company AI projects die after the demo. The model is rarely the problem. The records are spread over a dozen systems, permissions are unclear, and nobody owns the last mile.',
    doing: 'Studying how the best field engineers work, from Palantir to the AI labs. The aim is to give one engineer what a whole team carries: one place that ties a company’s systems together, answers with sources, and acts only when a person approves.',
    built: ['forward-deployed'], questions: ['How much of a field engineer’s first month can be packed in advance?'], notebook: 'forward-deployed',
  },
  'teaching-one-person': {
    art: 'star-learn', since: '2026', kind: 'Builder, researcher',
    hook: 'A hard idea is often a clear idea, seen through someone else’s glasses.',
    see: 'A nurse and a cricket fan open the same textbook page and see different things. The idea is the same. The example belongs to somebody else.',
    doing: 'Studying how people learn from examples they already know. The aim is to teach any idea through one person’s own world, with hints before answers and a question again a week later. The booklet holds the research, including the studies that argue against it.',
    built: ['learning-toolkit', 'hyper-personalized-learning'], questions: ['Does a familiar example help people remember, or only help them start?'], notebook: 'teaching-one-person',
  },
  'skills-book': {
    since: '2026', kind: 'Curator, builder',
    hook: 'One folder, one plain-text playbook, loaded only when the job calls for it.',
    see: 'Good agent workflows disappear inside chat threads. When people share them openly, they are often buried in huge unvetted directories or locked behind forms.',
    doing: 'Collating forty verified open GitHub skill repositories — with live star counts, licenses and a safety-audit checklist — alongside the 63 first-party SKILL.md playbooks inside Haus Nous.',
    built: ['haus-nous'], questions: ['How small can an active skill shelf stay before routing loses accuracy?'], notebook: 'skills-book',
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
export const notebookTitle: Record<string, string> = { 'before-the-tender': 'Before the Tender', 'career-os': 'Experience Should Not Be Measured in Years', 'ai-sport': 'AI That Actually Understands Sport', 'software-factory': 'The Software Factory', 'forward-deployed': 'Forward Deployed', 'teaching-one-person': 'Teaching One Person', 'skills-book': 'The Open Skills Book' };
export const notebookHome: Record<string, string> = { 'before-the-tender': 'agentic-ai-industries', 'career-os': 'career-os', 'ai-sport': 'ai-sports', 'software-factory': 'software-factory', 'forward-deployed': 'forward-deployed', 'teaching-one-person': 'teaching-one-person', 'skills-book': 'skills-book' };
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
