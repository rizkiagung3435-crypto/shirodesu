export type ProjectCategory = 'all' | 'mobile' | 'web' | 'system';

export interface ExperienceItem {
  title: string;
  subtitle: string;
}

export interface SoftwareItem {
  id: string;
  name: string;
  shortLabel: string;
  bgColor: string;
  textColor: string;
  borderColor?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  role: string;
  tools: string[];
  accentBg: string;
  accentText: string;
  overview: string;
  challenge: string;
  solution: string;
  impact: string[];
}

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    title: 'Interaction Design Intern at Sanora Wear',
    subtitle: 'aug 2024 – feb 2025',
  },
  {
    title: 'Interaction Design Intern at EYJ Health',
    subtitle: 'june 2024 – aug 2025',
  },
  {
    title: 'Graphic Design & Social Media Intern at We The Change',
    subtitle: 'june 2023 – aug 2023',
  },
  {
    title: 'Freelance Designer',
    subtitle: '2023 – PRESENT',
  },
];

export const LEADERSHIP_EXPERIENCE: ExperienceItem[] = [
  {
    title: 'Secretary Discipline Committe, SOD',
    subtitle: 'discipline committe, upes dehradun',
  },
  {
    title: 'Student Ambassador at UPES',
    subtitle: 'student ambassador - upes dehradun',
  },
  {
    title: 'Event Head Kalakulture, Club UPES',
    subtitle: 'kalakulture club, upes dehradun',
  },
  {
    title: 'Registration Team at India HCI 2023',
    subtitle: 'hci india - 2023 upes dehradun',
  },
];

export const CONTACT_LINKS = {
  behance: {
    label: 'https://www.behance.net/shouryakhanna1',
    href: 'https://www.behance.net/shouryakhanna1',
  },
  linkedin: {
    label: 'https://www.linkedin.com/in/shourya-khanna-49648b26a/',
    href: 'https://www.linkedin.com/in/shourya-khanna-49648b26a/',
  },
  email: {
    label: 'shouryakhanna2121@gmail.com',
    href: 'mailto:shouryakhanna2121@gmail.com',
  },
};

