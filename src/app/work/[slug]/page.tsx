import MovedRedirect from '@/components/blueprints/MovedRedirect';
import { projects } from '@/data/projects';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// Every build now lives in its room on the home page; old build addresses open that room.
export default function Moved({ params }: { params: { slug: string } }) {
  return <MovedRedirect to={`/#build/${params.slug}`} label="Go to the build" />;
}
