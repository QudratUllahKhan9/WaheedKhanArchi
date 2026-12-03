import Reveal from '../components/Reveal.jsx'
import PageHeader from '../components/PageHeader.jsx'

const items = [
  ['2026', 'Business Bay tower — concept approved by client', 'Dubai', 'img/dubai-1.jpg'],
  ['2025', 'Margalla House completed and handed over', 'Islamabad', 'img/n-margalla.jpg'],
  ['2025', 'Shortlisted — emerging studio, South Asia design review', 'Karachi', 'img/n-bluearea.jpg'],
  ['2024', 'Saidpur Courtyard guesthouse opens', 'Islamabad', 'img/n-saidpur.jpg'],
  ['2024', 'Studio opens a Gulf desk in Business Bay', 'Dubai', 'img/dubai-3.jpg'],
  ['2023', 'Hunza Retreat — first suites completed', 'Hunza', 'img/n-hunza.jpg'],
  ['2022', 'Rawal Lake House completed', 'Islamabad', 'img/n-margalla.jpg']
]

export default function Highlights() {
  return (
    <>
      <PageHeader
        kicker="Highlights"
        title={<>A record, <span className="ital">year</span> by year.</>}
        note="Completions, milestones and the occasional shortlist. Selected, not exhaustive."
      />

      <section className="section wrap">
        <ul className="hl-list">
          {items.map(([year, text, place, img], i) => (
            <Reveal as="li" className="hl-row" key={i} delay={(i % 4) * 60}>
              <span className="hl-year tabular">{year}</span>
              <span className="hl-text">{text}</span>
              <span className="hl-place eyebrow">{place}</span>
              <span className="hl-thumb"><img src={img} alt="" loading="lazy" /></span>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="section band-soft">
        <div className="wrap hl-gallery">
          <Reveal><p className="eyebrow">Selected views</p></Reveal>
          <div className="hl-gallery-grid">
            <Reveal className="hl-big"><img src="img/dubai-3.jpg" alt="Dubai tower" loading="lazy" /></Reveal>
            <Reveal delay={80}><img src="img/dubai-4.jpg" alt="Dubai skyline" loading="lazy" /></Reveal>
            <Reveal delay={140}><img src="img/n-saidpur.jpg" alt="Heritage courtyard" loading="lazy" /></Reveal>
            <Reveal delay={200}><img src="img/n-hunza.jpg" alt="Mountain retreat" loading="lazy" /></Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
