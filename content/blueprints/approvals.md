---
slug: "approvals"
title: "Approval Workflow Agents"
order: 7
headline: "Agents prepare each deliverable in a multi-stage approval process, rules escalate only by exception, and a named person decides at every gate, with a calculation trace behind every number."
overview:
  "Problem": "Approvals are slow because of preparation work and queues, not the decision itself"
  "Users": "Gate owners, preparers, process office"
  "Maths": "Little's Law, queueing at gates, seeded (a fixed random starting point, so runs repeat exactly) Monte Carlo (re-running a model thousands of times with random draws), value × readiness scoring"
  "Stack": "One engine framework, cloned by code parsing; single-file pages for demos"
  "Runs in": "E1 for demos; E4 with a durable workflow engine for production"
  "Maturity": "L1; a five-day proof on real data is the next step"
---
## 7. Approval Workflow Agents {#approvals}

> **Headline:** Agents prepare each deliverable in a multi-stage approval process, rules escalate only by exception, and a named person decides at every gate, with a calculation trace behind every number.

| | |
|---|---|
| Problem | Approvals are slow because of preparation work and queues, not the decision itself |
| Users | Gate owners, preparers, process office |
| Maths | Little's Law, queueing at gates, seeded (a fixed random starting point, so runs repeat exactly) Monte Carlo (re-running a model thousands of times with random draws), value × readiness scoring |
| Stack | One engine framework, cloned by code parsing; single-file pages for demos |
| Runs in | E1 for demos; E4 with a durable workflow engine for production |
| Maturity | L1; a five-day proof on real data is the next step |

<!-- views: product -->
### The problem

Stage-gates, investment committees, credit approvals, procurement and permits all share a shape: work moves through stages, each ending in a decision. Cycle time is dominated by assembling the evidence pack and waiting in queues before gates. Bolting "AI use cases" onto the old process adds tools without cutting time. The general problem is accelerating a multi-stage approval process without giving up human accountability.

<!-- views: product -->
### Product design

- **Design choice:** automate the process the organisation has already simplified, not the technology; fixed workflows with human gates, not autonomous agents, for predictability, an audit trail and a clear answer to "who decides?".
- **Journey:** request enters → agents prepare deliverables → rules watch the clocks → exceptions escalate → the gate owner reviews an evidence pack → decision recorded with its reason → next stage.
- **Scale built:** three engines on one framework. The first two run 34 and 29 agents with 22 and 19 rules.
- **Prioritisation:** a stated rubric scored more than 70 candidate solutions and cut them to 26 plays, 8 on tools the organisation already owns.
- **Metrics:** cycle time per gate, share of deliverables prepared automatically, exception rate, rework.
- **Honesty line:** simulated targets show what is reachable in simulation, not what a pilot has achieved.

<!-- views: architecture -->
### Architecture

**Data pipeline.**

1. **Process documents → process model:** steps, roles, rules and deliverables, each linked to its source.
2. **Engine configuration** generated from the model.
3. **Runtime events:** request submitted, deliverable ready, clock tick.
4. **Agents** (model steps with templates) prepare drafts; a **rules engine** applies service-level timers and escalation; the **gate interface** records decisions.
5. **Audit log and analytics.**

**Stack.** One engine framework cloned by parsing its code rather than editing text, so forecasts and thresholds match across engines by construction; seeded Monte Carlo; single-file published pages for demos. *Recommended for production:* a durable workflow engine (one that persists every step so a process can wait days for a human signal and survive restarts) behind single sign-on (one company login for every app).

**The maths.**

*Little's Law* (a rule linking queue size, arrival rate and waiting time in any stable system):

```text
L = λ · W        work in progress = arrival rate × average time in the system
so W = L / λ     at the same intake, less work in progress means shorter cycle time
```

