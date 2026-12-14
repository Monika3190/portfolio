/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT ME — all personal content lives in /src/data.
 *  Any string that starts with "[" is a placeholder: the site
 *  shows it with a dashed outline so you can spot what to fill.
 *  Search the project for "[" in /src/data before deploying.
 * ─────────────────────────────────────────────────────────────
 */
export const profile = {
  name: 'Monika Uke',
  firstName: 'Monika',
  title: 'Senior Frontend Developer',
  subtitle: 'Senior Frontend Developer | React.js Engineer',
  location: 'India',
  timezone: 'Asia/Kolkata',
  yearsIT: 10,
  yearsReact: '5+',
  email: 'umonika31@gmail.com',
  linkedin: 'https://www.linkedin.com/in/monika-uke-bb793998',
  // Add your GitHub profile URL. While it is empty, the GitHub link is hidden (no broken links).
  github: '',
  resume: '/Monika_Uke_Resume.pdf',
  education: 'B.E. Information Technology — Sant Gadge Baba Amravati University',
}

export const stats = [
  { value: '10', suffix: 'yrs', label: 'in IT, building for the web' },
  { value: '5+', suffix: 'yrs', label: 'shipping enterprise React apps' },
  { value: '4', suffix: '', label: 'companies, from service teams to product clients' },
  { value: '10', suffix: 'dev', label: 'frontend team I delivered modules with' },
]

export const strengths = [
  'Building reusable and scalable React components',
  'Managing complex application state',
  'Integrating REST APIs',
  'Building responsive, user-friendly interfaces',
  'Collaborating with UI/UX designers and backend developers',
  'Optimizing frontend performance',
  'Handling real-world workflows and business requirements',
]

export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend',
    blurb: 'Interfaces that hold up at enterprise scale and still feel light.',
    skills: [
      'React.js', 'JavaScript (ES6+)', 'TypeScript', 'React Hooks', 'React Router',
      'HTML5', 'CSS3', 'Tailwind CSS', 'Material UI', 'Next.js', 'Responsive Web Design', 'Micro Frontends',
    ],
  },
  {
    id: 'state',
    title: 'State',
    blurb: 'Predictable data flow for workflows with real business rules.',
    skills: ['Redux', 'Redux Toolkit', 'Redux Saga', 'Redux Thunk', 'Context API', 'REST APIs', 'JWT / Protected Routes'],
  },
  {
    id: 'tools',
    title: 'Tooling',
    blurb: 'Modern delivery pipelines and a tidy, reviewable codebase.',
    skills: ['Git', 'GitHub', 'Azure DevOps', 'CI/CD', 'Webpack', 'Babel', 'npm', 'Chrome DevTools'],
  },
  {
    id: 'testing',
    title: 'Testing',
    blurb: 'Confidence to refactor without breaking what users rely on.',
    skills: ['Jest', 'React Testing Library', 'Code Reviews', 'Cross-browser QA'],
  },
]

export const principles = [
  {
    no: '01',
    title: 'Understand the workflow',
    body: 'Before a single component, I map how people actually use the product — the happy path, the edge cases and the business rules behind them. Good UI starts with the real workflow.',
    tags: ['Requirements', 'User flows', 'Edge cases'],
  },
  {
    no: '02',
    title: 'Architect for reuse',
    body: 'I break screens into small, composable components and decide early where state should live — local, Context or Redux — so features scale without turning into tangled code.',
    tags: ['Component design', 'State shape', 'Micro-frontends'],
  },
  {
    no: '03',
    title: 'Build with the team',
    body: 'I work closely with UI/UX designers on intent and with backend developers on API contracts, so integration is smooth and the interface matches the design without surprises.',
    tags: ['UI/UX', 'API contracts', 'Agile / Scrum'],
  },
  {
    no: '04',
    title: 'Refine and review',
    body: 'Loading, error and empty states, performance tuning, tests and careful code reviews — the unglamorous details that make an application feel solid in production.',
    tags: ['Performance', 'Testing', 'Code reviews'],
  },
]

export const experience = [
  {
    role: 'Associate Consultant',
    company: 'GlobalLogic',
    place: 'Pune',
    period: 'Aug 2024 — Jun 2026',
    project: 'Safety Solutions — employee & site safety platform',
    points: [
      'Built the vendor document upload flow where Generative AI extracts equipment inventory automatically',
      'Built review & validation screens for AI-extracted data with clear async states',
      'Contributed to micro-frontend modules in a 10-member frontend team',
      'Managed complex state with Redux and Redux-Saga; JWT-secured REST integration',
      'Reviewed pull requests and mentored junior developers',
    ],
    tech: ['React.js', 'TypeScript', 'Redux-Saga', 'Material UI', 'Tailwind CSS', 'Micro-frontends'],
  },
  {
    role: 'Senior UI Developer',
    company: 'Artech InfoSystem',
    place: 'Pune',
    period: 'Feb 2024 — Aug 2024',
    project: 'Qubit — customer-facing web applications',
    points: [
      'Migrated legacy modules to a reusable, component-based React architecture',
      'Built responsive, high-performance interfaces with React, Redux and Tailwind CSS',
      'Led peer code reviews and enforced frontend coding standards',
    ],
    tech: ['React.js', 'Redux', 'Tailwind CSS', 'REST APIs'],
  },
  {
    role: 'IT Analyst — UI Developer',
    company: 'Tata Consultancy Services',
    place: 'Pune',
    period: 'Mar 2021 — Nov 2023',
    project: 'StoreFrontRefresh — enterprise product management platform',
    points: [
      'Developed enterprise-scale React applications with Redux and Context API',
      'Implemented responsive screens with Material UI, CSS Grid and Flexbox',
      'Delivered releases on schedule with BAs, backend engineers and QA',
    ],
    tech: ['React.js', 'Redux', 'Context API', 'React Router', 'Material UI'],
  },
  {
    role: 'UI Developer',
    company: 'Spadeworx Software Services',
    place: 'Pune',
    period: 'Oct 2016 — Jan 2021',
    project: 'Clients: Equinix Hub, Bravo, SunPharma',
    points: [
      'Built responsive, cross-browser UI for client-facing enterprise applications',
      'Converted UX wireframes into Angular and React components',
      'Created reusable UI patterns shared across client applications',
    ],
    tech: ['Angular', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
  },
]
