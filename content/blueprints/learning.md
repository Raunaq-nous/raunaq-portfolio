---
slug: "learning"
title: "Hyper-Personalized Learning"
order: 1
headline: "A learning book written for one person, from their own world, that shows the evidence beside every claim and schedules review of what they are about to forget."
overview:
  "Problem": "Generic courses don't stick, go stale, and can't show their evidence"
  "Users": "Anyone entering a new field; learning and development teams"
  "Maths": "Forgetting curve, spaced review, reading-time model"
  "Stack": "Python build pipeline → one self-contained HTML file; browser speech synthesis"
  "Runs in": "E1 (published page), E7 (phone)"
  "Maturity": "L1–L2 for one reader; learning outcomes not yet measured"
---
## 1. Hyper-Personalized Learning {#learning}

> **Headline:** A learning book written for one person, from their own world, that shows the evidence beside every claim and schedules review of what they are about to forget.

| | |
|---|---|
| Problem | Generic courses don't stick, go stale, and can't show their evidence |
| Users | Anyone entering a new field; learning and development teams |
| Maths | Forgetting curve, spaced review, reading-time model |
| Stack | Python build pipeline → one self-contained HTML file; browser speech synthesis |
| Runs in | E1 (published page), E7 (phone) |
| Maturity | L1–L2 for one reader; learning outcomes not yet measured |

<!-- views: product -->
### The problem

Adults learning a new domain hit three walls. The examples come from someone else's world, so ideas don't transfer. The material goes stale as the field moves. And claims arrive without evidence, so the learner can't tell a finding from an opinion. Most learning now happens on a phone in short gaps, often by listening. The same problem appears in employee onboarding, certification preparation, sales enablement, patient education and customer education. The usual workaround (a course catalogue, notes and a text-to-speech app) tracks nothing about retention.

<!-- views: product -->
### Product design

- **Job to be done:** understand a field well enough to act, on a phone, in 20-minute gaps, and still remember it next month.
- **Journey:** choose a role path (12 exist) → read or listen, with the voice following the page → tap a term for an inline glossary → open the evidence beside a claim → answer self-test cards → come back when the schedule says a card is due.
- **Built:** 11 parts, about 305 sections, 516 sources, about seven hours of listening, 111 self-test cards. The learner is the protagonist and examples come from their world.
- **Principles:** evidence sits beside the claim, not in an appendix; content and design are separate layers; the phone is the primary device.
- **Success metrics:** self-test accuracy at 1, 7 and 30 days; actual against estimated minutes per chapter; share of claims whose capture shows the quoted text.
- **Non-goals:** no course marketplace and no social features.

<!-- views: architecture -->
### Architecture

**Data pipeline.**

1. **Source kit:** structured content per section (text, claims, citations, glossary terms, diagrams).
2. **Build script:** applies the learner profile and 336 scripted rewrites, then orders sections for learning rather than chronology.
3. **Evidence pipeline:** a headless browser (a browser with no screen, driven by code) captures each source, highlights the quoted passage and grades it "claim found" or "page only".
4. **Asset budget:** compresses images to stay under the 16 MB page limit.
5. **Assembly:** one HTML file with a content layer, a design layer (CSS, the styling rules) and a runtime (flip-book, glossary, read-aloud, cards).
6. **Publish:** images live in the platform's storage, because a published page cannot read local folders.

