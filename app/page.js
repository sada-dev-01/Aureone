'use client';
import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, refreshSoon } from '@/lib/gsap';
import { target, style, setPose, BG } from '@/lib/pose';
import { scrollTopNow } from '@/lib/scroll';
import { initReveals } from '@/lib/reveals';
import SplitText from '@/components/SplitText';
import TransitionLink from '@/components/TransitionLink';
import Magnetic from '@/components/Magnetic';

export default function Home() {
  const root = useRef(null);

  useEffect(() => {
    scrollTopNow();
    const bg = document.getElementById('bg');
    gsap.set(bg, BG.dark)
    setPose({ rotX: 0.14, rotY: -0.55, x: -2.4, camZ: 8.5, sweep: -1.4 });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true },
      });
      tl
        
        .to(target, { rotY: -1.45, rotX: 0.05, x: 2.4, scale: 1.05, camZ: 7.6, duration: 1 }, 0)
      
        .to(target, { rotY: 0, rotX: 0.02, x: 0, scale: 1, camZ: 3.7, duration: 1 }, 1)
        .to(target, { sweep: 1.4, glow: 1, duration: 1, ease: 'none' }, 1.1)
        .to(target, { rotY: -0.35, rotX: 0.2, camZ: 9.5, y: 0.7, glow: 0, duration: 1 }, 2)
        .to(bg, { '--c1': BG.champagne['--c1'], '--c2': BG.champagne['--c2'], duration: 1.8, ease: 'none' }, 1.2);

     
      ScrollTrigger.create({
        trigger: '.sec-zoom', start: 'top 60%', end: 'bottom 40%',
        onToggle: (self) => { style.focus = self.isActive ? 'display' : 'none'; },
      });

      initReveals(root.current);
    }, root);

    refreshSoon();
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="home">
      <section className="sec sec-hero right">
        <div className="sec-text">
          <p className="eyebrow" data-fade>Introducing Aureone One / 01</p>
          <SplitText as="h1" className="display" text="Made for your everyday." />
          <p className="lead" data-fade data-delay="0.2"> A precision built smartwatch in grade 5 titanium. Sapphire glass a vivid AMOLED display and thoughtful engineering designed to keep up with your day.</p>
          <div className="cta-row" data-fade data-delay="0.3">
            <Magnetic>
              <TransitionLink href="/buy" className="btn">Discover Aureone → <span className="arrow">→</span></TransitionLink>
            </Magnetic>
            <TransitionLink href="/features" className="btn ghost">Technical details</TransitionLink>
          </div>
        </div>
      </section>

      <section className="sec sec-turn left">
        <div className="sec-text">
          <p className="eyebrow" data-fade>THE CONSTRUCTION</p>
          <SplitText className="h2" text="Strength without the weight." />
          <p className="lead" data-fade>
            A 9.4 mm titanium case. Carefully finished edges. Every surface has a purpose.
          </p>
        </div>
      </section>

      <section className="sec sec-zoom center">
        <div className="sec-text">
          <p className="eyebrow" data-fade>THE DISPLAY</p>
          <SplitText className="h2" text="Everything in clear view." />
          <div className="stats" data-stagger>
            <div className="stat"><b>1.9″</b>LTPO AMOLED</div>
            <div className="stat"><b>2,000</b>nits peak</div>
            <div className="stat"><b>Sapphire</b>crystal glass</div>
          </div>
        </div>
      </section>

      <section className="sec sec-reveal center light">
        <div className="sec-text">
          <p className="eyebrow" data-fade>Available now</p>
          <SplitText as="h2" className="display" text="A closer look at Aureone One." />
          <div className="cta-row center-row" data-fade data-delay="0.2">
            <Magnetic>
              <TransitionLink href="/buy" className="btn">Buy now <span className="arrow">→</span></TransitionLink>
            </Magnetic>
            <TransitionLink href="/features" className="btn ghost">View specifications</TransitionLink>
          </div>
        </div>
      </section>
    </div>
  );
}
