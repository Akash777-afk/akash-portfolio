import { img } from '../../content/projects'
import { PhoneDevice } from '../devices/PhoneDevice'
import { Scene, Slot } from '../work/Scene'
import styles from './HeroShowcase.module.css'

/**
 * The hero's right column: BreakFit's three angled phones — the same 3D composition and device style as the BreakFit
 * project section (Scene / Slot / PhoneDevice), with real screens from the live app: customise, home, dietician insight.
 *
 * Layers: .showcase (lime halo + label) → .enter (one-off entrance) → Scene (its own mouse tilt). Nothing moves with
 * reduced motion. The images load eagerly — they are the first thing on the page.
 */
export function HeroShowcase() {
  return (
    <div className={styles.showcase}>
      <div className={styles.halo} aria-hidden="true" />

      <div className={styles.enter}>
        <Scene aspect={1.18} label="BreakFit app screens on three angled smartphones: customise your order, the home screen and the dietician’s insight">
          <Slot x={4} y={13} w={27} pose="translateZ(-110px) rotateY(32deg) rotateZ(-4deg)" z={1}>
            {(v) => <PhoneDevice style={v} image={img('breakfit', 'dish')} alt="" decorative priority sizes="(min-width: 1024px) 14vw, 30vw" />}
          </Slot>
          <Slot x={69} y={9} w={27} pose="translateZ(-90px) rotateY(-24deg) rotateZ(5deg)" z={1}>
            {(v) => <PhoneDevice style={v} image={img('breakfit', 'insights')} alt="" decorative priority sizes="(min-width: 1024px) 14vw, 30vw" />}
          </Slot>
          <Slot x={33} y={2} w={35} pose="translateZ(60px) rotateY(-18deg) rotateX(6deg) rotateZ(3deg)" z={2}>
            {(v) => <PhoneDevice style={v} image={img('breakfit', 'home')} alt="" decorative priority sizes="(min-width: 1024px) 18vw, 40vw" />}
          </Slot>
        </Scene>
      </div>

      <p className={styles.caption} aria-hidden="true">
        <b>BreakFit</b>
        <span>Designed &amp; built</span>
        <span className={styles.join}>·</span>
        <span>
          <i /> Design × Frontend
        </span>
      </p>
    </div>
  )
}
