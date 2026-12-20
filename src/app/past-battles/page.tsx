import MovedRedirect from '@/components/blueprints/MovedRedirect';

// Old address; forwards to Experience.
export default function Moved() {
  return <MovedRedirect to="/#experience" label="Go to Experience" />;
}
