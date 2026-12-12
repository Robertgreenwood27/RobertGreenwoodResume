import { PageIntro, ContactBand, Label } from '@/components/shared';
import { aiContent } from '@/content/portfolio';
import { pageMetadata } from '@/content/metadata';
export const metadata = pageMetadata('On AI', 'How I use AI for research, learning and building, and how I check what it produces.', '/ai');
export default function AI() {
  return <><div className="container page-content">
    <PageIntro label="On AI" title={<>I use it a lot. <em>I check all of it.</em></>}><p>{aiContent.introduction}</p></PageIntro>
    <div className="ai-lists" data-reveal>
      <div><Label>Tools</Label><ul>{aiContent.tools.map(t => <li key={t}>{t}</li>)}</ul></div>
      <div><Label>What for</Label><ul>{aiContent.uses.map(u => <li key={u}>{u}</li>)}</ul></div>
    </div>
    <ol className="principles">{aiContent.principles.map((p, i) => <li key={p.title} data-reveal><span className="process-num">{String(i + 1).padStart(2, '0')}</span><div><h2>{p.title}</h2><p>{p.text}</p></div></li>)}</ol>
  </div><ContactBand/></>;
}
