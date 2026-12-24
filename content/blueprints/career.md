---
slug: "career"
title: "Career Operating System"
order: 2
headline: "Matches a verified profile to openings and produces truthful, tailored applications by ranking real facts instead of writing new ones, and sends nothing without approval."
overview:
  "Problem": "Tailoring many documents fast without inventing or leaking anything"
  "Users": "Job seekers; also recruiters, bid writers, grant applicants, consultants' proposal CVs"
  "Maths": "Selection under a page budget; reply-rate confidence intervals"
  "Stack": "Node.js server, local database file, office suite renderer, multi-provider model routing"
  "Runs in": "E2 (small private server)"
  "Maturity": "L2 for one user; outcome (replies) not yet instrumented"
---
## 2. Career Operating System {#career}

> **Headline:** Matches a verified profile to openings and produces truthful, tailored applications by ranking real facts instead of writing new ones, and sends nothing without approval.

| | |
|---|---|
| Problem | Tailoring many documents fast without inventing or leaking anything |
| Users | Job seekers; also recruiters, bid writers, grant applicants, consultants' proposal CVs |
| Maths | Selection under a page budget; reply-rate confidence intervals |
| Stack | Node.js server, local database file, office suite renderer, multi-provider model routing |
| Runs in | E2 (small private server) |
| Maturity | L2 for one user; outcome (replies) not yet instrumented |

<!-- views: product -->
### The problem

Anyone who must tailor documents to many targets faces the same trade-off: tailoring by hand is slow, and letting AI rewrite produces fabricated claims, drift and leaks of confidential detail. Outputs also fail on real-world format (page count, fonts). And the true bottleneck is usually not the document but the targeting: who to approach and why they would care. The pattern covers job search, recruitment, proposal and bid writing, grant applications and sales outreach.

<!-- views: product -->
### Product design

- **Job to be done:** find the right openings, send a credible tailored application, and reach the person who decides.
- **Journey:** sources → shortlist → fit score with reasons → tailored résumé as real Word and PDF files in six layouts → outreach draft → approval → manual send → reply tracking.
- **Features:** up to 23 sources; a verified master profile as the single source of truth; an explicit confidentiality list; an approval gate on everything outbound; a playbook of what earned replies; nightly backups.
- **Success metrics:** reply rate (primary), minutes per application, share of outputs approved without edits, zero confidentiality violations.
- **Non-goals:** no autonomous sending; no new achievements, ever.

<!-- views: architecture -->
### Architecture

**Data pipeline.**

1. **Connectors:** pull openings from company careers sites and boards; each connector reports its own health.
2. **Normalise and deduplicate:** title, company, location, requirements and date; the same role seen on two sources becomes one record.
3. **Fit scoring:** a model scores fit with structured output (answers in a fixed schema). *Add:* a cheap keyword or embedding pre-filter (similarity search on number vectors that capture meaning) so the model only ranks a shortlist.
4. **Selection engine:** chooses bullets from the verified profile; the model ranks, it never writes them.
5. **Renderer:** fills a Word template, converts to PDF with the office suite, counts pages, and adds evidence until the page budget is full ("measure-and-fill").
6. **Outreach:** drafts from templates; a person approves; sending is manual.

