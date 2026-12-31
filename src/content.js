// All site copy lives here so it can be edited without touching components.
import { GA4_MEASUREMENT_ID, LINKEDIN_PARTNER_ID } from './config'

export const company = {
  name: 'Torino Consulting',
  slogan: 'Smart Solutions for Today and Tomorrow',
  email: 'torinoconsulting@proton.me',
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  eyebrow: 'Technology Consulting',
  title: 'Smart Solutions for Today and Tomorrow',
  intro:
    'We accelerate digital transformation by designing and deploying high-performance IT solutions powered by microservices and cloud-native technologies.',
  detail:
    'Our consulting firm helps businesses break down rigid legacy systems into agile, scalable, and secure infrastructures that drive innovation.',
}

// Messages for the six interactive nodes of the hero logo, clockwise from the top node.
export const logoNodes = [
  {
    title: 'RAG Pipelines',
    text: 'Find accurate answers for your organization using your Private Knowledge Base',
  },
  {
    title: 'Agentic AI Apps',
    text: 'Autonomous AI Agents that can handle the vast majority of your routine operations',
  },
  {
    title: 'Human-in-the-Loop Safeguards',
    text: 'Combines AI autonomy with defined human approval boundaries that enforce your business rules',
  },
  {
    title: 'Agentic Research Engines',
    text: 'Get complex research results (e.g. market research) delivered to your inbox',
  },
  {
    title: 'Agentic Telephony Apps',
    text: 'A phone call comes in; a structured, documented resolution comes out',
  },
  {
    title: 'Microservice Integration',
    text: 'Agentic AI apps that can leverage your existing microservices',
  },
]

export const services = [
  {
    icon: 'bi-robot',
    title: 'Agentic AI Solutions',
    text: 'Design and implement Autonomous Workflows driven by smart AI Agents according to your business needs.',
  },
  {
    icon: 'bi-diagram-3',
    title: 'Microservices Architecture',
    text: 'We design decoupled, independent services to improve system resilience and speed up feature deployment.',
  },
  {
    icon: 'bi-cloud-check',
    title: 'Cloud-Native Engineering',
    text: 'We build and migrate applications seamlessly across AWS, Azure, and Google Cloud Platform.',
  },
  {
    icon: 'bi-arrow-repeat',
    title: 'System Modernization',
    text: 'We transition your monolithic applications into cloud-optimized ecosystems without interrupting daily operations.',
  },
]

export const benefits = [
  {
    icon: 'bi-shield-check',
    title: 'Zero Downtime',
    text: 'High-availability designs ensure your services stay online during upgrades.',
  },
  {
    icon: 'bi-graph-down-arrow',
    title: 'Cost Efficiency',
    text: 'Cloud-optimization strategies reduce infrastructure waste and lower operational overhead.',
  },
  {
    icon: 'bi-rocket-takeoff',
    title: 'Future-Proof Tech',
    text: 'Modular engineering allows your software to evolve as fast as your market demands.',
  },
]

export const contact = {
  title: 'Contact Us',
  intro: "Tell us about your project and we'll get back to you within one business day.",
}

// Client logos shown under the hero. Files live in public/img/clients_bw/small/
// (360 px copies of the originals in public/img/clients_bw/).
// The section is hidden when this list is empty.
export const clients = [
  { name: 'City of Toronto', logo: 'img/clients_bw/small/Toronto_logo_bw_01.webp' },
  { name: 'BMO Financial Group', logo: 'img/clients_bw/small/BMO_logo_bw_01.webp' },
  { name: 'TCS', logo: 'img/clients_bw/small/TCS_logo_bw_01.webp' },  
  { name: 'Ontario Ministry of the Environment', logo: 'img/clients_bw/small/Ontario_logo_bw_01.webp' },
  { name: 'NTT Data', logo: 'img/clients_bw/small/NTT_Data_logo_bw_01.webp' },
  { name: 'OLG', logo: 'img/clients_bw/small/OLG_logo_bw_01.webp' },
  { name: 'Bell Canada', logo: 'img/clients_bw/small/Bell_logo_bw_01.webp' },
  { name: 'BrainRidge', logo: 'img/clients_bw/small/BrainRidge_logo_bw_01.webp' },
  { name: 'Canadian House of Commons', logo: 'img/clients_bw/small/HOC_logo_bw_01.webp' },
]

