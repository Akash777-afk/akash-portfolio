import { img } from '../../content/projects'
import { PhoneDevice } from '../devices/PhoneDevice'
import { Scene, Slot } from '../work/Scene'
import styles from './HeroShowcase.module.css'

/**
 * The hero's right column: three angled phones, one per product — AIDEN's home screen on the left, BreakFit's home in
 * the centre and Validate on the right. Same 3D composition and device style as the project sections (Scene / Slot /
 * PhoneDevice).
 *
 * Layers: .showcase (lime halo + label) → .enter (one-off entrance) → Scene (its own mouse tilt). Nothing moves with
 * reduced motion. The images load eagerly — they are the first thing on the page.
 */
export function HeroShowcase() {
  return (
    <div className={styles.showcase}>
      <div className={styles.halo} aria-hidden="true" />

      <div className={styles.enter}>
        <Scene aspect={1.18} label="Three angled smartphones: the AIDEN home screen, the BreakFit home screen and the Validate app">
          <Slot x={4} y={13} w={27} pose="translateZ(-110px) rotateY(32deg) rotateZ(-4deg)" z={1}>
            {(v) => <PhoneDevice style={v} image={img('aiden', 'home')} alt="" decorative priority sizes="(min-width: 1024px) 14vw, 30vw" />}
          </Slot>
          <Slot x={69} y={9} w={27} pose="translateZ(-90px) rotateY(-24deg) rotateZ(5deg)" z={1}>
            {(v) => <PhoneDevice style={v} image={img('validate', 'phone')} alt="" island={false} zoom={1.035} decorative priority sizes="(min-width: 1024px) 14vw, 30vw" />}
          </Slot>
          <Slot x={33} y={2} w={35} pose="translateZ(60px) rotateY(-18deg) rotateX(6deg) rotateZ(3deg)" z={2}>
            {(v) => <PhoneDevice style={v} image={img('breakfit', 'home')} alt="" decorative priority sizes="(min-width: 1024px) 18vw, 40vw" />}
          </Slot>
        </Scene>
      </div>

      <p className={styles.caption} aria-hidden="true">
        <b>AIDEN · BreakFit · Validate</b>
        <span>Designed &amp; built</span>
        <span className={styles.join}>·</span>
        <span>
          <i /> Design × Frontend
        </span>
      </p>
    </div>
  )
}
