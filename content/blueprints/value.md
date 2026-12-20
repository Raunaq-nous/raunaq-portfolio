---
slug: "value"
title: "AI Value Estimator"
order: 8
headline: "Maps a process step by step and sizes where AI and process change create value, as evidence-weighted ranges that respect adoption and timing, not as one heroic number."
overview:
  "Problem": "AI business cases equate technical exposure with captured value"
  "Users": "Diagnostic teams, finance, transformation offices"
  "Maths": "Value = volume × time × exposure × realisation × adoption; typed money"
  "Stack": "Python value engine (2,369 tests), front end (413 tests), data contract, ten agents"
  "Runs in": "E0 replay mode; E4 with live models"
  "Maturity": "L1–L2; real-world model quality never measured live"
---
## 8. AI Value Estimator {#value}

> **Headline:** Maps a process step by step and sizes where AI and process change create value, as evidence-weighted ranges that respect adoption and timing, not as one heroic number.

| | |
|---|---|
| Problem | AI business cases equate technical exposure with captured value |
| Users | Diagnostic teams, finance, transformation offices |
| Maths | Value = volume × time × exposure × realisation × adoption; typed money |
| Stack | Python value engine (2,369 tests), front end (413 tests), data contract, ten agents |
| Runs in | E0 replay mode; E4 with live models |
| Maturity | L1–L2; real-world model quality never measured live |

<!-- views: product -->
### The problem

AI business cases are routinely overstated. They treat "AI could do this task" as "we will save this money", ignore how slowly adoption ramps and when each wave goes live, double count overlapping steps, and add one-time and recurring values (sometimes in different currencies). Research measuring exposure defines it as whether a model could cut the time for a task by at least half at equal quality, which is a measure of technical feasibility, not of adoption or realised savings. The general problem is honest value sizing, and it applies to shared services, contact centres, finance, claims, IT and any operations diagnostic.

<!-- views: product -->
### Product design

- **Discovery first:** everyone believed the predecessor tool failed through double counting. Measurement showed duplication explained only about 13% of the overstatement; ignoring adoption and phasing drove most of a 4.7× gap.
- **Journey:** map workflow steps → ten specialist agents analyse each step → the engine computes ranges → confidence from evidence tiers → phasing over time → report.
- **Product split:** four independent tools, so one pursuit could not define the architecture.
- **Metrics:** later, realised against estimated value; now, time to a first estimate and expert edits per estimate.

<!-- views: architecture -->
### Architecture

**Data pipeline.**

1. **Inputs:** process maps, volumes, handling times, costs, benchmarks.
2. **Data contract:** schemas (the agreed structure of the data) and units validated before anything runs.
3. **Agents:** classify each step (delegate, augment or support), propose levers and attach evidence.
4. **Recorder:** stores model outputs so runs replay byte for byte.
5. **Deterministic (same input, same output, every time) value engine:** computes value, confidence and ranges.
6. **Reports.**

**Stack.** A Python engine and a separate front end; a schema guardian and an adversarial reviewer watch every change; replay mode when model endpoints are blocked.

**The maths.**

```text
V_step(t) = N · T · e · r · c · A(t)
N = volume per year, T = minutes per unit, e = exposure (share of time AI could remove),
r = realisation (share captured once adopted), c = cost per minute,
A(t) = adoption = 1 / (1 + e^(−k (t − t0)))      an S-curve: slow start, ramp, plateau
```

The Bass diffusion model adds an innovation term to this S-curve; fit the curve per wave rather than assuming one shape. Value starts only at each wave's go-live. Overlapping steps count shared minutes once. Ranges widen as evidence weakens (measured, benchmarked, assumed); the multipliers are configuration and appear on screen.

*Typed money.* Money carries an amount, a currency and a kind (one-time or recurring per year). Addition is defined only for the same currency and kind; conversion uses a dated exchange-rate table explicitly. The first headline had summed three currencies with no exchange rate.

<!-- views: ai -->
### Where AI sits

Agents classify and suggest; the engine computes; a score must be computed, never asserted by the model.

<!-- views: ai product -->
### How it improves

Expert corrections are logged by type and promoted to reusable data (benchmarks), not code.

