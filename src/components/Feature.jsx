import Pic from './Pic.jsx'
import { useScrollVars } from '../scroll.js'

/* A project picture that opens from a framed print to the full screen. */
export default function Feature({ project }) {
  const ref = useScrollVars('feature')
  return (
    <section className="grow feature" ref={ref}>
      <a className="grow-stage" href={`#/project/${project.slug}`}>
        <div className="grow-frame">
          <Pic img={project.cover} alt={`${project.name}, ${project.place}`} />
          <div className="feature-caption">
            <h2>{project.name}</h2>
            <p>{project.place}. {project.service}.</p>
            <span className="pill pill--light">See the project</span>
          </div>
        </div>
      </a>
    </section>
  )
}
