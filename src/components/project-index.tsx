'use client';
import { useState } from 'react';
import { projects } from '@/content/portfolio';
import { ProjectCard } from './project-card';
export function ProjectIndex() {
  const [category, setCategory] = useState('All projects');
  const categories = ['All projects', ...Array.from(new Set(projects.map(p => p.category)))];
  const filtered = projects.filter(p => category === 'All projects' || p.category === category);
  return <>
    <div className="project-filters" aria-label="Filter projects">{categories.map(c => <button key={c} onClick={() => setCategory(c)} aria-pressed={c === category}>{c}<sup>{c === 'All projects' ? projects.length : projects.filter(p => p.category === c).length}</sup></button>)}</div>
    <p className="sr-only" role="status">{filtered.length} projects shown</p>
    <div className="project-list is-animated" key={category}>{filtered.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} reveal={false}/>)}</div>
  </>;
}
