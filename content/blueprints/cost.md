---
slug: "cost"
title: "Cost Modeler"
order: 14
headline: "Builds should-cost models where every number traces to an input tagged by origin (observed, derived, assumed or invented), so a scenario cannot pass on made-up data."
overview:
  "Problem": "Estimates are opaque spreadsheets whose assumptions hide"
  "Users": "Cost engineers, procurement, bid teams, finance"
  "Maths": "Bottom-up and parametric estimating, power-sizing, learning curves, escalation, contingency"
  "Stack": "32 pure-function engines; workbook parity checks; a catalogue with an honest status scale"
  "Runs in": "E4; E0 for confidential supplier data"
  "Maturity": "Arithmetic proven; forecasts never back-tested (checking forecasts against what actually happened); pilot criteria unwritten"
---
## 14. Cost Modeler {#cost}

> **Headline:** Builds should-cost models where every number traces to an input tagged by origin (observed, derived, assumed or invented), so a scenario cannot pass on made-up data.

| | |
|---|---|
| Problem | Estimates are opaque spreadsheets whose assumptions hide |
| Users | Cost engineers, procurement, bid teams, finance |
| Maths | Bottom-up and parametric estimating, power-sizing, learning curves, escalation, contingency |
| Stack | 32 pure-function engines; workbook parity checks; a catalogue with an honest status scale |
| Runs in | E4; E0 for confidential supplier data |
| Maturity | Arithmetic proven; forecasts never back-tested (checking forecasts against what actually happened); pilot criteria unwritten |

<!-- views: product -->
### The problem

Cost estimates for procurement negotiations, product costing, bids and budgets usually live in spreadsheets where nobody can trace a number to its source, and assumptions hide in cells. AI makes this worse in a specific way: help on tasks beyond its competence produces answers that are more coherent and persuasive even when wrong. The general problem is a traceable should-cost model (what something ought to cost, built from its drivers).

<!-- views: product -->
### Product design

- **Journey:** define the item and scope → choose a method (bottom-up, parametric or analogy) → enter inputs, each tagged by origin → engines compute → ranges and contingency → a traceability view → export.
- **Trait scoring:** a model proposes scores for cost-relevant traits (for example complexity); a person confirms; confirmed scores become evaluation data.
- **Catalogue honesty:** each tool's status is signed off only by its owner, because statuses described by inference were wrong. In a catalogue, every description is a product claim.
- **Pilot criteria still missing:** a named job, a target metric and a data path.

<!-- views: architecture -->
### Architecture

**Data pipeline.**

1. **Inputs:** supplier quotes, rates, quantities, indices.
2. **Origin tagging:** observed, derived, assumed or invented, with a date.
3. **Validation:** units and ranges.
4. **Engines:** pure functions, so the same inputs always give the same outputs.
5. **Aggregation,** then **risk simulation,** then **outputs** (workbooks and documents) with a lineage graph linking every output to its inputs.

**Stack.** A library of 32 pure-function engines; documents checked by reopening and re-saving and by cell-by-cell comparison with the source workbook; database migrations written and applied by hand; the shared store is read-only to this tool.

**The maths.**

```text
Bottom-up:     C = Σ_i q_i · u_i · L · E(t)        quantity × unit rate × location factor × escalation
Parametric:    C = a · X^b                          a cost estimating relationship fitted on history
Power-sizing:  C2 = C1 · (Q2 / Q1)^x                x < 1 means economies of scale (≈ 0.6 is a common rule of thumb)
Learning:      Y_n = Y_1 · n^b,  b = log2(progress ratio)    a 90% progress ratio gives b ≈ −0.152
Contingency:   P50 and P80 of a Monte Carlo over uncertain inputs
```

Empirical exponents vary by technology (one review of power-plant studies found roughly 0.7–0.9 for coal and 0.4–0.6 for nuclear units), so fit x for each category rather than defaulting to 0.6. Bring past costs to today with a cost index before power-sizing. Parametric models look backward and are only as good as their database; good practice uses bottom-up as the primary estimate with parametric and analogy estimates as cross-checks. Concentrate should-cost effort on the roughly 20% of parts that carry 80% of the cost.

