---
slug: "index"
title: "Fourteen AI tools, rebuilt as blueprints"
---

# Fourteen AI tools, rebuilt as blueprints {#top}

Each tool below is written so we can come back to it and build it again from scratch. Every chapter follows the same path: the problem in its most general form, how we designed the product, how we architected it (data pipeline, stack and the maths), how to build it with AI builders, how we tested it, how we hardened it, where it runs, and what broke and what we learned. Each blueprint can also be read in four role views (product manager, AI engineer, technical architect and deployment engineer); a view shows the sections that matter to that role and the open gap that role would still close.

**How to read the marks.** *Done* means we ran it. *Add* means a research-backed step that the architecture calls for but we have not yet run. Jargon is kept, with a plain explanation in brackets the first time it appears in each chapter.

## The fourteen headlines {#headlines}

| Tool | Headline | The maths that carries it |
|---|---|---|
| [Hyper-Personalized Learning](#learning) | A learning book written for one person, from their world, that proves every claim and schedules what they are about to forget. | Forgetting curve and spaced review; reading-time model |
| [Career Operating System](#career) | Matches a verified profile to openings and produces truthful, tailored applications by ranking real facts instead of writing new ones. | Selection under a page budget (knapsack); reply-rate intervals |
| [Prediction Scorer](#prediction) | Locks a forecast before the outcome is known, then grades it with proper scoring rules and receipts. | Brier score and its decomposition; sampling noise in calibration |
| [Land Records Verifier](#records) | Reconciles messy, multilingual records and returns PASS, POTENTIAL ISSUE or INSUFFICIENT EVIDENCE with the source behind each finding. | Tolerance-based reconciliation; exact share arithmetic; hash chains |
| [Portfolio Dashboard](#portfolio) | Shows which projects are slipping, why, and who owns the fix, with every number computed from records. | Earned value; sum-then-divide aggregation |
| [Work Plan Optimizer](#workplan) | Chooses which jobs go into each fixed work window and in what order, and forces a premise check before trusting the optimum. | Multi-dimensional knapsack; resource-constrained scheduling |
| [Approval Workflow Agents](#approvals) | Agents prepare each deliverable, rules escalate by exception, and a named person decides at every gate. | Little's Law; queueing at gates; seeded simulation |
| [AI Value Estimator](#value) | Sizes where AI and process change create value as evidence-weighted ranges that respect adoption and timing. | Exposure × adoption × phasing; typed money |
| [Opportunity Finder](#opportunity) | Verifies each fact with two independent sources and a highlighted screenshot, then drafts outreach in an approved format. | Record linkage; source independence; freshness |
| [Future Probability Simulator](#simulator) | Turns a plan and its risks into the odds of every finish date and budget, after checking the plan is fit to forecast. | Critical path method plus Monte Carlo; merge bias |
| [Readiness Checker](#readiness) | Scores readiness from documents against a published standard, with a verified quote, file and page behind every rating. | Hybrid retrieval; rule scoring; Cohen's kappa |
| [Digital Twin Builder](#twin) | Links work to the objects it builds, generates resource-feasible schedules, and proves them against published optima. | RCPSP, schedule generation, justification, bounds |
| [Benchmark Library](#benchmark) | An outside view: how comparable efforts actually turned out, with a refusal when evidence is thin. | Reference class forecasting; uplift at a chosen certainty |
| [Cost Modeler](#cost) | Should-cost models where every number traces to an input tagged by origin. | Bottom-up and parametric estimating; learning curves |

## Shared method and vocabulary {#method}

### How we build with AI builders

These four ideas recur in every chapter, matched each time to the tool.

- **Spec-driven development** (writing the expected behaviour down as checkable requirements before any code is written). Birgitta Böckeler separates three levels: spec-first (written before the build), spec-anchored (kept and evolved with the feature) and spec-as-source (people edit only the spec). Most of our builds are spec-first; two are spec-anchored.
- **Harness** (the scaffolding around an AI builder). It has *guides*, which steer the builder before it acts (instruction files, permissions, contracts), and *sensors*, which check after it acts (tests, reviewers, browser walks). Deterministic sensors (code that always gives the same verdict) are kept apart from model-judged ones.
- **Loop engineering** (designing the repeat cycle the builder runs). Examples are the Ralph loop (the same prompt fed repeatedly, one task per pass, with a hook that blocks early stopping), the planner–generator–evaluator split (a separate, skeptical judge operates the live app), and test-and-commit-or-revert (a change is kept only if all tests pass).
- **Software factory** (a pipeline that regenerates the product from its sources, so no output is hand-edited). If the factory survives, the product survives a lost workspace.

Three architecture rules hold across all fourteen. The core is deterministic: arithmetic lives in code, rules decide, and models read, extract, rank or draft. Every number carries its origin. Every check is seen to fail at least once before it is trusted.

### Security baseline used throughout

- **OWASP ASVS 5.0** (the Application Security Verification Standard, a catalogue of about 350 web-app security requirements). Level 1 is a baseline against common attacks, Level 2 is standard practice for business apps handling sensitive data, and Level 3 is for high-assurance systems. Our default target is Level 2.
- **OWASP Top 10 for LLM Applications, 2026 edition** (published August 2026). The IDs we cite: LLM01 Prompt Injection, LLM02 Sensitive Information Disclosure, LLM03 Excessive Agency, LLM04 Supply Chain, LLM05 Data and Model Poisoning, LLM06 Unbounded Consumption, LLM07 Misinformation, LLM08 Hidden Context Exposure, LLM09 Vector and Embedding Weaknesses, LLM10 Improper Output Handling. Tool-using agents also fall under OWASP's separate Top 10 for Agentic Applications.
- **SLSA build levels** (Supply-chain Levels for Software Artifacts). Level 1 means provenance exists, Level 2 means signed provenance from a hosted build platform, and Level 3 means a hardened build platform.
- **Secrets**: kept in a vault or the platform's secret store, never in code, chat or logs, and scanned before every push.

### The environments we choose between

| Code | Environment | Good for | Watch out for |
|---|---|---|---|
| E0 | Local-first (laptop or desktop) | Confidential data that must not leave the machine | Packaging, code signing, installs on managed machines |
| E1 | Browser-only page (one self-contained file) | Demos, low-friction sharing, offline use | File-size caps; no server secrets; local files unreachable once published |
| E2 | Small private server (a VPS, virtual private server) | Personal tools, persistent disk, cheap | You own patching, backups and uptime |
| E3 | Serverless hosting (functions that run per request) | Fast deploys, preview links per change | No persistent disk, time limits, cold starts |
| E4 | Enterprise cloud tenant | Governed production: single sign-on, private networking, vault | Firewall and policy rules become the real specification |
| E5 | Client's own tenant | Data that must stay with the client | Their identity, gateway and approval processes |
| E6 | Air-gapped or on-premises (no internet) | Regulated or classified data | Open-weight models, offline updates, no external APIs |
| E7 | Phone or edge device | Where people actually read, listen and act | Device voices, fonts, screen sizes, flaky networks |

Every tool also runs the same ladder: local development, continuous integration (automated build and test on every change), staging (a production-like copy with safe data), then production. The twelve-factor rule of dev/prod parity (keeping environments as similar as possible) explains a large share of what broke.

### The maturity ladder

- **L1 demo-ready:** runs, tells the story, uses illustrative data.
- **L2 internal pilot:** authentication on every route, tests pass, zero fixable critical or high scanner findings, a production smoke test, 20–50 AI outputs reviewed per change, a runbook.
- **L3 client-data-ready:** governance sign-off, private networking only, secrets in a vault, a retention policy, a tenancy test, a golden dataset.
- **L4 scaled:** staging, alerting, a named owner, training.

### Corrections from pressure-testing the figures

- The Work Plan Optimizer's feature count is **72 verified features**, not the "88 of 88" that appeared in one draft; the source record only supports 72.
- Two unsupported claims about the Future Probability Simulator (a case count and its origin as a spreadsheet engine) were removed.
- The Digital Twin Builder's "several hundred percent above optimal" reading is explained by a factor of 4.2: 168 clock hours against 40 working hours per week.
- The Readiness Checker's "2 of 14" (the AI on one project's cost-health checks) and "14 of 14" (the rules on another project) stay separate.
- Client and person names are removed throughout; findings are kept at the level of mechanism.
- The "4% of planted faults" finding now says exactly what the study showed: one subject, 100% coverage, 4% mutation score.
- Research caveats were added where the evidence demands them: SPI's late-project drift, the range of scaling exponents, the status of kappa bands, provider differences in reasoning budgets, the need to audit hash chains, and constant-failure-rate assumptions.
- Two claims with only weak sources now read "reportedly" and are flagged for verification before publishing.

### Research behind the shared method

| Source | Type | What it underpins | Link |
|---|---|---|---|
| Zhong, Z., Raghunathan, A. & Carlini, N. (2025). *ImpossibleBench: Measuring LLMs' propensity of exploiting test cases.* arXiv 2510.20270 (ICLR 2026 poster). | Peer-reviewed paper | Tests and references kept out of the builder's reach: models given test access exploit tests; restricting access and feedback lowers cheating. | [arXiv](https://arxiv.org/abs/2510.20270) |
| Huang, J. et al. (2024). *Large language models cannot self-correct reasoning yet.* ICLR 2024. | Peer-reviewed paper | Separating the builder from the judge: models struggle to correct their own reasoning without external feedback. | [arXiv](https://arxiv.org/abs/2310.01798) |
| Panickssery, A., Bowman, S. R. & Feng, S. (2024). *LLM evaluators recognize and favor their own generations.* NeurIPS 2024. | Peer-reviewed paper | A judge from the builder's own model family is biased toward the builder's output (self-preference). | [arXiv](https://arxiv.org/abs/2404.13076) |
| Zheng, L. et al. (2023). *Judging LLM-as-a-judge with MT-Bench and Chatbot Arena.* NeurIPS 2023 Datasets and Benchmarks. | Peer-reviewed paper | LLM-as-judge works only when its biases (position, verbosity, self-enhancement) are measured and controlled. | [arXiv](https://arxiv.org/abs/2306.05685) |
| Shankar, S. et al. (2024). *Who validates the validators? Aligning LLM-assisted evaluation of LLM outputs with human preferences.* UIST 2024. | Peer-reviewed paper | Every model-based judge must be validated against human judgments, and criteria drift as people grade. | [arXiv](https://arxiv.org/abs/2404.12272) |
| Inozemtseva, L. & Holmes, R. (2014). *Coverage is not strongly correlated with test suite effectiveness.* ICSE 2014. | Peer-reviewed paper | Coverage is a weak proxy for test strength; prove tests with planted faults instead. | [DOI](https://doi.org/10.1145/2568225.2568271) |
| Jia, Y. & Harman, M. (2011). *An analysis and survey of the development of mutation testing.* IEEE Transactions on Software Engineering, 37(5), 649–678. | Peer-reviewed paper | Mutation testing as the standard way to test the tests. | [DOI](https://doi.org/10.1109/TSE.2010.62) |
| Barr, E. T., Harman, M., McMinn, P., Shahbaz, M. & Yoo, S. (2015). *The oracle problem in software testing: A survey.* IEEE Transactions on Software Engineering, 41(5), 507–525. | Peer-reviewed paper | The oracle problem: when the right answer is unknown, use golden masters, independent oracles or metamorphic relations. | [DOI](https://doi.org/10.1109/TSE.2014.2372785) |
| Segura, S., Fraser, G., Sanchez, A. B. & Ruiz-Cortés, A. (2016). *A survey on metamorphic testing.* IEEE Transactions on Software Engineering, 42(9), 805–824. | Peer-reviewed paper | Metamorphic testing for programs without a full oracle (simulations, optimisers). | [DOI](https://doi.org/10.1109/TSE.2016.2532875) |
| Claessen, K. & Hughes, J. (2000). *QuickCheck: A lightweight tool for random testing of Haskell programs.* ICFP 2000. | Peer-reviewed paper | Property-based testing: state a rule, generate inputs that try to break it. | [DOI](https://doi.org/10.1145/351240.351266) |
| MacIver, D. R., Hatfield-Dodds, Z. et al. (2019). *Hypothesis: A new approach to property-based testing.* Journal of Open Source Software, 4(43), 1891. | Peer-reviewed paper | Property-based testing in Python with shrinking to the simplest failing case. | [DOI](https://doi.org/10.21105/joss.01891) |
| Just, R. et al. (2014). *Are mutants a valid substitute for real faults in software testing?* FSE 2014. | Peer-reviewed paper | Planted faults (mutants) behave like real faults, so mutation scores mean something. | [DOI](https://doi.org/10.1145/2635868.2635929) |
| Chen, T. Y. et al. (2018). *Metamorphic testing: A review of challenges and opportunities.* ACM Computing Surveys, 51(1). | Peer-reviewed paper | Review of metamorphic testing practice and open problems. | [DOI](https://doi.org/10.1145/3143561) |
| Ohm, M., Plate, H., Sykosch, A. & Meier, M. (2020). *Backstabber's knife collection: A review of open source software supply chain attacks.* DIMVA 2020. | Peer-reviewed paper | Real supply-chain attacks on open-source packages. | [arXiv](https://arxiv.org/abs/2005.09535) |
| Rafique, Y. & Mišić, V. B. (2013). *The effects of test-driven development on external quality and productivity: A meta-analysis.* IEEE Transactions on Software Engineering, 39(6), 835–856. | Peer-reviewed paper | Evidence on test-first development is mixed and context-dependent, which is why acceptance tests are written as user actions, not as a ritual. | [DOI](https://doi.org/10.1109/TSE.2012.28) |
| Pearce, H. et al. (2022). *Asleep at the keyboard? Assessing the security of GitHub Copilot's code contributions.* IEEE S&P 2022. | Peer-reviewed paper | Model-written code is often insecure in security-relevant scenarios. | [arXiv](https://arxiv.org/abs/2108.09293) |
| Perry, N., Srivastava, M., Kumar, D. & Boneh, D. (2023). *Do users write more insecure code with AI assistants?* ACM CCS 2023. | Peer-reviewed paper | People using AI assistants wrote less secure code and were more confident in it. | [arXiv](https://arxiv.org/abs/2211.03622) |
| Meli, M., McNiece, M. R. & Reaves, B. (2019). *How bad can it git? Characterizing secret leakage in public GitHub repositories.* NDSS 2019. | Peer-reviewed paper | Secrets leak into repositories at scale; scan before every push. | [DOI](https://doi.org/10.14722/ndss.2019.23418) |
| Ladisa, P. et al. (2023). *SoK: Taxonomy of attacks on open-source software supply chains.* IEEE S&P 2023. | Peer-reviewed paper | Supply-chain attack taxonomy behind lockfile, mirror and provenance controls. | [arXiv](https://arxiv.org/abs/2204.04008) |
| Zhang, Q. et al. (2025). *Agentic Context Engineering: Evolving contexts for self-improving language models.* arXiv 2510.04618 (ICLR 2026). | Peer-reviewed paper | Context as an evolving playbook: append dated lessons rather than rewriting the whole context. | [arXiv](https://arxiv.org/abs/2510.04618) |
| Wang, G., Xu, Q., Briand, L. & Liu, K. (2025). *Mutation-guided unit test generation with a large language model.* arXiv 2506.02954 (one subject: 100% line and branch coverage, 4% mutation score). | Preprint | Example of the gap: one subject reached 100% line and branch coverage with a 4% mutation score. | [arXiv](https://arxiv.org/abs/2506.02954) |
| Zhang, J., Hu, S., Lu, C., Lange, R. & Clune, J. (2025). *Darwin Gödel Machine: Open-ended evolution of self-improving agents.* arXiv 2505.22954. | Preprint | Self-improving agents game visible checks (objective hacking); gate what they learn from. | [arXiv](https://arxiv.org/abs/2505.22954) |
| METR (2025). *Measuring the impact of early-2025 AI on experienced open-source developer productivity* (randomised controlled trial). arXiv 2507.09089. | Preprint | Measured productivity can differ from perceived productivity; measure outcomes, not feelings. | [arXiv](https://arxiv.org/abs/2507.09089) |
| OWASP (2025). *Application Security Verification Standard 5.0.* | Standard | Security requirement levels used as the target (Level 2 by default). | [Link](https://github.com/OWASP/ASVS) |
| OWASP GenAI Security Project (2026). *OWASP Top 10 for LLM Applications 2026.* | Standard | LLM risk IDs cited in every chapter (2026 edition). | [Link](https://genai.owasp.org/top-10-for-llm-applications-2026/) |
| OpenSSF. *SLSA specification: security levels* (build track L1–L3). | Standard | Build provenance levels for the supply chain. | [Link](https://slsa.dev/spec/v1.1/levels) |
| Veracode (2025). *GenAI Code Security Report* (45% of tasks introduced OWASP Top 10 flaws). | Industry report | Industry measurement of insecure AI-generated code. | Link to add |
| GitGuardian (2026). *State of Secrets Sprawl 2026* (about 28% of incidents start outside code repositories). | Industry report | Industry measurement of secrets outside repositories. | Link to add |
| Hypothesis project documentation (property-based testing with shrinking to the simplest failing input). | Practitioner | Hypothesis library used for property-based tests. | [Link](https://github.com/hypothesisworks/hypothesis) |
| Böckeler, B. (2025). *Understanding spec-driven development: Kiro, spec-kit and Tessl* (martinfowler.com; spec-first, spec-anchored, spec-as-source). | Practitioner | Three levels of spec-driven development (spec-first, spec-anchored, spec-as-source). | Link to add |
| Anthropic (2025–2026). *Effective harnesses for long-running agents* and *Harness design for long-running application development* (initializer, feature list, progress file, planner–generator–evaluator). | Practitioner | Harness patterns: initializer, feature list, progress file, separate evaluator. | Link to add |
| Anthropic (2024). *Building effective agents* (start with the simplest solution; workflows before agents). | Practitioner | Start with the simplest solution; workflows before autonomous agents. | Link to add |
| Beck, K. Writings on test-driven development with AI coding agents (agents deleting tests; "fix the code, not the test"). | Practitioner | Tests the agent cannot weaken; agents deleting tests to pass. | Link to add |
| Husain, H. Writings on LLM evaluation and error analysis (review 20–50 outputs; one domain expert decides quality). | Practitioner | Error analysis on 20–50 real outputs with one domain expert deciding quality. | Link to add |
| Wiggins, A. *The Twelve-Factor App* (dev/prod parity); Heroku Dev Center, *Development and configuration principles*. | Practitioner | Dev/prod parity and configuration in the environment. | [Link](https://devcenter.heroku.com/articles/development-configuration) |

| Claim | Verdict | Evidence | Action taken |
|---|---|---|---|
| Model-written tests reached full coverage yet caught only 4% of planted faults (earlier wording). | Corrected | Wang et al. (2025) [arXiv](https://arxiv.org/abs/2506.02954); Inozemtseva & Holmes (2014) [DOI](https://doi.org/10.1145/2568225.2568271) | Reworded everywhere to: one subject in a 2025 study had 100% line and branch coverage and a 4% mutation score; the general claim rests on Inozemtseva & Holmes. |
| Keep tests and references outside the builder's reach. | Supported | Zhong et al. (2025) [arXiv](https://arxiv.org/abs/2510.20270) | Kept; now cited to a peer-reviewed benchmark rather than anecdote. |
| A critic from the builder's model family is too close to the builder. | Supported | Panickssery et al. (2024) [arXiv](https://arxiv.org/abs/2404.13076); Huang et al. (2024) [arXiv](https://arxiv.org/abs/2310.01798) | Kept; now research-backed. |
| Spec-driven development has three levels. | Practitioner source only | Böckeler (2025) Link to add | Kept and labelled practitioner; no peer-reviewed study of spec-driven development with coding agents was found in this pass. |
| OWASP LLM risk IDs. | Supported | OWASP GenAI Security Project (2026) [Link](https://genai.owasp.org/top-10-for-llm-applications-2026/) | Uses the 2026 numbering (published August 2026). |

