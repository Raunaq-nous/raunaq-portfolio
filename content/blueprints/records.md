---
slug: "records"
title: "Land Records Verifier"
order: 4
headline: "Reconciles messy, multilingual records against each other and returns PASS, POTENTIAL ISSUE or INSUFFICIENT EVIDENCE with the source behind every finding, never guessing."
overview:
  "Problem": "Decisions depend on several documents agreeing, and the documents are scanned, multilingual and sometimes mislabelled"
  "Users": "Families and citizens assembling evidence; reviewers; lawyers"
  "Maths": "Unit normalisation, tolerance-based reconciliation, exact share arithmetic, hash chains (each entry fingerprints the one before, so any edit shows)"
  "Stack": "TypeScript web app; content-based parsers; census boundary maps; Hindi and English"
  "Runs in": "E3 public demo (synthetic data only), E0 private mode for real records"
  "Maturity": "L1–L2; real accuracy not yet measured by an independent reviewer"
---
## 4. Land Records Verifier {#records}

> **Headline:** Reconciles messy, multilingual records against each other and returns PASS, POTENTIAL ISSUE or INSUFFICIENT EVIDENCE with the source behind every finding, never guessing.

| | |
|---|---|
| Problem | Decisions depend on several documents agreeing, and the documents are scanned, multilingual and sometimes mislabelled |
| Users | Families and citizens assembling evidence; reviewers; lawyers |
| Maths | Unit normalisation, tolerance-based reconciliation, exact share arithmetic, hash chains (each entry fingerprints the one before, so any edit shows) |
| Stack | TypeScript web app; content-based parsers; census boundary maps; Hindi and English |
| Runs in | E3 public demo (synthetic data only), E0 private mode for real records |
| Maturity | L1–L2; real accuracy not yet measured by an independent reviewer |

<!-- views: product -->
### The problem

Many decisions rest on several records agreeing: record sheets, maps and handwritten family registers for land; identity documents for onboarding; claim forms and receipts for insurance; purchase orders, receipts and invoices for payments. The records are scanned or exported from old systems, mix languages and units, shift layout from file to file and are sometimes mislabelled. Systems that "decide" on bad evidence create false certainty. One state land portal reportedly marked privately owned land as prohibited and drew more than 60,000 grievances without a local correction path. The general problem is multi-document reconciliation with evidence and abstention. It applies to property due diligence, inheritance, KYC (know-your-customer) onboarding, insurance claims, three-way invoice matching and audit sampling.

<!-- views: product -->
### Product design

- **User choice:** the citizen assembling evidence, not the officer-side system the original brief described; we accepted the scoring risk to serve the real user.
- **Journey:** collect files → extraction with a pointer to the source text → reconciliation per parcel and holding → findings with verdict and evidence → actions (fix, request a document, file an objection) → a tamper-evident log of the dossier.
- **Features:** three-way area reconciliation; joint holdings modelled, not just plots; bilingual interface; villages located on census outlines; private mode; a public verifier for the log.
- **Value delivered:** a reconciled register from 81 files and ten findings, four of them action-changing (for example, a one-unit under-count and a draft-status window for objections).
- **Principle:** flags, not verdicts; thin evidence stays thin.

<!-- views: architecture -->
### Architecture

**Data pipeline.**

1. **Ingest:** PDFs, scans, images, spreadsheets, map archives.
2. **Fingerprint and deduplicate:** a SHA-256 (a standard cryptographic fingerprint) hash per file found five exact duplicates and two versions of one record.
3. **Classify by content:** what the file actually contains, because file names misstated contents.
4. **Extract text:** use the PDF's text layer only if it is healthy. Indic scripts often break here, because the font's map from glyphs (drawn shapes) back to characters is incomplete, so vowel signs jump or vanish. Test the layer by comparing two extractors; if they disagree, fall back to OCR (optical character recognition, reading the page image).
5. **Parse by content, not position:** read labels and values by meaning, since columns move between auto-sized web tables.
6. **Score confidence per field,** then map to a canonical model: village (with a crosswalk, a lookup table between coding systems), holding, parcel, owner, share.
7. **Reconcile, record findings, append to the log.**

