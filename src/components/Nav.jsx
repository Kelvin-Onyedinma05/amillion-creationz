import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BRAND } from '../data/site'
import { IconInstagram } from './Icons'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/lookbook', label: 'Lookbook' },
  { to: '/policies', label: 'Policies' },
  { to: '/about', label: 'About' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container nav__inner">
          <Link to="/" className="logo" aria-label="Amillion Creationz — home">
            <span className="logo__mark">AC</span>
            <span className="logo__text">
              <span className="logo__name">Amillion</span>
              <span className="logo__sub">Creationz</span>
            </span>
          </Link>

          <nav className="nav__links" aria-label="Main">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav__actions">
            <a
              className="nav__ig"
              href={BRAND.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <IconInstagram />
            </a>
            <Link to="/book" className="btn btn--primary btn--sm nav__cta">
              Book
            </Link>
            <button
              type="button"
              className={`burger${open ? ' is-open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <div className="menu__inner">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => `menu__link${isActive ? ' is-active' : ''}`}
            >
              <span>{l.label}</span>
            </NavLink>
          ))}
          <div className="menu__foot">
            <Link to="/book" className="btn btn--primary btn--full">
              Book Appointment
            </Link>
            <a className="menu__ig" href={BRAND.instagram} target="_blank" rel="noreferrer">
              <IconInstagram />
              {BRAND.handle}
            </a>
            <p className="menu__note">Jersey City, NJ 07305 · $20 deposit required</p>
          </div>
        </div>
      </div>
    </>
  )
}
