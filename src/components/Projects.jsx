import { useMemo, useState } from 'react'
import { projects, categories } from '../data/projects.js'
import Reveal from './Reveal.jsx'

function Card({ project, index, onOpen }) {
  return (
    <Reveal as="article" className="card" delay={(index % 3) * 90}>
      <button className="card-hit" onClick={() => onOpen(project)} aria-label={`Open ${project.name}`}>
        <figure className={`card-figure card-figure--${project.ratio}`}>
          <img src={project.image} alt={`${project.name}, ${project.location}`} loading="lazy" />
          <span className="card-view">
            View project <span className="arw">↗</span>
          </span>
        </figure>
        <div className="card-meta">
          <h3 className="card-title">{project.name}</h3>
          <p className="card-loc">
            {project.location} <span className="slash">/</span> {project.country}
          </p>
          <p className="card-tag">{project.category} — {project.year}</p>
        </div>
      </button>
    </Reveal>
  )
}

function Row({ project, index, onOpen }) {
  return (
    <Reveal as="li" className="row" delay={(index % 4) * 60}>
      <button className="row-hit" onClick={() => onOpen(project)}>
        <span className="row-index tabular">{String(index + 1).padStart(2, '0')}</span>
        <span className="row-name">{project.name}</span>
        <span className="row-cat">{project.category}</span>
        <span className="row-loc">
          {project.location} <span className="slash">/</span> {project.country}
        </span>
        <span className="row-year tabular">{project.year}</span>
        <span className="row-thumb">
          <img src={project.image} alt="" loading="lazy" />
        </span>
      </button>
    </Reveal>
  )
}

export default function Projects({ onOpen }) {
  const [filter, setFilter] = useState('All')
  const [view, setView] = useState('grid')

  const list = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  )

  return (
    <section className="section projects" id="work">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">01 — Selected work</p>
            <h2 className="section-title">
              Projects, <span className="ital">quietly</span> resolved.
            </h2>
          </div>
          <p className="section-note">
            A selection of built, ongoing and research work across architecture,
            interiors and digital practice. {projects.length} projects shown.
          </p>
        </div>

        <div className="project-bar">
          <div className="chips" role="tablist" aria-label="Filter projects by discipline">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                className={`chip ${filter === c ? 'is-active' : ''}`}
                onClick={() => setFilter(c)}
              >
                {c}
                <span className="chip-count">
                  {c === 'All' ? projects.length : projects.filter((p) => p.category === c).length}
                </span>
              </button>
            ))}
          </div>

          <div className="view-toggle" role="group" aria-label="Layout">
            <button
              className={view === 'grid' ? 'is-active' : ''}
              onClick={() => setView('grid')}
            >
              Grid
            </button>
            <button
              className={view === 'list' ? 'is-active' : ''}
              onClick={() => setView('list')}
            >
              Index
            </button>
          </div>
        </div>

        {view === 'grid' ? (
          <div className="grid" key={filter}>
            {list.map((p, i) => (
              <Card key={p.id} project={p} index={i} onOpen={onOpen} />
            ))}
          </div>
        ) : (
          <ul className="index-list" key={`list-${filter}`}>
            {list.map((p, i) => (
              <Row key={p.id} project={p} index={i} onOpen={onOpen} />
            ))}
          </ul>
        )}

        <div className="projects-foot">
          <p className="eyebrow">10 projects · 2022 — 2026</p>
          <a className="btn btn--line" href="#contact">
            Request the full portfolio <span className="arw">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
