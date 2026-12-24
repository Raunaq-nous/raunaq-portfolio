import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import './shelf.css';

const description = 'I solve expensive problems by day and build AI tools by night. Strategy. Finance. AI. Sometimes all three at once.';
export const metadata: Metadata = {
  metadataBase: new URL('https://raunaq-nous.github.io'),
  title: { default: 'Raunaq Rakesh', template: '%s, Raunaq Rakesh' },
  description,
  openGraph: { title: 'Raunaq Rakesh', description, type: 'website', images: ['/raunaq-portfolio/media/art/og.jpg'] },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      {/* Calm or nerd, set before the first paint so a nerd reader never sees the calm page flash first. */}
      <head><script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('rr-theme')==='nerd')document.documentElement.dataset.mode='nerd'}catch(e){}" }} /></head>
      <body>{children}</body>
    </html>
  );
}
