---
slug: "workplan"
title: "Work Plan Optimizer"
order: 6
headline: "Chooses which jobs go into each fixed work window and in what order, then makes us prove the premise with a practitioner before trusting the optimum."
overview:
  "Problem": "More work than capacity in fixed windows, under crews and dependencies"
  "Users": "Planners and schedulers; operations and maintenance managers"
  "Maths": "Multi-dimensional knapsack for loading; resource-constrained scheduling for sequencing"
  "Stack": "Web front end; scheduling engine shared with the Digital Twin Builder, pinned by fingerprint"
  "Runs in": "E3 now; E4 behind single sign-on (one company login for every app) next"
  "Maturity": "L1; premise rejected by a prospective client"
---
## 6. Work Plan Optimizer {#workplan}

> **Headline:** Chooses which jobs go into each fixed work window and in what order, then makes us prove the premise with a practitioner before trusting the optimum.

| | |
|---|---|
| Problem | More work than capacity in fixed windows, under crews and dependencies |
| Users | Planners and schedulers; operations and maintenance managers |
| Maths | Multi-dimensional knapsack for loading; resource-constrained scheduling for sequencing |
| Stack | Web front end; scheduling engine shared with the Digital Twin Builder, pinned by fingerprint |
| Runs in | E3 now; E4 behind single sign-on (one company login for every app) next |
| Maturity | L1; premise rejected by a prospective client |

<!-- views: product -->
### The problem

Organisations run work in fixed windows: plant shutdowns, data-centre change windows, aircraft heavy checks, operating-theatre lists, sprint capacity. Planners must choose which jobs go into each window and then sequence them under crews, equipment and dependencies. Done in spreadsheets, it is slow and inconsistent. The harder lesson is that the decision may not be the one the brief assumes: a prospective client told us windows are already set at lowest cost and moving work between them is too risky.

<!-- views: product -->
### Product design

- **Journey:** load the backlog with priorities → configure windows and crew capacities → step 1, load windows → step 2, sequence each window → compare plans → see each formula labelled *sourced*, *house rule* or *demo* → export.
- **Two-step design:** a partner reframed the problem into loading and then scheduling; open questions became configurable inputs with defaults.
- **Explainability:** 22 of 40 formulas turned out to be house rules rather than industry sources, and each is now labelled.
- **Baseline:** benefits measured against the client's own plan, not against doing every job.
- **Before building past a mock:** three or four operator interviews on how they decide today.

<!-- views: architecture -->
### Architecture

**Data pipeline.**

1. **Import work orders:** ID, priority, hours by trade, dependencies, equipment.
2. **Validate:** missing hours, circular dependencies, unknown trades.
3. **Define windows:** start, length, capacity per trade.
4. **Selection optimiser,** then **sequencer:** the shared scheduling engine, called as a function and pinned by a fingerprint checked on every call.
5. **Compare and explain.**

Benchmark data is an academic library of 231 real project schedules, re-downloaded and matched byte for byte (95 of 96 files) before any claim used it.

**Stack.** A web front end on serverless (code run per request by the host, with no server to manage) hosting; the engine as a serverless function; an engine fingerprint (a hash of the engine build) to catch drift.

**The maths.**

*Loading as a multi-dimensional knapsack* (fit the most valuable jobs into several capacity limits at once):

```text
maximise   Σ_j Σ_w v_j · x_jw
subject to Σ_j h_jk · x_jw ≤ C_kw      for every trade k and window w
           Σ_w x_jw ≤ 1                each job at most once
           x_jw = 1 for must-do jobs;  coupled jobs share a window;  x_jw ∈ {0,1}
value v_j = risk avoided ≈ (1 − e^(−λ_j · Δt)) · consequence_j    λ = failure rate, Δt = deferral time
```

The value formula assumes a constant failure rate; for wear-out failures, use a Weibull hazard (a failure rate that rises with age) instead.

*Sequencing* inside each window is a resource-constrained project scheduling problem (see the Digital Twin Builder). A window is feasible only if its makespan (time from first start to last finish) fits. A fast lower bound is the larger of the critical path (the longest dependency chain) and, for each trade, total hours divided by crew capacity.

*Near-ties.* Two plans differed in cost by under 1%, well inside estimate uncertainty. The tool should show the set of near-optimal plans and the qualitative factor that separates them, not crown one "optimum".

*Validating heuristics.* Shutdown-scheduling research checks fast heuristics against exact mixed-integer programs (optimisation with yes/no decisions) on small instances; we should do the same.

<!-- views: ai -->
### Where AI sits

Explanations only; no model touches the optimisation.

<!-- views: ai architecture -->
### How to build it

- **Spec:** a feature list with a verification suite; no feature counts until it has evidence.
- **Loop:** the Ralph technique (the same prompt each pass, one task per pass, a hook that sends the builder back if it stops early) with a separate QA agent running review rounds.
- **Progress:** 30 of 47 features verified at first, then all 72. One QA round found 15 failures, five from one cause: the particle engine truncated, so whatever was drawn last disappeared.
- **Missing step:** a premise test with a practitioner before the build. Minutes after all 72 features verified, the owner said none of the visualisations made sense.

<!-- views: ai architecture deployment -->
### Testing

