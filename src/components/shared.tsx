import Link from 'next/link';
import { profile } from '@/content/portfolio';
import type { ReactNode } from 'react';

/** Small tracked-out label with a short red rule. */
export function Label({ children }: { children: ReactNode }) { return <p className="label">{children}</p>; }

/** Text link with an underline that draws in on hover. */
export function LineLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <Link href={href} className={`line-link ${className}`}><span>{children}</span><span className="line-link-arrow" aria-hidden="true">→</span></Link>;
}

export function PageIntro({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
  return <header className="page-intro"><Label>{label}</Label><h1 className="rise">{title}</h1>{children && <div className="page-description rise rise-2">{children}</div>}</header>;
}

export function ContactLinks() {
  const c = profile.contact;
  const links = [
    ...(c.email ? [{ href: `mailto:${c.email}`, label: c.email }] : []),
    ...(c.linkedin ? [{ href: c.linkedin, label: 'LinkedIn' }] : []),
    ...(c.github ? [{ href: c.github, label: 'GitHub' }] : []),
    ...(c.resume ? [{ href: c.resume, label: 'Résumé (PDF)' }] : []),
  ];
  return links.length
    ? <ul className="contact-links">{links.map(({ href, label }) => <li key={label}><a href={href} download={label.startsWith('Résumé') || undefined}>{label}</a></li>)}</ul>
    : <p className="contact-pending">Email, LinkedIn and résumé coming soon.</p>;
}

export function ContactBand() {
  return <section className="contact-band container" data-reveal>
    <Label>Contact</Label>
    <h2>Have something that needs <em>figuring out?</em></h2>
    <div className="contact-band-foot"><p>I’m looking for remote technical work with people who like curiosity and a hands-on approach.</p><LineLink href="/contact">Get in touch</LineLink></div>
  </section>;
}

export function Footer() {
  return <footer className="site-footer container">
    <Link href="/" className="footer-name">Robert Greenwood</Link>
    <div className="footer-meta">
      <span>{profile.location}</span>
      <Link href="/ai">Built with AI, checked by me</Link>
      <a href="#top">Back to top</a>
    </div>
  </footer>;
}
