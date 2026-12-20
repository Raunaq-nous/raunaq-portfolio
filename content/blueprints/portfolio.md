---
slug: "portfolio"
title: "Portfolio Dashboard"
order: 5
headline: "Shows which projects in a portfolio are slipping, why, and who owns the fix, with every number computed from records and never typed in."
overview:
  "Problem": "\"Watermelon reporting\": green outside, red inside"
  "Users": "Portfolio leaders, project leads, finance"
  "Maths": "Earned value management (comparing work done with plan and spend); sum-then-divide aggregation"
  "Stack": "React web app on serverless (code run per request by the host, with no server to manage) hosting; reconciliation suite; health-check route"
  "Runs in": "E3 now; E4 with data connectors next"
  "Maturity": "L1 (illustrative anonymised data)"
---
## 5. Portfolio Dashboard {#portfolio}

> **Headline:** Shows which projects in a portfolio are slipping, why, and who owns the fix, with every number computed from records and never typed in.

| | |
|---|---|
| Problem | "Watermelon reporting": green outside, red inside |
| Users | Portfolio leaders, project leads, finance |
| Maths | Earned value management (comparing work done with plan and spend); sum-then-divide aggregation |
| Stack | React web app on serverless (code run per request by the host, with no server to manage) hosting; reconciliation suite; health-check route |
| Runs in | E3 now; E4 with data connectors next |
| Maturity | L1 (illustrative anonymised data) |

<!-- views: product -->
### The problem

Portfolio status is usually self-reported, rolled up by hand and computed with inconsistent formulas, so it looks green until it suddenly turns red. AI assistants add a new risk: fluent narration of numbers nobody computed. The general problem is trustworthy portfolio performance, and it applies to project offices, product portfolios, IT programmes, research pipelines, transformation offices and grant portfolios.

<!-- views: product -->
### Product design

- **Job to be done:** see where performance slips, why, and who owns the fix, before the steering meeting.
- **Journey:** portfolio view → drill to project → drill to work package (for example, a portfolio schedule index of 0.924 down to one package at 0.188) → linked issues → actions → decisions waiting (a risk-to-decision loop) → ask the assistant.
- **Features:** computed earned value; drill-down; issue–action–decision links that require evidence (one review removed three unsupported links); an assistant that narrates only computed numbers; a health check.
- **Pilot measures:** reporting hours removed, days earlier that slippage is flagged, and decisions closed within their deadline.
- **Principles:** no typed headlines; two independent routes to every number.

<!-- views: architecture -->
### Architecture

**Data pipeline.**

1. **Extract** from the schedule system, cost system and risk and issue log.
2. **Stage and validate** with schemas (expected columns, types and ranges).
3. **Normalise:** map work breakdown codes, currencies and periods.
4. **Build fact tables:** planned value, earned value and actual cost by package and period.
5. **Metrics layer:** each metric defined once, sums computed before ratios.
6. **Reconcile:** a suite fails if any total disagrees with its detail.
7. **Serve** through an API (the interface other software calls) to the interface. The assistant calls metric functions and cites metric IDs; it never writes numbers freely.

**Stack.** React on serverless hosting; illustrative anonymised data for now. *Recommended for production:* PostgreSQL or a warehouse with a semantic layer (one governed definition per metric), scheduled extracts and single sign-on (one company login for every app).

**The maths.** Earned value management (comparing what was planned, what was earned and what was spent, in one unit):

```text
SV = EV − PV        CV = EV − AC
SPI = EV / PV       CPI = EV / AC
EAC = BAC / CPI     TCPI = (BAC − EV) / (BAC − AC)
```

*Aggregate by summing first.* Project A has PV 100 and EV 50 (SPI 0.5); project B has PV 1,000 and EV 1,000 (SPI 1.0). The average of the indices is 0.75, but the portfolio is earning 1,050 of 1,100 planned, an SPI of 0.955. Sum, then divide, so big projects weigh what they should. (Equivalently, the portfolio SPI is the PV-weighted mean of the project SPIs.)

