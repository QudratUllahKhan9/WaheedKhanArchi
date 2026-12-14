import { site } from '../data/site.js'

const roles = [
  ['Architect', 'Islamabad, full time', '3 to 6 years. Homes and workplaces from concept to site. Revit and AutoCAD.'],
  ['Interior designer', 'Islamabad, full time', '2 to 5 years. Joinery detailing, furniture and a good feel for materials.'],
  ['BIM specialist', 'Dubai, full time', 'Model management, documentation standards and visualisation.'],
  ['Architectural assistant', 'Islamabad, 6 month placement', 'Model making, drawing support and site visits.']
]

export default function Career() {
  return (
    <div className="wrap page-top">
      <h1>Work with us</h1>
      <p className="lead">Send a short CV, a portfolio under 15 MB and two lines on why you want to join.</p>
      <ul className="jobs">
        {roles.map(([title, where, text]) => (
          <li key={title}>
            <div><h2>{title}</h2><p>{where}. {text}</p></div>
            <a className="pill" href={`mailto:${site.email}?subject=${encodeURIComponent('Application: ' + title)}`}>Apply</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
