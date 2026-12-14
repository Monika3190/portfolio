/**
 * Featured projects. Strings starting with "[" are placeholders —
 * replace them with confirmed details (or delete the field).
 * Never add metrics you can't stand behind in an interview.
 */
export const projects = [
  {
    slug: 'construction-safety',
    index: '01',
    title: 'Construction Site Employee Safety',
    shortTitle: 'Site Safety',
    kicker: 'Safety Solutions · GlobalLogic',
    company: 'GlobalLogic',
    year: '2024 — 2026',
    role: 'Frontend Developer (Associate Consultant)',
    team: '10-member frontend team, feature-based modules',
    mockup: 'safety',
    accent: '#d4ff3a',
    summary:
      'Frontend for an employee and site safety platform covering construction equipment and vendor management — built so busy site teams can get through compliance workflows quickly.',
    contribution: [
      'Built the vendor document upload flow in React.js — vendors submit certification documents and Generative AI extracts their equipment inventory, replacing manual data entry.',
      'Built screens to review, validate and manage AI-extracted inventory data, with clear loading, error and validation states for asynchronous AI processing.',
      'Owned end-to-end delivery of assigned modules and contributed to independently deployed micro-frontend modules.',
      'Built reusable, responsive components with Material UI and Tailwind CSS, shared across modules.',
      'Worked with UI/UX on usability so complex safety workflows stayed simple and efficient.',
    ],
    tech: ['React.js', 'TypeScript', 'JavaScript', 'Redux', 'Redux-Saga', 'Material UI', 'Tailwind CSS', 'Micro-frontends', 'REST APIs', 'JWT'],
    challenges: [
      {
        title: 'Asynchronous AI processing',
        body: 'Document extraction is not instant. Users needed to always know whether a document was uploading, processing, ready for review or failed — without guessing.',
      },
      {
        title: 'Trusting extracted data',
        body: 'AI output must be reviewed before it becomes inventory. The UI had to make validation fast and corrections obvious.',
      },
      {
        title: 'Many teams, one product',
        body: 'With a 10-person frontend team and micro-frontends, shared components had to be consistent and independently deployable.',
      },
    ],
    solution: [
      'Tracked each upload’s status in Redux, with Redux-Saga handling the API side effects and status updates.',
      'Designed explicit UI states — uploading, processing, review, error — each with its own messaging and actions.',
      'Built review screens where users validate and correct extracted data before it is saved.',
      'Contributed shared, responsive building blocks (Material UI + Tailwind CSS) reused across modules.',
      'Secured API calls with JWT-based authentication and protected routes.',
    ],
    outcome: '[Add an outcome you can confirm — e.g. feedback from users or the team]',
  },
  {
    slug: 'inventory-ordering',
    index: '02',
    title: 'Inventory Ordering Management',
    shortTitle: 'Inventory',
    kicker: 'Inventory & ordering workflows',
    company: '[Company / client name]',
    year: '[Year]',
    role: 'Frontend Developer',
    team: '[Team size / setup]',
    mockup: 'inventory',
    accent: '#ff6a2b',
    summary:
      'An application for managing inventory and ordering workflows — browsing stock, building orders and tracking them — built from a library of reusable components backed by REST APIs.',
    contribution: [
      'Developed the frontend for inventory and ordering screens in React.js.',
      'Built reusable components — tables, filters, forms and status badges — shared across screens.',
      'Integrated REST APIs for inventory data and order workflows.',
      '[Add any additional responsibility you owned]',
    ],
    tech: ['React.js', 'JavaScript (ES6+)', 'REST APIs', 'Reusable components'],
    challenges: [
      {
        title: 'Data-heavy screens',
        body: 'Inventory views carry a lot of information. Screens needed to stay readable and fast while showing the details people act on.',
      },
      {
        title: 'Consistency across workflows',
        body: 'Browsing stock, creating orders and checking status share patterns — repeating them by hand would drift over time.',
      },
      {
        title: 'Reliable API integration',
        body: 'Each step of an order depends on server data, so loading and error states had to be handled everywhere consistently.',
      },
    ],
    solution: [
      'Extracted shared UI into reusable, configurable components so new screens were composed rather than rebuilt.',
      'Centralised API calls so data fetching, loading and error handling behaved the same on every screen.',
      'Kept layouts responsive so the workflows worked across screen sizes.',
      '[Add the state-management approach you used, if any]',
    ],
    outcome: '[Add an outcome you can confirm]',
  },
  {
    slug: 'document-locking',
    index: '03',
    title: 'Document Locking & Access',
    shortTitle: 'Doc Locking',
    kicker: 'Concurrency handled in the UI',
    company: '[Company / client name]',
    year: '[Year]',
    role: 'Frontend Developer',
    team: '[Team size / setup]',
    mockup: 'lock',
    accent: '#9b8cff',
    summary:
      'A document-locking workflow built with Redux and API integration: the first person to open a document holds the lock, and everyone else sees it read-only until it is free — no conflicting edits.',
    contribution: [
      'Implemented the document-locking workflow using Redux and REST API integration.',
      'When the first user opens a document, an API call updates its lock status and stores the current user and document information.',
      'Built the UI so other users cannot edit a locked document at the same time, and can see who holds it.',
      '[Confirm how the lock is released — on close, after a timeout, or manually]',
    ],
    tech: ['React.js', 'Redux', 'REST APIs'],
    challenges: [
      {
        title: 'Simultaneous edits',
        body: 'Two people editing the same document at once means one person’s work silently overwrites the other’s. That is a real data-integrity problem, not a cosmetic one.',
      },
      {
        title: 'Server is the source of truth',
        body: 'Lock ownership must come from the API, not from a local guess — the UI has to reflect the server state for every user.',
      },
      {
        title: 'Clear feedback',
        body: 'A user who can’t edit needs to know why and who has the document, otherwise a lock just looks like a bug.',
      },
    ],
    solution: [
      'On open, dispatch an action that calls the lock API with the current user and document IDs.',
      'Store the returned lock (document, holder, status) in Redux so every component reads the same truth.',
      'Derive edit permission with a selector: editable only if the lock holder is the current user.',
      'Render a read-only view with a “locked by” banner for everyone else.',
    ],
    outcome: '[Add an outcome you can confirm]',
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
export const isPlaceholder = (s) => typeof s === 'string' && s.trim().startsWith('[')
