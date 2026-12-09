import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { BRAND, HOURS } from '../data/site'
import {
  IconArrow,
  IconClock,
  IconInstagram,
  IconLock,
  IconPin,
  IconSparkle,
} from '../components/Icons'

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__inner">
          <Reveal>
            <span className="pill">
              <i className="pill__dot" />
              Meet Your Nail Tech
            </span>
          </Reveal>
          <Reveal delay={70}>
            <h1 className="display">
              About <em className="em-grad">Amil</em>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="card about-hero">
            <div className="portrait-wrap">
              <div className="portrait">
                <img src="/media/portrait.jpg" alt="Amil, nail technician in Jersey City" />
              </div>
              <div className="portrait__ring" aria-hidden="true" />
            </div>

            <div className="about-bio">
              <span className="eyebrow">Self-taught · Detail-driven</span>
              <h2 className="display">
                Hey y&apos;all, I&apos;m <em className="em-grad">Amil</em>
              </h2>
              <p className="about-bio__quote">
                I started my nail journey in <em>2020 in NYC</em> and I am now a Jersey City nail tech,
                self-taught and detail-driven. I provide luxury at-home appointments with clean prep,
                long-lasting acrylics, and custom art that matches your look. Come for a comfortable
                experience and flawless results — <em>we are 420 friendly!</em>
              </p>
              <div className="about-bio__tags">
                <span className="chip chip--accent">Clean cuticle prep</span>
                <span className="chip">Custom 3D art</span>
                <span className="chip">Luxury at-home studio</span>
                <span className="chip">420 friendly</span>
              </div>
              <div className="hero__actions" style={{ marginTop: 4 }}>
                <Link to="/book" className="btn btn--primary">
                  Book With Amil
                  <IconArrow />
                </Link>
                <a
                  className="btn btn--glass"
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  <IconInstagram />
                  DM on Instagram
                </a>
              </div>
            </div>
          </Reveal>

          <div className="info-grid">
            <Reveal className="card card--hover info-card">
              <div className="info-card__head">
                <IconClock />
                <h3>Studio Hours</h3>
              </div>
              {HOURS.map((h) => (
                <div key={h.days} className={`hours-row${h.closed ? ' is-closed' : ''}`}>
                  <span>{h.days}</span>
                  <span>{h.time}</span>
                </div>
              ))}
              <p className="info-note">+$10 extra for early, late and Sunday squeeze-ins.</p>
            </Reveal>

            <Reveal delay={70} className="card card--hover info-card">
              <div className="info-card__head">
                <IconPin />
                <h3>Location</h3>
              </div>
              <p className="info-address">Jersey City, NJ 07305</p>
              <p className="muted">
                Exact address is automatically sent once your $20 deposit is received.
              </p>
              <div className="info-note" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <IconLock style={{ width: 14, height: 14, flex: 'none' }} />
                Address stays private until your deposit clears.
              </div>
            </Reveal>

            <Reveal delay={140} className="card card--hover info-card">
              <div className="info-card__head">
                <IconSparkle />
                <h3>Custom Design Questions</h3>
              </div>
              <p>
                Unsure about a style, charm set or length? Send your inspiration photo straight to the
                studio before you book.
              </p>
              <a
                className="btn btn--glass btn--full"
                href={BRAND.instagram}
                target="_blank"
                rel="noreferrer"
              >
                <IconInstagram />
                DM {BRAND.handle}
              </a>
              <p className="small muted">Replies between 10:00 AM – 9:00 PM.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal className="cta-band">
            <div className="cta-band__inner">
              <h2 className="h2">
                Let&apos;s build your <em>next set</em>
              </h2>
              <p>Pick your length, add your charms, and lock in a time that works for you.</p>
              <Link to="/book" className="btn btn--primary">
                Book Appointment
                <IconArrow />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
