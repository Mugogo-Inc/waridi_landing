/**
 * Online booking configuration.
 *
 * Waridi uses Fresha for automated self-scheduling. Create the venue listing at
 * https://www.fresha.com/partner, then paste the public venue URL into
 * `NEXT_PUBLIC_FRESHA_VENUE_URL` (see `.env.example`), for example:
 *
 *   NEXT_PUBLIC_FRESHA_VENUE_URL=https://www.fresha.com/a/waridi-wellness-spa-nungwi
 *
 * The value is read at build time, so redeploy after changing it.
 * While it is empty, the booking card falls back to the WhatsApp request form.
 */
const rawFreshaUrl = (process.env.NEXT_PUBLIC_FRESHA_VENUE_URL ?? '').trim()

/** Only accept real Fresha links so a typo never renders a broken CTA. */
export const FRESHA_VENUE_URL = /^https:\/\/(www\.)?fresha\.com\/\S+$/i.test(rawFreshaUrl)
  ? rawFreshaUrl
  : ''

export const HAS_FRESHA = FRESHA_VENUE_URL.length > 0
