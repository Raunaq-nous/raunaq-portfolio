import Shell from '@/components/Shell';
import { Btn } from '@/components/ui';
export default function NotFound() {
  return <Shell><div className="top"><h1 className="display">Nothing here</h1><p className="lede">This page has moved or never existed.</p><div className="btns"><Btn primary href="/">Go home</Btn><Btn href="/work/">All 33 builds</Btn></div></div></Shell>;
}
