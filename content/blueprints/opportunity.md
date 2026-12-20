---
slug: "opportunity"
title: "Opportunity Finder"
order: 9
headline: "Verifies each fact with two independent sources and a highlighted screenshot, keeps a human decision with its reason, then drafts outreach in an approved format through the approved AI route only."
overview:
  "Problem": "Research for outreach must be verified, current and governed"
  "Users": "Partners and a manager doing business development"
  "Maths": "Record linkage (Fellegi–Sunter), source independence, freshness"
  "Stack": "A 47,000-line monorepo (one repository holding all services) with a 46-table database; enterprise sign-on; an artifact version"
  "Runs in": "E4 (governed cloud), E1 (artifact for users without platform access)"
  "Maturity": "L2 path; pilot capped at 50 users with zero scanner findings"
---
## 9. Opportunity Finder {#opportunity}

> **Headline:** Verifies each fact with two independent sources and a highlighted screenshot, keeps a human decision with its reason, then drafts outreach in an approved format through the approved AI route only.

| | |
|---|---|
| Problem | Research for outreach must be verified, current and governed |
| Users | Partners and a manager doing business development |
| Maths | Record linkage (Fellegi–Sunter), source independence, freshness |
| Stack | A 47,000-line monorepo (one repository holding all services) with a 46-table database; enterprise sign-on; an artifact version |
| Runs in | E4 (governed cloud), E1 (artifact for users without platform access) |
| Maturity | L2 path; pilot capped at 50 users with zero scanner findings |

<!-- views: product -->
### The problem

Business development, investment sourcing, tender monitoring and partnership scouting all depend on facts about organisations that must be true, current and traceable. Generic AI research invents facts, facts decay, outreach must follow approved formats, and enterprise AI must go through approved gateways. The general problem is verified research feeding governed outreach.

<!-- views: product -->
### Product design

- **Four human checks per value:** two independent sources or a recorded reason; a highlighted screenshot; a human decision stored with its reason; an approved format.
- **Journey:** define the target → research → verify → decide → draft email deterministically (same input, same output, every time) → approve → send.
- **Adoption:** a manager without platform access got an artifact version with its own store, proven byte-identical to the approved email package.
- **Metrics:** lead-to-conversation rate, time to an opportunity brief, share of facts verified, emails sent.

<!-- views: architecture -->
### Architecture

**Data pipeline.**

1. **Discover** organisations and signals from web sources and registries.
2. **Extract** facts with exact quotes.
3. **Resolve entities:** decide which records name the same organisation.
4. **Triangulate:** require two independent sources.
5. **Quote check:** confirm each quote exists in its source.
6. **Capture:** a highlighted screenshot per fact.
7. **Decide:** a human approves or rejects, with a reason.
8. **Email engine:** a deterministic template turns approved facts into a draft.
9. **Audit.**

**Stack.** A monorepo (one repository holding all services) of about 47,000 lines over a 46-table database; enterprise sign-on (Entra ID) replacing the app's own passwords; the approved AI gateway (a single controlled route for all model calls) with a preflight check that fails closed (stop rather than continue unsafely); fonts served locally to satisfy the content-security policy (a browser rule limiting what a page may load or run); the email engine ported from Python to JavaScript for the artifact version.

**The maths.**

*Record linkage* (Fellegi–Sunter: weigh agreements and disagreements field by field):

```text
match weight w = Σ_agree log2( m_k / u_k ) + Σ_disagree log2( (1 − m_k) / (1 − u_k) )
m_k = P(field agrees | same entity),  u_k = P(field agrees | different entities)
link if w > upper threshold; send to review if between thresholds
```

Blocking (only comparing records that share, say, a country and a name prefix) keeps comparisons tractable; standardising names first raises accuracy.

*Independence.* Two sources count only if they are not the same story syndicated: different publishers and no shared upstream.

*Freshness.* Each fact carries an "as of" date and a re-check interval; once today minus "as of" exceeds the interval, the fact returns to "needs re-verification".

*Quote checks.* Exact match after normalising Unicode, whitespace and quotation marks; anything else is "quote not found".

<!-- views: ai -->
### Where AI sits

Extraction and first drafts of research notes. Emails are deterministic: the same approved facts and template version always give the same bytes.

<!-- views: ai product -->
### How it improves

Every human decision is stored with its reason; repeated rejection reasons become rules or prompt changes.

<!-- views: ai architecture -->
### How to build it

- **Understand before deploying:** an architecture map with code citations (36 verified against the exact commit).
- **Cleanup gates:** client data removed and history rewritten; a pre-push cleanup gate (it blocked one push, as designed).
- **Exemplars as tests:** the approved email existed only as a file, so drafts were rejected three times; it is now a test.
- **Port with parity:** the JavaScript engine must produce byte-identical output to the approved Python package (a line-ending fix was needed).

<!-- views: ai architecture deployment -->
### Testing

| Layer | Exact test | Method | Status |
|---|---|---|---|
| Port | JavaScript output identical to the approved Python output | Byte-level parity | Done |
| Quotes | Each quote found in its source | Quote checker | Done: 110 of 147 matched |
| Writes | Database writes carry the version they read | Optimistic concurrency test | Done |
| Architecture | Every architecture claim cites code at the commit | Citation verification | Done (36) |
| Live audit | All 22 emails regenerated after confirming 11 human decisions were unchanged | Live-data audit | Done |
| Format | Date fields holding text had silently dropped a section | Exemplar test | Done after three rejections |
| Gateway | Any call that does not go through the approved gateway fails the build | Egress (outbound network traffic) test | Add |
| Injection | Pages with hidden instructions must not change extracted facts or actions | Indirect prompt-injection suite | Add |
| Linkage | Precision and recall on labelled organisation pairs | Entity-resolution evaluation | Add |
| Staleness | Facts past their interval show as "needs re-verification" | Time-based tests | Add |

