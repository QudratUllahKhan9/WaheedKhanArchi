# Zain & Zayan — Architecture, Interior & Digital (Islamabad)

A clean, light, editorial studio website in **React + Vite**, built around the
brand wordmark you supplied (graphite "Zain & Zayan" logo) and an
Aedas-style project index: generous whitespace, serif display type, a
full-bleed film that is **scrubbed by scrolling**, filterable projects,
project detail panels, studio, expertise, contact and footer.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

Production build:

```bash
npm run build    # outputs to /dist
npm run preview  # http://localhost:4173
```

> The `dist/` folder is already built, so you can also drop `dist/` on any
> static host (Netlify, Vercel, GitHub Pages, cPanel) with no build step.

## Structure

```
index.html                  fonts + meta
public/
  logo.png                  dark wordmark (transparent PNG, from your logo)
  logo-light.png            white wordmark for the dark header/footer
  img/                      project photography
  frames/f_001..160.webp    hero frame sequence (1600x900, scroll-scrubbed)
src/
  App.jsx                   page assembly + project panel state
  data/projects.js          ALL project content – edit here
  hooks/useScroll.js        reveal + scroll-progress + header hooks
  components/               Header, Hero, Marquee, Projects, ProjectDetail,
                            Studio, Expertise, Contact, Footer, Reveal
  styles/                   base / header / hero / projects / sections
```

## What is scroll-driven

`src/components/Hero.jsx` makes the hero 260vh tall; the stage inside is
`position: sticky`. `useSectionProgress` returns 0 → 1 as the section passes
the viewport. That value is eased with a lerp (0.085) inside a single
`requestAnimationFrame` loop, converted to an index 0–159, and the matching
frame is painted to a `<canvas>` with cover-fit scaling at
`devicePixelRatio` (capped at 2). Frames are preloaded progressively: the
first 12 immediately, then batches of 8 with a percentage loader. Because the
frames are images (not a video), scrubbing is smooth in BOTH directions —
no seeking stutter. Frame count/path live in the `FRAME_COUNT` and
`framePath()` constants at the top of the file; regenerate with
`tools/make_frames.py` if you change the imagery.

## Editing content

* **Projects** — `src/data/projects.js`: `name`, `location`, `country`,
  `year`, `category` (must match `categories`), `image`, `ratio`
  (`landscape` | `portrait` | `square`), `type`, `area`, `role`, `status`,
  `summary`, `body[]`.
* **Logo size** — `.brand` in `src/styles/header.css`.
* **Colours / type** — `:root` in `src/styles/base.css`.
* **Hero film** — replace `public/video/hero.mp4` (keep it short, 6–10s,
  H.264, ≤4 MB, and keep a poster).

## Notes

* Project photography is illustrative (Creative Commons / editorial sources)
  — swap in your own project images before launch.
* The contact form is front-end only: it validates and shows a confirmation,
  and does not send. Point it at Formspree / your CRM / a serverless endpoint
  in `src/components/Contact.jsx` (`submit`).
* Phone number and postal details are placeholders — update them in
  `Contact.jsx` and `Footer.jsx`.
