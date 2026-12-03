import Reveal from '../components/Reveal.jsx'
import PageHeader from '../components/PageHeader.jsx'

const services = [
  {
    no: '01',
    kicker: 'Built environments',
    title: 'Architecture',
    copy: 'Concept, planning, statutory approvals and construction delivery for houses, workplaces, towers and cultural buildings — Islamabad and Dubai.',
    items: ['Feasibility & brief', 'Concept design', 'Detailed design', 'Authority approvals', 'Site supervision'],
    image: 'img/n-margalla.jpg'
  },
  {
    no: '02',
    kicker: 'Spaces & atmosphere',
    title: 'Interior',
    copy: 'Interior architecture, joinery and furniture drawn in-house — one material family from the first sketch to the last handle.',
    items: ['Interior architecture', 'Custom joinery', 'Furniture design', 'Lighting design', 'Material curation'],
    image: 'img/n-saidpur.jpg'
  },
  {
    no: '03',
    kicker: 'Design technology',
    title: 'Digital',
    copy: 'BIM, daylight studies and real-time visualisation that let you test a room before it is built.',
    items: ['BIM & documentation', 'Daylight studies', 'Real-time walkthroughs', 'Web & identity'],
    image: 'img/n-nurpur.jpg'
  }
]

const process = [
  ['01', 'Enquiry', 'A short call, then a site visit. We tell you honestly whether we are the right studio.'],
  ['02', 'Brief & feasibility', 'Two to four weeks. Site reading, area studies, an indicative cost — in writing.'],
  ['03', 'Concept', 'Plans, sections, a physical massing model and one rendered view. One idea, argued properly.'],
  ['04', 'Detail & approvals', 'Construction drawings, consultant coordination and authority submissions.'],
  ['05', 'Site', 'Weekly supervision, sample approvals and a single snag list at handover.']
]

export default function Services() {
  return (
    <>
      <PageHeader
        kicker="Services"
        title={<>Three disciplines, <span className="ital">one</span> conversation.</>}
        note="Architecture, interior and digital practice under one roof — so nothing is lost between the drawing and the building."
      />

      <section className="section wrap">
        <div className="services">
          {services.map((s, i) => (
            <Reveal as="article" className="service" key={s.no} delay={i * 80}>
              <div className="service-head">
                <span className="service-no tabular">{s.no}</span>
                <span className="eyebrow">{s.kicker}</span>
              </div>
              <div className="service-main">
                <h3 className="service-title">{s.title}</h3>
                <p className="service-copy">{s.copy}</p>
                <ul className="service-list">
                  {s.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
              <div className="service-visual"><img src={s.image} alt="" loading="lazy" /></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section band-soft">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Process</p>
            <h2 className="section-title">From first call to <span className="ital">snag list.</span></h2>
          </Reveal>
          <ol className="process">
            {process.map(([n, t, c], i) => (
              <Reveal as="li" className="process-step" key={n} delay={i * 70}>
                <span className="process-no tabular">{n}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{c}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section wrap services-cta">
        <Reveal className="about-cta">
          <h2 className="section-title">Tell us what you are <span className="ital">imagining.</span></h2>
          <div className="about-cta-actions">
            <a className="btn btn--solid" href="#/contact">Start a project <span className="arw">↗</span></a>
          </div>
        </Reveal>
      </section>
    </>
  )
}