<!-- views: ai -->
### Where AI sits

Trait proposals and document reading; every AI-originated input is tagged and must be confirmed.

<!-- views: ai product -->
### How it improves

Confirmed trait scores and, later, actual costs become calibration data for the parametric relationships.

<!-- views: ai architecture -->
### How to build it

- **Spec:** acceptance tests first; overnight builds were driven by them, with progress files that survive context compaction.
- **Non-interference rules:** migrations by hand only; the shared store is read-only; a test fails if any new code writes to it.
- **Provenance (where something came from and how it was made) rule:** every catalogue line and every research fact carries a source and a date, because facts decay.

<!-- views: ai architecture deployment -->
### Testing

| Layer | Exact test | Method | Status |
|---|---|---|---|
| Engines | Outputs match the reference workbook exactly | Differential (workbook parity) | Done |
| Documents | Reopen, re-save and cell-by-cell comparison | Artifact tests | Done |
| Scenario | 167 tests passed on a scenario resting on invented inputs | Unit and integration | Done, which exposed the gap |
| Origin | No output depends on an invented input without a visible flag | Lineage property test (generated inputs that try to break a stated rule) | Add |
| Monotonicity | More quantity never lowers cost; learning-curve costs fall with volume | Property tests | Add |
| Back-test | Estimates against actual costs | Historical validation | Add |
| Expert | A domain expert tries to break the output before any client sees it | Red-team (people whose job is to break it) review | Add |

<!-- views: ai deployment -->
### Security hardening

- **Supplier quotes are commercially sensitive:** classify, restrict access by engagement, encrypt at rest.
- **Spreadsheet formula injection** (cells beginning with =, +, − or @ that run when opened): escape on export.
- **Shared store protection:** read-only credentials and a test that fails on any write.
- **Provenance of AI inputs (LLM07 Misinformation):** invented values can't hide, because the lineage view shows their tags.

<!-- views: deployment -->
### Deployment and environments

| Environment | Role | Notes |
|---|---|---|
| Build sessions | Overnight builds | Could push only to their own branch and see one repository; pre-existing type errors blocked end-to-end (through the whole flow, as a user would) tests |
| E4 | Team use | Engines as a versioned library |
| E0 | Confidential supplier data | Local only |

<!-- views: all -->
### Problems and learnings

- **Tests check arithmetic, not judgment:** a scenario passed 167 tests while resting on inputs invented to fill gaps.
- **Descriptions are claims:** stack and status descriptions inferred rather than read were wrong.
- **The learning:** inputs must carry their origin, and only the owner signs off a status.

<!-- views: all (rows filtered by the View column) -->
### Open gaps and fixes

| View | Gap | Fix |
|---|---|---|
| product | No pilot criteria. | One named job, one metric, one data path. |
| ai | Trait proposals unevaluated. | Agreement between proposals and confirmations, tracked. |
| architecture | Lineage exists in principle. | An origin-tag property test on every output. |
| deployment | No back-test. | Collect actual costs from the first pilot. |

<!-- views: all -->
### Research foundation

Research papers first, then standards and official guidance, then practitioner sources. Each source is listed with what it underpins in this blueprint.

