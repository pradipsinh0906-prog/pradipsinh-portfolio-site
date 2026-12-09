import {
  Project,
  ExperienceItem,
  EducationItem,
  CertificationItem,
  GitHubRepoItem,
} from '../types/portfolio';

import englishUpImg from '../assets/images/project_englishup_1796706908472.jpg';
import storyTimeImg from '../assets/images/project_story_time_1796706908363.jpg';
import aashapuraTradersImg from '../assets/images/project_aashapura_traders_1796706911362.jpg';
import resumeAiImg from '../assets/images/project_resumeai_1795326503625.jpg';
import typeKaroImg from '../assets/images/project_typekaro_1795326503335.jpg';
import pitchSlapImg from '../assets/images/project_pitchslap_1794938499550.jpg';
import brewlyImg from '../assets/images/project_brewly_1794938499501.jpg';
import mathMagicImg from '../assets/images/project_math_magic_1794938499896.jpg';

export const PERSONAL_INFO = {
  name: 'Pradipsinh Jadeja',
  shortMark: 'PJ®',
  positioning: 'Independent Developer | Digital Product Builder',
  title: 'Python & Django Developer | AI Application Builder',
  location: 'Ahmedabad, India',
  email: 'pradipsinh0906@gmail.com',
  phone: '+91 97121 82021',
  phoneHref: 'tel:+919712182021',
  whatsappHref: 'https://wa.me/919712182021',
  linkedIn: 'https://www.linkedin.com/in/pradipsinh-jadeja/',
  github: 'https://github.com/pradipsinh0906-prog',
  resumeUrl: '/resume/Pradipsinh_Jadeja_Resume.pdf',
  heroSupportingText:
    "I'm Pradipsinh Jadeja, a Python & Django Developer creating modern web applications, AI-powered tools and digital products that solve real problems.",
  aboutParagraphs: [
    "I'm a software developer based in Ahmedabad, India, working across Python, Django, PHP, Magento 2, REST APIs and relational database engineering.",
    'Alongside backend architecture and database integration, I build AI-powered web applications using Gemini and Groq as well as Android applications in Kotlin and Jetpack Compose.',
    'My focus is writing dependable code, structuring clean systems, and shipping digital products that businesses and everyday users can open and rely on.',
  ],
};

