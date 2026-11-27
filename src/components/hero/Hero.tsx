import { profile } from '../../content/profile'
import { Button } from '../ui/Button'
import { KineticHeading } from '../ui/KineticHeading'
import { HeroBackdrop } from './HeroBackdrop'
import { HeroShowcase } from './HeroShowcase'
import styles from './Hero.module.css'

/**
 * Opening scene — two columns. Left: who and what (name, role, pitch, CTAs); the name is large but fitted to its column,
 * so it no longer fills the viewport. Right: the work itself — the AIDEN app and the IoT dashboard as real devices
 * (HeroShowcase). On narrow screens the showcase stacks under the copy. Quiet graphics sit behind both (HeroBackdrop).
 */
export function Hero() {
  return (
    <section id="hero" className={styles.hero} aria-label="Introduction">
      <HeroBackdrop />

      <div className={styles.layout}>
        <div className={styles.content} data-hero-content>
          <p className={styles.eyebrow}>
            <span className={styles.pulse} aria-hidden="true" />
            Portfolio — 2026
          </p>

          <KineticHeading className={styles.name} lines={[profile.firstName.toUpperCase(), profile.lastName.toUpperCase()]} lineStyles={['solid', 'lime']} label={profile.name} />

          <p className={styles.role}>
            <span className={styles.roleLine}>
              UI/UX Designer <span className={styles.times} aria-hidden="true">×</span>
            </span>
            <span className="sr-only"> and </span>{' '}
            <span className={styles.roleLine}>Frontend Developer</span>
          </p>

          <p className={styles.intro}>{profile.heroIntro}</p>

          <div className={styles.cta}>
            <Button className={styles.ctaButton} href="/#work" size="lg" arrow>
              Explore the work
            </Button>
            <Button className={styles.ctaButton} href="/#contact" variant="ghost" size="lg">
              Get in touch
            </Button>
          </div>
        </div>

        <div className={styles.visual} data-hero-devices>
          <HeroShowcase />
        </div>
      </div>
    </section>
  )
}
