export type PortfolioCategory = 'All' | 'PR & Media' | 'Graphic Design' | 'Events';

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  year: string;
  client: string;
  role: string;
  image?: string;
  /** Optional CSS object-position or zoom for clean editorial cropping */
  imageClassName?: string;
  /** Fallback visual variant when no photo is supplied */
  specimenStyle?: 'editorial-dark' | 'editorial-gold';
  specimenLabel?: string;
  summary: string;
  approach: string;
  outcome: string;
  deliverables: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  period: string;
  qualification: string;
  institution: string;
  details: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export interface LeadershipItem {
  period: string;
  role: string;
  organization: string;
  summary: string;
  highlights: string[];
}

export const PROFILE = {
  fullName: 'Boy Clintone Onoka',
  shortMark: 'BCO',
  title: 'Communications Consultant',
  tagline: 'Public Relations · Media Strategy · Graphic Design · Events',
  heroHeadline: 'Boy Clintone Onoka — Communications Consultant.',
  heroSubheading:
    'I am a communications consultant and graphic designer specializing in public relations, media strategy, visual identity, and event management. I help brands, organizations, and community bodies communicate clearly through strategic messaging, stakeholder and partner engagement, compelling graphics, and well-executed events. Trained in broadcast journalism through my internship at Kenya Broadcasting Corporation (KBC), holding a Diploma in Journalism from Multimedia University, pursuing Public Relations at Mount Kenya University, and experienced leading bodies such as the Multimedia University Christian Union as Chairman for two academic years, I bring strategy, creativity, and servant leadership to every mandate.',
  aboutSummary:
    'As a communications consultant and graphic designer, I turn ideas and institutional goals into clear public narratives, cohesive visual materials, and memorable events. My background blends a Diploma in Journalism from Multimedia University, hands-on broadcast internship experience at Kenya Broadcasting Corporation (KBC), ongoing Public Relations studies at Mount Kenya University, and leadership as Chairman of the Multimedia University Christian Union for two academic years alongside high school student council and fellowship roles. From securing corporate partners like KCB Ongata Rongai Branch, United Paints, and Adana Student Pods for major events to crafting campaign graphics and media strategies, I deliver work built on trust, clarity, and impact.',
  availability: 'Available for consulting retainers, campaigns, and event mandates',
  email: 'onokaboy1@gmail.com',
  phone: '0702980016',
  location: 'Available Worldwide & Remote',
  /**
   * Update with your final custom or Vercel domain when deploying.
   */
  websiteUrl: 'https://boytone.org',
  /**
   * Optional personal headshot path.
   * Drop your photo in /public/portrait.jpg and set headshotUrl: '/portrait.jpg'
   * when deploying to Vercel. Leaving it empty renders the sculpted BCO monogram plate.
   */
  headshotUrl: '',
  heroImage: '/src/assets/images/portfolio_stage_keynote_1797977911069.jpg',
  /**
   * Optional Formspree endpoint for direct form submissions without a backend.
   * Set VITE_FORMSPREE_ENDPOINT in your Vercel Environment Variables.
   */
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
};