**Stack.** Python for the pipeline and sweeps; HTML, CSS and JavaScript in one file; the Web Speech API (the browser's built-in speech synthesis); a headless-browser test suite.

**The maths.**

*Spaced review.* Memory is modelled with a stability S (days until recall probability falls to 90%). In the FSRS-4.5 form of the open-source Free Spaced Repetition Scheduler, recall probability after t days is:

```text
R(t) = (1 + (19/81) · t / S) ^ (−0.5)        so R(S) = 0.90
Next interval for a target retention r:
I = (81/19) · S · (r^(−2) − 1)               at r = 0.90, I = S
```

A correct answer raises S, more so when recall was harder (lower R at review); a lapse lowers it. Newer FSRS versions mix two power curves and fit parameters to each learner's review log. Our current cards use a simple spaced schedule; moving to this model is an *Add*.

*Reading time.* Minutes = words ÷ (words per minute of that voice × speed). The words-per-minute figure must be measured per device voice, using a timed calibration passage; assuming it is what made estimates wrong on the phone.

<!-- views: ai -->
### Where AI sits

A model drafts and personalises sections from the source kit. The pipeline, not the model, enforces facts: quotes are checked word for word and sources graded A to C.

<!-- views: ai product -->
### How it improves

Every correction becomes a rule the build enforces, so the book effectively writes its own handbook of lessons. Card scheduling learns from the learner's own answers.

<!-- views: ai architecture -->
### How to build it

- **Spec:** an intent note per release (what the learner should be able to do afterwards) and a written definition of done, which is a two-minute phone journey on the published link.
- **Harness:** invariant sweeps (rules run over the built book) plus the browser suite gate publishing.
- **Loop:** regenerate → run all checks → publish → read on the phone → turn each piece of feedback into a rule → regenerate.
- **Factory:** the source kit and build script are the product. When a workspace reset wiped a session, the kit rebuilt the whole book.

<!-- views: ai architecture deployment -->
### Testing

| Layer | Exact test | Method | Status |
|---|---|---|---|
| Content | Page order equals learning order; zero leftover words from the old example domain; a diagram on every lens | Invariant sweeps | Done |
| Behaviour | Flip, glossary, card, jump-to-section and read-aloud controls on desktop and phone viewports; grew from 67 to 98 checks | Headless-browser end-to-end (through the whole flow, as a user would) tests | Done |
| Evidence | Quote matches source word for word; capture graded "claim found" or "page only"; error pages fail | Exact match plus negative tests | Done: only 252 of 452 captured pages contained the claim |
| Audio | Read-aloud on real device voices at 1×, 1.5× and 2×; no skipped page; time estimate within ±10% | Device test by ear plus a timing harness | Add |
| Published runtime | Open the published link signed out; every image renders | Production smoke test (a quick check that the main paths work) | Add |
| Budgets | File under 15 MB (headroom below the cap); page layout time | Build gate | Add |
| Accessibility | Contrast, focus order, screen-reader labels (glossary icons were read aloud as noise) | Automated accessibility scan plus manual pass | Add |
| Outcome | Self-test accuracy over time; real minutes per chapter | Product analytics | Add |

<!-- views: ai deployment -->
### Security hardening

- **Injected script in captured text:** all captured text renders as text, never as HTML, under a content-security policy (a browser rule limiting what the page may load or run).
- **Model output (LLM10 Improper Output Handling):** generated text is sanitised before insertion.
- **Personal data:** the learner profile lives in a private build profile, not in shared sources; links are private by default.
- **Third-party content:** screenshots are cropped to the quoted passage and attributed; image licences are checked.
- **Scripts:** only pinned versions from an approved content host.

<!-- views: deployment -->
### Deployment and environments

| Environment | Role | What we learned |
|---|---|---|
| Build workspace | Runs the pipeline | It had no web access, so captures ran on a separate runner |
| E1 published page | Delivery | 16 MB cap; local folders unreachable once published |
| E7 phone | The real acceptance environment | Device voices, fonts and screen size decided usability |
| Static host or learning platform | Scale-out for teams | *Add:* progress reporting to a learning-management system |
| Offline | Saved file | Works without network; voices are device-local |

Releases are versioned with a "what changed" note, and the previous version stays reachable.

<!-- views: all -->
### Problems and learnings

- **Requests arrived as solutions.** "Black and white" and "read aloud up to 4×" were built literally. One stripped colours the learner wanted; the other asked device voices for a speed they cannot sustain. Ask for the job behind the request.
- **Text order is not page order.** The layout engine moves figures to fill pages, so audio ran ahead of the screen until read-aloud was rebuilt to read page by page.
- **A loaded page is not a correct page.** Error pages load normally, so "captured" had to become "claim found".
- **Environment parity.** Tests used simulated voices because the test browser has none; real voices misjudged speed and skipped content. A loader that worked from a folder showed nothing once published.
- **Temporary layers harden.** Personalisation by find-and-replace kept leaking old vocabulary; it belongs in the source.
- **The learning:** checks prove the book matches its design; only use on the device proves the design is right.

<!-- views: all (rows filtered by the View column) -->
### Open gaps and fixes

| View | Gap | Fix |
|---|---|---|
| product | No outcome metric. | Track retention and real chapter times before calling it a product. |
| ai | Generated prose is checked only for quotes. | Expert error analysis (reading real outputs to sort failures into types) on 20–50 sections per release. |
| architecture | Personalisation by text replacement is fragile. | Learner profile as structured variables in the source kit. |
| deployment | No check on the published runtime. | A signed-out phone journey as a release gate. |

<!-- views: all -->
### Research foundation

Research papers first, then standards and official guidance, then practitioner sources. Each source is listed with what it underpins in this blueprint.

| Source | Type | What it underpins here | Link |
|---|---|---|---|
| Ye, J., Su, J. & Cao, Y. (2022). *A Stochastic Shortest Path Algorithm for Optimizing Spaced Repetition Scheduling.* KDD 2022, 4381–4390. | Peer-reviewed paper | The memory model behind FSRS-style scheduling (stability, retrievability, optimal review timing). | [Link](https://dblp1.uni-trier.de/rec/conf/kdd/YeSC22.html) |
| Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T. & Rohrer, D. (2006). *Distributed practice in verbal recall tasks: A review and quantitative synthesis.* Psychological Bulletin, 132(3), 354–380. | Peer-reviewed paper | Spacing effect: distributed practice beats massed practice. | [DOI](https://doi.org/10.1037/0033-2909.132.3.354) |
| Roediger, H. L. & Karpicke, J. D. (2006). *Test-enhanced learning: Taking memory tests improves long-term retention.* Psychological Science, 17(3), 249–255. | Peer-reviewed paper | Testing effect: retrieval practice improves long-term retention, the basis for self-test cards. | [DOI](https://doi.org/10.1111/j.1467-9280.2006.01693.x) |
| Adesope, O. O., Trevisan, D. A. & Sundararajan, N. (2017). *Rethinking the use of tests: A meta-analysis of practice testing.* Review of Educational Research, 87(3), 659–701. | Peer-reviewed paper | Meta-analysis confirming practice testing benefits across settings. | [DOI](https://doi.org/10.3102/0034654316689306) |
| Settles, B. & Meeder, B. (2016). *A Trainable Spaced Repetition Model for Language Learning.* ACL 2016. | Peer-reviewed paper | Personalised half-life regression: per-learner forgetting estimates from review logs. | [Link](https://aclanthology.org/P16-1174/) |
| *Interpretable Memory Models for Spaced Repetition* (2026). arXiv 2610.10548 (reviews DHP, FSRS-7 and a public review-log benchmark). | Preprint | Current state of memory models (FSRS-7, public review-log benchmark). | [arXiv](https://arxiv.org/abs/2610.10548) |
| Open Spaced Repetition project. *The Algorithm* (FSRS memory model notes; FSRS-4.5/5 forgetting-curve constants). | Practitioner | The exact FSRS-4.5/5 forgetting curve and interval formula used in the maths block. | [Link](https://expertium.github.io/Algorithm.html) |
| Open Spaced Repetition. *ts-fsrs* API documentation (stability defined as the interval at which retrievability is 90%). | Practitioner | Definition of stability as the interval at which recall probability is 90%. | [Link](https://open-spaced-repetition.github.io/ts-fsrs/classes/FSRS.html) |

<!-- views: all -->
### Research pressure test

| Claim in this blueprint | Verdict | Evidence | Action taken |
|---|---|---|---|
| R(t) = (1 + 19/81 · t/S)^−0.5, so R(S) = 0.90; interval I = (81/19)·S·(r^−2 − 1). | Supported | Open Spaced Repetition project, The Algorithm [Link](https://expertium.github.io/Algorithm.html); Ye et al. (2022) [Link](https://dblp1.uni-trier.de/rec/conf/kdd/YeSC22.html) | Formula matches the FSRS-4.5/5 constants (FACTOR 19/81, DECAY −0.5). |
| Self-test cards and spaced review improve retention. | Supported | Roediger & Karpicke (2006) [DOI](https://doi.org/10.1111/j.1467-9280.2006.01693.x); Adesope et al. (2017) [DOI](https://doi.org/10.3102/0034654316689306); Cepeda et al. (2006) [DOI](https://doi.org/10.1037/0033-2909.132.3.354) | Kept; outcome measurement stays an Add because the book has no retention data yet. |
| Our cards use a simple spaced schedule; FSRS is an Add. | Internal record | Recomputed or internal record | Kept: the scheduling algorithm in the current build is not on record. |
| Text order is not page order; device voices differ from test voices. | Internal measurement | Recomputed or internal record | Engineering finding; no external source needed. |

