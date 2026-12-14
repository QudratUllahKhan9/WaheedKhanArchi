import Pic from './Pic.jsx'
import { useScrollVars } from '../scroll.js'

/* A row of pictures that slides sideways as the page scrolls. */
export default function Strip({ shots }) {
  const ref = useScrollVars('strip')
  return (
    <div className="strip" ref={ref}>
      <div className="strip-track">
        {shots.map(({ img, project }) => (
          <a key={img.src} href={`#/project/${project.slug}`} aria-label={project.name}>
            <Pic img={img} sizes="420px" />
          </a>
        ))}
      </div>
    </div>
  )
}