*A known limit of SPI.* Earned value converges on planned value at completion, so SPI drifts back to 1.0 late in a project even when it finishes late. Research comparing duration forecasts favours earned schedule for this: SPI(t) = ES ÷ AT, where ES is the time at which today's earned value was planned and AT is the actual time elapsed. *Add:* show SPI(t) beside SPI, especially for projects in their final third.

*Audit what a formula can express.* The prototype's schedule index was a red-amber-green score rescaled as 0.70 + 0.29 × score. With a score capped at 1, the index tops out at 0.99, so no project could ever show as ahead.

*Signed exposure.* Value at risk equals the sum of issue exposures, with opportunities signed negative. The typed headline said $516M where the issues summed to $1,071M, a severe-risk count said 70 where the true count was 11, and a $3.6M opportunity had been counted as a risk.

<!-- views: ai product -->
### How it improves

Questions the assistant cannot answer are logged as candidate metrics.

<!-- views: ai architecture -->
### How to build it

- **Spec:** a metric contract (name, formula, grain, allowed range, owner) before any screen. A partner's meeting transcript became seven asks; an audit showed most were wiring existing data.
- **Harness:** the reconciliation suite runs on every change, by the builder itself; plan before every change; numbers reported back after.
- **Loop:** plan → change → reconcile → browser check → visual diff.
- **Factory:** demo data generated from a fixed reporting date.

<!-- views: ai architecture deployment -->
### Testing

| Layer | Exact test | Method | Status |
|---|---|---|---|
| Numbers | Every headline equals the sum of its records; independent recount (for example CPI 0.906) | Reconciliation suite | Done |
| Behaviour | Every screen loads with zero console errors | Headless browser | Done |
| Visuals | 89 screen states, light and dark, desktop and phone, compared byte for byte | Visual regression | Done |
| Deployment | Live link opened signed out, as a viewer and on a second device | Smoke test (a quick check that the main paths work) | Done |
| AI | Health check plus known-answer questions | Probe | Done, but two or three questions are not an evaluation |
| Aggregation | Unequal projects: portfolio ratio equals ratio of sums | Property test (generated inputs that try to break a stated rule) | Add |
| Range | An ahead-of-plan project must show SPI above 1 | Boundary test | Add |
| Time | Clock frozen in every test | Deterministic (same input, same output, every time) tests | Add, after countdowns from today's date failed weeks later |
| Assistant | 50 real questions graded by a domain expert | LLM evaluation | Add |
| Data quality | Extracts: required fields, ranges, unique keys | Data validation tests | Add |

<!-- views: ai deployment -->
### Security hardening

- **AI on a personal account** (the first prototype): moved to the approved gateway (a single controlled route for all model calls); no personal keys in any tool.
<!-- visibility: internal id=portfolio-1 -->
<!-- /visibility -->
<!-- visibility: internal id=portfolio-2 -->
<!-- /visibility -->
- **Settings scoped to the wrong environment:** an environment checklist, then redeploy.
- **Prompts and notes in git history:** purged.
- **Prompt injection (hidden instructions in content the model reads) via issue text (LLM01):** free-text fields are data; the assistant's output renders as text (LLM10).
- **Access:** single sign-on; *Add* row-level security (database rules limiting which rows each user sees) per portfolio or client.

<!-- views: deployment -->
### Deployment and environments

| Environment | Role | Notes |
|---|---|---|
| E3 serverless | Demo and pilot | Preview links per change |
| E4 enterprise tenant | Production with client data | Connectors, single sign-on, approved gateway |
| Non-hosted fallback | Demos | A local build in case hosting or AI access fails |

