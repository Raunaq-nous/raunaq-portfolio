import type { Metadata } from 'next';
import LongRead from '@/components/LongRead';
import { renderPage } from '@/lib/blueprints';

export const metadata: Metadata = { title: 'Across the builds' };
export default function Page() {
  return <LongRead id="across" title="Across the builds" lede="What the fourteen blueprints say when you read them side by side." html={renderPage('_across').html} />;
}
