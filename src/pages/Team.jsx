import { team } from '../data/team.js'

export default function Team() {
  const withPhoto = team.filter((m) => m.image)
  const rest = team.filter((m) => !m.image)
  return (
    <div className="wrap page-top">
      <h1>The people you will work with</h1>
      <div className="team">
        {withPhoto.map((m) => (
          <figure key={m.id}>
            <img src={m.image} alt={m.name} loading="lazy" decoding="async" />
            <figcaption><b>{m.name}</b><span>{m.role.replaceAll(' | ', ', ')}</span></figcaption>
          </figure>
        ))}
      </div>
      {rest.length > 0 && (
        <section className="section">
          <div className="head"><h2>Also on the team</h2></div>
          <ul className="rows">{rest.map((m) => <li key={m.id}><b>{m.name}</b><span>{m.role.replaceAll(' | ', ', ')}</span></li>)}</ul>
        </section>
      )}
    </div>
  )
}
