'use client';
import { useState, type ReactNode } from 'react';
/** The same idea at two depths. */
export default function Layers({ plain, deep }: { plain: ReactNode; deep: ReactNode }) {
  const [d, setD] = useState(false);
  return <div className="layers"><div className="tabs" role="group" aria-label="How deep to go"><button type="button" aria-pressed={!d} onClick={() => setD(false)}>In my own words</button><button type="button" aria-pressed={d} onClick={() => setD(true)}>Under the hood</button></div><div className="stack-20" hidden={d}>{plain}</div><div className="stack-20" hidden={!d}>{deep}</div></div>;
}
