export type ServiceOption = {
  id: string
  label: string
  price: number | null
}

export type SpaService = {
  id: string
  name: string
  category: string
  description: string
  options: ServiceOption[]
}

export const services: SpaService[] = [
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
