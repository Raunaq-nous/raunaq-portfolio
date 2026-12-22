import type { Metadata } from 'next';
import LongRead from '@/components/LongRead';
import { renderPage } from '@/lib/blueprints';

export const metadata: Metadata = { title: 'The shared method' };
export default function Page() {
  return <LongRead id="method" title="The shared method" lede="Fourteen AI tools, written up so each one can be built again from scratch. This is what they have in common." html={renderPage('_index').html} />;
}
