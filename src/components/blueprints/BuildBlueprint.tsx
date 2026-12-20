import ViewSwitcher from './ViewSwitcher';
import { BLUEPRINT_OF, renderBlueprint } from '@/lib/blueprints';

/** The build's blueprint, inside its own project page, readable in five role views. */
export default function BuildBlueprint({ slug }: { slug: string }) {
  const bp = BLUEPRINT_OF[slug];
  if (!bp) return null;
  const { preambleHtml, sections } = renderBlueprint(bp);
  return (
    <section id="blueprint" className="wrap mt-24 scroll-mt-24 lg:mt-36" data-blueprint aria-label="Blueprint">
      <p className="label text-grey-2">Blueprint</p>
      <div className="mt-6">
        <ViewSwitcher />
      </div>
      <article className="bp-prose mt-10" data-blueprint-slug={bp}>
        <div className="bp-preamble" dangerouslySetInnerHTML={{ __html: preambleHtml }} />
        {sections.map((s) => (
          <section key={s.title} className="bp-sec" data-views={s.views ? s.views.join(' ') : undefined} data-section={s.title}>
            <h3>{s.title}</h3>
            <div dangerouslySetInnerHTML={{ __html: s.html }} />
          </section>
        ))}
      </article>
    </section>
  );
}
