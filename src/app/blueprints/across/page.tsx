import type { Metadata } from 'next';
import BlueprintShell from '@/components/blueprints/BlueprintShell';
import { renderPage } from '@/lib/blueprints';

export const metadata: Metadata = { title: 'Across all fourteen | Blueprints | Raunaq Rakesh' };

export default function Across() {
  const { html } = renderPage('_across');
  return (
    <BlueprintShell crumb="Across all fourteen" switcher={false}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </BlueprintShell>
  );
}
