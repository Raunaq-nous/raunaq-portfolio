import type { ReactNode } from 'react';
import { ToNerd } from './Mode';
/** The same idea at two depths: plain words in calm mode, the technical version in nerd mode. */
export default function Layers({ plain, deep }: { plain: ReactNode; deep: ReactNode }) {
  return <div className="layers"><div className="stack-20" data-only="calm">{plain}<ToNerd>The technical version of this idea is in nerd mode.</ToNerd></div><div className="stack-20" data-only="nerd">{deep}</div></div>;
}
