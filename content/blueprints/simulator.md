---
slug: "simulator"
title: "Future Probability Simulator"
order: 10
headline: "Turns a plan and its list of risks into the odds of every finish date and budget, after first checking that the plan is fit to forecast, so decisions use a P50 and a P90 (percentiles: a P90 date has a 90% chance of being met) instead of one hopeful date."
overview:
  "Problem": "Single-point dates ignore uncertainty, parallel paths and risks"
  "Users": "Project controls, sponsors, investment committees"
  "Maths": "Critical path method, Monte Carlo (re-running a model thousands of times with random draws), risk drivers, merge bias, calibration"
  "Stack": "Python (FastAPI) and React; managed PostgreSQL with token login; private networking"
  "Runs in": "E4 enterprise cloud; E0 laptop version for client data on-machine"
  "Maturity": "Deployed with L2 gates still open; client data blocked until four gaps close"
---
## 10. Future Probability Simulator {#simulator}

> **Headline:** Turns a plan and its list of risks into the odds of every finish date and budget, after first checking that the plan is fit to forecast, so decisions use a P50 and a P90 (percentiles: a P90 date has a 90% chance of being met) instead of one hopeful date.

| | |
|---|---|
| Problem | Single-point dates ignore uncertainty, parallel paths and risks |
| Users | Project controls, sponsors, investment committees |
| Maths | Critical path method, Monte Carlo (re-running a model thousands of times with random draws), risk drivers, merge bias, calibration |
| Stack | Python (FastAPI) and React; managed PostgreSQL with token login; private networking |
| Runs in | E4 enterprise cloud; E0 laptop version for client data on-machine |
| Maturity | Deployed with L2 gates still open; client data blocked until four gaps close |

<!-- views: product -->
### The problem

Plans promise single dates. Uncertain durations, discrete risks and parallel paths make that date unlikely, and a workshop-based schedule risk analysis traditionally takes about four weeks and 30–50 people. Worse, Monte Carlo on a badly built schedule produces a confident wrong answer. The general problem is probabilistic forecasting of when a plan finishes and what it costs. It applies to product launches, software releases, clinical trials, construction, M&A integration, events and regulatory submissions.

<!-- views: product -->
### Product design

