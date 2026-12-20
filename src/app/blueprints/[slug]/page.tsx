import MovedRedirect from '@/components/blueprints/MovedRedirect';
import { BUILD_OF, blueprintSlugs } from '@/lib/blueprints';

export function generateStaticParams() {
  return blueprintSlugs().map((slug) => ({ slug }));
}

export default function Moved({ params }: { params: { slug: string } }) {
  return <MovedRedirect to={`/work/${BUILD_OF[params.slug]}/#blueprint`} label="Go to the build" />;
}
