import MovedRedirect from '@/components/blueprints/MovedRedirect';

// Old address; forwards to Curiosities.
export default function Moved() {
  return <MovedRedirect to="/#curiosities" label="Go to Curiosities" />;
}
