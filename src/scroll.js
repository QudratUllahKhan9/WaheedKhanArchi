import { useEffect, useRef } from 'react'

/* One scroll listener for the whole site. It only writes two CSS variables,
   so React never re-renders while you scroll.
   --g : 0 to 1 while the frame opens up to full screen
   --p : 0 to 1 across the whole section (used for slow movement)        */
const items = new Set()
let queued = false
const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
const ease = (t) => t * t * (3 - 2 * t)

function paint() {
  queued = false
  const vh = window.innerHeight
  items.forEach(({ el, mode }) => {
    const r = el.getBoundingClientRect()
    if (r.bottom < -vh || r.top > vh * 2) return
    const travel = Math.max(1, r.height - vh)
    let g, p
    if (mode === 'hero') {
      g = clamp(-r.top / (travel * 0.72))
      p = clamp(-r.top / travel)
    } else {
      g = clamp((vh * 0.85 - r.top) / (vh * 1.05))
      p = clamp((vh - r.top) / (r.height + vh))
    }
    el.style.setProperty('--g', ease(g).toFixed(4))
    el.style.setProperty('--p', p.toFixed(4))
  })
}
const request = () => {
  if (!queued) {
    queued = true
    requestAnimationFrame(paint)
  }
}
window.addEventListener('scroll', request, { passive: true })
window.addEventListener('resize', request)

export function useScrollVars(mode) {
  const ref = useRef(null)
  useEffect(() => {
    const item = { el: ref.current, mode }
    items.add(item)
    request()
    return () => items.delete(item)
  }, [mode])
  return ref
}
