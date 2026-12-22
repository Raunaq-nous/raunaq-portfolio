// Build-time renderer for the blueprint content files in content/blueprints.
// The Markdown is the source; nothing here rewrites its words. Sections are wrapped so the view
// switcher can show or hide them, tables and formulas get their own scroll containers, research
// source types become badges, and internal-only passages are resolved for the public or internal build.
import fs from 'node:fs';
import path from 'node:path';
import { Marked, type Tokens } from 'marked';

const DIR = path.join(process.cwd(), 'content/blueprints');
const STORE = path.join(process.cwd(), '.blueprints-pack/internal');
export const INTERNAL = process.env.BLUEPRINTS_INTERNAL === '1';
export const WITHHELD = 'Security specifics withheld pending review.';

export const VIEWS = [
  { key: 'full', label: 'Full blueprint' },
  { key: 'product', label: 'Product manager' },
  { key: 'ai', label: 'AI engineer' },
  { key: 'architecture', label: 'Technical architect' },
  { key: 'deployment', label: 'Deployment engineer' },
] as const;
export type ViewKey = (typeof VIEWS)[number]['key'];
const ROLE_KEYS = ['product', 'ai', 'architecture', 'deployment'];

export const SOURCE_TYPES = [
  'Peer-reviewed paper',
  'Preprint',
  'Book',
  'Standard',
  'Official guidance',
  'Technical report',
  'Vendor documentation',
  'Industry report',
  'Practitioner',
  'Tertiary',
];

export interface BlueprintMeta {
  slug: string;
  title: string;
  order: number;
  headline: string;
  overview: Record<string, string>;
}

