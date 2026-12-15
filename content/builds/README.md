# Build dossiers

One dossier per build. Each dossier feeds the build's room on the portfolio and, for platform builds, its tool page on the Spur Labs site. Content is written here first, reviewed, then published.

## What a dossier holds

| Section | What goes in it | Where it shows |
|---|---|---|
| **Overview** | Name, one-line promise, the problem, who uses it. Already on the site. | Room: Overview tab |
| **Target architecture** | The architecture the tool *should* have, not the one in the codebase today, drawn with Archify. Each diagram is organised in three bands borrowed from ArchiMate: who uses it and for what, the application (components, services, data, AI), and the technology underneath (runtime, storage, model hosting). | Room: new Architecture tab, replacing the knowledge-graph slot |
| **The choices we made** | 3 to 5 decisions, each as: the question, the options considered, what was chosen, and why. | Room: new "Build story" tab |
| **What broke along the way** | 3 to 5 real failures, each as: what broke, how it showed up, the root cause, the fix. | Room: "Build story" tab |
| **How we tested it before calling it done** | The checks that had to pass: test suites, evaluation sets, reconciliations, reviews, and the bar each had to clear. | Room: "Build story" tab |
| **Screens** | Captured and designed screens. Already on the site. | Room: screens |

No dossier mentions an employer, a client or deployment of the tool itself. The deployment stack is described once, in About.

## How the architecture is produced

Tool: **Archify** (open source, MIT), with ArchiMate's three layers as the structure.

1. For each tool, write the target architecture as an Archify description: components, data stores, AI services and external systems, grouped into three bands (business, application, technology), with the main flows between them.
2. Archify renders it as one self-contained, interactive HTML file (click a component to see what it does, trace a path), with a dark theme, plus a PNG or SVG export.
3. The interactive file goes in the room's Architecture tab; the image goes on the Spur Labs tool page.
4. Diagrams describe the target design, so components are not pinned to source files.

Why Archify rather than ArchiMate in Archi: Archify's output is web-native, interactive and styled for screens, which suits a portfolio and a product site. ArchiMate is the formal enterprise-architecture standard: rigorous, but its diagrams are dense and notation-heavy, and Archi is a desktop editor whose exports would need restyling. ArchiMate's layering is kept as the way each diagram is organised; a formal ArchiMate model can be produced later for any tool that needs one.

## Files

- `index.json`: every build with its tier, AI technology, repositories, evidence files found in the repos, and the status of each section.
- `_template.md`: the dossier template.
- `candidates.md`: tools that could be added.
- `<slug>.md`: one dossier per build (created as content arrives).

## Order of work

1. Agree the structure (this file) and the list of tools, including the new ones.
2. Collect the source details: the material the owner is supplying, plus what the repos show (progress logs, known-gaps files, QA reports, test suites, commit history).
3. Draft the dossiers, platform builds first.
4. Build the target architectures in Archify.
5. Review, then publish to the portfolio and the Spur Labs site.
