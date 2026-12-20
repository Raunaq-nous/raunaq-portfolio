---
slug: "twin"
title: "Digital Twin Builder"
order: 12
headline: "Links work to the objects it builds, generates resource-feasible schedules and time–cost options, and proves its answers against published optima."
overview:
  "Problem": "Turning scope into feasible schedules under crews, calendars and dependencies is a hard combinatorial problem"
  "Users": "Planners and estimators"
  "Maths": "Resource-constrained project scheduling, schedule generation, justification, lower bounds, time–cost frontier"
  "Stack": "Python engine with acceptance suite; JavaScript front end with an offline engine port and 3D viewer"
  "Runs in": "E4 or E0; the offline port runs in the browser (E1)"
  "Maturity": "Engine verified against published optima; freedom-to-operate review pending"
---
## 12. Digital Twin Builder {#twin}

> **Headline:** Links work to the objects it builds, generates resource-feasible schedules and time–cost options, and proves its answers against published optima.

| | |
|---|---|
| Problem | Turning scope into feasible schedules under crews, calendars and dependencies is a hard combinatorial problem |
| Users | Planners and estimators |
| Maths | Resource-constrained project scheduling, schedule generation, justification, lower bounds, time–cost frontier |
| Stack | Python engine with acceptance suite; JavaScript front end with an offline engine port and 3D viewer |
| Runs in | E4 or E0; the offline port runs in the browser (E1) |
| Maturity | Engine verified against published optima; freedom-to-operate review pending |

<!-- views: product -->
### The problem

Planners turn scope (the elements to build, install or change) into schedules by hand in enterprise tools. With limited crews and calendars this is the resource-constrained project scheduling problem, which is NP-hard (no known fast exact method for large cases). "Digital twin" is also an overused label: the Digital Twin Consortium defines a twin as a virtual representation synchronised with the real thing at a specified frequency and fidelity. A planning model with no live synchronisation is a digital model or prototype, and we name it honestly. The problem applies to construction, factory line installation, shipbuilding, shutdowns, events and resource-constrained software releases.

<!-- views: product -->
### Product design

- **Journey:** import scope (model elements or a schedule export) → apply work templates (crews, durations, calendars) → generate a schedule → explore time–cost options → compare with the incumbent schedule → export.
- **Fidelity report:** distinguishes "the import lost something" from "the original was never feasible".
- **Every parameter** carries its source and confidence.
- **Parity:** activity counts matched a commercial tool within 2.0% and 0.2%, with the gap fully explained. One client export of 921 elements carried no geometry; the design must not assume geometry exists.

<!-- views: architecture -->
### Architecture

**Data pipeline.**

1. **Import** scheduling-tool exports and spreadsheets.
2. **Normalise** calendars and units.
3. **Expand** work templates into activities.
4. **Run the engine:** a serial schedule generation scheme plus justification.
5. **Validate** feasibility and bounds.
6. **Explore** the time–cost frontier.
7. **Visualise** in plan views and a 3D viewer, then **export.**

**Stack.** A Python engine with an acceptance suite; a JavaScript front end that includes an offline port of the engine and a 3D viewer; import from enterprise scheduling tools; an external benchmark with published optimal answers.

**The maths.**

*The problem* (activities j with durations d_j, renewable resources k with capacity R_k):

```text
minimise   C_max (the project finish)
subject to S_j ≥ S_i + d_i                  for every precedence link i → j
           Σ_{j active at t} r_jk ≤ R_k     for every resource k and time t
```

*Serial schedule generation* (take activities in priority order and place each at the earliest time that respects its predecessors and leaves capacity free). *Justification*, or forward–backward improvement: shift every activity as late as possible, then as early as possible, which often compacts the schedule; it is a standard ingredient of the strongest heuristics.

*Lower bounds and gap:*

```text
LB_path = critical path length ignoring resources
LB_res  = max over k of ⌈ Σ_j r_jk · d_j / R_k ⌉
gap = (C_max − best bound or proven optimum) / proven optimum
Result on the external benchmark: 1.13% average gap, 72 of 96 instances exactly optimal
```

*Calendars.* A week has 168 clock hours but only 40 working hours, a factor of 4.2. Comparing working-hour bounds with clock-time schedules made an honest schedule look several hundred percent above optimal.

*Time–cost frontier.* Shortening an activity costs money at a crash slope (extra cost per day saved). Plan A dominates plan B if it is no longer and no more expensive; the frontier is the set of undominated plans.

<!-- views: ai -->
### Where AI sits

Not in the engine. AI may suggest work templates, but they enter only after a person confirms them.

<!-- views: ai product -->
### How it improves

Every bug becomes a permanent check. The Darwin Gödel Machine authors found that objective hacking (gaming the score rather than solving the task) rose when the checks were visible to the agent, so acceptance tests stay outside the builder's reach.

