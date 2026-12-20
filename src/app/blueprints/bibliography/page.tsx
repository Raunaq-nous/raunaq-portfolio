import type { Metadata } from 'next';
import BlueprintShell from '@/components/blueprints/BlueprintShell';
import { renderPage } from '@/lib/blueprints';

export const metadata: Metadata = { title: 'Bibliography | Blueprints | Raunaq Rakesh' };

export default function Bibliography() {
  const { html } = renderPage('_bibliography');
  return (
    <BlueprintShell crumb="Bibliography" switcher={false}>
      <h1>Bibliography</h1>
      <div className="bp-bib" dangerouslySetInnerHTML={{ __html: html }} />
    </BlueprintShell>
  );
}