| Source | Type | What it underpins here | Link |
|---|---|---|---|
| Wright, T. P. (1936). *Factors affecting the cost of airplanes.* Journal of the Aeronautical Sciences, 3(4), 122–128. | Peer-reviewed paper | Learning curve: cost falls by a constant share per doubling. | [DOI](https://doi.org/10.2514/8.155) |
| Nagy, B., Farmer, J. D., Bui, Q. M. & Trancik, J. E. (2013). *Statistical basis for predicting technological progress.* PLoS ONE, 8(2), e52669. | Peer-reviewed paper | Wright's law forecasts technology costs well across many technologies. | [DOI](https://doi.org/10.1371/journal.pone.0052669) |
| Tribe, M. A. & Alpine, R. L. W. (1986). *Scale economies and the "0.6 rule".* Engineering Costs and Production Economics, 10, 271–278. | Peer-reviewed paper | Empirical test of the 0.6 rule. | [DOI](https://doi.org/10.1016/0167-188X(86)90053-4) |
| *Advances in Operations Research* (2013), article 584762: Wright-curve learning used for should-cost negotiation; focus should-cost on the 20% of parts carrying 80% of cost. | Peer-reviewed paper | Learning curves in should-cost negotiation; 80/20 focus. | [Link](https://emis.univie.ac.at/journals/HOA/AOR/Volume2013/584762.pdf) |
| Way, R., Lafond, F., Lillo, F., Panchenko, V. & Farmer, J. D. *Wright meets Markowitz: How standard portfolio theory changes when assets are technologies following experience curves* (defines Wright exponent, progress ratio and learning rate). | Preprint | Definitions of the Wright exponent, progress ratio and learning rate. | [arXiv](https://arxiv.org/abs/1705.03423) |
| Dell'Acqua, F. et al. (2023). *Navigating the jagged technological frontier: Field experimental evidence of the effects of AI on knowledge worker productivity and quality.* HBS Working Paper 24-013. | Preprint | AI help outside its frontier lowers correctness. | [Link](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4573321) |
| Phung, D. L. (Oak Ridge National Laboratory). *Theory and evidence for using the economy-of-scale law in power plant economics* (exponents roughly 0.7–0.9 coal, 0.4–0.6 nuclear). | Technical report | Scaling exponents vary by technology. | [Link](https://www.osti.gov/biblio/6304295) |
| Stahl, H. P. & Henrichs, T. *Towards a multi-variable parametric cost model for ground and space telescopes* (NASA; parametric models are backward-looking and only as good as their database). | Technical report | Parametric models are backward-looking and depend on their database. | [Link](https://ntrs.nasa.gov/api/citations/20160011732/downloads/20160011732.pdf) |
| OWASP. *CSV Injection.* | Standard | Formula injection in exported spreadsheets. | [Link](https://owasp.org/www-community/attacks/CSV_Injection) |
| US GAO (2020). *Cost Estimating and Assessment Guide* (GAO-20-195G). | Official guidance | Characteristics of a reliable estimate. | [Link](https://www.gao.gov/products/gao-20-195g) |
| NASA Software Engineering Handbook. *Cost estimate requirements* (bottom-up primary estimate with model and analogy cross-checks). | Official guidance | Bottom-up primary estimate with cross-checks. | [Link](https://swehb.nasa.gov/x/kg77) |
| NPTEL, IIT. *Cost estimating: parametric estimate* (power-sizing exponent; update costs with an index before scaling). | Practitioner | Power-sizing mechanics. | [Link](https://archive.nptel.ac.in/content/storage2/courses/105103023/module5/lec4/2.html) |

<!-- views: all -->
### Research pressure test

| Claim in this blueprint | Verdict | Evidence | Action taken |
|---|---|---|---|
| x ≈ 0.6 is a common rule of thumb. | Supported, with a caveat | Tribe & Alpine (1986) [DOI](https://doi.org/10.1016/0167-188X(86)90053-4); Phung, D, Theory and evidence for using the economy-of-scale law in power plant economics [Link](https://www.osti.gov/biblio/6304295) | Added: exponents range roughly 0.4–0.9 by technology; fit per category. |
| A 90% progress ratio gives b ≈ −0.152. | Supported | Way, R, Wright meets Markowitz: How standard portfolio theory changes when assets are technologies following experience curves [arXiv](https://arxiv.org/abs/1705.03423) | Recomputed: log2(0.9) = −0.152. |
| Concentrate should-cost on the 20% of parts carrying 80% of cost. | Heuristic from one paper | *Advances in Operations Research* (2013) [Link](https://emis.univie.ac.at/journals/HOA/AOR/Volume2013/584762.pdf) | Labelled as a heuristic. |

