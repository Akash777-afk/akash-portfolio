import { useEffect, useRef, useState } from 'react'
import { Button } from '../ui/Button'
import styles from './VideoDialog.module.css'

interface Props {
  src: string
  poster: string
  /** Visible button text. */
  buttonLabel: string
  /** Accessible name of the dialog. */
  title: string
  /** width / height of the film. */
  aspect?: number
}

/**
 * A button that opens a video in a modal overlay (native <dialog>: Esc closes it, focus stays inside, the page behind
 * is inert). The film starts from the beginning with sound — the click is the gesture browsers require — and stops when
 * the overlay closes. Other videos on the page are paused while it is open.
 */
export function VideoDialog({ src, poster, buttonLabel, title, aspect = 3 / 4 }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [open, setOpen] = useState(false)

  const show = () => {
    const d = dialog.current
    if (!d) return
    document.querySelectorAll('video').forEach((v) => v !== video.current && v.pause())
    d.showModal()
    setOpen(true)
  }

  const close = () => dialog.current?.close()

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    const onClose = () => {
      setOpen(false)
      video.current?.pause()
    }
    d.addEventListener('close', onClose)
    return () => d.removeEventListener('close', onClose)
  }, [])

  // start playback once the dialog (and its <source>) is on screen
  useEffect(() => {
    const v = video.current
    if (!open || !v) return
    v.currentTime = 0
    v.muted = false
    const p = v.play()
    if (p && typeof p.catch === 'function') p.catch(() => {}) // refused → the native controls offer play
  }, [open])

  return (
    <>
      <Button variant="ghost" size="lg" onClick={show} aria-haspopup="dialog">
        <svg className={styles.playGlyph} viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
        </svg>
        {buttonLabel}
      </Button>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={title}
        // a click on the backdrop (the dialog element itself, outside the panel) closes it
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className={styles.panel} style={{ aspectRatio: String(aspect) }}>
          <video ref={video} className={styles.video} poster={poster} controls playsInline preload="none">
            {open && <source src={src} type="video/mp4" />}
          </video>
          <button type="button" className={styles.close} onClick={close} aria-label="Close video">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </dialog>
    </>
  )
}
