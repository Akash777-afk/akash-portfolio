import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { img, type Project } from '../../content/projects'
import { PhoneDevice } from '../devices/PhoneDevice'
import { AutoplayVideo } from '../media/AutoplayVideo'
import { VideoDialog } from '../media/VideoDialog'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import styles from './AidenShowcase.module.css'

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

/** The six AIDEN modules, described as the app itself describes them (AIDEN README). */
const FEATURES = [
  {
    title: 'AI Companion',
    text: 'Talk, reflect and get support through Personal, General and Guided modes.',
    icon: (
      <Icon>
        <path d="M4 5.5h16v10H9l-5 4z" />
        <path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01" strokeWidth="2.4" />
      </Icon>
    ),
  },
  {
    title: 'Connect',
    text: 'Explore professional counsellors, psychologists and coaches.',
    icon: (
      <Icon>
        <circle cx="8.5" cy="8.5" r="3" />
        <circle cx="16.5" cy="9.5" r="2.5" />
        <path d="M3 19c.6-3 2.8-4.5 5.5-4.5S13.4 16 14 19M14.5 14.6c2.6-.4 5.6.9 6.5 4.4" />
      </Icon>
    ),
  },
  {
    title: 'Rhythm',
    text: 'Build and track healthier daily habits.',
    icon: (
      <Icon>
        <path d="M20 12a8 8 0 1 1-3-6.2" />
        <path d="m8.5 12 2.5 2.5L20 5.5" />
      </Icon>
    ),
  },
  {
    title: 'Sleep',
    text: 'Explore sleep stories, soundscapes and bedtime rituals.',
    icon: (
      <Icon>
        <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z" />
        <path d="M16 4v3M14.5 5.5h3" />
      </Icon>
    ),
  },
  {
    title: 'Pause',
    text: 'Breathing exercises, grounding techniques and calming games.',
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
      </Icon>
    ),
  },
  {
    title: 'Clarity',
    text: 'Use the TAC method — Thoughts, Actions and Consequences — to think through decisions.',
    icon: (
      <Icon>
        <rect x="9" y="3.5" width="6" height="4" rx="1" />
        <rect x="3" y="16.5" width="6" height="4" rx="1" />
        <rect x="15" y="16.5" width="6" height="4" rx="1" />
        <path d="M12 7.5v4.5M6 16.5V12h12v4.5" />
      </Icon>
    ),
  },
]

/** Vertical drift tied to the section's scroll position — a few dozen pixels, none with reduced motion. */
function Drift({ target, distance, className, children }: { target: RefObject<HTMLElement>; distance: number; className?: string; children: ReactNode }) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance])
  return (
    <motion.div className={className} style={{ y: reduce ? 0 : y }} aria-hidden="true">
      {children}
    </motion.div>
  )
}

/**
 * 01 — AIDEN, the flagship. A two-column introduction that fits about one desktop viewport: the product story and its
 * links on the left; on the right the product film in a device frame (it plays itself, muted, when scrolled into view),
 * with two real app screens set back behind it. Then the six modules, and a compact brief.
 *
 * AIDEN's lavender / plum palette is scoped to this section's product visuals; the page around it stays black and lime.
 */
