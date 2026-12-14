import { useEffect, useRef, useState } from 'react'
import Pic from '../components/Pic.jsx'
import { useScrollVars } from '../scroll.js'
import { bySlug, projects } from '../data/projects.js'

function Shot({ img, alt, onOpen }) {
  const ref = useScrollVars('shot')
  return (
    <figure className={`shot ${img.w / img.h < 1.25 ? 'shot--tall' : ''}`} ref={ref}>
      <button onClick={onOpen} aria-label={`View ${alt} full screen`}>
        <Pic img={img} alt={alt} />
      </button>
    </figure>
  )
}

function Viewer({ images, index, setIndex, name }) {
  const ref = useRef(null)
  useEffect(() => { ref.current.showModal() }, [])
  const step = (d) => setIndex((index + d + images.length) % images.length)
  return (
    <dialog
      className="viewer" ref={ref} onClose={() => setIndex(null)}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
    >
      <img src={images[index].src} alt={`${name}, image ${index + 1}`} />
      <div className="viewer-bar">
        <button onClick={() => step(-1)}>Previous</button>
        <span>{index + 1} of {images.length}</span>
        <button onClick={() => step(1)}>Next</button>
        <button onClick={() => ref.current.close()} autoFocus>Close</button>
      </div>
    </dialog>
  )
}

export default function Project({ slug }) {
  const [open, setOpen] = useState(null)
  const project = bySlug(slug)
  if (!project) {
    return <div className="wrap page-top"><h1>We couldn’t find that project.</h1><a className="pill" href="#/projects">See all work</a></div>
  }
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const facts = [['Location', project.place], ['Year', project.year], ['Our work', project.service]].filter((f) => f[1])

  return (
    <article className="wrap page-top">
      <h1>{project.name}</h1>
      <div className="project-intro">
        <div>
          <p className="lead">{project.summary}</p>
          {project.more?.map((t) => <p key={t}>{t}</p>)}
        </div>
        <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
      <div className={`gallery ${project.drawing ? 'gallery--drawing' : ''}`}>
        {project.images.map((img, i) => (
          <Shot key={img.src} img={img} alt={`${project.name} image ${i + 1}`} onOpen={() => setOpen(i)} />
        ))}
      </div>
      <a className="next" href={`#/project/${next.slug}`}>
        <span>Next project</span>
        <strong>{next.name}</strong>
      </a>
      {open !== null && <Viewer images={project.images} index={open} setIndex={setOpen} name={project.name} />}
    </article>
  )
}
