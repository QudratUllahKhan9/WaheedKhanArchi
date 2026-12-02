import Reveal from './Reveal.jsx'

const stats = [
  ['10', 'Years of practice'],
  ['48', 'Projects delivered'],
  ['3', 'Disciplines in-house'],
  ['16', 'People in the studio']
]

export default function Studio() {
  return (
    <section className="section studio" id="studio">
      <div className="wrap">
        <div className="studio-grid">
          <Reveal className="studio-mark">
            <img src="logo.png" alt="Zain & Zayan wordmark" />
            <p className="mark-caption eyebrow">
              Studio mark <span className="slash">/</span> drawn in graphite, 2016
            </p>
          </Reveal>

          <div className="studio-copy">
            <Reveal>
              <p className="eyebrow">02 — The studio</p>
              <h2 className="section-title">
                Designing <span className="ital">beyond</span> the expected.
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <p className="lead">
                Zain &amp; Zayan is a multidisciplinary studio in Islamabad bringing
                architecture, interiors and digital thinking together under one roof.
              </p>
              <p>
                We take on a small number of projects each year so that the people who
                draw a building are the people who detail it and see it built. Our work
                begins with the site, the light and the way a place is actually used —
                then we resolve it in a restrained material palette that will still feel
                right in twenty years.
              </p>
              <p>
                Our digital atelier models every project at construction tolerance, so
                drawings, quantities and client walkthroughs all come from one source of
                truth rather than three sets of drawings.
              </p>
            </Reveal>

            <Reveal delay={140} className="stats">
              {stats.map(([n, l]) => (
                <div className="stat" key={l}>
                  <span className="stat-num tabular">{n}</span>
                  <span className="stat-label">{l}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
