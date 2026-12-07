/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  profile.ts — the single source of truth for the whole site AND the CV.
 *
 *  Edit things here and both the portfolio (index.html) and the standardised
 *  CV (cv.html + the exported PDF / JSON Resume) update together.
 *
 *  Dates are 'YYYY-MM' strings. Use 'now' for things that are still ongoing.
 *  Anything marked `cv: false` only shows on the website, not on the CV.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type YM = string; // 'YYYY-MM' or 'now'

export interface Place {
  name: string;
  lat: number;
  lng: number;
  /** true when the pin is only roughly right (e.g. country-level). */
  approx?: boolean;
}

export interface Link {
  label: string;
  url: string;
  icon: IconName;
}

export type IconName =
  | 'mail' | 'itch' | 'shop' | 'cv' | 'pin' | 'trophy' | 'cap' | 'box'
  | 'pad' | 'rocket' | 'leaf' | 'pan' | 'code' | 'plane' | 'flag' | 'globe';

export const profile = {
  name: 'Jiaqi Zhao',
  handle: 'givilamer2',
  /** Short line under the name on the CV. */
  label: 'Business Information Technology student · Founder of Quality Builds',
  /** The little card in the hero. Keep it plain. */
  heroLines: [
    'business IT student, small online shop owner,',
    'and slowly-but-surely game dev',
  ],
  heroSub: 'from Singapore, studying in Enschede',
  location: { city: 'Enschede', country: 'Netherlands', countryCode: 'NL' },
  nationality: 'Singaporean',
  email: 'givilamer2@gmail.com',
  phone: '+31 6 57237881',
  /** Phone only goes on the CV unless you flip this. */
  showPhoneOnWebsite: false,
  photo: '/img/me.jpg',
  website: '', // e.g. 'https://jiaqi.dev' once deployed — used in the CV header

  links: [
    { label: 'Email', url: 'mailto:givilamer2@gmail.com', icon: 'mail' },
    { label: 'itch.io', url: 'https://givilamer2.itch.io', icon: 'itch' },
    { label: 'Quality Builds on Shopee', url: 'https://shopee.sg/qualitybuilds', icon: 'shop' },
    { label: 'CV', url: '/cv.html', icon: 'cv' },
  ] as Link[],

  about: [
    "Hi, I'm Jiaqi. I grew up in Singapore and I'm now doing a Business Information Technology bachelor at the University of Twente — a mix of computer science and business management.",
    "Since 2021 I've been running Quality Builds, a small shop selling mechanical keyboards and PC peripherals on Shopee Singapore. It started as a side thing and ended up paying my tuition here.",
    "Outside of that I'm usually working on a game, trying a new recipe (one a week, the kitchen keeps growing), or planning the next trip.",
  ],

  /** Used as the profile paragraph at the top of the CV. */
  cvSummary:
    'Business Information Technology student at the University of Twente (GPA 8.0/10). Since 2021 I have run Quality Builds, an online store for computer peripherals in Singapore, handling sourcing, supplier negotiation, marketing, customer service, accounting and logistics myself. On the technical side I mostly work on backends (Java, PostgreSQL) and write scripts to automate repetitive work; I build games in Unity and Godot in my spare time.',
};

/* ─────────────────────────────── EDUCATION ─────────────────────────────── */

export interface Education {
  id: string;
  school: string;
  short: string;
  degree: string;
  area?: string;
  url?: string;
  start: YM;
  end: YM;
  expected?: string;
  score?: string;
  place: Place;
  notes: string[];
  cv?: boolean;
}

export const education: Education[] = [
  {
    id: 'utwente',
    school: 'University of Twente',
    short: 'UTwente',
    degree: 'BSc Business Information Technology',
    area: 'Computer science & business management',
    url: 'https://www.utwente.nl/en/education/bachelor/programmes/business-information-technology/',
    start: '2024-09',
    end: 'now',
    expected: 'Expected graduation: late 2027',
    score: 'Current GPA 8.0 / 10',
    place: { name: 'Enschede, Netherlands', lat: 52.2389, lng: 6.8566 },
    notes: [
      'Hybrid degree combining computer science and business management.',
      'Won the Best Student Website Project award in Module 4 (backend: Java + PostgreSQL).',
    ],
  },
  {
    id: 'sutd',
    school: 'Singapore University of Technology and Design',
    short: 'SUTD',
    degree: 'STEP — SUTD Technology Entrepreneurship Programme',
    area: 'Integrated bachelor + MSc Technology Entrepreneurship track (scholarship)',
    url: 'https://www.sutd.edu.sg/education/undergraduate/special-programmes/step/overview/',
    start: '2021-09',
    end: '2022-09',
    place: { name: 'Singapore', lat: 1.3404, lng: 103.9625 },
    notes: [
      'Completed one year of a competitive entrepreneurship programme tied to a masters track, then left to study overseas.',
      'Took part in Global Game Jam Singapore 2022 and SUTD cultural exchange trips (FACT).',
    ],
  },
  {
    id: 'pjc',
    school: 'Pioneer Junior College',
    short: 'PJC',
    degree: 'GCE A-Levels',
    start: '2016-01',
    end: '2018-12',
    place: { name: 'Singapore', lat: 1.3443, lng: 103.7272 },
    notes: [
      'Symphonic Band (2016–2018), band secretary in 2017 and 2018.',
      'Represented the school in the National Coding Championships and maths olympiads.',
    ],
  },
];

