import { useMemo, useState } from 'react'
import { projects } from '../data/projects.js'
import Reveal from '../components/Reveal.jsx'
import PageHeader from '../components/PageHeader.jsx'

export default function Projects({ onOpen }) {
  const [filter, setFilter] = useState('All')
  const [city, setCity] = useState('All')
  const [view, setView] = useState('grid')

  const cities = useMemo(() => ['All', ...new Set(projects.map((p) => p.location))], [])

  const list = useMemo(
    () =>
      projects.filter(
        (p) =>
          (filter === 'All' || p.category === filter) &&
          (city === 'All' || p.location === city)
      ),
    [filter, city]
  )

  const cats = ['All', 'Architecture', 'Interior', 'Digital']

  return (
    <>
      <PageHeader
        kicker="Projects — 2022 / 2026"
        title={<>Selected <span className="ital">work.</span></>}
        note={`${projects.length} projects across Islamabad, Dubai and the north. Built, in progress and research.`}
      />

      <section className="section wrap projects-page">
        <div className="project-bar">
          <div className="chips" role="tablist" aria-label="Discipline">
            {cats.map((c) => (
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

          <div className="bar-right">
            <label className="city-select">
              <span className="eyebrow">City</span>
              <select value={city} onChange={(e) => setCity(e.target.value)}>
                {cities.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <div className="view-toggle" role="group" aria-label="Layout">
              <button className={view === 'grid' ? 'is-active' : ''} onClick={() => setView('grid')}>Grid</button>
              <button className={view === 'list' ? 'is-active' : ''} onClick={() => setView('list')}>Index</button>
            </div>
          </div>
        </div>

        {view === 'grid' ? (
          <div className="grid" key={`${filter}-${city}`}>
            {list.map((p, i) => (
              <Reveal as="article" className="card" key={p.id} delay={(i % 3) * 80}>
                <button className="card-hit" onClick={() => onOpen(p)} aria-label={`Open ${p.name}`}>
                  <figure className={`card-figure card-figure--${p.ratio}`}>
                    <img src={p.image} alt={`${p.name}, ${p.location}`} loading="lazy" />
                    <span className="card-view">View project <span className="arw">↗</span></span>
                  </figure>
                  <div className="card-meta">
                    <h3 className="card-title">{p.name}</h3>
                    <p className="card-loc">{p.location} <span className="slash">/</span> {p.country}</p>
                    <p className="card-tag">{p.category} — {p.year}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        ) : (
          <ul className="index-list" key={`l-${filter}-${city}`}>
            {list.map((p, i) => (
              <Reveal as="li" className="row" key={p.id} delay={(i % 4) * 50}>
                <button className="row-hit" onClick={() => onOpen(p)}>
                  <span className="row-index tabular">{String(i + 1).padStart(2, '0')}</span>
                  <span className="row-name">{p.name}</span>
                  <span className="row-cat">{p.category}</span>
                  <span className="row-loc">{p.location} <span className="slash">/</span> {p.country}</span>
                  <span className="row-year tabular">{p.year}</span>
                  <span className="row-thumb"><img src={p.image} alt="" loading="lazy" /></span>
                </button>
              </Reveal>
            ))}
          </ul>
        )}

        {list.length === 0 && (
          <p className="empty-note">No projects match those filters yet.</p>
        )}

        <div className="projects-foot">
          <p className="eyebrow">{list.length} shown · {projects.length} total</p>
          <a className="btn btn--line" href="#/contact">
            Request the full portfolio <span className="arw">↗</span>
          </a>
        </div>
      </section>
    </>
  )
}
