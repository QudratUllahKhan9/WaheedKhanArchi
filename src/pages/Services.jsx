import images from '../data/images.json'
import Pic from '../components/Pic.jsx'

const find = (path) => Object.values(images).flat().find((i) => i.src === path + '.webp')

const services = [
  {
    "title": "Architecture",
    "text": "From the first look at the plot to drawings for approval and help on site.",
    "items": [
      "Feasibility & Brief Development",
      "Architectural Concept Design",
      "Schematic Design",
      "Space Planning",
      "Design Development",
      "3D Architectural Visualization",
      "Detailed Design",
      "Authority Submission Drawings",
      "Construction Documentation",
      "Technical Drawings & Detailing",
      "Tender Documentation",
      "Construction Support"
    ],
    "image": "work/zahid-residence/02"
  },
  {
    "title": "Interior design",
    "text": "Layouts, joinery, furniture, lighting and materials for homes, offices and hospitality.",
    "items": [
      "Interior Architecture & Concept Design",
      "Residential Interior Design",
      "Commercial Interior Design",
      "Hospitality & Hotel Interiors",
      "Space Planning & Furniture Layouts",
      "Furniture Design",
      "Custom Joinery & Millwork",
      "Kitchen & Bathroom Design",
      "Lighting Design",
      "Material & Finish Selection",
      "3D Interior Modelling & Visualization",
      "Reflected Ceiling Plans (RCP)",
      "Flooring & Finishing Layouts",
      "Joinery Shop Drawings",
      "Interior Construction Drawings",
      "Interior Detailing & Documentation"
    ],
    "image": "work/palm-residence/11"
  },
  {
    "title": "BIM and 3D",
    "text": "Revit models, coordination, shop drawings, quantities and renders, for our own projects or as your remote team.",
    "items": [
      "Architectural, Structural, MEP & Landscape BIM",
      "BIM Modelling (LOD 100 to 400)",
      "BIM Coordination & Clash Detection",
      "BIM Management & ISO 19650 Consultancy",
      "BIM Execution Plans & CDE Management",
      "Revit Families, Templates & Standards",
      "CAD, PDF & Scan to BIM",
      "IFC, OpenBIM & COBie",
      "Architectural & Engineering Shop Drawings",
      "Construction Documentation & Detailing",
      "BIM-Based Quantity Take-Off",
      "4D BIM & Construction Sequencing",
      "Digital Twin & Asset Information Support",
      "3D Modelling, Rendering & Animation",
      "Global BIM Outsourcing & Dedicated Teams",
      "Remote BIM Production & Consultancy"
    ],
    "image": "work/five-star-hotel/01"
  }
]

const steps = [
  ['We talk and visit', 'A short call, then a look at the site or the space. We tell you honestly whether we are the right people for it.'],
  ['We agree the brief', 'What you need, what it might cost and how long it will take, written down.'],
  ['We show a design', 'Plans, a 3D model and images you can understand. You change what you want to change.'],
  ['We draw it properly', 'Construction drawings, consultant coordination and approval submissions.'],
  ['We stay with it', 'Site visits, sample approvals and a final snag list at handover.']
]

export default function Services() {
  return (
    <div className="wrap page-top">
      <h1>What we can do for you</h1>
      {services.map((s) => (
        <section className="service" key={s.title}>
          <Pic img={find(s.image)} sizes="(max-width: 800px) 100vw, 50vw" />
          <div>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            <details>
              <summary>Full list of services</summary>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </details>
          </div>
        </section>
      ))}
      <section className="section">
        <div className="head"><h2>How a project goes</h2></div>
        <ol className="steps">{steps.map(([t, c]) => <li key={t}><h3>{t}</h3><p>{c}</p></li>)}</ol>
      </section>
    </div>
  )
}