/* ─────────────────────────────── WORK ─────────────────────────────── */

export interface Work {
  id: string;
  role: string;
  org: string;
  url?: string;
  start: YM;
  end: YM;
  place: Place;
  summary: string;
  highlights: string[];
  tag?: string;
  /** Short text shown on the journey timeline bar. */
  tagline?: string;
}

export const work: Work[] = [
  {
    id: 'qualitybuilds',
    role: 'Founder',
    org: 'Quality Builds',
    url: 'https://shopee.sg/qualitybuilds',
    start: '2021-04',
    end: 'now',
    place: { name: 'Singapore', lat: 1.3521, lng: 103.8198 },
    tag: 'E-COMMERCE',
    tagline: 'keyboards & PC peripherals on Shopee SG',
    summary:
      'Online store (sole proprietorship) selling mechanical keyboards, computer parts and peripherals in Singapore. It pays for my tuition in the Netherlands.',
    highlights: [
      'Run the whole business: sourcing, supplier scouting and negotiation, pricing, accounting and customer service.',
      'Design the product ads and listing images myself, and handle keyword / search optimisation on Shopee.',
      'Official Keychron dealer in Singapore; also carry Akko. Best-selling listing has 3,000+ sales; shop rating 4.9/5.',
      'Moved day-to-day fulfilment to a third-party logistics (3PL) provider in Singapore so the shop keeps running while I study abroad.',
    ],
  },
];

/* ─────────────────────────────── PROJECTS ─────────────────────────────── */

export interface Project {
  id: string;
  name: string;
  start: YM;
  end: YM;
  tag: string;
  description: string;
  highlights?: string[];
  url?: string;
  cv?: boolean;
}

export const projects: Project[] = [
  {
    id: 'website-module4',
    name: 'UTwente Module 4 website project',
    start: '2026-02',
    end: '2026-04',
    tag: 'WEB',
    description: 'Team web application built during the 4th module of the BIT bachelor. I was in charge of the backend.',
    highlights: [
      'Backend in Java (Tomcat) with a PostgreSQL database; frontend in HTML/CSS/JS and Vue.js.',
      'Won the Best Student Website Project award; I was named the most impactful team member.',
    ],
  },
  {
    id: 'gamedev',
    name: 'Game development (hobby)',
    start: '2022-01',
    end: 'now',
    tag: 'GAMES',
    description: 'Making small games in Unity and Godot. A few projects are in progress — see the games section.',
    cv: false,
  },
  {
    id: 'ggj2022',
    name: 'Snowball Brawl — Global Game Jam Singapore 2022',
    start: '2022-01',
    end: '2022-02',
    tag: 'JAM',
    description: 'A 1v1 local snowball fight made in a weekend at Global Game Jam Singapore.',
    url: 'https://givilamer2.itch.io/snowball-brawl',
  },
];

/* ─────────────────────────────── GAMES ─────────────────────────────── */
/*  `thumb` picks one of the procedurally drawn pixel thumbnails
 *  ('snow' | 'forest' | 'cave' | 'sea' | 'desert'), or set `image` to a real
 *  screenshot path in /public (e.g. '/img/games/my-game.png').            */

export interface Game {
  id: string;
  title: string;
  status: 'released' | 'in progress' | 'prototype';
  year: string;
  engine: string;
  blurb: string;
  url?: string;
  thumb: 'snow' | 'forest' | 'cave' | 'sea' | 'desert';
  image?: string;
}

