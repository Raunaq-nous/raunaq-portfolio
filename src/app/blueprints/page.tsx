import MovedRedirect from '@/components/blueprints/MovedRedirect';

// The blueprints live inside Product builds on the home page.
export default function Moved() {
  return <MovedRedirect to="/#bp-top" label="Go to how the builds are made" />;
}