<!-- views: ai deployment -->
### Security hardening

<!-- visibility: internal id=opportunity-1 -->
<!-- /visibility -->
<!-- visibility: internal id=opportunity-2 -->
<!-- /visibility -->
<!-- visibility: internal id=opportunity-3 -->
<!-- /visibility -->
- **Indirect prompt injection (LLM01):** web pages are untrusted input; extraction cannot trigger tools.
- **Personal data:** contact details get a retention period and access controls.
- **Content-security policy:** fixed by serving fonts locally rather than loosening the policy.

<!-- views: deployment -->
### Deployment and environments

| Environment | Role | Notes |
|---|---|---|
| Development | Sanitised data only | Cleanup gate before push |
| <!-- visibility: internal id=opportunity-4 --><!-- /visibility --> | | |
| E1 artifact | Users without platform access | Its own store; byte parity with the approved engine |

In a workspace with 1.6 GB and little free memory, the screenshot kit fell back to text capture without a browser. Resource limits belong in the environment specification.

<!-- views: all -->
### Problems and learnings

- **The silent fallback** described above.
- **An exemplar that wasn't a test** was rejected three times.
- **Verification decays:** facts went stale, so every value needs an "as of" date.
- **The learning:** make every fallback loud.

<!-- views: all (rows filtered by the View column) -->
### Open gaps and fixes

| View | Gap | Fix |
|---|---|---|
| product | No outcome measure yet. | Lead-to-conversation tracking from the first pilot user. |
| ai | No injection tests. | An indirect-injection suite in CI (continuous integration: automatic build and test on every change). |
| architecture | Gateway use enforced by code paths, not the network. | Egress allowlist. |
| deployment | Governance answered late. | Classification and approvals opened on day one. |

<!-- views: all -->
### Research foundation

Research papers first, then standards and official guidance, then practitioner sources. Each source is listed with what it underpins in this blueprint.

| Source | Type | What it underpins here | Link |
|---|---|---|---|
| Fellegi, I. P. & Sunter, A. B. (1969). *A theory for record linkage.* JASA, 64(328), 1183–1210. | Peer-reviewed paper | Match weights for deciding which records name the same organisation. | [DOI](https://doi.org/10.1080/01621459.1969.10501049) |
| Linacre, R., Lindsay, S., Manassis, T., Slade, Z. & Hepworth, T. (2022). *Splink: Free software for probabilistic record linkage at scale.* International Journal of Population Data Science, 7(3). | Peer-reviewed paper | Open, scalable implementation of the Fellegi–Sunter model with blocking. | [DOI](https://doi.org/10.23889/ijpds.v7i3.1794) · [Open copy](https://ijpds.org/article/view/1794) |
| Wineburg, S. & McGrew, S. (2019). *Lateral reading and the nature of expertise: Reading less and learning more when evaluating digital information.* Teachers College Record, 121(11). | Peer-reviewed paper | Professional fact-checkers verify by reading laterally across independent sources. | [DOI](https://doi.org/10.1177/016146811912101102) · [Open copy](https://purl.stanford.edu/yk133ht8603) |
| Greshake, K. et al. (2023). *Not what you've signed up for: Compromising real-world LLM-integrated applications with indirect prompt injection.* AISec 2023. | Peer-reviewed paper | Indirect prompt injection from web pages the model reads. | [arXiv](https://arxiv.org/abs/2302.12173) |
| Perez, F. & Ribeiro, I. (2022). *Ignore previous prompt: Attack techniques for language models.* NeurIPS 2022 ML Safety Workshop. | Preprint | Prompt-injection attack techniques. | [arXiv](https://arxiv.org/abs/2211.09527) |
| OWASP GenAI Security Project (2026). *OWASP Top 10 for LLM Applications 2026.* | Standard | LLM risk categories mapped in the security section. | [Link](https://genai.owasp.org/top-10-for-llm-applications-2026/) |
| UK Government (2021). *Splink: MoJ's open source library for probabilistic record linkage at scale* (method overview). | Official guidance | Government overview of the method and its trade-offs. | [Link](https://www.gov.uk/government/publications/joined-up-data-in-government-the-future-of-data-linking-methods/splink-mojs-open-source-library-for-probabilistic-record-linkage-at-scale) |
| Splink package documentation on PyPI (Fellegi–Sunter model, blocking, standardisation first). | Practitioner | Practical guidance: standardise fields first; use blocking rules. | [Link](https://pypi.org/project/splink) |

<!-- views: all -->
### Research pressure test

| Claim in this blueprint | Verdict | Evidence | Action taken |
|---|---|---|---|
| Two independent sources per fact. | Supported in spirit | Wineburg & McGrew (2019) [DOI](https://doi.org/10.1177/016146811912101102) | Lateral reading supports cross-checking independent sources; the threshold of two is a house rule and is labelled so. |
| Fail closed when the approved gateway is unreachable. | Supported | OWASP (2025) [Link](https://github.com/OWASP/ASVS); OWASP GenAI Security Project (2026) [Link](https://genai.owasp.org/top-10-for-llm-applications-2026/) | Kept. |
| Fellegi–Sunter match weight formula. | Supported | Fellegi & Sunter (1969) [DOI](https://doi.org/10.1080/01621459.1969.10501049); Linacre et al. (2022) [DOI](https://doi.org/10.23889/ijpds.v7i3.1794) | Kept. |