export const SOFTWARES: SoftwareItem[] = [
  {
    id: 'figma',
    name: 'Figma',
    shortLabel: 'Figma',
    bgColor: '#1E1E1E',
    textColor: '#FFFFFF',
  },
  {
    id: 'ps',
    name: 'Adobe Photoshop',
    shortLabel: 'Ps',
    bgColor: '#001E36',
    textColor: '#31A8FF',
  },
  {
    id: 'sketch',
    name: 'Sketch',
    shortLabel: 'Sketch',
    bgColor: '#FFFFFF',
    textColor: '#FDB300',
  },
  {
    id: 'xd',
    name: 'Adobe XD',
    shortLabel: 'Xd',
    bgColor: '#470137',
    textColor: '#FF61F6',
  },
  {
    id: 'ai',
    name: 'Adobe Illustrator',
    shortLabel: 'Ai',
    bgColor: '#330000',
    textColor: '#FF9A00',
  },
  {
    id: 'id',
    name: 'Adobe InDesign',
    shortLabel: 'Id',
    bgColor: '#49021F',
    textColor: '#FF3366',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'travlo',
    number: '1',
    indexLabel: '01',
    title: 'TRAVLO',
    subtitle: 'Accessible Travel for people with special needs',
    category: 'mobile',
    categoryLabel: 'Mobile App',
    year: '2024',
    role: 'Lead UI/UX Designer',
    tools: ['Figma', 'User Research', 'Prototyping'],
    accentBg: '#5A77C8',
    accentText: '#FFFFFF',
    overview:
      'Travlo is a barrier-free travel companion app crafted for travelers with mobility, sensory, and cognitive accessibility needs—helping users plan confident door-to-door journeys without guesswork.',
    challenge:
      'Mainstream travel apps bury accessibility metadata inside tiny footnotes, leaving wheelchair users and neurodivergent travelers uncertain about step-free station access, tactile paving, or quiet transit coaches.',
    solution:
      'Designed high-contrast route cards, verified accessibility checklists contributed by the community, one-tap SOS & assistance booking, and calm step-by-step transit navigation.',
    impact: [
      '42% faster route verification in moderated usability sessions',
      'WCAG AAA contrast compliance across primary navigation cards',
      'Streamlined 3-step accessibility profile setup',
    ],
  },
  {
    id: 'sanora',
    number: '2',
    indexLabel: '02',
    title: 'SANORA',
    subtitle: 'Website Design for a premium safety wear brand',
    category: 'web',
    categoryLabel: 'Web Design',
    year: '2024',
    role: 'Interaction Design Intern',
    tools: ['Figma', 'Illustrator', 'Design System'],
    accentBg: '#B8AE9E',
    accentText: '#FFFFFF',
    overview:
      'A refined B2B and direct-to-worker digital storefront for Sanora Wear, repositioning industrial personal protective equipment (PPE) as precision-engineered, ergonomic gear.',
    challenge:
      'Legacy safety wear catalogs feel dated and overwhelming, making it difficult for procurement managers and tradespeople to compare impact ratings, grip grades, and sizing.',
    solution:
      'Built an editorial product showcase with scannable safety certification callouts, interactive fabric/grip comparison grids, and frictionless bulk-quote checkout.',
    impact: [
      'Unified 35+ SKU specification cards into one responsive template',
      'Reduced quote request steps from 7 screens to 3',
      'Consistent web and mobile shopping experience',
    ],
  },
  {
    id: 'factory-flow',
    number: '3',
    indexLabel: '03',
    title: 'FACTORY FLOW',
    subtitle: 'Factory Management System',
    category: 'system',
    categoryLabel: 'System UI',
    year: '2024',
    role: 'Product & Systems Designer',
    tools: ['Figma', 'Adobe XD', 'Information Architecture'],
    accentBg: '#B7CE8F',
    accentText: '#FFFFFF',
    overview:
      'Factory Flow is a real-time floor operations and shift management system built for plant supervisors and line technicians working in fast-paced manufacturing environments.',
    challenge:
      'Floor operators relied on fragmented clipboards and dense legacy spreadsheets, causing delayed maintenance alerts and unclear shift handoffs.',
    solution:
      'Created a calm, glanceable tablet and mobile interface prioritizing live line health, machine anomaly alerts, and one-tap shift log sign-offs with large touch targets.',
    impact: [
      'Glanceable status hierarchy usable at arm’s length on the floor',
      'Clear exception alerts separating critical stops from routine checks',
      '100% consistent color-and-label state indicators',
    ],
  },
  {
    id: 'agoda',
    number: '4',
    indexLabel: '04',
    title: 'AGODA',
    subtitle: 'Re-design for the AGODA Website',
    category: 'web',
    categoryLabel: 'Web Design',
    year: '2024',
    role: 'UI/UX Concept Redesign',
    tools: ['Figma', 'Photoshop', 'Heuristic Audit'],
    accentBg: '#CC5757',
    accentText: '#FFFFFF',
    overview:
      'A focused heuristic redesign of the Agoda desktop booking journey that replaces visual urgency clutter with serene, transparent pricing and effortless stay discovery.',
    challenge:
      'Heavy promotional banners, overlapping countdown timers, and fragmented filters increased cognitive load and comparison fatigue during trip planning.',
    solution:
      'Simplified the search bar hierarchy, unified total-price-first stay cards, and introduced clean destination mood boards with scannable neighborhood highlights.',
    impact: [
      'Eliminated competing pop-ups above the fold',
      'Clearer total nightly pricing before checkout',
      'Editorial typography elevating trust and readability',
    ],
  },
  {
    id: 'balancify',
    number: '5',
    indexLabel: '05',
    title: 'BALANCIFY',
    subtitle: 'Work-life balance, simplified and smart',
    category: 'mobile',
    categoryLabel: 'Mobile App',
    year: '2025',
    role: 'End-to-End UX Designer',
    tools: ['Figma', 'Motion Design', 'User Testing'],
    accentBg: '#95B3DF',
    accentText: '#FFFFFF',
    overview:
      'Balancify helps remote professionals and students set healthy daily boundaries through gentle focus blocks, energy check-ins, and guilt-free wind-down rituals.',
    challenge:
      'Productivity apps often punish users with rigid streaks and noisy notifications, amplifying burnout instead of alleviating it.',
    solution:
      'Crafted an airy, calm mobile companion that balances deep-work sprints with restorative break prompts and weekly energy reflections.',
    impact: [
      'Calming sky-blue palette designed to lower notification anxiety',
      'Two-tap daily boundary scheduling',
      'Positive reinforcement copy without punitive streak counters',
    ],
  },
];