| Layer | Exact test | Method | Status |
|---|---|---|---|
| Features | 72 features, each with evidence | Feature gates | Done |
| Review | QA agent rounds until no findings | Model review | Done, but the reviewer shared the builder's model family |
| Engine | Fingerprint checked on every call | Pinning | Done; catches drift, not a wrong premise |
| Consistency | The same figure matches across screens | Cross-screen checks | Done |
| Provenance (where something came from and how it was made) | Benchmark files byte-matched to source | Hash comparison | Done (95 of 96) |
| Premise | A planner walks the mock and states how they decide today | Discovery interview | Add, before any build |
| Independent critic | A different model given only the app and the criteria | Separated evaluator | Add |
| Invariants | Adding a job never shortens a window plan; doubling a crew never lengthens it | Metamorphic tests (checking how outputs must change when inputs change) | Add |
| Optimality | Heuristic against exact solver on small instances | Differential test | Add |
| Back-test (checking forecasts against what actually happened) | Re-plan last year's windows; compare with what happened | Historical validation | Add |

<!-- views: ai deployment -->
### Security hardening

<!-- visibility: internal id=workplan-1 -->
<!-- /visibility -->
<!-- visibility: internal id=workplan-2 -->
<!-- /visibility -->
- **Supply chain (LLM04 and SLSA):** 69 lockfile (the file that pins exact dependency versions) entries pointed at an internal package host; resolve from the public registry or an approved mirror, with provenance.
- **Data sensitivity:** work orders can reveal asset weaknesses, so classify as confidential.
<!-- visibility: internal id=workplan-3 -->
<!-- /visibility -->

<!-- views: deployment -->
### Deployment and environments

<!-- visibility: internal id=workplan-4 -->
<!-- /visibility -->

<!-- views: all -->
### Problems and learnings

- **Verification is not validation.** Every feature passed against a premise nobody had checked.
- **AI as spec-writer.** While auditing the concept deck, we priced deferral risk so two plans would reconcile, which quietly hardened the very premise the client rejected. Making a model internally consistent can entrench an untested assumption.
- **A critic too close to the builder** approves the builder's work.
- **The learning:** verification proves the spec; a practitioner validates the premise.

<!-- views: all (rows filtered by the View column) -->
### Open gaps and fixes

| View | Gap | Fix |
|---|---|---|
| product | No operator interview. | Three or four before any redesign. |
| ai | The reviewer shared the builder's blind spots. | A different model, given only the app and criteria. |
| architecture | The objective function encodes the untested premise. | Make the objective configurable, for example protecting the critical path or controlling scope. |
| deployment | Platform churn. | One destination chosen up front, with an environment checklist. |

<!-- views: all -->
### Research foundation

Research papers first, then standards and official guidance, then practitioner sources. Each source is listed with what it underpins in this blueprint.

| Source | Type | What it underpins here | Link |
|---|---|---|---|
| Megow, N., Möhring, R. H. & Schulz, J. (2011). *Decision support and optimization in shutdown and turnaround scheduling.* INFORMS Journal on Computing, 23(2), 189–204. | Peer-reviewed paper | Shutdown and turnaround scheduling, validated against exact mixed-integer programs on small instances. | [DOI](https://doi.org/10.1287/ijoc.1100.0393) · [Open copy](https://cslog.uni-bremen.de/nmegow/pub/megowMS11-turnaround.pdf) |
| Fréville, A. (2004). *The multidimensional 0–1 knapsack problem: An overview.* European Journal of Operational Research, 155(1), 1–21. | Peer-reviewed paper | The multidimensional knapsack behind window loading. | [DOI](https://doi.org/10.1016/S0377-2217(03)00274-1) |
| Kolisch, R. & Hartmann, S. (2006). *Experimental investigation of heuristics for resource-constrained project scheduling: An update.* European Journal of Operational Research, 174(1), 23–37. | Peer-reviewed paper | Heuristics for the sequencing step. | [DOI](https://doi.org/10.1016/j.ejor.2005.01.065) |
| Bertsimas, D. & Sim, M. (2004). *The price of robustness.* Operations Research, 52(1), 35–53. | Peer-reviewed paper | Robust choices when inputs are uncertain, the basis for showing near-optimal sets. | [DOI](https://doi.org/10.1287/opre.1030.0065) |
| Panickssery, A., Bowman, S. R. & Feng, S. (2024). *LLM evaluators recognize and favor their own generations.* NeurIPS 2024. | Peer-reviewed paper | Why a reviewer from the builder's model family is too lenient. | [arXiv](https://arxiv.org/abs/2404.13076) |
| Huang, J. et al. (2024). *Large language models cannot self-correct reasoning yet.* ICLR 2024. | Peer-reviewed paper | Self-correction without outside feedback is unreliable. | [arXiv](https://arxiv.org/abs/2310.01798) |
| Kellerer, H., Pferschy, U. & Pisinger, D. (2004). *Knapsack Problems.* Springer. | Book | Knapsack algorithms and bounds. | [DOI](https://doi.org/10.1007/978-3-540-24777-7) |
| Power Systems Engineering Research Center (2003). *Risk-Based Maintenance Allocation and Scheduling for Bulk Transmission System Equipment* (Final report S-14). | Technical report | Risk-based selection of maintenance work under budget, labour and outage constraints. | [Link](https://pserc.asu.edu/wp-content/uploads/sites/129/2026/06/S-14_Final-Report_Oct-2003.pdf) |

<!-- views: all -->
### Research pressure test

| Claim in this blueprint | Verdict | Evidence | Action taken |
|---|---|---|---|
| Validate heuristics against an exact solver on small instances. | Supported | Megow et al. (2011) [DOI](https://doi.org/10.1287/ijoc.1100.0393) | Kept as an Add. |
| Value of a job = (1 − e^(−λΔt)) × consequence. | Supported, with a caveat | Recomputed or internal record | Added: this assumes a constant failure rate; for wear-out failures use a Weibull hazard. |
| Show near-ties instead of one optimum when differences are inside estimate noise. | Supported | Bertsimas & Sim (2004) [DOI](https://doi.org/10.1287/opre.1030.0065) | Kept. |

