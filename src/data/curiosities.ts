export interface Curiosity {
  id: string;
  title: string;
  role: string;
  year: string;
  status: 'ACTIVE' | 'ONGOING';
  calm: string;
  nerd: string;
  tags: string[];
  /** One line that holds the idea, lifted from the text below. */
  thesis: string;
  /** Builds that came out of it (project slugs). */
  builds: string[];
  /** Research thread id this curiosity feeds, if any. */
  thread?: string;
  /** Visual motif for the plate. */
  plate: 'plant' | 'layers' | 'radar' | 'branches' | 'pitch' | 'die';
}

export const curiosities: Curiosity[] = [
  {
    id: 'agentic-ai-industries',
    title: 'Agentic AI in Large, Capital Heavy Industries',
    role: 'BUILDER + PRACTITIONER + RESEARCHER',
    year: '2025',
    status: 'ACTIVE',
    calm: `The thing that gets me about large, capital heavy industries (energy, infrastructure, mining) is that the analytical work is enormous and most of it is still done by hand. Spreadsheets that should not exist. Documents that cannot be searched. Financial models rebuilt from scratch every engagement.

I have been building AI systems to fix this. Not as a research exercise, but as working tools. A multi-agent financial modeling engine. A RAG system for contracts and regulatory libraries. A workplan generator that automates schedule logic. A scheduling platform. An allocation trigger system that surfaces where money should move before anyone thinks to ask.

Two threads run through it.

The first is the portfolio. Nobody has a real-time picture of their whole project portfolio: the data exists (budgets, schedules, milestones, risk registers) but it sits in different systems, formats and teams. A tracker that watches it continuously finds where projects are slipping and where overruns are forming, and flags where money should move before the quarterly review would.

The second is what happens before the tender. Big capital projects are visible years before anyone issues one: a utility asks for capacity, a developer joins a grid queue, a company files a new estimate. The same public record shows which projects are in trouble, and why. I am rebuilding the Opportunity Finder as one engine that reads that record, tests whether forming projects can be built by their date, turns trouble on live projects into lessons with receipts, and ranks the decisions each lesson should change. The research behind it is in a flip-through notebook, with every source captured and graded.

Each one started as a frustration. None of them started as a product idea.`,
    nerd: `Multi-agent systems applied to the analytical bottlenecks in energy, infrastructure, and mining. The stack: Python, LangChain, Streamlit on the agent side. FastAPI and React where real-time interaction matters.

Current production tools: a financial modeling engine (parallel agent comparison across scenarios), a RAG pipeline with semantic chunking and hybrid retrieval for contracts and regs, a multi-objective schedule optimizer (genetic algorithm plus Monte Carlo on task durations), and a continuous portfolio monitoring system with drift detection and reallocation triggers.

Portfolio thread: a continuous monitoring layer ingests budget vs. actuals, milestone rates, schedule variance and external signals, runs drift detection against the original investment thesis, and evaluates composable trigger conditions ("if project X is >15% over budget AND milestone completion is <60% at midpoint, flag for review"). Flagged reallocations are ranked by strategic fit, expected return and execution readiness.

Before-the-tender thread: one intake, three outputs, one project record. Signals from grid queues, plant trackers, filings and audits are stored raw and versioned, resolved to projects with Fellegi-Sunter matching plus model adjudication for the uncertain band, and turned into typed events with verbatim evidence. Deliverability is the latest-arriving constraint (step-up transformers, breakers, turbines, interconnection, labour) at P80. Lessons carry a driver taxonomy, a gate and an artefact to change. Models classify and extract; code computes every number.

Each one started as a frustration. None of them started as a product idea.`,
    tags: ['AI', 'agentic', 'RAG', 'python', 'energy', 'infrastructure', 'portfolio', 'monitoring', 'capital projects', 'opportunity intelligence', 'entity resolution', 'reference class forecasting', 'research notebook'],
    thesis: 'The analytical work is enormous and most of it is still done by hand.',
    builds: ['opportunity-map', 'generative-concepts', 'costline', 'generative-scheduler', 'risk-analysis', 'precedent', 'outturn-forecast', 'forensic', 'hindsight', 'cockpit', 'digital-twin', 'abacus', 'needle', 'blueprint', 'watchtower'],
    thread: 'multi-agent-finance',
    plate: 'plant',
  },
  {
    id: 'ai-strategy-platform',
    title: 'AI-First Strategy Consulting Platform',
    role: 'BUILDER',
    year: '2024',
    status: 'ACTIVE',
    calm: `I have been thinking for a while about what consulting looks like when the analytical parts are automated. Not the judgment. The grunt work. The research. The framework selection. The first draft of the financial model.

I built a platform that tries to answer that question seriously. It has a natural language console where you describe a business problem and get structured guidance. It has a marketplace of purpose-built AI tools (twelve and growing) spanning strategy, operations, finance, research, and innovation. It has a library of proven consulting frameworks enhanced with AI analysis.

It is not a chatbot bolted onto a database. That distinction matters.`,
    nerd: `Three-layer architecture in TypeScript and Next.js with Tailwind CSS.

Layer 1: natural language console that classifies problem types, suggests frameworks, and routes to the right tool. Layer 2: marketplace of 12+ purpose-built AI workflows across strategy, operations, finance, research, and innovation, each with structured inputs and multi-step reasoning. Layer 3: framework library (BCG Matrix, McKinsey 7S, Blue Ocean, etc.) enhanced with AI so you apply them to your context, not just read about them.

It is not a chatbot bolted onto a database. That distinction matters.`,
    tags: ['AI', 'strategy', 'consulting', 'TypeScript', 'NextJS', 'agents'],
    thesis: 'What does consulting look like when the analytical parts are automated?',
    builds: ['haus-nous'],
    plate: 'layers',
  },
  {
    id: 'career-os',
    title: 'Experience Should Not Be Measured in Years',
    role: 'BUILDER',
    year: '2025',
    status: 'ACTIVE',
    calm: `We measure careers in years, which is a strange unit when you think about it. Years measure how long you showed up, not how much you actually worked out. Two people can both have "five years of experience" and have learned wildly different amounts. The real unit is volume: how many real problems you have actually pushed through.

So I am building a career operating system. You tell it the roles and skills you are aiming for, and it drops you into simulated, real world style scenarios where you make decisions, see what happens, and learn from the result. The goal is to compress years of just showing up into a much shorter stretch of actually doing.`,
    nerd: `A simulation engine on top of a personalized skill graph. You define target roles and skills; it decomposes them into competencies, generates scenario-based decision tasks, and runs an iterative feedback loop that scores your choices and adapts the next scenario. Gamified progression, and a digital avatar of your own profile so the path stays personal to you rather than generic.`,
    tags: ['AI', 'simulation', 'careers', 'personalization'],
    thesis: 'Years measure how long you showed up, not how much you actually worked out.',
    builds: ['career-os'],
    thread: 'career-simulation',
    plate: 'branches',
  },
  {
    id: 'ai-sports',
    title: 'AI That Actually Understands Sport',
    role: 'BUILDER',
    year: '2025',
    status: 'ACTIVE',
    calm: `I watch a lot of sport, and every match is a chain of decisions: the bowling change, the pit stop, the serve on break point. Fans argue about them all day, but nobody grades those calls fairly. So I am building Prediction Scorer, a free decision game: make the call at the moment that matters, lock it, and see how good your read really was, before and after the result. The research behind it is in a flip-through notebook, with every source captured and rated.`,
    nerd: `Facts first, models second, language last. Ball-by-ball and event data with receipts; exact chase win probability with isotonic and walk-forward recalibration; leverage to decide when a call opens; read points and Brier scores to grade it; and a language model that may only phrase verified facts. Five sports: cricket, football, F1, tennis and basketball.`,
    tags: ['AI', 'sports', 'decision quality', 'calibration', 'LLMs', 'research notebook'],
    thesis: 'Grade the decision, not the result.',
    builds: ['hitman'],
    plate: 'pitch',
  },
  {
    id: 'hyper-personal-compute',
    title: 'Hyper-Personalized Compute and Digital Ecosystems',
    role: 'THINKING ABOUT',
    year: '2026',
    status: 'ONGOING',
    calm: `Most of what we work with is built for an average person who does not exist. The laptop, the apps on it, the chip inside it and the cloud behind it are all sized for everyone, so they fit no one in particular.

The idea I keep coming back to is a digital ecosystem built around one person: products, applications, processors and computing power tailored to the person who is actually doing the work, and to the way they work.`,
    nerd: `Inverting the default: instead of one general stack per market, a stack per person. Products, applications, processors and compute, each tailored to the individual doing the work.

Open questions: which layer should personalize first, the application, the model, or the silicon; and what it takes for the whole ecosystem to adapt to one person rather than one person adapting to it.`,
    tags: ['compute', 'personalization', 'hardware', 'ecosystems'],
    thesis: 'Most of what we work with is built for an average person who does not exist.',
    builds: [],
    plate: 'die',
  },
];