function readFile(name: string) {
  const raw = fs.readFileSync(path.join(DIR, `${name}.md`), 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${name}: missing front matter`);
  return { fm: m[1], body: m[2] };
}

// Front matter values are written as JSON strings by the splitter, so they parse without a YAML library.
function parseFrontMatter(fm: string) {
  const out: Record<string, unknown> = {};
  let current: Record<string, string> | null = null;
  for (const line of fm.split('\n')) {
    const nested = line.match(/^ {2}("(?:[^"\\]|\\.)*"): (.*)$/);
    if (nested && current) {
      current[JSON.parse(nested[1])] = JSON.parse(nested[2]);
      continue;
    }
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (!m) continue;
    if (m[2] === '') {
      current = {};
      out[m[1]] = current;
    } else {
      current = null;
      out[m[1]] = JSON.parse(m[2]);
    }
  }
  return out;
}

export function blueprintSlugs(): string[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => f.replace(/\.md$/, ''));
}

export function blueprintList(): BlueprintMeta[] {
  return blueprintSlugs()
    .map((s) => parseFrontMatter(readFile(s).fm) as unknown as BlueprintMeta)
    .sort((a, b) => a.order - b.order);
}

/** Puts internal passages back (internal build) or replaces them with one line (public build). */
export function resolveVisibility(md: string): { md: string; withheld: number } {
  let withheld = 0;
  const fragment = (id: string) => {
    const p = path.join(STORE, `${id}.md`);
    return INTERNAL && fs.existsSync(p) ? fs.readFileSync(p, 'utf8').replace(/\n$/, '') : null;
  };
  md = md.replace(/^\| <!-- visibility: internal id=([\w-]+) --><!-- \/visibility --> \|([ |]*)$/gm, (_, id: string, rest: string) => {
    const f = fragment(id);
    if (f !== null) return f;
    withheld++;
    return `| ${WITHHELD} |${rest}`;
  });
  md = md.replace(/<!-- visibility: internal id=([\w-]+) -->\n<!-- \/visibility -->/g, (_, id: string) => {
    const f = fragment(id);
    if (f !== null) return f;
    withheld++;
    return WITHHELD;
  });
  return { md, withheld };
}

/** Blueprint slug -> the build (portfolio project slug) it belongs to. */
export const BUILD_OF: Record<string, string> = {
  learning: 'hyper-personalized-learning',
  career: 'career-os',
  prediction: 'hitman',
  records: 'bhoomi-setu',
  portfolio: 'portfolio-dashboard',
  workplan: 't-minus',
  approvals: 'approval-workflow-agents',
  value: 'cartograph',
  opportunity: 'opportunity-map',
  simulator: 'risk-analysis',
  readiness: 'readiness-checker',
  twin: 'generative-scheduler',
  benchmark: 'precedent',
  cost: 'costline',
};
export const BLUEPRINT_OF: Record<string, string> = Object.fromEntries(Object.entries(BUILD_OF).map(([b, p]) => [p, b]));
// Hindsight is the same family as Precedent and carries the same blueprint.
BLUEPRINT_OF['hindsight'] = 'benchmark';

// Links inside the content: a blueprint anchor opens that build's blueprint page, and every other anchor
// points at whichever shared page holds the heading. Heading ids carry a "bp-" prefix.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
const PAGE_OF: Record<string, string> = { _index: '/thinking/method/', _across: '/thinking/across/', _bibliography: '/thinking/bibliography/' };
let anchorPage: Map<string, string> | null = null;
function anchors() {
  if (anchorPage) return anchorPage;
  anchorPage = new Map();
  for (const f of [...blueprintSlugs(), ...Object.keys(PAGE_OF)]) {
    const page = PAGE_OF[f] ?? `/work/${BUILD_OF[f]}/blueprint/`;
    for (const m of readFile(f).body.matchAll(/^#+ .*\{#([\w-]+)\}\s*$/gm)) anchorPage.set(m[1], page);
  }
  return anchorPage;
}
function href(h: string, slugs: Set<string>) {
  if (!h.startsWith('#')) return h;
  const id = h.slice(1);
  if (slugs.has(id) && BUILD_OF[id]) return `${BASE}/work/${BUILD_OF[id]}/blueprint/`;
  return `${BASE}${anchors().get(id) ?? PAGE_OF._index}#bp-${id}`;
}

function makeMarked(headingShift: number) {
  const slugs = new Set(blueprintSlugs());
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const inner = this.parser.parseInline(tokens);
        const m = inner.match(/^(.*?)\s*\{#([\w-]+)\}$/);
        const level = Math.min(6, Math.max(1, depth + headingShift));
        if (m) return `<h${level} id="bp-${m[2]}">${m[1]}</h${level}>\n`;
        return `<h${level}>${inner}</h${level}>\n`;
      },
      table(token: Tokens.Table) {
        const cell = (c: Tokens.TableCell, tag: string) => {
          let html = this.parser.parseInline(c.tokens);
          if (tag === 'td' && SOURCE_TYPES.includes(c.text.trim())) html = `<span class="bp-badge">${html}</span>`;
          return `<${tag}>${html}</${tag}>`;
        };
        const head = `<tr>${token.header.map((c) => cell(c, 'th')).join('')}</tr>`;
        const rows = token.rows.map((r) => `<tr>${r.map((c) => cell(c, 'td')).join('')}</tr>`).join('');
        return `<div class="bp-scroll" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table><thead>${head}</thead><tbody>${rows}</tbody></table></div>\n`;
      },
      code({ text, lang }: Tokens.Code) {
        const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        return `<div class="bp-scroll" tabindex="0" role="region" aria-label="Formula, scrolls sideways"><pre class="bp-formula" data-lang="${lang || 'text'}"><code>${esc}</code></pre></div>\n`;
      },
      link({ href: h, title, tokens }: Tokens.Link) {
        const inner = this.parser.parseInline(tokens);
        const target = href(h, slugs);
        const ext = /^https?:\/\//.test(target);
        return `<a href="${target}"${title ? ` title="${title}"` : ''}${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${inner}</a>`;
      },
    },
  });
  return marked;
}

export interface RenderedSection {
  title: string;
  views: string[] | null; // null: visible in every view
  html: string;
}