**Stack.** A TypeScript web app; content-based parsers; GeoJSON (a map data format) census village outlines; Hindi and English throughout; a hash-chained log with a public verifier; private mode keeping data outside the repository.

**The maths.**

*Unit normalisation and reconciliation.*

```text
area_ha = area_local × k_region          k validated on the one plot recorded in both units (agreed within ~2%)
flag POTENTIAL_ISSUE if abs(A_a − A_b) > τ · max(A_a, A_b)   τ set by each source's precision
```

The hectare column served as an independent check on every area and found the family register short by exactly one local land unit (0.873 acre; 7.911 against 8.784 acres), traced to a formula that skipped a column.

*Exact shares.* Joint owners' shares must sum to exactly one. Use rational arithmetic (fractions), not floating point, so ⅓ + ⅓ + ⅓ is exactly 1.

*Counts that must reconcile.* 81 raw files → 37 unique record sheets (413 plots) plus 17 handwritten rows → 74 family parcels; 42 map files; 9 villages located on census outlines.

*Tamper evidence.*

```text
h_n = SHA-256( h_(n−1) ‖ canonical(entry_n) )
```

A verifier recomputes the chain. *Add:* a Merkle tree (a tree of hashes) as in certificate-transparency logs, which proves one entry is included using only about log₂(n) hashes and proves the log only ever grew.

*Verdict table.* PASS when at least two independent sources agree within tolerance at adequate confidence; POTENTIAL ISSUE when they disagree beyond tolerance; INSUFFICIENT EVIDENCE when fewer than two usable sources exist or confidence is below threshold.

<!-- views: ai -->
### Where AI sits

AI extracts, each fact pointing to its source text; fixed rules decide; AI suggestions appear separately from checks.

<!-- views: ai product -->
### How it improves

A corrections log turns every human correction into a test and, where it generalises, a rule.

<!-- views: ai architecture -->
### How to build it

- **Spec:** four documents before code (blueprint, concepts, build harness, and a 34-session runbook with a "done when" per milestone and sessions capped at three hours). Read the scoring rubric before the architecture.
- **Harness drift:** of twelve planned code checks, two were implemented and ten stayed conventions. Conventions decay; only gates enforce.
- **Loop:** session runbook, then a real-data loop checking each parsed file against its raw text.
- **First-day rule:** put five real pages into the evaluation on day one.

<!-- views: ai architecture deployment -->
### Testing

| Layer | Exact test | Method | Status |
|---|---|---|---|
| Unit | 152 tests, then 156 with four privacy tests | Example-based | Done |
| Synthetic evaluation | 24 of 24; 5 of 5 insufficient-evidence cases | Planted answers | Done, but says nothing about real documents |
| Real parsing | Each file's parse against its raw text | Manual known-answer check | Done |
| Counts | 81 files → 37 sheets; 139 register rows → 74 parcels | Reconciliation | Done |
| Independent check | Hectare column against computed areas | Known-answer cross-check | Done; found the one-unit shortfall |
| Text layer | Two extractors agree or OCR takes over | Differential test | Add |
| Shares and units | Shares sum to one; conversions round-trip | Property tests (generated inputs that try to break a stated rule) | Add |
| Robustness | Shuffling, renaming or duplicating files never changes a verdict | Metamorphic tests (checking relations between runs when the right answer is unknown) | Add |
| Human gold set | Expert-verified pages; handwriting keyed twice by different people | Double-keying | Add |
| Map | Plot placement renders | Visual test | Add |
| Privacy | Path traversal; leak scan | Security tests | Done; the scan found three family-specific strings in code |

<!-- views: ai deployment -->
### Security hardening

