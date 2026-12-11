import Reveal from '../components/Reveal.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { team } from '../data/team.js'

function initials(name) {
  return name
    .replace('Engr. ', '')
    .replace('Mr. ', '')
    .replace('Ms. ', '')
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

export default function Team({ navigate }) {
  return (
    <>
      <PageHeader
        kicker="The team"
        title={<>Small studio, <span className="ital">senior</span> hands.</>}
        note="The full team of twenty-four you will actually work with. Architects, engineers, BIM specialists and support staff, one team across Islamabad and the Gulf."
      />

      <section className="section wrap team-section">
        <div className="team-grid">
          {team.map((m, i) => (
            <Reveal as="article" className="member" key={m.id} delay={(i % 3) * 80}>
              <figure className="member-figure">
                {m.image ? (
                  <img src={m.image} alt={`${m.name}, ${m.role}`} loading="lazy" />
                ) : (
                  <div
                    className="member-placeholder"
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#e8e5df',
                      color: '#a8a49b',
                      fontSize: '42px',
                      fontWeight: 700,
                      letterSpacing: '3px',
                    }}
                  >
                    <span>{initials(m.name)}</span>
                  </div>
                )}
                <figcaption className="member-hover">
                  <p>{m.bio || m.focus}</p>
                  <span className="member-focus">{m.focus}</span>
                </figcaption>
              </figure>
              <div className="member-meta">
                <h2>{m.name}</h2>
                <p className="member-role">{m.role}</p>
                {m.since && (
                  <p className="member-since tabular">In the studio since {m.since}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="team-note">
          <p className="eyebrow">Departments</p>
          <p>
            Leadership · Architecture &amp; Design · BIM &amp; Digital Engineering · Civil &amp;
            Structural Engineering · IT &amp; Technology · Business Development · Finance
            &amp; Accounts · HR &amp; Administration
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
