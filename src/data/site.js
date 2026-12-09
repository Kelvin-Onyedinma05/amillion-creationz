export const BRAND = {
  name: 'Amillion Creationz',
  handle: '@amillion.creationz',
  instagram: 'https://www.instagram.com/amillion.creationz/',
  city: 'Jersey City, NJ 07305',
  deposit: 20,
  ticker:
    'JERSEY CITY, NJ 07305  •  $20 NON-REFUNDABLE DEPOSIT REQUIRED  •  NO CASH APP ACCEPTED  •  ',
}

export const LENGTHS = [
  { id: 'short', range: '0–2', label: 'Short', note: 'Everyday length. Easy to wear, easy to maintain.' },
  { id: 'medium', range: '3–4', label: 'Medium', note: 'A touch of length with room for accents.' },
  { id: 'long', range: '5–7', label: 'Long', note: 'Bold canvas for French, aura and detail work.' },
  { id: 'xlong', range: '8–10', label: 'X-Long', note: 'Full statement. Extended shaping, custom design.' },
]

export const SERVICES = [
  {
    slug: 'short-full-set',
    name: 'Short Full Set',
    length: 'Length 0–2',
    price: 65,
    duration: '1 hr 45 min',
    category: 'full-sets',
    tag: 'Short',
    desc: 'Clean cuticle prep, acrylic application, precise shaping and a glass-gloss gel top coat.',
    filters: ['short'],
  },
  {
    slug: 'medium-full-set',
    name: 'Medium Full Set',
    length: 'Length 3–4',
    price: 75,
    duration: '2 hr 15 min',
    category: 'full-sets',
    tag: 'Medium',
    desc: 'A little more length with full shaping and one or two simple accent nails.',
    filters: ['medium'],
  },
  {
    slug: 'long-full-set',
    name: 'Long Full Set',
    length: 'Length 5–7',
    price: 90,
    duration: '2 hr 30 min',
    category: 'full-sets',
    tag: 'Long',
    desc: 'Custom French, aura blends or detailed nail art on a longer, bolder canvas.',
    filters: ['long'],
  },
  {
    slug: 'xlong-full-set',
    name: 'X-Long Full Set',
    length: 'Length 8–10',
    price: 105,
    duration: '3 hr',
    category: 'full-sets',
    tag: 'X-Long',
    desc: 'Extended length with custom shaping and design. Full statement energy from the first nail.',
    filters: ['xlong'],
  },
  {
    slug: 'signature-3d-freestyle',
    name: 'Signature XL / 3D Charm Freestyle',
    length: 'Length 5–10',
    price: 115,
    duration: '3 hr 30 min',
    category: 'freestyle',
    tag: 'Freestyle',
    desc: '3D charms, rhinestones, junk nails and hand-painted art built around your inspiration.',
    filters: ['xlong', 'bling'],
  },
  {
    slug: 'acrylic-fill-in',
    name: 'Acrylic Fill-In',
    length: '2–3 weeks',
    price: 55,
    duration: '1 hr 30 min',
    category: 'refills',
    tag: 'Refill',
    desc: 'Same-set refill with a rebalanced apex and a fresh gel top coat.',
    filters: ['refill'],
  },
  {
    slug: 'soak-off-removal',
    name: 'Foreign / Acrylic Soak-Off Removal',
    length: 'Add-on',
    price: 20,
    priceStyle: 'plus',
    duration: '30 min',
    category: 'refills',
    tag: 'Removal',
    desc: 'Safe full removal of polish, gel or acrylic before a fresh set.',
    bookable: false,
    filters: ['refill'],
  },
  {
    slug: 'squeeze-in',
    name: 'Early / Late / Sunday Squeeze-In',
    length: 'Add-on',
    price: 10,
    priceStyle: 'plus',
    duration: 'Outside hours',
    category: 'refills',
    tag: 'Squeeze-In',
    desc: 'For appointments outside standard studio hours or a Sunday slot.',
    bookable: false,
    filters: ['refill'],
  },
]

export const SERVICE_TABS = [
  { id: 'all', label: 'All Services' },
  { id: 'full-sets', label: 'Full Sets' },
  { id: 'freestyle', label: 'Freestyle & 3D Art' },
  { id: 'refills', label: 'Refills & Removals' },
]

export const ADDONS = [
  {
    id: 'removal',
    name: 'Acrylic Soak-Off Removal',
    price: 20,
    desc: 'Foreign or acrylic product soaked off safely before your fresh set.',
  },
  {
    id: 'squeeze',
    name: 'Early / Late / Sunday Squeeze-In',
    price: 10,
    desc: 'Add this if your slot falls outside standard studio hours.',
  },
]

