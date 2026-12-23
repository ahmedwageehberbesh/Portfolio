import type { PortfolioCopy } from './types';

export const en = {
  meta: {
    title: 'Ahmed Wageeh — Software Engineer',
    description:
      'Software Engineer portfolio showcasing Flutter, backend development, real-world projects, and continuous learning in the .NET ecosystem.',
  },
  nav: [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'learning', label: 'Learning' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
  hero: {
    headline: 'Building Software Solutions Through Code, Creativity, and Engineering.',
    description:
      'I am a Software Engineer passionate about building practical applications, designing reliable backend systems, and creating meaningful digital experiences.',
    viewProjects: 'View My Projects',
    downloadCv: 'Download My CV',
  },
  about: {
    title: 'About Me',
    paragraphs: [
      'I approach software engineering as a craft of turning real problems into clear, maintainable systems. My work spans mobile clients built with Flutter and backend services that expose well-designed APIs, persist data responsibly, and respect authentication and business rules.',
      'On recent projects I have contributed to trip and reservation flows, customer and tenant management, and the database structures that support them. I care about how features connect across layers—from UI state and API contracts to schema design and deployment.',
      'I solve problems by breaking them into testable pieces, reading existing code before adding new abstractions, and iterating with feedback. Continuous learning is part of that process: I deepen foundations in software design while expanding into the Microsoft .NET stack as a dedicated learning path, separate from the technologies I use in production today.',
    ],
  },
  skills: {
    title: 'Technical Skills',
    subtitle:
      'Skills grouped by domain. Labels reflect technologies I work with actively versus those I have applied in project work—without proficiency scores.',
    familiarity: {
      active: 'Active work',
      practical: 'Practical experience',
    },
    categories: {
      mobile: 'Mobile Development',
      backend: 'Backend Development',
      databases: 'Databases',
      engineering: 'Software Engineering',
    },
  },
  learning: {
    title: 'Currently Exploring the .NET Ecosystem',
    description:
      'Continuous learning is an essential part of my journey as a Software Engineer. I am currently strengthening my backend development skills and expanding my knowledge of the Microsoft .NET ecosystem.',
    statusLegend: {
      exploring: 'Exploring',
      learning: 'Learning',
      completed: 'Completed',
    },
    phases: {
      'phase-01': {
        title: 'Phase 01 — C# Fundamentals',
        topics: {
          'csharp-syntax': 'C# Syntax',
          'data-types': 'Data Types and Control Flow',
          'methods-classes': 'Methods and Classes',
          oop: 'Object-Oriented Programming',
          'oop-pillars': 'Encapsulation, Inheritance, Polymorphism, and Abstraction',
          'interfaces-generics': 'Interfaces and Generics',
        },
      },
      'phase-02': {
        title: 'Phase 02 — Advanced C# & Software Design',
        topics: {
          'collections-linq': 'Collections and LINQ',
          'exception-handling': 'Exception Handling',
          'delegates-events': 'Delegates and Events',
          async: 'Asynchronous Programming',
          solid: 'SOLID Principles',
          'design-patterns': 'Design Patterns',
        },
      },
      'phase-03': {
        title: 'Phase 03 — ASP.NET Core',
        topics: {
          'aspnet-fundamentals': 'ASP.NET Core Fundamentals',
          'dependency-injection': 'Dependency Injection',
          middleware: 'Middleware',
          'web-apis': 'RESTful Web APIs',
          auth: 'Authentication and Authorization',
        },
      },
      'phase-04': {
        title: 'Phase 04 — Data Access',
        topics: {
          'ef-core': 'Entity Framework Core',
          'linq-data': 'LINQ',
          'sql-server': 'SQL Server',
          relationships: 'Database Relationships',
          migrations: 'Migrations',
        },
      },
      'phase-05': {
        title: 'Phase 05 — Architecture & Professional Practices',
        topics: {
          'clean-architecture': 'Clean Architecture',
          repository: 'Repository Pattern',
          'unit-testing': 'Unit Testing',
          security: 'Application Security',
          performance: 'Performance and Scalability',
        },
      },
    },
  },
  projects: {
    title: 'Featured Projects',
    subtitle:
      'Real-world systems I have helped build. Details reflect my contributions; links and media appear when publicly available.',
    roleLabel: 'Role',
    contributionsLabel: 'Key contributions',
    technologiesLabel: 'Technologies',
    githubLabel: 'GitHub',
    liveDemoLabel: 'Live demo',
    screenshotPlaceholder: 'Screenshot coming soon',
    exploreCaseStudy: 'Explore Engineering Case Study',
    conceptualVisualLabel: 'Conceptual system map',
    highlightStatus: {
      implemented: 'Implemented',
      'in-progress': 'In progress',
      planned: 'Planned',
    },
    items: {
      'afifi-travel': {
        title: 'Afifi Travel',
        category: 'Transportation & Booking Management System',
        description:
          'A production transportation platform connecting customer booking, driver execution, and back-office trip management.',
        role: 'Software engineering — mobile, backend, API design, database, and payment integration',
        contributions: [
          'Designed and built customer, driver, and operations Flutter applications',
          'FastAPI backend with layered use cases, repositories, and MySQL data model',
          'Booking, seat holds, JWT auth across roles, and Paymob payment flows',
        ],
        highlights: [
          { text: 'Flutter-based mobile applications' },
          { text: 'Backend API development' },
          { text: 'Trip and reservation management' },
          { text: 'Authentication and authorization' },
          { text: 'Payment integration' },
          { text: 'Database design and business logic' },
        ],
      },
      nasq: {
        title: 'NASQ',
        category: 'Multi-Tenant SaaS Booking Platform',
        description:
          'A scalable multi-tenant booking platform designed to serve multiple reservation businesses through a shared software infrastructure.',
        role: '',
        contributions: [],
        highlights: [
          { text: 'Multi-tenant architecture' },
          { text: 'Tenant and branch management' },
          { text: 'Reservation workflows' },
          { text: 'Authentication and user management' },
          { text: 'Database architecture' },
          { text: 'SaaS-oriented backend design' },
        ],
      },
    },
  },
  education: {
    title: 'Education & Certifications',
    subtitle: 'Academic background and professional development programs.',
    items: {
      'comm-electronics': {
        title: 'Communications & Electronics Engineering',
        institution: 'GEI Alumni — Giza, Egypt',
        detail: "Bachelor's degree in progress (October 2023 – present).",
      },
      'alx-aice': {
        title: 'AICE — Artificial Intelligence Career Essentials',
        institution: 'ALX Africa',
        detail: 'AI fundamentals, practical use of AI tools, and data-informed decision making.',
      },
      'iti-cs50': {
        title: 'CS50T',
        institution: 'Information Technology Institute (ITI)',
        detail: 'Introductory computer science and programming foundations.',
      },
    },
  },
  contact: {
    title: 'Contact',
    headline: 'Have a Project or Opportunity in Mind?',
    description:
      "I'm always interested in connecting with developers, exploring opportunities, and working on meaningful software projects.",
    emailLabel: 'Email',
    form: {
      name: 'Name',
      email: 'Your email',
      message: 'Message',
      send: 'Send message',
      sending: 'Sending…',
      success: 'Thanks — your message was sent. I will get back to you soon.',
      successMailto:
        'Your email app should open with the message ready — tap send there to reach me.',
      error: 'Something went wrong. Please try again or reach out by email.',
      setupHint:
        'To receive messages here, add `web3formsAccessKey` or `email` in src/content/profile.ts.',
    },
  },
  footer: {
    tagline: 'Software Engineer — building practical systems with care.',
  },
  language: {
    en: 'English',
    ar: 'العربية',
    switchTo: 'Switch language',
  },
  theme: {
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
  },
  caseStudy: {
    backToProjects: 'Back to projects',
    tableOfContents: 'On this page',
    onThisPage: 'Sections',
    capabilityStatus: {
      implemented: 'Shipped',
      'in-progress': 'Evolving',
      planned: 'Planned',
    },
    workflowLabels: {
      trigger: 'Trigger',
      steps: 'Main steps',
      validation: 'Validation',
      components: 'System components',
      outcome: 'Outcome',
      failures: 'Failure handling',
    },
    solutionLabels: {
      purpose: 'Purpose',
      value: 'Business value',
      components: 'Main components',
    },
    decisionLabels: {
      problem: 'Problem addressed',
      rationale: 'Why it fits',
      alternatives: 'Alternatives',
      tradeoffs: 'Trade-offs',
      role: 'Architectural role',
    },
    architectureRequestFlow: 'Request flow',
  },
} satisfies PortfolioCopy;