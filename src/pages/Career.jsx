import Reveal from '../components/Reveal.jsx'
import PageHeader from '../components/PageHeader.jsx'

const roles = [
  ['Architect, 3 to 6 years', 'Islamabad', 'Full time', 'Residential and workplace projects, concept through site. Revit and AutoCAD.'],
  ['Interior Designer, 2 to 5 years', 'Islamabad', 'Full time', 'Interiors, joinery detailing and FF&E. Strong material sensibility.'],
  ['BIM / Digital Specialist', 'Dubai', 'Full time', 'One-model workflow, documentation standards, real-time visualisation.'],
  ['Part-1 Architectural Assistant', 'Islamabad', '6-month placement', 'Model-making, drawing support and site visits.']
]

export default function Career() {
  return (
    <>
      <PageHeader
        kicker="Career"
        title={<>Make room <span className="ital">for your ideas.</span></>}
        note="We are always interested in meeting thoughtful designers, architects and digital creatives who care about the work and the people behind it."
      />

      <section className="section wrap">
        <div className="career-list">
          {roles.map(([title, place, type, copy], i) => (
            <Reveal className="career-row" key={title} delay={i * 70}>
              <div className="career-main">
                <h2>{title}</h2>
                <p>{copy}</p>
              </div>
              <div className="career-meta">
                <span className="eyebrow">{place}</span>
                <span className="eyebrow">{type}</span>
                <a className="text-link" href="mailto:studio@khanstudio.pk?subject=Application">
                  Apply ↗
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="career-note">
          <p className="eyebrow">How to apply</p>
          <p>
            Send a short CV, a portfolio under 15 MB and two lines on why this studio.
            No cover-letter formalities. We reply to everyone.
          </p>
          <a className="btn btn--solid" href="mailto:studio@khanstudio.pk?subject=Application">
            studio@khanstudio.pk <span className="arw">↗</span>
          </a>
        </Reveal>
      </section>
    </>
  )
}
