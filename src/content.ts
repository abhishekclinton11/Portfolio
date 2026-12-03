// All site copy lives here, taken from the current résumé.
// Update this file to change what the portfolio says.

export const RESUME_FILE = 'C Clinton_Abhishek_Resume 4 2.pdf';

export const profile = {
  name: 'Abhishek Clinton',
  currentRole: 'Programmatic Analyst',
  currentCompany: 'Charter Communications',
  currentLocation: 'New York',
  email: 'chabhishekclinton@gmail.com',
  phone: '551-344-8382',
  phoneHref: 'tel:+15513448382',
  linkedin: 'https://www.linkedin.com/in/abhishek-clinton/',
  platforms: ['DV360', 'Amazon DSP', 'Magnite', 'FreeWheel', 'CTV'],
};

export const hero = {
  lines: ['I run programmatic', 'deals & campaigns', 'that'],
  accent: 'deliver.',
  current: 'Programmatic Analyst at Charter Communications, New York.',
  formerly: 'Formerly at Yolo A Fund, Opiam Analytics and Emend HCM.',
};

// Pins on the career map. Coordinates are approximate city centres.
export type PlaceId = 'india' | 'nyc';

export const places: { id: PlaceId; name: string; lon: number; lat: number }[] = [
  { id: 'india', name: 'India', lon: 78.5, lat: 17.4 },
  { id: 'nyc', name: 'New York area', lon: -74.0, lat: 40.7 },
];

export const summary =
  'Programmatic advertising specialist with experience across DV360, Amazon DSP, Magnite, FreeWheel and CTV. Skilled in campaign activation, audience strategy, pacing, optimization, deal management, QA and reporting. Experienced with PG, PMP and Deal-ID campaigns, troubleshooting delivery issues, and providing actionable performance insights. Strong in stakeholder collaboration, training and programmatic operations.';

export type Role = {
  title: string;
  company: string;
  companyNote?: string;
  location: string;
  start: string; // YYYY-MM
  end: string | null; // YYYY-MM, or null for present
  short: string; // short company name for the timeline
  summary: string; // one line shown on the collapsed card
  place: PlaceId; // pin on the career map
  tools: string[];
  points: string[];
};

export const roles: Role[] = [
  {
    title: 'Programmatic Analyst',
    company: 'Charter Communications',
    location: 'New York, USA',
    start: '2026-02',
    end: null,
    short: 'Charter Communications',
    place: 'nyc',
    summary: 'Deal intake, setup and QA for PG, PMP and Deal-ID campaigns across Magnite and FreeWheel CTV.',
    tools: ['Magnite', 'FreeWheel', 'CTV', 'PG', 'PMP', 'Deal-ID'],
    points: [
      'Manage programmatic deal intake, campaign setup and operational workflows across Magnite and FreeWheel CTV environments.',
      'Monitor Programmatic Guaranteed (PG), Private Marketplace (PMP) and Deal-ID campaigns for delivery, pacing and performance.',
      'Perform QA, data validation and campaign health checks to ensure accurate setup, delivery and reporting.',
      'Support budget management, pacing analysis and troubleshooting, identifying delivery gaps and operational issues that need optimization or escalation.',
      'Collaborate with sales, operations, analytics and cross-functional teams to resolve campaign and deal-level issues and keep stakeholders informed.',
    ],
  },
  {
    title: 'Digital Marketing Specialist – Programmatic Advertising',
    company: 'Yolo A Fund',
    companyNote: 'Last Dress, eCommerce brand',
    location: 'New Jersey, USA',
    start: '2025-07',
    end: '2026-02',
    short: 'Yolo A Fund',
    place: 'nyc',
    summary: 'Amazon DSP strategy, pacing and optimization for an eCommerce brand.',
    tools: ['Amazon DSP', 'ROAS', 'Audience strategy'],
    points: [
      'Managed Amazon DSP campaigns, translating business objectives into audience, inventory, activation and optimization strategies.',
      'Monitored budgets, pacing, CTR, traffic, ROAS and conversion performance, and implemented optimization recommendations.',
      'Improved ROAS through strategic campaign and audience optimizations.',
      'Ran campaign deep dives to identify underperforming audiences, placements and tactics, improving CTR.',
      'Partnered with creative, analytics and product stakeholders on creative trafficking, reporting, troubleshooting, onboarding and training.',
    ],
  },
  {
    title: 'Campaign Strategy – Programmatic Solutions',
    company: 'Opiam Analytics Pvt. Ltd.',
    location: 'India',
    start: '2022-11',
    end: '2023-11',
    short: 'Opiam Analytics',
    place: 'india',
    summary: 'DV360 optimization, campaign activation, reporting and trader training for B2B clients.',
    tools: ['DV360', 'GA4', 'Looker Studio', 'Excel'],
    points: [
      'Optimized programmatic campaigns in Google DV360 for B2B clients, improving conversion performance.',
      'Supported campaign activation by evaluating audiences, inventory opportunities, targeting strategies and performance signals.',
      'Built Excel, GA4 and Looker Studio dashboards to analyze spend efficiency, reach, frequency, attribution, ROI and campaign performance.',
      'Ran campaign deep dives and ad-hoc analysis to identify delivery issues and optimization opportunities.',
      'Ran client and trader training on DV360 functionality, campaign strategy, industry benchmarks and measurement.',
    ],
  },
  {
    title: 'Marketing Analyst – Ad Operations',
    company: 'Emend HCM Pvt. Ltd.',
    location: 'India',
    start: '2022-05',
    end: '2022-10',
    short: 'Emend HCM',
    place: 'india',
    summary: 'Campaign operations, QA and creative coordination across paid media.',
    tools: ['Ad operations', 'Creative QA', 'Paid media'],
    points: [
      'Supported digital campaign operations, QA and creative coordination across paid media campaigns.',
      'Performed campaign and creative QA to verify setup accuracy, tracking requirements and delivery readiness.',
      'Monitored campaign performance and helped troubleshoot delivery, tracking and technical issues.',
      'Built internal playbooks and documentation covering campaign workflows, issue resolution and client communication.',
      'Worked with cross-functional teams to resolve campaign issues and keep execution accurate and on time.',
    ],
  },
];

