---
slug: "readiness"
title: "Readiness Checker"
order: 11
headline: "Reads a project's document set and scores how ready it is against a published standard, with a verified quote, file and page behind every rating, and keeps working when AI is switched off."
overview:
  "Problem": "Readiness reviews need consistent reading of thousands of pages, with traceable evidence"
  "Users": "Review teams, assurance functions"
  "Maths": "BM25 and hybrid retrieval, rule scoring, Cohen's kappa"
  "Stack": "Python, local-first; keyword retrieval; tiered models through a gateway (a single controlled route for all model calls); 158 traced rules"
  "Runs in": "E0 laptop (client files stay local)"
  "Maturity": "Speed and traceability proven; expert agreement not yet"
---
## 11. Readiness Checker {#readiness}

> **Headline:** Reads a project's document set and scores how ready it is against a published standard, with a verified quote, file and page behind every rating, and keeps working when AI is switched off.

| | |
|---|---|
| Problem | Readiness reviews need consistent reading of thousands of pages, with traceable evidence |
| Users | Review teams, assurance functions |
| Maths | BM25 and hybrid retrieval, rule scoring, Cohen's kappa |
| Stack | Python, local-first; keyword retrieval; tiered models through a gateway (a single controlled route for all model calls); 158 traced rules |
| Runs in | E0 laptop (client files stay local) |
| Maturity | Speed and traceability proven; expert agreement not yet |

<!-- views: product -->
### The problem

Readiness reviews (design maturity, go-live readiness, audits, regulatory submissions, due diligence, accreditation) mean reading large document sets consistently against a standard. Reviewers vary, evidence is hard to trace, and AI summaries can't be audited. The general problem is evidence-backed scoring of documents against a rubric.

<!-- views: product -->
### Product design

- **Rule set by the owner:** method first; one client's workbook is a trial, not the framework; client files are for golden datasets (expert-verified cases with known right answers) and tests only.
- **Journey:** load a document set → classify files → extract status statements → rules score each deliverable → AI reads and gives a second look → quotes verified → scorecard → expert review screen with override reasons → pack.
- **Modules:** design maturity against a published standard, cost-estimate health, and schedule quality using the Future Probability Simulator's engine unchanged.
- **Targets:** at least 70% within one level and kappa of 0.4 on three golden projects; every quote verified; a reviewed scorecard within an hour.
- **Speed today:** a 13-file project, including two 6,436-activity schedules, in about 27 seconds on a laptop.

<!-- views: architecture -->
### Architecture

**Data pipeline.**

1. **Intake:** detect file types and extract text.
2. **Chunk** documents into passages.
3. **Retrieve** passages by keyword first (BM25).
4. **Extract status statements** (for example "approved for this stage").
5. **Rules engine:** 158 rules, each traced to its source in an evidence register.
6. **AI layer:** a small model extracts, a mid-size model drafts, a large model gives a second look, each with a quote check.
7. **Roll up** scores, **review** overrides, and feed overrides back into rules and evals.

**Stack.** Python, local-first; keyword retrieval; models by role through the approved gateway; an eight-check security gate; 46 factory checks; three automated pull-request reviewers.

**The maths.**

*BM25* (a keyword relevance score that rewards rare terms and normalises for document length):

```text
score(D, Q) = Σ_q IDF(q) · f(q,D) · (k1 + 1) / ( f(q,D) + k1 · (1 − b + b · |D| / avgdl) )
```

*Hybrid retrieval* (keyword search plus embeddings, which are number vectors that capture meaning, merged by reciprocal rank fusion: score = Σ 1/(k + rank)). In Anthropic's tests, adding context to chunks cut top-20 retrieval failures from 5.7% to 3.7%, adding contextual BM25 brought it to 2.9%, and reranking (a second model reorders the top results) to 1.9%. That is the planned next step, measured on golden projects.

*Scoring.* Each deliverable gets a maturity level from the rules; readiness is a weighted roll-up of levels against the maximum. Deliverables where the rules abstain are excluded from the score and reported as coverage, so missing evidence never looks like low maturity.

