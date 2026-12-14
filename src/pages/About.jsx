import Pic from '../components/Pic.jsx'
import { bySlug } from '../data/projects.js'

const habits = [
  ['We look at the site first', 'Sun, slope, wind and the street decide a lot. We read them before we draw.'],
  ['We keep materials few', 'A small set of honest materials, checked on site in real daylight, ages better than many.'],
  ['We model once', 'Drawings, quantities and walkthroughs come from one model, so they agree with each other.'],
  ['The same people stay on', 'Whoever sits in your first meeting is still there at handover.']
]

export default function About() {
  return (
    <div className="wrap page-top">
      <h1>A studio in <span style={{ whiteSpace: 'nowrap' }}>E-11</span>, Islamabad</h1>
      <div className="project-intro">
        <div>
          <p className="lead">Khan Studio started in 2021. We are architects, interior designers, engineers and BIM modellers working under one roof.</p>
          <p>Some of our clients are building a house a few streets away. Others send us CAD files from the Gulf and need a coordinated model back. We treat both with the same care.</p>
        </div>
        <dl>
          <div><dt>Started</dt><dd>2021</dd></div>
          <div><dt>Based in</dt><dd>E-11, Islamabad</dd></div>
          <div><dt>Work in</dt><dd>Pakistan, the Gulf, Europe and the USA</dd></div>
        </dl>
      </div>
      <figure className="wide"><Pic img={bySlug('paf-officers-club').cover} alt="PAF Officers Club facade proposal" /></figure>
      <section className="section">
        <div className="head"><h2>How we like to work</h2></div>
        <ol className="steps">{habits.map(([t, c]) => <li key={t}><h3>{t}</h3><p>{c}</p></li>)}</ol>
      </section>
    </div>
  )
}
