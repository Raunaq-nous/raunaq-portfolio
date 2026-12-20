'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const VIEWS = [
  { key: 'full', label: 'Full blueprint' },
  { key: 'product', label: 'Product manager' },
  { key: 'ai', label: 'AI engineer' },
  { key: 'architecture', label: 'Technical architect' },
  { key: 'deployment', label: 'Deployment engineer' },
] as const;
type Key = (typeof VIEWS)[number]['key'];
const isKey = (v: string | null): v is Key => !!v && VIEWS.some((x) => x.key === v);

/**
 * Segmented control (WAI-ARIA tabs) that picks a role view. It sets data-active-view on the
 * nearest [data-blueprint] wrapper; CSS hides sections whose data-views do not include it.
 * Without JavaScript the attribute is never set, so every section stays visible.
 */
export default function ViewSwitcher({ label = 'Read as' }: { label?: string }) {
  const [view, setView] = useState<Key>('full');
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const apply = useCallback((v: Key, push: boolean) => {
    setView(v);
    const root = document.querySelector<HTMLElement>('[data-blueprint]');
    if (root) root.dataset.activeView = v;
    document.querySelectorAll<HTMLAnchorElement>('a[data-bp-link]').forEach((a) => {
      const u = new URL(a.href, location.href);
      if (v === 'full') u.searchParams.delete('view');
      else u.searchParams.set('view', v);
      a.href = u.pathname + u.search + u.hash;
    });
    if (push) {
      const u = new URL(location.href);
      if (v === 'full') u.searchParams.delete('view');
      else u.searchParams.set('view', v);
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  }, []);

  useEffect(() => {
    const q = new URLSearchParams(location.search).get('view');
    apply(isKey(q) ? q : 'full', false);
  }, [apply]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % VIEWS.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + VIEWS.length) % VIEWS.length;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = VIEWS.length - 1;
    if (n >= 0) {
      e.preventDefault();
      refs.current[n]?.focus();
      apply(VIEWS[n].key, true);
    }
  };

  return (
    <div className="bp-views" data-bp-switcher>
      <p className="label text-grey-2" id="bp-views-label">
        {label}
      </p>
      <div role="tablist" aria-labelledby="bp-views-label" className="bp-views-list">
        {VIEWS.map((v, i) => (
          <button
            key={v.key}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`bp-view-${v.key}`}
            aria-selected={view === v.key}
            tabIndex={view === v.key ? 0 : -1}
            data-view={v.key}
            onClick={() => apply(v.key, true)}
            onKeyDown={(e) => onKey(e, i)}
            className="bp-view-tab label"
          >
            {v.label}
          </button>
        ))}
      </div>
    </div>
  );
}