export const HERO_PILLARS = [
  {
    label: 'Public Relations',
    detail: 'Media relations, press briefings & crisis readiness',
  },
  {
    label: 'Media Strategy',
    detail: 'Multi-channel messaging, executive profiling & reach',
  },
  {
    label: 'Graphic Design',
    detail: 'Brand systems, annual reports & campaign collateral',
  },
  {
    label: 'Event Management',
    detail: 'Summits, gala dinners, launches & run-of-show direction',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'Public Relations & Media Strategy',
    summary:
      'Building enduring institutional credibility through proactive media engagement, clear executive messaging, and calm crisis response planning.',
    deliverables: [
      'Communications audits & strategic messaging frameworks',
      'Press releases, media kits & journalist outreach',
      'Executive speechwriting, op-eds & spokesperson prep',
      'Reputation & crisis communications playbooks',
      'Stakeholder mapping & community engagement plans',
    ],
  },
  {
    number: '02.',
    title: 'Graphic Design & Visual Identity',
    summary:
      'Translating strategic positioning into authoritative visual systems across print publications, digital campaigns, and presentation suites.',
    deliverables: [
      'Brand identity systems, logos & style guidelines',
      'Annual reports, policy briefs & editorial layouts',
      'Corporate pitch decks & keynote presentations',
      'Event branding, stage backdrops & signage suites',
      'Social media campaign templates & digital assets',
    ],
  },
  {
    number: '03.',
    title: 'Event Management & Planning',
    summary:
      'End-to-end curation and logistical direction for conferences, launches, diplomatic dinners, and stakeholder forums with zero friction on site.',
    deliverables: [
      'Concept architecture, budgeting & venue sourcing',
      'Run-of-show scheduling & speaker management',
      'VIP protocol, accreditation & press room operations',
      'Vendor procurement, staging & AV coordination',
      'Post-event media recaps & impact reporting',
    ],
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'regional-media-summit',
    title: 'Executive Press Briefing & Media Summit',
    category: 'PR & Media',
    year: '2026',
    client: 'Institutional Leadership Forum',
    role: 'Lead PR & Media Strategist',
    image: '/src/assets/images/portfolio_pr_summit_1797977907728.jpg',
    imageClassName: 'object-cover object-center',
    summary:
      'Directed earned-media strategy, spokesperson coaching, and live press-room operations for a flagship executive leadership briefing attended by national and regional journalists.',
    approach:
      'Developed tight key-message pillars, pre-briefed tier-one editors under embargo, coordinated broadcast risers, and prepared rapid Q&A response cards for the panel speakers.',
    outcome:
      'Secured consistent, balanced coverage across broadcast, print, and digital newsrooms within 48 hours while maintaining zero off-message misquotes.',
    deliverables: [
      'Messaging Matrix',
      'Press Kit & Media Advisories',
      'Spokesperson Briefing Book',
      'Live Press Room Management',
    ],
    featured: true,
  },
  {
    id: 'brand-identity-system',
    title: 'Advisory Firm Brand & Stationery Suite',
    category: 'Graphic Design',
    year: '2025',
    client: 'Corporate Advisory Practice',
    role: 'Brand Designer & Art Director',
    image: '/src/assets/images/portfolio_brand_identity_1797977909189.jpg',
    imageClassName: 'object-cover object-center',
    summary:
      'Designed an understated visual identity uniting deep emerald stocks, embossed gold foil emblems, and a crisp architectural grid for executive correspondence.',
    approach:
      'Paired disciplined geometric monogram construction with refined typographic guidelines, specifying tactile cotton paper weights and reproducible print/digital color tokens.',
    outcome:
      'Equipped leadership with a unified stationery, envelope, notebook, and presentation guideline system ready for boardroom and diplomatic engagements.',
    deliverables: [
      'Primary Monogram & Logo Suite',
      'Hardcover Brand Guidelines',
      'Foil-Stamped Stationery',
      'Print Production Specs',
    ],
  },
  {
    id: 'diplomatic-awards-gala',
    title: 'Annual Awards Gala & Diplomatic Dinner',
    category: 'Events',
    year: '2025',
    client: 'Civic Excellence Council',
    role: 'Event Producer & Show Caller',
    image: '/src/assets/images/portfolio_gala_event_1797977909294.jpg',
    imageClassName: 'object-cover object-center',
    summary:
      'Orchestrated guest flow, spatial styling, candlelight dining layout, and stage ceremony timing for a black-tie evening celebrating civic and corporate leaders.',
    approach:
      'Aligned floral, linen, emerald velvet seating, and warm gold uplighting with a minute-by-minute production cue sheet covering arrivals, awards pacing, and press photography.',
    outcome:
      'Delivered a seamless evening program on schedule and on budget with elevated sponsor visibility and strong post-event media amplification.',
    deliverables: [
      'Venue Styling Direction',
      'Master Run-of-Show',
      'VIP Seating & Protocol',
      'Lighting & Stage Cues',
    ],
  },
  {
    id: 'annual-report-editorial',
    title: 'Annual Impact Report & Publication Design',
    category: 'Graphic Design',
    year: '2024',
    client: 'Development & Policy Foundation',
    role: 'Editorial Designer',
    image: '/src/assets/images/portfolio_editorial_magazine_1797977908352.jpg',
    imageClassName: 'object-cover object-[76%_62%] scale-[1.28]',
    summary:
      'Art-directed and typeset a flagship annual publication combining cloth-bound gold geometric cover design with clean, scannable executive spreads.',
    approach:
      'Structured financial narratives, case highlights, and leadership letters onto a balanced two-column grid optimized for both tactile print distribution and interactive PDF reading.',
    outcome:
      'Transformed dense stakeholder reporting into a polished flagship artifact used throughout donor roundtables and annual general meetings.',
    deliverables: [
      'Cloth Cover & Foil Artwork',
      'Multi-Spread Editorial Layout',
      'Data Visualization Styling',
      'Print & Digital PDF Masters',
    ],
  },
  {
    id: 'leadership-keynote-series',
    title: 'International Leadership Conference Stage',
    category: 'Events',
    year: '2024',
    client: 'East Africa Business Dialogue',
    role: 'Communications & Stage Director',
    image: '/src/assets/images/portfolio_stage_keynote_1797977911069.jpg',
    imageClassName: 'object-cover object-center',
    summary:
      'Unified architectural stage design, keynote screen visuals, and speaker communications for a multi-session leadership forum hosting policy and industry voices.',
    approach:
      'Collaborated closely with AV technicians to frame the panel stage in warm amber rim light against deep green acoustic walls while managing backstage speaker transitions.',
    outcome:
      'Elevated live audience engagement and produced broadcast-ready keynote photography and highlight reels for year-round communications.',
    deliverables: [
      'Stage & Screen Direction',
      'Speaker Run-Sheets',
      'Audience Flow Logistics',
      'Media Asset Capture Plan',
    ],
  },
  {
    id: 'mmu-cu-worship-night',
    title: 'Multimedia University Christian Union Worship Night',
    category: 'Events',
    year: '2025',
    client: 'Multimedia University Christian Union',
    role: 'Chairman, Event Lead & Partnership Coordinator',
    specimenStyle: 'editorial-dark',
    specimenLabel: 'Event Management & Sponsorships',
    summary:
      'Planned and directed a flagship campus worship night as Chairman of the Multimedia University Christian Union, uniting program logistics, promotional design, crowd coordination, and sponsor outreach.',
    approach:
      'Drafted tailored sponsorship proposals, led partner negotiations, coordinated publicity graphics and campus mobilization, and oversaw run-of-show timing across worship teams, technical crew, and invited guests.',
    outcome:
      'Successfully brought on board corporate and local partners—including KCB Ongata Rongai Branch, United Paints, and Adana Student Pods—elevating production quality and community reach.',
    deliverables: [
      'Event Strategy & Run-of-Show',
      'Sponsorship Proposals & Pitching',
      'Partner Relations & Visibility',
      'Promotional Graphic Design',
    ],
  },
];

