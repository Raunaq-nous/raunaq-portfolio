import Link from 'next/link';
import SiteNav from '@/components/SiteNav';
import ViewSwitcher from './ViewSwitcher';

/** Page frame shared by every blueprint page: nav, breadcrumb, the view switcher and the content wrapper. */
export default function BlueprintShell({
  crumb,
  switcher = true,
  children,
}: {
  crumb?: string;
  switcher?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteNav />
      <main className="wrap pb-32 pt-28 lg:pt-36" data-blueprint>
        <nav className="label flex flex-wrap gap-3 text-grey-2" aria-label="Breadcrumb">
          <Link href="/#builds" className="link-quiet hover:text-paper">
            Work
          </Link>
          <span aria-hidden>/</span>
          {crumb ? (
            <>
              <Link href="/blueprints/" className="link-quiet hover:text-paper">
                Blueprints
              </Link>
              <span aria-hidden>/</span>
              <span className="text-grey-1">{crumb}</span>
            </>
          ) : (
            <span className="text-grey-1">Blueprints</span>
          )}
        </nav>
        {switcher && (
          <div className="mt-8">
            <ViewSwitcher />
          </div>
        )}
        <div className="bp-prose mt-12">{children}</div>
      </main>
    </>
  );
}
