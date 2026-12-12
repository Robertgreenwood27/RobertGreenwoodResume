import type { MetadataRoute } from 'next';
import { projects } from '@/content/portfolio';
import { siteUrl } from '@/content/metadata';
export default function sitemap(): MetadataRoute.Sitemap { return siteUrl ? ['','/projects','/experience','/knowledge','/thinking','/ai','/contact',...projects.map(p=>`/projects/${p.slug}`)].map(path=>({url:new URL(path,siteUrl).href})) : []; }
