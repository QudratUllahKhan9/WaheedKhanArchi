import Reveal from './Reveal.jsx'

const services = [
  {
    no: '01',
    kicker: 'Built environments',
    title: 'Architecture',
    copy: 'Concept, planning, statutory approvals and construction delivery for houses, workplaces and cultural buildings.',
    items: ['Feasibility & brief', 'Concept design', 'Detailed design', 'Site supervision'],
    image: 'img/n-bluearea.jpg'
  },
  {
    no: '02',
    kicker: 'Spaces & atmosphere',
    title: 'Interior',
    copy: 'Interior architecture, joinery and furniture drawn in-house — one material family from the first sketch to the last handle.',
    items: ['Interior architecture', 'Custom joinery', 'Furniture design', 'Lighting design'],
    image: 'img/n-saidpur.jpg'
  },
  {
    no: '03',
    kicker: 'Design technology',
    title: 'Digital',
    copy: 'BIM, daylight studies and real-time visualisation that let you test a room before it is built.',
    items: ['BIM & documentation', 'Daylight studies', 'Real-time walkthroughs', 'Web & identity'],
    image: 'img/i3.jpg'
  }
]

export default function Expertise() {
  return (
    <section className="section expertise" id="expertise">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">03 — Expertise</p>
            <h2 className="section-title">
              Three disciplines, <span className="ital">one</span> conversation.
            </h2>
          </div>
          <p className="section-note">
            A connected approach to design — from the first sketch to the details that
            bring a space to life.
          </p>
        </div>

        <div className="services">
          {services.map((s, i) => (
            <Reveal as="article" className="service" key={s.no} delay={i * 90}>
              <div className="service-head">
                <span className="service-no tabular">{s.no}</span>
                <span className="eyebrow">{s.kicker}</span>
              </div>

              <div className="service-main">
                <h3 className="service-title">{s.title}</h3>
                <p className="service-copy">{s.copy}</p>
                <ul className="service-list">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>

              <div className="service-visual">
                <img src={s.image} alt="" loading="lazy" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
