import MovedRedirect from '@/components/blueprints/MovedRedirect';

// Old address; forwards to Product builds.
export default function Moved() {
  return <MovedRedirect to="/#builds" label="Go to Product builds" />;
}
