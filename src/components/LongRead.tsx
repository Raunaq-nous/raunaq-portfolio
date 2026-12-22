import Shell from './Shell';
import Catalogue from './Catalogue';
import { NextBook, Spread } from './Spread';

/** A long page rendered from Markdown, bound as a book: opening spread, contents, then the text. */
export default function LongRead({ id, title, html, lede, search }: { id: string; title: string; html: string; lede: string; search?: string }) {
  const body = html.replace(/<h[12][^>]*>[\s\S]*?<\/h[12]>\n?/, (m) => (/^<h1/.test(m) || m.includes('bp-top') ? '' : m));
  const toc = [...body.matchAll(/<h([1-3]) id="([^"]+)">([\s\S]*?)<\/h\1>/g)].map((m) => ({ id: m[2], t: m[3].replace(/<[^>]+>/g, '') }));
  const plain = (s: string) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, '’');
  return (
    <Shell>
      <Spread id={id} title={title} line={lede} contents={toc.length < 9 ? toc.map((x) => [plain(x.t), `#${x.id}`]) : undefined} />
      <section className="section"><div className="read"><aside aria-label="On this page">{toc.map((x) => <a key={x.id} href={`#${x.id}`} dangerouslySetInnerHTML={{ __html: x.t }} />)}</aside>{search ? <div><Catalogue html={body} label={search} /></div> : <div className="prose" dangerouslySetInnerHTML={{ __html: body }} />}</div></section>
      <NextBook id={id} />
    </Shell>
  );
}
