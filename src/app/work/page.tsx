import MovedRedirect from '@/components/blueprints/MovedRedirect';

// Everything lives on the one home page now; this address forwards to Product builds.
export default function Moved() {
  return <MovedRedirect to="/#builds" label="Go to Product builds" />;
}
