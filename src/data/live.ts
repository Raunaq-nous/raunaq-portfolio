// Every app that runs on its own address. Add a line here once a new one opens in a browser: its page and both lists pick it up.
export interface LiveApp { slug?: string; name?: string; url: string; text: string }
export const liveApps: LiveApp[] = [
  { name: 'SPURLABS', url: 'https://spurlabsai.com/', text: 'AI for every stage of a capital project. No sign-in.' },
  { slug: 't-minus', url: 'https://rundown-ivory.vercel.app/', text: 'Plan a plant shutdown backwards from the day it stops. No sign-in.' },
  { slug: 'bhoomi-setu', url: 'https://bhoomi-setu-xi.vercel.app/', text: 'Check what your land papers agree on. Opens as BhoomiSetu, no sign-in.' },
  { slug: 'haus-nous', url: 'https://haus-nous.vercel.app/', text: 'Strategy tools and frameworks. No sign-in.' },
  { slug: 'maate', url: 'https://maate-web.vercel.app/', text: 'Your family’s health records in one place. You make an account first.' },
  { slug: 'career-os', url: 'https://the-white-knight.vercel.app/', text: 'Your whole job search on one wall. The live app needs an invite code. The one on its page here does not.' },
];
export const liveUrl = (slug: string) => liveApps.find((a) => a.slug === slug)?.url ?? null;
