import type { Metadata } from 'next'
import Link from 'next/link'
import pageStyles from '../page.module.css'
import styles from './privacy.module.css'

const PHONE_DISPLAY = '+255 776 583 434'
const PHONE_LINK = 'tel:+255776583434'
const WHATSAPP_LINK = 'https://wa.me/255776583434'

export const metadata: Metadata = {
  title: 'Privacy Policy | Waridi Wellness Spa',
  description:
    'How Waridi Wellness Spa collects, uses, and protects your personal information when you book online or contact us.',
  alternates: { canonical: '/privacy' },
  robots: { index: true, follow: true },
}

export default function PrivacyPage() {
  return (
    <>
      <header className={pageStyles.header}>
        <div className={pageStyles.headerInner}>
          <Link href="/" className={pageStyles.logoText}>
            Waridi Wellness Spa
          </Link>
          <Link href="/" className={styles.backLink}>
            ← Back to home
          </Link>
        </div>
      </header>

      <main className={styles.main}>
        <div className="container">
          <div className={styles.intro}>
            <span className={styles.eyebrow}>Legal</span>
            <h1>Privacy Policy</h1>
            <p className={styles.updated}>Last updated: 28 November 2026</p>
            <p className={styles.lead}>
              Waridi Wellness Spa respects your privacy. This policy explains what
              personal information we collect when you use our website, request a
              booking, or contact us, and how we use and protect it.
            </p>
          </div>

          <div className={styles.content}>
            <section>
              <h2>1. Who we are</h2>
              <p>
                Waridi Wellness Spa is a wellness and spa business located at Game
                Fish Lounge, Nungwi, Zanzibar, Tanzania. In this policy, “we”, “us”,
                and “our” refer to Waridi Wellness Spa.
              </p>
            </section>

            <section>
              <h2>2. Information we collect</h2>
              <p>When you use our website or contact us, we may collect:</p>
              <ul>
                <li>
                  Booking details you provide, such as your name, phone or WhatsApp
                  number, hotel or location in Nungwi, preferred treatment, preferred
                  date and time, and any notes you add.
                </li>
                <li>
                  Messages you send us through WhatsApp, phone, Instagram, TikTok, or
                  other channels.
                </li>
                <li>
                  Basic technical information that our hosting provider may process
                  automatically, such as your IP address, browser type, and the pages
                  you visit.
                </li>
              </ul>
              <p>
                We do not ask for payment card details on this website. Payments for
                treatments are handled in person.
              </p>
            </section>

            <section>
              <h2>3. How we use your information</h2>
              <p>We use your information to:</p>
              <ul>
                <li>Respond to booking requests and confirm appointments.</li>
                <li>Arrange complimentary transport within Nungwi where requested.</li>
                <li>Provide the treatments and services you ask for.</li>
                <li>Answer questions and provide customer support.</li>
                <li>Improve our website, services, and guest experience.</li>
                <li>Comply with legal obligations and protect our legal rights.</li>
              </ul>
            </section>

            <section>
              <h2>4. Legal bases for processing</h2>
              <p>
                We process personal information because it is necessary to respond to
                your request and provide services you ask for, because you have given
                consent, because we have a legitimate interest in running and improving
                our business, or because the law requires it.
              </p>
            </section>

            <section>
              <h2>5. When we share information</h2>
              <p>
                We do not sell your personal information. We may share it only where
                needed:
              </p>
              <ul>
                <li>
                  With our therapists, front-desk team, and transport partners so we can
                  deliver your booking and pickup.
                </li>
                <li>
                  With service providers that help us operate the website, communicate
                  with you, or run our business, subject to appropriate safeguards.
                </li>
                <li>
                  With authorities or other parties where required by law or necessary
                  to protect our rights, guests, or staff.
                </li>
              </ul>
              <p>
                When you contact us through WhatsApp, your message is also handled under
                WhatsApp’s own privacy policy.
              </p>
            </section>

            <section>
              <h2>6. International transfers</h2>
              <p>
                Some communication providers, such as WhatsApp, may process information
                outside Tanzania. Where that happens, we take reasonable steps to ensure
                your information receives appropriate protection.
              </p>
            </section>

            <section>
              <h2>7. Data retention</h2>
              <p>
                We keep booking and contact information only for as long as needed for
                the purposes described in this policy, including confirming your visit,
                providing follow-up support, and meeting legal or accounting
                requirements. When information is no longer needed, we delete it or
                anonymise it.
              </p>
            </section>

            <section>
              <h2>8. Your rights</h2>
              <p>
                Subject to applicable law, you may ask us to access, correct, or delete
                the personal information we hold about you, or to withdraw consent where
                we rely on it. To make a request, contact us using the details below. We
                may need to verify your identity before acting on a request.
              </p>
              <p>
                You may also lodge a complaint with the Personal Data Protection
                Commission of Tanzania or another competent authority.
              </p>
            </section>

            <section>
              <h2>9. Cookies and third-party links</h2>
              <p>
                This website does not currently use advertising cookies or third-party
                analytics tracking. Our site links to services such as WhatsApp, Google
                Maps, Instagram, and TikTok. Those services have their own privacy
                policies, and we are not responsible for how they handle your
                information.
              </p>
            </section>

            <section>
              <h2>10. Children’s privacy</h2>
              <p>
                Our services are intended for adults. We do not knowingly collect
                personal information from children. A minor should only book or receive
                a treatment with the involvement of a parent or guardian.
              </p>
            </section>

            <section>
              <h2>11. Changes to this policy</h2>
              <p>
                We may update this policy from time to time. When we do, we will change
                the “Last updated” date at the top of this page. Please review this page
                periodically for the latest version.
              </p>
            </section>
          </div>

          <div className={styles.contactCard}>
            <h2>Contact us about privacy</h2>
            <p>
              If you have questions about this policy or how we handle your information,
              please contact our team.
            </p>
            <div className={styles.contactActions}>
              <a href={PHONE_LINK} className="btn-primary">
                Call {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Message us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </main>

      <footer className={pageStyles.footer}>
        <div className={`container ${pageStyles.footerInner}`}>
          <p className={pageStyles.footerCopy}>
            Waridi Wellness Spa — Game Fish Lounge, Nungwi, Zanzibar
          </p>
          <div className={pageStyles.footerLinks}>
            <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>
            <span>·</span>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <span>·</span>
            <Link href="/">Home</Link>
          </div>
          <p className={pageStyles.footerMicro}>
            © 2026 Waridi Wellness Spa. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  )
}