- **Journey:** import the schedule → quality gate (14 checks) → link the risk register → simulate thousands of times → read P50 and P90 dates and costs, the criticality index and the main drivers → set contingency → after the decision, track schedule and cost performance → recalibrate.
- **Features:** a calculation trace behind every figure; before- and after-decision views in one tool; the inside view (this plan's risks) joined to the outside view (the Benchmark Library).
- **Metrics:** hours per analysis against the four-week baseline, decisions changed, upload-to-readout time, and forecast coverage (how often actual outcomes land inside the stated range).
- **Demo honesty:** artefacts of synthetic data are flagged, not hidden (for example, identical headline totals across demo cases that share one risk register).

<!-- views: architecture -->
### Architecture

**Data pipeline.**

1. **Import** from scheduling-tool exports or spreadsheets; parse activities, logic links, calendars and durations (a 5,232-activity demo schedule runs end to end).
2. **Quality gate** before any forecast.
3. **Map risks:** probability, impact range and linked activities, or a risk driver applied to many activities.
4. **Simulate,** then **store results** with seeds (a fixed random starting point, so runs repeat exactly).
5. **Report** to PowerPoint and PDF through the office suite.
6. **Track** earned value (comparing work done with plan and spend) after the decision.

**Stack.** Python FastAPI back end; React front end; managed PostgreSQL with sign-in by an identity-platform token instead of a password; Azure App Service with a private endpoint (a private network address for a cloud service); infrastructure templates; CI/CD (an automated build, test and deploy pipeline) deploying with OIDC (short-lived federated tokens instead of stored secrets); LibreOffice for exports; AI only through the approved gateway (a single controlled route for all model calls), for narration.

**The maths.**

*Critical path method* (the longest dependency chain sets the finish):

```text
forward pass:  ES_j = max over predecessors i of EF_i ;   EF_j = ES_j + d_j
backward pass: LF_j = min over successors s of LS_s ;     LS_j = LF_j − d_j
total float_j = LS_j − ES_j        zero float = on the critical path
```

*Monte Carlo* (re-running the plan thousands of times with random draws). Each iteration samples every duration from a three-point distribution (minimum, most likely, maximum; the PERT mean is (a + 4m + b)/6), switches each risk on with its probability, applies risk drivers (one factor scaling all linked activities, which creates realistic correlation), recomputes the critical path and records the finish date and cost. The outputs are:

```text
P50, P80, P90 = percentiles of simulated finish dates and costs
criticality index_j = share of iterations in which activity j was critical
precision of a percentile estimate ≈ √(p(1−p)/n) / f(x_p)     run until P90 moves less than a set tolerance
```

*Merge bias* (risk piles up where parallel paths join). In Hulett's example, three identical parallel paths give a CPM duration of 17 days, a PERT estimate of 21 and a simulated mean of 24. The single-path PERT method understates risk in any real network; simulation is needed.

*Units.* Converting months to days with 21 working days instead of about 30.4 calendar days was a real bug in risk fixtures. Every duration carries its calendar.

*Calibration.* Across closed projects, about 90% of actual finishes should fall at or before their P90. A PIT histogram (where each actual fell within its forecast distribution) shows a U shape when ranges are too narrow and a hump when too wide.

*Schedule quality gate* (the common 14-point assessment): missing logic ≤ 5%; leads 0%; lags ≤ 5%; finish-to-start links ≥ 90%; hard constraints ≤ 5%; high float (over 44 working days) ≤ 5%; negative float 0%; high duration (over 44 working days) ≤ 5%; invalid dates 0%; resources assigned; missed tasks ≤ 5%; critical path test passes; critical path length index ≥ 0.95; baseline execution index ≥ 0.95.

<!-- views: ai -->
### Where AI sits

Narration of computed results through the approved gateway; never the simulation.

<!-- views: ai product -->
### How it improves

Comparing forecasts with outcomes recalibrates distributions and driver ranges. A methodology question stays open: alignment with the risk-driver recommended practice (risks applied through the critical-path network to a cost-loaded schedule).

<!-- views: ai architecture -->
### How to build it

- **Audit before change:** read the whole codebase map before any edit; every change returns a verification receipt.
- **Structural fences:** the builder never holds production credentials, and deploys happen only through the pipeline.
- **Maturity gates:** L1 to L4 as defined above, with four named gaps blocking client data (G1 ownership and roles, G2 one identity system, G3 the AI gateway, G4 retention).
- **Loop:** read the change preview and the resolved values, pull logs before theorising, use synthetic data with known answers, verify independently, then human review.

<!-- views: ai architecture deployment -->
### Testing

| Layer | Exact test | Method | Status |
|---|---|---|---|
| <!-- visibility: internal id=simulator-1 --><!-- /visibility --> | | | |
| <!-- visibility: internal id=simulator-2 --><!-- /visibility --> | | | |
| Pre-push | 82-check push guard; checksum-verified secret scanning | Gates | Done |
| Media | Every narration phrase matched to its frame; text recognition over every frame | Independent verification | Done |
| Determinism | Same seed gives the same percentiles | Seeded replay | Add |
| Known answers | Single path matches the analytical result; three parallel paths reproduce merge bias | Analytical tests | Add |
| Relations | Scaling all durations by k scales every percentile by k; adding a risk never lowers P90 | Metamorphic tests (checking how outputs must change when inputs change) | Add |
| Convergence | P90 stable across batches of iterations | Statistical test | Add |
| Authorisation | Every route by role; no cross-tenant reads | Authorisation matrix and tenancy test | Add |
| Production | Every feature exercised after deploy (PowerPoint export failed only in production) | Smoke test (a quick check that the main paths work) | Add |
| Back-test (checking forecasts against what actually happened) | P90 coverage and PIT on closed projects | Calibration study | Add |

<!-- views: ai deployment -->
### Security hardening

<!-- visibility: internal id=simulator-3 -->
<!-- /visibility -->

<!-- views: deployment -->
### Deployment and environments

| Environment | Role | Notes |
|---|---|---|
| E4 enterprise cloud | Production | App Service, private endpoint, single sign-on (one company login for every app) with assignment required, OIDC deploys, token login to the database |
| Staging | Missing | Required for L4, with alerting |
| E0 laptop | Client data on the machine | A local version already runs |
| E6 air-gapped | *Add* | For regulated clients; open-weight model or no AI |

<!-- visibility: internal id=simulator-4 -->
<!-- /visibility -->

<!-- views: all -->
### Problems and learnings

- **Values silently transformed:** check every value as stored or rendered, not as intended.
- **Dependencies:** a recommendation to remove LibreOffice was withdrawn on finding that PDF export depends on it. Map dependencies before hardening.
<!-- visibility: internal id=simulator-5 -->
<!-- /visibility -->
- **The learning:** read firewall and policy as the specification before building, and fence AI builders structurally.

<!-- views: all (rows filtered by the View column) -->
### Open gaps and fixes

| View | Gap | Fix |
|---|---|---|
| product | The value is speed (seconds against weeks), but decisions changed are unmeasured. | Log decisions per analysis. |
| ai | The assistant was never evaluated. | 20–50 graded answers per change. |
| architecture | No back-test of P90. | Calibration study on closed projects. |
| deployment | No staging or alerting. | Both before L4. |

<!-- views: all -->
### Research foundation

Research papers first, then standards and official guidance, then practitioner sources. Each source is listed with what it underpins in this blueprint.

| Source | Type | What it underpins here | Link |
|---|---|---|---|
| Kelley, J. E. & Walker, M. R. (1959). *Critical-path planning and scheduling.* Eastern Joint IRE–AIEE–ACM Computer Conference. | Peer-reviewed paper | Origin of the critical path method. | [DOI](https://doi.org/10.1145/1460299.1460318) |
| Kelley, J. E. (1961). *Critical-path planning and scheduling: Mathematical basis.* Operations Research, 9(3), 296–320. | Peer-reviewed paper | Mathematical basis of CPM and the time–cost trade-off. | [DOI](https://doi.org/10.1287/opre.9.3.296) |
| Malcolm, D. G., Roseboom, J. H., Clark, C. E. & Fazar, W. (1959). *Application of a technique for research and development program evaluation* (PERT). Operations Research, 7(5), 646–669. | Peer-reviewed paper | PERT and its three-point estimates. | [DOI](https://doi.org/10.1287/opre.7.5.646) |
| Van Slyke, R. M. (1963). *Monte Carlo methods and the PERT problem.* Operations Research, 11(5), 839–860. | Peer-reviewed paper | Monte Carlo for project networks. | [DOI](https://doi.org/10.1287/opre.11.5.839) |
| Clark, C. E. (1961). *The greatest of a finite set of random variables.* Operations Research, 9(2), 145–162. | Peer-reviewed paper | The maximum of random variables, the mathematics of merge bias. | [DOI](https://doi.org/10.1287/opre.9.2.145) |
| MacCrimmon, K. R. & Ryavec, C. A. (1964). *An analytical study of the PERT assumptions.* Operations Research, 12(1), 16–37. | Peer-reviewed paper | Why PERT is biased optimistic in multi-path networks. | [DOI](https://doi.org/10.1287/opre.12.1.16) |
| Iman, R. L. & Conover, W. J. (1982). *A distribution-free approach to inducing rank correlation among input variables.* Communications in Statistics – Simulation and Computation, 11(3), 311–334. | Peer-reviewed paper | Inducing correlation between sampled inputs. | [DOI](https://doi.org/10.1080/03610918208812265) |
| Gneiting, T., Balabdaoui, F. & Raftery, A. E. (2007). *Probabilistic forecasts, calibration and sharpness.* JRSS Series B, 69(2), 243–268. | Peer-reviewed paper | Calibration and sharpness; PIT histograms. | [DOI](https://doi.org/10.1111/j.1467-9868.2007.00587.x) |
| Kanewala, U. & Bieman, J. M. (2014). *Testing scientific software: A systematic literature review.* Information and Software Technology, 56(10), 1219–1232. | Peer-reviewed paper | Testing scientific and simulation software without a full oracle. | [DOI](https://doi.org/10.1016/j.infsof.2014.05.006) |
| Chen, T. Y. et al. (2018). *Metamorphic testing: A review of challenges and opportunities.* ACM Computing Surveys, 51(1). | Peer-reviewed paper | Metamorphic relations for simulations (scaling durations, adding risks). | [DOI](https://doi.org/10.1145/3143561) |
| ISARC 2019, Paper 212 (International Symposium on Automation and Robotics in Construction): schedule-quality metrics with the 14-point thresholds. | Peer-reviewed paper | Schedule-quality metrics with the 14-point thresholds. | [Link](https://www.iaarc.org/publications/fulltext/ISARC_2019_Paper_212.pdf) |
| Pearce, H. et al. (2022). *Asleep at the keyboard? Assessing the security of GitHub Copilot's code contributions.* IEEE S&P 2022. | Peer-reviewed paper | Why model-written code needs security review. | [arXiv](https://arxiv.org/abs/2108.09293) |
| Perry, N., Srivastava, M., Kumar, D. & Boneh, D. (2023). *Do users write more insecure code with AI assistants?* ACM CCS 2023. | Peer-reviewed paper | Over-confidence in AI-assisted code. | [arXiv](https://arxiv.org/abs/2211.03622) |
| AACE International. *RP 57R-09: Integrated Cost and Schedule Risk Analysis using Risk Drivers and Monte Carlo Simulation of a CPM Model* (professional standard; members' library). | Standard | Risk-driver method for integrated cost and schedule risk. | Link to add |
| US Department of Energy (2015). *EVMS training snippet 5.3: schedule health metrics* (high float and high duration over 44 days, 5% thresholds). | Official guidance | Official schedule-health thresholds (44 working days, 5%). | [Link](https://www.energy.gov/sites/default/files/2015/12/f27/Snippet_5.3.pdf) |
| Hulett, D. T. (2000). *Project schedule risk analysis: Monte Carlo simulation or PERT?* PM Network, 14(2), 43–47. | Practitioner | Merge-bias example: CPM 17, PERT 21, simulated mean 24 days. | [Link](https://www.pmi.org/learning/library/project-schedule-risk-analysis-simulation-4620) |
| Hulett, D. T. & Hornbacher, K. D. (2026). *Conditioning the Schedule for Quantitative Risk Analysis.* NASA Cost and Schedule Symposium (cites AACE RP 57R-09, risk drivers). | Practitioner | Condition the schedule before simulating; risk drivers. | [Link](https://www.nasa.gov/wp-content/uploads/2026/10/66-nasa-css-presentation-27august26-hulett-associates-llc-11aug2026.pdf?emrc=be50ad) |

<!-- views: all -->
### Research pressure test

| Claim in this blueprint | Verdict | Evidence | Action taken |
|---|---|---|---|
| The 14 schedule-quality thresholds. | Supported | ISARC 2019, Paper 212 [Link](https://www.iaarc.org/publications/fulltext/ISARC_2019_Paper_212.pdf); US Department of Energy (2015) [Link](https://www.energy.gov/sites/default/files/2015/12/f27/Snippet_5.3.pdf) | Each threshold matches published values. |
| Three parallel identical paths: CPM 17, PERT 21, Monte Carlo 24 days. | Supported | Hulett (2000) [Link](https://www.pmi.org/learning/library/project-schedule-risk-analysis-simulation-4620) | Kept. |
| Monte Carlo on a broken schedule gives a confident wrong answer. | Supported | Hulett & Hornbacher (2026) [Link](https://www.nasa.gov/wp-content/uploads/2026/10/66-nasa-css-presentation-27august26-hulett-associates-llc-11aug2026.pdf?emrc=be50ad) | Kept; the quality gate stays mandatory. |
| Percentile precision ≈ √(p(1−p)/n) / f(x_p). | Supported | Recomputed or internal record | Standard asymptotic result for sample quantiles. |

