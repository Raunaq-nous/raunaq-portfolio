import type { Metadata } from 'next';
import Shell, { Top } from '@/components/Shell';
import DesignWall from '@/components/DesignWall';
import design from '@/data/design.json';

export const metadata: Metadata = { title: 'Design', description: 'Every picture, mockup and brand page made while building this portfolio, on one wall.' };

export default function Design() {
  return (
    <Shell>
      <Top title="Design"><p className="lede">Everything drawn while building this portfolio, all on one wall. Click any picture to see it full size.</p></Top>
      <DesignWall pieces={design} />
      <div style={{ height: 'var(--section)' }} />
    </Shell>
  );
}