Moving hosts left residue: 238 lockfile (the file that pins exact dependency versions) entries pointing at a builder platform's private package mirror, a 177 MB demo folder and prompts in history. The approved gateway's firewall rejected the host (403). A health-check route split "failed to generate" into firewall, rejected key or missing model, which made the outage fixable.

<!-- views: all -->
### Problems and learnings

- **Apparent success.** Typed totals, a capped index and dead code reported as live all looked finished.
- **Date-dependent tests** failed weeks later.
- **The learning:** make every number computable, audit what each formula can express, and treat praise as weaker evidence than commitment.

<!-- views: all (rows filtered by the View column) -->
### Open gaps and fixes

| View | Gap | Fix |
|---|---|---|
| product | No pilot user. | Two systems, one client, three measures. |
| ai | No assistant evaluation set. | 50 graded questions, repeated on every model change. |
| architecture | Metric definitions live in code. | A semantic layer with one tested definition per metric. |
| deployment | No security review and a mocked AI runtime. | Security review and a live AI test in staging. |

<!-- views: all -->
### Research foundation

Research papers first, then standards and official guidance, then practitioner sources. Each source is listed with what it underpins in this blueprint.

| Source | Type | What it underpins here | Link |
|---|---|---|---|
| Vandevoorde, S. & Vanhoucke, M. (2006). *A comparison of different project duration forecasting methods using earned value metrics.* International Journal of Project Management, 24(4), 289–302. | Peer-reviewed paper | SPI drifts to 1.0 late in a project; earned schedule forecasts duration better. | [Link](https://repository.vlerick.com/handle/20.500.12127/1839) · [Open copy](http://wps-feb.ugent.be/Papers/wp_05_312.pdf) |
| Simpson, E. H. (1951). *The interpretation of interaction in contingency tables.* JRSS Series B, 13(2), 238–241. | Peer-reviewed paper | Aggregation can reverse conclusions; compute ratios from sums. | [DOI](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x) |
| Schick, T. et al. (2023). *Toolformer: Language models can teach themselves to use tools.* NeurIPS 2023. | Peer-reviewed paper | Models calling tools for facts instead of generating them. | [arXiv](https://arxiv.org/abs/2302.04761) |
| Ji, Z. et al. (2023). *Survey of hallucination in natural language generation.* ACM Computing Surveys, 55(12). | Peer-reviewed paper | Why an assistant must not narrate numbers it did not compute. | [DOI](https://doi.org/10.1145/3571730) |
| US Department of Energy (2017). *EVMS Gold Card* (EV, PV, AC, SPI, CPI, EAC, TCPI definitions). | Official guidance | Earned value definitions and formulas. | [Link](https://www.energy.gov/sites/prod/files/2018/11/f57/DOE%20EVMS%20Gold%20Card%2020170920.pdf) |
| US GAO (2020). *Cost Estimating and Assessment Guide* (GAO-20-195G). | Official guidance | Government best practice for cost estimates and earned value management. | [Link](https://www.gao.gov/products/gao-20-195g) |
| Project Management Institute (2026). *Earned Value Management: A Guide to Reading the Numbers.* | Practitioner | Plain-language reading of the indices. | [Link](https://www.pmi.org/blog/earned-value-management) |

<!-- views: all -->
### Research pressure test

| Claim in this blueprint | Verdict | Evidence | Action taken |
|---|---|---|---|
| Average of indices 0.75 vs portfolio SPI 0.955 in the worked example. | Supported | Recomputed or internal record | Recomputed: 1,050 ÷ 1,100 = 0.955. Equivalently, the portfolio SPI is the PV-weighted mean of project SPIs. |
| 0.70 + 0.29 × score caps at 0.99. | Supported | Recomputed or internal record | Recomputed. |
| SPI shows schedule performance throughout the project. | Corrected | Vandevoorde & Vanhoucke (2006) [Link](https://repository.vlerick.com/handle/20.500.12127/1839) | Added a known-limit note and an Add: show SPI(t) from earned schedule beside SPI, especially late in a project. |

