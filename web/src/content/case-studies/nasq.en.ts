import type { CaseStudyCopy } from './types';

export const nasqCaseStudyEn: CaseStudyCopy = {
  nav: [
    { id: 'overview', label: 'Overview' },
    { id: 'problem', label: 'Business problem' },
    { id: 'solution', label: 'Solution' },
    { id: 'benefits', label: 'Company benefits' },
    { id: 'contributions', label: 'My contributions' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'workflows', label: 'Workflows' },
    { id: 'decisions', label: 'Engineering decisions' },
    { id: 'challenges', label: 'Challenges' },
    { id: 'technology', label: 'Technology' },
    { id: 'impact', label: 'Where it stands' },
    { id: 'confidentiality', label: 'Confidentiality' },
  ],
  hero: {
    title: 'NASQ',
    subtitle: 'نسق',
    category: 'Multi-tenant booking platform for transport companies',
    headline: 'One Platform, Many Transport Companies',
    description:
      'NASQ runs bookings and daily operations for passenger transport companies. Many companies share one platform, while each keeps its own staff, prices, trips and customer data. It has been in active development since November 2026.',
    roleSummary:
      'I design and build all of it: the FastAPI backend, the PostgreSQL data model with a separate schema per company, access control, seat and payment rules, and the Flutter apps for company admins and drivers.',
  },
  overview: {
    title: 'Project overview',
    paragraphs: [
      'A transport company needs branches, routes, vehicles, drivers, prices, bookings and a record of every payment. NASQ gives each company all of this on a platform it shares with others.',
      'The hard part is sharing. Two companies use the same servers and the same code, but one must never see the other’s bookings, and each must be able to set its own prices, roles and numbering.',
      'The backend serves two Flutter apps today: one for company admins and staff, and one for drivers.',
    ],
    audiences: [
      {
        label: 'Company admins and staff',
        detail:
          'Set up branches, routes, vehicles and prices, then manage trips, bookings, transfers and payments, each within their own permissions.',
      },
      {
        label: 'Drivers',
        detail: 'See assigned trips and a live passenger list, update ticket status and record collections.',
      },
      {
        label: 'Platform team',
        detail: 'Create companies and maintain shared data such as governorates and cities.',
      },
    ],
  },
  businessProblem: {
    title: 'The business problem',
    intro: 'Building a separate system for every transport company is slow and hard to maintain. Sharing one system brings its own problems.',
    areas: [
      {
        title: 'Keeping companies apart',
        paragraphs: [
          'Bookings, customers and prices belong to one company. A mistake in a single query must not be enough to expose them to another.',
        ],
      },
      {
        title: 'Different rules for each company',
        paragraphs: [
          'Companies differ in staff roles, seat classes, prices by sales channel and booking number formats. These have to be settings, not code changes.',
        ],
      },
      {
        title: 'Bookings that keep changing',
        paragraphs: [
          'Passengers move to another trip, swap seats, change where they board or cancel one ticket out of four. Staff need to do this without losing what happened before.',
        ],
      },
      {
        title: 'Money that must add up',
        paragraphs: [
          'Deposits, later payments, refunds and withdrawals are taken by different people. Each one has to be traceable to a booking and a person.',
        ],
      },
    ],
  },
  proposedSolution: {
    title: 'The solution',
    intro: 'What the platform covers so far. Parts that are not built yet are marked as planned.',
    capabilities: [
      {
        id: 'companies',
        title: 'Company setup',
        purpose: 'Register a company and prepare its own database schema, tables and default permissions.',
        value: 'A new company starts on the shared platform without a separate installation.',
        components: 'Platform API, schema provisioning, database migrations.',
        status: 'implemented',
      },
      {
        id: 'access',
        title: 'Roles and permissions',
        purpose: 'Custom roles built from specific permissions, such as creating bookings or refunding payments.',
        value: 'Each company decides what its staff can do.',
        components: 'JWT sessions, permission checks on each route, audit log.',
        status: 'implemented',
      },
      {
        id: 'network',
        title: 'Routes, trips and templates',
        purpose: 'Define stops and waiting times, then generate trips in bulk from weekly templates.',
        value: 'A repeating schedule is planned once instead of trip by trip.',
        components: 'Routes, trip groups, trip templates, vehicles.',
        status: 'implemented',
      },
      {
        id: 'bookings',
        title: 'Bookings and transfers',
        purpose: 'Book several seats, move or swap bookings, cancel one ticket and restore mistakes.',
        value: 'Staff handle everyday changes without rebuilding a booking.',
        components: 'Booking use cases, seat inventory, booking history.',
        status: 'implemented',
      },
      {
        id: 'pricing',
        title: 'Pricing',
        purpose: 'Prices by vehicle, route and seat class, with different amounts for office, customer and agent sales.',
        value: 'The server sets the price, and each ticket keeps the price it was sold at.',
        components: 'Seat classes, vehicle seat maps, route prices.',
        status: 'implemented',
      },
      {
        id: 'payments',
        title: 'Payment ledger',
        purpose: 'Record collections, refunds and withdrawals as separate entries.',
        value: 'The balance of a booking can always be explained.',
        components: 'Payments feature, dedicated refund and withdrawal permissions.',
        status: 'implemented',
      },
      {
        id: 'driver',
        title: 'Driver operations',
        purpose: 'Assigned trips, live passenger list, ticket status and collections.',
        value: 'Drivers and the office work from the same data.',
        components: 'Driver app, driver API, WebSocket updates.',
        status: 'in-progress',
      },
      {
        id: 'gateway',
        title: 'Online payments and notifications',
        purpose: 'Connect a payment gateway and send notifications to users.',
        value: 'The payment ledger already has a place for gateway payments.',
        components: 'Not built yet.',
        status: 'planned',
      },
    ],
  },
  benefits: {
    title: 'What a company gains',
    intro:
      'The daily problems of a transport company, how NASQ is built to handle each one, and what the company gets from it.',
    items: [
      {
        problem: 'Building its own system takes too much time and money',
        solution: 'A company registers on a shared platform and gets its own separate space.',
        benefit: 'It can start without building software or running its own servers.',
      },
      {
        problem: 'Nobody knows who changed a booking or took the money',
        solution: 'Each change and payment is recorded with the person who made it.',
        benefit: 'Mistakes and disputes can be traced to a clear history.',
      },
      {
        problem: 'The office and the driver work from different lists',
        solution: 'The driver’s passenger list updates while the trip is open.',
        benefit: 'A late booking or cancellation reaches the driver without a phone call.',
      },
      {
        problem: 'Every employee can see and change everything',
        solution: 'The company creates roles and chooses what each one may do, such as refunds or price changes.',
        benefit: 'Staff get the access their job needs, and sensitive actions stay with trusted people.',
      },
      {
        problem: 'Changing a trip means booking again',
        solution: 'Staff can transfer, swap, partly cancel or restore a booking in a few steps.',
        benefit: 'Passengers are served faster, and their payment stays with the booking.',
      },
      {
        problem: 'Prices differ between staff and sales channels',
        solution: 'The system takes the price from the company’s own list, by route, vehicle, seat class and channel.',
        benefit: 'Everyone sells at the agreed price, and old tickets keep the price they were sold at.',
      },
      {
        problem: 'Weekly schedules are entered by hand',
        solution: 'Trips are generated from weekly templates.',
        benefit: 'Planning takes less work, and a trip is less likely to be forgotten.',
      },
    ],
  },
  contributions: {
    title: 'My engineering contributions',
    intro: 'I am the only developer on the backend and both apps.',
    scopeNote: 'NASQ is still in development. This page describes what exists in the code today.',
    areas: [
      {
        id: 'backend',
        title: 'Backend',
        paragraphs: [
          'Each feature is split into domain rules, use cases, data access and API routes, so booking rules can be tested without a server.',
        ],
        points: [
          'An async FastAPI backend covering companies, branches, routes, trips, vehicles, drivers, pricing, bookings and payments.',
          'Error messages in Arabic and English.',
          'Automated tests for booking, seat, pricing, payment, permission and tenancy rules.',
        ],
      },
      {
        id: 'data',
        title: 'Data and tenancy',
        paragraphs: [
          'Shared data lives in a platform schema. Everything a company owns lives in a schema of its own.',
        ],
        points: [
          'Separate migration paths for the platform and for company schemas.',
          'Customer names and phone numbers encrypted with a key that belongs to the company.',
          'Phone search through a one-way index, so numbers can be found without being stored in plain text.',
          'Records are never erased by the application. Changes keep earlier versions and who made them.',
        ],
      },
      {
        id: 'mobile',
        title: 'Flutter apps',
        paragraphs: [
          'Both apps use Clean Architecture with Cubit for screen state, and work in Arabic and English.',
        ],
        points: [
          'Admin app: setup, trips, bookings, pricing, customers, drivers and a daily dashboard.',
          'PDF passenger lists that staff can share with drivers.',
          'Driver app: assigned trips and a passenger list that updates while it is open.',
          'Secure token storage and a list of active sessions the user can end.',
        ],
      },
    ],
  },
  architecture: {
    title: 'System architecture',
    intro:
      'Every request passes one gate that settles which company it belongs to and what the user may do. This is a conceptual view, not a map of the servers.',
    parts: {
      admin: {
        label: 'Admin app',
        detail: 'Flutter app for company admins and staff. It shows only what the user’s role allows, but the server makes the final decision.',
      },
      driver: {
        label: 'Driver app',
        detail: 'Flutter app for drivers. It opens a live connection for the current trip, so the passenger list stays up to date.',
      },
      api: {
        label: 'FastAPI',
        detail: 'Receives requests from both apps, validates the input and returns errors in the user’s language.',
      },
      access: {
        label: 'Company and role check',
        detail:
          'Reads the company from the signed token, confirms the session is still active and checks the permission for this action. Requests without a company are refused.',
      },
      redis: {
        label: 'Redis',
        detail: 'Holds cached data and one-time codes. Cache keys start with the company id, so companies never share an entry.',
      },
      usecases: {
        label: 'Use cases',
        detail: 'One class for each action, such as creating or transferring a booking. Business rules and transactions live here.',
      },
      encryption: {
        label: 'Company encryption key',
        detail: 'Encrypts sensitive fields such as customer phone numbers. Each company has its own key, which is itself stored encrypted.',
      },
      shared: {
        label: 'Platform schema',
        detail: 'Data that belongs to the platform: companies, user accounts, sessions, governorates and cities.',
      },
      company: {
        label: 'Company schema',
        detail: 'A separate PostgreSQL schema for each company, holding its branches, trips, bookings, customers and payments.',
      },
    },
    requestFlow: [
      'The app sends a request with the user’s token.',
      'The server reads the company from the token and confirms the session is active.',
      'The route checks that the user has the permission it needs.',
      'The use case works inside that company’s schema and applies the business rules.',
      'The change, its history and its audit entry are saved, and the response returns to the app.',
    ],
    separation:
      'Rules such as which booking status can follow another are plain functions with no database or web code. Use cases combine them, and repositories are the only place that builds queries.',
    integrations:
      'Docker Compose runs the API with PostgreSQL and Redis. The production setup adds Traefik for HTTPS, and Loki with Grafana for logs. A payment gateway is planned.',
  },
  workflows: {
    title: 'Understanding the system through its workflows',
    intro: 'Four workflows, from a new company to a day on the road.',
    items: [
      {
        id: 'company',
        title: 'A new company joins',
        trigger: 'A company owner registers, or the platform team creates the company.',
        steps: [
          { label: 'Create the company', detail: 'The company and its first admin account are saved on the platform.' },
          { label: 'Prepare its schema', detail: 'A new schema is created and brought up to date by the migrations.' },
          { label: 'Verify the owner', detail: 'A one-time code confirms the owner’s email.' },
          { label: 'Set up operations', detail: 'The admin adds branches, stations, vehicles, routes and prices.' },
        ],
        validation: 'Company features stay locked until the email is verified.',
        components: 'Platform API, schema provisioning, admin app.',
        outcome: 'The company has its own space on the shared platform.',
        failures: 'Expired or repeated codes are refused, and requests for new codes are rate limited.',
      },
      {
        id: 'booking',
        title: 'Booking seats',
        trigger: 'A staff member books one or more seats for a customer.',
        steps: [
          { label: 'Find the customer', detail: 'Look up the phone number, or register a new customer.' },
          { label: 'Check the rules', detail: 'The server looks for another booking on the same trip or the same day.' },
          { label: 'Take the seats', detail: 'Each seat is locked and claimed, or the next free one is assigned.' },
          { label: 'Price and save', detail: 'Prices come from the company’s price list. Booking, tickets and deposit are saved together.' },
        ],
        validation: 'Capacity can never be overridden. Other exceptions need a specific permission and are recorded.',
        components: 'Admin app, booking use cases, seat inventory, pricing.',
        outcome: 'A booking with one ticket for each seat, confirmed once any amount is paid.',
        failures: 'If any step fails, nothing is saved. A conflict returns the existing booking, so staff can add seats to it instead.',
      },
      {
        id: 'transfer',
        title: 'Moving a passenger to another trip',
        trigger: 'A passenger asks to travel at a different time.',
        steps: [
          { label: 'Choose the new trip', detail: 'Staff pick a trip with free seats.' },
          { label: 'Move the booking', detail: 'The old booking is marked as transferred and a new one takes over its details.' },
          { label: 'Keep the money', detail: 'Payments follow the booking and are not collected twice.' },
          { label: 'Free the old seats', detail: 'The seats on the first trip go back on sale.' },
        ],
        validation: 'Needs the transfer permission, and the new trip must have room.',
        components: 'Transfer use cases, payment ledger, booking history.',
        outcome: 'Staff can follow the full chain from the first booking to the current one.',
        failures: 'If the new trip is full, the original booking stays as it was.',
      },
      {
        id: 'driver',
        title: 'A driver’s trip',
        trigger: 'The driver opens an assigned trip.',
        steps: [
          { label: 'Open the trip', detail: 'The app loads stops, passengers and amounts still due.' },
          { label: 'Stay up to date', detail: 'New and cancelled bookings appear while the list is open.' },
          { label: 'Update tickets', detail: 'The driver changes ticket status as passengers board.' },
          { label: 'Collect payments', detail: 'Collected amounts go into the company’s payment ledger.' },
        ],
        validation: 'Drivers see only their own trips, and driver actions include the device location.',
        components: 'Driver app, driver API, WebSocket connection.',
        outcome: 'The office and the driver see the same passenger list.',
        failures: 'An expired session closes the live connection, and the driver signs in again.',
      },
    ],
  },
  decisions: {
    title: 'Engineering decisions behind the system',
    intro: 'Each choice solves one problem and brings a cost of its own.',
    items: [
      {
        id: 'schema',
        technology: 'One PostgreSQL schema per company',
        problem: 'Company data must stay apart on shared servers.',
        rationale: 'Queries run inside one company’s schema, so a missing filter does not expose another company’s rows.',
        alternatives: 'A company id column on shared tables, or a full database for each company.',
        tradeoffs: 'Every migration has to run once per company, and reports across companies take more work.',
        role: 'The base of the whole data model.',
      },
      {
        id: 'locking',
        technology: 'Row locks on seats',
        problem: 'Several staff members can sell seats on the same trip at once.',
        rationale:
          'Each seat is a row that is locked while it is being sold. When no seat is chosen, SKIP LOCKED assigns the next free one without waiting for others.',
        alternatives: 'Counting tickets before saving, which two requests can pass at the same moment.',
        tradeoffs: 'Bookings on the same trip wait briefly for each other.',
        role: 'Used when booking, cancelling, transferring and swapping.',
      },
      {
        id: 'history',
        technology: 'Versions instead of overwriting',
        problem: 'Companies need to know who changed a booking and what it was before.',
        rationale: 'Important changes create a new version linked to the previous one, under the same booking number.',
        alternatives: 'Updating in place and keeping only a text log.',
        tradeoffs: 'More rows, and every query must ask for the current version.',
        role: 'Shared by bookings, routes, places, vehicles and prices.',
      },
      {
        id: 'encryption',
        technology: 'An encryption key per company',
        problem: 'Customer phone numbers are sensitive, but staff search by them every day.',
        rationale: 'The value is encrypted with the company’s key, and a one-way index makes exact search possible.',
        alternatives: 'Disk encryption alone, which does not protect data read through the database.',
        tradeoffs: 'The database cannot search part of an encrypted value, and the keys need careful handling.',
        role: 'Customer data, licence plates and driver data.',
      },
    ],
  },
  challenges: {
    title: 'Engineering challenges and problem solving',
    intro: 'Problems that shaped the design.',
    labels: {
      challenge: 'Challenge',
      context: 'Context',
      investigation: 'Investigation',
      approach: 'Engineering approach',
      result: 'Result',
      lessons: 'Lessons learned',
    },
    items: [
      {
        id: 'isolation',
        title: 'Keeping companies apart',
        challenge: 'A single wrong query must not show one company’s bookings to another.',
        context: 'All companies share one API and one database server.',
        approach:
          'The company comes from the signed token. The server selects that company’s schema before any query runs and clears the selection after each request.',
        result: 'Separation is handled in one shared place instead of in each feature.',
      },
      {
        id: 'seats',
        title: 'Selling seats at the same moment',
        challenge: 'Two staff members press save for the same seat at the same time.',
        context: 'Seats are also released by cancellations, transfers and swaps.',
        approach:
          'The trip and seat are locked, and the seat, tickets, price and deposit are saved in one transaction.',
        result: 'The second request is refused and leaves no partial booking behind.',
      },
      {
        id: 'double',
        title: 'The same customer booked twice',
        challenge: 'A customer calls twice, and two staff members create two bookings.',
        context: 'Sometimes a second booking on the same day is intended.',
        approach:
          'A second booking on the same trip is refused, and the existing one is returned so seats can be added. A different trip on the same day needs a permission and is recorded.',
        result: 'Mistakes are caught early, and real exceptions are still possible.',
      },
      {
        id: 'undo',
        title: 'Undoing a cancellation',
        challenge: 'Restoring a cancelled booking means getting back its status, tickets and seats.',
        context: 'The seats may already be sold, or the trip itself may be cancelled.',
        approach:
          'Cancelling saves a snapshot of the booking. Restoring uses it, and asks staff to restore the trip first if that was cancelled too.',
        result: 'Staff can reverse a mistake without entering the booking again.',
      },
    ],
  },
  technology: {
    title: 'Technology stack',
    intro: 'What each tool is responsible for.',
    categories: [
      {
        id: 'backend',
        title: 'Backend',
        items: [
          { name: 'Python', role: 'Business rules and use cases', component: 'Backend' },
          { name: 'FastAPI', role: 'REST API and WebSocket connections', component: 'API layer' },
          { name: 'SQLAlchemy', role: 'Async database access and transactions', component: 'Repositories' },
          { name: 'Alembic', role: 'Migrations for the platform and each company', component: 'Database changes' },
        ],
      },
      {
        id: 'data',
        title: 'Data',
        items: [
          { name: 'PostgreSQL', role: 'Platform schema and one schema per company', component: 'Main database' },
          { name: 'Redis', role: 'Cache separated by company, and one-time codes', component: 'Cache' },
        ],
      },
      {
        id: 'mobile',
        title: 'Mobile',
        items: [
          { name: 'Flutter and Dart', role: 'Admin and driver apps', component: 'Client apps' },
          { name: 'Bloc (Cubit)', role: 'Screen state', component: 'Presentation layer' },
          { name: 'Dio', role: 'HTTP requests and session handling', component: 'Network layer' },
        ],
      },
      {
        id: 'infra',
        title: 'Infrastructure and tools',
        items: [
          { name: 'Docker Compose', role: 'Runs the API with its database and cache', component: 'Environments' },
          { name: 'Traefik', role: 'HTTPS in the production setup', component: 'Gateway' },
          { name: 'Grafana and Loki', role: 'Searchable logs', component: 'Monitoring' },
          { name: 'pytest', role: 'Automated tests for the business rules', component: 'Quality' },
        ],
      },
    ],
  },
  impact: {
    title: 'Where it stands',
    paragraphs: [
      'NASQ is in active development. The core path works from end to end in the code: set up a company, plan trips, sell seats, record payments and follow the trip from the driver’s phone.',
    ],
    outcomes: [
      'Built: company setup, permissions, routes, trips, vehicles, pricing, bookings, transfers and the payment ledger.',
      'In progress: the driver app and its live passenger list.',
      'Next: a payment gateway, notifications and an app for employees.',
    ],
  },
  confidentiality: {
    title: 'Confidentiality note',
    body: 'This page explains ideas and design choices. Internal details, addresses and company data are left out on purpose.',
  },
  diagramCaptions: {
    'company-request': 'How a request reaches the right company’s data',
    'company-data': 'What a company owns (conceptual, not the full schema)',
    'seat-claim': 'Selling a seat in one transaction',
    'trip-day': 'From a weekly template to the daily summary',
  },
};
