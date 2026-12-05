import screenistaThumbnail from '../assets/screenista-thumbnail.jpg'
import screenistaTvThumbnail from '../assets/screenista-tv-thumbnail.jpg'
import rankevalThumbnail from '../assets/rankeval-thumbnail.jpg'

export const personalInfo = {
  name: 'Vineet Agrawal',
  shortName: 'Vineet',
  brandHandle: 'vineet.dev',
  initials: 'VA',
  role: 'MERN Stack & React Native Developer',
  experienceLabel: '3.5+ Years Experience',
  exactExperience: '3 years and 9 months',
  location: 'Bhopal, Madhya Pradesh, India',
  shortLocation: 'Bhopal, India',
  coordinates: "23°15' N · 77°24' E",
  email: 'vineetagrawal745@gmail.com',
  github: 'https://github.com/Vineet745',
  linkedin: 'https://www.linkedin.com/in/vineet-agrawal1/',
  resumeUrl: '/Vineet_Agrawal_resume.pdf',
  company: 'Hackerkernel',
  availabilityText: 'Open to impactful full-stack & mobile opportunities',
}

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export const achievements = [
  {
    value: 3.5,
    decimals: 1,
    suffix: '+',
    label: 'Years Experience',
    detail: '3 yrs 9 mos building web & mobile systems',
  },
  {
    value: 4,
    decimals: 0,
    suffix: '+',
    label: 'Published Apps',
    detail: 'Live across Play Store, Android TV & Web',
  },
  {
    value: 4,
    decimals: 0,
    suffix: '',
    label: 'Projects Delivered',
    detail: 'End-to-end products shipped to users',
  },
  {
    value: 25,
    decimals: 0,
    suffix: '+',
    label: 'Technologies Worked With',
    detail: 'Frontend, backend, databases & cloud infra',
  },
]

export const aboutHighlights = [
  {
    eyebrow: '01 / JOURNEY',
    title: '3.5+ Years of Shipping Production Software',
    description:
      'Over 3 years and 9 months at Hackerkernel, I have grown from building UI features to architecting complete web, Android, and Android TV applications used in production.',
  },
  {
    eyebrow: '02 / FULL-STACK & MOBILE',
    title: 'Web, Backend & React Native Craft',
    description:
      'I bridge pixel-accurate React and Next.js interfaces, cross-platform React Native mobile apps, and resilient Node.js / Express APIs backed by MongoDB, MySQL, and Redis.',
  },
  {
    eyebrow: '03 / PROBLEM SOLVING',
    title: 'Clarity Over Complexity',
    description:
      'I break ambiguous product ideas into clean data models, real-time workflows, and maintainable modules — balancing rapid delivery with long-term code health.',
  },
  {
    eyebrow: '04 / SCALABILITY',
    title: 'Built for Real-World Reliability',
    description:
      'From Socket.io live synchronization and BullMQ background queues to Dockerized deployments on AWS EC2, I focus on systems that stay fast and dependable under real usage.',
  },
]

export const skillCategories = [
  {
    id: 'frontend',
    number: '01',
    title: 'Frontend & Mobile',
    subtitle: 'Responsive web interfaces & cross-platform native apps',
    accent: 'violet',
    items: [
      'React.js',
      'Next.js',
      'React Native',
      'JavaScript',
      'TypeScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
    ],
  },
  {
    id: 'backend',
    number: '02',
    title: 'Backend & Real-Time',
    subtitle: 'APIs, real-time communication & authentication systems',
    accent: 'sky',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Socket.io',
      'JWT Authentication',
      'BullMQ',
    ],
  },
  {
    id: 'database',
    number: '03',
    title: 'Database & ORM',
    subtitle: 'Structured relational schemas & flexible document stores',
    accent: 'emerald',
    items: ['MongoDB', 'MySQL', 'Sequelize ORM'],
  },
  {
    id: 'tools',
    number: '04',
    title: 'Tools & Technologies',
    subtitle: 'Caching, payments, containerization & cloud deployment',
    accent: 'amber',
    items: [
      'Git',
      'GitHub',
      'Postman',
      'Firebase',
      'Redis',
      'Docker',
      'AWS',
      'Razorpay',
    ],
  },
]