*Agreement with experts* (Cohen's kappa, agreement corrected for chance):

```text
κ = (p_o − p_e) / (1 − p_e)
p_o = observed agreement,  p_e = agreement expected by chance from each rater's level frequencies
```

On the common scale, 0.21–0.40 is fair and 0.41–0.60 moderate. Our kappa is 0.09–0.15 against a 0.4 target. The bands are conventions without empirical backing, and kappa falls when one level dominates, so report a confidence interval and the confusion matrix (the table of which level each rater chose) with it. Levels are ordered, so *Add* weighted kappa (which gives partial credit for near misses) alongside within-one-level accuracy.

*Recorded results.* In the first AI round on one project, the AI beat the rules (42% against 35% exact, 90% against 74% within one level) but under-rated complete deliverables, and on cost health it matched the analyst on only 2 of 14 checks. On another project, the rules reproduced the analyst on 14 of 14.

<!-- views: ai -->
### Where AI sits

The AI reads, the rules check and score, and the tool keeps working when AI is blocked.

<!-- views: ai product -->
### How it improves

Expert override reasons feed rulebooks, prompts and evals.

<!-- views: ai architecture -->
### How to build it

- **Personal software factory:** a feature list, rules, tests and checks kept separate from the tool's code. After comparing three spec tools, the factory is spec-first and the evidence register is spec-anchored.
- **Generated tests:** seven versions each fixed one sentence pattern and broke a neighbour, until 3,214 test sentences generated from a grammar fenced the input space.
- **Loop:** pull request → three automated reviewers → merge → evals.

<!-- views: ai architecture deployment -->
### Testing

| Layer | Exact test | Method | Status |
|---|---|---|---|
| Unit and evals | 19 → 126 tests; synthetic, golden and six guard evals | Example and golden tests | Done |
| Sentence space | 3,214 sentences from a grammar | Generated test cases | Done |
| Journey | A 13-step robot-browser walk | End-to-end (through the whole flow, as a user would) | Done |
| Trace | One sentence traced end to end found three faults: a stray percentage counted as a status, a status borrowed from the next sentence, a file counted twice | Error analysis (reading real outputs to sort failures into types) | Done |
| Harness | A file passed in the wrong shape produced "None/100" | Harness self-check | Done after the failure |
| Agreement | Weighted kappa and within-one-level accuracy on three golden projects | Judge validation | Add |
| Retrieval | Recall at k on golden evidence passages | Retrieval evaluation | Add |
| Relations | Duplicating or renaming a file never changes a score | Metamorphic tests (checking how outputs must change when inputs change) | Add |

<!-- views: ai deployment -->
### Security hardening

<!-- visibility: internal id=readiness-1 -->
<!-- /visibility -->
- **Licences:** a copyleft spreadsheet reader was replaced.
- **Keys:** in a local environment file, never in the repository.
<!-- visibility: internal id=readiness-2 -->
<!-- /visibility -->
- **Prompt injection (hidden instructions in content the model reads) from documents (LLM01):** AI output reaches a score only through the rules.
- **Distribution:** an unsigned executable was blocked by the operating system, so the tool runs from Python. *Add:* a signed installer.

<!-- views: deployment -->
### Deployment and environments

| Environment | Role | Notes |
|---|---|---|
| <!-- visibility: internal id=readiness-3 --><!-- /visibility --> | | |
| Cloud sandboxes | Development | The gateway was blocked from them |
| E4 with connectors | *Add* | Five client-system connectors would make it a deployed tool, not a document-dump tool |

Rehearse every installation step on the target machine type: language installs, launchers and synced folders all failed differently there.

<!-- views: all -->
### Problems and learnings

- **Wrong vocabulary:** the rubric used a phrase meaning "released for execution" where the standard meant "approved for this stage", so complete work was under-rated. Write rules and prompts in the standard's own words.
- **Whack-a-mole** until generated cases.
- **The learning:** generated cases plus rules that abstain end whack-a-mole; error analysis on real output beats more invented cases.

<!-- views: all (rows filtered by the View column) -->
### Open gaps and fixes

| View | Gap | Fix |
|---|---|---|
| product | Expert agreement below target. | Three golden projects with a named domain expert. |
| ai | The AI was measured once, on one project. | Weighted kappa per release. |
| architecture | Keyword-only retrieval. | Hybrid retrieval with reranking, measured. |
| deployment | The gateway is refused from the laptop. | Diagnose who refused and why; never bypass. |

<!-- views: all -->
### Research foundation

Research papers first, then standards and official guidance, then practitioner sources. Each source is listed with what it underpins in this blueprint.

| Source | Type | What it underpins here | Link |
|---|---|---|---|
| Robertson, S. & Zaragoza, H. (2009). *The probabilistic relevance framework: BM25 and beyond.* Foundations and Trends in Information Retrieval, 3(4), 333–389. | Peer-reviewed paper | BM25 keyword scoring. | [DOI](https://doi.org/10.1561/1500000019) |
| Cormack, G. V., Clarke, C. L. A. & Büttcher, S. (2009). *Reciprocal rank fusion outperforms Condorcet and individual rank learning methods.* SIGIR 2009. | Peer-reviewed paper | Reciprocal rank fusion for hybrid retrieval. | [DOI](https://doi.org/10.1145/1571941.1572114) |
| Lewis, P. et al. (2020). *Retrieval-augmented generation for knowledge-intensive NLP tasks.* NeurIPS 2020. | Peer-reviewed paper | Retrieval-augmented generation. | [arXiv](https://arxiv.org/abs/2005.11401) |
| Cohen, J. (1960). *A coefficient of agreement for nominal scales.* Educational and Psychological Measurement, 20(1), 37–46. | Peer-reviewed paper | Cohen's kappa. | [DOI](https://doi.org/10.1177/001316446002000104) |
| Cohen, J. (1968). *Weighted kappa: Nominal scale agreement with provision for scaled disagreement or partial credit.* Psychological Bulletin, 70(4), 213–220. | Peer-reviewed paper | Weighted kappa for ordered maturity levels. | [DOI](https://doi.org/10.1037/h0026256) |
| Landis, J. R. & Koch, G. G. (1977). *The measurement of observer agreement for categorical data.* Biometrics, 33(1), 159–174. | Peer-reviewed paper | The conventional agreement bands. | [DOI](https://doi.org/10.2307/2529310) |
| Shankar, S. et al. (2024). *Who validates the validators? Aligning LLM-assisted evaluation of LLM outputs with human preferences.* UIST 2024. | Peer-reviewed paper | Validating model-based judges against human judgments. | [arXiv](https://arxiv.org/abs/2404.12272) |
| Zheng, L. et al. (2023). *Judging LLM-as-a-judge with MT-Bench and Chatbot Arena.* NeurIPS 2023 Datasets and Benchmarks. | Peer-reviewed paper | Known biases of model judges. | [arXiv](https://arxiv.org/abs/2306.05685) |
| Geifman, Y. & El-Yaniv, R. (2017). *Selective classification for deep neural networks.* NeurIPS 2017. | Peer-reviewed paper | Abstaining when confidence is low. | [arXiv](https://arxiv.org/abs/1705.08500) |
| Anthropic (2024). *Introducing Contextual Retrieval* (vendor evaluation: top-20 retrieval failures 5.7% → 3.7% → 2.9% → 1.9%). | Vendor documentation | Vendor-measured gains from contextual embeddings, BM25 and reranking. | [Link](https://www.anthropic.com/engineering/contextual-retrieval) |
| Bland, M. *Assessing agreement using Cohen's kappa* (University of York teaching notes: weighted kappa for ordered categories; prevalence effects). | Practitioner | Weighted kappa and prevalence effects in practice. | [Link](https://www-users.york.ac.uk/~mb55/msc/clinimet/week4/kappa.htm) |
| Wikipedia. *Cohen's kappa* (notes that the Landis–Koch bands rest on opinion, not evidence). | Tertiary | Caveat that the Landis–Koch bands rest on opinion. | [Link](https://en.wikipedia.org/wiki/Cohen%27s_kappa) |

<!-- views: all -->
### Research pressure test

| Claim in this blueprint | Verdict | Evidence | Action taken |
|---|---|---|---|
| 0.41–0.60 counts as moderate agreement. | Supported, with a caveat | Landis & Koch (1977) [DOI](https://doi.org/10.2307/2529310); Wikipedia, Cohen's kappa [Link](https://en.wikipedia.org/wiki/Cohen%27s_kappa); Bland, M, Assessing agreement using Cohen's kappa [Link](https://www-users.york.ac.uk/~mb55/msc/clinimet/week4/kappa.htm) | Added: the bands are conventions; kappa falls when one level dominates; report a confidence interval and the confusion matrix. |
| Use weighted kappa for ordered levels. | Supported | Cohen (1968) [DOI](https://doi.org/10.1037/h0026256); Bland, M, Assessing agreement using Cohen's kappa [Link](https://www-users.york.ac.uk/~mb55/msc/clinimet/week4/kappa.htm) | Kept. |
| Failures fall from 5.7% to 1.9% with hybrid retrieval and reranking. | Supported as a vendor result | Anthropic (2024) [Link](https://www.anthropic.com/engineering/contextual-retrieval) | Labelled vendor evaluation; must be re-measured on our golden projects. |

