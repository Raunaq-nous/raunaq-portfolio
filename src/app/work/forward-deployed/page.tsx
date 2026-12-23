import type { Metadata } from 'next';
import StarPage from '@/components/StarPage';
import { stars } from '@/data/stars';
const s = stars.find((x) => x.slug === 'forward-deployed')!;
export const metadata: Metadata = { title: s.name, description: s.line };
export default function ForwardDeployed() { return <StarPage slug="forward-deployed" />; }
