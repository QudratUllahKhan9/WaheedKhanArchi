import Reveal from '../components/Reveal.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ParallaxBand from '../components/ParallaxBand.jsx'

const principles = [
  ['01', 'Start with the site', 'Sun, slope, breeze, street. The first two weeks are spent reading the place, not drawing the building.'],
  ['02', 'One material family', 'Concrete, local stone and a single timber, chosen on site in real light and carried through every room.'],
  ['03', 'Draw it once', 'Every project is modelled at construction tolerance. Drawings, quantities and walkthroughs come from that one model.'],
  ['04', 'Small studio, senior hands', 'The people in the first meeting are the people who sign the last snag list.']
]

export default function About() {
  return (
    <>
      <PageHeader
        kicker="About the studio"
        title={<>Designing <span className="ital">beyond</span> the expected.</>}
        note="Zain & Zayan is a multidisciplinary studio bringing architecture, interiors and digital thinking together — from Islamabad, with a desk in Dubai."
      />

      <section className="section wrap about-body">
        <Reveal className="about-cols">
          <div>
            <p className="lead">
              We take on a small number of projects each year so that the people who
              draw a building are the people who detail it and see it built.
            </p>
            <p>
              Our work begins with the site, the light and the way a place is actually
              used — then we resolve it in a restrained material palette that will still
              feel right in twenty years.
            </p>
            <p>
              Our digital atelier models every project at construction tolerance, so
              drawings, quantities and client walkthroughs all come from one source of
              truth rather than three sets of drawings.
            </p>
          </div>
          <div className="about-side">
            <dl>
              <div><dt>Founded</dt><dd>2016, Islamabad</dd></div>
              <div><dt>Studio</dt><dd>F-7 Markaz, Islamabad</dd></div>
              <div><dt>Gulf desk</dt><dd>Business Bay, Dubai</dd></div>
              <div><dt>Team</dt><dd>16 people, 3 disciplines</dd></div>
              <div><dt>Practice</dt><dd>Architecture · Interior · Digital</dd></div>
            </dl>
            <img src="logo.png" alt="Zain & Zayan wordmark" className="about-mark" />
            <p className="eyebrow">Studio mark — drawn in graphite, 2016</p>
          </div>
        </Reveal>
      </section>

      <section className="section band-soft">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">How we work</p>
            <h2 className="section-title">Four principles, <span className="ital">no</span> exceptions.</h2>
          </Reveal>
          <div className="principle-list">
            {principles.map(([n, t, c], i) => (
              <Reveal className="principle" key={n} delay={i * 70}>
                <span className="principle-no tabular">{n}</span>
                <h3>{t}</h3>
                <p>{c}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ParallaxBand
        image="img/dubai-5.jpg"
        image2="img/dubai-2.jpg"
        label="Dubai — the Gulf desk"
        title="Two cities, one standard."
        note="Our Dubai work is drawn by the same team, to the same detail, with the same site supervision — only the climate changes."
      />

      <section className="section wrap">
        <Reveal className="about-cta">
          <h2 className="section-title">
            Working on something <span className="ital">considered?</span>
          </h2>
          <div className="about-cta-actions">
            <a className="btn btn--solid" href="#/contact">Start a project <span className="arw">↗</span></a>
            <a className="btn btn--line" href="#/team">Meet the team <span className="arw">↗</span></a>
          </div>
        </Reveal>
      </section>
    </>
  )
}
