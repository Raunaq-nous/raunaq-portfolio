---
slug: "across"
title: "Across all fourteen"
---
## Across all fourteen {#across}

### The problems that repeated

- **Verification without validation.** Builds passed every gate against premises nobody had checked (the Work Plan Optimizer, the Prediction Scorer's 85 features).
- **Checks that could not fail.** Self-comparisons, self-computed fixtures, guards that never fire, a gate that read last run's files. Every check now has to be seen to fail.
- **Environment parity.** Fonts, voices, gateways, firewalls and local folders differed between test and production in nearly every build.
- **Silent fallbacks and silent transforms.** A gateway (a single controlled route for all model calls) bypass, a doubled identity claim, a calendar unit mismatch, a dropdown routing to the wrong engine.
- **Data that lies.** File names, typed headlines, error pages that load, inherited constants.
- **Governance late.** Approved tools, data classification and where work may run were decided after building.
- **Instruction debt.** Rules accumulated in prompts and chat history and silently conflicted.

### The learnings that held

- Start from one decision with one owner, and validate the premise with a practitioner before building past a mock.
- Keep the core deterministic (same input, same output, every time); let models read, extract, rank and draft.
- Write acceptance as what a user does and sees; make exemplars into tests.
- Separate the builder from the judge, and keep tests and references out of the builder's reach at the operating-system level.
- Tag every number with its origin, its source and its "as of" date.
- Read firewall, identity and policy rules as the specification, and open governance on day one.
- Prove the tests: planted failures, mutation testing (planting small faults to see whether the tests catch them), independent oracles.

### Where each tool runs

| Tool | Now | Next |
|---|---|---|
| Hyper-Personalized Learning | E1 page, E7 phone | Learning platform for teams |
| Career Operating System | E2 small server | E0 desktop option |
| Prediction Scorer | Cloud development and CI (continuous integration: automatic build and test on every change) | E3 or E4 with managed PostgreSQL |
| Land Records Verifier | E3 demo, E0 private mode | Offline desktop build |
| Portfolio Dashboard | E3 serverless (code run per request by the host, with no server to manage) | E4 with connectors |
| Work Plan Optimizer | E3 serverless | E4 behind single sign-on (one company login for every app) |
| Approval Workflow Agents | E1 pages | E5 proof, then E4 durable workflows |
| AI Value Estimator | E0 replay | E4 live, E5 client tenant |
| Opportunity Finder | E4 cloud, E1 artifact | Scaled pilot |
| Future Probability Simulator | E4 cloud, E0 laptop | Staging and alerting; E6 option |
| Readiness Checker | E0 laptop | E4 with connectors |
| Digital Twin Builder | E1 port, server engine | E4 after freedom-to-operate review |
| Benchmark Library | E4 platform | Separated database roles |
| Cost Modeler | E4 library | Back-tested pilot |

### How the tools connect

- **Evidence Verifier** (quote checks and highlighted screenshots) runs under the learning book, the Opportunity Finder, the Approval Workflow Agents and the Prediction Scorer's notebook.
- **The Digital Twin Builder's engine** powers the Work Plan Optimizer.
- **The Future Probability Simulator's schedule engine** runs inside the Readiness Checker; the **Benchmark Library** is its outside view.
- **The Portfolio Dashboard** shows what the engines produce.
- **Codebase Mapper** keeps agent-written code legible to the next builder.

### Method sources

Böckeler on spec-driven development tools (martinfowler.com, 2025); Anthropic on building effective agents and on harnesses for long-running agents (2025–2026); Kent Beck on test-driven development with AI builders; Hamel Husain on error analysis (reading real outputs to sort failures into types); Shankar et al., *Who Validates the Validators?* (UIST 2024); [OWASP ASVS 5.0](https://github.com/OWASP/ASVS); [SLSA levels](https://slsa.dev/spec/v1.1/levels); [Hypothesis](https://github.com/hypothesisworks/hypothesis) for property-based testing; [twelve-factor dev/prod parity](https://en.wikipedia.org/wiki/Twelve-Factor_App_methodology).

[Back to the headlines](#headlines)

