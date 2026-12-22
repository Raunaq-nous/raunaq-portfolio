import Link from 'next/link';
import { asset } from '@/lib/asset';
import { Btn, GITHUB, LINKEDIN } from './ui';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="cta"><Btn href={LINKEDIN} primary big>Message me on LinkedIn</Btn></div>
      <div className="line">
        <span>Raunaq Rakesh, Mumbai and Gurugram</span>
        <div>
          <Link href="/about/">About</Link>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      {/* The previous site, kept whole. Quiet on purpose. */}
      <p className="old"><a href={asset('/classic/')}>Previous version of this site</a></p>
    </footer>
  );
}
