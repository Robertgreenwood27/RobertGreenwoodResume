import { PageIntro, ContactBand, LineLink } from '@/components/shared';
import { profile, timeline } from '@/content/portfolio';
import { pageMetadata } from '@/content/metadata';
export const metadata = pageMetadata('Experience', 'Nine years at Spectrum, two-way radio deployments, banking, recognition, coursework and personal projects.', '/experience');
export default function Experience() {
  return <><div className="container page-content">
    <PageIntro label="Experience" title={<>Mostly learned <em>on the job.</em></>}><p>Customer support and technical troubleshooting, with a lot of building and studying on the side.</p></PageIntro>
    <div className="timeline">{timeline.map(item => <section key={item.title} className="timeline-entry" data-reveal><span className="timeline-label">{item.label}</span><div><h2>{item.title}</h2><h3>{item.subtitle}</h3><p>{item.text}</p>{item.detail && <p>{item.detail}</p>}</div></section>)}</div>
    <div className="resume-note" data-reveal>{profile.contact.resume ? <><p>The short version, with dates.</p><a className="line-link" href={profile.contact.resume} download><span>Download résumé</span><span className="line-link-arrow" aria-hidden="true">↓</span></a></> : <><p>A résumé with exact dates is on the way.</p><LineLink href="/projects">See the work in the meantime</LineLink></>}</div>
  </div><ContactBand/></>;
}
