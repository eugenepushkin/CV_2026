import type { ResumeData } from '../types/resume';

export const resumeData: ResumeData = {
  name: 'Yauheni Pushkin',
  title: 'Frontend Developer',
  roleLabel: 'Hi, my name is',
  subtitle: '2+ years of experience, specialized in React and TypeScript',
  about:
    'I am a passionate frontend developer, 25 years old, based in Minsk. I enjoy building clean and scalable interfaces with strong attention to architecture, accessibility, and performance. Clean code, thoughtful refactoring, and pixel-perfect implementation are my core values. I like turning product ideas into intuitive user flows, maintaining high quality standards, and collaborating closely with teams to deliver stable and user-focused web applications.',
  company: {
    name: 'Modsen',
    location: 'Minsk',
    period: 'August 2024 - March 2026',
  },
  experience: [
    {
      role: 'Front End Developer (React)',
      project: 'Education System',
      period: '08.2025 - 03.2026',
      points: [
        'Maintained existing modules and delivered new features',
        'Built UI components and performed refactoring tasks',
        'Implemented data filtering flows',
        'Fixed bugs and improved stability',
      ],
    },
    {
      role: 'Front End Developer (React)',
      project: 'Landing page E-commerce',
      period: '01.2025 - 07.2025',
      points: [
        'Integrated Elastic Search',
        'Implemented validated forms',
        'Wrote Jest tests (80% coverage)',
        'Participated in code reviews',
      ],
    },
    {
      role: 'Internship React',
      project: 'Internship Program',
      period: '08.2024 - 12.2024',
      points: [
        'Studied React and TypeScript',
        'Built a test app with Firebase authentication',
        'Managed state with RTK',
        'Styled with Styled Components and responsive layout',
        'Added test coverage',
      ],
    },
  ],
  skills: {
    frontend: [
      'HTML',
      'CSS',
      'SCSS',
      'Responsive UI',
      'JavaScript',
      'TypeScript',
      'React',
      'Redux',
      'RTK',
      'Styled Components',
      'REST',
      'React Hook Form',
      'Node.js',
      'Express',
      'NestJS',
    ],
    tools: ['GIT', 'Webpack', 'Vite', 'Jest'],
    languages: ['JavaScript', 'TypeScript'],
  },
  spokenLanguages: ['Russian (Native)', 'English (B1)'],
  education: {
    university: 'Belarusian National Technical University',
    faculty: 'Automated Electric Drives',
    period: '2017-2022',
  },
  contacts: {
    email: 'eugene.pushckin@yandex.ru',
    phone: '+375 (29) 514-24-12',
    linkedin: 'linkedin.com/in/pushkin-yauheni',
    telegram: '@yaupus',
    github: 'github.com/eugenepushkin',
  },
};