*Why gates create waits* (Kingman's approximation for a single queue):

```text
W_q ≈ ( ρ / (1 − ρ) ) · ( (c_a² + c_s²) / 2 ) · t_s
ρ = utilisation of the gate,  c = variability of arrivals and service,  t_s = time to decide
ρ/(1−ρ) is 4 at 80% utilisation and 9 at 90%
```

A committee that meets monthly and runs nearly full produces long waits even if each decision is quick.

*Seeded simulation.* Stage durations are drawn from distributions with fixed random seeds, giving P50 and P90 cycle times (percentiles: a P90 time has a 90% chance of not being exceeded). Shared seeds make engines produce identical forecasts for identical inputs.

*Curved cut-lines.* Each play is scored value × readiness. Points with equal score lie on hyperbolas (value = k / readiness), so the cut-lines on the value–readiness chart are curves, and the rubric, not the narrative, places each play.

<!-- views: ai -->
### Where AI sits

Agents draft deliverables from templates and source data; deterministic (same input, same output, every time) rules escalate; people decide.

<!-- views: ai product -->
### How it improves

A lookback agent compares forecast and actual gate durations and learns only from lookbacks a person has checked. Research on self-modifying agents shows they can be steered by poisoned material, which is why learning is gated.

<!-- views: ai architecture -->
### How to build it

- **Spec:** every step, rule and deliverable traces to the process documents; one source register holds every figure; a standing-decision log is read before each build.
- **Harness:** parser-based cloning, full browser runs of every screen, and figure pressure tests.
- **Loop:** build → pressure-test figures → browser run → stakeholder review.
- **Factory:** films and decks read their numbers from an engine run, never from hand copies.

<!-- views: ai architecture deployment -->
### Testing

| Layer | Exact test | Method | Status |
|---|---|---|---|
| Sources | Each step and figure links to a source snapshot | Source verification | Done |
| Figures | 295 figures checked across deck, engines and films | Pressure test | Done |
| Computation | Seeded Monte Carlo; identical forecasts across engines; all rules pass | Deterministic replay | Done |
| Screens | Every screen and both hand-overs | Full browser runs | Done |
| Clones | Configuration schema (the agreed structure of the data) and invariants per engine (no inherited hard stops; rules conversion present) | Contract tests (checks that two components agree on what they exchange) | Add |
| Agent quality | 20–30 agent outputs graded by a domain expert; failures logged into a golden set (expert-verified cases with known right answers) | Error analysis (reading real outputs to sort failures into types) | Add |
| Durability | Kill the worker mid-wait; the process resumes where it was | Chaos test (deliberately breaking a component to see how the system copes) | Add |
| Access | Mobile and accessibility pass | Device and accessibility tests | Add |

<!-- views: ai deployment -->
### Security hardening

- **Excessive agency (LLM03):** agents prepare and never approve; permissions are per action.
- **Segregation of duties:** the preparer can never be the approver, enforced in code.
- **Prompt injection (hidden instructions in content the model reads) via submitted documents (LLM01):** agent outputs pass a human gate before any decision.
- **Audit trail:** append-only, with the reason for every decision.
<!-- visibility: internal id=approvals-1 -->
<!-- /visibility -->
- **Data classification:** production runs on the enterprise cloud with single sign-on, not on public demo pages.

<!-- views: deployment -->
### Deployment and environments

| Environment | Role | Notes |
|---|---|---|
| E1 single-file pages | Demos | Fast to share; can't wait days for a person |
| E5 client tenant | Five-day proof on real data | One interface, real users |
| E4 enterprise cloud | Production | Durable workflow engine, single sign-on, document management |

Long-running workflows replay their history, so changing workflow code needs versioning (patching) for processes already in flight.

<!-- views: all -->
### Problems and learnings

- **Cloning carried hidden constants:** a dropped rules conversion (a screen failed), leftover records creating false links between agents, a hard stop at day 265 inherited from another engine, and a latent sign-off bug.
- **Figure drift:** hand-copied values drifted across deck, engines and films (a process duration and its target were confused in one place) until one source register fixed it.
- **Scope sprawl:** a use-case deck grew to 165 slides before a partner reframed it into problem clusters.
- **The learning:** process first; clones need contracts; one source for every number.

<!-- views: all (rows filtered by the View column) -->
### Open gaps and fixes

| View | Gap | Fix |
|---|---|---|
| product | No realised saving yet. | The five-day proof with a baseline. |
| ai | No expert grading. | Weekly error analysis with one quality owner. |
| architecture | Single-file pages cannot hold long waits. | Durable workflow engine. |
| deployment | Security tested only locally. | Enterprise deployment review. |

<!-- views: all -->
### Research foundation

Research papers first, then standards and official guidance, then practitioner sources. Each source is listed with what it underpins in this blueprint.

| Source | Type | What it underpins here | Link |
|---|---|---|---|
| Little, J. D. C. (1961). *A proof for the queuing formula: L = λW.* Operations Research, 9(3), 383–387. | Peer-reviewed paper | Little's Law linking work in progress, throughput and cycle time. | [DOI](https://doi.org/10.1287/opre.9.3.383) |
| Kingman, J. F. C. (1961). *The single server queue in heavy traffic.* Mathematical Proceedings of the Cambridge Philosophical Society, 57(4), 902–904. | Peer-reviewed paper | Waiting time explodes as a gate approaches full utilisation. | [DOI](https://doi.org/10.1017/S0305004100036094) |
| Cooper, R. G. (1990). *Stage-gate systems: A new tool for managing new products.* Business Horizons, 33(3), 44–54. | Peer-reviewed paper | The stage-gate model these workflows accelerate. | [DOI](https://doi.org/10.1016/0007-6813(90)90040-I) |
| Parasuraman, R. & Manzey, D. H. (2010). *Complacency and bias in human use of automation: An attentional integration.* Human Factors, 52(3), 381–410. | Peer-reviewed paper | Human gates fail when people over-trust automation; gates need real evidence and reasons. | [DOI](https://doi.org/10.1177/0018720810376055) |
| Zhang, J., Hu, S., Lu, C., Lange, R. & Clune, J. (2025). *Darwin Gödel Machine: Open-ended evolution of self-improving agents.* arXiv 2505.22954. | Preprint | Self-improving agents can game what they learn from, so lookbacks are human-checked. | [arXiv](https://arxiv.org/abs/2505.22954) |
| Temporal. *Durable AI* documentation (workflows that wait days for human approval via signals and survive crashes). | Vendor documentation | Durable workflows that wait for human signals and survive restarts. | [Link](https://docs.temporal.io/ai) |

<!-- views: all -->
### Research pressure test

| Claim in this blueprint | Verdict | Evidence | Action taken |
|---|---|---|---|
| ρ/(1−ρ) is 4 at 80% and 9 at 90% utilisation. | Supported | Kingman (1961) [DOI](https://doi.org/10.1017/S0305004100036094) | Recomputed; Kingman's formula is an approximation for a single queue in heavy traffic. |
| Equal value × readiness scores form hyperbolas, so cut-lines curve. | Supported | Recomputed or internal record | Mathematical identity. |
| Simulated cycle-time targets are not pilot results. | Supported | Recomputed or internal record | Kept as an honesty line. |

