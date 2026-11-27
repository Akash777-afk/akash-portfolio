import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './AutoplayVideo.module.css'

interface Props {
  src: string
  poster: string
  /** Accessible description of what the video shows. */
  label: string
  /** width / height — the frame reserves this box before anything loads, so nothing shifts. */
  aspect?: number
  className?: string
}

type Status = 'idle' | 'loading' | 'playing' | 'paused' | 'blocked'

/** Visibility at which playback starts, and below which it pauses. The gap is the hysteresis that keeps a small
 *  scroll from toggling playback on and off. */
const PLAY_AT = 0.5
const PAUSE_BELOW = 0.2

/**
 * A demo video that plays itself when it is scrolled into view, and pauses when it leaves.
 *
 * - Starts muted with playsInline (the only combination browsers allow to start without a gesture); a button unmutes.
 * - Loads nothing heavy until the frame is near the viewport (the poster holds the space until then).
 * - Never rewinds: scrolling away pauses, scrolling back resumes where it was.
 * - If the visitor pauses it themselves, scrolling never restarts it — only the play button does.
 * - If autoplay is refused (power saving, browser policy) or the visitor prefers reduced motion, a play button is shown.
 * - Pauses when the tab is hidden; detaches everything on unmount.
 */
export function AutoplayVideo({ src, poster, label, aspect = 3 / 4, className }: Props) {
  const frame = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const userPaused = useRef(false)
  const visible = useRef(false)
  const [near, setNear] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [muted, setMuted] = useState(true)
  const [progress, setProgress] = useState(0)

  const attemptPlay = useCallback(() => {
    const v = video.current
    if (!v) return
    // React does not reflect `muted` as an attribute; iOS needs the property set before play() for silent autoplay.
    if (!v.dataset.unmuted) {
      v.muted = true
      v.defaultMuted = true
    }
    if (v.readyState < 3) setStatus('loading')
    const p = v.play()
    if (p && typeof p.catch === 'function') p.catch(() => setStatus('blocked'))
  }, [])

  // 1. lazy-load: attach the source once the frame is within ~one screen of the viewport
  useEffect(() => {
    const el = frame.current
    if (!el || near) return
    if (!('IntersectionObserver' in window)) {
      setNear(true)
      return
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '100% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [near])

  // 2. play / pause by visibility (only once the source is attached)
  useEffect(() => {
    const el = frame.current
    const v = video.current
    if (!near || !el || !v) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setStatus((s) => (s === 'idle' ? 'blocked' : s)) // offer the play button instead of moving on its own
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        const r = e.intersectionRatio
        if (r >= PLAY_AT && !visible.current) {
          visible.current = true
          if (!userPaused.current && v.paused) attemptPlay()
        } else if (r < PAUSE_BELOW && visible.current) {
          visible.current = false
          if (!v.paused) v.pause()
        }
      },
      { threshold: [0, PAUSE_BELOW, PLAY_AT, 0.75, 1] },
    )
    io.observe(el)
    const onVisibility = () => {
      if (document.hidden) v.pause()
      else if (visible.current && !userPaused.current) attemptPlay()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      v.pause()
    }
  }, [near, attemptPlay])

  // 3. media events → UI state
  useEffect(() => {
    const v = video.current
    if (!v) return
    const on: Record<string, () => void> = {
      playing: () => setStatus('playing'),
      waiting: () => setStatus('loading'),
      pause: () => setStatus((s) => (s === 'blocked' ? s : 'paused')),
      timeupdate: () => setProgress(v.duration ? v.currentTime / v.duration : 0),
      volumechange: () => setMuted(v.muted),
    }
    Object.entries(on).forEach(([k, fn]) => v.addEventListener(k, fn))
    return () => Object.entries(on).forEach(([k, fn]) => v.removeEventListener(k, fn))
  }, [])

  const togglePlay = () => {
    const v = video.current
    if (!v) return
    if (!near) setNear(true)
    if (v.paused) {
      userPaused.current = false
      attemptPlay()
    } else {
      userPaused.current = true
      v.pause()
    }
  }

  const toggleMute = () => {
    const v = video.current
    if (!v) return
    v.muted = !v.muted
    if (v.muted) delete v.dataset.unmuted
    else v.dataset.unmuted = '1'
    // unmuting is a user gesture, so it may also start a video whose autoplay was refused
    if (v.paused && !userPaused.current) attemptPlay()
  }

  const playing = status === 'playing'
  const showBigPlay = status === 'blocked' || (status === 'paused' && userPaused.current)

  return (
    <div ref={frame} className={[styles.frame, className].filter(Boolean).join(' ')} style={{ aspectRatio: String(aspect) }} data-status={status}>
      <video
        ref={video}
        className={styles.video}
        poster={poster}
        muted
        playsInline
        loop
        preload={near ? 'metadata' : 'none'}
        aria-label={label}
        disablePictureInPicture
        onClick={togglePlay}
      >
        {near && <source src={src} type="video/mp4" />}
      </video>

      <span className={styles.spinner} aria-hidden="true" />

      {showBigPlay && (
        <button type="button" className={styles.bigPlay} onClick={togglePlay} aria-label="Play the AIDEN demo video">
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
          </svg>
        </button>
      )}

      <div className={styles.controls}>
        <button type="button" className={styles.control} onClick={togglePlay} aria-label={playing ? 'Pause video' : 'Play video'}>
          {playing ? (
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          )}
        </button>
        <button type="button" className={styles.control} onClick={toggleMute} aria-pressed={!muted} aria-label={muted ? 'Unmute video' : 'Mute video'}>
          {muted ? (
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
              <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
              <path d="m16 9.5 5 5m0-5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
              <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
              <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          )}
          <span className={styles.controlText}>{muted ? 'Sound off' : 'Sound on'}</span>
        </button>
      </div>

      <span className={styles.progress} style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </div>
  )
}
