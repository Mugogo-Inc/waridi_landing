'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'
import HeroVideo from '@/components/hero/HeroVideo'
import WhatsAppIcon from './components/WhatsAppIcon'
import FreshaBooking from './components/FreshaBooking'
import { HAS_FRESHA } from '@/lib/booking'

const WA_NUMBER = '255776583434'
const WA_MSG_DEFAULT = encodeURIComponent(
  'Hello! I want to pre-book for Waridi Wellness Spa in December and claim my 20% off + Free Transport.'
)
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MSG_DEFAULT}`
const PHONE_DISPLAY = '+255 776 583 434'
const PHONE_LINK = 'tel:+255776583434'
const BOOKING_MIN_DATE = '2026-12-01'
const MAPS_LINK =
  'https://www.google.com/maps/place/Waridi+Wellness+Spa/@-5.7280604,39.3099939,17z/data=!3m1!4b1!4m6!3m5!1s0x4ef7a1f8fb530f47:0x19b9156216f10d!8m2!3d-5.7280604!4d39.3099939!16s%2Fg%2F11z_67f6k5?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D'

type ServiceOption = {
  id: string
  label: string
  price: number | null
}

type SpaService = {
  id: string
  name: string
  category: string
  description: string
  options: ServiceOption[]
}

type CartItem = {
  key: string
  serviceId: string
  optionId: string
  quantity: number
}

const services: SpaService[] = [
  {
    id: 'deep-tissue',
    name: "Waridi's Deep Tissue",
    category: 'Massages',
    description:
      'Focused, firm pressure reaches deeper muscle layers and connective tissue to ease knots and support mobility.',
    options: [
      { id: '60', label: '1 hour', price: 35 },
      { id: '90', label: '90 minutes', price: 45 },
    ],
  },
  {
    id: 'tulia',
    name: 'Tulia (Relaxing)',
    category: 'Massages',
    description:
      'A gentle full-body massage with long, flowing strokes and light-to-moderate pressure for a calmer, more restful feel.',
    options: [
      { id: '60', label: '1 hour', price: 25 },
      { id: '90', label: '90 minutes', price: 45 },
    ],
  },
  {
    id: 'aromatherapy',
    name: 'Aromatherapy',
    category: 'Massages',
    description:
      'A relaxing massage with essential oils, incense, and candlelight for a soothing sensory experience.',
    options: [
      { id: '60', label: '1 hour', price: 30 },
      { id: '90', label: '90 minutes', price: 50 },
    ],
  },
  {
    id: 'warm-herbal-oil',
    name: 'Warm Herbal Oil',
    category: 'Massages',
    description:
      'A traditional soothing massage using warmed herbal oils, spices, and rhythmic strokes.',
    options: [
      { id: '60', label: '1 hour', price: 30 },
      { id: '90', label: '90 minutes', price: 50 },
    ],
  },
  {
    id: 'hot-stone',
    name: 'Hot Stone',
    category: 'Massages',
    description:
      'A restorative treatment using heated volcanic stones to ease tension and encourage deep relaxation.',
    options: [
      { id: '75', label: '75 minutes', price: 40 },
      { id: '90', label: '90 minutes', price: 55 },
    ],
  },
  {
    id: 'back-neck-shoulders',
    name: 'Back, Neck & Shoulders',
    category: 'Massages',
    description:
      'A focused upper-body massage for the areas where everyday tension tends to build.',
    options: [{ id: '30', label: '30 minutes', price: 15 }],
  },
  {
    id: 'foot-leg',
    name: 'Foot & Leg Massage',
    category: 'Massages',
    description:
      'A restorative foot and leg treatment with friction, skin rolling, and pressure-point techniques.',
    options: [
      { id: '40', label: '40 minutes', price: 20 },
      { id: '90', label: '1 hour 30 minutes', price: null },
    ],
  },
  {
    id: 'tabasamu',
    name: 'Tabasamu',
    category: 'Massages',
    description:
      'A side-by-side relaxing massage experience to share with someone special.',
    options: [{ id: '60', label: '1 hour', price: 50 }],
  },
  {
    id: 'waridi-specialty',
    name: 'Waridi Specialty',
    category: 'Packages',
    description:
      'A royal spa ritual with a full-body scrub, a relaxing massage, and a deep-cleansing facial.',
    options: [{ id: '150', label: '2 hours 30 minutes', price: 75 }],
  },
  {
    id: 'run-away-with-you',
    name: 'Run Away With You',
    category: 'Packages',
    description:
      'A relaxing massage and facial to enjoy together with a partner, friend, or family member.',
    options: [
      { id: '1-person', label: '1 person · 2 hours', price: 50 },
      { id: '2-people', label: '2 people · 2 hours', price: 100 },
    ],
  },
  {
    id: 'after-safari',
    name: 'After Safari',
    category: 'Packages',
    description:
      'A coconut body scrub followed by a relaxing massage with rose-infused coconut oil.',
    options: [{ id: '120', label: '2 hours', price: 50 }],
  },
  {
    id: 'pambo',
    name: 'Pambo',
    category: 'Packages',
    description:
      'A full-body massage paired with your choice of a manicure or pedicure.',
    options: [{ id: '110', label: '1 hour 50 minutes', price: 50 }],
  },
  {
    id: 'face-treatment',
    name: 'Face Treatment',
    category: 'Facials & grooming',
    description:
      'A rejuvenating facial with organic skincare, plus your choice of a foot or head massage.',
    options: [{ id: '50', label: '50 minutes', price: 30 }],
  },
  {
    id: 'hand-foot-grooming',
    name: 'Hands & Feet Grooming',
    category: 'Facials & grooming',
    description:
      'Nourishing grooming treatments with natural oils to leave hands or feet feeling soft and cared for.',
    options: [
      { id: 'pedicure', label: 'Pedicure', price: 25 },
      { id: 'pedicure-gel', label: 'Pedicure with gel', price: 30 },
      { id: 'manicure', label: 'Manicure', price: 20 },
      { id: 'manicure-gel', label: 'Manicure with gel', price: 25 },
      { id: 'acrylic', label: 'Acrylic / stick-ons', price: 35 },
    ],
  },
  {
    id: 'waxing',
    name: 'Waxing',
    category: 'Waxing',
    description: 'Choose the waxing treatment that suits you.',
    options: [
      { id: 'bikini', label: 'Bikini line', price: 30 },
      { id: 'full-leg', label: 'Full leg', price: 35 },
      { id: 'half-leg', label: 'Half leg', price: 20 },
      { id: 'full-arm', label: 'Full arm', price: 30 },
      { id: 'half-arm', label: 'Half arm', price: 20 },
      { id: 'underarm', label: 'Underarm', price: 15 },
    ],
  },
  {
    id: 'hair-braiding',
    name: 'Hair Braiding',
    category: 'Finishing touches',
    description: 'Braiding styles are tailored to your preference; final price depends on the style.',
    options: [{ id: 'starting-price', label: 'Starting price', price: 30 }],
  },
  {
    id: 'henna',
    name: 'Henna',
    category: 'Finishing touches',
    description: 'Add a little island-inspired detail with a henna design.',
    options: [{ id: 'standard', label: 'Henna', price: 10 }],
  },
]

const serviceCategories = [
  'All',
  'Massages',
  'Packages',
  'Facials & grooming',
  'Waxing',
  'Finishing touches',
]

const features = [
  {
    icon: 'waves',
    title: 'Oceanfront View',
    desc: "Relax to the natural rhythm of ocean waves right at the iconic Game Fish Lounge beachfront location in Nungwi.",
  },
  {
    icon: 'directions_car',
    title: 'Free Nungwi Transport',
    desc: 'Enjoy a seamless holiday experience with our complimentary pickup service anywhere across Nungwi.',
  },
  {
    icon: 'spa',
    title: 'Expert Therapists',
    desc: 'Professional wellness rituals, signature herbal oils, and completely personalised care — every single visit.',
  },
]

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({})
  const [cart, setCart] = useState<CartItem[]>([])
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const bookingDialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const supportsNative =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)')
    if (supportsNative) return

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.10 }
    )
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const dialog = bookingDialogRef.current
    if (!dialog || !isBookingOpen) return

    dialog.showModal()
    return () => dialog.close()
  }, [isBookingOpen])

  const addToCart = (service: SpaService, option: ServiceOption) => {
    const key = `${service.id}:${option.id}`
    setCart((items) => {
      const existing = items.find((item) => item.key === key)
      if (existing) {
        return items.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...items, { key, serviceId: service.id, optionId: option.id, quantity: 1 }]
    })
  }

  const updateCartQuantity = (key: string, change: number) => {
    setCart((items) =>
      items
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + change } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeFromCart = (key: string) => {
    setCart((items) => items.filter((item) => item.key !== key))
  }

  const goToMenu = () => {
    bookingDialogRef.current?.close()
    setIsBookingOpen(false)
    requestAnimationFrame(() => {
      document.getElementById('treatments')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cart.reduce((total, item) => {
    const service = services.find((entry) => entry.id === item.serviceId)
    const option = service?.options.find((entry) => entry.id === item.optionId)
    return total + (option?.price ?? 0) * item.quantity
  }, 0)
  const hasUnpricedItems = cart.some((item) => {
    const service = services.find((entry) => entry.id === item.serviceId)
    const option = service?.options.find((entry) => entry.id === item.optionId)
    return option?.price == null
  })

  return (
    <>
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.logoText} id="logo-link">Waridi Wellness Spa</Link>

          <nav aria-label="Main navigation">
            <ul className={styles.navLinks}>
              <li><a href="#hero">Home</a></li>
              <li><a href="#treatments">Treatments</a></li>
              <li><a href="#prebook">Book Online</a></li>
            </ul>
          </nav>

          <a
            href={PHONE_LINK}
            id="header-phone-link"
            className={styles.headerPhone}
            aria-label={`Call Waridi Wellness Spa at ${PHONE_DISPLAY}`}
          >
            <span className="material-icons" aria-hidden="true">phone</span>
            <span className={styles.headerPhoneText}>{PHONE_DISPLAY}</span>
          </a>

          <button
            id="header-wa-btn"
            type="button"
            onClick={() => setIsBookingOpen(true)}
            className={styles.navCta}
          >
            <WhatsAppIcon size={14} color="currentColor" /> Build a Booking
          </button>
        </div>
      </header>

      <main>
        {/* ── Hero — looping AI-video background ───────────────────────────── */}
        <section id="hero" className={styles.hero} aria-label="Hero">
          <HeroVideo />
          <div className={styles.heroScrim} aria-hidden="true" />

          {/* Content */}
          <div className={styles.heroInner}>
            <div className={styles.heroText}>

              {/* Badge */}
              <div className={`${styles.heroBadgeWrap} ${styles.heroStagger1}`}>
                <span className={styles.heroBadge}>
                  Opening December 2026 &nbsp;·&nbsp; At Game Fish Lounge, Nungwi
                </span>
              </div>

              {/* H1 */}
              <h1 className={`${styles.heroH1} ${styles.heroStagger2}`}>
                Your Sanctuary of<br />
                <span className={styles.heroGoldLine}>Wellness &amp; Oceanfront Serenity</span>
              </h1>

              {/* Subtitle */}
              <p className={`${styles.heroSub} ${styles.heroStagger3}`}>
                Escape to Nungwi&apos;s newest luxury haven. Indulge in soothing warm
                herbal oil massages right by the crashing ocean waves, with{' '}
                <strong style={{color:'#fff', fontWeight:500}}>complimentary pickup anywhere in Nungwi</strong>.
              </p>

              {/* CTAs */}
              <div className={`${styles.heroActions} ${styles.heroStagger4}`}>
                <a id="hero-cta-btn" href="#prebook" className={styles.heroBtnPrimary}>
                  Book Online — Claim 20% Off
                  <i className="material-icons" style={{fontSize:'18px'}}>arrow_forward</i>
                </a>
                <a id="hero-explore-btn" href="#treatments" className={styles.heroBtnGlass}>
                  Explore Treatments
                </a>
              </div>
            </div>
          </div>
        </section>


        {/* ── Features ──────────────────────────────────────────────────── */}
        <section className={`section ${styles.features}`} aria-labelledby="features-heading">
          <div className="container">
            <div className={`${styles.sectionHeader} reveal`}>
              <h2 id="features-heading">Why Choose Waridi</h2>
              <div className="divider" />
              <p className={styles.sectionSub}>
                A rare combination of location, expertise, and island hospitality.
              </p>
            </div>

            <div className={styles.featureGrid}>
              {features.map((f, i) => (
                <div
                  key={i}
                  className={`${styles.featureCard} reveal`}
                  style={{ transitionDelay: `${i * 90}ms` }}
                >
                  <i className={`material-icons ${styles.featureIcon}`} aria-hidden="true">{f.icon}</i>
                  <h3 className={styles.featureTitle}>{f.title}</h3>
                  <p className={styles.featureDesc}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Premium Coming Soon & Early Bird ───────────────────────────── */}
        <section
          id="prebook"
          className={styles.comingSoonSection}
          aria-labelledby="prebook-heading"
        >
          <div className="container">
            <div className={`${styles.comingSoonWrapper} reveal`}>

              {/* Left — info & perks */}
              <div className={styles.comingSoonInfo}>
                <span className={styles.sectionBadge}>Opening December 2026</span>

                <h2 id="prebook-heading" className={styles.comingSoonH2}>
                  Your Sanctuary Awaits<br />in Nungwi
                </h2>

                <p className={styles.comingSoonDesc}>
                  We are putting the final touches on Zanzibar&apos;s most anticipated
                  beachside wellness retreat at Game Fish Lounge. Be among the first to
                  experience our restorative rituals.
                </p>

                <ul className={styles.perksList}>
                  {[
                    { icon: 'verified',       strong: '20% Off',                   rest: ' Your First Signature Treatment' },
                    { icon: 'local_shipping', strong: 'Free Complimentary Pickup', rest: ' Anywhere in Nungwi' },
                    { icon: 'star',           strong: 'Priority Booking',          rest: ' for Peak Holiday Hours' },
                  ].map(({ icon, strong, rest }) => (
                    <li key={strong} className={styles.perkRow}>
                      <i className="material-icons" aria-hidden="true">{icon}</i>
                      <span><strong>{strong}</strong>{rest}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right — online booking card */}
              <div className={styles.glassBookingCard} id="online-booking">
                <span className={styles.bookingCardEyebrow}>Online booking &amp; self-scheduling</span>
                <h3 className={styles.bookingCardH3}>Book Your Visit Online</h3>
                <p className={styles.cardSub}>
                  {HAS_FRESHA
                    ? 'Pick a treatment, date and time — live availability and instant confirmation.'
                    : 'Choose a treatment, date, and time. No payment required now — we’ll confirm your appointment on WhatsApp.'}
                </p>

                {HAS_FRESHA ? (
                  <FreshaBooking whatsappHref={WA_LINK} />
                ) : (
                <form
                  id="prebook-form"
                  data-booking-widget="waridi-online-booking"
                  className={styles.premiumForm}
                  onSubmit={(e) => {
                    e.preventDefault()
                    const fd = new FormData(e.currentTarget)
                    const service = String(fd.get('service') ?? '').trim()
                    const date = String(fd.get('date') ?? '').trim()
                    const time = String(fd.get('time') ?? '').trim()
                    const name = String(fd.get('name') ?? '').trim()
                    const phone = String(fd.get('phone') ?? '').trim()
                    const hotel = String(fd.get('hotel') ?? '').trim()
                    const notes = String(fd.get('notes') ?? '').trim()
                    const msg = [
                      'Hello Waridi Wellness Spa! I’d like to book online:',
                      '',
                      `Treatment: ${service}`,
                      `Preferred date: ${date}`,
                      `Preferred time: ${time}`,
                      `Name: ${name}`,
                      `Phone / WhatsApp: ${phone}`,
                      `Hotel / location: ${hotel}`,
                      notes ? `Notes: ${notes}` : '',
                      '',
                      'I’d also like to claim the 20% early bird offer and free Nungwi transport. 🌸',
                    ].filter(Boolean).join('\n')
                    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`
                    const bookingWindow = window.open(url, '_blank', 'noopener,noreferrer')
                    if (!bookingWindow) window.location.assign(url)
                  }}
                >
                  <div className={styles.formField}>
                    <label htmlFor="booking-service">Treatment</label>
                    <select id="booking-service" name="service" required defaultValue="">
                      <option value="" disabled>Select a treatment</option>
                      {serviceCategories
                        .filter((category) => category !== 'All')
                        .map((category) => (
                          <optgroup key={category} label={category}>
                            {services
                              .filter((service) => service.category === category)
                              .map((service) => (
                                <option key={service.id} value={service.name}>
                                  {service.name}
                                </option>
                              ))}
                          </optgroup>
                        ))}
                    </select>
                  </div>

                  <div className={styles.bookingFormRow}>
                    <div className={styles.formField}>
                      <label htmlFor="booking-date">Preferred date</label>
                      <input
                        id="booking-date"
                        name="date"
                        type="date"
                        min={BOOKING_MIN_DATE}
                        required
                      />
                    </div>
                    <div className={styles.formField}>
                      <label htmlFor="booking-time">Preferred time</label>
                      <input
                        id="booking-time"
                        name="time"
                        type="time"
                        min="09:00"
                        max="19:00"
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.formField}>
                    <label htmlFor="client-name">Full name</label>
                    <input
                      id="client-name"
                      name="name"
                      type="text"
                      placeholder="e.g., Sarah Jenkins"
                      required
                      autoComplete="name"
                    />
                  </div>

                  <div className={styles.formField}>
                    <label htmlFor="booking-phone">Phone / WhatsApp</label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      placeholder="+255 776 583 434"
                      required
                      autoComplete="tel"
                    />
                  </div>

                  <div className={styles.formField}>
                    <label htmlFor="client-hotel">Hotel or villa in Nungwi</label>
                    <input
                      id="client-hotel"
                      name="hotel"
                      type="text"
                      placeholder="e.g., Zuri Zanzibar / My Hotel"
                      required
                      autoComplete="off"
                    />
                  </div>

                  <div className={styles.formField}>
                    <label htmlFor="booking-notes">
                      Anything we should know? <span className={styles.optional}>(optional)</span>
                    </label>
                    <textarea
                      id="booking-notes"
                      name="notes"
                      rows={2}
                      placeholder="Preferences, allergies, or pickup details"
                    />
                  </div>

                  <button
                    id="prebook-submit-btn"
                    type="submit"
                    className={styles.whatsappPremiumBtn}
                  >
                    <WhatsAppIcon size={20} color="#fff" />
                    Book Online &amp; Claim 20% Off
                  </button>
                </form>
                )}

                <p className={styles.secureNote}>
                  🔒 No payment now · Open daily 09:00–19:00 ·{' '}
                  <a href={PHONE_LINK} className={styles.inlinePhone}>
                    Call {PHONE_DISPLAY}
                  </a>
                </p>
                <p className={styles.bookingPrivacyNote}>
                  By requesting a booking you agree to our{' '}
                  <Link href="/privacy">Privacy Policy</Link>.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* ── Interactive treatment menu ────────────────────────────────── */}
        <section
          id="treatments"
          className={`section ${styles.treatments}`}
          aria-labelledby="treatments-heading"
        >
          <div className="container">
            <div className={`${styles.sectionHeader} reveal`}>
              <span className={styles.menuEyebrow}>The Waridi menu</span>
              <h2 id="treatments-heading">Find your moment of calm</h2>
              <div className="divider" />
              <p className={styles.sectionSub}>
                Browse our massages, spa packages, and beauty treatments. Choose an option to add it to your booking.
              </p>
            </div>

            <div className={styles.menuToolbar}>
              <div className={styles.categoryFilters} role="group" aria-label="Filter treatments">
                {serviceCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`${styles.categoryButton} ${activeCategory === category ? styles.categoryButtonActive : ''}`}
                    aria-pressed={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={styles.cartSummaryButton}
                onClick={() => setIsBookingOpen(true)}
                aria-label={`Open booking cart with ${cartItemCount} ${cartItemCount === 1 ? 'item' : 'items'}`}
              >
                <span className="material-icons" aria-hidden="true">shopping_bag</span>
                <span>{cartItemCount === 0 ? 'Your booking' : `${cartItemCount} ${cartItemCount === 1 ? 'item' : 'items'}`}</span>
                <strong>${cartTotal}</strong>
              </button>
            </div>

            <div className={styles.treatmentGrid}>
              {services
                .filter((service) => activeCategory === 'All' || service.category === activeCategory)
                .map((service) => {
                  const selectedOptionId = selectedOptions[service.id] ?? service.options[0].id
                  const selectedOption =
                    service.options.find((option) => option.id === selectedOptionId) ?? service.options[0]
                  return (
                <div
                  key={service.id}
                  className={`${styles.treatmentCard} ${styles.menuCard} reveal`}
                >
                  <span className={styles.treatmentTag}>{service.category}</span>
                  <h3 className={styles.treatmentTitle}>{service.name}</h3>
                  <p className={styles.treatmentDesc}>{service.description}</p>
                  <label className={styles.optionSelectLabel} htmlFor={`option-${service.id}`}>
                    Choose an option
                  </label>
                  <select
                    id={`option-${service.id}`}
                    className={styles.optionSelect}
                    value={selectedOption.id}
                    onChange={(event) =>
                      setSelectedOptions((options) => ({
                        ...options,
                        [service.id]: event.target.value,
                      }))
                    }
                  >
                    {service.options.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label} · {option.price == null ? 'Price on request' : `$${option.price} USD`}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className={styles.addToBookingButton}
                    onClick={() => addToCart(service, selectedOption)}
                  >
                    <span>Add to booking</span>
                    <strong>{selectedOption.price == null ? 'Confirm price' : `$${selectedOption.price}`}</strong>
                  </button>
                </div>
                  )
                })}
            </div>
            <p className={styles.menuPriceNote}>All prices are in USD. Hair braiding starts at $30; final pricing depends on style.</p>
          </div>
        </section>


        {/* ── Location Strip ────────────────────────────────────────────── */}
        <section className={`section-sm ${styles.locationStrip}`} aria-label="Location">
          <div className={`container ${styles.locationInner}`}>
            <div className={`${styles.locationText} reveal`}>
              <h2 className={styles.locationTitle}>Find Us at Game Fish Lounge</h2>
              <p className={styles.locationDesc}>
                Nestled right on the beachfront at the iconic Game Fish Lounge,
                Nungwi — one of Zanzibar&apos;s most sought-after coastal destinations.
              </p>
              <div className={styles.locationActions}>
                <a
                  id="directions-btn"
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  📍 Get Directions
                </a>
                <a
                  id="location-wa-btn"
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <WhatsAppIcon size={15} color="currentColor" /> Ask for Pickup
                </a>
                <a
                  id="location-call-btn"
                  href={PHONE_LINK}
                  className="btn-outline"
                >
                  <span className="material-icons" aria-hidden="true" style={{ fontSize: '16px' }}>phone</span>
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div className={`${styles.locationBadgeWrap} reveal`}>
              <div className={styles.locationBadge}>
                <Image
                  src="/logo-peach.jpeg"
                  alt="Waridi Wellness Spa"
                  width={84}
                  height={84}
                  className={styles.locationBadgeImg}
                  style={{ objectFit: 'contain' }}
                />
                <span className={styles.locationBadgeText}>Nungwi<br />Zanzibar</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <Image
            src="/logo-white.jpeg"
            alt="Waridi Wellness Spa"
            width={72}
            height={72}
            className={styles.footerLogo}
            style={{ objectFit: 'contain', width: 'auto', height: '64px' }}
          />
          <div className={styles.footerDivider} />
          <p className={styles.footerCopy}>
            Waridi Wellness Spa — Game Fish Lounge, Nungwi, Zanzibar
          </p>
          <div className={styles.footerLinks}>
            <a href={PHONE_LINK} id="footer-phone">{PHONE_DISPLAY}</a>
            <span>·</span>
            <a href="https://instagram.com/waridiwellness.spa" target="_blank" rel="noopener noreferrer" id="footer-instagram">Instagram</a>
            <span>·</span>
            <a href="https://tiktok.com/@waridiwellness" target="_blank" rel="noopener noreferrer" id="footer-tiktok">TikTok</a>
            <span>·</span>
            <Link href="/privacy" id="footer-privacy">Privacy Policy</Link>
          </div>
          <p className={styles.footerMicro}>© 2026 Waridi Wellness Spa. All rights reserved.</p>
        </div>
      </footer>

      <button
        id="sticky-wa-btn"
        type="button"
        className={styles.floatingBookingButton}
        onClick={() => setIsBookingOpen(true)}
        aria-label={`Open WhatsApp booking cart with ${cartItemCount} ${cartItemCount === 1 ? 'item' : 'items'}`}
      >
        <WhatsAppIcon size={21} color="#fff" />
        <span>Book on WhatsApp</span>
        {cartItemCount > 0 && <span className={styles.floatingCartCount}>{cartItemCount}</span>}
      </button>

      {isBookingOpen && (
        <dialog
          ref={bookingDialogRef}
          className={styles.bookingDialog}
          aria-labelledby="booking-dialog-title"
          onCancel={() => setIsBookingOpen(false)}
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsBookingOpen(false)
          }}
        >
          <div className={styles.bookingDialogContent}>
            <div className={styles.bookingDialogHeader}>
              <div>
                <span className={styles.menuEyebrow}>Your spa visit</span>
                <h2 id="booking-dialog-title">Your booking</h2>
                <p>Review your selections and send your request to us on WhatsApp.</p>
              </div>
              <button
                type="button"
                className={styles.closeDialogButton}
                onClick={() => setIsBookingOpen(false)}
                aria-label="Close booking dialog"
              >
                <span className="material-icons" aria-hidden="true">close</span>
              </button>
            </div>

            {cart.length === 0 ? (
              <div className={styles.emptyCart}>
                <span className="material-icons" aria-hidden="true">spa</span>
                <h3>Your booking is empty</h3>
                <p>Choose a massage, package, or beauty treatment from the menu to get started.</p>
                <button type="button" className={styles.addToBookingButton} onClick={goToMenu}>
                  Explore the menu
                </button>
              </div>
            ) : (
              <div className={styles.bookingLayout}>
                <div className={styles.cartItems} aria-label="Selected treatments">
                  {cart.map((item) => {
                    const service = services.find((entry) => entry.id === item.serviceId)
                    const option = service?.options.find((entry) => entry.id === item.optionId)
                    if (!service || !option) return null
                    return (
                      <div className={styles.cartItem} key={item.key}>
                        <div className={styles.cartItemInfo}>
                          <strong>{service.name}</strong>
                          <span>{option.label}</span>
                          <span>{option.price == null ? 'Price on request' : `$${option.price * item.quantity} USD`}</span>
                        </div>
                        <div className={styles.cartItemActions}>
                          <div className={styles.quantityControls} aria-label={`${service.name} quantity`}>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.key, -1)}
                              aria-label={`Remove one ${service.name}`}
                            >−</button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.key, 1)}
                              aria-label={`Add one ${service.name}`}
                            >+</button>
                          </div>
                          <button
                            type="button"
                            className={styles.removeCartItem}
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${service.name}${option.label ? ` (${option.label})` : ''} from booking`}
                          >
                            <span className="material-icons" aria-hidden="true">delete_outline</span>
                          </button>
                        </div>
                      </div>
                    )
                  })}
                  <div className={styles.cartTotalRow}>
                    <span>Estimated total</span>
                    <strong>{hasUnpricedItems ? `From $${cartTotal} USD` : `$${cartTotal} USD`}</strong>
                  </div>
                  {hasUnpricedItems && (
                    <p className={styles.priceConfirmationNote}>
                      We’ll confirm the price of selected options on WhatsApp.
                    </p>
                  )}
                  <button type="button" className={styles.addMoreButton} onClick={goToMenu}>
                    <span className="material-icons" aria-hidden="true">add</span>
                    Add another treatment
                  </button>
                </div>

                <form
                  className={styles.bookingForm}
                  onSubmit={(event) => {
                    event.preventDefault()
                    const formData = new FormData(event.currentTarget)
                    const name = String(formData.get('bookingName') ?? '').trim()
                    const date = String(formData.get('bookingDate') ?? '').trim()
                    const time = String(formData.get('bookingTime') ?? '').trim()
                    const location = String(formData.get('bookingLocation') ?? '').trim()
                    const notes = String(formData.get('bookingNotes') ?? '').trim()
                    const itemLines = cart.flatMap((item) => {
                      const service = services.find((entry) => entry.id === item.serviceId)
                      const option = service?.options.find((entry) => entry.id === item.optionId)
                      if (!service || !option) return []
                      const priceText = option.price == null
                        ? 'price to confirm'
                        : `$${option.price * item.quantity} USD`
                      return [`• ${service.name} — ${option.label} × ${item.quantity} (${priceText})`]
                    })
                    const message = [
                      'Hello Waridi Wellness Spa! I’d like to request a booking:',
                      '',
                      ...itemLines,
                      '',
                      `Estimated total: ${hasUnpricedItems ? `from $${cartTotal} USD (please confirm final price)` : `$${cartTotal} USD`}`,
                      `Name: ${name}`,
                      date ? `Preferred date: ${date}` : '',
                      time ? `Preferred time: ${time}` : '',
                      location ? `Hotel / location: ${location}` : '',
                      notes ? `Notes: ${notes}` : '',
                    ].filter(Boolean).join('\n')
                    const whatsappUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`
                    const whatsappWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
                    if (!whatsappWindow) window.location.assign(whatsappUrl)
                  }}
                >
                  <label className={styles.bookingField}>
                    <span>Your name *</span>
                    <input name="bookingName" autoComplete="name" required placeholder="Full name" />
                  </label>
                  <div className={styles.bookingDateTime}>
                    <label className={styles.bookingField}>
                      <span>Preferred date</span>
                      <input name="bookingDate" type="date" />
                    </label>
                    <label className={styles.bookingField}>
                      <span>Preferred time</span>
                      <input name="bookingTime" type="time" />
                    </label>
                  </div>
                  <label className={styles.bookingField}>
                    <span>Hotel or location</span>
                    <input name="bookingLocation" autoComplete="off" placeholder="Where are you staying?" />
                  </label>
                  <label className={styles.bookingField}>
                    <span>Anything we should know?</span>
                    <textarea name="bookingNotes" rows={2} placeholder="Optional notes or preferences" />
                  </label>
                  <button type="submit" className={styles.sendBookingButton}>
                    <WhatsAppIcon size={20} color="#fff" />
                    Send booking request
                  </button>
                  <p className={styles.bookingDisclaimer}>No payment is taken here. We’ll confirm availability with you on WhatsApp.</p>
                </form>
              </div>
            )}
          </div>
        </dialog>
      )}
    </>
  )
}