export const games: Game[] = [
  {
    id: 'snowball-brawl',
    title: 'Snowball Brawl',
    status: 'released',
    year: '2022',
    engine: 'Unity',
    blurb: 'A 1v1 snowball fight made in 48 hours at Global Game Jam Singapore 2022.',
    url: 'https://givilamer2.itch.io/snowball-brawl',
    thumb: 'snow',
  },
  {
    // TODO: replace with the real name / screenshot of your current project
    id: 'wip-1',
    title: 'Untitled RPG',
    status: 'in progress',
    year: '2026',
    engine: 'Godot',
    blurb: 'A small tactics-flavoured RPG. Still mostly systems and placeholder art.',
    thumb: 'forest',
  },
  {
    // TODO: replace with the real name / screenshot
    id: 'wip-2',
    title: 'Untitled dungeon game',
    status: 'prototype',
    year: '2026',
    engine: 'Godot',
    blurb: 'Prototype for a short dungeon crawler. Mostly an excuse to practise pixel art.',
    thumb: 'cave',
  },
];

/* ─────────────────────────────── TRAVEL ─────────────────────────────── */
/*  Each trip shows on the map and on the journey timeline.
 *  For multi-stop trips, list the stops in order — a route gets drawn.     */

export interface Trip {
  id: string;
  title: string;
  code?: string;
  start: YM;
  end?: YM;
  kind: 'exchange' | 'volunteering' | 'training' | 'backpacking';
  short: string; // 2-3 letter label used on the timeline
  description: string;
  stops: Place[];
  cv?: boolean; // shows under "Volunteering & exchanges" on the CV
}

export const trips: Trip[] = [
  {
    id: 'fact-thailand-2021',
    title: 'Cultural exchange — Thailand',
    code: 'FACTAY21 SSW × MUIC',
    start: '2021-08',
    kind: 'exchange',
    short: 'TH',
    description: 'SUTD Freshmore Asian Cross-curricular Trip (FACT) for the Science for a Sustainable World course, hosted by Mahidol University International College.',
    stops: [{ name: 'Salaya (Bangkok), Thailand', lat: 13.7934, lng: 100.3225 }],
    cv: true,
  },
  {
    id: 'yep-vietnam-2023',
    title: 'Volunteering trip — Vietnam',
    code: 'Youth Expedition Project (YEP)',
    start: '2023-01',
    kind: 'volunteering',
    short: 'VN',
    description: 'Youth Expedition Project volunteering trip to Vietnam.',
    // TODO: set the exact town if you want — this pin is country-level
    stops: [{ name: 'Vietnam', lat: 16.05, lng: 108.2, approx: true }],
    cv: true,
  },
  {
    id: 'manali-2023',
    title: 'Mountaineering training — India',
    start: '2023-05',
    kind: 'training',
    short: 'IN',
    description: 'Mountaineering training in Manali, Himachal Pradesh, up in the Himalayas.',
    stops: [{ name: 'Manali, Himachal Pradesh, India', lat: 32.2432, lng: 77.1892 }],
    cv: true,
  },
  {
    id: 'fact-indonesia-2023',
    title: 'Cultural exchange — Indonesia',
    code: 'DTI × UPM FACT 2023',
    start: '2023-07',
    kind: 'exchange',
    short: 'ID',
    description: 'SUTD Freshmore Asian Cross-curricular Trip (FACT) tied to the Design Thinking and Innovation course.',
    // TODO: set the exact city — this pin is approximate
    stops: [{ name: 'Indonesia (Jakarta area)', lat: -6.2, lng: 106.82, approx: true }],
    cv: true,
  },
  {
    id: 'europe-2024',
    title: 'Solo backpacking — Europe',
    start: '2024-04',
    kind: 'backpacking',
    short: 'EU',
    description:
      'Backpacked solo from the Netherlands up to Norway, then back down to Rome and Greece. Partly to scout universities — I started at Twente that September.',
    // Add any in-between stops you like; they get drawn in order.
    stops: [
      { name: 'Netherlands', lat: 52.3676, lng: 4.9041 },
      { name: 'Norway', lat: 59.9139, lng: 10.7522 },
      { name: 'Rome, Italy', lat: 41.9028, lng: 12.4964 },
      { name: 'Greece', lat: 37.9838, lng: 23.7275 },
    ],
  },
];

/** Places that aren't trips but belong on the map. */
export const homes: { name: string; note: string; place: Place; from: YM; to: YM }[] = [
  { name: 'Singapore', note: 'Home', place: { name: 'Singapore', lat: 1.3521, lng: 103.8198 }, from: '1999-05', to: '2024-08' },
  { name: 'Enschede', note: 'Studying at UTwente', place: { name: 'Enschede, Netherlands', lat: 52.2215, lng: 6.8937 }, from: '2024-09', to: 'now' },
];

