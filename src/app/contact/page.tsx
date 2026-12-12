import { PageIntro, ContactLinks, Label } from '@/components/shared';
import { profile } from '@/content/portfolio';
import { pageMetadata } from '@/content/metadata';
export const metadata = pageMetadata('Contact', 'Robert Greenwood is open to remote technical work: operations, systems analysis, implementation and troubleshooting.', '/contact');
export default function Contact() {
  return <div className="container page-content">
    <PageIntro label="Contact" title={<>Let’s <em>talk.</em></>}><p>I’m looking for remote technical work with people who value curiosity and a hands-on approach to problems.</p></PageIntro>
    <div className="contact-layout">
      <section data-reveal><Label>{profile.availability}</Label><p className="contact-where">{profile.location}</p><ContactLinks/></section>
      <section data-reveal><Label>Work I’m interested in</Label><ul className="interest-list">{profile.interests.map(i => <li key={i}>{i}</li>)}</ul></section>
    </div>
  </div>;
}
