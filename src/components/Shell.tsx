import type { ReactNode } from 'react';
import Nav from './Nav';
import Footer from './Footer';

/** Every inner page: nav, content, footer. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main id="main" className="page">{children}</main>
      <Footer />
    </>
  );
}
export function Top({ title, long, children }: { title: ReactNode; long?: boolean; children?: ReactNode }) {
  return <div className="top"><h1 className={`display${long ? ' long' : ''}`}>{title}</h1>{children}</div>;
}
