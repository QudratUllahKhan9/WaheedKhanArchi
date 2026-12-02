import { useEffect } from 'react'

/**
 * Full-screen project panel. Opens from the grid or the index.
 * Closes on Escape, on the close button, or on backdrop click.
 */
export default function ProjectDetail({ project, onClose, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!project) return null

  const facts = [
    ['Type', project.type],
    ['Location', `${project.location}, Pakistan`],
    ['Area', project.area],
    ['Scope', project.role],
    ['Year', project.year],
    ['Status', project.status]
  ]

  return (
    <div className="detail" role="dialog" aria-modal="true" aria-label={project.name}>
      <div className="detail-bar">
        <p className="eyebrow">
          {project.category} <span className="slash">/</span> {project.year}
        </p>
        <button className="detail-close" onClick={onClose} aria-label="Close project">
          Close <span className="x">✕</span>
        </button>
      </div>

      <div className="detail-scroll">
        <div className="detail-hero">
          <img src={project.image} alt={`${project.name}, ${project.location}`} />
          <div className="detail-hero-copy">
            <h2>{project.name}</h2>
            <p>
              {project.location} <span className="slash">/</span> {project.country}
            </p>
          </div>
        </div>

        <div className="wrap detail-body">
          <p className="detail-lede">{project.summary}</p>

          <div className="detail-grid">
            <div className="detail-text">
              {project.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p className="detail-note">
                Drawings, models and material samples are available on request.
              </p>
            </div>

            <dl className="detail-facts">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="detail-next">
            <p className="eyebrow">Next project</p>
            <button onClick={onNext} className="detail-next-link">
              {project.nextName} <span className="arw">↗</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
