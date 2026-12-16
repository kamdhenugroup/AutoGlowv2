/**
 * AutoGlow packages, shown on the home page and on service pages. The packages themselves live at
 * /packages (landing pages served outside this app); keep these prices in step with them.
 */
export type Package = {slug: string; level: string; name: string; price: string; warranty: string; benefit: string; includes: string[]}

export const PACKAGES: Package[] = [
  {
    slug: 'insta-shine',
    level: 'Essential',
    name: 'Insta Shine Car Care',
    price: '₹4,999',
    warranty: '',
    benefit: 'A full wash, two-stage polish and Insta Coat for a clean, glossy car inside and out.',
    includes: ['Car wash', 'Interior deep cleaning', 'Cut and gloss polish', 'Insta Coat'],
  },
  {
    slug: 'complete-detailing',
    level: 'Essential',
    name: 'Complete Detailing & Paint Protection',
    price: '₹9,999',
    warranty: '2 years',
    benefit: 'Everything in Insta Shine, plus a paint protection coating with a 2-year warranty.',
    includes: ['Everything in Insta Shine', 'Paint protection coating'],
  },
  {
    slug: 'ceramic-coating',
    level: 'Plus',
    name: 'Ceramic Coating Protection',
    price: '₹12,999',
    warranty: 'Up to 5 years',
    benefit: 'A hard, glossy coating on the body, glass, rims and interior. Water slides off and the car stays easier to clean.',
    includes: ['Full-body ceramic coating', 'Interior coating', 'Glass coating', 'Rim and trim coating'],
  },
  {
    slug: 'window-tinting',
    level: 'Plus',
    name: 'Premium Window Tinting',
    price: '₹14,999',
    warranty: '5 years',
    benefit: 'Premium window film for privacy and less glare, fitted with a 5-year warranty.',
    includes: ['Premium window tinting', 'One-hand polishing', 'Car wash'],
  },
  {
    slug: 'graphene-coating',
    level: 'Plus',
    name: 'Graphene Paint Protection',
    price: '₹14,999',
    warranty: 'Up to 5 years',
    benefit: 'Graphene coating on the body, glass, windshield and interior, with a 2, 3 or 5-year warranty.',
    includes: ['Full-body graphene coating', 'Interior coating', 'Glass and windshield coating'],
  },
  {
    slug: 'luxury-express-service',
    level: 'Premium',
    name: 'Luxury Car Express Service',
    price: '₹34,999',
    warranty: '',
    benefit:
      'A full routine service for luxury cars: oils, filters, fluids and a full car scan, finished with a polish and an interior detail.',
    includes: ['Oil and filter changes', 'Full car scanning', 'Car polishing', 'Interior detailing'],
  },
  {
    slug: 'vinyl-wrap',
    level: 'Premium',
    name: 'Vinyl Wrap Styling',
    price: '₹39,999',
    warranty: '',
    benefit: 'A new colour or finish with a vinyl wrap, applied over a freshly polished surface.',
    includes: ['Vinyl wrap application', 'Polishing', 'Car wash'],
  },
  {
    slug: 'ppf',
    level: 'Elite',
    name: 'Paint Protection Film (PPF)',
    price: '₹74,999',
    warranty: 'Up to 10 years',
    benefit: 'An invisible shield against stone chips and scratches.',
    includes: ['PPF application', 'Paint protection coating', 'Glass, rim and interior protection'],
  },
  {
    slug: 'colour-ppf',
    level: 'Elite',
    name: 'Colour PPF Protection',
    price: '₹99,999',
    warranty: '5 years',
    benefit: 'A new colour and paint protection in one film, with a 5-year warranty.',
    includes: ['Colour PPF application', 'Paint protection coating', 'Glass, rim and interior coating'],
  },
  {
    slug: 'supreme',
    level: 'Supreme',
    name: 'Flagship SUV PPF Experience',
    price: '₹1,24,999',
    warranty: '8 years PPF',
    benefit: 'Dual-tone colour PPF, tint, coatings and years of aftercare, for SUVs. Our signature package.',
    includes: ['Dual-tone colour PPF', 'Premium window tinting', 'Coatings and aftercare'],
  },
]

export const LEVELS = [
  {key: 'essential', name: 'Essential', blurb: 'Everyday care and detailing'},
  {key: 'plus', name: 'Plus', blurb: 'Enhanced surface protection'},
  {key: 'premium', name: 'Premium', blurb: 'Premium care and styling'},
  {key: 'elite', name: 'Elite', blurb: 'Advanced paint protection film'},
  {key: 'supreme', name: 'Supreme', blurb: 'Our flagship SUV experience'},
] as const

/** Which packages a service page offers, by service slug. */
export const SERVICE_PACKAGES: Record<string, string[]> = {
  'paint-protection-film': ['ppf', 'colour-ppf', 'supreme'],
  'window-tint': ['window-tinting'],
  'interior-protection': ['complete-detailing', 'ceramic-coating', 'graphene-coating'],
  'exterior-protection': ['complete-detailing', 'ceramic-coating', 'graphene-coating'],
  'ceramic-coating': ['ceramic-coating', 'graphene-coating', 'complete-detailing'],
  'graphene-coating': ['graphene-coating', 'ceramic-coating'],
  'vehicle-wrapping': ['vinyl-wrap', 'colour-ppf'],
  'paint-correction': ['insta-shine', 'complete-detailing'],
  'detailing-and-polishing': ['insta-shine', 'complete-detailing', 'luxury-express-service'],
  'car-modification': ['vinyl-wrap', 'colour-ppf'],
}

/** Smart denting and painting prices, shown on the denting service page. */
export const DENTING = [
  ['Minor denting', '₹1,499'],
  ['Medium denting', '₹3,999'],
  ['Major denting', '₹7,999'],
  ['Denting and painting, per panel', '₹3,999'],
] as const

export const packagesFor = (serviceSlug: string) =>
  (SERVICE_PACKAGES[serviceSlug] ?? []).map((s) => PACKAGES.find((p) => p.slug === s)).filter((p): p is Package => !!p)

export const fromPrice = (level: string) => PACKAGES.find((p) => p.level === level)?.price ?? ''
