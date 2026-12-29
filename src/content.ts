// Single source of truth for site copy. Sources: the live portfolio repo
// (ahad5333/Mohammed-Ahadullah-Portfolio), the live LinkedIn profile and GitHub repos.

export const site = {
  firstName: 'Mohammed',
  lastName: 'Ahadullah',
  role: 'Full Stack & AI Developer',
  location: 'Hyderabad, India',
  timeZone: 'Asia/Kolkata',
  city: 'Hyderabad',
  since: 2022,
  degree: 'MCA · Osmania University',
  pitch:
    'I build production-ready web apps, AI tools and e-commerce platforms for startups, small businesses and international clients, from the first idea to launch.',
  status: 'Open to freelance & full-time',
  email: 'ahad53344@gmail.com',
  phone: { display: '+91 63016 55968', href: 'tel:+916301655968' },
  whatsapp: 'https://wa.me/916301655968',
  /** Full https:// address of the free sample page. While this is empty, its button stays hidden. */
  freeSample: 'https://free-sample.ahad53344.workers.dev',
  socials: [
    { name: 'GitHub', href: 'https://github.com/ahad5333' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/mohammed-ahadullah-962951200/' },
    { name: 'Instagram', href: 'https://www.instagram.com/__ahdxx04__/' },
    { name: 'WhatsApp', href: 'https://wa.me/916301655968' },
  ],
}

export const menu = [
  { label: 'Home', href: '#top', image: '/images/hero-cutout.webp' },
  { label: 'Work', href: '#work', image: '/images/ai_summarizer_3d.webp' },
  { label: 'Experience', href: '#experience', image: '/images/profile_about.webp' },
  { label: 'The Lab', href: '#lab', image: '/images/fraud_detection_3d.webp' },
  { label: 'Services', href: '#services', image: '/images/strip-maroon.webp' },
  { label: 'Contact', href: '#contact', image: '/images/strip-bw.webp' },
]

/** Keycap colourways: the hero keycap cycles through these on click. */
export const colourways = [
  { name: 'Red Line', body: '#E8191F', legend: '#F4F2EE', roughness: 0.3, metalness: 0 },
  { name: 'Midnight', body: '#121212', legend: '#FF3B3B', roughness: 0.26, metalness: 0 },
  { name: 'Paper', body: '#ECE9E3', legend: '#111111', roughness: 0.42, metalness: 0 },
  { name: 'Chrome', body: '#C9C9C9', legend: '#E8191F', roughness: 0.12, metalness: 1 },
] as const

export type Colourway = (typeof colourways)[number]

/** Message section: words wrapped in *asterisks* get the red accent. */
export const message =
  'I turn *ideas* into production-ready web apps, *AI tools* and online stores, built on years of working with *data*, and I ship them *fast*.'

/* ---------------- Photo strip ("Behind the build") ---------------- */

export type StripPanel =
  | { type: 'intro' }
  | { type: 'photo'; src: string; caption: string; alt: string; pos?: string }
  | { type: 'quote'; text: string; by: string }
  | { type: 'stat'; value: string; label: string; meta: string; tone: 'red' | 'dark' | 'light' }

export const strip: StripPanel[] = [
  { type: 'intro' },
  { type: 'photo', src: '/images/profile.webp', caption: 'Focus mode', alt: 'Ahad working on a laptop against a red wall', pos: '50% 62%' },
  { type: 'quote', text: 'I’ve built and contributed to real products, not just demos.', by: 'Ahad' },
  { type: 'photo', src: '/images/strip-bw.webp', caption: 'Off the clock', alt: 'Black and white mirror selfie of Ahad in a knit sweater' },
  { type: 'stat', value: '35%', label: 'faster load times on noon’s e-commerce frontend', meta: 'noon · Web Developer · 2024–25', tone: 'red' },
  { type: 'photo', src: '/images/profile_about.webp', caption: 'Coworking days', alt: 'Ahad smiling in a coworking space, holding a coffee', pos: '50% 30%' },
  { type: 'stat', value: 'Employee of the Month', label: 'for accuracy in classifying Google Help Center data for NLP model training', meta: 'TP · Data Analyst · 2022', tone: 'dark' },
  { type: 'photo', src: '/images/strip-maroon.webp', caption: 'Weekend mode', alt: 'Mirror selfie of Ahad in a maroon sweater' },
  { type: 'quote', text: 'What ties all of this together is my interest in building reliable systems.', by: 'Ahad' },
  { type: 'stat', value: '20', label: 'projects in the Hall of Fame, from client sites to ML models', meta: 'Keep scrolling ↓', tone: 'light' },
]

/* ---------------- Project Hall of Fame ---------------- */

type Way = { body: string; legend: string; roughness: number; metalness: number }
const W = {
  red: { body: '#E8191F', legend: '#F4F2EE', roughness: 0.3, metalness: 0 },
  deep: { body: '#8E0E12', legend: '#F4F2EE', roughness: 0.32, metalness: 0 },
  gloss: { body: '#121212', legend: '#FF3B3B', roughness: 0.18, metalness: 0 },
  matte: { body: '#1B1B1C', legend: '#F4F2EE', roughness: 0.68, metalness: 0 },
  paper: { body: '#ECE9E3', legend: '#111111', roughness: 0.42, metalness: 0 },
  paperRed: { body: '#ECE9E3', legend: '#C8101A', roughness: 0.42, metalness: 0 },
  cream: { body: '#EADBC2', legend: '#8A3A16', roughness: 0.5, metalness: 0 },
  chrome: { body: '#C9C9C9', legend: '#E8191F', roughness: 0.12, metalness: 1 },
  gold: { body: '#C9A24A', legend: '#111111', roughness: 0.2, metalness: 1 },
  shield: { body: '#0B0B0C', legend: '#FF3B3B', roughness: 0.55, metalness: 0 },
} satisfies Record<string, Way>

export type Project = {
  title: string
  legend: string
  way: Way
  kind: string
  blurb: string
  platforms?: string[]
  shot?: string
  tech: string[]
  live?: string
  repo?: string
}

const GH = 'https://github.com/ahad5333/'

export const projects: Project[] = [
  {
    title: 'Habibi Halal Express', shot: '/images/projects/habibi.webp',
    legend: 'order',
    way: W.red,
    kind: 'Client · New York',
    blurb: 'A full ordering system for a 24/7 halal restaurant in NYC: five platforms, one backend.',
    platforms: ['Website', 'Admin panel', 'Tablet app', 'Customer app', 'Wholesale app'],
    tech: ['React', 'Node.js'],
    live: 'https://habibihe.com',
  },
  { title: 'PaisaCalc', shot: '/images/projects/paisacalc.webp', legend: 'emi', way: W.paper, kind: 'Product · Fintech', blurb: 'Indian finance calculators that show their working.', tech: ['Next.js', 'TypeScript'], live: 'https://paisacalc-beta.vercel.app', repo: GH + 'paisacalc' },
  { title: 'Ahad Shield', legend: 'block', way: W.shield, kind: 'Product · Privacy', blurb: 'Blocks the ads and trackers that follow you while you scroll Google.', tech: ['Ad & tracker blocking'] },
  { title: 'RecruitPro OS', shot: '/images/projects/recruitpro.webp', legend: 'ats', way: W.chrome, kind: 'Client · HCTPL', blurb: 'AI recruitment platform for hiring teams.', tech: ['TypeScript', 'React', 'AI'], live: 'https://hctpl-recruiterpro-ai.vercel.app', repo: GH + 'hctpl-recruiterpro-ai' },
  { title: 'ClaudeSchool', shot: '/images/projects/claudeschool.webp', legend: 'llm', way: W.deep, kind: 'AI · Education', blurb: 'Hands-on lessons on how LLMs work, with live demos.', tech: ['React', 'Express', 'Claude API'], live: 'https://claude-school-weld.vercel.app', repo: GH + 'claude-school' },
  { title: 'Naufel Bakers', shot: '/images/projects/naufel.webp', legend: 'bake', way: W.cream, kind: 'Client · Bakery', blurb: 'Bakery storefront with a product gallery and ordering.', tech: ['React', 'TypeScript', 'Tailwind'], live: 'https://naufel-bakers-website.vercel.app', repo: GH + 'Naufel-Bakers-website' },
  { title: 'Opulent Vidya', shot: '/images/projects/opulent.webp', legend: 'edu', way: W.deep, kind: 'Client · EdTech', blurb: 'EdTech and study-abroad consultancy website.', tech: ['TypeScript', 'React'], live: 'https://opulent-vidya.vercel.app', repo: GH + 'opulent-Vidya' },
  { title: 'HCTPL Website', legend: 'ui', way: W.paperRed, kind: 'Client · HCTPL', blurb: 'Animated AI company site with a careers module.', tech: ['Next.js', 'Tailwind', 'Framer Motion'], repo: GH + 'hctpl-Demo-project' },
  { title: 'ShopVista', shot: '/images/projects/shopvista.webp', legend: 'cart', way: W.matte, kind: 'Web app · E-commerce', blurb: 'Full-stack store, from product browsing to checkout.', tech: ['TypeScript', 'React', 'Node.js', 'MongoDB'], live: 'https://shop-vista-full-stack-web-applicati.vercel.app', repo: GH + 'ShopVista----Full-Stack-Web-Application' },
  { title: 'VociAi', legend: 'voice', way: W.gold, kind: 'AI · Audio', blurb: 'Turns text into natural-sounding voice audio.', tech: ['TypeScript', 'React', 'AI Audio API'], repo: GH + 'VociAi' },
  { title: 'AI Summarizer', legend: 'tldr', way: W.red, kind: 'AI · Chatbot', blurb: 'Personal chatbot that condenses long articles.', tech: ['React', 'TypeScript', 'Gemini API'], repo: GH + 'personal-chat-bot' },
  { title: 'AI Traffic Intelligence', legend: 'flow', way: W.paper, kind: 'AI · Computer vision', blurb: 'Reads number plates and analyses traffic patterns.', tech: ['Python', 'OpenCV', 'TensorFlow'], repo: GH + 'AI-Traffic-Intelligence-System' },
  { title: 'Fraud Detection', legend: 'alert', way: W.gloss, kind: 'ML · Finance', blurb: 'Flags fraudulent card transactions in imbalanced data.', tech: ['Python', 'Scikit-Learn', 'Pandas'], repo: GH + 'Credit-Card-Fraud-Detection-Machine-Learning-Project' },
  { title: 'Flavour Fleet India', legend: 'fleet', way: W.deep, kind: 'Web app · Food', blurb: 'Food delivery with menus, ordering and order tracking.', tech: ['React', 'Node.js', 'Express', 'MongoDB'], repo: GH + 'FlavourFleetIndia' },
  { title: 'QuickBite', legend: 'bite', way: W.paperRed, kind: 'Web app · Food', blurb: 'Food ordering with a live admin status panel.', tech: ['TypeScript', 'React', 'Node.js', 'MongoDB'], repo: GH + 'QuickBite' },
  { title: 'TechHireHub', legend: 'jobs', way: W.chrome, kind: 'Web app · Jobs', blurb: 'Job portal that pulls live listings from Google APIs.', tech: ['TypeScript', 'React', 'Node.js'], repo: GH + 'TechHireHub' },
  { title: 'House Price Prediction', legend: 'price', way: W.matte, kind: 'ML · Real estate', blurb: 'Predicts property prices from location and size.', tech: ['Python', 'Scikit-Learn', 'Pandas'], repo: GH + 'House-price-prediction-system' },
  { title: 'Sales Dashboard', legend: 'kpi', way: W.cream, kind: 'Data · Analytics', blurb: 'Streamlit dashboard that turns sales CSVs into insight.', tech: ['Python', 'Streamlit', 'Matplotlib'], repo: GH + 'Sales-dashboard-project' },
  { title: 'Video Uploader', legend: 'rec', way: W.red, kind: 'Web app · Media', blurb: 'Upload, store and stream video content.', tech: ['TypeScript', 'Node.js', 'Express'], repo: GH + 'video-uploader-full-stack-application' },
]

export const nextProject = { title: 'Your project', legend: 'next', way: W.gloss, kind: 'Open slot', blurb: 'The next keycap is yours. Tell me what you’re building.' }

/* ---------------- Experience ---------------- */

export const careerStats = [
  { value: 5, suffix: '', label: 'Roles across data, e-commerce and full stack' },
  { value: 4, suffix: '+', label: 'Years in tech, since July 2022' },
  { value: 59, suffix: '', label: 'Public repositories on GitHub' },
  { value: 35, suffix: '%', label: 'Faster load times shipped at noon' },
]

export type Role = {
  years: string
  role: string
  company: string
  where: string
  dates: string
  highlight: string
  badge?: string
  points: string[]
  tech: string[]
}

export const experience: Role[] = [
  {
    years: '2025—Now',
    role: 'Full Stack Engineer',
    company: 'Freelance',
    where: 'Remote · US client',
    dates: 'Nov 2025 – Present',
    highlight: 'End-to-end app for a US client',
    points: [
      'Designing and building a full-stack web application for a US-based client: UI, REST API design, database architecture and production deployment.',
      'Owning the project end to end as an independent contractor, from feature scoping through implementation, testing and deployment.',
      'Building websites with online ordering, booking and e-commerce for small businesses.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'AWS', 'System Design'],
  },
  {
    years: '2025',
    role: 'Full-stack Developer Intern',
    company: 'Teks Academy',
    where: 'Hyderabad · Hybrid',
    dates: 'May 2025 – Oct 2025',
    highlight: 'Three products shipped in a team',
    points: [
      'Developed a food delivery application, improving user experience and accessibility.',
      'Built an automation chatbot messaging app with the team, streamlining communication.',
      'Designed and launched a bakery website that showcases products and lifts its online presence.',
    ],
    tech: ['React.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    years: '2024—25',
    role: 'Web Developer',
    company: 'noon',
    where: 'Dubai · Remote',
    dates: 'May 2024 – Apr 2025',
    highlight: 'Load times cut by up to 35%',
    points: [
      'Built and maintained responsive e-commerce frontends: authentication, carts, checkout flows and admin dashboards.',
      'Cut load times by up to 35% and made API usage more efficient for a smoother customer experience.',
      'Integrated third-party APIs, including payment gateways and secure authentication modules.',
      'Worked with backend developers and designers on new features, troubleshooting and feature prioritisation.',
    ],
    tech: ['React.js', 'JavaScript', 'API Integration', 'E-Commerce', 'Performance'],
  },
  {
    years: '2023—24',
    role: 'Data Management & Automation Intern',
    company: 'THENX Digital',
    where: 'Bangalore · Remote',
    dates: 'Feb 2023 – Apr 2024',
    highlight: 'Clean catalogues for e-commerce',
    points: [
      'Entered and validated FMCG product information to keep product catalogues clean and reliable.',
      'Matched and categorised products against retail data, improving e-commerce listings.',
      'Learned product lifecycles, naming conventions and regional branding variations while working fully remote.',
    ],
    tech: ['Python', 'Automation', 'Data Management', 'Product Matching'],
  },
  {
    years: '2022',
    role: 'Data Analyst',
    company: 'TP',
    where: 'Google Help Center team',
    dates: 'Jul 2022 – Dec 2022',
    highlight: 'Employee of the Month',
    badge: 'Award',
    points: [
      'Categorised large volumes of Google Help Center support data, improving search accuracy and efficiency.',
      'Structured chatbot training input and passed clean, verified datasets to the MLOps team, improving NLP model performance.',
      'Logged anomalies, false positives and misclassifications to support iterative ML improvements; peer-reviewed junior analysts’ datasets.',
      'Named Employee of the Month for accuracy in data classification and proactive collaboration.',
    ],
    tech: ['Data Analysis', 'Data Validation', 'NLP', 'MLOps Support'],
  },
]

export const education = [
  { title: 'Master of Computer Applications', where: 'Osmania University', years: '2023 – 2024' },
  { title: 'BSc Computer Science', where: 'Osmania University', years: '2019 – 2021' },
]

export const certifications = [
  'Learning Graphic Design: Core Principles for Visual Design',
  'Basic to Advanced SQL',
  'Advanced Business Analysis Masterclass',
  'Basic to Advanced Power BI',
]

export const languages = ['English', 'Hindi', 'Telugu']

/* ---------------- The Lab ---------------- */

export type LabItem = { slug: string; name: string; desc: string; tech: string[]; year: number; href: string }

const repo = (name: string) => `https://github.com/ahad5333/${name}`

export const lab: { group: string; items: LabItem[] }[] = [
  {
    group: 'apps & tools',
    items: [
      { slug: 'job-tracker', name: 'Job Tracker', desc: 'Mini CRM for job applications, with JWT login.', tech: ['Vue', 'Flask', 'JWT'], year: 2025, href: repo('Job-Tracker') },
      { slug: 'job-alerts', name: 'Job Alert Dashboard', desc: 'Scrapes GulfTalent and NaukriGulf, filters by keyword, refreshes every minute.', tech: ['Python', 'Selenium'], year: 2025, href: repo('job_alert_scrapping') },
      { slug: 'tripnest', name: 'TripNest', desc: 'Keeps trips, expenses and flight details in one place.', tech: ['TypeScript', 'Gemini API'], year: 2025, href: repo('TripNest') },
      { slug: 'daily-tasks', name: 'Daily Tasks', desc: 'A to-do app built around my own working routine.', tech: ['TypeScript'], year: 2026, href: repo('Todo-application') },
      { slug: 'image-classifier', name: 'AI Image Classifier', desc: 'Labels uploaded images with a confidence score, right in the browser.', tech: ['JavaScript', 'TensorFlow.js'], year: 2026, href: repo('AI-Image-Classifier') },
      { slug: 'pokemon-math', name: 'Pokémon Math Trainer', desc: 'Story-driven maths practice with a FastAPI backend.', tech: ['Python', 'FastAPI'], year: 2025, href: repo('PokemonProject') },
    ],
  },
  {
    group: 'games',
    items: [
      { slug: 'snake', name: 'Snake', desc: 'Classic snake in Python turtle, written to practise OOP and inheritance.', tech: ['Python', 'Turtle'], year: 2025, href: repo('snakeGame') },
      { slug: 'turtle-race', name: 'Turtle Racing', desc: 'Bet on a coloured turtle, then watch the race.', tech: ['Python', 'Turtle'], year: 2025, href: repo('Turtle_racing_game') },
    ],
  },
  {
    group: 'notes',
    items: [
      { slug: 'system-design', name: 'System Design Roadmap', desc: 'System design from beginner to advanced, in one place.', tech: ['Notes'], year: 2026, href: repo('System-Design-Roadmap') },
      { slug: 'data-cleaning', name: 'Data Cleaning Notes', desc: 'Detailed notes on cleaning data for analysis.', tech: ['Notes', 'Data'], year: 2026, href: repo('Data-Cleaning-Notes') },
      { slug: 'django-tailwind', name: 'Django + Tailwind Setup', desc: 'Step-by-step install, minus the usual errors.', tech: ['Django', 'Tailwind'], year: 2025, href: repo('Django-tailwind-installation-notes') },
    ],
  },
  {
    group: 'practice reps',
    items: [
      { slug: 'practice', name: 'Docker, Kafka, Next.js, React', desc: 'Learned by building small things, one repo at a time.', tech: ['Docker', 'Kafka', 'Next.js', 'React'], year: 2024, href: 'https://github.com/ahad5333?tab=repositories' },
    ],
  },
]

/* ---------------- Services ---------------- */

export const services = [
  {
    key: 'web',
    legend: 'web',
    title: 'Web development',
    lede: 'Fast, responsive websites and storefronts that customers can actually use.',
    items: ['Custom websites in React, Next.js and TypeScript', 'E-commerce and online ordering', 'Modern, responsive UI and UX', 'Maintenance and performance tuning'],
    proof: 'Habibi Halal Express · Naufel Bakers · ShopVista',
  },
  {
    key: 'apps',
    legend: 'app',
    title: 'Apps & full stack',
    lede: 'Web and mobile apps, with the backend, APIs and database behind them.',
    items: ['Full-stack application development', 'REST API design and integration', 'Database design and development', 'Mobile apps for customers and staff'],
    proof: 'Habibi’s customer, tablet and wholesale apps · Flavour Fleet India',
  },
  {
    key: 'ai',
    legend: 'ai',
    title: 'AI & machine learning',
    lede: 'Practical AI features: assistants, automation and models that earn their keep.',
    items: ['Generative AI and LLM integration', 'RAG-based assistants and chatbots', 'Intelligent workflow automation', 'Machine learning models'],
    proof: 'RecruitPro OS · AI Summarizer · Fraud Detection',
  },
  {
    key: 'data',
    legend: 'data',
    title: 'Data & dashboards',
    lede: 'Turn messy data into dashboards and reports people check every day.',
    items: ['Data analytics and visualisation', 'Python and SQL automation', 'Business intelligence dashboards', 'Data processing and management'],
    proof: 'Sales Dashboard · data roles at TP and THENX',
  },
  {
    key: 'ship',
    legend: 'ship',
    title: 'Deploy & support',
    lede: 'Get it live, keep it fast and keep it running.',
    items: ['Deployment and hosting', 'AWS integration', 'Performance optimisation', 'Technical support and basic technical SEO'],
    proof: 'Load times cut by up to 35% at noon',
  },
]

export const audiences = [
  'Startups building an MVP',
  'Business owners who need a site or app',
  'Agencies that need an extra developer',
  'Founders with a new product idea',
  'Teams adding AI and automation',
  'International clients',
]

export const process = [
  { title: 'Share the idea', text: 'You don’t need every technical detail. Send the idea, the requirements or the problem.' },
  { title: 'Agree the scope', text: 'We settle what gets built first, how long it takes and what it costs.' },
  { title: 'Build and ship', text: 'I design, build, test and deploy it, end to end.' },
  { title: 'Look after it', text: 'Fixes, improvements and support once it’s live.' },
]

export const projectTypes = ['Website', 'Web app', 'Mobile app', 'AI feature', 'Dashboard', 'Something else']
