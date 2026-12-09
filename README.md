# Aureone One — scroll-driven 3D watch site

**Approach:** Next.js (App Router) + a single persistent Three.js canvas (procedural 3D watch: real geometry, metal reflections, live clock hands), driven by GSAP ScrollTrigger timelines and Lenis smooth scroll. Pages only change a shared "pose" object; the canvas eases toward it every frame, so one watch travels through Home → Features → Buy.

**With more time:** swap the procedural watch for a scanned GLB model with baked textures, add a loading/preload state and a real checkout + contact backend, and run Lighthouse / low-end-device passes for mobile performance.

## Structure
- `lib/pose.js` – shared watch pose + background colours (the main file to tweak)
- `lib/buildWatch.js` – 3D watch geometry/materials
- `components/WatchCanvas.js` – renderer, lights, resize, shadow
- `app/page.js`, `app/features/page.js`, `app/buy/page.js` – each page = one scroll timeline
- `components/` – Header, TransitionLink + PageTransition (curtain), Magnetic, Cursor, ScrollProgress, SmoothScroll
