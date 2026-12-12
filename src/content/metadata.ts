import type { Metadata } from 'next';
export function getSiteUrl(): URL | undefined {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol)) return undefined;
    return new URL(url.origin);
  } catch { return undefined; }
}
export const siteUrl = getSiteUrl();
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return { title, description, alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: { title: `${title} | Robert Greenwood`, description, type: 'website', ...(siteUrl ? { url: path } : {}), images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Robert Greenwood' }] },
  };
}
