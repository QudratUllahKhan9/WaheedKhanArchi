import Reveal from '../components/Reveal.jsx'
import PageHeader from '../components/PageHeader.jsx'

const services = [
  {
    no: '01',
    kicker: 'Built environments',
    title: 'Architecture',
    copy: 'Concept, planning, statutory approvals and construction delivery for houses, workplaces, towers and cultural buildings, in Islamabad and Dubai.',
    tags: ['Feasibility & brief', 'Concept design', 'Detailed design', 'Authority approvals', 'Site supervision'],
    items: [
      'Feasibility & Brief Development',
      'Architectural Concept Design',
      'Schematic Design',
      'Space Planning',
      'Design Development',
      '3D Architectural Visualization',
      'Detailed Design',
      'Authority Submission Drawings',
      'Construction Documentation',
      'Technical Drawings & Detailing',
      'Tender Documentation',
      'Construction Support'
    ],
    image: 'img/n-margalla.jpg'
  },
  {
    no: '02',
    kicker: 'Spaces & atmosphere',
    title: 'Interior',
    copy: 'Interior architecture, joinery and furniture drawn in-house. One material family from the first sketch to the last handle.',
    tags: ['Interior architecture', 'Custom joinery', 'Furniture design', 'Lighting design', 'Material curation'],
    items: [
      'Interior Architecture & Concept Design',
      'Residential Interior Design',
      'Commercial Interior Design',
      'Hospitality & Hotel Interiors',
      'Space Planning & Furniture Layouts',
      'Furniture Design',
      'Custom Joinery & Millwork',
      'Kitchen & Bathroom Design',
      'Lighting Design',
      'Material & Finish Selection',
      '3D Interior Modelling & Visualization',
      'Reflected Ceiling Plans (RCP)',
      'Flooring & Finishing Layouts',
      'Joinery Shop Drawings',
      'Interior Construction Drawings',
      'Interior Detailing & Documentation'
    ],
    image: 'img/n-saidpur.jpg'
  },
  {
    no: '03',
    kicker: 'Design technology',
    title: 'Digital',
    copy: 'BIM, daylight studies and real-time visualisation that let you test a room before it is built.',
    tags: ['BIM & documentation', 'Daylight studies', 'Real-time walkthroughs', 'Web & identity'],
    items: [
      'Architectural, Structural, MEP & Landscape BIM',
      'BIM Modelling (LOD 100 to 400)',
      'BIM Coordination & Clash Detection',
      'BIM Management & ISO 19650 Consultancy',
      'BIM Execution Plans & CDE Management',
      'Revit Families, Templates & Standards',
      'CAD, PDF & Scan to BIM',
      'IFC, OpenBIM & COBie',
      'Architectural & Engineering Shop Drawings',
      'Construction Documentation & Detailing',
      'BIM-Based Quantity Take-Off',
      '4D BIM & Construction Sequencing',
      'Digital Twin & Asset Information Support',
      '3D Modelling, Rendering & Animation',
      'Global BIM Outsourcing & Dedicated Teams',
      'Remote BIM Production & Consultancy'
    ],
    image: 'img/n-nurpur.jpg'
  }
]

const process = [
  ['01', 'Enquiry', 'A short call, then a site visit. We tell you honestly if we are the right studio.'],
  ['02', 'Brief and feasibility', 'Two to four weeks. Site reading, area studies and an indicative cost, in writing.'],
  ['03', 'Concept', 'Plans, sections, a massing model and one rendered view. One idea, argued properly.'],
  ['04', 'Detail and approvals', 'Construction drawings, consultant coordination and authority submissions.'],
  ['05', 'Site', 'Weekly supervision, sample approvals and a single snag list at handover.']
]

export default function Services() {
  return (
    <>
      <PageHeader
        kicker="Services"
        title={<>Three disciplines, <span className="ital">one</span> studio.</>}
        note="Architecture, interior and digital work under one roof, so nothing is lost between the drawing and the building."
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

                <p className="eyebrow svc-label">Scope</p>
                <ul className="svc-list">
                  {s.items.map((it) => <li key={it}>{it}</li>)}
                </ul>

                <ul className="svc-tags">
                  {s.tags.map((t) => <li key={t}>{t}</li>)}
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
          <h2 className="section-title">Tell us what you are <span className="ital">planning.</span></h2>
          <div className="about-cta-actions">
            <a className="btn btn--solid" href="#/contact">Start a project <span className="arw">↗</span></a>
          </div>
        </Reveal>
      </section>
    </>
  )
}
