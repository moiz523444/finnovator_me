/** smooth-scroll to an element id (or to the top when no id); uses Lenis when it is running */
export function scrollToId(id, { immediate = false } = {}) {
  const target = id ? document.getElementById(id) : null
  const lenis = window.__lenis
  if (!target) {
    if (lenis) lenis.scrollTo(0, { immediate, force: true })
    else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
    return
  }
  if (lenis)
    lenis.scrollTo(target, {
      offset: -20,
      immediate,
      duration: 1.8,
      easing: (t) => (t < 0.5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2),
    })
  else target.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
}
