import HeroDubai from '../components/HeroDubai.jsx'
import Marquee from '../components/Marquee.jsx'
import ParallaxBand from '../components/ParallaxBand.jsx'
import Reveal from '../components/Reveal.jsx'
import { projects } from '../data/projects.js'

export default function Home({ navigate }) {
  const featured = projects.slice(0, 4)

  return (
    <>
      <HeroDubai />
      <Marquee />

      <section className="section wrap home-intro">
        <Reveal className="home-intro-head">
          <p className="eyebrow">Studio — Islamabad &amp; Dubai</p>
          <h2 className="statement">
            We design buildings, interiors and digital tools that are
            <span className="ital"> quiet, exact and made to last.</span>
          </h2>
        </Reveal>
        <Reveal className="home-intro-cols" delay={90}>
          <p>
            Zain &amp; Zayan is a multidisciplinary studio of sixteen people. We take
            a small number of projects each year so the people who draw a building
            are the people who detail it and see it built.
          </p>
          <p>
            Our work spans private houses in the Margalla foothills, workplaces on
            Jinnah Avenue and towers in Business Bay — one material language,
            resolved the same way in both cities.
          </p>
          <a className="btn btn--line" href="#/about">
            About the studio <span className="arw">↗</span>
          </a>
        </Reveal>
      </section>

      <ParallaxBand
        image="img/dubai-1.jpg"
        image2="img/dubai-3.jpg"
        label="Dubai — Business Bay"
        title="Height, held in proportion."
        note="Towers are not an exercise in scale. They are a facade, a shadow and a street edge — drawn at the same tolerance as a house."
      />

      <section className="section wrap home-work">
        <div className="section-head">
          <div>
            <p className="eyebrow">01 — Selected work</p>
            <h2 className="section-title">
              Recent <span className="ital">projects.</span>
            </h2>
          </div>
          <a className="btn btn--line" href="#/projects">
            All projects ({projects.length}) <span className="arw">↗</span>
          </a>
        </div>

        <div className="home-grid">
          {featured.map((p, i) => (
            <Reveal as="a" className="home-card" href="#/projects" key={p.id} delay={i * 80}>
              <figure>
                <img src={p.image} alt={`${p.name}, ${p.location}`} loading="lazy" />
              </figure>
              <h3>{p.name}</h3>
              <p>{p.location} <span className="slash">/</span> {p.country}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section band-dark home-stats">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow eyebrow--light">In numbers</p>
          </Reveal>
          <div className="stat-row">
            {[
              ['10', 'Years of practice'],
              ['48', 'Projects delivered'],
              ['2', 'Cities — ISB & DXB'],
              ['16', 'People in the studio']
            ].map(([n, l], i) => (
              <Reveal className="stat-cell" key={l} delay={i * 70}>
                <span className="stat-num tabular">{n}</span>
                <span className="stat-label">{l}</span>
              </Reveal>
            ))}
          </div>
          <Reveal className="home-stats-foot" delay={120}>
            <p>
              A small studio, deliberately. Every project is drawn, detailed and
              supervised by the same team.
            </p>
            <button className="btn btn--light" onClick={() => navigate('/contact')}>
              Start a project <span className="arw">↗</span>
            </button>
          </Reveal>
        </div>
      </section>

      <section className="section wrap home-team-teaser">
        <div className="section-head">
          <div>
            <p className="eyebrow">02 — The people</p>
            <h2 className="section-title">
              Sixteen people, <span className="ital">seven</span> you should know.
            </h2>
          </div>
          <a className="btn btn--line" href="#/team">
            Meet the team <span className="arw">↗</span>
          </a>
        </div>
        <Reveal className="teaser-strip">
          <img src="img/m1.jpg" alt="" />
          <img src="img/m2.jpg" alt="" />
          <img src="img/m3.jpg" alt="" />
          <img src="img/m4.jpg" alt="" />
          <img src="img/m5.jpg" alt="" />
        </Reveal>
      </section>
    </>
  )
}
