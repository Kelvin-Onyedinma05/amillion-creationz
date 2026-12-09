import { useEffect, useRef, useState } from 'react'

export function Video({
  src,
  poster,
  label,
  className = '',
  loop = true,
  controls = false,
  autoPlay = true,
}) {
  const ref = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !autoPlay) return
    if (typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { threshold: 0.2 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [autoPlay])

  return (
    <video
      ref={ref}
      className={`media-video${ready ? ' is-ready' : ''} ${className}`}
      src={src}
      poster={poster}
      autoPlay={autoPlay}
      muted
      loop={loop}
      playsInline
      controls={controls}
      preload="metadata"
      aria-label={label}
      onLoadedData={() => setReady(true)}
    />
  )
}

export function Frame({ src, alt, className = '', ratio = '9 / 14', children }) {
  return (
    <div className={`frame ${className}`} style={{ aspectRatio: ratio }}>
      <img src={src} alt={alt} loading="lazy" className="frame__img" />
      <div className="frame__sheen" aria-hidden="true" />
      {children}
    </div>
  )
}
