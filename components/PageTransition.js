'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { transition } from '@/lib/transition';

// The curtain. It covers the screen on first load and on every link click,
// and slides away once the new page has mounted.
export default function PageTransition() {
  const ref = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    transition.el = ref.current;
    return () => { transition.el = null; };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const tl = gsap.timeline({
      delay: 0.25,
      onComplete: () => { transition.busy = false; ScrollTrigger.refresh(); },
    });
    tl.to(el, { yPercent: -100, duration: 0.95, ease: 'power4.inOut' });
    return () => tl.kill();
  }, [pathname]);

  return (
    <div ref={ref} className="curtain" aria-hidden="true">
      <span className="curtain-brand">AUREONE</span>
    </div>
  );
}
