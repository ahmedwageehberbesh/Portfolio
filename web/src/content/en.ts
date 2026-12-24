import type { PortfolioCopy } from './types';

export const en = {
  meta: {
    title: 'Ahmed Wageeh, Software Engineer',
    description:
      'Software Engineer portfolio showcasing Flutter, backend development, real-world projects, and continuous learning in the .NET ecosystem.',
  },
  nav: [
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
  navLabels: {
    primary: 'Main',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    headline: 'I’m Ahmed Wageeh. I build mobile apps and the systems behind them.',
    description:
      'Flutter on the phone, FastAPI and SQL on the server. My main project is a booking platform for an intercity bus operator, and you can try its core problem right here: two people wanting the same seat.',
    viewProjects: 'View projects',
    downloadCv: 'Download CV',
    contact: 'Contact me',
  },
  about: {
    title: 'About me',
    paragraphs: [
      'I approach software engineering as a craft of turning real problems into clear, maintainable systems. My work spans mobile clients built with Flutter and backend services that expose well-designed APIs, persist data responsibly, and respect authentication and business rules.',
      'On recent projects I have contributed to trip and reservation flows, customer and tenant management, and the database structures that support them. I care about how features connect across layers—from UI state and API contracts to schema design and deployment.',
      'I solve problems by breaking them into testable pieces, reading existing code before adding new abstractions, and iterating with feedback. Continuous learning is part of that process: I deepen foundations in software design while expanding into the Microsoft .NET stack as a dedicated learning path, separate from the technologies I use in production today.',
    ],
  },
  skills: {
    title: 'Skills, and where I used them',
    subtitle:
      'Choose a skill to see which project it comes from and what it did there.',
    familiarity: {
      active: 'Active work',
      practical: 'Practical experience',
    },
    noEvidence: 'Not tied to a project listed here yet.',
    notInProject: 'Not used in this project.',
    readCaseStudy: 'Read the case study',
    categories: {
      mobile: 'Mobile',
      backend: 'Backend',
      databases: 'Databases',
      engineering: 'Engineering practice',
    },
  },
  learning: {
    title: 'Now learning: .NET',
    description:
      'I am strengthening my backend skills by working through the Microsoft .NET stack. This is a learning path, separate from the technologies I use in projects today.',
    statusLegend: {
      exploring: 'Up next',
      learning: 'Learning',
      completed: 'Completed',
    },
    completedCount: '{done} of {total} completed',
    phases: {
      'phase-01': {
        title: 'C# fundamentals',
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
        title: 'Advanced C# and software design',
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
        title: 'ASP.NET Core',
        topics: {
          'aspnet-fundamentals': 'ASP.NET Core Fundamentals',
          'dependency-injection': 'Dependency Injection',
          middleware: 'Middleware',
          'web-apis': 'RESTful Web APIs',
          auth: 'Authentication and Authorization',
        },
      },
      'phase-04': {
        title: 'Data access',
        topics: {
          'ef-core': 'Entity Framework Core',
          'linq-data': 'LINQ',
          'sql-server': 'SQL Server',
          relationships: 'Database Relationships',
          migrations: 'Migrations',
        },
      },
      'phase-05': {
        title: 'Architecture and professional practices',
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
    title: 'Projects',
    subtitle:
      'Two booking systems: one built for a single bus operator, one shared by many businesses.',
    roleLabel: 'Role',
    contributionsLabel: 'Key contributions',
    technologiesLabel: 'Technologies',
    githubLabel: 'GitHub',
    liveDemoLabel: 'Live demo',
    exploreCaseStudy: 'Read the case study',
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
    title: 'Education and certifications',
    items: {
      'comm-electronics': {
        title: 'Communications & Electronics Engineering',
        institution: 'Giza Engineering Institute, Giza, Egypt',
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
    headline: 'Have a project or a role in mind?',
    description:
      "I'm always interested in connecting with developers, exploring opportunities, and working on meaningful software projects.",
    emailLabel: 'Email',
    copyEmail: 'Copy email address',
    copied: 'Copied',
    location: 'Al Qalyubiyah, Egypt',
    form: {
      name: 'Name',
      email: 'Your email',
      message: 'Message',
      send: 'Send message',
      sending: 'Sending…',
      success: 'Message sent. I will reply to the email address you gave.',
      successMailto:
        'Your email app should now be open with the message ready. If nothing opened, copy my email address instead.',
      error: 'The message was not sent. Your text is still here: try again, or email me directly.',
      openEmailApp: 'Open in email app',
      mailtoNote: 'This opens your email app with the message filled in. You send it from there.',
      errors: {
        name: 'Enter your name.',
        email: 'Enter an email address like name@example.com.',
        message: 'Write a message.',
      },
    },
  },
  footer: {
    name: 'Ahmed Wageeh',
    tagline: 'The source of this site is on',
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
    explorer: {
      hint: 'Select any part to see what it does and what it talks to.',
      connects: 'Connects to',
      nodes: {
        customer: 'Customer app',
        driver: 'Driver app',
        admin: 'Admin app',
        api: 'FastAPI',
        usecases: 'Use cases and services',
        repositories: 'Repositories',
        mysql: 'MySQL',
        redis: 'Redis',
        paymob: 'Paymob',
        fcm: 'FCM push',
      },
      redis: 'Speeds up repeated trip reads and holds short-lived OTP codes. Bookings are never stored here.',
      paymob: 'Takes card and wallet payments, then confirms them later through a signed webhook to the API.',
      fcm: 'Delivers push notifications to the mobile apps.',
    },
  },
  booking: {
    label: 'Seat booking demo',
    route: 'Cairo to Alexandria',
    note: 'Simulation with sample data, based on the rules I built for Afifi Travel.',
    front: 'Front',
    seat: 'Seat {n}',
    seatStates: { free: 'free', taken: 'taken', selected: 'selected', held: 'held for you', confirmed: 'booked by you' },
    legend: { free: 'Free', yours: 'Yours', taken: 'Taken' },
    titles: {
      browsing: 'Choose a seat',
      selected: 'Seat {n} selected',
      held: 'Seat {n} is held for you',
      confirmed: 'Seat {n} is booked',
      conflict: 'Seat {n} was just taken',
      expired: 'Your hold on seat {n} ended',
    },
    actions: {
      hold: 'Hold this seat',
      confirm: 'Confirm booking',
      release: 'Release seat',
      rival: 'Let someone else take it first',
      rivalHeld: 'Let someone else try this seat',
      again: 'Book another seat',
    },
    timeLeft: 'Time left',
    server: 'On the server',
    explain: {
      browsing: 'The seat map is only a picture. The server decides who gets a seat.',
      selected: 'Nothing is reserved yet. Another customer can still get this seat before you.',
      rivalWaiting: 'Another customer has now taken it. Your map does not know yet. Try to hold the seat.',
      held: 'The seat row is locked while the hold is written, so only one customer can win. This demo hold is short so you can watch it end.',
      protected: 'Another customer tried and got 409 Conflict. Your hold protects the seat.',
      confirmed: 'The booking is saved in one transaction. An idempotency key stops a double tap from booking twice.',
      conflict: 'The server answered 409 Conflict and your map was refreshed. Choose another seat.',
      expired: 'Unpaid seats go back on sale by themselves. Choose a seat to try again.',
    },
    ticket: 'Sample ticket',
  },
} satisfies PortfolioCopy;