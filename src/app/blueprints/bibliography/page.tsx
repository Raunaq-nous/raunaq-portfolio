import MovedRedirect from '@/components/blueprints/MovedRedirect';

// Old address; forwards to the sources.
export default function Moved() {
  return <MovedRedirect to="/#bp-sources" label="Go to the sources" />;
}
