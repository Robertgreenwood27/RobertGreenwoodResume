import { profile, projects } from '@/content/portfolio';
import { ContactBand, Label, LineLink } from '@/components/shared';
import { ProjectCard } from '@/components/project-card';
export default function Home() {
  const featured = projects.filter(p => p.featured);
  return <>
    <section className="hero container">
      <p className="hero-meta rise"><span>{profile.role}</span><span>{profile.location}</span></p>
      <h1 className="hero-name"><span className="mask"><span>Robert</span></span><span className="mask"><span><em>Greenwood</em></span></span></h1>
      <div className="hero-foot">
        <p className="hero-lede rise rise-3">{profile.introduction}</p>
        <div className="hero-actions rise rise-4"><span className="availability"><i aria-hidden="true"/>{profile.availability}</span><LineLink href="/projects">See the work</LineLink></div>
      </div>
    </section>

    <section className="stats container" aria-label="Recognition">{profile.recognitions.map(r => <div key={r.value} data-reveal><strong>{r.value}</strong><span>{r.label}</span></div>)}</section>

    <section className="section container" id="projects">
      <div className="section-head" data-reveal><Label>Selected work</Label><LineLink href="/projects">All {projects.length} projects</LineLink></div>
      <div className="project-list">{featured.map((p, i) => <ProjectCard key={p.slug} project={p} index={i}/>)}</div>
    </section>

    <section className="split container section" data-reveal>
      <Label>About</Label>
      <div className="split-body">
        <p className="statement">Nine years of support work teaches you how technology <em>actually</em> breaks.</p>
        <div className="prose">
          <p>At Spectrum I deal with the practical side of it: services that need troubleshooting, systems that have to work together, and people who just want a clear answer.</p>
          <p>On my own time I build things. I like knowing why something behaves the way it does, and whether there’s a simpler way to get it done.</p>
          <LineLink href="/experience">Experience</LineLink>
        </div>
      </div>
    </section>

    <section className="split container section" data-reveal>
      <Label>How I work</Label>
      <div className="split-body">
        <p className="statement">Where a problem shows up is rarely <em>where it starts.</em></p>
        <div className="prose">
          <p>I like the big messy investigations and the slow, repetitive work. Both come down to paying attention, being consistent, and following the evidence.</p>
          <LineLink href="/thinking">My process</LineLink>
        </div>
      </div>
    </section>

    <section className="split container section" data-reveal>
      <Label>On AI</Label>
      <div className="split-body">
        <p className="statement">I use AI constantly. I still check <em>everything it gives me.</em></p>
        <div className="prose"><LineLink href="/ai">How I use it</LineLink></div>
      </div>
    </section>

    <ContactBand/>
  </>;
}
