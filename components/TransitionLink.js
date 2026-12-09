'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { gsap } from '@/lib/gsap';
import { transition } from '@/lib/transition';
import { scroller } from '@/lib/scroll';

// Drop-in <Link>: covers the screen with the curtain, THEN changes route.
export default function TransitionLink({ href, children, className, onClick, ...rest }) {
  const router = useRouter();
  const pathname = usePathname();

  const handle = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (onClick) onClick(e);

    if (href === pathname) {
      if (scroller.lenis) scroller.lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = transition.el;
    if (!el || transition.busy) {
      if (!transition.busy) router.push(href);
      return;
    }
    transition.busy = true;
    setTimeout(() => { transition.busy = false; }, 4000); // safety net
    gsap.fromTo(el, { yPercent: 100 }, {
      yPercent: 0, duration: 0.75, ease: 'power4.inOut',
      onComplete: () => router.push(href),
    });
  };

  return (
    <Link href={href} onClick={handle} className={className} {...rest}>
      {children}
    </Link>
  );
}
