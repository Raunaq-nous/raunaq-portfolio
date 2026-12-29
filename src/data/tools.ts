// How each build is introduced on the site: one plain line, and the order it is listed in.
export const groups = [
  { id: 'capital-projects', label: 'Capital projects', title: 'Capital projects', blurb: 'Eighteen connected tools, from the first signal to the running plant.', slugs: ['opportunity-map', 'generative-concepts', 'costline', 'digital-twin', 'generative-scheduler', 't-minus', 'pit', 'risk-analysis', 'precedent', 'outturn-forecast', 'forensic', 'hindsight', 'readiness-checker', 'cartograph', 'pulse', 'cockpit', 'portfolio-dashboard', 'approval-workflow-agents'] },
  { id: 'work-and-documents', label: 'Work and documents', title: 'Work and documents', blurb: 'Stand-alone tools, each built because a problem at work needed one.', slugs: ['software-factory', 'forward-deployed', 'learning-toolkit', 'packaging-compliance', 'abacus', 'groundwork', 'yardstick', 'watchtower', 'blueprint', 'haus-nous', 'needle', 'first-draft', 'hyper-personalized-learning', 'career-os', 'bhoomi-setu'] },
  { id: 'everyday-life', label: 'Everyday life', title: 'Everyday life', blurb: 'Built for the joy of it: cricket, routines, family, and finding the words.', slugs: ['hitman', 'maate', 'bolo-english', 'momentum-os'] },
];
export const order = groups.flatMap((g) => g.slugs);
export const groupOf = (slug: string) => groups.find((g) => g.slugs.includes(slug))!;

export const toolLine: Record<string, string> = {
  'software-factory': 'Say what you need. It asks ten questions, builds the tool, and proves that it works.',
  'forward-deployed': 'Ties a company’s systems and files together, so people can ask, and act with a name on every step.',
  'learning-toolkit': 'A hard idea, explained through the world you already know, with a source for every claim.',
  'packaging-compliance': 'Takes a food pack from recipe to printer, and checks every word and number on the way.',
  'opportunity-map': 'Spots projects forming before they reach a tender, and tells you which can really be built on time.',
  'generative-concepts': 'Draws up and costs every concept a site could support, so the best one wins on evidence.',
  costline: 'Puts every cost of a project on one line you can trace back to its source.',
  'digital-twin': 'Reads a construction schedule and builds a 3D model you can play forward in time.',
  'generative-scheduler': 'Generates a project schedule and shows it in 3D.',
  't-minus': 'Plans a plant shutdown backwards from the day it stops.',
  pit: 'A library of large projects where every number shows its source.',
  'risk-analysis': 'Runs a project thousands of times and gives you the cost and date you can commit to.',
  precedent: 'Shows how similar projects really went, and where yours sits among them.',
  'outturn-forecast': 'Forecasts the final cost and date from how comparable projects ended.',
  forensic: 'Works out what went wrong on a project in trouble, what it is worth, and how to reset it.',
  hindsight: 'Turns finished projects into lessons, each one cited to the page.',
  'readiness-checker': 'Reads a pile of project documents and scores how ready the project is.',
  cartograph: 'Finds where AI would pay off in a business, and admits where it would not.',
  pulse: 'Gets every stakeholder on one readiness check while problems are still cheap.',
  cockpit: 'Every project on one screen, with drift flagged before the monthly report.',
  'portfolio-dashboard': 'Shows which projects are slipping, why, and who owns the fix.',
  'approval-workflow-agents': 'Agents prepare the paperwork. A named person decides at every gate.',
  abacus: 'Builds a full financial model from a company name.',
  groundwork: 'Prices a solar plant component by component.',
  yardstick: 'Compares a solar project with others like it and finds where the money leaks.',
  watchtower: 'Keeps an eye on a whole portfolio at once.',
  blueprint: 'Turns a one paragraph brief into a real plan.',
  'haus-nous': 'Describe a business problem, get the right tools and frameworks for it.',
  needle: 'Document intelligence for very tall stacks of paper.',
  'first-draft': 'Drafts a proposal from the client’s request and your past work.',
  'hyper-personalized-learning': 'A learning book written for one reader, from their own world.',
  'career-os': 'Your career operating system. Practise hard moments, learn what is missing, and see which job is next.',
  'bhoomi-setu': 'Old papers say one thing, the survey says another. It shows where they disagree.',
  hitman: 'Make the call at the moment that matters. You are graded on the decision, not the result.',
  'bolo-english': 'For people who think in Hindi and want to say it in English.',
  maate: 'Preventive health for the family.',
  'momentum-os': 'Tasks, habits and focus on an illustrated desk, supervised by a cat.',
};

export const statusLine: Record<string, string> = {
  LIVE: 'Working tool',
  BUILT: 'Built, with a version to try here',
  SPECIFIED: 'Designed in full, with a version to try here',
  MOCKUP: 'Working mockup',
};
