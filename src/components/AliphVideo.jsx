// The Aliph app video (square). Plays only while on screen, shown whole inside its box.
import { useEffect, useRef } from 'react'

export const ALIPH_VIDEO = '/videos/aliph-app.mp4'
export const ALIPH_SYSTEM_VIDEO = '/videos/aliph-system.mp4'

export default function AliphVideo({ src = ALIPH_VIDEO, className = '', label = 'Aliph mobile app preview' }) {
  const ref = useRef(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (!('IntersectionObserver' in window)) {
      v.play().catch(() => {})
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.preload = 'auto'
          v.play().catch(() => {})
        } else v.pause()
      },
      { rootMargin: '200px 0px' },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [src])

  return (
    <video
      ref={ref}
      className={`al-video ${className}`}
      src={src}
      aria-label={label}
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
    />
  )
}
