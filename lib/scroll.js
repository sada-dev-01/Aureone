export const scroller = { lenis: null };

export function scrollTopNow() {
  if (scroller.lenis) scroller.lenis.scrollTo(0, { immediate: true, force: true });
  else if (typeof window !== 'undefined') window.scrollTo(0, 0);
}