- **Highly personal data:** private mode is off by default and blocked on the hosted version; data stays outside the repository; a leak scan runs in CI (continuous integration: automatic build and test on every change).
- **Uploads:** file-type sniffing, size limits and sandboxed PDF parsing, because parsers are an attack surface.
- **Prompt injection (hidden instructions in content the model reads) through document text (LLM01):** extraction only fills a fixed schema (the agreed structure of the data) and can trigger no tools.
- **Path traversal** (tricking the app into reading files outside its folder): tested.
- **Honest boundaries:** no scraping and no claim of live government access.
- **Log integrity:** a hash chain with a public verifier. *Add:* signed checkpoints published outside the app.

<!-- views: deployment -->
### Deployment and environments

| Environment | Role | Notes |
|---|---|---|
| E3 public demo | Showcase | Synthetic data only; private mode blocked |
| E0 private mode | Real records | Data never leaves the device |
| E0 offline desktop build | *Add* | For low-connectivity offices and kiosks |
| Formal integration | *Add* | Read-only connectors once access is granted |

A data freeze is human policy; only gates enforce it.

<!-- views: all -->
### Problems and learnings

- **Synthetic perfection, real failure.** One extractor scrambled Devanagari vowel signs; labels and values sat on different lines; columns shifted; numbers landed in the wrong column; a fractional value appeared where integers were expected.
- **Files that lie.** Names misstated contents; duplicates and versions coexisted.
- **Ontology before parsing.** Near-identical village names, two coding systems for one village and a field whose label meant something else needed crosswalks, not regular expressions.
- **The learning:** abstain rather than improvise, fix the ontology before the parser, and test on real pages from the first day.

<!-- views: all (rows filtered by the View column) -->
### Open gaps and fixes

| View | Gap | Fix |
|---|---|---|
| product | Nobody independent has reviewed the register. | A family or expert review as the first golden set (expert-verified cases with known right answers). |
| ai | One reader transcribed the handwriting. | Double-keying and per-field accuracy. |
| architecture | A hash chain proves order but not inclusion cheaply. | Merkle tree with signed checkpoints. |
| deployment | The app has not run on the user's own machine. | A packaged local build tested on the target device. |

<!-- views: all -->
### Research foundation

Research papers first, then standards and official guidance, then practitioner sources. Each source is listed with what it underpins in this blueprint.

