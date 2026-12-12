import { PageIntro, ContactBand } from '@/components/shared';
import { ProcessExplorer } from '@/components/process-explorer';
import { pageMetadata } from '@/content/metadata';
export const metadata = pageMetadata('Process', 'How I work through a problem, from figuring out what’s actually wrong to checking the fix holds.', '/thinking');
export default function Thinking() {
  return <><div className="container page-content">
    <PageIntro label="Process" title={<>Understand it first. <em>Then fix it.</em></>}><p>I tend to think in systems: how the parts interact, what depends on what, and why a change in one place shows up somewhere else. This is roughly how I work through a problem. In practice it loops back on itself a lot.</p></PageIntro>
    <div data-reveal><ProcessExplorer/></div>
    <div className="two-col" data-reveal>
      <section><h2>Careful work matters</h2><p>I enjoy the tedious, careful stuff as much as the big investigations. A reliable process pays off even when the task is small.</p></section>
      <section><h2>Keep it simple</h2><p>I look for steps and manual effort that can go away. The goal is something that works, makes sense to the next person, and is worth maintaining.</p></section>
    </div>
  </div><ContactBand/></>;
}
