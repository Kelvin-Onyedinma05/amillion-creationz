import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ADDONS, BOOKABLE, BRAND, CLOSE_TIMES } from '../data/site'
import {
  IconAlert,
  IconArrow,
  IconCalendar,
  IconCard,
  IconCheck,
  IconClock,
  IconDrop,
  IconGuest,
  IconLock,
  IconPin,
  IconSparkle,
} from '../components/Icons'

const STEP_LABELS = ['Service', 'Add-Ons', 'Schedule', 'Policy', 'Checkout']

const toISO = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const fmtHour = (h) => `${h % 12 === 0 ? 12 : h % 12}:00 ${h < 12 ? 'AM' : 'PM'}`

const prettyDate = (iso) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })

export default function Book() {
  const [params] = useSearchParams()
  const preset = BOOKABLE.find((s) => s.slug === params.get('service'))

  const [step, setStep] = useState(1)
  const [maxStep, setMaxStep] = useState(1)
  const [serviceSlug, setServiceSlug] = useState(preset ? preset.slug : '')
  const [addons, setAddons] = useState({ removal: false, squeeze: false })
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [handle, setHandle] = useState('')
  const [notes, setNotes] = useState('')
  const [agreed, setAgreed] = useState({ deposit: false, prep: false, late: false })
  const [pay, setPay] = useState('applepay')
  const [submitting, setSubmitting] = useState(false)
  const [confirmed, setConfirmed] = useState(false)

  const service = BOOKABLE.find((s) => s.slug === serviceSlug)
  const chosenAddons = ADDONS.filter((a) => addons[a.id])
  const total = (service?.price || 0) + chosenAddons.reduce((n, a) => n + a.price, 0)
  const remaining = Math.max(total - BRAND.deposit, 0)

  const today = toISO(new Date())

  const picked = date ? new Date(`${date}T12:00:00`) : null
  const isSunday = picked ? picked.getDay() === 0 : false

  const slots = useMemo(() => {
    if (!picked) return []
    if (picked.getDay() === 0) return ['Squeeze-In']
    const hours = CLOSE_TIMES[picked.getDay()]
    const out = []
    for (let h = hours.open; h < hours.close; h++) out.push(fmtHour(h))
    return out
  }, [date])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [step, confirmed])

  useEffect(() => {
    if (isSunday) setAddons((a) => ({ ...a, squeeze: true }))
  }, [isSunday])

  const canNext = {
    1: Boolean(service),
    2: true,
    3:
      Boolean(date) &&
      Boolean(time) &&
      name.trim().length > 1 &&
      phone.replace(/\D/g, '').length >= 10,
    4: agreed.deposit && agreed.prep && agreed.late,
    5: true,
  }[step]

  const go = (n) => {
    const next = Math.min(5, Math.max(1, n))
    setStep(next)
    setMaxStep((m) => Math.max(m, next))
  }

  const onDate = (value) => {
    setDate(value)
    setTime('')
  }

  const submit = () => {
    if (submitting) return
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setConfirmed(true)
    }, 950)
  }

  const ref = useMemo(
    () => `AC-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    [confirmed]
  )

  if (confirmed) {
    const firstName = name.trim().split(' ')[0] || 'you'
    return (
      <section className="section" style={{ paddingTop: 'clamp(40px, 6vw, 80px)' }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="card confirm">
            <div className="confirm__badge">
              <IconCheck />
            </div>
            <h2 className="display">
              You&apos;re booked, <em className="em-grad">{firstName}</em>
            </h2>
            <p className="confirm__sub">
              Your slot is held with a $20 deposit. Amil sends the {pay === 'zelle' ? 'Zelle' : 'Apple Pay'}{' '}
              request to your phone within a few minutes — the deposit is non-refundable and comes off
              your total.
            </p>

            <div className="card confirm__card">
              <span className="confirm__ref">
                Booking reference <b>{ref}</b>
              </span>
              <div className="summary__rows">
                <div className="summary__row">
                  <span>Service</span>
                  <span>{service?.name}</span>
                </div>
                <div className="summary__row">
                  <span>Length</span>
                  <span>{service?.length}</span>
                </div>
                {chosenAddons.length > 0 && (
                  <div className="summary__row">
                    <span>Add-ons</span>
                    <span>{chosenAddons.map((a) => a.name).join(', ')}</span>
                  </div>
                )}
                <div className="summary__row">
                  <span>Date &amp; time</span>
                  <span>
                    {date ? prettyDate(date) : '—'} · {time}
                  </span>
                </div>
                <div className="summary__row">
                  <span>Deposit paid today</span>
                  <span>$20.00 · {pay === 'zelle' ? 'Zelle' : 'Apple Pay'}</span>
                </div>
                <div className="summary__row">
                  <span>Remaining balance</span>
                  <span>${remaining.toFixed(2)} · cash, Apple Pay or Zelle</span>
                </div>
                <div className="summary__row">
                  <span>Contact</span>
                  <span>
                    {phone}
                    {handle ? ` · ${handle}` : ''}
                  </span>
                </div>
                {notes && (
                  <div className="summary__row">
                    <span>Inspo notes</span>
                    <span>{notes}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="unlock">
              <span className="unlock__label">
                <IconLock /> Studio unlocked
              </span>
              <span className="unlock__value">{BRAND.city}</span>
              <span className="unlock__note">
                The exact address and arrival notes are sent to {phone} and your Instagram DM once the
                deposit clears. Arrive with bare nails, come alone, and allow a 15-minute arrival
                window.
              </span>
            </div>

            <div className="confirm__actions">
              <Link to="/lookbook" className="btn btn--glass">
                Browse the Lookbook
              </Link>
              <Link to="/" className="btn btn--primary">
                Back Home
                <IconArrow />
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="page-head">
        <div className="page-head__glow" aria-hidden="true" />
        <div className="container page-head__inner">
          <span className="pill">
            <i className="pill__dot" />
            Booking Studio
          </span>
          <h1 className="display">
            Book Your <em className="em-grad">Appointment</em>
          </h1>
          <p className="lede">
            Five short steps. Your $20 deposit is the last one, and it unlocks the studio address.
          </p>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="book-shell">
            <div className="book-main">
              <div className="card stepper">
                {STEP_LABELS.map((label, i) => {
                  const n = i + 1
                  const done = n < step
                  const active = n === step
                  return (
                    <div key={label} className="stepper__node" style={{ display: 'contents' }}>
                      <button
                        type="button"
                        className={`stepper__node${active ? ' is-active' : ''}${done ? ' is-done' : ''}`}
                        onClick={() => n <= maxStep && go(n)}
                        disabled={n > maxStep}
                        style={{ background: 'none', border: 0, padding: 0, cursor: n <= maxStep ? 'pointer' : 'default' }}
                        aria-label={`Step ${n}: ${label}`}
                      >
                        <span className="stepper__dot">{done ? <IconCheck style={{ width: 12, height: 12 }} /> : n}</span>
                        <span className="stepper__label">{label}</span>
                      </button>
                      {n < STEP_LABELS.length && (
                        <span className={`stepper__line${done ? ' is-done' : ''}`} />
                      )}
                    </div>
                  )
                })}
              </div>

              {step === 1 && (
                <div className="card step-panel">
                  <div className="step-panel__head">
                    <h2 className="step-panel__title">Choose service &amp; length</h2>
                    <p className="step-panel__sub">
                      Length runs from 0–2 Short to 8–10 X-Long. Not sure? Check the length guide on the
                      services page.
                    </p>
                  </div>
                  <div className="opt-grid">
                    {BOOKABLE.map((s) => (
                      <button
                        key={s.slug}
                        type="button"
                        className={`opt${serviceSlug === s.slug ? ' is-selected' : ''}`}
                        onClick={() => setServiceSlug(s.slug)}
                      >
                        <span className="opt__mark">
                          <IconCheck />
                        </span>
                        <span className="opt__body">
                          <span className="opt__name">{s.name}</span>
                          <span className="opt__meta">
                            {s.length} · {s.duration}
                          </span>
                        </span>
                        <span className="opt__price">${s.price}+</span>
                      </button>
                    ))}
                  </div>
                  <div className="nav-buttons">
                    <span />
                    <button
                      type="button"
                      className="btn btn--primary"
                      disabled={!canNext}
                      onClick={() => go(2)}
                    >
                      Continue
                      <IconArrow />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="card step-panel">
                  <div className="step-panel__head">
                    <h2 className="step-panel__title">Add-ons &amp; squeeze-ins</h2>
                    <p className="step-panel__sub">
                      Optional. Skip it if you are arriving with bare nails, inside standard hours.
                    </p>
                  </div>
                  <div style={{ display: 'grid', gap: 10 }}>
                    {ADDONS.map((a) => (
                      <button
                        key={a.id}
                        type="button"
                        className={`check${addons[a.id] ? ' is-on' : ''}`}
                        onClick={() => setAddons((v) => ({ ...v, [a.id]: !v[a.id] }))}
                      >
                        <span className="check__box">
                          <IconCheck />
                        </span>
                        <span className="check__text" style={{ flex: 1 }}>
                          <span className="check__title">
                            {a.name} (+${a.price})
                          </span>
                          {a.desc}
                        </span>
                        <span className="opt__price">+${a.price}</span>
                      </button>
                    ))}
                  </div>
                  <div className="notice" style={{ marginTop: 0 }}>
                    <IconSparkle />
                    <p>
                      Removal is <b>+$20</b> and is added to your remaining balance. Squeeze-ins are{' '}
                      <b>+$10</b> and must be confirmed by Amil for the exact time.
                    </p>
                  </div>
                  <div className="nav-buttons">
                    <button type="button" className="btn btn--quiet" onClick={() => go(1)}>
                      Back
                    </button>
                    <button type="button" className="btn btn--primary" onClick={() => go(3)}>
                      Continue
                      <IconArrow />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="card step-panel">
                  <div className="step-panel__head">
                    <h2 className="step-panel__title">Date, time &amp; your details</h2>
                    <p className="step-panel__sub">
                      Studio hours: Mon–Wed 10 AM–9 PM, Thu–Sat 10 AM–7 PM, Sunday closed.
                    </p>
                  </div>

                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="date">Appointment date</label>
                      <input
                        id="date"
                        type="date"
                        min={today}
                        value={date}
                        onChange={(e) => onDate(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="time">Selected time</label>
                      <input
                        id="time"
                        type="text"
                        value={time || 'Choose a slot below'}
                        readOnly
                        aria-live="polite"
                      />
                    </div>

                    <div className="field field--full">
                      <label>Available times</label>
                      {!date && <p className="small muted">Pick a date to see open slots.</p>}
                      {date && slots.length > 0 && (
                        <div className="slots">
                          {slots.map((s) => (
                            <button
                              key={s}
                              type="button"
                              className={`slot${time === s ? ' is-active' : ''}`}
                              onClick={() => setTime(s)}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      )}
                      {isSunday && (
                        <p className="error" style={{ color: 'var(--cyan)' }}>
                          <IconClock />
                          Sundays are closed. The Sunday squeeze-in (+$10) is added and Amil confirms
                          the exact time with you.
                        </p>
                      )}
                    </div>

                    <div className="field">
                      <label htmlFor="name">Full name</label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Jordan Smith"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="phone">Phone number</label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="(201) 555-0123"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        autoComplete="tel"
                      />
                    </div>
                    <div className="field field--full">
                      <label htmlFor="handle">Instagram handle</label>
                      <input
                        id="handle"
                        type="text"
                        placeholder="@yourhandle"
                        value={handle}
                        onChange={(e) => setHandle(e.target.value)}
                      />
                    </div>
                    <div className="field field--full">
                      <label htmlFor="notes">Inspo notes</label>
                      <textarea
                        id="notes"
                        placeholder="Length, shape, colours, charms, or the inspo photo you plan to send."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      />
                    </div>
                  </div>

                  {!canNext && (date || name || phone) && (
                    <p className="error">
                      <IconAlert />
                      Add a date, a time, your name and a 10-digit phone number to continue.
                    </p>
                  )}

                  <div className="nav-buttons">
                    <button type="button" className="btn btn--quiet" onClick={() => go(2)}>
                      Back
                    </button>
                    <button
                      type="button"
                      className="btn btn--primary"
                      disabled={!canNext}
                      onClick={() => go(4)}
                    >
                      Continue
                      <IconArrow />
                    </button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="card step-panel">
                  <div className="step-panel__head">
                    <h2 className="step-panel__title">Policy agreement</h2>
                    <p className="step-panel__sub">
                      All three boxes are required before checkout. They keep your slot and the studio
                      running on time.
                    </p>
                  </div>

                  <div style={{ display: 'grid', gap: 10 }}>
                    <button
                      type="button"
                      className={`check${agreed.deposit ? ' is-on' : ''}`}
                      onClick={() => setAgreed((v) => ({ ...v, deposit: !v.deposit }))}
                    >
                      <span className="check__box">
                        <IconCheck />
                      </span>
                      <span className="check__text">
                        <span className="check__title">$20 deposit is non-refundable</span>I understand the
                        deposit goes toward my total and is not refunded. I can reschedule at least 24–48
                        hours ahead to move it one time.
                      </span>
                    </button>

                    <button
                      type="button"
                      className={`check${agreed.prep ? ' is-on' : ''}`}
                      onClick={() => setAgreed((v) => ({ ...v, prep: !v.prep }))}
                    >
                      <span className="check__box">
                        <IconCheck />
                      </span>
                      <span className="check__text">
                        <span className="check__title">Bare nails, and I come alone</span>I will arrive
                        with clean, bare nails (or a booked removal) and no extra guests or children.
                      </span>
                    </button>

                    <button
                      type="button"
                      className={`check${agreed.late ? ' is-on' : ''}`}
                      onClick={() => setAgreed((v) => ({ ...v, late: !v.late }))}
                    >
                      <span className="check__box">
                        <IconCheck />
                      </span>
                      <span className="check__text">
                        <span className="check__title">15-minute late policy · no Cash App</span>I
                        understand a $10 late fee applies after 15 minutes, and that Cash App is not
                        accepted — only Apple Pay, Zelle or cash.
                      </span>
                    </button>
                  </div>

                  <div className="notice" style={{ marginTop: 0 }}>
                    <IconGuest />
                    <p>
                      Need to change something? Message {BRAND.handle} before your appointment instead
                      of cancelling last minute.
                    </p>
                  </div>

                  <div className="nav-buttons">
                    <button type="button" className="btn btn--quiet" onClick={() => go(3)}>
                      Back
                    </button>
                    <button
                      type="button"
                      className="btn btn--primary"
                      disabled={!canNext}
                      onClick={() => go(5)}
                    >
                      Continue to Deposit
                      <IconArrow />
                    </button>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="card step-panel">
                  <div className="step-panel__head">
                    <h2 className="step-panel__title">Deposit checkout</h2>
                    <p className="step-panel__sub">
                      $20 holds your slot and unlocks the exact studio address. The rest is due at your
                      appointment.
                    </p>
                  </div>

                  <div className="summary__rows">
                    <div className="summary__row">
                      <span>{service?.name}</span>
                      <span>${service?.price}.00</span>
                    </div>
                    {chosenAddons.map((a) => (
                      <div key={a.id} className="summary__row">
                        <span>{a.name}</span>
                        <span>+${a.price}.00</span>
                      </div>
                    ))}
                    <div className="summary__div" />
                    <div className="summary__row summary__row--strong">
                      <span>Estimated service total</span>
                      <span>${total}.00</span>
                    </div>
                    <div className="summary__row">
                      <span>
                        {date ? prettyDate(date) : 'Date'} · {time}
                      </span>
                      <span>{name}</span>
                    </div>
                  </div>

                  <div>
                    <p className="eyebrow" style={{ marginBottom: 10 }}>
                      Deposit method
                    </p>
                    <div className="pay-toggle">
                      <button
                        type="button"
                        className={`pay-opt${pay === 'applepay' ? ' is-active' : ''}`}
                        onClick={() => setPay('applepay')}
                      >
                        <IconCard />
                        <span className="pay-opt__label">
                          <strong>Apple Pay</strong>
                          <span>Fastest confirmation</span>
                        </span>
                      </button>
                      <button
                        type="button"
                        className={`pay-opt${pay === 'zelle' ? ' is-active' : ''}`}
                        onClick={() => setPay('zelle')}
                      >
                        <IconSparkle />
                        <span className="pay-opt__label">
                          <strong>Zelle</strong>
                          <span>Send from your bank</span>
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="summary__deposit">
                    <span>Deposit due today</span>
                    <strong>$20.00</strong>
                  </div>

                  <p className="small muted">
                    Remaining balance of <b style={{ color: 'var(--white)' }}>${remaining}.00</b> is due at
                    the appointment: cash, Apple Pay or Zelle. Cash App is not accepted. Deposit is
                    non-refundable.
                  </p>

                  <div className="nav-buttons">
                    <button type="button" className="btn btn--quiet" onClick={() => go(4)}>
                      Back
                    </button>
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={submit}
                      disabled={submitting}
                    >
                      {submitting ? 'Confirming…' : 'Confirm & Pay $20 Deposit'}
                      {!submitting && <IconArrow />}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <aside className="book-side">
              <div className="card summary">
                <div className="summary__head">
                  <h3>Your Booking</h3>
                  <IconCalendar style={{ width: 16, height: 16, color: 'var(--cyan)' }} />
                </div>

                {!service ? (
                  <p className="summary__empty">
                    Pick a service to see your live price. Starting prices are shown before add-ons.
                  </p>
                ) : (
                  <div className="summary__rows">
                    <div className="summary__row">
                      <span>Service</span>
                      <span>{service.name}</span>
                    </div>
                    <div className="summary__row">
                      <span>Length</span>
                      <span>{service.length}</span>
                    </div>
                    {chosenAddons.map((a) => (
                      <div key={a.id} className="summary__row">
                        <span>{a.name}</span>
                        <span>+${a.price}</span>
                      </div>
                    ))}
                    <div className="summary__row">
                      <span>Date</span>
                      <span>{date ? prettyDate(date) : 'Not set'}</span>
                    </div>
                    <div className="summary__row">
                      <span>Time</span>
                      <span>{time || 'Not set'}</span>
                    </div>
                  </div>
                )}

                <div className="summary__div" />
                <div className="summary__total">
                  <span>Estimated Total</span>
                  <strong>${total}</strong>
                </div>
                <div className="summary__deposit">
                  <span>Deposit Due Today</span>
                  <strong>${BRAND.deposit}.00</strong>
                </div>
                <div className="summary__row summary__row--strong">
                  <span>Remaining Balance</span>
                  <span>${remaining}.00</span>
                </div>
                <p className="summary__note">
                  <b>Deposit is non-refundable</b> and comes off your total. Address unlocks after the
                  deposit clears. No Cash App.
                </p>
              </div>

              <div className="card" style={{ padding: '18px 18px', display: 'grid', gap: 10 }}>
                <p className="summary__row" style={{ margin: 0 }}>
                  <span>Studio</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <IconPin style={{ width: 13, height: 13, color: 'var(--cyan)' }} />
                    Jersey City 07305
                  </span>
                </p>
                <p className="summary__note">
                  Exact address and arrival notes are sent once your deposit is received.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
