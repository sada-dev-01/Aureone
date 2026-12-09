import { gsap } from './gsap';

// Call inside gsap.context(). Animates anything marked with data-* attributes:
//   data-split   -> heading words slide up from a mask
//   data-fade    -> fade + move up
//   data-stagger -> children fade up one after another
export function initReveals(root) {
  if (!root) return;
  const lateStart = (el) => (el.getBoundingClientRect().top < window.innerHeight ? 0.75 : 0);

  root.querySelectorAll('[data-split]').forEach((el) => {
    gsap.from(el.querySelectorAll('.wi'), {
      yPercent: 115, rotate: 4, duration: 1.1, ease: 'power4.out', stagger: 0.07,
      delay: lateStart(el),
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
    });
  });

  root.querySelectorAll('[data-fade]').forEach((el) => {
    gsap.from(el, {
      y: 40, opacity: 0, duration: 1, ease: 'power3.out',
      delay: lateStart(el) + parseFloat(el.dataset.delay || 0),
      scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' },
    });
  });

  root.querySelectorAll('[data-stagger]').forEach((group) => {
    gsap.from(group.children, {
      y: 50, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12,
      delay: lateStart(group),
      scrollTrigger: { trigger: group, start: 'top 88%', toggleActions: 'play none none reverse' },
    });
  });
}
