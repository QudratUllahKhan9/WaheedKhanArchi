import { useEffect, useRef, useState } from 'react'
import { useSectionProgress } from '../hooks/useScroll.js'

const FRAME_COUNT = 64
const DIR = 'frames-dubai'
const framePath = (i) => `${DIR}/f_${String(i + 1).padStart(3, '0')}.webp`

/* Progressive loader: first 10 frames immediately, then batches of 8. */
function useFrames(count, onProgress) {
  const images = useRef([])
  useEffect(() => {
    let cancelled = false
    const imgs = new Array(count)
    images.current = imgs

    const load = (i) =>
      new Promise((res) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = img.onerror = () => res()
        img.src = framePath(i)
        imgs[i] = img
      })

    ;(async () => {
      const first = Math.min(10, count)
      await Promise.all(Array.from({ length: first }, (_, i) => load(i)))
      if (cancelled) return
      onProgress(0.12)
      for (let i = first; i < count; i += 8) {
        if (cancelled) return
        await Promise.all(Array.from({ length: Math.min(8, count - i) }, (_, k) => load(i + k)))
        onProgress(Math.min(0.99, (i + 8) / count))
      }
      if (!cancelled) onProgress(1)
    })()
    return () => { cancelled = true }
  }, [count, onProgress])
  return images
}

/**
 * Scroll-scrubbed Dubai skyline sequence.
 * Scroll progress → eased lerp → frame index → painted to canvas (cover fit).
 */
export default function HeroDubai({ compact = false }) {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const progress = useSectionProgress(sectionRef)
  const [load, setLoad] = useState(0)
  const images = useFrames(FRAME_COUNT, setLoad)

  const target = useRef(0)
  const current = useRef(0)
  const drawn = useRef(-1)
  const rafId = useRef(0)

  useEffect(() => { target.current = progress }, [progress])
  useEffect(() => { drawn.current = -1 }, [load])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      drawn.current = -1
    }

    const drawFrame = (index) => {
      const img = images.current?.[index]
      if (!img || !img.complete || !img.naturalWidth) return false
      const cw = canvas.width
      const ch = canvas.height
      const ir = img.naturalWidth / img.naturalHeight
      const cr = cw / ch
      let dw, dh
      if (cr > ir) { dw = cw; dh = cw / ir } else { dh = ch; dw = ch * ir }
      ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh)
      return true
    }

    const tick = () => {
      const ease = reduced ? 1 : 0.085
      current.current += (target.current - current.current) * ease
      if (Math.abs(target.current - current.current) < 0.0004) current.current = target.current
      const idx = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(current.current * (FRAME_COUNT - 1))))
      if (idx !== drawn.current && drawFrame(idx)) drawn.current = idx
      rafId.current = requestAnimationFrame(tick)
    }

    size()
    drawFrame(0)
    rafId.current = requestAnimationFrame(tick)
    window.addEventListener('resize', size)
    return () => {
      cancelAnimationFrame(rafId.current)
      window.removeEventListener('resize', size)
    }
  }, [images])

  const frame = Math.round(progress * (FRAME_COUNT - 1))

  return (
    <section className={`hero hero--dubai ${compact ? 'hero--compact' : ''}`} id="top" ref={sectionRef}>
      <div className="hero-stage">
        <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
        <div className="hero-veil" />
        <div className="hero-grain" aria-hidden="true" />

        <div className={`hero-loader ${load >= 1 ? 'is-done' : ''}`} aria-hidden="true">
          <span className="loader-line"><i style={{ transform: `scaleX(${Math.max(0.04, load)})` }} /></span>
          <span className="loader-num tabular">{String(Math.round(load * 100)).padStart(2, '0')}</span>
        </div>

        <div className="wrap hero-content">
          <div className="hero-topline">
            <p className="eyebrow eyebrow--light">Architecture · Interior · Digital</p>
            <p className="hero-est eyebrow eyebrow--light">Islamabad · Dubai</p>
          </div>

          <h1
            className="hero-title"
            style={{
              transform: `translate3d(0, ${progress * -40}px, 0)`,
              opacity: 1 - Math.max(0, progress - 0.74) * 2.6
            }}
          >
            <span className="line"><span className="ital">Cities</span> made</span>
            <span className="line">considered<span className="dot-end">.</span></span>
          </h1>

          <div className="hero-bottom">
            <p className="hero-lede">
              An architecture, interior and digital studio working between
              Islamabad and Dubai — buildings that hold their calm for decades.
            </p>

            <div className="hero-actions">
              <a className="btn btn--light" href="#/projects">
                View selected work <span className="arw">↗</span>
              </a>
              <a className="text-link text-link--light" href="#/about">The studio</a>
            </div>

            <div className="hero-scrub" aria-hidden="true">
              <div className="scrub-bar">
                <span style={{ transform: `scaleX(${Math.max(0.02, progress)})` }} />
              </div>
              <div className="scrub-meta">
                <span>Scroll</span>
                <span className="tabular">{String(frame).padStart(3, '0')} / {FRAME_COUNT}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