/** Shaded band on the journey timeline. */
export const gapYears = { start: '2022-09', end: '2024-09', label: 'gap years · lots of travel' };

/* ─────────────────────────────── AWARDS ─────────────────────────────── */
/*  Only things actually won. `cert` points to a scan in /public/img/certs. */

export interface Award {
  id: string;
  title: string;
  result: string;
  awarder: string;
  date: YM;
  summary: string;
  cert?: string;
}

export const awards: Award[] = [
  {
    id: 'best-website-2026',
    title: 'Best Student Website Project',
    result: 'Winner · most impactful member',
    awarder: 'University of Twente',
    date: '2026-04',
    summary: 'Best project award for the Module 4 web app. I built the backend (Java + PostgreSQL).',
  },
  {
    id: 'edubadge-2026',
    title: 'Entrepreneurial Experience Edubadge',
    result: 'Awarded',
    awarder: 'University of Twente',
    date: '2026-06',
    summary: 'For opportunity exploration, business modelling, validation and pitching.',
  },
  {
    id: 'ncc-2018',
    title: 'National Coding Championships',
    result: '1st team placing (local event) · finalist',
    awarder: 'NUS, Singapore',
    date: '2018-03',
    summary: 'Python competition to program the best fighting AI.',
    cert: '/img/certs/national-coding-championship-2018.jpg',
  },
  {
    id: 'smo-2018',
    title: 'Singapore Mathematical Olympiad',
    result: 'Honourable Mention (Open Section)',
    awarder: 'Singapore Mathematical Society',
    date: '2018', // month unknown
    summary: 'Open section of the national maths olympiad.',
    cert: '/img/certs/smo-honourable-mention-2018.jpg',
  },
  {
    id: 'amc-2018',
    title: 'Australian Mathematics Competition',
    result: 'Credit (Senior Division)',
    awarder: 'Australian Mathematics Trust',
    date: '2018', // month unknown
    summary: 'Year 12, senior division.',
    cert: '/img/certs/amc-credit-2018.jpg',
  },
];

/** Small print under the awards — things taken part in. Website only. */
export const alsoTookPartIn = [
  'National Olympiad in Informatics (2018)',
  'WBAS Youth Band Festival (2016)',
  'St Luke’s Hospital advanced volunteer training (2017)',
];

/* ─────────────────────────────── SKILLS ─────────────────────────────── */

export interface Skill {
  name: string;
  level: 1 | 2 | 3 | 4 | 5;
  keywords: string[];
}

