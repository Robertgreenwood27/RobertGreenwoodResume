import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/content/portfolio';

/** One row in the project index. */
export function ProjectCard({ project, index, reveal = true }: { project: Project; index: number; reveal?: boolean }) {
  const image = project.images?.[0];
  return <article className="project-row" data-reveal={reveal || undefined}>
    <Link href={`/projects/${project.slug}`} className="project-row-link">
      <span className="project-num">{String(index + 1).padStart(2, '0')}</span>
      <div className="project-main"><span className="project-kind">{project.category}</span><h3>{project.name}</h3><p>{project.summary}</p></div>
      <div className="project-thumb">{image && <Image src={image.src} alt="" width={1440} height={900} sizes="(max-width: 640px) 90vw, 320px"/>}</div>
      <span className="project-arrow" aria-hidden="true">→</span>
    </Link>
  </article>;
}
