import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects, caseLabels, type CaseField } from '@/content/portfolio';
import { pageMetadata } from '@/content/metadata';
import { ContactBand, Label } from '@/components/shared';
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const p = projects.find(p => p.slug === slug); return p ? pageMetadata(p.name, p.summary, `/projects/${p.slug}`) : {}; }
export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = projects.find(p => p.slug === slug); if (!p) notFound();
  const index = projects.indexOf(p);
  const next = projects[(index + 1) % projects.length];
  const sections = Object.entries(p.sections) as [CaseField, string][];
  return <>
    <article className="container case-study">
      <Link href="/projects" className="back-link">← All work</Link>
      <header className="case-heading">
        <Label>{`${String(index + 1).padStart(2, '0')} · ${p.category}`}</Label>
        <h1 className="rise">{p.name}</h1>
        <p className="case-question rise rise-2"><em>{p.question}</em></p>
        <dl className="case-meta rise rise-3"><div><dt>Type</dt><dd>{p.kind}</dd></div><div><dt>Focus</dt><dd>{p.tags.join(', ')}</dd></div>{p.links && <div><dt>Live</dt><dd className="case-links">{p.links.map(l => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}</dd></div>}</dl>
      </header>
      {p.images && <div className="case-images">{p.images.map((img, i) => <figure key={img.src} data-reveal><Image src={img.src} alt={img.alt} width={1440} height={900} sizes="(max-width: 1100px) 100vw, 1440px" priority={i === 0}/></figure>)}</div>}
      <div className="case-sections">{sections.map(([key, text]) => <section id={key} key={key} data-reveal><h2>{caseLabels[key]}</h2><p>{text}</p></section>)}</div>
      {p.employerRelated && <p className="footnote" data-reveal>Built for use at work. The screenshot uses sample data, and no customer information or internal systems are shown.</p>}
      <Link href={`/projects/${next.slug}`} className="next-project" data-reveal><span>Next</span><h2>{next.name}</h2><span className="project-arrow" aria-hidden="true">→</span></Link>
    </article>
    <ContactBand/>
  </>;
}