export const EVENT_PARTNERS = [
  {
    name: 'KCB Ongata Rongai Branch',
    context: 'Worship Night Partner',
  },
  {
    name: 'United Paints',
    context: 'Worship Night Partner',
  },
  {
    name: 'Adana Student Pods',
    context: 'Worship Night Partner',
  },
];

export const LEADERSHIP_HIGHLIGHTS: LeadershipItem[] = [
  {
    period: '2 Academic Years',
    role: 'Chairman',
    organization: 'Multimedia University Christian Union',
    summary:
      'Led spiritual, administrative, and strategic affairs for the university Christian Union, guiding executive committee teams, mentoring members, and overseeing campus-wide programs.',
    highlights: [
      'Chaired governance, planning, and ministry coordination across two full academic years.',
      'Represented the Union in university administration engagements and external partner outreach.',
      'Aligned event communications, publicity design, and logistics for high-attendance gatherings.',
    ],
  },
  {
    period: 'Event & Sponsorships',
    role: 'Worship Night Lead & Partner Outreach',
    organization: 'Multimedia University Christian Union',
    summary:
      'Spearheaded end-to-end planning for a campus Worship Night, bridging creative event direction with real-world corporate partnership building.',
    highlights: [
      'Initiated and secured sponsorships from KCB Ongata Rongai Branch, United Paints, and Adana Student Pods.',
      'Managed event publicity graphics, partner branding integration, and on-site coordination.',
      'Coordinated worship teams, technical production, and volunteer committees for smooth execution.',
    ],
  },
  {
    period: 'Foundational Leadership',
    role: 'Student Council & Fellowship Leader',
    organization: 'High School & Campus Ministries',
    summary:
      'Built an early foundation in service-driven leadership across high school student governance and spiritual bodies before stepping into university-level chairmanship.',
    highlights: [
      'Served on the high school student council representing peers and supporting school coordination.',
      'Held diverse leadership responsibilities within the Christian Union nurturing teamwork and accountability.',
      'Developed public speaking, conflict resolution, and organizational discipline under pressure.',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Present',
    role: 'Communications Consultant & Graphic Designer',
    organization: 'Independent Practice',
    location: 'PR, Media Strategy, Design & Events',
    highlights: [
      'Advise organizations, brands, and initiatives on public relations, media strategy, messaging, and audience engagement.',
      'Design visual identities, event posters, campaign collateral, reports, and presentation decks across print and digital.',
      'Plan and coordinate events including program run-of-show, publicity rollout, and corporate partnership outreach.',
    ],
  },
  {
    period: 'Internship',
    role: 'Communications & Media Intern',
    organization: 'Kenya Broadcasting Corporation (KBC)',
    location: 'Broadcast & Journalism Attachment',
    highlights: [
      'Completed industry internship at Kenya Broadcasting Corporation (KBC), gaining practical exposure to broadcast journalism and media workflows.',
      'Strengthened reporting, newsroom communication, editorial coordination, and audience-focused storytelling skills.',
    ],
  },
  {
    period: '2 Academic Years',
    role: 'Chairman',
    organization: 'Multimedia University Christian Union',
    location: 'University Leadership & Event Management',
    highlights: [
      'Directed overall leadership, governance, team coordination, and stakeholder communications for the Union across two academic years.',
      'Planned and executed a flagship Worship Night, securing partnerships with KCB Ongata Rongai Branch, United Paints, and Adana Student Pods.',
      'Oversaw event publicity design, volunteer logistics, and partner relations from proposal pitching to live delivery.',
    ],
  },
  {
    period: 'Earlier Leadership',
    role: 'Student Council & Christian Union Leader',
    organization: 'High School & Fellowship Bodies',
    location: 'Student Governance & Service',
    highlights: [
      'Served on the high school student council representing student welfare and assisting with school event organization.',
      'Held multiple leadership capacities in spiritual and fellowship groups, strengthening public speaking and team stewardship.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: 'Currently Pursuing',
    qualification: 'Public Relations',
    institution: 'Mount Kenya University',
    details: 'Strategic public relations, media management, and corporate communications',
  },
  {
    period: 'Graduated',
    qualification: 'Diploma in Journalism',
    institution: 'Multimedia University',
    details: 'Journalism, reporting, editorial writing, and media production',
  },
];

export const CORE_SKILLS = {
  'PR & Strategy': [
    'Media Relations',
    'Press Releases & Kits',
    'Crisis Communications',
    'Speechwriting',
    'Stakeholder Engagement',
    'Reputation Audits',
  ],
  'Design & Print': [
    'Brand Identity Systems',
    'Editorial & Annual Reports',
    'Presentation Design',
    'Adobe Creative Suite',
    'Canva & Figma',
    'Print Production Prep',
  ],
  'Events & Production': [
    'Summit & Gala Planning',
    'Run-of-Show Direction',
    'VIP & Press Protocol',
    'Budget & Vendor Oversight',
    'Stage & AV Coordination',
    'Post-Event Reporting',
  ],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Email',
    handle: 'onokaboy1@gmail.com',
    href: 'mailto:onokaboy1@gmail.com',
  },
  {
    label: 'Phone',
    handle: '0702980016',
    href: 'tel:0702980016',
  },
  {
    label: 'LinkedIn',
    handle: 'linkedin.com/in/boy-clintone-onoka',
    href: 'https://www.linkedin.com',
  },
  {
    label: 'X / Twitter',
    handle: '@boyclintoneonoka',
    href: 'https://x.com',
  },
  {
    label: 'Instagram',
    handle: '@boytone0',
    href: 'https://www.instagram.com/boytone0',
  },
];
