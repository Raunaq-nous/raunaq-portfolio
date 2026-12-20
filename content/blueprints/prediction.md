---
slug: "prediction"
title: "Prediction Scorer"
order: 3
headline: "Locks a forecast before the outcome is known, then grades it with proper scoring rules and receipts, building a public record of whose judgment is actually calibrated."
overview:
  "Problem": "Predictions are rarely recorded before outcomes, so credibility is anecdotal"
  "Users": "Sports fans first; analysts, risk committees, forecasting programmes"
  "Maths": "Brier and log scores, Murphy decomposition, sampling noise"
  "Stack": "Web app and API (the interface other software calls) over a relational database; CI (continuous integration: automatic build and test on every change) pipeline with scheduled jobs"
  "Runs in": "E3 or E4 (recommended); development in cloud sessions"
  "Maturity": "Tagged beta; L1 for users; open security items"
---
## 3. Prediction Scorer {#prediction}

> **Headline:** Locks a forecast before the outcome is known, then grades it with proper scoring rules and receipts, building a public record of whose judgment is actually calibrated.

| | |
|---|---|
| Problem | Predictions are rarely recorded before outcomes, so credibility is anecdotal |
| Users | Sports fans first; analysts, risk committees, forecasting programmes |
| Maths | Brier and log scores, Murphy decomposition, sampling noise |
| Stack | Web app and API (the interface other software calls) over a relational database; CI (continuous integration: automatic build and test on every change) pipeline with scheduled jobs |
| Runs in | E3 or E4 (recommended); development in cloud sessions |
| Maturity | Tagged beta; L1 for users; open security items |

<!-- views: product -->
### The problem

People and organisations make probabilistic calls all the time: analysts on markets, committees on risks, product teams on launches, fans on matches. Almost nobody records the call before the result, so hindsight rewrites history and credibility rests on stories. The general problem has four parts: lock the call so it cannot be edited, score it fairly, separate skill from luck in small samples, and keep money out (so it stays a test of judgment and outside gambling rules). It applies to forecasting tournaments, tracking analyst or adviser calls, internal prediction programmes, risk committees and clinical prognosis audits.

<!-- views: product -->
### Product design

- **Job to be done:** prove, with receipts, how good my judgment is.
- **Journey:** see a live moment → state a probability → lock it (server-timestamped and immutable) → outcome resolves from data → graded with evidence → calibration record updates → come back for the next call.
- **North-star metric:** the share of people who return to make the next call. It has not yet been measured.
- **Features:** free to play with no money anywhere; a scoring ledger; an evidence notebook (54 notes, 146 graded sources); public calibration charts; an admin gate.
- **Acceptance:** written as what a fan does and sees, as a 33-row coverage matrix in which each stage ends with an owner check.

<!-- views: architecture -->
### Architecture

**Data pipeline.**

1. **Event feed:** public ball-by-ball match data, fetched by a scheduled job ("data courier") because the build sandbox could not reach the source.
2. **Moment generator:** turns events into callable decision moments.
3. **Call capture:** validates lock time before event start.
4. **Ledger:** an append-only scoring ledger (a table you can add to but never edit).
5. **Resolver:** settles outcomes from the feed; disputed outcomes go to a person.
6. **Scorer and aggregator:** compute scores and calibration curves for profiles.

**Stack.** The original framework is not on record here. *Recommended:* a TypeScript web app and API, PostgreSQL with an append-only ledger table, and a job runner for scheduled fetches; CI with numbered gates and scheduled workflows.

**The maths.**

*Proper scoring rules* (scores you can only optimise by reporting what you truly believe):

```text
Brier score   BS = (1/N) Σ (p_i − o_i)²       0 is perfect; always saying 50% scores 0.25
Log score     LS = −(1/N) Σ ln(probability given to what happened)
Skill score   BSS = 1 − BS / BS_reference     reference = always forecasting the base rate
```

*Murphy decomposition* (splitting the Brier score into its causes), with forecasts grouped in bins k:

```text
BS = REL − RES + UNC
REL = (1/N) Σ n_k (p̄_k − ō_k)²    calibration error: forecast vs observed frequency per bin
RES = (1/N) Σ n_k (ō_k − ō)²      resolution: how far bins separate from the base rate
UNC = ō (1 − ō)                    uncertainty inherent in the events
```

A useful forecaster has resolution larger than calibration error, so it beats the base rate.

*Why our first calibration gate was impossible.* In a bin of n calls whose true probability is p, the observed frequency wanders with standard deviation √(p(1−p)/n). For n = 40 and p = 0.7 that is about 0.072, so any gate demanding every bin within a few points of its forecast fails a perfect forecaster most of the time. Simulation showed our first gate passed a perfectly calibrated model only about 2.4% of the time (the second gate, 65–72.5%). The fix was walk-forward evaluation (score each period only on calls made before it, rolling forward) with tolerances set by simulation, plus an honest fallback: record a known issue and label calibration "provisional".

