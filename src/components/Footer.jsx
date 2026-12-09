import { Link } from 'react-router-dom'
import { BRAND, HOURS } from '../data/site'
import { IconArrow, IconInstagram } from './Icons'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <p className="footer__mark">Amillion Creationz</p>
            <p className="footer__tag">
              Luxury acrylics and custom 3D art, by appointment in Jersey City.
            </p>
            <a className="footer__ig" href={BRAND.instagram} target="_blank" rel="noreferrer">
              <IconInstagram />
              {BRAND.handle}
            </a>
          </div>

          <div className="footer__col">
            <p className="footer__head">Explore</p>
            <Link to="/services">Services &amp; Pricing</Link>
            <Link to="/lookbook">Lookbook</Link>
            <Link to="/policies">Policies &amp; Prep</Link>
            <Link to="/about">About Amil</Link>
            <Link to="/book">Book Appointment</Link>
          </div>

          <div className="footer__col footer__col--hours">
            <p className="footer__head">Studio Hours</p>
            {HOURS.map((h) => (
              <p key={h.days} className={`footer__hours${h.closed ? ' is-closed' : ''}`}>
                <span>{h.days}</span>
                <span>{h.time}</span>
              </p>
            ))}
            <p className="footer__note">+$10 for early, late and Sunday squeeze-ins.</p>
          </div>

          <div className="footer__col footer__col--cta">
            <p className="footer__head">Ready when you are</p>
            <p className="footer__ctaText">$20 deposit locks in your slot and unlocks the address.</p>
            <Link to="/book" className="btn btn--glass btn--full">
              Book Now
              <IconArrow />
            </Link>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Amillion Creationz. Jersey City, NJ 07305.</p>
          <p>
            <Link to="/policies">Deposit &amp; studio policies</Link>
            <span className="footer__dot">·</span>
            No Cash App accepted
          </p>
        </div>
      </div>
    </footer>
  )
}
