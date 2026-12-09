import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { Video } from '../components/Media'
import { FEATURED_REELS } from '../data/site'
import { IconArrow, IconCard, IconDrop, IconGuest, IconLock, IconSparkle } from '../components/Icons'

const STEPS = [
  {
    num: '01',
    icon: <IconDrop />,
    title: 'Choose Set & Length',
    text: (
      <>
        Pick your length, from <b>0–2 Short</b> all the way up to <b>8–10 X-Long</b>, then choose your
        shape and finish.
      </>
    ),
  },
  {
    num: '02',
    icon: <IconGuest />,
    title: 'Review Studio Rules',
    text: (
      <>
        Arrive with <b>bare nails</b> and come alone. No extra guests or children, so the studio stays
        calm and focused.
      </>
    ),
  },
  {
    num: '03',
    icon: <IconLock />,
    title: 'Lock In With $20 Deposit',
    text: (
      <>
        Your <b>$20 deposit</b> holds the slot and unlocks the exact <b>Jersey City 07305</b> address.
      </>
    ),
  },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__bg">
          <picture>
            <source
              type="image/webp"
              srcSet="/media/hero-800.webp 800w, /media/hero-1400.webp 1400w, /media/hero-2000.webp 2000w"
              sizes="(max-width: 880px) 180vw, 100vw"
            />
            <img
              className="hero__img"
              src="/media/hero-1400.jpg"
              srcSet="/media/hero-800.jpg 800w, /media/hero-1400.jpg 1400w, /media/hero-2000.jpg 2000w"
              sizes="(max-width: 880px) 180vw, 100vw"
              width="2576"
              height="1717"
              alt="A hand with glossy pink glitter-ombré acrylic nails holding a soft pink chrysanthemum against a pale wall"
              fetchpriority="high"
              decoding="async"
            />
          </picture>
        </div>
        <div className="hero__shade" aria-hidden="true" />

        <div className="container hero__inner">
          <div className="hero__copy">
            <Reveal>
              <span className="pill">
                <i className="pill__dot" />
                EST. 2020 NYC → JERSEY CITY, NJ
              </span>
            </Reveal>

            <Reveal delay={70}>
              <h1 className="display hero__title">
                Amillion <em className="em-grad">Creationz</em>
                <span className="hero__line2">Luxury Acrylics &amp; Custom 3D Nail Art</span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="hero__sub">
                At-home appointments in Jersey City with clean cuticle prep, long-lasting acrylics
                and custom art built around your look. Editorial nails, quiet luxury, zero rush.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="hero__actions">
                <Link to="/book" className="btn btn--primary">
                  Book Appointment
                  <IconArrow />
                </Link>
                <Link to="/services" className="btn btn--glass">
                  Explore Services
                </Link>
              </div>
            </Reveal>

            <Reveal delay={260}>
              <div className="hero__meta">
                <span>Private at-home studio</span>
                <span>Detail-driven prep</span>
                <span>$20 deposit to book</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="sec-head">
            <div className="sec-head__text">
              <span className="eyebrow">Featured Reels</span>
              <h2 className="h2">
                Sets in <em>motion</em>
              </h2>
              <p className="lede">
                A closer look at recent work: sculpted length, chrome finishes and hand-set charms.
              </p>
            </div>
            <Link to="/lookbook" className="sec-head__link">
              View Full Lookbook
              <IconArrow />
            </Link>
          </Reveal>

          <div className="reels">
            {FEATURED_REELS.map((r, i) => (
              <Reveal key={r.src} delay={i * 80} className="reel">
                <Video src={r.src} poster={r.poster} label={r.tag} />
                <span className="reel__num">0{i + 1}</span>
                <span className="reel__play" aria-hidden="true">
                  <IconSparkle />
                </span>
                <span className="reel__tag">
                  {r.tag}
                  <IconArrow />
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="sec-head">
            <div className="sec-head__text">
              <span className="eyebrow">How It Works</span>
              <h2 className="h2">
                Three steps to <em>your set</em>
              </h2>
            </div>
          </Reveal>

          <div className="steps">
            {STEPS.map((s, i) => (
              <Reveal key={s.num} delay={i * 90} className="card card--hover step">
                <div className="step__top">
                  <span className="step__num">{s.num}</span>
                  <span className="step__icon">{s.icon}</span>
                </div>
                <h3 className="step__title">{s.title}</h3>
                <p className="step__text">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal className="cta-band">
            <div className="cta-band__inner">
              <span className="pill">
                <i className="pill__dot" />
                Now booking Jersey City
              </span>
              <h2 className="h2">
                Your slot is <em>waiting</em>
              </h2>
              <p>
                Weekday and weekend openings go fast. Lock in your set with a $20 deposit and get the
                studio address straight away.
              </p>
              <Link to="/book" className="btn btn--primary">
                Claim Your Appointment
                <IconArrow />
              </Link>
              <p className="cta-band__note">
                <IconCard
                  style={{ width: 13, height: 13, verticalAlign: '-2px', marginRight: 6 }}
                />
                Apple Pay · Zelle · Cash at appointment
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
