---
slug: "benchmark"
title: "Benchmark Library"
order: 13
headline: "An outside view on any plan: a licence-aware library of completed efforts that shows how comparable work actually turned out, and refuses to answer when the evidence is too thin."
overview:
  "Problem": "Plans are made from the inside view, and historical data is scattered, inconsistent and unevenly licensed"
  "Users": "Estimators, planners, investment committees"
  "Maths": "Reference class forecasting, inflation normalisation, uplift at a chosen certainty, bootstrapping"
  "Stack": "TypeScript and Express services over a shared PostgreSQL database with ORM migrations; 32 engines"
  "Runs in": "E4"
  "Maturity": "Method reproduced independently; no outcome record yet"
---
## 13. Benchmark Library {#benchmark}

> **Headline:** An outside view on any plan: a licence-aware library of completed efforts that shows how comparable work actually turned out, and refuses to answer when the evidence is too thin.

| | |
|---|---|
| Problem | Plans are made from the inside view, and historical data is scattered, inconsistent and unevenly licensed |
| Users | Estimators, planners, investment committees |
| Maths | Reference class forecasting, inflation normalisation, uplift at a chosen certainty, bootstrapping |
| Stack | TypeScript and Express services over a shared PostgreSQL database with ORM migrations; 32 engines |
| Runs in | E4 |
| Maturity | Method reproduced independently; no outcome record yet |

<!-- views: product -->
### The problem

Optimism bias (expecting the best case) and strategic misrepresentation make inside-view estimates systematically low. The outside view asks how similar efforts actually turned out. The data exists but is scattered across reports, in different currencies, years and scope definitions, under different licences, and often not reproducible. The general problem applies to budgets and timelines for IT, product development, infrastructure and public business cases; the same method has reportedly been used to estimate the chance that treatments progress through clinical-trial phases.

<!-- views: product -->
### Product design

- **Journey:** describe the plan → choose a reference class and see how the answer changes with the class → view the distribution of actual against estimated outcomes → pick a certainty level → read the uplift → retrieve lessons from similar efforts.
- **Per value:** a source, a confidence level and a commercial-use flag.
- **Gates in the product:** sufficiency (enough comparable cases), licence (may this value be used here?) and provenance (where did it come from?).
- **Consolidation:** about thirty tools under two brands became a small set of products on one platform layer.

<!-- views: architecture -->
### Architecture

**Data pipeline.**

1. **Acquire** published datasets and reports.
2. **Licence check** against a licence registry before anything is stored.
3. **Extract** values with their source.
4. **Normalise:** currency, inflation to a base year, units and scope definitions.
5. **Tag comparability:** type, size, region, delivery model.
6. **Store** in the shared database.
7. **Compute** in the engines; **serve** through APIs and the interface.

**Stack.** TypeScript and Express services; database migrations through an ORM (object–relational mapper, code that maps tables to objects); nine published method documents turned into 33 spec cards; nine reference workbooks (19,699 formulas) as the first implementation; a build spec of 32 engines and 18 acceptance fixtures.

**The maths.**

*Reference class forecasting:*

```text
ratio_i = actual_i / estimate_i          for each comparable past effort
F = empirical distribution of the ratios
uplift for an accepted overrun risk α:  U = F⁻¹(1 − α) − 1
```

In the Edinburgh tram review, accepting a 20% chance of overrun (P80) required a 57% uplift on the estimate. The class must be broad enough to be statistically meaningful and narrow enough to be comparable; arguing over the class ("reference class tennis") is why the interface shows sensitivity across classes.

