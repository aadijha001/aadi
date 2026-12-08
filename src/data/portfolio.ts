// Single source of truth for portfolio content.
// Edit this file to update what the site shows.

export const profile = {
  name: 'Aaditya Jha',
  shortName: 'Aadi',
  role: 'Software Engineer',
  previousCompany: 'Ivanti',
  openToWork: true,
  location: 'Bangalore, India',
  email: 'jhaaadi001@gmail.com',
  phone: '+91 620 1920 138',
  phoneHref: 'tel:+916201920138',
  github: 'https://github.com/aadijha001',
  linkedin: 'https://www.linkedin.com/in/aaditya-jha-67baab219/',
  experienceYears: '3.5+',
  tagline: 'I build accessible, scalable web applications that people enjoy using.',
  summary:
    'Software Engineer with 3.5+ years of experience, most recently at Ivanti building enterprise ' +
    'service-management products. ' +
    'I build feature-rich Angular & TypeScript front-ends, lead legacy-to-modern migrations, champion ' +
    'accessibility, and automate the boring parts of the release pipeline. Now looking for my next ' +
    'role — and deeply curious about Generative AI, machine learning and quantum computing.',
  typing: [
    'Building scalable web applications.',
    'Turning legacy UIs into modern apps.',
    'Shipping accessible-by-default features.',
    'Exploring Generative AI.',
  ],
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: { title: string; detail: string }[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    company: 'Ivanti',
    role: 'Associate Software Engineer',
    period: 'Jul 2023 — Sep 2025',
    location: 'Bangalore, India',
    type: 'Full-time · On-site',
    summary:
      'Front-end engineer on Ivanti Neurons for ITSM, an enterprise IT service-management platform used by large organisations worldwide.',
    highlights: [
      {
        title: 'Analyst Designer',
        detail:
          'Shipped multiple features in the low-code Analyst Designer that let customers compose and personalise their own workspaces, layouts and views without engineering support.',
      },
      {
        title: 'Ext JS → Angular migration',
        detail:
          'Migrated legacy Ext JS screens to modern Angular components, improving maintainability, performance and consistency across the product.',
      },
      {
        title: 'Accessibility (WCAG)',
        detail:
          'Drove accessibility improvements — keyboard navigation, ARIA semantics, focus management and contrast — and added validation checks to keep regressions out.',
      },
      {
        title: 'Line-of-business components',
        detail:
          'Built a reusable, configurable dynamic list view and redesigned the banner component used across LOB applications.',
      },
      {
        title: 'Localization automation',
        detail:
          'Wrote a Python tool that automated localization string updates, eliminating a repetitive manual process for every release.',
      },
      {
        title: 'Quality & test automation',
        detail:
          'Automated UI functional tests and resolved customer-reported and internal defects across the platform.',
      },
    ],
    stack: ['Angular', 'TypeScript', 'RxJS', 'Ext JS', 'Python', 'Accessibility', 'Test Automation'],
  },
  {
    company: 'Ivanti',
    role: 'Engineering Intern',
    period: 'Jan 2023 — Jul 2023',
    location: 'Bangalore, India',
    type: 'Internship · On-site',
    summary: 'Joined the ITSM web team and converted to a full-time role on completion.',
    highlights: [
      {
        title: 'Product analytics',
        detail:
          'Integrated Google Tag Manager and wired up data collection in Google Analytics to give product teams usage insights.',
      },
      {
        title: 'Business Objects details page',
        detail: 'Designed and rolled out the Business Objects details page end-to-end.',
      },
      {
        title: 'Bug fixing',
        detail: 'Fixed UI and functional defects across the application.',
      },
    ],
    stack: ['Angular', 'JavaScript', 'Google Tag Manager', 'Google Analytics'],
  },
];