export const BOOKABLE = SERVICES.filter((s) => s.bookable !== false)

export const LOOKBOOK = [
  {
    id: 'x',
    type: 'video',
    src: '/media/set1.mp4',
    poster: '/media/look1.jpg',
    title: 'XL Freestyle + 3D Charms',
    meta: 'Milky chrome base, sculpted pearls',
    filters: ['xlong', 'bling'],
    service: 'signature-3d-freestyle',
  },
  {
    id: 'b',
    type: 'video',
    src: '/media/set2.mp4',
    poster: '/media/look2.jpg',
    title: 'Custom Bling Set',
    meta: 'Full crystal coverage, silver chrome',
    filters: ['bling'],
    service: 'signature-3d-freestyle',
  },
  {
    id: 'l',
    type: 'video',
    src: '/media/set3.mp4',
    poster: '/media/look3.jpg',
    title: 'Long Acrylics',
    meta: 'Clean smile line, glass finish',
    filters: ['long'],
    service: 'long-full-set',
  },
  {
    id: 'h',
    type: 'video',
    src: '/media/set4.mp4',
    poster: '/media/look4.jpg',
    title: 'Hand-Painted Art',
    meta: 'Fine line florals, ice blue swirls',
    filters: ['xlong'],
    service: 'signature-3d-freestyle',
  },
  {
    id: 'f',
    type: 'video',
    src: '/media/set5.mp4',
    poster: '/media/look5.jpg',
    title: 'Glazed Aura French',
    meta: 'Soft aura centre, crisp white tip',
    filters: ['french'],
    service: 'long-full-set',
  },
  {
    id: 'c1',
    type: 'photo',
    poster: '/media/look6.jpg',
    title: 'Pearl Glaze',
    meta: 'Chrome glaze over sheer pink',
    filters: ['xlong', 'bling'],
    service: 'signature-3d-freestyle',
  },
  {
    id: 'c2',
    type: 'photo',
    poster: '/media/look9.jpg',
    title: 'Crystal Coffin',
    meta: 'Rhinestone ombré tips',
    filters: ['bling', 'xlong'],
    service: 'signature-3d-freestyle',
  },
  {
    id: 'c3',
    type: 'photo',
    poster: '/media/look10.jpg',
    title: 'Fine Line Floral',
    meta: 'Length 3–4, clean cuticle prep',
    filters: [],
    service: 'medium-full-set',
  },
  {
    id: 'c4',
    type: 'photo',
    poster: '/media/look8.jpg',
    title: 'Sculpted X-Long',
    meta: 'High apex, custom shaping',
    filters: ['xlong'],
    service: 'xlong-full-set',
  },
  {
    id: 'c5',
    type: 'photo',
    poster: '/media/look7.jpg',
    title: 'Soft Aura Set',
    meta: 'Blurred pink centre, chrome top',
    filters: ['french'],
    service: 'long-full-set',
  },
]

export const LOOK_TABS = [
  { id: 'all', label: 'All Sets' },
  { id: 'xlong', label: 'X-Long & XL' },
  { id: 'bling', label: '3D Charms & Bling' },
  { id: 'french', label: 'French & Aura' },
]

export const FEATURED_REELS = [
  { src: '/media/set1.mp4', poster: '/media/look1.jpg', tag: 'XL Freestyle + 3D Charms' },
  { src: '/media/set2.mp4', poster: '/media/look2.jpg', tag: 'Custom Bling Set' },
  { src: '/media/set3.mp4', poster: '/media/look3.jpg', tag: 'Long Acrylics' },
  { src: '/media/set4.mp4', poster: '/media/look4.jpg', tag: 'Hand-Painted Art' },
]

export const HOURS = [
  { days: 'Monday – Wednesday', time: '10:00 AM – 9:00 PM' },
  { days: 'Thursday – Saturday', time: '10:00 AM – 7:00 PM' },
  { days: 'Sunday', time: 'Closed', closed: true },
]

export const CLOSE_TIMES = [
  // 0 = Sunday
  null,
  { open: 10, close: 21 },
  { open: 10, close: 21 },
  { open: 10, close: 21 },
  { open: 10, close: 19 },
  { open: 10, close: 19 },
  { open: 10, close: 19 },
]

export const money = (n) => `$${n}`
export const serviceHref = (slug) => (slug ? `/book?service=${slug}` : '/book')
