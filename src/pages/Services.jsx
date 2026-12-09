import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { LENGTHS, SERVICES, SERVICE_TABS } from '../data/site'
import { IconArrow, IconClock } from '../components/Icons'

function priceLabel(s) {
  if (s.priceStyle === 'plus') return { main: `+$${s.price}`, suffix: 'add-on' }
  return { main: `$${s.price}`, suffix: 'starting' }
}

export default function Services() {
  const [tab, setTab] = useState('all')

  const list = useMemo(
    () => (tab === 'all' ? SERVICES : SERVICES.filter((s) => s.category === tab)),
    [tab]
  )

  return (
    <>
      <section className="page-head">
        <div className="container page-head__inner">
          <Reveal>
            <span className="pill">
              <i className="pill__dot" />
              Service Menu
            </span>
          </Reveal>
          <Reveal delay={70}>
            <h1 className="display">
              Services &amp; <em className="em-grad">Pricing</em>
            </h1>
          </Reveal>
          <Reveal delay={130}>
            <p className="lede">
              Every set starts with clean cuticle prep and ends with a glass-gloss finish. Prices are
              starting points — final cost depends on length, design and charms.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="tabs-row">
            <div className="tabs" role="tablist" aria-label="Service categories">
              {SERVICE_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  className={`tab${tab === t.id ? ' is-active' : ''}`}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="services-grid">
            {list.map((s, i) => {
              const price = priceLabel(s)
              return (
                <Reveal key={s.slug} delay={i * 55} className="card card--hover service-card">
                  <div className="service-card__top">
                    <span className="chip chip--accent">{s.tag}</span>
                    <span className="service-card__dur">
                      <IconClock />
                      {s.duration}
                    </span>
                  </div>
                  <h3 className="service-card__title">{s.name}</h3>
                  <div className="service-card__price">
                    <strong>{price.main}</strong>
                    <span>{price.suffix}</span>
                  </div>
                  <p className="service-card__desc">{s.desc}</p>
                  <div className="service-card__foot">
                    <span className="small muted">{s.length}</span>
                    {s.bookable === false ? (
                      <Link to="/book" className="btn btn--glass btn--sm">
                        Add at Booking
                      </Link>
                    ) : (
                      <Link to={`/book?service=${s.slug}`} className="btn btn--glass btn--sm">
                        Book This Set
                        <IconArrow />
                      </Link>
                    )}
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal className="notice">
            <p>
              Add-ons sit on top of your set price: <b>+$20</b> for foreign or acrylic soak-off removal
              and <b>+$10</b> for early, late or Sunday squeeze-ins. A <b>$20 deposit</b> is required
              to secure every appointment.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="card length-card">
            <div className="length-card__head">
              <span className="eyebrow">Know Your Size</span>
              <h2 className="h2">
                Nail length <em>guide</em>
              </h2>
              <p className="lede">
                Length is measured in numbers, not words. Match your inspiration photo to a tier below
                so your set is priced and timed correctly.
              </p>
            </div>

            <div className="tier-grid">
              {LENGTHS.map((l, i) => (
                <div key={l.id} className="tier">
                  <div className="tier__top">
                    <span className="tier__range">{l.range}</span>
                    <span className="tier__label">{l.label}</span>
                  </div>
                  <span className="tier__bar" style={{ width: `${46 + i * 18}%` }} aria-hidden="true" />
                  <p className="tier__note">{l.note}</p>
                </div>
              ))}
            </div>

            <p className="length-card__foot">
              Prices start at <b>$65</b> for Short and go up to <b>$105</b> for X-Long. Longer sets take
              more time, so add extra room to your appointment.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal className="cta-band">
            <div className="cta-band__inner">
              <h2 className="h2">
                Found your <em>set?</em>
              </h2>
              <p>Pick a service, choose a time, and lock it in with a $20 deposit.</p>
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