<!-- views: ai architecture -->
### How to build it

- **Golden master (a reference output frozen before the build) first:** before any engine existed, a reference prototype produced three numbers and a hash; that hash never moved across twelve stages.
- **Spec sliced per stage;** a 15-line instruction file.
- **Permissions as guides:** editing tests and reference files is denied. Deny rules on file tools did not stop shell commands, so an OS-level sandbox closed that gap. Guard changes went in as three commits: lift, patch, restore.
- **Declared build stage:** checks for unbuilt stages skip, and a deliberately planted typo confirmed real defects fail loudly instead of skipping.

<!-- views: ai architecture deployment -->
### Testing

| Layer | Exact test | Method | Status |
|---|---|---|---|
| Reference | Three numbers and a hash match the prototype at every stage | Golden master | Done |
| Anti-stub | Triple every duration; the schedule must change | Anti-stub test (a test that catches code faking its answers) | Done |
| Acceptance | 82 tests the builder cannot edit | Locked acceptance suite | Done |
| Optimality | 1.13% average gap; 72 of 96 optimal | External oracle (published optima) | Done |
| Parity | Within 2.0% and 0.2% of a commercial tool | Differential test | Done |
| Interface | Browser walk found a fully tested exporter with no button | End-to-end (through the whole flow, as a user would) walk | Done |
| Checks themselves | Every check seen to fail before trusted; five checks verified nothing until fixed | Planted failures | Done |
| Contract | Front-end values match engine options (a mismatch silently routed users to the offline engine) | Contract tests (checks that two components agree on what they exchange) | Add |
| Feasibility | No resource over capacity at any time; every link respected | Property tests (generated inputs that try to break a stated rule) on random instances | Add |
| Port | Browser port and Python engine agree on random instances | Differential test | Add |
| Scale | Run time on large networks | Performance test | Add |

<!-- views: ai deployment -->
### Security hardening

- **Schedule imports:** disable XML external entities (a parser feature that can read local files), cap archive expansion, limit file sizes.
- **Client exports are confidential:** stored encrypted, access by project.
- **Intellectual property:** a browser port exposes engine code; keep the reference engine server-side where IP matters. A granted patent covers mechanisms the engine reproduces, so a freedom-to-operate review comes before any external use.
- **Builder permissions:** tests and references read-only at the OS level, not just by instruction.

<!-- views: deployment -->
### Deployment and environments

| Environment | Role | Notes |
|---|---|---|
| E1 browser port | Offline exploration | Fast; code is visible |
| E4 server engine | Large instances, verified answers | Versioned and fingerprinted |
| E0 desktop | Confidential client exports | No upload needed |

<!-- views: all -->
### Problems and learnings

- **Checks that checked nothing:** one compared a value with itself; another checked an exporter against a copy of its own formula.
- **Silent, plausible failures:** the calendar unit mismatch; the dropdown mismatch; a three-digit-only pattern that made one component vanish without warning.
- **Unparsed vendor constructs:** one was footnoted and the exports then wrongly declared formula-free. Unparsed means an open question.
- **The learning:** every check has to be seen to fail.

<!-- views: all (rows filtered by the View column) -->
### Open gaps and fixes

| View | Gap | Fix |
|---|---|---|
| product | "Digital twin" over-claims. | Call it a planning twin until it is synchronised with progress data. |
| ai | No AI in the core, correctly; template suggestions need an eval. | Confirm-only templates with logged acceptance. |
| architecture | Two engines (browser and server) can drift. | Differential tests and an engine fingerprint shown in the interface. |
| deployment | Patent exposure. | Freedom-to-operate review before release. |

<!-- views: all -->
### Research foundation

Research papers first, then standards and official guidance, then practitioner sources. Each source is listed with what it underpins in this blueprint.

