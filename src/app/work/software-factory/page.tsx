import type { Metadata } from 'next';
import StarPage from '@/components/StarPage';
import { stars } from '@/data/stars';
const s = stars.find((x) => x.slug === 'software-factory')!;
export const metadata: Metadata = { title: s.name, description: s.line };
export default function SoftwareFactory() { return <StarPage slug="software-factory" />; }
