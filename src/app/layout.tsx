import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import 'lenis/dist/lenis.css';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { Footer } from '@/components/shared';
import { Motion } from '@/components/motion';
import { siteUrl } from '@/content/metadata';

const sans = localFont({ src: './fonts/manrope.woff2', variable: '--font-manrope', display: 'swap', weight: '200 800' });
const serif = localFont({
  src: [
    { path: './fonts/cormorant.woff2', weight: '300 700', style: 'normal' },
    { path: './fonts/cormorant-italic.woff2', weight: '300 700', style: 'italic' },
  ],
  variable: '--font-cormorant', display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: siteUrl ?? new URL('http://localhost:3000'),
  title: { default: 'Robert Greenwood', template: '%s | Robert Greenwood' },
  description: 'Nine years at Spectrum, from tech support to Level 3 account management. I also build software: workflow tools, a booking site for a small business, a study app and a VR museum.',
  authors: [{ name: 'Robert Greenwood' }],
  openGraph: { title: 'Robert Greenwood', description: 'Technical support by trade. I build tools on the side.', type: 'website', locale: 'en_US', siteName: 'Robert Greenwood', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Robert Greenwood' }] },
  twitter: { card: 'summary_large_image', title: 'Robert Greenwood', description: 'Technical support by trade. I build tools on the side.', images: ['/opengraph-image'] },
  robots: siteUrl ? { index: true, follow: true } : { index: false, follow: true },
};
export const viewport: Viewport = { themeColor: '#000000' };

// Runs before paint so reveal-on-scroll elements start hidden only when JS is available.
const jsFlag = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: jsFlag }}/></head>
    <body id="top"><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader/><main id="main-content" tabIndex={-1}>{children}</main><Footer/><Motion/></body>
  </html>;
}