/** Splits a chapter body into its preamble and its "###" sections, each with its view tag. */
function splitSections(md: string) {
  const lines = md.split('\n');
  const first = lines.findIndex((l, i) => l.startsWith('### ') || (l.startsWith('<!-- views:') && lines[i + 1]?.startsWith('### ')));
  const preamble = lines.slice(0, first < 0 ? lines.length : first).join('\n');
  const sections: { title: string; views: string | null; body: string }[] = [];
  if (first >= 0) {
    let i = first;
    while (i < lines.length) {
      let views: string | null = null;
      if (lines[i].startsWith('<!-- views:')) {
        views = lines[i].replace('<!-- views:', '').replace('-->', '').trim();
        i++;
      }
      const title = lines[i].replace(/^### /, '');
      let j = i + 1;
      while (j < lines.length && !lines[j].startsWith('### ') && !(lines[j].startsWith('<!-- views:') && lines[j + 1]?.startsWith('### '))) j++;
      sections.push({ title, views, body: lines.slice(i + 1, j).join('\n') });
      i = j;
    }
  }
  return { preamble, sections };
}

function parseGapRows(body: string) {
  return body
    .split('\n')
    .filter((l) => l.startsWith('|') && !/^\|\s*View\s*\|/.test(l) && !/^\|[\s|:-]+\|$/.test(l))
    .map((l) => l.split('|').slice(1, -1).map((c) => c.trim()))
    .map(([view, gap, fix]) => ({ view, gap, fix }));
}

export function renderBlueprint(slug: string) {
  const { fm, body } = readFile(slug);
  const meta = parseFrontMatter(fm) as unknown as BlueprintMeta;
  const { md, withheld } = resolveVisibility(body);
  const marked = makeMarked(0);
  const { preamble, sections } = splitSections(md);
  const out: RenderedSection[] = sections.map((s) => {
    const tag = s.views || '';
    const isAll = !s.views || tag.startsWith('all');
    const views = isAll ? null : tag.split(/\s+/).filter((v) => ROLE_KEYS.includes(v));
    let html: string;
    if (s.title === 'Open gaps and fixes') {
      const rows = parseGapRows(s.body);
      const inline = (t: string) => marked.parseInline(t) as string;
      const full = `<ul class="bp-gaps-full">${rows.map((r) => `<li>${inline(r.gap)} Fix: ${inline(r.fix)}</li>`).join('')}</ul>`;
      const roles = rows
        .map((r) => `<div class="bp-gap-role" data-only-view="${r.view}"><p class="label">Open gap</p><p>${inline(r.gap)} Fix: ${inline(r.fix)}</p></div>`)
        .join('');
      html = full + roles;
    } else {
      html = marked.parse(s.body) as string;
    }
    return { title: s.title, views, html };
  });
  return { meta, preambleHtml: marked.parse(preamble) as string, sections: out, withheld };
}

export function renderPage(name: '_index' | '_across' | '_bibliography') {
  const { fm, body } = readFile(name);
  const meta = parseFrontMatter(fm) as { slug: string; title: string };
  const marked = makeMarked(name === "_across" ? 0 : 1);
  let src = body;
  if (name === '_bibliography') src = linkUsedIn(src);
  return { meta, html: marked.parse(src) as string };
}

// Bibliography: turn "Used in: Tool, Tool." into links back to each blueprint.
function linkUsedIn(md: string) {
  const bySlug = new Map(blueprintList().map((b) => [b.title, b.slug]));
  return md.replace(/\*Used in:\* ([^\n]+?)\.(\s*)$/gm, (_, list: string, tail: string) => {
    const linked = list
      .split(', ')
      .map((name) => {
        const s = bySlug.get(name.trim());
        if (s) return `[${name}](#${s})`;
        if (name.trim() === 'Shared method') return `[${name}](#method)`;
        return name;
      })
      .join(', ');
    return `*Used in:* ${linked}.${tail}`;
  });
}
