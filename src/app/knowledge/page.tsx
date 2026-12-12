import { PageIntro, ContactBand } from '@/components/shared';
import { knowledge } from '@/content/portfolio';
import { pageMetadata } from '@/content/metadata';
export const metadata = pageMetadata('Skills', 'What I use at work, in my own projects, from coursework, and what I’m learning now.', '/knowledge');
export default function Knowledge() {
  return <><div className="container page-content">
    <PageIntro label="Skills" title={<>What I know, and <em>where it came from.</em></>}><p>Doing something every day at work, using it in a side project and covering it in a course are different things. I’ve kept them separate.</p></PageIntro>
    <div className="knowledge-grid">{knowledge.map((group, i) => <section className="knowledge-group" key={group.title} data-reveal style={{ '--d': `${i * 80}ms` } as React.CSSProperties}><h2>{group.title}</h2><p>{group.description}</p><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></section>)}</div>
  </div><ContactBand/></>;
}
