import Feature from '../components/Feature.jsx'
import Strip from '../components/Strip.jsx'
import Card from '../components/Card.jsx'
import Pic from '../components/Pic.jsx'
import { useScrollVars } from '../scroll.js'
import { bySlug, projects } from '../data/projects.js'

const shot = (slug, i) => ({ project: bySlug(slug), img: bySlug(slug).images[i] })

export default function Home() {
  const hero = useScrollVars('hero')
  const lead = bySlug('zahid-residence')
  const strip = [shot('palm-residence', 0), shot('manhattan-office', 0), shot('mayfair-penthouse', 0), shot('palm-residence', 8),
    shot('manhattan-office', 6), shot('kensington-apartment', 6), shot('beverly-hills-lobby', 3), shot('mayfair-penthouse', 2)]

  return (
    <>
      <section className="grow hero" ref={hero}>
        <div className="grow-stage">
          <div className="hero-text">
            <h1>We design places people are glad to come home to.</h1>
            <p>Architecture, interiors and BIM from our studio in Dubai, Islamabad.</p>
          </div>
          <div className="grow-frame">
            <Pic img={lead.cover} alt={`${lead.name}, ${lead.place}`} eager fetchpriority="high" />
            <a className="hero-tag" href={`#/project/${lead.slug}`}>{lead.name}, {lead.place}</a>
          </div>
        </div>
      </section>

      <section className="wrap intro">
        <h2>Houses, clubs, libraries and shops in Pakistan. Interiors and building models for clients much further away.</h2>
        <div>
          <p>Since 2021 we have drawn family homes in Islamabad, designed apartments in Dubai and an office in New York, and built Revit models for hotels, marinas and facades across the Gulf.</p>
          <a className="pill" href="#/about">About the studio</a>
        </div>
      </section>

      <Feature project={bySlug('beverly-hills-lobby')} />
      <Feature project={bySlug('paf-library')} />
      <Feature project={bySlug('gh-shopping-plaza')} />

      <section className="inside">
        <div className="wrap head">
          <h2>Inside the rooms</h2>
          <p>Stone, timber, plants and light from our interior projects.</p>
        </div>
        <Strip shots={strip} />
      </section>

      <Feature project={bySlug('kensington-apartment')} />

      <section className="wrap section">
        <div className="head">
          <h2>More of our work</h2>
          <a className="pill" href="#/projects">All {projects.length} projects</a>
        </div>
        <div className="cards">
          {['paf-officers-club', 'leon-terrace', 'villa-venice', 'five-star-hotel'].map((s) => <Card key={s} project={bySlug(s)} />)}
        </div>
      </section>
    </>
  )
}
