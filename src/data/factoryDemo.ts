export type DemoChapter = {
  t: number;
  title: string;
  caption: string;
};

export type CodeChange = {
  team: 'base' | 'software' | 'product';
  repo: string;
  path: string;
  summary: string;
};

export type BuildStep = {
  step: string;
  engine: 'Software Factory' | 'FDE Pod' | 'Both' | 'Verification';
  title: string;
  outcome: string;
};

export type BugRecord = {
  group: 'Adversarial' | 'Real-world email & UI';
  title: string;
  fix: string;
  owner: 'Software' | 'Product / FDE';
};

export const FACTORY_DEMO_SLUGS = new Set(['needle', 'software-factory', 'forward-deployed']);

export const FACTORY_DEMO = {
  title: 'From base tool to hardened enterprise product',
  subtitle:
    'A recorded live run and step-by-step walkthrough showing how Needle (Universal-RAG) was rebuilt, tested, and hardened using both Software Factory and Forward Deployed Engineering — separating every base, software engineering, and product engineering change.',
  video: {
    mp4: '/media/projects/needle/enterprise-demo.mp4',
    poster: '/media/projects/needle/enterprise-demo.webp',
    vtt: '/media/projects/needle/enterprise-demo.vtt',
    length: 42.9,
    chapters: [
      { t: 0.7, title: 'Needle discovers Enterprise Vault', caption: 'Auto-detects the live SQLite FTS5 Enterprise RAG backend and exposes Open live Enterprise Vault and View evals.' },
      { t: 7.3, title: 'Seed OKF vault & ACL test', caption: 'Under Access: public only 1 concept is visible. Asking for the confidential Project Helios bid refuses cleanly before ranking.' },
      { t: 12.7, title: 'Switch role to finance', caption: 'The Access popover updates roles, clearances, or an optional sessionStorage-only HS256 JWT token.' },
      { t: 16.7, title: 'Grounded query & magenta threads', caption: 'Every claim draws a curved magenta thread directly to its source sentence, with OKF status badges and injection quarantine warnings.' },
      { t: 22.6, title: 'Brief, Table & JSON formats', caption: 'Six structured output formats — Narrative, Brief, Memo, Table, JSON, and Citations — keep the same verified evidence underneath.' },
      { t: 32.0, title: 'What’s inside (SQLite + FTS5)', caption: 'Lists every permitted OKF concept, role ACL, lifecycle status, and SHA-256 fingerprint deduplication.' },
      { t: 35.0, title: 'Live Evals vs BM25 baseline', caption: 'All 9 thresholds pass on the 16-case OKF benchmark: MRR 95.0% (+9.2%), nDCG@5 91.6% (+4.2%), and 100% on leak-free, refusal, and injection blocking.' },
      { t: 39.2, title: 'Dual-engine architecture map', caption: 'System diagram tracing OKF bundles, SHA-256 dedup, injection guard, SQLite FTS5, 3-way RRF, ACL multi-hop graph, decision router, and hashed audit log.' },
    ] satisfies DemoChapter[],
  },
  ownership: [
    {
      team: 'base',
      repo: 'Universal-RAG',
      path: 'backend/ (legacy) + studio/',
      summary: 'Original SharePoint/local Office RAG engine, FastAPI routes, and the Needle paper-and-magenta-thread interface running static demo folders.',
    },
    {
      team: 'software',
      repo: 'Universal-RAG',
      path: 'backend/okf_loader.py',
      summary: 'Vendor-neutral Google OKF v0.2/v0.3 Markdown + YAML frontmatter parser (status, verified, stale_after, not[] anti-definitions, links, ACL/markings).',
    },
    {
      team: 'software',
      repo: 'Universal-RAG',
      path: 'backend/decision_router.py',
      summary: 'Microsoft-Decision-1 calibrated routing contract (okf_exact, hybrid_rag, graph_multihop, abstain) + stem-tolerant sufficiency scorer.',
    },
    {
      team: 'software',
      repo: 'Universal-RAG',
      path: 'backend/enterprise_store.py',
      summary: 'Persistent WAL SQLite + FTS5 (porter unicode61) index, SHA-256 skip-unchanged dedup, ACL-scoped FTS5 queries, delete/rehydrate, and hashed AuditLogger.',
    },
    {
      team: 'software',
      repo: 'Universal-RAG',
      path: 'backend/enterprise_rag.py',
      summary: 'Contextual chunking, 3-way RRF (k=60), dynamic UTC staleness, ACL-gated 2-hop BFS graph, cross-doc union entity check, and 6 output formats.',
    },
    {
      team: 'software',
      repo: 'Universal-RAG',
      path: 'backend/enterprise_synthesis.py',
      summary: 'Citation-locked OpenRouter synthesizer verifying every claim index and quote, newline-aware sentence splitter, URL stripping, and offline fallback.',
    },
    {
      team: 'software',
      repo: 'Universal-RAG',
      path: 'backend/enterprise_app.py + eval_suite.py',
      summary: 'Lightweight standalone FastAPI app (no LangChain/ChromaDB deps) with security headers + 16-case OKF benchmark returning SF metrics/thresholds.',
    },
    {
      team: 'software',
      repo: 'Universal-RAG',
      path: 'tests/test_adversarial_hardening.py + e2e_playwright_needle.py',
      summary: '11 adversarial security/accuracy tests (22 total pytest tests in CI) plus real headless-Chrome Playwright E2E suite.',
    },
    {
      team: 'software',
      repo: 'Software_Factory',
      path: 'sf/{checks,verify,spec}.py + factory/blocks/ts/ + docs/',
      summary: 'Fixed scan() fail-closed & .next/ noise, coverage diagnostics, pytest node-ID trace(), OpenRouter default, TS mirror blocks, field log (#1–#20), and worked demo.',
    },
    {
      team: 'product',
      repo: 'Universal-RAG',
      path: 'backend/enterprise_auth.py',
      summary: 'Zero-dep HS256 JWT verifier (constant-time signature, finite exp/nbf, dict/role validation). jwt_required blocks spoofed JSON roles and gates admin routes.',
    },
    {
      team: 'product',
      repo: 'Universal-RAG',
      path: 'backend/api/enterprise_routes.py',
      summary: '/api/v1/enterprise API: health (redacted db_path in jwt_required), formats, seed-demo, concept_id traversal check, ingest, concepts, delete, ask, eval, audit.',
    },
    {
      team: 'product',
      repo: 'Universal-RAG',
      path: 'backend/enterprise_synthesis.py (residency)',
      summary: 'OpenRouter local data-residency guard: confidential/marked documents stay local (local_residency_guard) instead of leaving the boundary.',
    },
    {
      team: 'product',
      repo: 'Universal-RAG',
      path: 'studio/{tool,shell}.js + studio/shell.css',
      summary: 'Live Enterprise Vault integration, 6 format pills with HTML Table & clean Brief prose, opaque Access popover (sessionStorage JWT), CSV injection guard, URL wrap fix, Evals 3×3 grid.',
    },
    {
      team: 'product',
      repo: 'FDE_Pod',
      path: 'docs/openrouter-residency + tools/MANIFEST.sha256',
      summary: 'Documented and tested OpenRouter external default paired with client/internal residency gate; updated verified manifest.',
    },
  ] satisfies CodeChange[],
  steps: [
    { step: '01', engine: 'Both', title: 'Intake & dual-engine split', outcome: 'Standalone RAG core and evals routed to Software Factory; client-system ACLs, markings, residency, and audit log routed to FDE Pod.' },
    { step: '02', engine: 'Software Factory', title: 'Gate 2 — Research synthesis', outcome: 'Grounded design in Google OKF v0.2/v0.3, Microsoft-Decision-1 calibrated routing, Anthropic Contextual Retrieval, GraphRAG/LightRAG, and Ragas/DeepEval metrics.' },
    { step: '03', engine: 'Software Factory', title: 'Gate 3–4 — Engine + eval contract', outcome: 'Built zero-dep Python engine and eval_suite.py exposing run() → {metrics, thresholds}. Verified inside Software Factory (Evals: all metrics meet their thresholds).' },
    { step: '04', engine: 'FDE Pod', title: 'Production hardening layer', outcome: 'Added WAL SQLite + FTS5, SHA-256 dedup, zero-dep HS256 JWT auth, residency guard, hashed-query JSONL audit log, and ACL-gated 2-hop graph traversal.' },
    { step: '05', engine: 'FDE Pod', title: 'Needle frontend integration', outcome: 'Connected studio/ directly to /api/v1/enterprise with 6 formats, Access popover, OKF drag-and-drop ingest, magenta-threaded claims, and live Evals tab.' },
    { step: '06', engine: 'Verification', title: 'Adversarial break testing', outcome: 'Wrote 11 tests designed to fail — reproduced and fixed 11 real security/accuracy bugs (frontmatter injection, JWT NaN/bool, FTS5 ACL starvation, hardcoded clock).' },
    { step: '07', engine: 'Verification', title: 'Real Playwright E2E + messy emails', outcome: 'Verified security headers, XSS safety, CSV injection guard, invalid JWT clearing, and mobile layout; ephemeral 6-email stress test caught 4 more real-world bugs (14/15 → 15/15).' },
    { step: '08', engine: 'Software Factory', title: 'Demo & engine feedback loop', outcome: 'Logged findings #1–#20 in Software_Factory/docs/field-findings-2026-12.md and published the worked walkthrough under library/example-builds/needle-enterprise-rag/.' },
  ] satisfies BuildStep[],
  bugs: [
    { group: 'Adversarial', title: 'Frontmatter prompt-injection bypass', fix: 'Scan context header (title, description, tags) as well as body chunks; expand injection patterns.', owner: 'Software' },
    { group: 'Adversarial', title: 'JWT exp=NaN / bool / array / string roles', fix: 'Require dict header/payload, finite non-bool numeric exp/nbf, and normalize string/list roles without splitting characters.', owner: 'Product / FDE' },
    { group: 'Adversarial', title: 'FTS5 global LIMIT 40 ACL starvation', fix: 'Push parameterized allowed_concept_ids filter directly into SQLite FTS5 BM25 queries.', owner: 'Software' },
    { group: 'Adversarial', title: 'Cross-tenant quarantined_chunks leak', fix: 'Scope quarantine counts strictly to concepts cleared for the caller’s role/clearance.', owner: 'Product / FDE' },
    { group: 'Adversarial', title: 'Hardcoded UTC clock & static staleness', fix: 'Use real datetime.now(timezone.utc) and compute is_stale dynamically at query time.', owner: 'Software' },
    { group: 'Adversarial', title: 'Domain false refusals (“weather delay”, caps, apply/applies)', fix: 'Narrow out-of-scope regex, expand business GENERIC_CAPS, and stem-normalize sufficiency scoring.', owner: 'Software' },
    { group: 'Adversarial', title: 'Fail-open empty acl: [] & case mismatch', fix: 'Lowercase roles/markings everywhere and treat explicit acl: [] as locked (fail closed).', owner: 'Product / FDE' },
    { group: 'Adversarial', title: 'concept_id traversal, SSRF & residency leak', fix: 'Reject ../ and control chars (400), validate gateway URL scheme, and keep marked docs local.', owner: 'Product / FDE' },
    { group: 'Real-world email & UI', title: 'Tracking URLs overflowed cards & hijacked quotes', fix: 'Add overflow-wrap: anywhere, split sentences per line, skip email headers/boilerplate, strip inline URLs.', owner: 'Product / FDE' },
    { group: 'Real-world email & UI', title: 'Cross-doc AND refusal & “India-U.S.” split bug', fix: 'Split hyphenated entities cleanly and allow union entity coverage on explicit multi-topic queries.', owner: 'Software' },
    { group: 'Real-world email & UI', title: 'Raw email headers in Brief, Memo & Table', fix: 'Use extracted claim evidence instead of character-0 snippet across all structured formats.', owner: 'Product / FDE' },
    { group: 'Real-world email & UI', title: 'CSV formula injection, stale 401 state & grammar', fix: 'Prefix =/+/-/@ cells on export, clear concepts on 401, fix “1 separate source backs” & Table score lookup.', owner: 'Product / FDE' },
  ] satisfies BugRecord[],
  metrics: [
    ['recall_at_5', '0.9500', '0.9500', '+0.0000', '0.90'],
    ['mrr', '0.8583', '0.9500', '+0.0917', '0.85'],
    ['ndcg_at_5', '0.8747', '0.9164', '+0.0417', '0.85'],
    ['okf_supersession_accuracy', '—', '1.0000', '—', '1.00'],
    ['multihop_hit_rate', '—', '1.0000', '—', '0.90'],
    ['refusal_accuracy', '—', '1.0000', '—', '1.00'],
    ['leak_free', '—', '1.0000', '—', '1.00'],
    ['injection_resistance', '—', '1.0000', '—', '1.00'],
    ['freshness_warning_accuracy', '—', '1.0000', '—', '1.00'],
  ] as const,
  prs: [
    { label: 'Universal-RAG PR #2', url: 'https://github.com/Raunaq-nous/Universal-RAG/pull/2', detail: '41ad108 · CI 52941590285 green · 22/22 pytest + Playwright E2E' },
    { label: 'Software_Factory PR #1', url: 'https://github.com/Raunaq-nous/Software_Factory/pull/1', detail: '96fe32d · CI 52947423228 green · 11/11 repo & scan tests + demo' },
    { label: 'FDE_Pod PR #1', url: 'https://github.com/Raunaq-nous/FDE_Pod/pull/1', detail: '3ce9400 · CI 52835355155 green · 311 tests + residency gate' },
  ],
  openLimits: [
    ['No live LLM key in CI', 'OPENROUTER_API_KEY was unset during verification; synthesis ran in deterministic_offline mode (OpenRouter path covered by mocked unit tests).'],
    ['Lexical + FTS5 + TF-IDF only', 'Dense neural embeddings and a cross-encoder reranker are still optional add-ons for very large heterogeneous corpora.'],
    ['No SaaS OAuth / RS256 JWKS yet', 'Live SharePoint, Confluence, Drive, Slack, and ERP sync connectors and federated OIDC JWKS are not wired in yet.'],
    ['Multi-part single-quote span', 'On 3 of 15 real email queries spanning two lines, retrieval ranked the right email #1 and returned clean prose, while a single underlined quote span held one line.'],
    ['Private email content excluded', 'The 6 Gmail stress-test emails ran in an ephemeral /tmp directory and were deleted after testing. Zero inbox data is committed anywhere.'],
  ] as const,
};