export function AidenShowcase({ project }: { project: Project }) {
  const media = useRef<HTMLDivElement>(null)
  const titleId = `${project.slug}-title`
  const host = project.live ? new URL(project.live.href).host : null

  return (
    <section id={project.slug} className={styles.section} aria-labelledby={titleId}>
      <span className={styles.numeral} aria-hidden="true">
        {project.index}
      </span>

      <div className={styles.inner}>
        <div className={styles.intro}>
          {/* ---- left: the story ------------------------------------------------------------------------------ */}
          <Reveal className={styles.copy}>
            <p className={styles.kicker}>
              <span>{project.index}</span> — {project.shortTitle}
            </p>
            <p className={styles.eyebrow}>{project.kicker}</p>
            <h3 id={titleId} className={styles.title}>
              {project.title}
            </h3>
            <p className={styles.summary}>{project.summary}</p>

            <ul className={styles.stack} aria-label="Technologies">
              {project.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>

            <div className={styles.actions}>
              {project.live && (
                <div className={styles.liveGroup}>
                  <Button href={project.live.href} size="lg">
                    {project.live.label}
                  </Button>
                  <span className={styles.host}>{host}</span>
                </div>
              )}
              <VideoDialog
                src="/work/aiden/demo-720.mp4"
                poster="/work/aiden/demo-poster.webp"
                buttonLabel="Demo video"
                title="AIDEN product demo video"
              />
              {project.caseStudy && (
                <Button href={project.caseStudy.href} variant="ghost" size="lg" arrow>
                  {project.caseStudy.label}
                </Button>
              )}
            </div>
          </Reveal>

          {/* ---- right: the film --------------------------------------------------------------------------------- */}
          <div ref={media} className={styles.media}>
            <div className={styles.glow} aria-hidden="true" />

            <Drift target={media} distance={26} className={`${styles.behind} ${styles.behindLeft}`}>
              <PhoneDevice style={{ '--w': 'clamp(8rem, 12vw, 11.5rem)' } as CSSProperties} image={img('aiden', 'checkin')} alt="" island={false} decorative sizes="12vw" />
            </Drift>
            <Drift target={media} distance={-26} className={`${styles.behind} ${styles.behindRight}`}>
              <PhoneDevice style={{ '--w': 'clamp(8rem, 12vw, 11.5rem)' } as CSSProperties} image={img('aiden', 'tac')} alt="" island={false} decorative sizes="12vw" />
            </Drift>

            <Reveal y={36} className={styles.deviceWrap}>
              {/* A real smartphone (≈ 9 : 19.5). The 3:4 film plays inside an app screen — full width, never cropped or
                  stretched — with the phone's status bar and island above it and a small "now playing" panel below. */}
              <div id="aiden-demo" className={styles.device}>
                <i className={`${styles.key} ${styles.keyPower}`} aria-hidden="true" />
                <i className={`${styles.key} ${styles.keyUp}`} aria-hidden="true" />
                <i className={`${styles.key} ${styles.keyDown}`} aria-hidden="true" />
                <div className={styles.screen}>
                  <div className={styles.statusBar} aria-hidden="true">
                    <span>9:41</span>
                    <span className={styles.island} />
                    <span className={styles.statusIcons}>
                      <svg viewBox="0 0 18 12" width="16" height="11">
                        <path d="M1 9h2v2H1zM5 7h2v4H5zM9 5h2v6H9zM13 2h2v9h-2z" fill="currentColor" />
                      </svg>
                      <svg viewBox="0 0 26 12" width="22" height="11" fill="none">
                        <rect x=".5" y=".5" width="22" height="11" rx="3" stroke="currentColor" opacity=".5" />
                        <rect x="2.5" y="2.5" width="16" height="7" rx="1.5" fill="currentColor" />
                        <path d="M24 4v4" stroke="currentColor" opacity=".5" />
                      </svg>
                    </span>
                  </div>

                  <div className={styles.appBar} aria-hidden="true">
                    <span className={styles.appLogo}>
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                        <path d="M4 20 12 4l8 16" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9 15.5c1.8 1.6 4.2 1.6 6 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                      AIDEN
                    </span>
                    <span className={styles.appTag}>Product film</span>
                  </div>

                  <AutoplayVideo
                    className={styles.video}
                    src="/work/aiden/demo-720.mp4"
                    poster="/work/aiden/demo-poster.webp"
                    label="AIDEN product demo: an emotional check-in with a guided breath, the AI companion, Connect, Rhythm, Sleep, Pause and Clarity, recorded in the real app."
                  />

                  <div className={styles.nowPlaying} aria-hidden="true">
                    <p className={styles.npTitle}>A better connection with yourself.</p>
                    <p className={styles.npMeta}>Check-in · AI companion · Sleep · Pause · Clarity</p>
                  </div>

                  <span className={styles.homeBar} aria-hidden="true" />
                </div>
              </div>
              <p className={styles.filmNote}>
                <span className={styles.dot} aria-hidden="true" /> Product film · 1:44 · plays muted as you scroll
              </p>
            </Reveal>
          </div>
        </div>

        {/* ---- six modules ----------------------------------------------------------------------------------- */}
        <ul className={styles.features} aria-label="What AIDEN does">
          {FEATURES.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 0.06} y={20} className={styles.feature}>
              <span className={styles.icon}>{f.icon}</span>
              <h4>{f.title}</h4>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </ul>

        {/* ---- the brief (kept from the existing section) ---------------------------------------------------------- */}
        <Reveal>
          <dl className={styles.brief}>
            <div>
              <dt>The problem</dt>
              <dd>{project.problem}</dd>
            </div>
            <div>
              <dt>My contribution</dt>
              <dd>{project.role}</dd>
            </div>
            {project.note && (
              <div>
                <dt>Good to know</dt>
                <dd>{project.note}</dd>
              </div>
            )}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
