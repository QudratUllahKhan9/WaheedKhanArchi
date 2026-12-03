import { useRef } from 'react'
import { useSectionProgress } from '../hooks/useScroll.js'

/**
 * Scroll-driven parallax band: two image layers drift at different speeds
 * and the caption pins — reads as motion, not as a static photo.
 */
export default function ParallaxBand({ image, image2, label, title, note }) {
  const ref = useRef(null)
  const p = useSectionProgress(ref) // 0 → 1

  return (
    <section className="pband" ref={ref}>
      <div className="pband-stage">
        <div className="pband-layer" style={{ transform: `translate3d(0, ${p * -60}px, 0) scale(1.12)` }}>
          <img src={image} alt="" />
        </div>
        <div
          className="pband-layer pband-layer--ghost"
          style={{ transform: `translate3d(0, ${p * 90 - 40}px, 0) scale(1.06)`, opacity: 0.32 }}
        >
          <img src={image2} alt="" />
        </div>
        <div className="pband-veil" />
        <div className="wrap pband-copy" style={{ transform: `translate3d(0, ${p * -18}px, 0)` }}>
          <p className="eyebrow eyebrow--light">{label}</p>
          <h2>{title}</h2>
          <p className="pband-note">{note}</p>
        </div>
        <div className="pband-progress" aria-hidden="true">
          <span style={{ transform: `scaleY(${Math.max(0.03, p)})` }} />
        </div>
      </div>
    </section>
  )
}
