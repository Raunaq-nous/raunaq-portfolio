# Raunaq Rakesh, portfolio

Think. Build. Solve. Source for https://raunaq-nous.github.io/raunaq-portfolio/

Next.js (static export), TypeScript and one plain stylesheet. No CSS framework, no runtime data calls.

```bash
npm install
npm run dev      # http://localhost:3000/raunaq-portfolio
npm run build    # writes out/, then adds the redirects for old addresses
```

## Pages

| Address | What it is | Source |
| --- | --- | --- |
| `/` | Home | `src/app/page.tsx` |
| `/work/` | All 32 builds, grouped | `src/app/work/page.tsx` |
| `/work/<slug>/` | One landing page per tool: screens, demo, how it works, build story, stack | `src/app/work/[slug]/page.tsx` |
| `/work/<slug>/blueprint/` | The full blueprint, whole or as one role | `src/app/work/[slug]/blueprint/page.tsx` |
| `/strategy/` | Roles and projects | `src/app/strategy/page.tsx` |
| `/beyond/` | Parikshit, the papers, Madcue | `src/app/beyond/page.tsx` |
| `/thinking/` | Curiosities, notebooks, build log, shared method, mental models | `src/app/thinking/` |
| `/about/` | Bio, education, skills, certificates | `src/app/about/page.tsx` |
| `/classic/` | The previous site, linked quietly at the foot of every page | branch `classic-v1` |

## Design

The design comes from the Figma page "Ramp direction: full landing page". Every colour, size and radius
is a variable at the top of `src/app/globals.css`. The visual on each tool tile lives in
`src/components/Signature.tsx`; artwork is in `public/media/art/`.

## Editing content

Components hold no long copy. Change these files instead:

| What | Where |
| --- | --- |
| Order, groups and one-line descriptions of builds | `src/data/tools.ts` |
| Build copy, tags, repo, live link | `src/data/builds.ts`, `src/data/projects.ts` |
| Screens, captions, features, how it works, demo | `public/media/projects/<slug>/tour.json` |
| Build stories | `content/build-logs.json` |
| Blueprints | `content/blueprints/` |
| Roles and engagements | `src/data/battles.ts`; the home page cards and short lines are in `src/data/notes.ts` |
| Papers and research threads | `src/data/research.ts` |
| Curiosities | `src/data/curiosities.ts`, `src/data/notes.ts` |
| Notebooks | `public/notebooks/<id>/notebook-data.js` (built by `tools/`), diagrams in `content/notebooks/figures.json` |
| Bio, skills, certificates | `src/data/site.ts`, `src/data/skills.ts` |
| Photos | `src/data/assets.ts`, files in `public/media/memories/<role>/` |

- **Stack scan**: `node scripts/stack-graph.mjs <slug> <repo-dir>` writes `public/media/projects/<slug>/stack.json`.
- **Paper snapshots and notebook sources**: run the "Capture paper snapshots" and "Capture research evidence" workflows.
- **Blueprints**: passages marked internal show "Security specifics withheld pending review." `BLUEPRINTS_INTERNAL=1 npm run build`
  builds the internal edition from the git-ignored `.blueprints-pack/internal/` folder. `scripts/blueprints/split-pack.mjs`
  regenerates the content files and `verify-split.mjs` proves they are an exact split.

## Checks

Run after a build:

```bash
python3 scripts/checks/content.py   # all copy still appears on the site
python3 scripts/checks/links.py     # no broken internal links
node scripts/checks/pages.cjs       # errors, overflow and accessibility on every page
```

## Publishing

A push to `main` builds the site, builds `classic-v1` into `out/classic` (`scripts/classic.sh`) and deploys both to GitHub Pages.
