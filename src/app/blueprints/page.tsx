import type { Metadata } from 'next';
import Link from 'next/link';
import BlueprintShell from '@/components/blueprints/BlueprintShell';
import { blueprintList, renderPage } from '@/lib/blueprints';

export const metadata: Metadata = {
  title: 'Blueprints | Raunaq Rakesh',
  description: 'Fourteen AI tools, rebuilt as blueprints.',
};

export default function BlueprintsIndex() {
  const { html } = renderPage('_index');
  const list = blueprintList();
  return (
    <BlueprintShell>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <section className="bp-sec" aria-labelledby="bp-all">
        <h2 id="bp-all">The blueprints</h2>
        <ol className="bp-list">
          {list.map((b) => (
            <li key={b.slug}>
              <Link href={`/blueprints/${b.slug}/`} data-bp-link>
                <span className="label text-grey-2">{String(b.order).padStart(2, '0')}</span> {b.title}
              </Link>
              <span className="text-grey-2">{b.headline}</span>
            </li>
          ))}
        </ol>
        <p className="label mt-8 flex flex-wrap gap-6">
          <Link href="/blueprints/across/" className="link-quiet">
            Across all fourteen →
          </Link>
          <Link href="/blueprints/bibliography/" className="link-quiet">
            Bibliography →
          </Link>
        </p>
      </section>
    </BlueprintShell>
  );
}
