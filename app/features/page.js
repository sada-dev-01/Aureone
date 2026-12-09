'use client';
import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, refreshSoon } from '@/lib/gsap';
import { target, style, setPose, BG, TAU } from '@/lib/pose';
import { scrollTopNow } from '@/lib/scroll';
import { initReveals } from '@/lib/reveals';
import SplitText from '@/components/SplitText';
import TransitionLink from '@/components/TransitionLink';
import Magnetic from '@/components/Magnetic';

const SPECS = [
  ['Case', '44 mm · Grade 5 titanium'],
  ['Display', '1.9″ LTPO AMOLED · sapphire crystal'],
  ['Brightness', 'Up to 2,000 nits'],
  ['Battery', 'Up to 36 hours ·80% charge in 45 minutes'],
  ['Water resistance', 	'50 metres'],
  ['Sensors', 'ECG · SpO2 · Skin temperature · GPS'],
  ['Weight', '41 g without strap'],
  ['Straps', 'Quick-release · four finishes'],
];

const FINISHES = [
  ['Obsidian', '#17171b'],
  ['Champagne', '#c9b48a'],
  ['Cognac', '#8b5a36'],
  ['Alpine', '#24382f'],
];

const GALLERY = [
  ['art-titanium', 'Grade 5 titanium', 'Brushed by hand, bead-blasted at the edges.'],
  ['art-sapphire', 'Sapphire crystal', 'Scratch resistant. Anti-reflective on both sides.'],
  ['art-leather', 'Leather & rubber straps', 'Stitched, quick-release and made to age well.'],
];

export default function Features() {
  const root = useRef(null);

  useEffect(() => {
    scrollTopNow();
    const bg = document.getElementById('bg');
    gsap.set(bg, BG.dark);
    setPose({ rotX: 0.12, rotY: -0.5, x: 2.4, camZ: 8 });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: { trigger: '.track', start: 'top top', end: 'bottom bottom', scrub: true },
      });
      tl
        .to(target, { x: -2.2, duration: 1 }, 0)                               
        .to(target, { rotY: TAU, duration: 1.5, ease: 'none' }, 0.4)               
        .to(target, { x: 0, rotX: 0, camZ: 3.7, duration: 1 }, 1)                  
        .to(target, { sweep: 1.4, glow: 1, duration: 1, ease: 'none' }, 1.5)       
        .to(target, { glow: 0, duration: 0.4 }, 2.6)
        .to(target, { x: 2.3, rotY: TAU + 0.6, rotX: 0.1, camZ: 8, duration: 1 }, 2)   
        .to(target, { y: 2.1, x: 2.0, rotX: 0.35, rotY: TAU + 0.2, camZ: 5, scale: 1.1, duration: 1 }, 3) 
        .to(target, { y: 0, x: 1.1, rotX: 0.05, rotY: TAU - 1.35, camZ: 4.2, scale: 1.2, duration: 1 }, 4); 

      gsap.to(target, {
        fade: 0, ease: 'none',
        scrollTrigger: { trigger: '.specs-block', start: 'top bottom', end: 'top 35%', scrub: true },
      });

      [['.sec-titan', 'case'], ['.sec-display', 'display'], ['.sec-battery', 'none'], ['.sec-strap', 'strap'], ['.sec-crown', 'crown']]
        .forEach(([sel, focus]) => {
          ScrollTrigger.create({
            trigger: sel, start: 'top 55%', end: 'bottom 45%',
            onToggle: (self) => {
              if (self.isActive) style.focus = focus;
              else if (style.focus === focus) style.focus = 'none';
            },
          });
        });

      const counter = { v: 0 };
      const valEl = root.current.querySelector('.ring-val');
      gsap.timeline({ scrollTrigger: { trigger: '.sec-battery', start: 'top 65%', end: 'center 45%', scrub: true } })
        .to('.ring-fg', { strokeDashoffset: 18, ease: 'none' }, 0)
        .to(counter, { v: 36, ease: 'none', onUpdate: () => { valEl.textContent = Math.round(counter.v); } }, 0);

      gsap.fromTo('.strap-panel',
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', ease: 'none',
          scrollTrigger: { trigger: '.sec-strap', start: 'top 60%', end: 'center 40%', scrub: true } });

      gsap.utils.toArray('.gi').forEach((item) => {
        gsap.fromTo(item.querySelector('.gi-inner'), { yPercent: -12 }, {
          yPercent: 12, ease: 'none',
          scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      initReveals(root.current);
    }, root);

    refreshSoon();
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="features">
      <div className="track">
        <section className="sec sec-intro left">
          <div className="sec-text">
            <p className="eyebrow" data-fade>THE DETAILS</p>
            <SplitText as="h1" className="display" text="	Designed around the details" />
            <p className="lead" data-fade data-delay="0.2">Every part of Aureone One has been chosen for how it feels wears and performs.</p>
          </div>
        </section>

        <section className="sec sec-titan right">
          <div className="sec-text">
            <p className="eyebrow" data-fade>01 · Body</p>
            <SplitText className="h2" text="Titanium, turned slowly." />
            <p className="lead" data-fade>
              The 44 mm case is machined from Grade 5 titanium with a brushed surface and carefully finished edges.
            </p>
          </div>
        </section>

        <section className="sec sec-display center bottom">
          <div className="sec-text">
            <p className="eyebrow" data-fade>02 · Display</p>
            <SplitText className="h2" text="Light, caught mid-sweep." />
            <p className="lead mx" data-fade>A sapphire crystal sits over the display with anti reflective coatings on both sides.</p>
          </div>
        </section>

        <section className="sec sec-battery left">
          <div className="sec-text">
            <p className="eyebrow" data-fade>03 · Battery</p>
            <SplitText className="h2" text="Power for a full day and well into the next." />
            <div className="ring" data-fade>
              <svg viewBox="0 0 200 200" aria-hidden="true">
                <circle className="ring-bg" cx="100" cy="100" r="88" />
                <circle className="ring-fg" cx="100" cy="100" r="88" pathLength="100" strokeDasharray="100" strokeDashoffset="100" />
              </svg>
              <div className="ring-num"><span className="ring-val">0</span><small> hours</small></div>
            </div>
          </div>
        </section>

        <section className="sec sec-strap left">
          <div className="sec-text wide">
            <p className="eyebrow" data-fade>04 · Strap</p>
            <SplitText className="h2" text="Four finishes. One click." />
            <div className="strap-panel">
              {FINISHES.map(([name, hex]) => (
                <div key={name} className="strap-chip" style={{ '--c': hex }}><span>{name}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec sec-crown left">
          <div className="sec-text">
            <p className="eyebrow" data-fade>05 · Crown</p>
            <SplitText className="h2" text="Details you can feel." />
            <p className="lead" data-fade>The textured titanium crown gives a firm grip with a champagne finished top.</p>
          </div>
        </section>
      </div>

      <section className="specs-block solid-block">
        <div className="wrap">
          <p className="eyebrow" data-fade>Specifications</p>
          <SplitText className="h2" text="The full picture." />
          <div className="specs" data-stagger>
            {SPECS.map(([k, v]) => (
              <div key={k} className="spec"><span>{k}</span><span>{v}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-block solid-block">
        <div className="wrap center-text">
          <SplitText as="h2" className="display" text="Make it yours." />
          <div className="cta-row center-row" data-fade>
            <Magnetic>
              <TransitionLink href="/buy" className="btn">Go to Buy <span className="arrow">→</span></TransitionLink>
            </Magnetic>
          </div>
        </div>
      </section>
    </div>
  );
}