export const skills: Skill[] = [
  {
    name: 'E-commerce & retail',
    level: 5,
    keywords: ['Business strategy', 'Sourcing', 'Negotiation', 'Marketing & ad design', 'SEO / keyword optimisation', 'Social media', 'Accounting', 'Retail logistics', 'Cost optimisation'],
  },
  {
    name: 'Web development',
    level: 4,
    keywords: ['Java', 'Tomcat', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript', 'Vue.js', 'Agile / Scrum'],
  },
  {
    name: 'Tools & automation',
    level: 4,
    keywords: ['Excel & Power Query', 'Python', 'PowerShell / CMD scripting', 'Web scraping', 'Building & repairing PCs'],
  },
  {
    name: 'Game development',
    level: 2,
    keywords: ['Unity', 'Godot', 'Pixel art'],
  },
];

export const languages = [
  { language: 'English', fluency: 'Native / bilingual', level: 5 },
  { language: 'Chinese (Mandarin)', fluency: 'Intermediate', level: 3 },
  { language: 'Dutch', fluency: 'Beginner (A1)', level: 1 },
];

/* ─────────────────────────────── INTERESTS ─────────────────────────────── */

/** `cv` is the plainer wording used on the CV. */
export const interests: { name: string; icon: IconName; text: string; cv: string }[] = [
  { name: 'Games', icon: 'pad', text: 'Tactics stuff — MOBA, RTS, RPGs and board games. Reached Immortal (top rank) in Dota 2, which mostly taught me patience.', cv: 'Strategy games (MOBA, RTS, RPG, board games); reached Immortal rank in Dota 2.' },
  { name: 'Space', icon: 'rocket', text: 'Would like to help with the self-sustaining-habitat side of things one day — on the Moon, Mars, or in orbit.', cv: 'Space exploration, particularly self-sustaining habitats.' },
  { name: 'Nature', icon: 'leaf', text: 'Happiest outdoors, especially around animals. Interested in renewables and in documenting nature before it changes.', cv: 'Nature, animals and renewable energy.' },
  { name: 'Cooking', icon: 'pan', text: 'One new recipe every week. The spice shelf is getting out of hand.', cv: 'Cooking — a new recipe every week.' },
];

/* ─────────────────────────────── SHOP ─────────────────────────────── */
/*  Listings shown in the Quality Builds section. Images are crops of the
 *  real Shopee listings in /public/img/shop.                               */

export interface Product {
  title: string;
  price: number;
  rating: number;
  sold: number;
  soldLabel?: string;
  img: string;
  soldOut?: boolean;
}

export const shop = {
  name: 'Quality Builds',
  url: 'https://shopee.sg/qualitybuilds',
  since: '2021-04',
  rating: 4.9,
  brands: ['Keychron (official dealer)', 'Akko'],
  products: [
    { title: 'Keychron K Pro / K2 / K4 / K6 / K8 / K10', price: 138.99, rating: 4.9, sold: 3000, soldLabel: '3k+', img: '/img/shop/keychron-k-series.jpg', soldOut: true },
    { title: 'Akko CS Switches (45 pcs)', price: 12.99, rating: 4.9, sold: 1000, soldLabel: '1k+', img: '/img/shop/akko-switches.jpg' },
    { title: 'Keychron K1 / K3 / K5 / K7 Low Profile', price: 168.99, rating: 4.9, sold: 761, img: '/img/shop/keychron-low-profile.jpg' },
    { title: 'Keychron Palmrest — Resin / Wood', price: 44.99, rating: 4.8, sold: 680, img: '/img/shop/keychron-palmrest.jpg' },
    { title: 'Keychron C1 / C2 / Pro Wired', price: 78.99, rating: 4.9, sold: 506, img: '/img/shop/keychron-c1c2.jpg', soldOut: true },
    { title: 'Keychron Q1 / Q2 / Q5 / Q6 Knob', price: 198.99, rating: 4.9, sold: 397, img: '/img/shop/keychron-q-series.jpg' },
    { title: 'Keychron Keycaps — OEM / XDA / OSA / Cherry', price: 28.99, rating: 5.0, sold: 243, img: '/img/shop/keychron-keycaps.jpg' },
    { title: 'Keychron Switches — Gateron K Pro', price: 12.99, rating: 4.9, sold: 193, img: '/img/shop/keychron-switches.jpg' },
    { title: 'Keychron V1 / V5 Knob QMK', price: 108.99, rating: 5.0, sold: 189, img: '/img/shop/keychron-v1v5.jpg' },
    { title: 'Keychron Carrying Case', price: 38.9, rating: 4.9, sold: 175, img: '/img/shop/keychron-case.jpg', soldOut: true },
    { title: 'Akko MOD008 / Alice ACR Pro Barebones', price: 219.0, rating: 5.0, sold: 118, img: '/img/shop/akko-mod008.jpg' },
    { title: 'Keychron Barebones Kit V1 / V5 / Q1 / Q2', price: 118.99, rating: 4.9, sold: 99, img: '/img/shop/keychron-barebones.jpg' },
    { title: 'Akko Keycaps Set (158 keys)', price: 48.99, rating: 4.9, sold: 82, img: '/img/shop/akko-keycaps.jpg' },
    { title: 'Akko 3084S Shine-Through 75%', price: 129.0, rating: 4.9, sold: 48, img: '/img/shop/akko-3084s.jpg' },
    { title: 'Akko Wired 3087 / 3096 / 3098 / 3108', price: 89.0, rating: 4.9, sold: 43, img: '/img/shop/akko-wired.jpg' },
    { title: 'Akko Wireless 3068B+ / 3098B / 5075B', price: 129.0, rating: 5.0, sold: 33, img: '/img/shop/akko-wireless.jpg' },
    { title: 'Akko Acrylic ACR 59 / 61 / 87 / 98', price: 138.99, rating: 5.0, sold: 14, img: '/img/shop/akko-acrylic.jpg' },
    { title: 'Keychron M1 Wired Mouse', price: 48.99, rating: 5.0, sold: 10, img: '/img/shop/keychron-m1.jpg' },
    { title: 'Keychron KLube 105 / 205', price: 12.99, rating: 4.9, sold: 0, soldLabel: '—', img: '/img/shop/keychron-klube.jpg' },
    { title: 'Keychron Q1 Brass Plate', price: 50.0, rating: 4.9, sold: 0, soldLabel: '—', img: '/img/shop/keychron-q1-plate.jpg' },
  ] as Product[],
};
