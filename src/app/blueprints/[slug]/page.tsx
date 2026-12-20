import MovedRedirect from '@/components/blueprints/MovedRedirect';
import { BUILD_OF, blueprintSlugs } from '@/lib/blueprints';

export function generateStaticParams() {
  return blueprintSlugs().map((slug) => ({ slug }));
}

// Old blueprint addresses open the build's room on the home page.
export default function Moved({ params }: { params: { slug: string } }) {
  return <MovedRedirect to={`/#build/${BUILD_OF[params.slug]}`} label="Go to the build" />;
}
