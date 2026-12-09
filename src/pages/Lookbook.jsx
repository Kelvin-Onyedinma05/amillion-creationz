import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { Video } from '../components/Media'
import { BRAND, LOOKBOOK, LOOK_TABS } from '../data/site'
import { IconArrow, IconCamera, IconInstagram, IconSparkle } from '../components/Icons'

export default function Lookbook() {
  const [tab, setTab] = useState('all')
  const [active, setActive] = useState(null)

  const items = useMemo(
    () => (tab === 'all' ? LOOKBOOK : LOOKBOOK.filter((i) => i.filters.includes(tab))),
    [tab]
  )

  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  return (
    <>
      <section className="page-head">
        <div className="container page-head__inner">
          <Reveal>
            <span className="pill">
              <i className="pill__dot" />
              The Lookbook
            </span>
          </Reveal>
          <Reveal delay={70}>
            <h1 className="display">
              Every set, <em className="em-grad">one of one</em>
            </h1>
          </Reveal>
          <Reveal delay={130}>
            <p className="lede">
              Real sets from the studio. Tap any card for the full view, then book the style you love
              with it already selected.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="look-filters">
            {LOOK_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`look-pill${tab === t.id ? ' is-active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="look-grid">
            {items.map((item, i) => (
              <Reveal
                key={item.id}
                delay={(i % 3) * 70}
                className="look-item-wrap"
                as="div"
              >
                <button
                  type="button"
                  className={`look-item${item.type === 'video' ? ' is-tall' : ''}`}
                  onClick={() => setActive(item)}
                  aria-label={`Open ${item.title}`}
                >
                  <span className="look-item__media">
                    {item.type === 'video' ? (
                      <Video src={item.src} poster={item.poster} label={item.title} />
                    ) : (
                      <img src={item.poster} alt={item.title} loading="lazy" />
                    )}
                    <span className="look-item__shade" />
                  </span>
                  <span className="look-item__badge">
                    {item.type === 'video' ? <IconSparkle /> : <IconCamera />}
                    {item.type === 'video' ? 'Reel' : 'Photo'}
                  </span>
                  <span className="look-item__info">
                    <span className="look-item__title">{item.title}</span>
                    <span className="look-item__meta">{item.meta}</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal className="tag-banner">
            <div className="tag-banner__text">
              <span className="eyebrow">Client Cam</span>
              <p className="tag-banner__handle">
                Tag <em>{BRAND.handle}</em>
              </p>
              <p className="small muted">
                Post your set and tag the studio. The best client shots get featured right here in the
                lookbook.
              </p>
            </div>
            <a className="btn btn--glass" href={BRAND.instagram} target="_blank" rel="noreferrer">
              <IconInstagram />
              Tag on Instagram
            </a>
          </Reveal>
        </div>
      </section>

      {active &&
        createPortal(
          <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={(e) => e.target === e.currentTarget && setActive(null)}
        >
          <button
            type="button"
            className="lightbox__close"
            onClick={() => setActive(null)}
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <div className="lightbox__panel">
            <div className="lightbox__media">
              {active.type === 'video' ? (
                <video
                  src={active.src}
                  poster={active.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                />
              ) : (
                <img src={active.poster} alt={active.title} />
              )}
            </div>
            <div className="lightbox__bar">
              <div>
                <p className="lightbox__title">{active.title}</p>
                <p className="lightbox__meta">{active.meta}</p>
              </div>
              <Link
                to={`/book?service=${active.service}`}
                className="btn btn--primary btn--full"
                onClick={() => setActive(null)}
              >
                Book a Set Like This
                <IconArrow />
              </Link>
            </div>
          </div>
        </div>,
          document.body
        )}
    </>
  )
}
