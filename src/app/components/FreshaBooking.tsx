import styles from '../page.module.css'
import { FRESHA_VENUE_URL } from '@/lib/booking'

type FreshaBookingProps = {
  whatsappHref: string
}

/**
 * Fresha booking panel.
 *
 * Renders nothing until NEXT_PUBLIC_FRESHA_VENUE_URL is set, so the booking
 * card keeps working with the WhatsApp request form in the meantime.
 *
 * To swap this for Fresha's official embed snippet later, replace the markup
 * below with the snippet from Fresha → Settings → Online booking → Website
 * widget. Keep `data-booking-widget="fresha"` on the wrapper so the widget is
 * still detectable.
 */
export default function FreshaBooking({ whatsappHref }: FreshaBookingProps) {
  if (!FRESHA_VENUE_URL) return null

  return (
    <div className={styles.freshaPanel} data-booking-widget="fresha">
      <span className={styles.freshaBadge}>
        <span className={styles.freshaDot} aria-hidden="true" />
        Live availability · Powered by Fresha
      </span>

      <p className={styles.freshaSub}>
        Pick a treatment, date and time, and confirm instantly. You&apos;ll finish
        your booking securely on Fresha.
      </p>

      <a
        id="fresha-book-btn"
        href={FRESHA_VENUE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.freshaCta}
      >
        Book on Fresha
        <span className="material-icons" aria-hidden="true" style={{ fontSize: '18px' }}>
          open_in_new
        </span>
      </a>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.freshaWaLink}
      >
        Prefer WhatsApp? Send a booking request
      </a>
    </div>
  )
}
