// How the product builds are grouped. Builds sit in three tiers: platform builds (the stronger, connected
// ones that make up one platform), applied builds (stand-alone tools) and fun builds. Within a tier, calm
// mode groups by the segment of work or life a build serves; nerd mode groups by the type of AI
// technology it mostly uses. Every room sits in exactly one bucket per mode.

export type BuildTier = 'platform' | 'ai' | 'fun';

export interface Bucket {
  id: string;
  label: string;
  /** One plain line for the filter chip's hover and the grouped index. */
  blurb: string;
}

export const tiers: { id: BuildTier; label: string; blurb: string }[] = [
  { id: 'platform', label: 'Platform builds', blurb: 'The connected tools that cover a capital project from first signal to operating asset.' },
  { id: 'ai', label: 'Applied builds', blurb: 'Stand-alone tools built because a problem at work needed one.' },
  { id: 'fun', label: 'Fun builds', blurb: 'Built for the joy of it: cricket, routines, family.' },
];

/** Calm: segments, per tier. */
export const calmBuckets: (Bucket & { tier: BuildTier })[] = [
  { id: 'p-find', tier: 'platform', label: 'Find and shape', blurb: 'Spot projects forming, generate the concepts and put a traceable cost on each.' },
  { id: 'p-plan', tier: 'platform', label: 'Plan and schedule', blurb: 'Schedules generated from the scope, seen as a digital twin, and planned backwards for a shutdown.' },
  { id: 'p-test', tier: 'platform', label: 'Test the case', blurb: 'Risk, comparable projects, forecasts, lessons and forensics: is this number credible?' },
  { id: 'p-deliver', tier: 'platform', label: 'Deliver and operate', blurb: 'Control the build, keep every stakeholder aligned, and find the value still on the table.' },
  { id: 'make', tier: 'ai', label: 'Building and running systems', blurb: 'Making a tool from a sentence, and tying a company’s own systems together.' },
  { id: 'learn', tier: 'ai', label: 'Learning', blurb: 'Hard ideas, explained for one person.' },
  { id: 'retail', tier: 'ai', label: 'Food and retail', blurb: 'Getting every fact on a pack right before it goes to print.' },
  { id: 'money', tier: 'ai', label: 'Money and investment', blurb: 'Financial models, investment costs and benchmarks, so a number can be defended.' },
  { id: 'delivery', tier: 'ai', label: 'Monitoring and planning', blurb: 'Watching a portfolio and turning a brief into a plan.' },
  { id: 'research', tier: 'ai', label: 'Research, strategy and documents', blurb: 'Strategy, proposals and document answers, minus the weeks.' },
  { id: 'land', tier: 'ai', label: 'Land and property', blurb: 'Records that rarely agree, laid side by side for one family.' },
  { id: 'sport', tier: 'fun', label: 'Sport and play', blurb: 'Cricket, scored on skill alone.' },
  { id: 'family', tier: 'fun', label: 'Family and health', blurb: 'Looking after the people at home, and helping them say what they mean.' },
  { id: 'self', tier: 'fun', label: 'Personal productivity', blurb: 'Tasks, habits and focus, with the score kept.' },
];

/** Nerd: the type of AI technology a build mostly uses, across every tier. */
export const nerdBuckets: Bucket[] = [
  { id: 'llm-agents', label: 'LLM agents and orchestration', blurb: 'Planner, specialist and reviewer agents that read, research and draft, with code doing the arithmetic.' },
  { id: 'rag', label: 'Retrieval and cited evidence', blurb: 'Retrieval-augmented generation over documents and records, every answer tied to its source page.' },
  { id: 'probabilistic', label: 'Simulation and probabilistic forecasting', blurb: 'Monte Carlo, reference-class forecasting and statistical benchmarks that put ranges on a number.' },
  { id: 'generative', label: 'Optimization and generative design', blurb: 'Constraint solvers and generators that enumerate schedules, layouts and 3D models and pick on evidence.' },
  { id: 'vision', label: 'Computer vision and document AI', blurb: 'Reading images, scans and site imagery: OCR, extraction and recognising what was built.' },
  { id: 'deterministic', label: 'Deterministic engines and traceable maths', blurb: 'Rule-based engines where every number shows its formula and inputs, no model in the loop.' },
];