<!-- views: ai architecture -->
### How to build it

- **Spec:** the data contract first, then agents and engine.
- **Harness:** two reviewer agents with cold context (a schema guardian and an adversarial reviewer that sees only the diff and the criteria).
- **Replay:** model endpoints returned 403 at the network proxy, so the pipeline ran on recorded outputs with byte-identical replay.
- **Demo build packs:** research files in the tool's own schema, acceptance tests, stop rules (at most two fix attempts, then stop and report), file ownership and "never push".

<!-- views: ai architecture deployment -->
### Testing

| Layer | Exact test | Method | Status |
|---|---|---|---|
| Engine | 2,369 Python tests and 413 front-end tests | Unit and integration | Done |
| Replay | Same recorded inputs give byte-identical outputs | Deterministic replay | Done |
| Tests of tests | Planted faults must be caught; guards that can never fire are exposed | Mutation testing (planting small faults to see whether the tests catch them), now a standing gate | Done |
| Cold review | Caught a gate reading the previous run's files, a score asserted by the model, and a test asserting the wrong value, which 677 tests had missed | Adversarial reviewer | Done |
| Visuals | A font token pointing at itself | Screenshot audit | Done |
| Confidentiality | The check had to fail on the old build before it was trusted | Seen-to-fail check | Done |
| Properties | Value scales linearly with volume; adoption never decreases; ranges contain the point estimate | Property tests (generated inputs that try to break a stated rule) | Add |
| Truth | Golden reference answers (expert-verified cases with known right answers) written by a domain expert | Expert gold set | Add |
| Live quality | A live run on a real process as a release gate | Field evaluation | Add |

In one subject of a 2025 study, model-written tests reached 100% line and branch coverage yet killed only 4% of planted faults (mutants), and broader research finds coverage only weakly tracks a suite's fault-finding power. That is why mutation testing is a gate here.

<!-- views: ai deployment -->
### Security hardening

<!-- visibility: internal id=value-1 -->
<!-- /visibility -->
<!-- visibility: internal id=value-2 -->
<!-- /visibility -->
- **Blocked model endpoints:** never bypass a proxy; run replay and label it everywhere.
- **Prompt injection (hidden instructions in content the model reads) from documents (LLM01):** agents' outputs are schema-checked; the engine ignores free text.
- **Unit contracts on AI-authored inputs:** research packs had wrong field names and treated a per-project benchmark as annual.

<!-- views: deployment -->
### Deployment and environments

| Environment | Role | Notes |
|---|---|---|
| E0 replay mode | Development and demos where models are blocked | Labelled on every screen |
| E4 enterprise cloud | Live models through the approved gateway (a single controlled route for all model calls) | Release gated on a live run |
| E5 client tenant | Client data stays with the client | Map where AI may run before designing |

<!-- views: all -->
### Problems and learnings

- **The wrong hypothesis** about the predecessor's defect.
- **Plausible, silent defects** (stale files, asserted scores, wrong-value tests) mattered more than loud ones.
- **A literal constraint:** "keep the current visual system", meant to protect the design, blocked the intended restructure, and the layout had to be restored from history.
- **The learning:** measure the incumbent's failure before designing against it, and make tests prove themselves.

<!-- views: all (rows filtered by the View column) -->
### Open gaps and fixes

| View | Gap | Fix |
|---|---|---|
| product | No realised-value tracking. | Log estimates now so they can be checked later. |
| ai | Model quality unmeasured live. | Live run on real processes as a release gate. |
| architecture | Ten agents before one real trace was more machinery than needed. | Start with the fewest agents that cover observed failure types. |
| deployment | Client proxies block models. | An environment map of where AI may run, agreed before build. |

<!-- views: all -->
### Research foundation

Research papers first, then standards and official guidance, then practitioner sources. Each source is listed with what it underpins in this blueprint.

