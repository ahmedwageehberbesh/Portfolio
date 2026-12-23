/** English ATS résumé content — source for generated PDF (public/cv/Ahmed-Wageeh-CV.pdf) */
export const atsCv = {
  fileName: 'Ahmed-Wageeh-CV.pdf',
  summary:
    'Software Engineer focused on Flutter mobile applications and Python/FastAPI backend services. Experienced building booking and reservation systems with REST APIs, authentication, database design, and Docker. Currently strengthening software engineering fundamentals through structured learning of the Microsoft .NET ecosystem (in progress, not production specialization).',
  skills: [
    'Flutter, Dart, Firebase, State Management, REST API Integration',
    'Python, FastAPI, RESTful APIs, Authentication and Authorization, Docker',
    'MySQL, PostgreSQL, SQL, Database Design',
    'Object-Oriented Programming, MVVM, Repository Pattern, API Design, Git, GitHub',
  ],
  certifications: [
    'Object-Oriented Programming (OOP) using C++',
    'ALX AICE (Artificial Intelligence Career Essentials)',
    'Dart Fundamentals',
    'Embedded Systems',
  ],
  projects: [
    {
      name: 'Afifi Travel — Transportation and Booking Platform',
      line: 'Flutter, Dart, Python, FastAPI, MySQL, Redis, Docker',
      bullets: [
        'Flutter mobile applications integrated with backend APIs',
        'Trip and reservation management, authentication, and payment-related flows',
        'Backend API and database design supporting operational workflows',
      ],
    },
    {
      name: 'NASQ — Multi-Tenant SaaS Booking Platform',
      line: 'Python, FastAPI, PostgreSQL, Redis',
      bullets: [
        'Multi-tenant backend architecture for shared booking infrastructure',
        'Tenant and branch management, reservations, and user authentication',
        'PostgreSQL data model and SaaS-oriented API design',
      ],
    },
  ],
  education: [
    {
      heading: 'Communications and Electronics Engineering (Bachelor in progress)',
      meta: 'GEI Alumni, Giza, Egypt | October 2023 – Present',
    },
    {
      heading: 'AICE — Artificial Intelligence Career Essentials',
      meta: 'ALX Africa | September 2024 – November 2024',
    },
    {
      heading: 'CS50T',
      meta: 'Information Technology Institute (ITI) | September 2024 – October 2024',
    },
  ],
  learning:
    'Professional development: Microsoft .NET stack (C#, ASP.NET Core, EF Core) — active learning path; Phase 01 fundamentals through Interfaces and Generics in progress.',
} as const;