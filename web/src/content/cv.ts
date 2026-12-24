/**
 * English CV content, the source for public/cv/Ahmed-Wageeh-CV.pdf.
 *
 * Written for applicant tracking systems (ATS): plain wording, common section
 * names, and each technology spelled the way job adverts spell it. Keep it to
 * one page, and only list what the projects or certificates support.
 */
interface CvProject {
  name: string;
  /** For example 'March 2025 - Present'. Printed only when filled in. */
  dates: string;
  role: string;
  technologies: string;
  bullets: string[];
}

export const atsCv = {
  fileName: 'Ahmed-Wageeh-CV.pdf',
  /** For example '+20 100 000 0000'. This file is public. Printed only when filled in. */
  phone: '',
  summary:
    'Software Engineer who builds mobile applications with Flutter and backend services with Python and FastAPI. Designed and built a production transportation booking platform end to end: three Flutter apps, REST APIs, a MySQL database, authentication and online payments. Communications and Electronics Engineering student, currently learning C# and ASP.NET Core.',
  skills: [
    ['Languages', 'Dart, Python, SQL'],
    ['Mobile', 'Flutter, Bloc (Cubit), Dio, Firebase Cloud Messaging, REST API integration'],
    ['Backend', 'FastAPI, REST APIs, Pydantic, SQLAlchemy, JWT authentication, webhooks'],
    ['Databases', 'MySQL, PostgreSQL, Redis, database design'],
    ['Tools', 'Docker, Docker Compose, Git, GitHub'],
    ['Practices', 'Object-Oriented Programming (OOP), Clean Architecture, MVVM, Repository Pattern'],
    ['Currently learning', 'C#, .NET, ASP.NET Core, Entity Framework Core'],
  ],
  projects: [
    {
      name: 'Afifi Travel, Transportation and Booking Platform',
      dates: '',
      role: 'Software Engineer (mobile, backend and database)',
      technologies: 'Flutter, Dart, Python, FastAPI, MySQL, Redis, Docker, Paymob',
      bullets: [
        'Designed and built three bilingual Flutter applications for customers, drivers and operations staff.',
        'Developed versioned REST APIs with FastAPI, serving all three applications from one backend.',
        'Reduced the risk of double booking with timed seat holds, transactions and row-level locking in MySQL.',
        'Integrated Paymob online payments with signed webhooks and a background worker that reconciles delayed confirmations.',
        'Implemented JWT authentication with refresh tokens, OTP registration and role-based access control.',
        'Built QR code boarding for drivers and PDF passenger lists for operations staff.',
      ],
    },
    {
      name: 'NASQ, Multi-Tenant SaaS Booking Platform',
      dates: '',
      role: '',
      technologies: 'Python, FastAPI, PostgreSQL, Redis',
      bullets: [
        'Worked on a multi-tenant backend that serves multiple booking businesses from shared infrastructure.',
        'Covered tenant and branch management, reservation workflows, user authentication and the PostgreSQL data model.',
      ],
    },
  ] satisfies CvProject[] as CvProject[],
  education: [
    {
      title: "Bachelor's Degree in Communications and Electronics Engineering (in progress)",
      detail: 'GEI Alumni, Giza, Egypt | October 2023 - Present',
    },
  ],
  certifications: [
    'Artificial Intelligence Career Essentials (AICE), ALX Africa | September 2024 - November 2024',
    'CS50T, Information Technology Institute (ITI) | September 2024 - October 2024',
    'Object-Oriented Programming (OOP) using C++',
    'Dart Fundamentals',
    'Embedded Systems',
  ],
};