// Projects on the portfolio page. `technology` feeds its filters, so spell each one the same way every time.
// Projects with a `link` are shown first, as demos.
export const devProjects = [
  { name: "Canadian Joint Replacement Registry (CJRR) app", technology: ['Java', 'Spring'], client: 'Canadian Institute for Health Information (CIHI)', logo: 'img/clients_bw/small/CIHI_logo_bw_01.webp' },
  { name: "Re-Architecture of City of Toronto's CMS", technology: ['Java', 'OpenText', 'CMS'], client: 'City of Toronto', logo: 'img/clients_bw/small/Toronto_logo_bw_01.webp' },
  { name: "Project Tracking Portal (PTP) applications", technology: ['REST API', 'Spring', 'Java'], client: 'City of Toronto', logo: 'img/clients_bw/small/Toronto_logo_bw_01.webp' },
  { name: "Re-Architecture of BMO Financial Group's CMS", technology: ['Java', 'OpenText', 'CMS'], client: 'BMO Financial Group', logo: 'img/clients_bw/small/BMO_logo_bw_01.webp' },
  { name: "Re-Architecture of SunLife Financial's Advisor site", technology: ['Java', 'OpenText', 'CMS'], client: 'TCS', logo: 'img/clients_bw/small/TCS_logo_bw_01.webp' },  
  { name: "DWIS app", technology: ['Java', 'Spring'], client: 'Ontario Ministry of the Environment', logo: 'img/clients_bw/small/Ontario_logo_bw_01.webp' },
  { name: "Shoppers Drug Mart's Central Data Repository", technology: ['Web Services', 'Java'], client: 'NTT Data', logo: 'img/clients_bw/small/NTT_Data_logo_bw_01.webp' },
  { name: "Quick Ticket app", technology: ['Java', 'REST API', 'Spring Boot'], client: 'Ontario Lottery and Gaming (OLG)', logo: 'img/clients_bw/small/OLG_logo_bw_01.webp' },
  { name: "Lotto Express app", technology: ['Java', 'REST API', 'Spring Boot'], client: 'Ontario Lottery and Gaming (OLG)', logo: 'img/clients_bw/small/OLG_logo_bw_01.webp' },
  { name: "Insurance XSLT Mapping app", technology: ['REST API', 'Spring Boot', 'Java', 'React', 'XSLT'], client: 'WTW', logo: 'img/clients_bw/small/WTW_logo_bw_01.webp' },
  { name: "WAF Monitor app", technology: ['REST API', 'Spring Boot', 'Java', 'React'], client: 'Bell Canada', logo: 'img/clients_bw/small/Bell_logo_bw_01.webp' },
  { name: "Big IP Extractor", technology: ['REST API', 'Golang'], client: 'Bell Canada', logo: 'img/clients_bw/small/Bell_logo_bw_01.webp' },
  { name: "File Transfer microservice", technology: ['REST API', 'Golang', 'React'], client: 'Bell Canada', logo: 'img/clients_bw/small/Bell_logo_bw_01.webp' },
  { name: "Big IP Status microservice", technology: ['REST API', 'Golang', 'React'], client: 'Bell Canada', logo: 'img/clients_bw/small/Bell_logo_bw_01.webp' },
  { name: "Asset Inventory app", technology: ['GraphQL', 'Golang', 'React'], client: 'Bell Canada', logo: 'img/clients_bw/small/Bell_logo_bw_01.webp' },
  { name: "Security Report app", technology: ['GraphQL', 'Golang', 'React'], client: 'Bell Canada', logo: 'img/clients_bw/small/Bell_logo_bw_01.webp' },
  { name: "ServiceNow information app", technology: ['REST API', 'Golang'], client: 'Bell Canada', logo: 'img/clients_bw/small/Bell_logo_bw_01.webp' },
  { name: "Migration of BMO Financial Group's CMS", technology: ['OpenText', 'CMS', 'Java'], client: 'BrainRidge', logo: 'img/clients_bw/small/BrainRidge_logo_bw_01.webp' },
  { name: "What's New landing page for BMO Financial Group", technology: ['OpenText', 'CMS', 'Java'], client: 'BrainRidge', logo: 'img/clients_bw/small/BrainRidge_logo_bw_01.webp' },
  { name: "Self-Service Terminal (SST) Gaming gateway app", technology: ['Java', 'REST API', 'Spring Boot'], client: 'Ontario Lottery and Gaming (OLG)', logo: 'img/clients_bw/small/OLG_logo_bw_01.webp' },
  { name: "Headless CMS Architecture proposal for Canadian House of Commons", technology: ['CMS', 'Agility CMS', 'Kontent.ai', 'React'], client: 'Canadian House of Commons', logo: 'img/clients_bw/small/HOC_logo_bw_01.webp' },
  { name: "Sports Gaming apps (Proline, Pools)", technology: ['Java', 'REST API', 'Spring Boot'], client: 'Ontario Lottery and Gaming (OLG)', logo: 'img/clients_bw/small/OLG_logo_bw_01.webp' },
  { name: "Super Glasses Hybrid RAG pipeline", technology: ['Python', 'LangChain', 'LangSmith', 'Pinecone'], client: 'Torino Consulting', logo: 'img/clients_bw/small/Torino_logo_bw_01.webp', link: "https://www.loom.com/share/e11b085019cc4253b5bd817b9b19f1e0" },
  { name: "Multi Agent Marketing Research app", technology: ['Python', 'LangChain', 'LangSmith'], client: 'Torino Consulting', logo: 'img/clients_bw/small/Torino_logo_bw_01.webp', link: "https://www.loom.com/share/56173714f6f744b6ab076bab58692651" },
]

