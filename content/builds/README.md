# Build dossiers

One dossier per build. Each dossier feeds the build's room on the portfolio and, for platform builds, its tool page on the Spur Labs site. Content is written here first, reviewed, then published.

## What a dossier holds

| Section | What goes in it | Where it shows |
|---|---|---|
| **Overview** | Name, one-line promise, the problem, who uses it. Already on the site. | Room: Overview tab |
| **Target architecture** | The architecture the tool *should* have, not the one in the codebase today. Modelled in ArchiMate (Archi) in three layers: business (who uses it and for what), application (components, services, data) and technology (runtime, storage, AI services, hosting). | Room: new Architecture tab, replacing the knowledge-graph slot |
| **The choices we made** | 3 to 5 decisions, each as: the question, the options considered, what was chosen, and why. | Room: new "Build story" tab |
| **What broke along the way** | 3 to 5 real failures, each as: what broke, how it showed up, the root cause, the fix. | Room: "Build story" tab |
| **How we tested it before calling it done** | The checks that had to pass: test suites, evaluation sets, reconciliations, reviews, and the bar each had to clear. | Room: "Build story" tab |
| **Screens** | Captured and designed screens. Already on the site. | Room: screens |

No dossier mentions an employer, a client or deployment of the tool itself. The deployment stack is described once, in About.

## How the architecture is produced

1. For each tool, a target model in ArchiMate: actors and roles, business processes and services, application components and services, data objects, technology nodes and system software, and the relationships between them.
2. Saved as an Open Group Exchange Format file (`architecture/<slug>.xml`) that opens directly in Archi, so it can be edited there.
3. Rendered to an image in the Spur Labs design (dark, Geist, hairline boxes, one muted accent) for the portfolio room and the Spur Labs tool page.

## Files

- `index.json`: every build with its tier, AI technology, repositories, evidence files found in the repos, and the status of each section.
- `_template.md`: the dossier template.
- `candidates.md`: tools that could be added.
- `<slug>.md`: one dossier per build (created as content arrives).

## Order of work

1. Agree the structure (this file) and the list of tools, including the new ones.
2. Collect the source details: the material the owner is supplying, plus what the repos show (progress logs, known-gaps files, QA reports, test suites, commit history).
3. Draft the dossiers, platform builds first.
4. Build the target architectures.
5. Review, then publish to the portfolio and the Spur Labs site.