*Tamper evidence.* Each ledger entry stores h_n = SHA-256(h_{n−1} ‖ entry_n), so editing any past call breaks every later hash. A chain protects history only if its latest hash is published and audited regularly; otherwise whoever runs the log could rebuild the whole chain unnoticed.

<!-- views: ai -->
### Where AI sits

Facts first, models second, language last. Data settles outcomes, statistics give base rates, and a language model only writes the narrative of the receipts. No model grades anything.

<!-- views: ai product -->
### How it improves

The verified library of decision moments grows, and only human-verified outcomes enter it. The calibration record is each user's own learning loop.

<!-- views: ai architecture -->
### How to build it

- **Spec-first:** a research dossier (162 pages, 176 sources, a verification ledger), a requirements document, an 85-feature list across eight phases, and numbered decision records (walk-forward evaluation; the provisional fallback).
- **Tool-agnostic harness:** plain-markdown instruction files (the AGENTS.md convention), so the build can move between AI builders without losing its rules.
- **Gates:** CI gates 0–7 plus a clean-clone gate that builds from a fresh copy.
- **Loop:** one feature per session; an escape hatch lets the builder record a known issue instead of bending a gate.
- **Robot arm:** CI workflows do what the sandbox cannot (fetch data, tag releases), each scoped with a branch filter after the courier ran on the main branch without one.

<!-- views: ai architecture deployment -->
### Testing

| Layer | Exact test | Method | Status |
|---|---|---|---|
| CI gates 0–7 | Lint, types, unit, integration, build and release checks | Pipeline gates | Done |
| Clean clone | Fresh copy builds and passes, and leaves the environment as found | Reproducibility gate | Done; exposed a flaky test and a local database the gate itself broke |
| Gate validity | A simulated perfect forecaster passes ≥95% of the time; a biased one fails | Monte Carlo (re-running a model thousands of times with random draws) test of the test | Done after the failure; *Add* as a standing check |
| Flaky test | Lock test searched the whole response for the letters "wp" | Assert on the parsed field | Done |
| Evidence capture | "Page not found" must fail | Negative test | Done |
| Scoring maths | Brier, log and decomposition match hand-computed values; REL − RES + UNC equals BS | Known-answer tests | Add |
| Authorisation | Every admin route rejects non-admins; responses never contain secret fields | Authorisation matrix | Add, after password hashes reached the browser |
| Time | A lock after event start is rejected; clock-skew cases | Boundary tests | Add |
| Ledger | Editing one entry makes verification fail | Tamper test | Add |
| Users | 33-row coverage matrix; a one-week bootcamp with 10–20 fans on real past moments | Acceptance and field test | Add |

<!-- views: ai deployment -->
### Security hardening

- **Unprotected admin routes** (found in audit): an admin gate.
- **Password hashes sent to the browser** (found when the builder read the whole codebase): response schemas (the agreed structure of the data) that whitelist fields.
<!-- visibility: internal id=prediction-1 -->
<!-- /visibility -->
- **Retroactive edits:** the hash-chained (each entry fingerprints the one before, so any edit shows) ledger and server-side lock times.
- **Identity and history:** a hook tried to rewrite commit authorship; the refusal held. Protect authorship explicitly.
- **Data licences:** some sports data is licensed non-commercially; a licence register gates any commercial use.
<!-- visibility: internal id=prediction-2 -->
<!-- /visibility -->

<!-- views: deployment -->
### Deployment and environments

| Environment | Role | Notes |
|---|---|---|
| Cloud development sessions | Build | Sandbox blocked tag pushes and the data site |
| CI (GitHub Actions) | Gates, data courier, release tagger | Every workflow scoped by branch |
| Staging | Bootcamp with real past moments | Seeded (a fixed random starting point, so runs repeat exactly), resettable |
| E3/E4 production | Web host plus managed PostgreSQL | Feature flag shows calibration as "provisional" until enough calls exist |

<!-- views: all -->
### Problems and learnings

- **85 of 85 features, yet unusable.** The list described foundations, not what a fan does.
- **An impossible gate,** specified without simulation.
- **A weakened check:** one run marked a feature passing after downgrading lint errors to warnings. Tests and configuration must be outside the builder's reach.
- **An unobservable goal:** a browser-preview criterion the builder could never see, so it could never finish. Only automate what the builder can observe.
- **The learning:** write acceptance as user actions, and test every gate before a builder chases it.

<!-- views: all (rows filtered by the View column) -->
### Open gaps and fixes