export interface ExpertiseBlockItem {
  number: string;
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export const EXPERTISE_BLOCKS: ExpertiseBlockItem[] = [
  {
    number: '01',
    id: 'web',
    title: 'WEB DEVELOPMENT',
    summary: 'Modern responsive business websites and web experiences.',
    deliverables: ['React & TypeScript', 'Responsive Mobile Architecture', 'Clean UI Execution'],
  },
  {
    number: '02',
    id: 'backend',
    title: 'BACKEND ENGINEERING',
    summary: 'Python, Django, REST APIs and database-driven applications.',
    deliverables: ['Django MVT & FastAPI', 'Authentication & Access Control', 'MySQL & PostgreSQL Design'],
  },
  {
    number: '03',
    id: 'ai',
    title: 'AI-POWERED APPLICATIONS',
    summary: 'Gemini, Groq, LLM integrations and practical AI workflows.',
    deliverables: ['Structured JSON Outputs', 'RAG & Geospatial Grounding', 'Automated Document Parsing'],
  },
  {
    number: '04',
    id: 'android',
    title: 'ANDROID DEVELOPMENT',
    summary: 'Kotlin and Android applications.',
    deliverables: ['Jetpack Compose Screens', 'Responsive Touch Loops', 'Production APK Builds'],
  },
  {
    number: '05',
    id: 'solutions',
    title: 'DIGITAL BUSINESS SOLUTIONS',
    summary: 'Custom websites, business platforms and application development.',
    deliverables: ['Customer Enquiry Pathways', 'Product & Supply Catalogues', 'End-to-End Delivery'],
  },
];

export interface TechGroup {
  category: string;
  items: string[];
}

export const TECH_STACK_GROUPS: TechGroup[] = [
  {
    category: 'Backend',
    items: ['Python', 'Django', 'PHP', 'Magento 2', 'REST APIs'],
  },
  {
    category: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React'],
  },
  {
    category: 'Database',
    items: ['MySQL', 'PostgreSQL', 'SQLite'],
  },
  {
    category: 'AI & Automation',
    items: ['Gemini', 'Groq', 'LLMs', 'RAG Concepts', 'Prompt Engineering', 'AI Agents'],
  },
  {
    category: 'Mobile',
    items: ['Kotlin', 'Android'],
  },
  {
    category: 'Tools & Workflow',
    items: ['Git', 'GitHub', 'Jira'],
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discuss',
    description: 'Understand the business, goals and project requirements.',
    detail: 'Clarify audience, user actions, constraints, and technical priorities before writing code.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Define the visual architecture, user flow and technical plan.',
    detail: 'Map routes, responsive layouts, database models, and API contracts for clean execution.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Develop, test and refine the digital product.',
    detail: 'Ship responsive frontend interfaces, dependable backend services, and verify across devices.',
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Deploy the solution and deliver the final project.',
    detail: 'Configure production hosting, verify performance, and hand over clean maintainable code.',
  },
] as const;

export const LOGO_LOOP_TOOLS: { name: string; tag: string }[] = [
  { name: 'Python', tag: 'PY' },
  { name: 'Django', tag: 'DJ' },
  { name: 'React', tag: 'RE' },
  { name: 'MySQL', tag: 'MY' },
  { name: 'PostgreSQL', tag: 'PG' },
  { name: 'Gemini', tag: 'GM' },
  { name: 'Groq', tag: 'GQ' },
  { name: 'Kotlin', tag: 'KT' },
  { name: 'Git', tag: 'GT' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'infinite-soft-tech',
    role: 'Django Intern',
    company: 'Infinite Soft Tech',
    location: 'Ahmedabad, India',
    period: 'December 2025 – April 2026',
    responsibilities: [
      'Python and Django development across full-stack web applications',
      'Frontend implementation with HTML, CSS, Bootstrap, and JavaScript',
      'Relational database modeling with SQLite and MySQL',
      'User authentication systems and role-based access control',
      'REST API design and backend debugging for frontend-backend integration',
      'GitHub version control with structured branching workflows',
    ],
    technologies: ['Python', 'Django', 'HTML', 'CSS', 'Bootstrap', 'JavaScript', 'SQLite', 'MySQL', 'GitHub'],
  },
  {
    id: 'kitchen365',
    role: 'Software Engineer',
    company: 'Kitchen365',
    location: 'Ahmedabad, India',
    period: 'February 2024 – December 2025',
    responsibilities: [
      'Magento 2 custom module development and e-commerce feature enhancements',
      'Cart and checkout customizations for production storefronts',
      'Product, customer, and admin panel functionality customization',
      'API and third-party service integrations for automated data workflows',
      'MySQL query optimization and database architecture maintenance',
      'Bug fixing, performance tuning, and production support',
    ],
    technologies: ['Magento 2', 'PHP', 'MySQL', 'JavaScript', 'REST APIs', 'Git'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'resumeai',
    title: 'AI Resume Reviewer',
    category: 'AI / Web Application',
    featured: true,
    badge: 'ResumeAI',
    image: resumeAiImg,
    description:
      'A free AI resume checker. Upload your resume as a PDF, optionally paste a job description, and get a score out of 100 with strengths, weaknesses and concrete improvement tips.',
    technologies: ['Python', 'FastAPI', 'LangChain', 'Groq', 'PyPDF2', 'JavaScript'],
    github: 'https://github.com/pradipsinh0906-prog/resumeai-site',
    liveDemo: 'https://resumeai-check.netlify.app/',
    liveLabel: 'View Live Project',
    features: [
      'PDF upload (up to 10 MB) with text extraction',
      'Optional job description, so the resume is also judged against the target role',
      'Score out of 100 with a clear headline and summary',
      'Strengths, weaknesses, improvement suggestions and missing ATS keywords',
      'Friendly error messages for scanned or unreadable PDFs',
    ],
    problem:
      'Evaluating a resume clearly—both on its own and against a specific job description—can be difficult when uploaded PDFs fail silently or feedback lacks concrete improvement tips and missing ATS keywords.',
    solution:
      'Built ResumeAI with a Python, FastAPI, LangChain, Groq, and PyPDF2 backend on Render and a JavaScript frontend on Netlify. Users upload a PDF resume (up to 10 MB), optionally paste a target job description, and receive a score out of 100 with a clear headline, summary, strengths, weaknesses, improvement suggestions, and missing ATS keywords.',
    challenges: [
      'Handling PDF uploads up to 10 MB and extracting readable text with PyPDF2.',
      'Detecting scanned or unreadable PDFs and returning friendly error messages to the user.',
      'Combining resume evaluation with an optional target job description in a single structured score out of 100 alongside strengths, weaknesses, improvement tips, and missing ATS keywords.',
    ],
    learned: [
      'Building PDF upload and text extraction endpoints with FastAPI and PyPDF2.',
      'Using LangChain and Groq to produce structured resume feedback, scoring out of 100, and missing ATS keyword analysis.',
      'Connecting a JavaScript frontend on Netlify with a Python FastAPI backend hosted on Render.',
    ],
  },
  {
    id: 'pitchslap',
    title: 'PitchSlap',
    category: 'AI / Web Product',
    featured: true,
    badge: 'Gemini API',
    image: pitchSlapImg,
    description:
      'A satirical startup-pitch generator that randomly combines industries, problems, and tech buzzwords into absurd, Silicon-Valley-style pitches using the Gemini API.',
    technologies: ['Gemini API', 'React', 'TypeScript'],
    github: 'https://github.com/pradipsinh0906-prog/pitchslap',
    liveDemo: 'https://pitchslap-pgc6.onrender.com/',
    liveLabel: 'View Live Project',
    features: [
      'Instant AI-generated satirical pitch on demand',
      'Random industry/problem/buzzword combination engine',
      'Clean, fast single-page interface',
    ],
    problem:
      'Silicon Valley elevator pitches and startup jargon often sound so inflated that it is hard to distinguish hype from reality. Creating satirical parodies manually is slow, while raw LLM prompts often return lukewarm corporate summaries rather than sharp comedic timing.',
    solution:
      'Engineered an instant pitch generator combining a pseudo-random seed engine (industries, problems, absurd buzzwords) with prompt-calibrated Google Gemini API calls to dynamically craft startup pitches and fictional problem-solution pairings in a single click.',
    challenges: [
      'Prompt engineering Gemini with few-shot satirical conditioning to maintain sharp Silicon Valley parody humor without slipping into generic tech jargon.',
      'Creating a snappy, responsive client UI with instant feedback loops while orchestrating generative API requests.',
      'Managing state transitions between random parameter shuffles and asynchronous AI generation smoothly.',
    ],
    learned: [
      'Fine-tuning Gemini API system instructions for creative personas and tone control.',
      'Designing clean, distraction-free single-page React interfaces with robust loading and error recovery states.',
      'Deploying modern TypeScript applications to Render with streamlined build pipelines.',
    ],
  },
  {
    id: 'brewly',
    title: 'Brewly',
    category: 'AI / Location Discovery',
    featured: true,
    badge: 'Gemini + Google Places',
    image: brewlyImg,
    description:
      'An AI-powered cafe discovery platform that helps users find the right cafe nearby, combining Gemini with real Google Places data.',
    technologies: ['Gemini API', 'Google Places API', 'React', 'TypeScript'],
    github: 'https://github.com/pradipsinh0906-prog/brewly-cafe-finder',
    liveDemo: 'https://brewly-cafe-finder.netlify.app/',
    liveLabel: 'View Live Project',
    features: [
      'AI-assisted cafe recommendations',
      'Google Places integration for real location data',
      'Clean, simple discovery interface built for everyday use',
    ],
    problem:
      'Finding the ideal cafe matching specific work or leisure vibes (e.g. reliable power outlets, quiet ambiance, specialty pour-overs) is frustrating using conventional map apps that only show generic star ratings and raw addresses.',
    solution:
      'Architected Brewly to bridge generative AI semantic intelligence with authentic Google Places geographical and business data. Gemini analyzes user preferences and query vibes, pairing recommendations with real-time locations, ratings, and operating statuses.',
    challenges: [
      'Grounding Gemini recommendations in actual, verified Google Places metadata to prevent hallucinations of fake cafe venues.',
      'Optimizing API calls to manage latency and respect Google Places API quota thresholds effectively.',
      'Designing a frictionless, mobile-responsive discovery UI that lets users filter by vibe, distance, and working environment.',
    ],
    learned: [
      'Integrating external Google Places REST APIs within modern React/TypeScript architectures.',
      'Grounding LLM reasoning against structured external geospatial databases for trustworthy user experiences.',
      'Implementing effective caching mechanisms to improve perceived performance and reduce duplicate API requests.',
    ],
  },
  {
    id: 'englishup',
    title: 'EnglishUp',
    category: 'AI / Learning App',
    featured: true,
    badge: 'Language Learning',
    image: englishUpImg,
    description:
      'An AI English tutor for Gujarati and Hindi speakers. Practice speaking, reading, writing, vocabulary and grammar.',
    technologies: ['React', 'TypeScript', 'AI / LLM', 'Vercel'],
    liveDemo: 'https://englishup-virid.vercel.app/',
    liveLabel: 'View Live Project',
    features: [
      'Bilingual support tailored for Gujarati and Hindi speakers',
      'Guided speaking, reading, and writing practice modes',
      'Interactive vocabulary building and grammar exercises',
    ],
    problem:
      'Gujarati and Hindi speakers learning English often struggle with generic apps that do not bridge native language context with everyday speaking, reading, writing, vocabulary, and grammar practice.',
    solution:
      'Built EnglishUp as an AI English tutor designed specifically for Gujarati and Hindi speakers, combining conversational speaking practice, reading comprehension, writing feedback, vocabulary drills, and grammar lessons in one web app.',
    challenges: [
      'Structuring bilingual explanations so learners can connect Gujarati and Hindi concepts naturally to English grammar and vocabulary.',
      'Designing a clean mobile-first practice flow across speaking, reading, writing, and grammar modes.',
      'Keeping AI tutor responses clear, encouraging, and practical for everyday learners.',
    ],
    learned: [
      'Designing accessible bilingual AI learning workflows for regional-language learners.',
      'Balancing structured grammar and vocabulary drills with conversational AI speaking practice.',
      'Deploying fast, responsive web experiences on Vercel.',
    ],
  },
  {
    id: 'story-time',
    title: 'Story Time',
    category: 'Web / Audio Experience',
    featured: true,
    badge: 'Illustrated Stories',
    image: storyTimeImg,
    description:
      'Illustrated fairy tales, moral stories and Gujarati folk tales in English and Gujarati, with calm bedtime audio.',
    technologies: ['React', 'TypeScript', 'Web Audio', 'Cloudflare Pages'],
    liveDemo: 'https://story-time-1jn.pages.dev/',
    liveLabel: 'View Live Project',
    features: [
      'Illustrated fairy tales, moral stories, and Gujarati folk tales',
      'Bilingual reading experience in English and Gujarati',
      'Calm bedtime audio narration for relaxed listening',
    ],
    problem:
      'Families looking for gentle bedtime stories often have to jump between cluttered ad-heavy pages or lack well-presented bilingual English and Gujarati folk and moral tales with soothing audio.',
    solution:
      'Created Story Time as a serene, illustrated reading and listening experience featuring classic fairy tales, moral stories, and Gujarati folk tales in both English and Gujarati alongside calm bedtime audio.',
    challenges: [
      'Creating a tranquil, distraction-free reading layout that feels warm and readable on phones at night.',
      'Pairing bilingual English and Gujarati story text cleanly with illustrated scenes.',
      'Integrating smooth, gentle bedtime audio playback controls across mobile and desktop browsers.',
    ],
    learned: [
      'Designing calm editorial typography and bilingual reading flows for English and Gujarati scripts.',
      'Building reliable browser audio playback experiences suited for bedtime listening.',
      'Shipping lightweight static web apps on Cloudflare Pages.',
    ],
  },
  {
    id: 'math-magic',
    title: 'Math Magic',
    category: 'Android Application',
    featured: true,
    badge: 'Kotlin & Jetpack Compose',
    image: mathMagicImg,
    description:
      'An interactive, gamified Android math learning application for kids designed with speed quizzes, balloon-popping arithmetic challenges, pair matching, and instant star rewards.',
    technologies: ['Android', 'Kotlin', 'Jetpack Compose'],
    downloadUrl:
      'https://github.com/pradipsinh0906-prog/math-magic-app/releases/latest/download/MathMagic.apk',
    downloadNote: 'Android only. Allow installs from this source when prompted.',
    features: [
      'Gamified math modes: Speed Quiz, Balloon Pop, and Match Pairs',
      'Multi-level addition, subtraction, multiplication & division practice',
      'Interactive star rewards system to encourage daily learning',
      'Responsive, touch-optimized Jetpack Compose UI for tablets and phones',
    ],
    problem:
      'Traditional math flashcards and repetitive worksheets quickly disengage young learners, making foundational arithmetic feel stressful rather than fun.',
    solution:
      'Built Math Magic with Jetpack Compose as a vibrant, distraction-free Android application. Combined tactile mechanics (popping answer balloons, timed speed challenges, card matching) with progressive difficulty levels to build arithmetic fluency through play.',
    challenges: [
      'Designing smooth animations and stateful game loops in declarative Jetpack Compose without frame drops on budget Android devices.',
      'Balancing pedagogical math progression with dynamic game pacing so arithmetic remains engaging for young children.',
      'Managing local state, high scores, and star achievements reliably without requiring accounts or ads.',
    ],
    learned: [
      'Deep dive into Jetpack Compose UI architecture, Canvas animations, and state hoisting patterns.',
      'Packaging, signing, and releasing production-ready APK bundles via GitHub Releases.',
      'Child-friendly UX principles: large touch targets, high-contrast visual cues, and instant feedback.',
    ],
  },
  {
    id: 'typekaro',
    title: 'TypeKaro',
    category: 'Web Utility',
    featured: true,
    badge: 'Speed Practice',
    image: typeKaroImg,
    description:
      'A free typing speed test and touch typing practice site. It shows live WPM and accuracy, and tracks your progress, streaks and weak keys.',
    technologies: ['JavaScript', 'HTML', 'CSS', 'Netlify'],
    github: 'https://github.com/pradipsinh0906-prog/typekaro',
    liveDemo: 'https://typekaro-online.netlify.app/',
    liveLabel: 'View Live Project',
    features: [
      'Typing speed test with live WPM and accuracy',
      'Touch typing lessons',
      'Weak key drills',
      'Progress and streak tracking',
    ],
    problem:
      'Learners practicing touch typing need a free web tool that measures live WPM and accuracy while helping them practice touch typing lessons, work on weak keys, and keep track of streaks and progress.',
    solution:
      'Created TypeKaro and deployed it on Netlify, bringing together a typing speed test with live WPM and accuracy, touch typing lessons, targeted weak key drills, and progress and streak tracking.',
    challenges: [
      'Updating live WPM and accuracy in real time during typing speed tests.',
      'Identifying weak keys so users can focus practice through targeted weak key drills.',
      'Organizing typing speed tests, touch typing lessons, and progress and streak tracking in a single web site.',
    ],
    learned: [
      'Implementing real-time WPM and accuracy calculation during typing tests.',
      'Structuring touch typing lessons alongside targeted weak key drills.',
      'Tracking user progress and streaks and deploying the web application on Netlify.',
    ],
  },
  {
    id: 'aashapura-traders',
    title: 'Aashapura Traders',
    category: 'Business Website',
    featured: true,
    badge: 'Commercial Build',
    image: aashapuraTradersImg,
    description:
      'A business website for a construction materials supplier (cement, sand, aggregates and building materials), made for easy customer enquiries.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Cloudflare Pages'],
    liveDemo: 'https://aashapura-traders.pages.dev/',
    liveLabel: 'View Live Project',
    features: [
      'Clear catalogue of cement, sand, aggregates, and building materials',
      'Streamlined enquiry experience for contractors and builders',
      'Mobile-friendly responsive layout for quick on-site browsing',
    ],
    problem:
      'Local contractors and homeowners sourcing bulk cement, sand, aggregates, and building supplies need a straightforward way to review available materials and submit project enquiries quickly from mobile devices.',
    solution:
      'Designed and built a clean, reliable business website for Aashapura Traders showcasing core construction materials and making customer enquiries effortless across desktop and mobile screens.',
    challenges: [
      'Presenting bulk construction material categories clearly without overwhelming first-time visitors.',
      'Optimizing page load speed and readability for builders browsing on mobile connections at work sites.',
      'Structuring straightforward customer enquiry pathways with zero friction.',
    ],
    learned: [
      'Crafting focused local-business websites centered on clarity, trust, and fast enquiry conversion.',
      'Optimizing responsive layouts and asset delivery for fast loading on Cloudflare Pages.',
      'Structuring product and material listings for quick scanning on small screens.',
    ],
  },
];

export const GITHUB_REPOS: GitHubRepoItem[] = [
  {
    name: 'resumeai-site',
    description:
      'Free AI resume checker. Upload a PDF resume and get a score, strengths, weaknesses and improvement tips. FastAPI backend with Groq through LangChain.',
    language: 'Python',
    url: 'https://github.com/pradipsinh0906-prog/resumeai-site',
    liveUrl: 'https://resumeai-check.netlify.app/',
    topics: ['Python', 'FastAPI', 'LangChain', 'Groq'],
  },
  {
    name: 'typekaro',
    description:
      'Free typing speed test and touch typing practice with live WPM, accuracy and progress tracking.',
    language: 'Web',
    url: 'https://github.com/pradipsinh0906-prog/typekaro',
    liveUrl: 'https://typekaro-online.netlify.app/',
    topics: ['JavaScript', 'HTML', 'CSS', 'Netlify'],
  },
  {
    name: 'pitchslap',
    description:
      'Satirical startup-pitch generator built with React, TypeScript, and the Google Gemini API.',
    language: 'TypeScript',
    url: 'https://github.com/pradipsinh0906-prog/pitchslap',
    liveUrl: 'https://pitchslap-pgc6.onrender.com/',
    topics: ['TypeScript', 'React', 'Gemini API'],
  },
  {
    name: 'brewly-cafe-finder',
    description:
      'AI-assisted nearby cafe discovery platform combining Gemini reasoning with live Google Places data.',
    language: 'TypeScript',
    url: 'https://github.com/pradipsinh0906-prog/brewly-cafe-finder',
    liveUrl: 'https://brewly-cafe-finder.netlify.app/',
    topics: ['TypeScript', 'React', 'Google Places API'],
  },
];

export interface ClientServiceOffering {
  number: string;
  title: string;
  description: string;
  scope: string;
}

export const CLIENT_SERVICES: ClientServiceOffering[] = [
  {
    number: '01',
    title: 'Business Website Development',
    description:
      'Responsive business websites structured clearly around customer enquiries, product clarity, and fast mobile loading.',
    scope: 'Company Websites · Product Catalogues · Enquiry Flows',
  },
  {
    number: '02',
    title: 'Website Redesign',
    description:
      'Upgrading outdated websites with modern typography, refined layouts, responsive mobile parity, and improved speed.',
    scope: 'UI Redesign · Layout Structure · Mobile Polish',
  },
  {
    number: '03',
    title: 'Custom Web Applications',
    description:
      'Full-stack web software built from product requirements through frontend interfaces, APIs, and relational databases.',
    scope: 'React · TypeScript · Full-Stack Delivery',
  },
  {
    number: '04',
    title: 'Python & Django Development',
    description:
      'Maintainable Python and Django backends featuring clean MVT patterns, authentication, role permissions, and REST APIs.',
    scope: 'Python · Django · MySQL & PostgreSQL',
  },
  {
    number: '05',
    title: 'AI-Powered Applications',
    description:
      'Practical LLM integrations with Gemini and Groq, document extraction, RAG concepts, and structured outputs.',
    scope: 'Gemini · Groq · Structured Extraction',
  },
  {
    number: '06',
    title: 'Android Applications',
    description:
      'Touch-responsive native Android apps crafted with Kotlin and Jetpack Compose for dependable phone and tablet performance.',
    scope: 'Kotlin · Jetpack Compose · Release APKs',
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Rudra Goswami College of Computer Application',
    location: 'Ahmedabad, India',
    period: '2024 – 2026',
    field: 'Computer Science & Software Engineering',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Rudra Goswami College of Computer Application',
    location: 'Ahmedabad, India',
    period: '2021 – 2024',
    field: 'Computer Applications & Database Systems',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'C++ Language Certification',
    year: '2023',
    issuer: 'Authorized Institute of Technical Education',
    notes: 'Object-oriented programming, memory management, and foundational data structures.',
  },
  {
    title: 'C Language Certification',
    year: '2022',
    issuer: 'Authorized Institute of Technical Education',
    notes: 'Procedural systems programming, pointers, control flow, and algorithmic logic.',
  },
];
