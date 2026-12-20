import type { Metadata } from 'next';
import Link from 'next/link';
import BlueprintShell from '@/components/blueprints/BlueprintShell';
import { blueprintList, blueprintSlugs, renderBlueprint } from '@/lib/blueprints';

export function generateStaticParams() {
  return blueprintSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const { meta } = renderBlueprint(params.slug);
  return { title: `${meta.title} blueprint | Raunaq Rakesh`, description: meta.headline };
}

export default function BlueprintPage({ params }: { params: { slug: string } }) {
  const { meta, preambleHtml, sections } = renderBlueprint(params.slug);
  const list = blueprintList();
  const i = list.findIndex((b) => b.slug === meta.slug);
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];
  return (
    <BlueprintShell crumb={meta.title}>
      <article data-blueprint-slug={meta.slug}>
        <div className="bp-preamble" dangerouslySetInnerHTML={{ __html: preambleHtml }} />
        {sections.map((s) => (
          <section key={s.title} className="bp-sec" data-views={s.views ? s.views.join(' ') : undefined} data-section={s.title}>
            <h2>{s.title}</h2>
            <div dangerouslySetInnerHTML={{ __html: s.html }} />
          </section>
        ))}
      </article>
      <nav className="bp-pager label" aria-label="More blueprints">
        <Link href={`/blueprints/${prev.slug}/`} data-bp-link>
          ← {prev.title}
        </Link>
        <Link href="/blueprints/" data-bp-link>
          All fourteen
        </Link>
        <Link href={`/blueprints/${next.slug}/`} data-bp-link>
          {next.title} →
        </Link>
      </nav>
    </BlueprintShell>
  );
}