export const projects = [
  {
    number: '01',
    category: 'WEB & MOBILE PLATFORM',
    title: 'Screenista',
    description:
      'An intelligent digital advertising platform for discovering screens, launching campaigns, and managing content playback across connected displays.',
    features: [
      'Campaign management & screen discovery across web and mobile',
      'Real-time status coordination between web dashboard and screens',
      'Published production web app and Android companion app on Google Play',
    ],
    stack: ['React.js', 'React Native', 'Node.js', 'Express.js', 'MongoDB'],
    image: screenistaThumbnail,
    imageType: 'mobile',
    demo: 'https://app.screenista.ai/',
    app: 'https://play.google.com/store/apps/details?id=com.screenista',
    github: 'https://github.com/Vineet745',
  },
  {
    number: '02',
    category: 'ANDROID APPLICATION',
    title: 'Rankeval',
    description:
      'A mobile application designed for tracking professional achievements and structuring clear, promotion-ready evaluation bullets with privacy at its core.',
    features: [
      'Structured achievement logging & evaluation bullet builder',
      'Security-first mobile UX with clean, distraction-free workflows',
      'Published and live for Android users on Google Play Store',
    ],
    stack: ['React Native', 'JavaScript', 'REST APIs', 'Android', 'Google Play'],
    image: rankevalThumbnail,
    imageType: 'mobile',
    demo: 'https://play.google.com/store/apps/details?id=com.rankeval',
    app: 'https://play.google.com/store/apps/details?id=com.rankeval',
    github: 'https://github.com/Vineet745',
  },
  {
    number: '03',
    category: 'ANDROID TV APPLICATION',
    title: 'Screenista Plus TV',
    description:
      'A dedicated Android TV player application built as part of the Screenista ecosystem to power digital signage and connected display playback.',
    features: [
      'Optimized big-screen Android TV interface and signage playback',
      'Seamless integration with the Screenista campaign ecosystem',
      'Distributed and maintained on the Google Play Store for TV devices',
    ],
    stack: ['React Native', 'Android TV', 'Socket.io', 'Node.js', 'Google Play'],
    image: screenistaTvThumbnail,
    imageType: 'tv',
    demo: 'https://play.google.com/store/apps/details?id=com.screenistaplustv',
    app: 'https://play.google.com/store/apps/details?id=com.screenistaplustv',
    github: 'https://github.com/Vineet745',
  },
]

export const applications = [
  {
    name: 'Screenista',
    type: 'Web Application',
    platform: 'Live Web App',
    kind: 'web',
    url: 'https://app.screenista.ai/',
  },
  {
    name: 'Screenista',
    type: 'Android App',
    platform: 'Google Play Store',
    kind: 'android',
    url: 'https://play.google.com/store/apps/details?id=com.screenista',
  },
  {
    name: 'Screenista Plus TV',
    type: 'Android TV App',
    platform: 'Google Play Store',
    kind: 'tv',
    url: 'https://play.google.com/store/apps/details?id=com.screenistaplustv',
  },
  {
    name: 'Rankeval',
    type: 'Android App',
    platform: 'Google Play Store',
    kind: 'android',
    url: 'https://play.google.com/store/apps/details?id=com.rankeval',
  },
]

export const experiences = [
  {
    period: '3 YEARS 9 MONTHS · PRESENT',
    role: 'MERN Stack & React Native Developer',
    company: 'Hackerkernel',
    location: 'Bhopal, Madhya Pradesh',
    summary:
      'Leading end-to-end engineering across full-stack web applications, cross-platform React Native mobile apps, and backend infrastructure for production client and product suites.',
    responsibilities: [
      'Architect and ship responsive web applications in React.js and Next.js alongside native-feeling Android apps in React Native.',
      'Design scalable REST APIs, real-time Socket.io channels, JWT authentication flows, and BullMQ / Redis background job pipelines.',
      'Manage relational and NoSQL data layers with MongoDB, MySQL, and Sequelize ORM, plus payment and cloud integrations via Razorpay, Firebase, Docker, and AWS EC2.',
    ],
    achievements: [
      'Delivered and shipped multiple live products across Web, Android, and Android TV (Screenista, Screenista Plus TV, Rankeval).',
      'Contributed consistently across frontend, backend, and deployment workflows over 3.5+ years of continuous product delivery.',
    ],
    technologies: [
      'React.js',
      'Next.js',
      'React Native',
      'Node.js',
      'Express.js',
      'Socket.io',
      'MongoDB',
      'MySQL',
      'Redis',
      'Docker',
      'AWS EC2',
    ],
  },
]
