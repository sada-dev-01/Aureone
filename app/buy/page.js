'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap, refreshSoon } from '@/lib/gsap';
import { target, style, setPose, BG } from '@/lib/pose';
import { scrollTopNow, scroller } from '@/lib/scroll';
import { initReveals } from '@/lib/reveals';
import SplitText from '@/components/SplitText';
import Magnetic from '@/components/Magnetic';

const FINISHES = [
  { name: 'Obsidian', hex: '#17171b' },
  { name: 'Champagne', hex: '#c9b48a' },
  { name: 'Cognac', hex: '#8b5a36' },
  { name: 'Alpine', hex: '#24382f' },
];

const BENEFITS = [
  ['Personal engraving', 'Two lines on the caseback done before it ships.'],
  ['Two year coverage', 'Covers the case display and battery.'],
  ['30 days to decide', 'Wear it for a month. Not right? Send it back.'],
  ['Tracked delivery', 'Express and tracked signed for on arrival.'],
];

const PRICE = 1299;

export default function Buy() {
  const root = useRef(null);
  const priceEl = useRef(null);
  const [finish, setFinish] = useState(0);
  const [added, setAdded] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    scrollTopNow();
    const bg = document.getElementById('bg');
    gsap.set(bg, BG.dark);
    setPose({ rotX: 0.1, rotY: -0.3, x: 2.3, camZ: 8.2, float: 1.6 });
    style.strap = FINISHES[0].hex;
    setFinish(0);

    const ctx = gsap.context(() => {
      // light scroll animation: slow turn, then the watch fades out
      gsap.to(target, { rotY: 0.5, ease: 'none',
        scrollTrigger: { trigger: '.buy-hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to(target, { fade: 0, y: 1.5, ease: 'none',
        scrollTrigger: { trigger: '.buy-hero', start: 'bottom 80%', end: 'bottom 20%', scrub: true } });

      // price counter reveal
      const obj = { v: 0 };
      priceEl.current.textContent = '$0';
      gsap.to(obj, {
        v: PRICE, duration: 2.2, delay: 1, ease: 'power3.out',
        onUpdate: () => { priceEl.current.textContent = '$' + Math.round(obj.v).toLocaleString('en-US'); },onUpdate: () => { if (priceEl.current) priceEl.current.textContent = '$' + Math.round(obj.v).toLocaleString('en-US'); },
      });

      initReveals(root.current);
    }, root);

    refreshSoon();
    return () => ctx.revert();
  }, []);

  const pickFinish = (i) => {
    setFinish(i);
    setAdded(false);
    style.strap = FINISHES[i].hex;    // the 3D strap lerps to this colour
  };

  // product hover: the 3D watch zooms and tilts toward the mouse
  const onStageMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    target.tiltY = nx * 0.9;
    target.tiltX = ny * 0.5;
    target.zoom = 1.18;
  };
  const onStageLeave = () => { target.tiltX = 0; target.tiltY = 0; target.zoom = 1; };

  const goContact = () => {
    if (scroller.lenis) scroller.lenis.scrollTo('#contact', { offset: -70 });
    else document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={root} className="buy">
      <section className="buy-hero">
        <div className="buy-copy">
          <p className="eyebrow" data-fade>AUREONE ONE / 44 MM TITANIUM</p>
          <SplitText as="h1" className="display" text="Made for your everyday." />
          <div className="price" data-fade data-delay="0.2">
            <span ref={priceEl}>$1,299</span><small> USD
Shipping included · Fully insured</small>
          </div>

          <div className="finish" data-fade data-delay="0.3">
            <p className="label">CHOOSE YOUR FINISH <span key={finish} className="swap">{FINISHES[finish].name}</span></p>
            <div className="swatches">
              {FINISHES.map((f, i) => (
                <button
                  key={f.name}
                  className="swatch"
                  style={{ '--c': f.hex }}
                  aria-label={f.name}
                  aria-pressed={finish === i}
                  onClick={() => pickFinish(i)}
                />
              ))}
            </div>
          </div>

          <div className="cta-row" data-fade data-delay="0.4">
            <Magnetic>
              <button className="btn" onClick={() => setAdded(true)}>
                {added ? 'Added ✓' : 'Add to your bag'} <span className="arrow">→</span>
              </button>
            </Magnetic>
            <button className="btn ghost" onClick={goContact}>Contact our team</button>
          </div>
          {added && <p className="added-note">Aureone One · {FINISHES[finish].name} strap · $1,299</p>}
        </div>

        <div className="stage" onMouseMove={onStageMove} onMouseLeave={onStageLeave} data-cursor>
          <span className="stage-hint">Move to explore the case</span>
        </div>
      </section>

      <section className="benefits solid-block">
        <div className="wrap">
          <p className="eyebrow" data-fade>Included</p>
          <SplitText className="h2" text="Everything, taken care of." />
          <div className="cards" data-stagger>
            {BENEFITS.map(([t, d]) => (
              <article key={t} className="card"><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact solid-block">
        <div className="wrap narrow">
          <p className="eyebrow" data-fade>Contact</p>
          <SplitText className="h2" text="Questions before you buy?" />
          {sent ? (
            <p className="lead">Thank you — we will reply within one working day.</p>
          ) : (
            <form className="form" data-fade onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <label>Name<input required name="name" autoComplete="name" /></label>
              <label>Email<input required type="email" name="email" autoComplete="email" /></label>
              <label>Message<textarea required name="message" rows="4" /></label>
              <Magnetic><button className="btn" type="submit">Send message <span className="arrow">→</span></button></Magnetic>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
