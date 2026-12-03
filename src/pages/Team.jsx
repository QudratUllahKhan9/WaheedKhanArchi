import Reveal from '../components/Reveal.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { team } from '../data/team.js'

export default function Team({ navigate }) {
  return (
    <>
      <PageHeader
        kicker="The team"
        title={<>Small studio, <span className="ital">senior</span> hands.</>}
        note="Seven of the sixteen people you will actually work with. Architects, interior designers and digital specialists — one team across Islamabad and Dubai."
      />

      <section className="section wrap team-section">
        <div className="team-grid">
          {team.map((m, i) => (
            <Reveal as="article" className="member" key={m.id} delay={(i % 3) * 80}>
              <figure className="member-figure">
                <img src={m.image} alt={`${m.name} — ${m.role}`} loading="lazy" />
                <figcaption className="member-hover">
                  <p>{m.bio}</p>
                  <span className="member-focus">{m.focus}</span>
                </figcaption>
              </figure>
              <div className="member-meta">
                <h2>{m.name}</h2>
                <p className="member-role">{m.role}</p>
                <p className="member-since tabular">In the studio since {m.since}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="team-note">
          <p className="eyebrow">A note on this page</p>
          <p>
            Team photographs are illustrative placeholders from public-domain / Creative
            Commons sources — swap them for real studio portraits before publishing.
            Names, roles and biographies are sample copy for the layout.
          </p>
        </Reveal>
      </section>

      <section className="section band-dark team-cta">
        <div className="wrap team-cta-inner">
          <Reveal>
            <h2 className="section-title">
              We are always <span className="ital">looking.</span>
            </h2>
            <p>
              Thoughtful architects, interior designers and digital creatives who care
              about the work and the people behind it. Introduce yourself.
            </p>
          </Reveal>
          <Reveal delay={90} className="team-cta-actions">
            <button className="btn btn--light" onClick={() => navigate('/career')}>
              Careers <span className="arw">↗</span>
            </button>
            <button className="btn btn--light" onClick={() => navigate('/contact')}>
              Contact the studio <span className="arw">↗</span>
            </button>
          </Reveal>
        </div>
      </section>
    </>
  )
}