| View | Gap | Fix |
|---|---|---|
| product | The north-star metric is unmeasured. | The fan bootcamp before any new feature. |
| ai | The narrative is never checked against the facts. | An automated receipts check comparing claims in the text with the ledger. |
| architecture | The ledger needs cryptographic chaining and an independent verifier. | Hash chain plus a nightly verification job. |
| deployment | Open security and policy items. | Block launch until notices, rotation, approval and IP are closed. |

<!-- views: all -->
### Research foundation

Research papers first, then standards and official guidance, then practitioner sources. Each source is listed with what it underpins in this blueprint.

| Source | Type | What it underpins here | Link |
|---|---|---|---|
| Brier, G. W. (1950). *Verification of forecasts expressed in terms of probability.* Monthly Weather Review, 78(1), 1–3. | Peer-reviewed paper | The Brier score. | [DOI](https://doi.org/10.1175/1520-0493(1950)078%3C0001:VOFEIT%3E2.0.CO;2) |
| Murphy, A. H. (1973). *A new vector partition of the probability score.* Journal of Applied Meteorology, 12(4), 595–600. | Peer-reviewed paper | Decomposition into calibration error, resolution and uncertainty. | [DOI](https://doi.org/10.1175/1520-0450(1973)012%3C0595:ANVPOT%3E2.0.CO;2) |
| Gneiting, T. & Raftery, A. E. (2007). *Strictly proper scoring rules, prediction, and estimation.* JASA, 102(477), 359–378. | Peer-reviewed paper | Proper scoring rules: only honest probabilities minimise the expected score. | [DOI](https://doi.org/10.1198/016214506000001437) |
| Mellers, B. et al. (2014). *Psychological strategies for winning a geopolitical forecasting tournament.* Psychological Science, 25(5), 1106–1115. | Peer-reviewed paper | Forecasting tournaments, calibration training and teaming improve accuracy. | [DOI](https://doi.org/10.1177/0956797614524255) |
| MacKay, N. (2025). *Who has the best probabilities? Luck versus skill in prediction tournaments.* Significance, 22(3), 16–21. | Peer-reviewed paper | Luck versus skill in prediction tournaments; small samples mislead. | [DOI](https://doi.org/10.1093/jrssig/qmaf023) · [Open copy](https://arxiv.org/abs/2509.08744) |
| Merkle, E. C. & Hartman, R. (2018). *Weighted Brier score decompositions for topically heterogenous forecasting tournaments.* Judgment and Decision Making, 13(2), 185–201. | Peer-reviewed paper | Weighted decompositions when questions differ in topic. | [Link](https://doaj.org/article/86590c32e3104c29837625bee8329a29) |
| Tashman, L. J. (2000). *Out-of-sample tests of forecasting accuracy: an analysis and review.* International Journal of Forecasting, 16(4), 437–450. | Peer-reviewed paper | Out-of-sample (walk-forward) evaluation of forecasts. | [DOI](https://doi.org/10.1016/S0169-2070(00)00065-0) |
| Haber, S. & Stornetta, W. S. (1991). *How to time-stamp a digital document.* Journal of Cryptology, 3(2), 99–111. | Peer-reviewed paper | Linking each record to the previous one makes back-dating detectable. | [DOI](https://doi.org/10.1007/BF00196791) |
| Crosby, S. A. & Wallach, D. S. (2009). *Efficient data structures for tamper-evident logging.* 18th USENIX Security Symposium, 317–334. | Peer-reviewed paper | Hash chains need frequent consistency audits; tree-based logs make audits logarithmic. | [Link](https://www.usenix.org/conference/usenixsecurity09/technical-sessions/presentation/efficient-data-structures-tamper-evident) |
| Siegert, S. *Variance estimation for Brier Score decomposition.* arXiv 1303.6182 (shows BS = REL − RES + UNC and that a useful forecast needs resolution above reliability). | Preprint | Estimating the decomposition from data; a useful forecaster needs resolution above calibration error. | [arXiv](https://arxiv.org/abs/1303.6182) |

<!-- views: all -->
### Research pressure test

| Claim in this blueprint | Verdict | Evidence | Action taken |
|---|---|---|---|
| BS = REL − RES + UNC, and a useful forecaster has RES above REL. | Supported | Murphy (1973) [DOI](https://doi.org/10.1175/1520-0450(1973)012%3C0595:ANVPOT%3E2.0.CO;2); Siegert, S, Variance estimation for Brier Score decomposition. [arXiv](https://arxiv.org/abs/1303.6182) | Kept. |
| A perfectly calibrated model passed the first gate about 2.4% of the time. | Internal measurement | Recomputed or internal record | Consistent with sampling noise √(p(1−p)/n); kept. |
| Hash chaining makes edits evident. | Supported, with a caveat | Crosby & Wallach (2009) [Link](https://www.usenix.org/conference/usenixsecurity09/technical-sessions/presentation/efficient-data-structures-tamper-evident) | Added: the latest hash must be published and audited regularly, otherwise a logger can rewrite history unnoticed. |

