import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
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
} from '../components/Icons'

export default function Policies() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__inner">
          <Reveal>
            <span className="pill">
              <i className="pill__dot" />
              Studio Rules
            </span>
          </Reveal>
          <Reveal delay={70}>
            <h1 className="display">
              Policies &amp; <em className="em-grad">Prep</em>
            </h1>
          </Reveal>
          <Reveal delay={130}>
            <p className="lede">
              Read this once before your appointment. It keeps every set on time, every slot fair and
              every client comfortable.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="policy-grid">
            <Reveal className="card card--hover p-card p-card--7">
              <div className="p-card__head">
                <span className="p-card__icon">
                  <IconLock />
                </span>
                <h2 className="p-card__title">Deposit Policy — $20 Required</h2>
              </div>
              <p className="p-card__text">
                A non-refundable <b>$20 deposit</b> is required to secure every appointment.
                <b> No deposit = no booking.</b> The deposit goes directly toward your total service
                cost, so you only pay the difference on the day.
              </p>
              <ul className="p-list">
                <li>
                  Deposit is paid with <b>Apple Pay or Zelle</b> when you book.
                </li>
                <li>
                  Your exact studio address is released <b>after the deposit clears</b>.
                </li>
                <li>Remaining balance is due at the appointment.</li>
              </ul>
            </Reveal>

            <Reveal delay={70} className="card p-card p-card--5 warn">
              <div className="p-card__head">
                <span className="p-card__icon">
                  <IconAlert />
                </span>
                <h2 className="p-card__title">No Cash App</h2>
              </div>
              <span className="warn__flag">Important</span>
              <p className="p-card__text">
                <b>I am no longer accepting Cash App.</b> Please do not send a deposit or balance
                through Cash App — it will not be received.
              </p>
              <p className="p-card__text">
                Use <b>Apple Pay</b> or <b>Zelle</b> for deposits and balances, or bring <b>cash</b>{' '}
                for the remaining balance.
              </p>
            </Reveal>

            <Reveal delay={60} className="card card--hover p-card p-card--6">
              <div className="p-card__head">
                <span className="p-card__icon">
                  <IconCard />
                </span>
                <h2 className="p-card__title">Accepted Payments</h2>
              </div>
              <div className="pay-row">
                <span className="pay-chip">
                  <IconCheck /> Apple Pay
                </span>
                <span className="pay-chip">
                  <IconCheck /> Zelle
                </span>
                <span className="pay-chip">
                  <IconCheck /> Cash
                </span>
              </div>
              <ul className="p-list">
                <li>
                  <b>Apple Pay &amp; Zelle</b> — deposits and full balance.
                </li>
                <li>
                  <b>Cash</b> — remaining balance at the appointment.
                </li>
                <li>
                  <b>Cash App</b> — not accepted, at any point.
                </li>
              </ul>
            </Reveal>

            <Reveal delay={120} className="card card--hover p-card p-card--6">
              <div className="p-card__head">
                <span className="p-card__icon">
                  <IconCalendar />
                </span>
                <h2 className="p-card__title">Rescheduling &amp; Cancellations</h2>
              </div>
              <ul className="p-list">
                <li>
                  Reschedule <b>at least 24–48 hours in advance</b> to move your deposit{' '}
                  <b>one time</b>.
                </li>
                <li>
                  Cancellations with <b>less than 24 hours notice</b> forfeit the deposit.
                </li>
                <li>
                  No-shows and repeated cancellations result in <b>blocked future bookings</b>.
                </li>
                <li>Message the studio directly for any change — earlier is always better.</li>
              </ul>
            </Reveal>

            <Reveal delay={60} className="card card--hover p-card p-card--5">
              <div className="p-card__head">
                <span className="p-card__icon">
                  <IconClock />
                </span>
                <h2 className="p-card__title">Late Arrivals &amp; Parking</h2>
              </div>
              <ul className="p-list">
                <li>
                  There is a <b>10–15 minute grace period</b>. After 15 minutes, a <b>$10 late fee</b>{' '}
                  applies or the appointment is canceled.
                </li>
                <li>
                  Parking delays do <b>not</b> extend your appointment time. Time spent finding parking
                  counts toward your arrival window.
                </li>
                <li>Message ahead if you are running behind.</li>
              </ul>
            </Reveal>

            <Reveal delay={110} className="card card--hover p-card p-card--7">
              <div className="p-card__head">
                <span className="p-card__icon">
                  <IconDrop />
                </span>
                <h2 className="p-card__title">Prepare For Your Appointment</h2>
              </div>
              <ul className="p-list">
                <li>
                  Arrive with <b>clean, bare nails</b> — no polish, gel or acrylic, unless removal is
                  booked. If removal is needed on the day, <b>+$20</b> is added to your balance.
                </li>
                <li>
                  <b>Do not trim, file or cut your own cuticles</b> before your visit. Amil shapes and
                  preps them properly for the best retention.
                </li>
                <li>Bring inspiration photos if you have a specific style in mind.</li>
                <li>Tell Amil in advance about any product allergies or skin concerns.</li>
              </ul>
            </Reveal>

            <Reveal delay={60} className="card card--hover p-card p-card--12">
              <div className="p-card__head">
                <span className="p-card__icon">
                  <IconGuest />
                </span>
                <h2 className="p-card__title">Studio Etiquette</h2>
              </div>
              <p className="p-card__text">
                Come alone. <b>No extra guests or children</b> are allowed in the studio — for safety,
                space and focus. Communicate any lateness, design changes or reschedules ahead of time
                so your slot stays yours.
              </p>
              <p className="small muted">
                <IconPin
                  style={{ width: 14, height: 14, verticalAlign: '-2px', marginRight: 6 }}
                />
                Jersey City, NJ 07305 · exact address sent after deposit
              </p>
            </Reveal>
          </div>

          <Reveal className="cta-band" delay={80}>
            <div className="cta-band__inner" style={{ marginTop: 40 }}>
              <h2 className="h2">
                Rules read. <em>Ready?</em>
              </h2>
              <p>Book your set, pay the $20 deposit, and get the studio address right away.</p>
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
