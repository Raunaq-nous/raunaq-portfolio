import Link from 'next/link';
import type { ReactNode } from 'react';
import { asset } from '@/lib/asset';
import { toolLine } from '@/data/tools';
import { studios } from '@/data/studios';
import { getProject } from '@/data/projects';
import Signature from './Signature';
import { ArrowNE, GITHUB, LINKEDIN } from './links';

export { ArrowNE, GITHUB, LINKEDIN };

export function Img({ src, alt, w, h, className, eager, position }: { src: string; alt: string; w?: number; h?: number; className?: string; eager?: boolean; position?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(src)} alt={alt} width={w} height={h} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} style={position ? { objectPosition: position } : undefined} />;
}

export function Btn({ href, primary, big, children }: { href: string; primary?: boolean; big?: boolean; children: ReactNode }) {
  const cls = `btn${primary ? ' primary' : ''}${big ? ' big' : ''}`;
  if (/^https?:/.test(href)) {
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <ArrowNE />
      </a>
    );
  }
  if (href.startsWith('#')) return <a className={cls} href={href}>{children}</a>;
  return <Link className={cls} href={href}>{children}</Link>;
}

/** The standard tile: a visual, a name and one line. Used everywhere a tool appears. */
export function ToolTile({ slug, line }: { slug: string; line?: string }) {
  const p = getProject(slug)!;
  return (
    <Link className="tile" href={`/work/${slug}/`}>
      <Signature slug={slug} />
      <div className="cap">
        <h3 className="name">{studios[slug]?.name ?? p.name}</h3>
        <p>{line ?? studios[slug]?.line ?? toolLine[slug]}</p>
      </div>
    </Link>
  );
}

export function LinkCard({ href, title, text, blue }: { href: string; title: string; text?: string; blue?: boolean }) {
  const inner = (
    <>
      <span>
        <span className="title" style={{ display: 'block' }}>{title}</span>
        {text && <span className="muted" style={{ display: 'block' }}>{text}</span>}
      </span>
      <ArrowNE />
    </>
  );
  const cls = `link-card${blue ? ' blue' : ''}`;
  return /^https?:/.test(href) ? <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{inner}</a> : <Link className={cls} href={href}>{inner}</Link>;
}

/** Splits copy on blank lines into paragraphs. */
export function Paras({ text }: { text: string }) {
  return <>{text.split(/\n\s*\n/).map((t, i) => <p key={i}>{t.trim()}</p>)}</>;
}
