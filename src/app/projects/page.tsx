import { PageIntro } from '@/components/shared';
import { ProjectIndex } from '@/components/project-index';
import { pageMetadata } from '@/content/metadata';
export const metadata = pageMetadata('Work', 'Workflow tools, a learning app, 3D experiments and an online store.', '/projects');
export default function ProjectsPage() {
  return <div className="container page-content">
    <PageIntro label="Work" title={<>Things I’ve <em>built.</em></>}><p>Some started with a repetitive task at work. Others started with a question I couldn’t leave alone.</p></PageIntro>
    <ProjectIndex/>
    <p className="footnote" data-reveal>Screenshots of work tools use sample data. No customer information or internal systems are shown.</p>
  </div>;
}