*Inflation:* real value = nominal value × (index in base year ÷ index in value's year).

*Uncertainty in the percentile:* bootstrap (resample the class with replacement many times) for a confidence interval on the P80 (a percentile: a P90 has a 90% chance of not being exceeded) itself.

*Sufficiency:* refuse to answer below a minimum number of comparable cases, set per metric.

*Reproducibility:* every simulation in code with fixed seeds (a fixed random starting point, so runs repeat exactly). Spreadsheet simulations changed on every recalculation.

<!-- views: ai -->
### Where AI sits

Extraction from reports and lessons retrieval. Every extracted value is tagged *observed*, *derived*, *illustrative* or *synthetic* and enters only with its source.

<!-- views: ai product -->
### How it improves

Each engagement returns one golden case (a verified case with a known right answer): a forecast logged at decision time and its outcome later. A forecast record cannot be backfilled, so logging starts now.

<!-- views: ai architecture -->
### How to build it

- **Spec:** method documents → spec cards → reference workbooks → engine build spec.
- **Independent oracle:** the acceptance fixtures were first computed by the same workbooks they were meant to check, so a wrong verdict survived until an independent recompute. A test must reproduce an independent source.
- **Loop:** build an engine → reproduce published values from raw data → only then trust it.

<!-- views: ai architecture deployment -->
### Testing

| Layer | Exact test | Method | Status |
|---|---|---|---|
| Validators | Input ranges, units, required fields | Data validation | Done |
| Reconcile | Recompute and compare with stored values | Reconciliation | Done |
| Independent reproduction | Published values reproduced from raw data, 35 of 35 | External oracle | Done |
| Product gates | Sufficiency, licence and provenance enforced in the product | Gate tests | Done |
| Refusal | Below the minimum sample, no answer is given | Negative tests | Add |
| Licence leakage | Non-commercial values never appear in a commercial output | Property tests (generated inputs that try to break a stated rule) | Add |
| Determinism | Fixed seeds give identical outputs | Replay | Add |
| Class sensitivity | Uplift reported across alternative classes | Sensitivity test | Add |
| Tags | Every number carries an origin tag | Schema (the agreed structure of the data) test | Add |

<!-- views: ai deployment -->
### Security hardening

<!-- visibility: internal id=benchmark-1 -->
<!-- /visibility -->
- **Licences (LLM04 and data supply chain):** the registry gates use; some datasets are non-commercial or academic only.
- **Poisoned lessons (LLM05):** lessons retrieval admits only reviewed content.
- **Provenance:** a random demo portfolio was later attributed to a real one; synthetic data is tagged at birth.

<!-- views: deployment -->
### Deployment and environments

| Environment | Role | Notes |
|---|---|---|
| Development | Synthetic and openly licensed data only | Separate database |
| Staging | Licensed data, restricted access | Restore drills here |
| E4 production | Platform layer for the outside view | Database roles per service |

<!-- views: all -->
### Problems and learnings

- **Self-referential fixtures** let a wrong verdict survive.
- **Non-reproducible spreadsheets** and a demo portfolio mistaken for a real one.
- **Sprawl:** many tools, renamed often; pick one pain point and execute it well.
- **The learning:** a test must reproduce an independent source, and outcome logging must start before anyone asks for it.

<!-- views: all (rows filtered by the View column) -->
### Open gaps and fixes

| View | Gap | Fix |
|---|---|---|
| product | No outcome record. | Log forecasts and run times from now on. |
| ai | Extraction accuracy unmeasured. | A labelled sample per source type. |
| architecture | The shared database is a single blast radius. | Roles, separation and restores. |
| deployment | Licence enforcement needs audit evidence. | Log every licence-gate decision. |

<!-- views: all -->
### Research foundation

Research papers first, then standards and official guidance, then practitioner sources. Each source is listed with what it underpins in this blueprint.

| Source | Type | What it underpins here | Link |
|---|---|---|---|
| Flyvbjerg, B. (2006). *From Nobel Prize to project management: Getting risks right.* Project Management Journal, 37(3), 5–15. | Peer-reviewed paper | Reference class forecasting method. | [DOI](https://doi.org/10.1177/875697280603700302) |
| Flyvbjerg, B., Holm, M. S. & Buhl, S. (2002). *Underestimating costs in public works projects: Error or lie?* Journal of the American Planning Association, 68(3), 279–295. | Peer-reviewed paper | Systematic cost underestimation in public works. | [DOI](https://doi.org/10.1080/01944360208976273) |
| Kahneman, D. & Lovallo, D. (1993). *Timid choices and bold forecasts: A cognitive perspective on risk taking.* Management Science, 39(1), 17–31. | Peer-reviewed paper | Inside view versus outside view. | [DOI](https://doi.org/10.1287/mnsc.39.1.17) |
| Efron, B. (1979). *Bootstrap methods: Another look at the jackknife.* Annals of Statistics, 7(1), 1–26. | Peer-reviewed paper | Bootstrap intervals for percentiles. | [DOI](https://doi.org/10.1214/aos/1176344552) |
| Sandve, G. K., Nekrutenko, A., Taylor, J. & Hovig, E. (2013). *Ten simple rules for reproducible computational research.* PLoS Computational Biology, 9(10), e1003285. | Peer-reviewed paper | Reproducible computation: fixed seeds, recorded inputs. | [DOI](https://doi.org/10.1371/journal.pcbi.1003285) |
| Flyvbjerg, B. *Policy and Planning for Large Infrastructure Projects: Problems, Causes, Cures* (open copy; sets out the three steps of reference class forecasting). | Preprint | Open copy setting out the three steps. | [arXiv](https://arxiv.org/abs/1303.7400) |
| W3C (2013). *PROV-O: The PROV Ontology* (W3C Recommendation for provenance records). | Standard | A standard vocabulary for provenance. | [Link](https://www.w3.org/TR/prov-o/) |
| Oxford Global Projects / University of Oxford. *Reference class forecasting report for the Edinburgh tram extension* (uplift by acceptable chance of overrun; P80 gives 57%). | Official guidance | Worked uplift by acceptable overrun risk. | [Link](https://edinburgh.gov.uk/tramstonewhaven/downloads/file/90/the-university-of-oxford-report-reference-class-forecasting) |
| Wikipedia. *Reference class forecasting* (mentions use in clinical-trial progression estimates). | Tertiary | Tertiary note on use in clinical-trial estimates. | [Link](https://en.wikipedia.org/wiki/Reference_class_forecasting) |

<!-- views: all -->
### Research pressure test

| Claim in this blueprint | Verdict | Evidence | Action taken |
|---|---|---|---|
| Accepting a 20% chance of overrun (P80) required a 57% uplift in the Edinburgh review. | Supported | Oxford Global Projects / University of Oxford, Reference class forecasting report for the Edinburgh tram extension [Link](https://edinburgh.gov.uk/tramstonewhaven/downloads/file/90/the-university-of-oxford-report-reference-class-forecasting) | Kept. |
| The class must be broad enough to be meaningful and narrow enough to be comparable. | Supported | Flyvbjerg, B, Policy and Planning for Large Infrastructure Projects: Problems, Causes, Cures [arXiv](https://arxiv.org/abs/1303.7400) | Kept. |
| The method has been used for clinical-trial progression. | Weakly sourced | Wikipedia, Reference class forecasting [Link](https://en.wikipedia.org/wiki/Reference_class_forecasting) | Reworded to 'reportedly'; replace with a primary source or remove before publishing. |

