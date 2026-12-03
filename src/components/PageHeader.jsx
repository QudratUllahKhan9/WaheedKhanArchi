import Reveal from '../components/Reveal.jsx'

export default function PageHeader({ kicker, title, note, image }) {
  return (
    <header className="page-head">
      {image && (
        <div className="page-head-media">
          <img src={image} alt="" />
        </div>
      )}
      <div className="wrap page-head-inner">
        <Reveal>
          <p className="eyebrow">{kicker}</p>
          <h1>{title}</h1>
          {note && <p className="page-note">{note}</p>}
        </Reveal>
      </div>
    </header>
  )
}