export const degrees = [
  {
    degree: 'Master of Science in Digital Marketing and Media',
    short: 'M.S.',
    label: 'M.S. in Digital Marketing and Media',
    school: 'Yeshiva University, Katz School of Science and Health',
    schoolShort: 'Yeshiva University',
    place: 'nyc' as PlaceId,
    location: 'New York, NY',
    date: '2025-05',
  },
  {
    degree: 'Bachelor of Business Administration (Marketing)',
    short: 'BBA',
    label: 'BBA in Marketing',
    school: 'Avinash Degree College, Osmania University',
    schoolShort: 'Osmania University',
    place: 'india' as PlaceId,
    location: 'India',
    date: '2022-05',
  },
];

export const initiatives = [
  {
    title: 'Programmatic optimization',
    text: 'Developed Amazon DSP frameworks focused on pacing, CTR, audience performance and spend efficiency.',
  },
  {
    title: 'Trader enablement',
    text: 'Developed training and onboarding materials covering DSP setup, optimization strategies, creative best practices and attribution.',
  },
  {
    title: 'Performance analytics',
    text: 'Created Excel, GA4 and Looker Studio reporting that tracks spend, pacing, impressions, reach, frequency and ROI.',
  },
];

export const skills = [
  {
    group: 'Programmatic',
    items: [
      'DV360',
      'Amazon DSP',
      'Magnite',
      'FreeWheel',
      'CTV',
      'Programmatic Guaranteed (PG)',
      'PMP',
      'Deal-ID',
      'RTB',
      'Campaign activation',
      'Audience strategy',
      'Inventory optimization',
      'Pacing',
      'Deal management',
    ],
  },
  {
    group: 'Ad technology',
    items: [
      'Flashtalking',
      'Innovid',
      'Google Tag Manager (GTM)',
      'DSP operations',
      'Ad serving',
      'Creative trafficking',
      'Campaign setup',
      'QA',
      'Data validation',
      'Troubleshooting',
    ],
  },
  {
    group: 'Analytics',
    items: [
      'Excel (pivot tables, VLOOKUP, macros)',
      'GA4',
      'Looker Studio',
      'Tableau',
      'Performance reporting',
      'Ad-hoc analysis',
      'Budget management',
    ],
  },
  {
    group: 'Collaboration',
    items: [
      'Stakeholder management',
      'Client communication',
      'Trader training',
      'Onboarding',
      'Cross-functional collaboration',
      'Documentation',
    ],
  },
];
