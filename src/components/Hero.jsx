import { useEffect, useRef, useState } from 'react'
import { useSectionProgress } from '../hooks/useScroll.js'

/**
 * Scroll-scrubbed HD frame sequence — the Apple / Aedas "film" effect.
 *
 * 160 pre-rendered 1600×900 frames are drawn to a canvas; scroll progress
 * (eased with a lerp loop on requestAnimationFrame) selects the frame and
 * paints it cover-fit. Because every frame is a discrete image, scrubbing is
 * perfectly smooth in both directions — no video seeking stutter.
 */

const FRAME_COUNT = 160
const framePath = (i) => `frames/f_${String(i + 1).padStart(3, '0')}.webp`

/* Chunked progressive preload: first 12 frames immediately (hero visible),
   then the rest in the background so the page is never blocked. */
function useFrames(count, onProgress) {
  const images = useRef([])
  const [ready, setReady] = useState(0)

  useEffect(() => {
    let cancelled = false
    const imgs = new Array(count)
    images.current = imgs

    const load = (i) =>
      new Promise((resolve) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = img.onerror = () => resolve()
        img.src = framePath(i)
        imgs[i] = img
      })

    const run = async () => {
      const first = Math.min(14, count)
      await Promise.all(Array.from({ length: first }, (_, i) => load(i)))
      if (cancelled) return
      let done = first
      onProgress(0.08)
      const rest = []
      for (let i = first; i < count; i++) rest.push(i)
      const BATCH = 8
      for (let b = 0; b < rest.length; b += BATCH) {
        if (cancelled) return
        await Promise.all(rest.slice(b, b + BATCH).map(load))
        done += Math.min(BATCH, rest.length - b)
        onProgress(Math.min(0.99, done / count))
      }
      if (!cancelled) {
        setReady(1)
        onProgress(1)
      }
    }
    run()
    return () => { cancelled = true }
  }, [count, onProgress])

  return images
}

export default function Hero() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const progress = useSectionProgress(sectionRef)
  const images = useFrames(FRAME_COUNT, (v) => setLoad(v))
  const [load, setLoad] = useState(0)

  const target = useRef(0)
  const current = useRef(0)
  const drawn = useRef(-1)
  const rafId = useRef(0)

  /* Keep the pointer target in sync with the scroll position. */
  useEffect(() => { target.current = progress }, [progress])

  /* Single rAF paint loop: ease → pick frame → draw cover-fit. */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { clientWidth: w, clientHeight: h } = canvas
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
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
      const dx = (cw - dw) / 2
      const dy = (ch - dh) / 2
      ctx.drawImage(img, dx, dy, dw, dh)
      return true
    }

    const tick = () => {
      const ease = reduced ? 1 : 0.085
      current.current += (target.current - current.current) * ease
      if (Math.abs(target.current - current.current) < 0.0004) {
        current.current = target.current
      }
      const idx = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.round(current.current * (FRAME_COUNT - 1)))
      )
      if (idx !== drawn.current) {
        /* retry every frame until the image is decoded, so frame 0 never
           stays blank on first paint */
        if (drawFrame(idx)) drawn.current = idx
      }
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

  /* Force a repaint whenever the loader advances (covers a stalled first frame). */
  useEffect(() => { drawn.current = -1 }, [load])

  const frame = Math.round(progress * (FRAME_COUNT - 1))
  const pct = Math.round(load * 100)

  return (
    <section className="hero" id="top" ref={sectionRef}>
      <div className="hero-stage">
        <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
        <div className="hero-veil" />
        <div className="hero-grain" aria-hidden="true" />

        <div className={`hero-loader ${load >= 1 ? 'is-done' : ''}`} aria-hidden="true">
          <span className="loader-line"><i style={{ transform: `scaleX(${Math.max(0.04, load)})` }} /></span>
          <span className="loader-num tabular">{String(pct).padStart(2, '0')}</span>
        </div>

        <div className="wrap hero-content">
          <div className="hero-topline">
            <p className="eyebrow eyebrow--light">Architecture · Interior · Digital</p>
            <p className="hero-est eyebrow eyebrow--light">Islamabad · Est. 2016</p>
          </div>

          <h1
            className="hero-title"
            style={{
              transform: `translate3d(0, ${progress * -46}px, 0)`,
              opacity: 1 - Math.max(0, progress - 0.72) * 2.6
            }}
          >
            <span className="line"><span className="ital">Spaces</span> with</span>
            <span className="line">purpose<span className="dot-end">.</span></span>
          </h1>

          <div className="hero-bottom">
            <p className="hero-lede">
              We shape considered buildings, crafted interiors and digital
              experiences from a studio in Islamabad.
            </p>

            <div className="hero-actions">
              <a className="btn btn--light" href="#work">
                View selected work <span className="arw">↗</span>
              </a>
              <a className="text-link text-link--light" href="#studio">The studio</a>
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