| Source | Type | What it underpins here | Link |
|---|---|---|---|
| Eloundou, T., Manning, S., Mishkin, P. & Rock, D. (2023). *GPTs are GPTs: An early look at the labor market impact potential of large language models.* arXiv 2303.10130 (published in Science, 2024). | Peer-reviewed paper | Exposure means a model could halve task time at equal quality; it is not adoption or realised savings. | [arXiv](https://arxiv.org/abs/2303.10130) |
| Brynjolfsson, E., Li, D. & Raymond, L. (2025). *Generative AI at work.* Quarterly Journal of Economics, 140(2), 889–942. | Peer-reviewed paper | Measured productivity gains in a real deployment, larger for less experienced workers. | [arXiv](https://arxiv.org/abs/2304.11771) |
| Noy, S. & Zhang, W. (2023). *Experimental evidence on the productivity effects of generative artificial intelligence.* Science, 381(6654), 187–192. | Peer-reviewed paper | Controlled experiment on writing-task productivity. | [DOI](https://doi.org/10.1126/science.adh2586) |
| Griliches, Z. (1957). *Hybrid corn: An exploration in the economics of technological change.* Econometrica, 25(4), 501–522. | Peer-reviewed paper | Logistic S-curves for technology adoption. | [DOI](https://doi.org/10.2307/1905380) |
| Bass, F. M. (1969). *A new product growth for model consumer durables.* Management Science, 15(5), 215–227. | Peer-reviewed paper | Diffusion model with innovation and imitation. | [DOI](https://doi.org/10.1287/mnsc.15.5.215) |
| Kennedy, A. (1997). *Relational parametricity and units of measure.* POPL '97. | Peer-reviewed paper | Typing units so incompatible quantities cannot be added. | [DOI](https://doi.org/10.1145/263699.263761) |
| Inozemtseva, L. & Holmes, R. (2014). *Coverage is not strongly correlated with test suite effectiveness.* ICSE 2014. | Peer-reviewed paper | Coverage is a weak proxy for test effectiveness. | [DOI](https://doi.org/10.1145/2568225.2568271) |
| Jia, Y. & Harman, M. (2011). *An analysis and survey of the development of mutation testing.* IEEE Transactions on Software Engineering, 37(5), 649–678. | Peer-reviewed paper | Mutation testing as a standing gate. | [DOI](https://doi.org/10.1109/TSE.2010.62) |
| EsadeEcPol (2026). *Working paper on delegable, augmentable and supportable task time across O\*NET 31.0.* | Preprint | Separating delegable, augmentable and supportable task time. | [Link](https://www.esade.edu/ecpol/wp-content/uploads/2026/11/EsadeEcPol_WorkingPaper_delegate-augment-support_2026-11-21.pdf) |
| Dell'Acqua, F. et al. (2023). *Navigating the jagged technological frontier: Field experimental evidence of the effects of AI on knowledge worker productivity and quality.* HBS Working Paper 24-013. | Preprint | Gains inside the frontier, losses outside it. | [Link](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4573321) |
| Wang, G., Xu, Q., Briand, L. & Liu, K. (2025). *Mutation-guided unit test generation with a large language model.* arXiv 2506.02954 (one subject: 100% line and branch coverage, 4% mutation score). | Preprint | Coverage versus mutation score in model-written tests. | [arXiv](https://arxiv.org/abs/2506.02954) |

<!-- views: all -->
### Research pressure test

| Claim in this blueprint | Verdict | Evidence | Action taken |
|---|---|---|---|
| Exposure is not realised value. | Supported | Eloundou et al. (2023) [arXiv](https://arxiv.org/abs/2303.10130) | The paper states technical feasibility does not guarantee productivity or automation outcomes and makes no adoption timeline; kept as the design premise. |
| The 4% figure. | Corrected | Wang et al. (2025) [arXiv](https://arxiv.org/abs/2506.02954); Inozemtseva & Holmes (2014) [DOI](https://doi.org/10.1145/2568225.2568271) | Reworded to one subject in one study. |
| Duplication explained about 13% of the overstatement; adoption and phasing most of a 4.7× gap. | Internal measurement | Recomputed or internal record | Kept exactly. |
| A logistic curve models adoption. | Supported, with a caveat | Griliches (1957) [DOI](https://doi.org/10.2307/1905380); Bass (1969) [DOI](https://doi.org/10.1287/mnsc.15.5.215) | Added: Bass adds an innovation term; fit the curve per wave. |

