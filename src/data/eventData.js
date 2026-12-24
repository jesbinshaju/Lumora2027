/**
 * LUMORA 2.0 (2027) — SINGLE SOURCE OF TRUTH
 * -----------------------------------------
 * Content team: Edit only this file to update dates, Devfolio link,
 * tracks, schedule, prize pool, sponsors, FAQs, and organizer contacts.
 * Items marked [UPDATE] are placeholders until 2027 details are locked.
 */

export const EVENT = {
  name: 'LUMORA',
  edition: '2.0',
  year: '2027',
  motto: 'Design the Unseen',
  eyebrow: '2027 Edition · Coming Soon',
  organizer: 'GDG on Campus MACE',
  venue: 'Mar Athanasius College of Engineering, Kothamangalam',
  dateLabel: 'Early 2027 · Dates TBA', // [UPDATE] e.g. 'Feb 6–7, 2027'
  format: 'Two-day UI/UX & Product Design Hackathon',
  teamSize: '1–3 members',
  fee: 'Free entry',
  // [UPDATE] Replace with your live 2027 Devfolio hackathon URL
  devfolioUrl: 'https://devfolio.co/',
  devfolioSlug: 'lumora-2', // [UPDATE] e.g. 'lumora-2027'
  registrationsOpen: false, // [UPDATE] Flip to true when Devfolio opens
  instagramUrl: 'https://instagram.com/', // [UPDATE]
  linkedinUrl: 'https://linkedin.com/', // [UPDATE]
  email: 'lumora@example.edu', // [UPDATE]
};

export const ABOUT = {
  paragraphs: [
    'LUMORA started in early 2026 as a two-day, design-first hackathon by GDG on Campus MACE — skipping boilerplate code sprints so teams could go deep on research, interface craft, visual storytelling, and working prototypes.',
    'In 2027, LUMORA 2.0 returns. Figma, Framer, Penpot, or code — bring your workflow and spend 48 hours turning a messy real-world problem into something clear.',
  ],
  quickFacts: [
    { label: 'Duration', value: '2 Days' },
    { label: 'Team Size', value: '1–3' },
    { label: 'Last Edition', value: 'Jan 31, 2026' },
    { label: 'Platform', value: 'Devfolio' },
  ],
};

export const HIGHLIGHTS = [
  {
    index: '01',
    title: 'Design-First Judging',
    description:
      'Scored on problem framing, usability, visual hierarchy, accessibility, and interactive prototyping — not backend complexity.',
  },
  {
    index: '02',
    title: 'Live Mentor Rounds',
    description:
      'Short critique checkpoints with working product designers and alumni before final submission.',
  },
  {
    index: '03',
    title: 'Small Teams',
    description:
      '1 to 3 members keeps decisions sharp and ensures every portfolio piece is genuinely yours.',
  },
  {
    index: '04',
    title: 'Swag & Certificates',
    description:
      'Verified certificates, category recognition awards, and Devfolio swag for finalists.',
  },
];

// [UPDATE] Confirm final 2027 challenge tracks
export const TRACKS = [
  {
    id: '01',
    title: 'Product & Interface UX',
    tag: 'Core Track',
    summary:
      'Reimagine everyday digital workflows — civic tools, campus systems, or personal utilities — into calm, usable interfaces.',
    deliverables: ['User research notes', 'Clickable prototype', 'Component sheet'],
  },
  {
    id: '02',
    title: 'Visual Storytelling',
    tag: 'Brand & Web',
    summary:
      'Build an editorial landing experience or campaign identity where typography, motion, and layout carry the narrative.',
    deliverables: ['Visual direction', 'Responsive views', 'Motion cues'],
  },
  {
    id: '03',
    title: 'Inclusive & Accessible Design',
    tag: 'Impact Track',
    summary:
      'Design solutions that hold up across contrast limits, screen readers, older devices, and low-bandwidth contexts.',
    deliverables: ['Accessibility audit', 'WCAG-checked palette', 'Interactive flow'],
  },
  {
    id: '04',
    title: 'Open Concept',
    tag: 'Wildcard',
    summary:
      'Bring an experimental interaction idea that doesn’t fit a neat box — and show why it deserves to exist.',
    deliverables: ['Concept pitch', 'Working demo', 'Case study notes'],
  },
];

// [UPDATE] Lock final 2027 dates & hourly schedule
export const TIMELINE = [
  {
    step: 'I',
    date: 'TBA',
    title: 'Apply on Devfolio',
    description: 'Register solo or in a team of 1–3 via Devfolio.',
  },
  {
    step: 'II',
    date: 'TBA',
    title: 'Shortlist',
    description: 'Approved teams get onboarding & rules.',
  },
  {
    step: 'III',
    date: 'Day 01 · AM',
    title: 'Kickoff',
    description: 'Tracks & problem statements go live.',
  },
  {
    step: 'IV',
    date: 'Day 01 · PM',
    title: 'Mentor Review',
    description: 'Quick feedback on flows & scope.',
  },
  {
    step: 'V',
    date: 'Day 02',
    title: 'Final Pitch',
    description: 'Submit on Devfolio & demo to judges.',
  },
];

// [UPDATE] Replace with confirmed 2027 prize pool
export const PRIZES = {
  note: 'LUMORA 2026 featured cash awards (including a ₹5,000 Most Innovative Concept Award), certificates, and Devfolio swag. Final 2027 prizes will be announced soon.',
  tiers: [
    { rank: '01', title: 'Winner', reward: 'TBA', detail: 'Trophy, cash prize & finalist kit' },
    { rank: '02', title: 'Runner-Up', reward: 'TBA', detail: 'Cash prize & certificates' },
    { rank: '03', title: 'Most Innovative Concept', reward: 'TBA', detail: 'Special jury recognition' },
  ],
};

// [UPDATE] Replace placeholder names with partner logos once confirmed
export const SPONSOR_TIERS = [
  {
    tier: 'Ecosystem & Title Partners',
    slots: ['Devfolio', 'Partner Slot TBA'],
  },
  {
    tier: 'Community Partners',
    slots: ['Community 01', 'Community 02', 'Community 03', 'Community 04'],
  },
];

export const FAQS = [
  {
    question: 'How do I register for LUMORA 2.0?',
    answer:
      'All applications and final submissions run through Devfolio. Click “Apply with Devfolio” once registrations open to register solo or with a team of up to 3.',
  },
  {
    question: 'Do I need to know how to code?',
    answer:
      'No. Evaluation centers on UI/UX, product thinking, visual craft, and interactive prototyping — Figma, Framer, Penpot, or code are all fine.',
  },
  {
    question: 'What is the team size and fee?',
    answer:
      '1 to 3 members per team, and registration is free — same format as LUMORA 2026.',
  },
  {
    question: 'Can we start designing early?',
    answer:
      'Moodboards and blank files are fine, but core concepts and prototypes must be built during the event window.',
  },
  {
    question: 'Who can join?',
    answer:
      'Students from any college or discipline interested in product, web, or visual design — beginners welcome.',
  },
];

// [UPDATE] Add real coordinator names and numbers before launch
export const CONTACTS = [
  { name: 'Event Lead Name', role: 'Lead Organizer', phone: '+91 XXXXX XXXXX' },
  { name: 'Design Lead Name', role: 'Design & Experience', phone: '+91 XXXXX XXXXX' },
];