**Stack.** Node.js under a process manager on a small server; a local-first database file; LibreOffice in headless mode (no screen) for Word-to-PDF; a model router with failover across providers; an MCP endpoint (Model Context Protocol, a standard plug that lets an AI assistant call the tool's functions).

**The maths.**

*Selection as a knapsack problem* (choosing the most valuable items that fit a size limit):

```text
maximise   Σ relevance_i · x_i
subject to rendered_pages(x) ≤ P,   x_i ∈ {0,1},   section order fixed by the profile spec
```

Page length is non-linear (wrapping, fonts), so we add bullets greedily by relevance and re-render after each addition; the real PDF is the constraint check.

*Honest reply rates.* With n messages sent and k replies, the Wilson interval (a confidence interval that behaves well for small counts) is:

```text
p̂ = k/n
centre = (p̂ + z²/2n) / (1 + z²/n)
half-width = z · √( p̂(1−p̂)/n + z²/4n² ) / (1 + z²/n)        z = 1.96 for 95%
Example: 3 replies from 40 sends → 7.5%, but plausibly anywhere from 2.6% to 19.9%
```

<!-- views: ai -->
### Where AI sits

Ranking, fit reasons and outreach prose. On most providers, reasoning models spend hidden reasoning tokens from the same output budget; if they exhaust it, the visible answer is empty. Detect it (completion tokens minus reasoning tokens equals zero) and retry with a larger budget or a non-reasoning model.

<!-- views: ai product -->
### How it improves

The playbook appends dated entries on which selections and openers earned replies. Research on agentic context engineering warns that rewriting such a playbook wholesale erodes detail, so entries are appended, not re-summarised.

<!-- views: ai architecture -->
### How to build it

- **Spec:** the master profile spec (sections, order, years by role type) is the core contract; a data contract for opening records; artifact acceptance criteria (heading order, exact bullet text, page count).
- **Harness:** one instruction file carried into every builder session; the approval gate is a hard constraint in code.
- **Loop:** backlog features run with tests as the stop condition; then a real-data loop that runs the app's own code on real openings and diffs output against the profile.
- **Factory rule:** one rules module decides layout and section order, so instructions cannot pile up in several places.

<!-- views: ai architecture deployment -->
### Testing

| Layer | Exact test | Method | Status |
|---|---|---|---|
| Unit | 1,186 tests | Example-based | Done; some compared a template with itself and must be replaced with fixtures |
| Truthfulness | Every output bullet exists verbatim in the profile; no forbidden term ever appears | Property-based tests (generated inputs that try to break a stated rule) | Add |
| End to end | One command runs nine steps on live models | Live smoke test (a quick check that the main paths work) | Done: 3 of 9 → 9 of 9 |
| Artifact | Real Word file in all six layouts: heading order, exact text, page count; PDF rendered independently | Document inspection | Done |
| Environment parity | The résumé font exists on the server; render tests run on the production image | Image check | Add, after a missing font reflowed every page |
| Connectors | Recorded real responses per source; health check lists disabled sources | Contract tests (checks that two components agree on what they exchange) on recordings | Add |
| Failure modes | Expire a key, withdraw a model, force an empty reasoning answer: each must fail over or fail loudly | Fault injection | Add |
| Fit quality | 30 real openings ranked by the user; compare with the tool's ranking | Rank correlation (how closely two rankings agree) eval | Add |
| Outcome | Reply rate with Wilson interval | Analytics | Add |

<!-- views: ai deployment -->
### Security hardening

- **Secrets and personal data in source code** (found in the first audit): removed; secrets in environment variables; history cleaned.
- **Confidential leaks (LLM02):** selection instead of generation, plus an explicit forbidden-term list checked in code. A rule written as a category ("internal tools") leaked a real name; lists are enforceable, categories are not.
- **Prompt injection (hidden instructions in content the model reads) from openings (LLM01):** an opening's text is data. It can't trigger tools, and outputs are limited to profile text.
- **Excessive agency (LLM03):** no automatic sending; the approval gate is code, not instruction.
- **Unbounded consumption (LLM06):** per-run token budget and a retry cap.
- **Identity:** login moved in-house with hashed passwords after a free external login store archived itself.
- **Server:** key-only remote login, firewall, automatic security patches, TLS (encrypted traffic), encrypted backups, an authenticated and scoped MCP endpoint.

<!-- views: deployment -->
### Deployment and environments

| Environment | Role | Notes |
|---|---|---|
| Cloud development sessions | Building from a phone and browser | The work laptop allowed no installs |
| E2 small server | Production | Local database needs a persistent disk; nightly backups |
| E3 serverless (code run per request by the host, with no server to manage) | Rejected | No persistent disk for the local-first database |
| E0 desktop app | Alternative | Fully local for the most private users |

The deploy command prints the deployed version, added after a deploy silently rebuilt old code when the server refused a rewritten branch. A health page lists enabled sources. Unattended runs exist but stay off until outputs are trusted (an autonomy slider).

<!-- views: all -->
### Problems and learnings

- **Generation drifted.** The model rewrote bullets as it placed them, truncating results and leaking terms. Selection, not generation, fixed it at the source.
- **A page budget produced nonsense.** Capping each role at one or two bullets compressed text into gibberish; measure-and-fill replaced it.
- **Hidden reasoning ate the output,** twice, after model changes.
- **Vendor churn.** A drafting model went paid-only, a backup was withdrawn, and the free login store archived itself after 30 idle days.
- **Instruction debt.** Six layouts chosen by job-ad keywords, three separate section-ordering mechanisms and accumulated rules silently deleted sections.
- **Fixture realism.** Source fixtures rebuilt from documentation passed tests and failed live; most sources were silently disabled by missing settings.
- **The learning:** done means the real document, rendered on the production server, matches the verified profile; and the bottleneck is outreach, not documents.

<!-- views: all (rows filtered by the View column) -->
### Open gaps and fixes

| View | Gap | Fix |
|---|---|---|
| product | Success is measured by tests, not replies. | Instrument replies first. |
| ai | Fit scoring has no eval set. | 30 labelled openings and a ranking metric. |
| architecture | Rules lived in several places. | One rules module, one test per rule. |
| deployment | The server image differed from test machines. | Fonts baked into the image; render tests on that image. |

<!-- views: all -->
### Research foundation

Research papers first, then standards and official guidance, then practitioner sources. Each source is listed with what it underpins in this blueprint.

| Source | Type | What it underpins here | Link |
|---|---|---|---|
| Ji, Z. et al. (2023). *Survey of hallucination in natural language generation.* ACM Computing Surveys, 55(12). | Peer-reviewed paper | Why free generation fabricates and why selecting verified text avoids it. | [DOI](https://doi.org/10.1145/3571730) |
| Wilson, E. B. (1927). *Probable inference, the law of succession, and statistical inference.* JASA, 22(158), 209–212. | Peer-reviewed paper | Wilson interval for small reply-rate samples. | [DOI](https://doi.org/10.1080/01621459.1927.10502953) |
| Brown, L. D., Cai, T. T. & DasGupta, A. (2001). *Interval estimation for a binomial proportion.* Statistical Science, 16(2), 101–133. | Peer-reviewed paper | Why the Wilson interval beats the simple normal interval for small counts. | [DOI](https://doi.org/10.1214/ss/1009213286) |
| Greshake, K. et al. (2023). *Not what you've signed up for: Compromising real-world LLM-integrated applications with indirect prompt injection.* AISec 2023. | Peer-reviewed paper | Indirect prompt injection through content the model reads, such as job descriptions. | [arXiv](https://arxiv.org/abs/2302.12173) |
| Claessen, K. & Hughes, J. (2000). *QuickCheck: A lightweight tool for random testing of Haskell programs.* ICFP 2000. | Peer-reviewed paper | Property-based tests for the truthfulness rules. | [DOI](https://doi.org/10.1145/351240.351266) |
| Zhang, Q. et al. (2025). *Agentic Context Engineering: Evolving contexts for self-improving language models.* arXiv 2510.04618 (ICLR 2026). | Peer-reviewed paper | Append-only, dated playbook entries instead of wholesale rewriting. | [arXiv](https://arxiv.org/abs/2510.04618) |
| Kellerer, H., Pferschy, U. & Pisinger, D. (2004). *Knapsack Problems.* Springer. | Book | Knapsack formulation for choosing bullets under a page budget. | [DOI](https://doi.org/10.1007/978-3-540-24777-7) |
| OpenRouter. *Reasoning tokens* documentation (reasoning counts against the output limit on most providers; empty answers when it is exhausted). | Vendor documentation | Reasoning tokens consume the output budget and can leave an empty answer. | [Link](https://openrouter.ai/docs/use-cases/reasoning-tokens) |

<!-- views: all -->
### Research pressure test

| Claim in this blueprint | Verdict | Evidence | Action taken |
|---|---|---|---|
| 3 replies from 40 sends gives a 95% Wilson interval of about 2.6% to 19.9%. | Supported | Wilson (1927) [DOI](https://doi.org/10.1080/01621459.1927.10502953) | Recomputed: centre 0.112, half-width 0.086. |
| Reasoning models spend hidden tokens from the same output budget and can return nothing. | Supported, with a caveat | OpenRouter, Reasoning tokens [Link](https://openrouter.ai/docs/use-cases/reasoning-tokens) | Behaviour differs by provider and API; the text now says 'on most providers' and the test checks for empty answers explicitly. |
| Selection, not generation, removes fabrication at the source. | Supported in principle | Ji et al. (2023) [DOI](https://doi.org/10.1145/3571730) | Kept; the measured effect in this build is internal. |

