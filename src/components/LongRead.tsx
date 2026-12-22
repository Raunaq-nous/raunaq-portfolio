import Shell from './Shell';
import { Btn } from './ui';

/** A long page rendered from Markdown, with its own table of contents. */
export default function LongRead({ title, html, lede }: { title: string; html: string; lede: string }) {
  const body = html.replace(/<h[12][^>]*>[\s\S]*?<\/h[12]>\n?/, (m) => (/^<h1/.test(m) || m.includes('bp-top') ? '' : m));
  const toc = [...body.matchAll(/<h([1-3]) id="([^"]+)">([\s\S]*?)<\/h\1>/g)].map((m) => ({ id: m[2], t: m[3].replace(/<[^>]+>/g, '') }));
  return (
    <Shell>
      <div className="top"><h1 className="display long">{title}</h1><p className="lede">{lede}</p><div className="btns"><Btn href="/thinking/">All thinking</Btn><Btn href="/work/">All builds</Btn></div></div>
      <div className="read"><aside aria-label="On this page">{toc.map((x) => <a key={x.id} href={`#${x.id}`} dangerouslySetInnerHTML={{ __html: x.t }} />)}</aside><div className="prose" dangerouslySetInnerHTML={{ __html: body }} /></div>
    </Shell>
  );
}