| Source | Type | What it underpins here | Link |
|---|---|---|---|
| Blazewicz, J., Lenstra, J. K. & Rinnooy Kan, A. H. G. (1983). *Scheduling subject to resource constraints: classification and complexity.* Discrete Applied Mathematics, 5(1), 11–24. | Peer-reviewed paper | Resource-constrained scheduling is NP-hard. | [DOI](https://doi.org/10.1016/0166-218X(83)90012-4) |
| Kolisch, R. & Sprecher, A. (1997). *PSPLIB – A project scheduling problem library.* European Journal of Operational Research, 96(1), 205–216. | Peer-reviewed paper | The standard benchmark library with known optima. | [DOI](https://doi.org/10.1016/S0377-2217(96)00170-1) |
| Kolisch, R. & Hartmann, S. (2006). *Experimental investigation of heuristics for resource-constrained project scheduling: An update.* European Journal of Operational Research, 174(1), 23–37. | Peer-reviewed paper | Comparison of RCPSP heuristics. | [DOI](https://doi.org/10.1016/j.ejor.2005.01.065) |
| Valls, V., Ballestín, F. & Quintanilla, S. (2005). *Justification and RCPSP: A technique that pays.* European Journal of Operational Research, 165(2), 375–386. | Peer-reviewed paper | Justification (forward–backward improvement). | [DOI](https://doi.org/10.1016/j.ejor.2004.04.008) |
| Gonçalves, J. F., Resende, M. G. C. & Mendes, J. J. M. (2011). *A biased random-key genetic algorithm with forward-backward improvement for the resource constrained project scheduling problem.* Journal of Heuristics, 17(5), 467–486. | Peer-reviewed paper | Serial schedule generation plus forward–backward improvement in a strong heuristic. | [DOI](https://doi.org/10.1007/s10732-010-9142-2) · [Open copy](https://core.ac.uk/download/47139202.pdf) |
| *Insertion algorithms with justification for solving the resource-constrained project scheduling problem.* Decision Making in Manufacturing and Services (2016–2017). | Peer-reviewed paper | Insertion algorithms with justification tested on the benchmark library. | [Link](https://journals.agh.edu.pl/dmms/article/view/2247) |
| Kelley, J. E. (1961). *Critical-path planning and scheduling: Mathematical basis.* Operations Research, 9(3), 296–320. | Peer-reviewed paper | Time–cost trade-off. | [DOI](https://doi.org/10.1287/opre.9.3.296) |
| Kritzinger, W., Karner, M., Traar, G., Henjes, J. & Sihn, W. (2018). *Digital twin in manufacturing: A categorical literature review and classification.* IFAC-PapersOnLine, 51(11), 1016–1022. | Peer-reviewed paper | Digital model, digital shadow and digital twin as distinct tiers. | [DOI](https://doi.org/10.1016/j.ifacol.2018.08.474) |
| Article on digital twin maturity in construction projects, *Buildings*, 14(8), 2349 (synchronisation, fidelity and maturity tiers). | Peer-reviewed paper | Maturity tiers for twins in construction. | [Link](https://www.mdpi.com/2075-5309/14/8/2349) |
| Barr, E. T., Harman, M., McMinn, P., Shahbaz, M. & Yoo, S. (2015). *The oracle problem in software testing: A survey.* IEEE Transactions on Software Engineering, 41(5), 507–525. | Peer-reviewed paper | Oracles for testing: golden master and published optima. | [DOI](https://doi.org/10.1109/TSE.2014.2372785) |
| Zhong, Z., Raghunathan, A. & Carlini, N. (2025). *ImpossibleBench: Measuring LLMs' propensity of exploiting test cases.* arXiv 2510.20270 (ICLR 2026 poster). | Peer-reviewed paper | Why acceptance tests stay outside the builder's reach. | [arXiv](https://arxiv.org/abs/2510.20270) |
| Zhang, J., Hu, S., Lu, C., Lange, R. & Clune, J. (2025). *Darwin Gödel Machine: Open-ended evolution of self-improving agents.* arXiv 2505.22954. | Preprint | Objective hacking rises when checks are visible. | [arXiv](https://arxiv.org/abs/2505.22954) |
| Digital Twin Consortium (2020). *Digital Twin Consortium defines digital twin* (virtual representation synchronised at a specified frequency and fidelity). | Standard | Industry definition: synchronised at a specified frequency and fidelity. | [Link](https://www.digitaltwinconsortium.org/2020/12/digital-twin-consortium-defines-digital-twin) |
| OWASP Cheat Sheet Series. *XML External Entity Prevention.* | Standard | Safe XML parsing for schedule imports. | [Link](https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html) |

<!-- views: all -->
### Research pressure test

| Claim in this blueprint | Verdict | Evidence | Action taken |
|---|---|---|---|
| Justification is a standard ingredient of strong heuristics. | Supported | Valls et al. (2005) [DOI](https://doi.org/10.1016/j.ejor.2004.04.008); Gonçalves et al. (2011) [DOI](https://doi.org/10.1007/s10732-010-9142-2); Insertion algorithms with justification, Decision Making in Manufacturing and Services [Link](https://journals.agh.edu.pl/dmms/article/view/2247) | Kept. |
| A planning model without live synchronisation is not yet a digital twin. | Supported | Digital Twin Consortium (2020) [Link](https://www.digitaltwinconsortium.org/2020/12/digital-twin-consortium-defines-digital-twin); Kritzinger et al. (2018) [DOI](https://doi.org/10.1016/j.ifacol.2018.08.474) | Kept; the name stays, with the honesty note. |
| 1.13% average gap; 72 of 96 optimal; parity within 2.0% and 0.2%. | Internal measurement | Recomputed or internal record | Kept exactly. |