export type SkillGroup = { title: string; icon: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    icon: 'code',
    skills: ['JavaScript', 'TypeScript', 'Python', 'C#', 'Java', 'SQL', 'HTML5', 'CSS3 / SCSS'],
  },
  {
    title: 'Frontend',
    icon: 'layout',
    skills: ['Angular', 'React', 'Next.js', 'RxJS', 'Ext JS', 'Tailwind CSS', 'Responsive Design', 'Web Accessibility (WCAG / ARIA)'],
  },
  {
    title: 'Backend & APIs',
    icon: 'server',
    skills: ['Node.js', 'Express', 'REST APIs', 'GraphQL', 'WebSockets'],
  },
  {
    title: 'Databases & Cloud',
    icon: 'database',
    skills: ['MySQL', 'MongoDB', 'Firebase', 'Microsoft Azure'],
  },
  {
    title: 'Tools & Practices',
    icon: 'wrench',
    skills: ['Git', 'CI/CD', 'UI Test Automation', 'Agile / Scrum', 'Google Tag Manager', 'Chrome DevTools', 'Wireshark'],
  },
  {
    title: 'CS Fundamentals & AI',
    icon: 'brain',
    skills: ['Data Structures & Algorithms', 'OOP', 'System Design', 'Machine Learning', 'Deep Learning (CNN)', 'Generative AI'],
  },
];

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  category: string;
};

export const projects: Project[] = [
  {
    title: 'MyManager',
    description:
      'Installable, mobile-first PWA for small businesses to track sales across multiple business profiles and vendors, ' +
      'with real-time dashboards, pending-payment tracking, Excel export and Google / OTP sign-in.',
    tech: ['Next.js', 'TypeScript', 'Express', 'Firebase', 'Tailwind CSS', 'PWA'],
    github: 'https://github.com/aadijha001/myManager',
    live: 'https://mymanager-frontend.vercel.app/',
    category: 'Full-stack',
  },
  {
    title: 'Real-Time Collaborative Coding',
    description:
      'A collaborative code editor where multiple users edit the same document live, with changes synced instantly through Firebase.',
    tech: ['React', 'Firebase', 'Real-time Sync'],
    github: 'https://github.com/aadijha001/realtimecoding',
    category: 'Web',
  },
  {
    title: 'Plant Leaf Disease Detection',
    description:
      'Convolutional neural network that classifies plant leaf images to detect crop diseases early.',
    tech: ['Python', 'CNN', 'Deep Learning'],
    github: 'https://github.com/aadijha001/plantleafdisease',
    category: 'ML',
  },
  {
    title: 'Emotion Detection',
    description: 'Machine-learning system that detects human emotions from facial expressions.',
    tech: ['Python', 'Machine Learning', 'Computer Vision'],
    github: 'https://github.com/aadijha001/emotiondetection',
    category: 'ML',
  },
  {
    title: 'Word Prediction',
    description: 'Lightweight in-browser engine that suggests completions for the current word and predicts the next one.',
    tech: ['JavaScript', 'HTML', 'NLP'],
    github: 'https://github.com/aadijha001/word-prediction',
    category: 'Web',
  },
  {
    title: 'Algorithm Visualizer',
    description: 'Interactive tool that animates sorting and searching algorithms step by step to make them easy to understand.',
    tech: ['Python', 'Algorithms', 'Visualization'],
    github: 'https://github.com/aadijha001/aadi01/tree/main/my%20projects',
    category: 'Tools',
  },
];

export const education = [
  {
    school: 'Vellore Institute of Technology',
    location: 'Vellore, India',
    degree: 'B.Tech in Computer Science and Engineering',
    period: '2019 — 2023',
    score: 'CGPA 8.59',
  },
  {
    school: 'Kathmandu Model College',
    location: 'Kathmandu, Nepal',
    degree: '+2 Science (Maths, Computer Science)',
    period: '2017 — 2019',
    score: '92%',
  },
  {
    school: 'New English Higher Secondary School',
    location: 'Janakpur, Nepal',
    degree: 'Secondary Education (Class 10)',
    period: '2016 — 2017',
    score: '93.75%',
  },
];

export const aboutLines = [
  'Love, you ask? Mountains, I hear.',
  'Fear, you say? A horror movie, I remember.',
  'Peace, you say? An illusion it is.',
  "Always learning new moves — like the Queen's Gambit.",
  "Hard, you say? Didn't try enough, I feel.",
  'Love travelling, yet hate to travel.',
  'When things don’t go as planned, I sit down, start writing, study — and rebuild it.',
];

export const interests = ['Star gazing', 'Chess', 'Mountains', 'Travel', 'Generative AI', 'Quantum computing'];

export const navItems = [
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];
