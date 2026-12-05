import screenistaThumbnail from '../assets/screenista-thumbnail.jpg'
import screenistaTvThumbnail from '../assets/screenista-tv-thumbnail.jpg'
import rankevalThumbnail from '../assets/rankeval-thumbnail.jpg'

export const personalInfo = {
  name: 'Vineet Agrawal',
  shortName: 'Vineet',
  brandHandle: 'vineet.dev',
  initials: 'VA',
  role: 'Full Stack Developer · MERN Stack · React Native',
  experienceLabel: '3.5+ Years Experience',
  exactExperience: '3.5+ years',
  location: 'Bhopal, Madhya Pradesh, India',
  shortLocation: 'Bhopal, India',
  coordinates: "23°15' N · 77°24' E",
  phone: '+91 9584735927',
  email: 'vineetagrawal745@gmail.com',
  github: 'https://github.com/Vineet745',
  linkedin: 'https://www.linkedin.com/in/vineet-agrawal1/',
  resumeUrl: '/vineet-agrawal-resume.pdf',
  resumeFileName: 'Vineet-Agrawal-Resume.pdf',
  company: 'Hacker Kernel',
  availabilityText: 'Open to Full-Stack, MERN & React Native opportunities',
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
    detail: 'Building scalable web & mobile products',
  },
  {
    value: 4,
    decimals: 0,
    suffix: '+',
    label: 'Published Apps',
    detail: 'Live on Google Play Store, App Store & Web',
  },
  {
    value: 5,
    decimals: 0,
    suffix: '',
    label: 'Projects Delivered',
    detail: 'Web platforms, Android, iOS & Android TV',
  },
  {
    value: 28,
    decimals: 0,
    suffix: '+',
    label: 'Technologies Worked With',
    detail: 'Frontend, mobile, backend, DBs & cloud APIs',
  },
]

export const aboutHighlights = [
  {
    eyebrow: '01 / JOURNEY',
    title: '3.5+ Years Across Web & Mobile',
    description:
      'Building scalable web and cross-platform mobile applications with MongoDB, Express.js, React.js, Node.js, Next.js, and React Native — from architecture and testing to store release.',
  },
  {
    eyebrow: '02 / MOBILE LIFECYCLE',
    title: 'Android & iOS From a Single Codebase',
    description:
      'Experienced in shipping React Native apps to both Google Play Store and Apple App Store, including push notifications, deep linking, Google Ads, and subscription billing.',
  },
  {
    eyebrow: '03 / FULL-STACK',
    title: 'Real-Time Features & Resilient APIs',
    description:
      'Skilled in designing RESTful APIs, authentication flows, Redux Toolkit / RTK Query / TanStack Query state management, and real-time chat or live updates with Socket.io and WebSockets.',
  },
]

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Modern React & Next.js interfaces with clean state management',
    items: [
      'React.js',
      'Next.js',
      'React Native',
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Redux Toolkit',
      'RTK Query',
      'TanStack Query',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    subtitle: 'Scalable server logic, real-time sockets & authentication',
    items: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'Socket.io',
      'WebSockets',
      'JWT Authentication',
      'BullMQ',
      'Python (basic)',
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    subtitle: 'Cross-platform iOS, Android & Android TV delivery',
    items: [
      'React Native',
      'Android Studio',
      'Push Notifications',
      'Deep Linking',
      'Play Store & App Store Deployment',
    ],
  },
  {
    id: 'database',
    title: 'Databases & Cloud',
    subtitle: 'Data modeling, caching, third-party APIs & deployment',
    items: [
      'MongoDB',
      'MySQL',
      'Sequelize ORM',
      'Firebase',
      'Redis',
      'Docker',
      'AWS EC2',
      'Razorpay',
      'Google Maps API',
      'Spotify API',
      'Google Ads',
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Version control, API testing & everyday workflow',
    items: ['Git', 'GitHub', 'Postman', 'VS Code'],
  },
]

