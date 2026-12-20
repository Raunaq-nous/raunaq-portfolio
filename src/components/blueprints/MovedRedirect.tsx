'use client';

import Link from 'next/link';
import { useEffect } from 'react';

/** The blueprints now live inside each build. Old /blueprints/ links forward there, keeping ?view=. */
export default function MovedRedirect({ to, label }: { to: string; label: string }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  useEffect(() => {
    const [path, hash] = to.split('#');
    location.replace(`${base}${path}${location.search}${hash ? `#${hash}` : ''}`);
  }, [base, to]);
  return (
    <main className="wrap flex min-h-[100svh] items-center">
      <p className="label text-grey-2">
        This page has moved.{' '}
        <Link href={to} className="link-quiet text-paper">
          {label}
        </Link>
      </p>
    </main>
  );
}
