// Structural facts come from the repo-wide single source in ../data,
// mirrored into src/data by scripts/sync-data.mjs before dev/build.
// Positioning copy specific to the site lives here so the CV stays untouched.
import about from './data/about.json'
import education from './data/education.json'
import cv from './data/cv.json'
import teaching from './data/teaching.json'
import publications from './data/publications.json'

export const person = {
  name: about.name,
  title: about.title,
  affiliation: about.affiliation,
  school: 'Olin Business School',
  department: about.department,
  field: 'Operations Management',
  email: about.email,
  office: about.office,
  linkedin: about.linkedin,
  cvUrl: '/cv.pdf',
  avatar: '/images/avatar.jpg',
}

// One page per entry, in reading order; `title` goes in the browser tab.
export const nav = [
  { href: '/research', label: 'Research', title: 'Research' },
  { href: '/projects', label: 'Projects', title: 'Applied Projects' },
  { href: '/teaching', label: 'Teaching', title: 'Teaching' },
  { href: '/about', label: 'About', title: 'About' },
  { href: '/misc', label: 'Misc.', title: 'Miscellaneous' },
  { href: '/contact', label: 'Contact', title: 'Contact' },
]

export const hero = {
  eyebrow: 'PhD Candidate',
  statement:
    'I study how AI reshapes the institutions the pre-AI world designed for humans: e-commerce platforms, organizational structures, market mechanisms. Analytical modeling, disciplined by empirical work on real operational data.',
}

export const aboutSection = {
  intro: [
    'I am a PhD candidate in Supply Chain, Operations & Technology at Olin Business School, Washington University in St. Louis, advised by Lingxiu Dong and Dennis Zhang.',
    'My research asks a simple question with complicated answers: when AI can search, decide, and coordinate, what happens to everything the pre-AI era built for humans, from e-commerce platforms to firm structures and market institutions? Agentic commerce is my current entry point, but the question runs wider. I approach it with economic modeling, and I keep the models honest with empirical work on real operational data.',
    'Before WashU, I earned a B.S. in Statistics from the University of Science and Technology of China.',
  ],
}

// Miscellaneous: things outside research. Photos live in public/images/photography;
// add a `caption` (place, year) to show a line under a photo.
export const photography = [
  {
    id: 'golden-hour',
    src: '/images/photography/golden-hour.webp',
    width: 1024,
    height: 1536,
    alt: 'A cream apartment tower with a spire, lit gold at dusk, a half moon over the roofline',
    caption: 'Photo by a friend; color edit mine',
  },
  {
    id: 'harbor-light',
    src: '/images/photography/harbor-light.webp',
    width: 1536,
    height: 1024,
    alt: 'Light breaking through storm clouds over green mountains, a bay, and a coastal city',
  },
  {
    id: 'san-diego-beach',
    src: '/images/photography/san-diego-beach.webp',
    width: 1449,
    height: 1086,
    alt: 'Two people and a white Labrador on a pebble beach at dusk, waves rolling in under streaked clouds',
    caption: 'San Diego, December 2024',
  },
]

export const educationList = education
export const awards = cv.awards
export const teachingList = teaching

const paperById = (id) => publications.publications.find((p) => p.id === id)
const splitTitle = (title) => {
  const [title_, subtitle] = title.split(': ')
  return { title: title_, subtitle }
}

const paper = paperById('agentic-commerce')
const orgPaper = paperById('agentic-organizations')

export const research = [
  {
    id: paper.id,
    index: '01',
    kind: 'Working paper',
    ...splitTitle(paper.title),
    description:
      'When consumers delegate shopping to AI agents, the interface of commerce shifts: instead of searching over products, people articulate preferences. The paper builds an economic model of agentic commerce to trace what that shift does to search frictions, product complexity, and price discrimination, and how platforms should redesign themselves in response.',
    coauthors: 'with Lingxiu Dong and Fasheng Xu',
    status: paper.note.replace(/\.$/, ''),
    venues: 'MSOM TIE SIG 2026 · POMS 2026 · INFORMS 2026',
    cited: [
      {
        href: paper.highlights.find((h) => h.url?.includes('oecd.org')).url,
        label: 'OECD, Competition and Agentic AI (2026)',
      },
    ],
    link: { href: paper.ssrn, label: 'Paper on SSRN' },
  },
  {
    id: orgPaper.id,
    index: '02',
    kind: 'Working paper',
    ...splitTitle(orgPaper.title),
    description:
      'Adopting AI moves experts from production to oversight, but every hour spent checking AI output is an hour not spent producing. The paper models firms that choose among direct expert production, unchecked AI, and checked AI while competing for expert time and compute, and shows how the resulting wage and compute prices decide who keeps the gains: faster review can lower every firm’s profit, and a mandate requiring human review can increase both AI use and errors.',
    coauthors: 'with Lingxiu Dong and Fasheng Xu',
    status: 'Working paper',
  },
]

// Applied work with industry partners: its own page, numbered from 01.
export const projects = [
  {
    id: 'potter-warehouse',
    index: '01',
    kind: 'Potter Global Technologies · Fall 2025',
    title: 'Data-Driven Warehouse Layout Optimization for Life-Saving Products',
    description:
      'Redesign of a fire-safety manufacturer’s warehouse layout, turning SKU-level movement data into a slotting optimization that shortens pick paths for products where minutes matter.',
    coauthors: 'PhD lead · Boeing Center for Supply Chain Innovation',
    status: 'Project of the Year, 2026 BCSCI Symposium',
  },
  {
    id: 'edward-jones-funnel',
    index: '02',
    kind: 'Edward Jones · Spring 2026',
    title: 'Data-Driven Development Funnel Capacity Analysis',
    description:
      'The advisor-development pipeline of a Fortune 500 financial firm, modeled as a capacitated flow to quantify where the funnel leaks and how staffing policy reshapes throughput.',
    coauthors: 'PhD lead · Boeing Center for Supply Chain Innovation',
    status: 'Best Presentation, 2026 BCSCI Symposium',
  },
]
