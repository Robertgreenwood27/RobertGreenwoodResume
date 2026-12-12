'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

/**
 * Smooth (inertial) scrolling plus scroll-triggered reveals.
 * Any element with `data-reveal` fades up once it enters the viewport.
 * Everything is skipped when the visitor prefers reduced motion.
 */
export function Motion() {
  const pathname = usePathname();
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const instance = new Lenis({ autoRaf: true, lerp: 0.085, anchors: { offset: -110 } });
    lenis.current = instance;
    return () => { instance.destroy(); lenis.current = null; };
  }, []);

  useEffect(() => {
    lenis.current?.scrollTo(0, { immediate: true });
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)'));
    if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('is-visible')); return; }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
