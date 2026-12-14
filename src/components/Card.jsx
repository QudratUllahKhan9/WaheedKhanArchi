import Pic from './Pic.jsx'

export default function Card({ project }) {
  return (
    <a className={`card ${project.drawing ? 'card--drawing' : ''}`} href={`#/project/${project.slug}`}>
      <figure>
        <Pic img={project.cover} alt={`${project.name}, ${project.place}`} sizes="(max-width: 700px) 100vw, 45vw" />
      </figure>
      <h3>{project.name}</h3>
      <p>{[project.place, project.year].filter(Boolean).join(', ')}</p>
    </a>
  )
}