// Intro of the portfolio page (team/luis_c_trevino.html), which lists devProjects.
export const portfolio = {
  name: 'Luis C. Trevino',
  role: 'Software Engineer / Architect / AI Engineer',
  photo: { src: 'img/team/luis_c_trevino/img_luis_c_trevino_01.jpg', alt: 'Illustrated portrait of Luis C. Trevino' },
  bio: [
    'I build back-end applications and content platforms for Canadian public institutions, banking, telecom and gaming, mostly in Java and Golang.',
    'At Torino Consulting I build RAG pipelines and multi-agent AI apps in Python.',
  ],
  // Contact links under the bio, e.g. { label: 'LinkedIn', url: 'https://...' } or 'mailto:...'
  links: [
    { label: 'louis.trevino@gmail.com', url: 'mailto:louis.trevino@gmail.com' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/louistrevino/' },
    { label: 'Agentic AI Certified', url: 'https://maven.com/wrap-up/0dd9baca'},
  ],
}

// `items` lists what is actually stored in each category; it feeds the Cookie Policy table.
export const cookieCategories = [
  {
    key: 'necessary',
    title: 'Strictly Necessary',
    text: 'Required for the site to work, such as remembering your cookie choices. These cannot be turned off.',
    required: true,
    items: [
      {
        name: 'torino_cookie_consent',
        provider: 'Torino Consulting (local storage)',
        purpose: 'Remembers your cookie choices.',
        duration: 'Until you change them or clear your browser data',
      },
    ],
  },
  {
    key: 'functionality',
    title: 'Functionality',
    text: 'Remember preferences and choices you make to provide enhanced, more personal features.',
    items: [],
  },
  {
    key: 'performance',
    title: 'Performance',
    text: 'Help us understand how visitors use the site (aggregate usage statistics) so we can improve it.',
    items: GA4_MEASUREMENT_ID
      ? [
          {
            name: '_ga, _ga_*',
            provider: 'Google Analytics',
            purpose: 'Distinguishes visitors and sessions to produce aggregate usage statistics.',
            duration: 'Up to 2 years',
          },
        ]
      : [],
  },
  {
    key: 'marketing',
    title: 'Marketing',
    text: 'Used to deliver relevant content and measure the effectiveness of our campaigns.',
    items: LINKEDIN_PARTNER_ID
      ? [
          {
            name: 'li_fat_id, li_giant, _li_dcdm_c',
            provider: 'LinkedIn Insight Tag',
            purpose: 'Measures the effectiveness of our LinkedIn campaigns and builds audiences.',
            duration: 'Session up to 30 days',
          },
        ]
      : [],
  },
]
