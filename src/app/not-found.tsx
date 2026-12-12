import { PageIntro, LineLink } from '@/components/shared';
export default function NotFound() { return <div className="container page-content"><PageIntro label="404" title="Nothing here."><p>That page doesn’t exist.</p></PageIntro><LineLink href="/projects">Go to the work</LineLink></div>; }
