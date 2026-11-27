import { projects } from '../../content/projects'
import { SectionHeading } from '../ui/SectionHeading'
import { DepthFloor } from '../ui/DepthFloor'
import { Reveal } from '../ui/Reveal'
import { AidenShowcase } from './AidenShowcase'
import { OtherProjects } from './OtherProjects'
import { ProjectSection } from './ProjectSection'
import styles from './Work.module.css'

/**
 * Selected work, in a fixed order: AIDEN (the flagship, with its own immersive section and demo film), then IoT,
 * Validate and BreakFit as 3D device compositions, then the smaller "other projects" grid.
 */
export function Work() {
  const [flagship, ...rest] = projects
  return (
    <div id="work" className={styles.work}>
      {/* a perspective floor the hero's devices appear to fly over (scroll-linked, decorative) */}
      <DepthFloor height="36rem" strength={0.75} />

      <header className={styles.header}>
        <Reveal>
          <SectionHeading
            eyebrow="01 — Selected work"
            id="work-title"
            title="Designed, then built."
            lead="Four products taken from research and interface design through to working frontend code — starting with AIDEN. The titles and buttons open the real thing in a new tab."
          />
        </Reveal>
      </header>

      <AidenShowcase project={flagship} />

      {rest.map((project, i) => (
        <ProjectSection key={project.slug} project={project} flip={i % 2 === 1} />
      ))}

      <OtherProjects />
    </div>
  )
}
