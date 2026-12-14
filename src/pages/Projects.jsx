import { useState } from 'react'
import Card from '../components/Card.jsx'
import { projects, categories, otherWork } from '../data/projects.js'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <div className="wrap page-top">
      <h1>Our work</h1>
      <div className="filters" role="group" aria-label="Filter projects">
        {categories.map((c) => (
          <button key={c} className="pill" aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>
      <div className="cards">{list.map((p) => <Card key={p.slug} project={p} />)}</div>

      <section className="section">
        <div className="head"><h2>Also in our portfolio</h2><p>Ask us for drawings or images of any of these.</p></div>
        <ul className="rows">
          {otherWork.map(([name, place, year]) => <li key={name}><b>{name}</b><span>{place}</span><span>{year}</span></li>)}
        </ul>
      </section>
    </div>
  )
}
