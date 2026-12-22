import type { Metadata } from 'next';
import LongRead from '@/components/LongRead';
import { renderPage } from '@/lib/blueprints';

export const metadata: Metadata = { title: 'Bibliography' };
export default function Page() {
  return <LongRead title="Bibliography" lede="Every source the blueprints rest on, and where each one is used." html={renderPage('_bibliography').html} />;
}
