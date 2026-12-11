'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** The hero <section>: gets is-paused while it is off screen, so its CSS stops the looping animation. */
export default function HeroSection({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setPaused(!entry.isIntersecting); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <section ref={ref} className={paused ? 'hero on-dark is-paused' : 'hero on-dark'} id="hero" data-8b-section="hero" aria-labelledby="hero-title">
      {children}
    </section>
  );
}
