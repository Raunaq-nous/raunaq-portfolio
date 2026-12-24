import type { Metadata } from 'next';
import Link from 'next/link';
import Shell from '@/components/Shell';
import { Btn, GITHUB, Img, LINKEDIN } from '@/components/ui';
import { education } from '@/data/battles';
import { intro, site } from '@/data/site';
import { domainSkills, skillGroups, skillSections, skillToBuildMap } from '@/data/skills';
import { getProjectById } from '@/data/projects';
import { ToNerd } from '@/components/Mode';

export const metadata: Metadata = { title: 'About', description: 'Raunaq Rakesh. Strategy. Finance. AI. Sometimes all three at once.' };

export default function About() {
  return (
    <Shell>
      <div style={{ height: 40 }} />
      <div className="about">
        <div className="ph"><Img eager src="/media/portrait/raunaq-rakesh.jpg" alt="Raunaq Rakesh at a desk, holding a cat" /></div>
        <div className="panel"><h1 className="title">{intro.calm[0].replace("don't", 'don’t')}</h1><div className="stack-20"><p className="muted">{site.descriptor}<br />{site.now}</p><div className="btns"><Btn primary href={LINKEDIN}>LinkedIn</Btn><Btn href={GITHUB}>GitHub</Btn></div></div></div>
      </div>
      <section className="section split" data-only="calm"><h2 className="title">{site.tagline}</h2><div className="lede stack-20">{intro.calm.slice(1).map((t) => <p key={t}>{t}</p>)}<p className="title" style={{ paddingTop: 24 }}>Drawn to problems where working out the question is half the job.</p><ToNerd>There is a technical version of this.</ToNerd></div></section>
      <section className="section split" data-only="nerd"><h2 className="title">The technical version</h2><div className="stack-20 muted">{intro.nerd.slice(1).map((t) => <p key={t}>{t}</p>)}</div></section>
      <section className="section split"><h2 className="title">Education</h2><div className="stack-20"><div><h3 className="name">{education.institution}</h3><p style={{ marginTop: 6 }}>{education.degree}, {education.period.replace('–', 'to')}. CGPA {education.cgpa.replace(' / ', ' out of ')}.</p></div><p className="muted">{education.note}</p></div></section>
      <section className="section split"><h2 className="title">What I work with</h2><div>
        {skillGroups.map((g) => <div className="block" key={g.label}><h4>{g.label}</h4><ul className="lines">{g.skills.map((s) => { const used = (skillToBuildMap[s] ?? []).map(getProjectById).filter(Boolean); return <li key={s} className="skill"><b>{s}</b><span className="muted">{used.map((p, i) => <span key={p!.slug}>{i > 0 && ', '}<Link href={`/work/${p!.slug}/`} className="hov">{p!.name}</Link></span>)}</span></li>; })}</ul></div>)}
        <div className="block"><h4>Where things run</h4><p>Microsoft Azure and Amazon Web Services, including Azure OpenAI. Docker and Docker Compose for staging and production, GitHub Actions for CI and delivery, Vercel and GitHub Pages for front ends.</p></div>
        <div className="block"><h4>Areas</h4><div className="pills">{domainSkills.map((s) => <span className="pill" key={s}>{s}</span>)}</div></div>
      </div></section>
      <section className="section split"><h2 className="title">Certificates</h2><div>{skillSections.map((s) => <div className="block" key={s.label}><h4>{s.label.replace('&', 'and')}</h4><ul className="lines">{s.skills.map((k) => <li key={k.title} className="skill"><b>{k.title}</b><span className="muted">{[k.issuer, k.year].filter(Boolean).join(', ')}</span></li>)}</ul></div>)}</div></section>
    </Shell>
  );
}