/** Tier and bucket ids per room, keyed by portfolio slug. */
export const roomBuckets: Record<string, { tier: BuildTier; calm: string; nerd: string }> = {
  // platform builds
  'opportunity-map': { tier: 'platform', calm: 'p-find', nerd: 'llm-agents' },
  'generative-concepts': { tier: 'platform', calm: 'p-find', nerd: 'generative' },
  costline: { tier: 'platform', calm: 'p-find', nerd: 'deterministic' },
  'generative-scheduler': { tier: 'platform', calm: 'p-plan', nerd: 'generative' },
  'digital-twin': { tier: 'platform', calm: 'p-plan', nerd: 'generative' },
  't-minus': { tier: 'platform', calm: 'p-plan', nerd: 'generative' },
  'risk-analysis': { tier: 'platform', calm: 'p-test', nerd: 'probabilistic' },
  precedent: { tier: 'platform', calm: 'p-test', nerd: 'rag' },
  'outturn-forecast': { tier: 'platform', calm: 'p-test', nerd: 'probabilistic' },
  forensic: { tier: 'platform', calm: 'p-test', nerd: 'probabilistic' },
  hindsight: { tier: 'platform', calm: 'p-test', nerd: 'rag' },
  pit: { tier: 'platform', calm: 'p-test', nerd: 'rag' },
  cockpit: { tier: 'platform', calm: 'p-deliver', nerd: 'vision' },
  pulse: { tier: 'platform', calm: 'p-deliver', nerd: 'llm-agents' },
  cartograph: { tier: 'platform', calm: 'p-deliver', nerd: 'llm-agents' },
  // Applied builds
  abacus: { tier: 'ai', calm: 'money', nerd: 'llm-agents' },
  groundwork: { tier: 'ai', calm: 'money', nerd: 'llm-agents' },
  yardstick: { tier: 'ai', calm: 'money', nerd: 'probabilistic' },
  watchtower: { tier: 'ai', calm: 'delivery', nerd: 'llm-agents' },
  blueprint: { tier: 'ai', calm: 'delivery', nerd: 'llm-agents' },
  needle: { tier: 'ai', calm: 'research', nerd: 'rag' },
  'first-draft': { tier: 'ai', calm: 'research', nerd: 'llm-agents' },
  'haus-nous': { tier: 'ai', calm: 'research', nerd: 'llm-agents' },
  'bhoomi-setu': { tier: 'ai', calm: 'land', nerd: 'vision' },
  'hyper-personalized-learning': { tier: 'ai', calm: 'research', nerd: 'llm-agents' },
  'portfolio-dashboard': { tier: 'platform', calm: 'p-deliver', nerd: 'deterministic' },
  'approval-workflow-agents': { tier: 'platform', calm: 'p-deliver', nerd: 'llm-agents' },
  'readiness-checker': { tier: 'platform', calm: 'p-test', nerd: 'rag' },
  'career-os': { tier: 'ai', calm: 'research', nerd: 'llm-agents' },
  'software-factory': { tier: 'ai', calm: 'make', nerd: 'llm-agents' },
  'forward-deployed': { tier: 'ai', calm: 'make', nerd: 'rag' },
  'packaging-compliance': { tier: 'ai', calm: 'retail', nerd: 'deterministic' },
  'learning-toolkit': { tier: 'ai', calm: 'learn', nerd: 'llm-agents' },
  // fun builds
  hitman: { tier: 'fun', calm: 'sport', nerd: 'probabilistic' },
  'bolo-english': { tier: 'fun', calm: 'family', nerd: 'deterministic' },
  maate: { tier: 'fun', calm: 'family', nerd: 'vision' },
  'momentum-os': { tier: 'fun', calm: 'self', nerd: 'deterministic' },
};