export const projects = [
  {
    number: '01',
    category: 'WEB & MOBILE PLATFORM',
    title: 'Screenista',
    description:
      'Digital advertising platform where users discover connected screens and schedule ad campaigns across 4 web panels and 2 mobile applications.',
    features: [
      'Advanced search & filtering plus AI-powered ad scheduling',
      'TanStack Query caching and request cancellation for fast APIs',
      'Launched on web and Android on the Google Play Store',
    ],
    stack: ['React Native', 'React.js', 'Next.js', 'Node.js', 'TanStack Query'],
    image: screenistaThumbnail,
    demo: 'https://app.screenista.ai/',
    app: 'https://play.google.com/store/apps/details?id=com.screenista',
    github: 'https://github.com/Vineet745',
  },
  {
    number: '02',
    category: 'WEB & MOBILE · IOS & ANDROID',
    title: 'RankEval',
    description:
      'Cross-platform mobile app and web task management platform featuring group formation, AI-driven categorization, social feed, and goals tracking.',
    features: [
      'Built from scratch for iOS & Android with React Native and Python',
      'Real-time chat, Facebook-style post interactions, and productivity dashboard',
      'Published on Google Play Store and Apple App Store',
    ],
    stack: ['React.js', 'React Native', 'Node.js', 'JavaScript', 'Python'],
    image: rankevalThumbnail,
    demo: 'https://play.google.com/store/apps/details?id=com.rankeval',
    app: 'https://play.google.com/store/apps/details?id=com.rankeval',
    github: 'https://github.com/Vineet745',
  },
  {
    number: '03',
    category: 'ANDROID TV APPLICATION',
    title: 'Screenista Plus TV',
    description:
      'Dedicated Android TV player application built as part of the Screenista suite to power digital signage and connected screen playback.',
    features: [
      'Big-screen Android TV playback interface for digital signage',
      'Synced with the Screenista campaign scheduling platform',
      'Published and available on Google Play for Android TV',
    ],
    stack: ['React Native', 'Android TV', 'Socket.io', 'Node.js'],
    image: screenistaTvThumbnail,
    demo: 'https://play.google.com/store/apps/details?id=com.screenistaplustv',
    app: 'https://play.google.com/store/apps/details?id=com.screenistaplustv',
    github: 'https://github.com/Vineet745',
  },
  {
    number: '04',
    category: 'MOBILE APP · IOS & ANDROID',
    title: 'ShowAlert',
    description:
      'Location- and music-preference-driven mobile app that alerts users about upcoming concerts and events in their city.',
    features: [
      'Spotify API integration to sync favorite artists and songs',
      'Advanced filtering by artist, genre, location, and date',
      'TanStack Query caching and push notifications for nearby events',
    ],
    stack: ['React Native', 'Node.js', 'Spotify API', 'TanStack Query'],
    github: 'https://github.com/Vineet745',
  },
  {
    number: '05',
    category: 'SOCIAL MOBILE APP',
    title: 'DogSocial',
    description:
      'Community social networking app connecting local dog owners through dog profiles, meetups, real-time chat, and a location-based feed.',
    features: [
      'Dog profile management, follow system, and meetup event creation',
      'Real-time direct chat powered by Node.js and Express.js APIs',
      'Google Maps and geolocation discovery for nearby posts and events',
    ],
    stack: ['React Native', 'Node.js', 'Express.js', 'Google Maps API'],
    github: 'https://github.com/Vineet745',
  },
]

export const applications = [
  {
    name: 'Screenista',
    type: 'Web Application',
    kind: 'web',
    url: 'https://app.screenista.ai/',
  },
  {
    name: 'Screenista',
    type: 'Android App',
    kind: 'android',
    url: 'https://play.google.com/store/apps/details?id=com.screenista',
  },
  {
    name: 'Screenista Plus TV',
    type: 'Android TV App',
    kind: 'tv',
    url: 'https://play.google.com/store/apps/details?id=com.screenistaplustv',
  },
  {
    name: 'RankEval',
    type: 'Android App',
    kind: 'android',
    url: 'https://play.google.com/store/apps/details?id=com.rankeval',
  },
]

export const experiences = [
  {
    period: 'JULY 2023 – PRESENT',
    role: 'Frontend Developer (MERN Stack & React Native)',
    company: 'Hacker Kernel',
    location: 'Bhopal, Madhya Pradesh',
    summary:
      'Building and shipping cross-platform React Native applications and full-stack MERN web platforms, managing builds, testing, and store releases.',
    responsibilities: [
      'Developed a real-time chat system using WebSockets, enabling live messaging, event creation, and post interactions.',
      'Implemented push notifications and deep linking to improve in-app navigation and user retention.',
      'Integrated Google Ads and subscription-based payment models, alongside Redux Toolkit and RTK Query state management.',
      'Integrated RESTful APIs built with Node.js and Express.js, backed by MongoDB and MySQL, with secure authentication flows.',
    ],
    achievements: [
      'Published multiple React Native applications on the Google Play Store and Apple App Store, managing builds, testing, and release cycles.',
      'Collaborated with QA to establish structured testing processes, reducing recurring bugs and improving release quality.',
    ],
    technologies: [
      'React.js',
      'Next.js',
      'React Native',
      'Redux Toolkit',
      'RTK Query',
      'TanStack Query',
      'Node.js',
      'Express.js',
      'WebSockets',
      'MongoDB',
      'MySQL',
      'Firebase',
    ],
  },
]

export const education = [
  {
    period: 'JULY 2016 – AUG 2019',
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Motilal Vigyan Mahavidyalaya (BU)',
    location: 'Bhopal, Madhya Pradesh',
  },
]