| Source | Type | What it underpins here | Link |
|---|---|---|---|
| Fellegi, I. P. & Sunter, A. B. (1969). *A theory for record linkage.* JASA, 64(328), 1183–1210. | Peer-reviewed paper | Probabilistic matching of records that should refer to the same parcel or person. | [DOI](https://doi.org/10.1080/01621459.1969.10501049) |
| Geifman, Y. & El-Yaniv, R. (2017). *Selective classification for deep neural networks.* NeurIPS 2017. | Peer-reviewed paper | Selective prediction: abstaining when confidence is low, the basis for INSUFFICIENT EVIDENCE. | [arXiv](https://arxiv.org/abs/1705.08500) |
| Pal, U. & Chaudhuri, B. B. (2004). *Indian script character recognition: A survey.* Pattern Recognition, 37(9), 1887–1899. | Peer-reviewed paper | Recognition of Indian scripts, including Devanagari. | [DOI](https://doi.org/10.1016/j.patcog.2004.02.003) |
| Smith, R. (2007). *An overview of the Tesseract OCR engine.* ICDAR 2007. | Peer-reviewed paper | The open-source OCR engine commonly used for page images. | [DOI](https://doi.org/10.1109/ICDAR.2007.4376991) |
| Xu, Y. et al. (2020). *LayoutLM: Pre-training of text and layout for document image understanding.* KDD 2020. | Peer-reviewed paper | Layout-aware document understanding for reading labels and values by meaning. | [arXiv](https://arxiv.org/abs/1912.13318) |
| Goldberg, D. (1991). *What every computer scientist should know about floating-point arithmetic.* ACM Computing Surveys, 23(1), 5–48. | Peer-reviewed paper | Why share arithmetic must not use floating point. | [DOI](https://doi.org/10.1145/103162.103163) |
| Crosby, S. A. & Wallach, D. S. (2009). *Efficient data structures for tamper-evident logging.* 18th USENIX Security Symposium, 317–334. | Peer-reviewed paper | Tamper-evident logging and the auditing it requires. | [Link](https://www.usenix.org/conference/usenixsecurity09/technical-sessions/presentation/efficient-data-structures-tamper-evident) |
| Merkle, R. C. (1987). *A digital signature based on a conventional encryption function.* CRYPTO '87. | Peer-reviewed paper | Hash trees for efficient inclusion proofs. | [DOI](https://doi.org/10.1007/3-540-48184-2_32) |
| Laurie, B., Messeri, E. & Stradling, R. (2021). *RFC 9162: Certificate Transparency Version 2.0.* IETF. | Standard | Merkle-tree logs with inclusion and consistency proofs at Internet scale. | [Link](https://www.rfc-editor.org/info/rfc9162) |
| Cox, R. (2019). *Transparent logs for skeptical clients.* | Practitioner | Plain-language design notes for transparent logs. | [Link](https://research.swtch.com/tlog) |
| LibreOffice Bugzilla 66597: Hindi text cannot be extracted correctly from exported PDF (ToUnicode limits for reordered vowel signs). | Practitioner | Evidence that PDF text layers cannot always reproduce Indic text. | [Link](https://www.libreoffice.org/bugzilla/show_bug.cgi?id=66597) |
| Adobe Community (2026). *Hindi Unicode PDF: search and copy-paste issue* (Adobe staff note limited Indic extraction support). | Practitioner | Vendor acknowledgement of limited Indic text extraction. | [Link](https://community.adobe.com/questions-9/hindi-unicode-pdf-search-and-copy-paste-issue-1629373) |
| KovaPDF (2026). *Why text copied from some Bangla and Hindi PDFs comes out scrambled* (dev.to explainer; ten-second copy test). | Practitioner | Practical test for a broken text layer. | [Link](https://dev.to/kovapdf/why-text-copied-from-some-bangla-and-hindi-pdfs-comes-out-scrambled-and-a-10-second-test-4dl0) |

<!-- views: all -->
### Research pressure test

| Claim in this blueprint | Verdict | Evidence | Action taken |
|---|---|---|---|
| Indic PDF text layers often break because glyph-to-character maps are incomplete. | Supported by practitioner evidence only | LibreOffice Bugzilla 66597: Hindi text cannot be extracted correctly from exported PDF [Link](https://www.libreoffice.org/bugzilla/show_bug.cgi?id=66597); Adobe Community (2026) [Link](https://community.adobe.com/questions-9/hindi-unicode-pdf-search-and-copy-paste-issue-1629373); KovaPDF (2026) [Link](https://dev.to/kovapdf/why-text-copied-from-some-bangla-and-hindi-pdfs-comes-out-scrambled-and-a-10-second-test-4dl0) | Kept; labelled practitioner evidence. No peer-reviewed study of this exact failure was found; OCR fallback is supported by OCR literature. |
| A state land portal marked private land as prohibited and drew more than 60,000 grievances. | Weakly sourced in this pass | Recomputed or internal record | Reworded to 'reportedly'; verify with a news or audit source before publishing, or remove. |
| A hash chain lets a verifier detect tampering; Merkle trees give log-size proofs. | Supported | Crosby & Wallach (2009) [Link](https://www.usenix.org/conference/usenixsecurity09/technical-sessions/presentation/efficient-data-structures-tamper-evident); Laurie et al. (2021) [Link](https://www.rfc-editor.org/info/rfc9162) | Kept; the Merkle upgrade stays an Add. |
| Abstain when evidence is thin. | Supported | Geifman & El-Yaniv (2017) [arXiv](https://arxiv.org/abs/1705.08500) | Kept. |

