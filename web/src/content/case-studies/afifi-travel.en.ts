import type { CaseStudyCopy } from './types';

export const afifiTravelCaseStudyEn: CaseStudyCopy = {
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
    { id: 'impact', label: 'Impact' },
    { id: 'confidentiality', label: 'Confidentiality' },
  ],
  hero: {
    title: 'Afifi Travel',
    subtitle: 'العفيفي ترافيل',
    category: 'Transportation management & booking platform',
    headline: 'Engineering a Connected Transportation Management Experience',
    description:
      'Afifi Travel is a real-world transportation management platform designed to streamline intercity trip operations, passenger reservations, and administrative workflows through connected mobile applications and backend services.',
    roleSummary:
      'I designed and built the platform end to end: customer, driver, and operations mobile clients, FastAPI services, MySQL data model, Redis-backed caching, JWT auth across roles, booking and seat logic, and Paymob payment flows with webhook and reconcile handling.',
  },
  overview: {
    title: 'Project overview',
    paragraphs: [
      'Afifi Travel digitizes intercity bus transportation for a production operator. The system connects trip planning, live seat inventory, reservations, payments, and day-of-travel operations for customers, drivers, and internal staff.',
      'From a business perspective, the goal is to replace fragmented manual steps with one coherent operational picture: which trips run, which seats are committed, who is traveling, and what still needs collection or validation on the road.',
      'From an engineering perspective, the platform is a set of Flutter apps talking to versioned REST APIs, with business rules enforced on the server and transactional data stored in a relational database. Supporting services handle cache invalidation, notifications, and asynchronous payment confirmation.',
    ],
    audiences: [
      {
        label: 'Customers',
        detail: 'Search trips, hold seats, pay online, and manage bookings from a dedicated mobile app.',
      },
      {
        label: 'Drivers',
        detail: 'View assigned trips, passenger lists, boarding (including QR), collections, and trip status updates.',
      },
      {
        label: 'Operations & admin',
        detail: 'Configure trips and routes, manage bookings and customers, run manifest reports (including PDF), and monitor operational data.',
      },
    ],
  },
  businessProblem: {
    title: 'The business problem',
    intro:
      'Intercity operators often juggle scheduling, phone reservations, seat assignments, and payment collection across disconnected tools. The problems below mix confirmed product requirements with common industry context—stated clearly where a item is general background rather than a deployed feature.',
    areas: [
      {
        title: 'Fragmented transportation operations',
        paragraphs: [
          'Trips, customers, drivers, and payments spread across spreadsheets, calls, and ad hoc messages increase rework and mistakes.',
          'A single platform reduces duplicate entry and gives staff one place to see trip capacity and booking state.',
        ],
      },
      {
        title: 'Trip scheduling and management',
        paragraphs: [
          'Operators need structured workflows to define routes, departure times, vehicles, and seat layouts before selling inventory.',
          'Administrative tools must validate trip configuration before seats become bookable.',
        ],
      },
      {
        title: 'Reservation management',
        paragraphs: [
          'Reservations depend on reliable passenger data, seat availability, booking validation, and clear status (pending, confirmed, cancelled, boarded).',
          'Customer self-service must not bypass server-side rules that protect inventory integrity.',
        ],
      },
      {
        title: 'Multiple user roles',
        paragraphs: [
          'Customers, drivers, agents, and administrators each need different screens and permissions on the same underlying data.',
          'Authentication and authorization must enforce role boundaries on every sensitive endpoint.',
        ],
      },
      {
        title: 'Payment integration',
        paragraphs: [
          'Online checkout must stay consistent with internal booking and payment records when the provider confirms asynchronously.',
          'Engineering must treat payment state as a first-class domain problem, not only a UI success message.',
        ],
      },
    ],
  },
  proposedSolution: {
    title: 'The proposed solution',
    intro:
      'The platform centralizes trip and booking data behind APIs consumed by three Flutter applications. Capabilities below reflect what the system is built to support; items marked in progress are actively evolving rather than absent from the roadmap.',
    capabilities: [
      {
        id: 'trips',
        title: 'Centralized trip management',
        purpose: 'Create and maintain trips, routes, vehicles, and seat maps.',
        value: 'Staff configure inventory once; all channels read the same trip state.',
        components: 'Admin mobile app, FastAPI trip use cases, MySQL trip and vehicle models.',
        status: 'implemented',
      },
      {
        id: 'booking',
        title: 'Passenger booking workflows',
        purpose: 'Search, select seats, hold inventory, confirm reservations.',
        value: 'Customers book digitally with enforced availability checks.',
        components: 'Customer app booking feature, v2 customer APIs, booking use cases.',
        status: 'implemented',
      },
      {
        id: 'customers',
        title: 'Customer management',
        purpose: 'Accounts, contact data, booking history, and operational lookup for staff.',
        value: 'Repeat travelers link to consistent records; agents resolve conflicts faster.',
        components: 'Admin customer modules, customer accounts (v2), repository layer.',
        status: 'implemented',
      },
      {
        id: 'drivers',
        title: 'Driver-oriented operational workflows',
        purpose: 'Daily trip list, passengers, boarding, partial payments, status changes.',
        value: 'Drivers execute trips without relying on unofficial passenger lists.',
        components: 'Driver app, driver trip and QR boarding endpoints.',
        status: 'implemented',
      },
      {
        id: 'api',
        title: 'Backend API integration',
        purpose: 'Versioned REST contracts for admin, driver, and customer clients.',
        value: 'One backend serves multiple clients with role-appropriate surfaces.',
        components: 'FastAPI routers, Pydantic schemas, mappers.',
        status: 'implemented',
      },
      {
        id: 'auth',
        title: 'Authentication and authorization',
        purpose: 'JWT sessions, refresh handling, OTP and social login for customers, role gates.',
        value: 'Each actor sees only permitted operations on shared data.',
        components: 'Auth use cases, secure storage on mobile, dependency-injected guards.',
        status: 'implemented',
      },
      {
        id: 'payments',
        title: 'Payment integration (Paymob)',
        purpose: 'Checkout quotes, provider initiation, webhooks, reconcile for delayed events.',
        value: 'Online revenue ties to bookings even when confirmation arrives late.',
        components: 'Paymob client, webhook endpoint, payment use cases, customer payment UI.',
        status: 'implemented',
      },
      {
        id: 'data',
        title: 'Centralized data management',
        purpose: 'Relational storage with transactions, soft-delete patterns, and audit-friendly timestamps.',
        value: 'Booking and payment changes remain explainable under operational review.',
        components: 'MySQL, SQLAlchemy repositories, unit-of-work helpers.',
        status: 'implemented',
      },
    ],
  },
  benefits: {
    title: 'What the company gains',
    intro:
      'The daily problems of an intercity bus company, how Afifi Travel handles each one, and what the company gets from it.',
    items: [
      {
        problem: 'The same seat is sold twice',
        solution: 'Every booking is checked on the server, and a seat is held while the customer pays.',
        benefit: 'Fewer conflicts at the bus door, and one trusted answer about which seats are free.',
      },
      {
        problem: 'Customers can only book by phone',
        solution: 'Customers search trips, choose seats, book and pay in their own app.',
        benefit: 'The company can take bookings at any hour, and staff have fewer calls to answer.',
      },
      {
        problem: 'Payments are hard to follow',
        solution: 'Online payments and cash collected on the road are linked to the booking.',
        benefit: 'Staff can see who has paid and who still owes, for every trip.',
      },
      {
        problem: 'Trip details are spread over calls, papers and messages',
        solution: 'Trips, seats, passengers and payments are kept in one system for all staff.',
        benefit: 'Less repeated entry, and everyone works from the same information.',
      },
      {
        problem: 'Drivers travel with old passenger lists',
        solution: 'Drivers see their passengers in an app and board them by QR code. Staff can also share a PDF list.',
        benefit: 'Boarding follows the current bookings, and there is a backup if the app is not available.',
      },
      {
        problem: 'Unpaid bookings block seats',
        solution: 'A hold ends by itself when payment does not arrive in time.',
        benefit: 'Seats return to sale without anyone having to follow up.',
      },
    ],
  },
  contributions: {
    title: 'My engineering contributions',
    intro:
      'I owned the engineering work across mobile, backend, and data layers for this production system. The sections below describe what I implemented and the concepts behind it—not a generic responsibility list.',
    scopeNote:
      'Ongoing improvements (additional customer-app modules, expanded analytics) continue on the same architecture; the case study focuses on shipped core flows.',
    areas: [
      {
        id: 'backend',
        title: 'Backend engineering',
        paragraphs: [
          'I structured the FastAPI application with thin endpoints, use-case orchestration, repositories for data access, and services for shared domain rules—matching a pragmatic clean architecture.',
        ],
        points: [
          'RESTful APIs under `/api/v1` for admin and driver operations and `/api/v2` for customer-facing auth and bookings.',
          'Pydantic validation on requests and responses; consistent error mapping for clients.',
          'Booking creation, seat checks, holds, transfers, soft delete and restore, and payment ledger updates.',
          'Integration hooks for FCM notifications and external agent APIs where required.',
        ],
      },
      {
        id: 'database',
        title: 'Database engineering',
        paragraphs: [
          'Relational modeling for trips, seats, bookings, customers, payments, and driver assignments—with integrity enforced in transactions, not only in the UI.',
        ],
        points: [
          'Entity relationships that reflect real operations: a trip owns seat inventory; bookings reference trips and customers; payments link to booking groups.',
          'Row-level locking (`SELECT … FOR UPDATE`) on critical seat allocation paths to reduce double-booking under concurrency.',
          'Soft-delete and restore flows for bookings without physically erasing audit history.',
          'Cache invalidation policies after mutations that affect trip or booking reads.',
        ],
      },
      {
        id: 'mobile',
        title: 'Mobile application engineering',
        paragraphs: [
          'Three Flutter codebases share the same architectural idea: View → Cubit → Repository → API, with secure token storage and bilingual UI.',
        ],
        points: [
          'Customer app: feature modules (home, trips, booking, payment, profile) with Dio interceptors for auth refresh and connectivity guards.',
          'Admin app: MVVM + Cubit, repository interfaces, PDF manifest generation, offline-friendly cache for operational continuity.',
          'Driver app: trip list, passenger detail, QR boarding, collections, and push notification handling.',
          'Explicit loading, error, and empty states; navigation stays in the view layer, not in Cubits.',
        ],
      },
      {
        id: 'auth',
        title: 'Authentication and authorization',
        paragraphs: [
          'Authentication proves identity; authorization decides which trip, booking, or payment APIs a session may call. Both are enforced server-side.',
        ],
        points: [
          'JWT access tokens with refresh and session lists for customer accounts.',
          'Separate token flows for admin and driver staff accounts.',
          'OTP registration and password reset for customers; optional Google sign-in with phone binding when required for booking.',
          '401 handling wired to logout and re-login across mobile clients.',
        ],
      },
      {
        id: 'payments',
        title: 'Payment integration',
        paragraphs: [
          'Paymob handles card and wallet checkout; the backend owns authoritative payment state and ties settlements to booking groups.',
        ],
        points: [
          'Checkout quotes with expiry—clients pay only against an active server quote.',
          'Webhook POST verification (HMAC) before transitioning payment records.',
          'Background reconcile worker for open payments when webhooks are delayed or unreachable in dev.',
          'Seat hold windows coordinated with payment status so unpaid inventory eventually releases fairly.',
        ],
      },
    ],
  },
  architecture: {
    title: 'System architecture',
    intro:
      'The diagram is a conceptual view of how clients, APIs, domain logic, data, and external services connect. It is not a literal production network map.',
    parts: {
      customer: {
        label: 'Customer app',
        detail:
          'Search trips, hold seats, pay online, and manage bookings from a dedicated mobile app.',
      },
      driver: {
        label: 'Driver app',
        detail:
          'View assigned trips, passenger lists, boarding (including QR), collections, and trip status updates.',
      },
      admin: {
        label: 'Admin app',
        detail:
          'Configure trips and routes, manage bookings and customers, run manifest reports (including PDF), and monitor operational data.',
      },
      api: {
        label: 'FastAPI',
        detail:
          'FastAPI routes, auth dependencies, request/response mapping—no embedded SQL.',
      },
      usecases: {
        label: 'Use cases and services',
        detail:
          'Orchestrate bookings, payments, trips, and notifications; enforce business rules.',
      },
      repositories: {
        label: 'Repositories',
        detail:
          'Repositories and services executing SQLAlchemy queries and domain helpers.',
      },
      mysql: {
        label: 'MySQL',
        detail:
          'System of record for trips, bookings, customers, payments, and operational history.',
      },
      redis: {
        label: 'Redis',
        detail:
          'Speeds up repeated trip reads and holds short-lived OTP codes. Bookings are never stored here.',
      },
      paymob: {
        label: 'Paymob',
        detail:
          'Takes card and wallet payments, then confirms them later through a signed webhook to the API.',
      },
      fcm: {
        label: 'FCM push',
        detail:
          'Delivers push notifications to the mobile apps.',
      },
    },
    requestFlow: [
      'Mobile UI dispatches an action to a Cubit, which calls a repository.',
      'Repository issues an HTTP request with the stored access token.',
      'FastAPI endpoint validates auth and input, then invokes the matching use case.',
      'Use case reads/writes through repositories, may invalidate Redis cache keys, and returns a DTO.',
      'Response maps to domain models in the app and updates Cubit state for the UI.',
    ],
    separation:
      'Business rules live in use cases and domain services—not in widgets and not duplicated blindly in every endpoint. Mobile repositories hide HTTP details so screens depend on stable domain operations.',
    integrations:
      'Redis accelerates hot reads and supports short-lived OTP state; Paymob confirms payments asynchronously; Firebase Cloud Messaging delivers operational pushes when configured. Docker Compose packages the API with Redis for consistent local and deployment environments.',
  },
  workflows: {
    title: 'Understanding the system through its workflows',
    intro: 'Five workflows illustrate how responsibility moves between actors and layers.',
    items: [
      {
        id: 'trip-mgmt',
        title: 'Workflow 01 — Trip management',
        trigger: 'Administrative user configures or updates a trip (route, time, vehicle, seats).',
        steps: [
          { label: 'Trip configuration', detail: 'Admin app collects trip parameters and sends create/update API calls.' },
          { label: 'Backend validation', detail: 'Use case validates route, vehicle capacity, and scheduling rules.' },
          { label: 'Persistence', detail: 'Trip and seat layout stored transactionally in MySQL.' },
          { label: 'Availability', detail: 'Cache invalidation publishes fresh trip data to booking surfaces.' },
        ],
        validation: 'Reject invalid dates, incompatible seat counts, or missing route linkage.',
        components: 'Admin app, trip use cases, trip repositories.',
        outcome: 'Trip appears in search and admin lists with accurate seat inventory.',
        failures: 'Validation errors return actionable messages; partial writes roll back within the transaction.',
      },
      {
        id: 'booking',
        title: 'Workflow 02 — Passenger booking',
        trigger: 'Customer selects a trip and seats in the mobile app.',
        steps: [
          { label: 'Trip selection', detail: 'Customer searches and opens trip details with live seat map.' },
          { label: 'Seat selection + hold', detail: 'App requests a short-lived hold while the user reviews passenger info.' },
          { label: 'Booking request', detail: 'Server validates availability, customer eligibility, and same-day rules.' },
          { label: 'Reservation result', detail: 'Confirmed or pending booking persisted; client navigates to payment or confirmation.' },
        ],
        validation: 'Seat locking on the server; holds expire; idempotency keys reduce duplicate submits.',
        components: 'Customer app booking module, v2 booking use cases, booking services.',
        outcome: 'Booking record reflects chosen seats and status appropriate to payment path.',
        failures: '409 conflicts for seat taken or same-day conflicts; user sees recoverable errors, not silent success.',
      },
      {
        id: 'auth',
        title: 'Workflow 03 — Authentication',
        trigger: 'User signs in (email, phone, or staff credentials).',
        steps: [
          { label: 'Authentication request', detail: 'Client sends credentials or OTP verification to auth endpoints.' },
          { label: 'Backend validation', detail: 'Server verifies password hash or OTP, issues access + refresh tokens.' },
          { label: 'Session storage', detail: 'Tokens stored in secure storage; optional device session registered.' },
          { label: 'Authorized access', detail: 'Subsequent API calls include bearer token; guards enforce role.' },
        ],
        validation: 'Rate limits and OTP attempt caps; refresh rotation on customer sessions.',
        components: 'Auth use cases (v1/v2), mobile AuthSessionManager, FastAPI dependencies.',
        outcome: 'User reaches role-appropriate home screen with enforced 401 logout on revocation.',
        failures: 'Invalid credentials, expired OTP, or revoked refresh token—client clears session safely.',
      },
      {
        id: 'payment',
        title: 'Workflow 04 — Payment processing',
        trigger: 'Customer confirms checkout after a valid server quote.',
        steps: [
          { label: 'Payment initiation', detail: 'Backend creates Paymob intention linked to booking group.' },
          { label: 'External provider', detail: 'Customer completes payment in Paymob SDK or hosted flow.' },
          { label: 'Notification', detail: 'Paymob POSTs webhook; HMAC verified before state change.' },
          { label: 'Verification & update', detail: 'Use case transitions payment + booking; reconcile worker catches stragglers.' },
        ],
        validation: 'Reject webhooks with invalid signature; ignore duplicate event IDs where tracked.',
        components: 'Payment use cases, Paymob integration, customer payment UI.',
        outcome: 'Internal payment status matches provider settlement; booking proceeds to confirmed when paid.',
        failures: 'Declined cards, network timeouts—user can retry within hold window; pending states visible in UI.',
      },
      {
        id: 'driver',
        title: 'Workflow 05 — Driver operations',
        trigger: 'Driver opens today’s assigned trips.',
        steps: [
          { label: 'Trip list', detail: 'Driver API returns trips filtered by date and driver identity.' },
          { label: 'Passenger manifest', detail: 'Trip detail loads bookings, pickup points, and payment balances.' },
          { label: 'Boarding & collection', detail: 'QR scan or manual lookup marks boarded; partial payments recorded.' },
          { label: 'Status update', detail: 'Trip status moves scheduled → en route → completed with session timestamps.' },
        ],
        validation: 'Driver JWT scope; booking actions only for assigned trip context.',
        components: 'Driver app, driver trip and booking endpoints, optional PDF manifest from admin app.',
        outcome: 'Field staff operate from live data; admin PDF reports remain a fallback information path.',
        failures: 'Connectivity loss may defer sync; driver retries when network returns; no passenger PII exposed here.',
      },
    ],
  },
  decisions: {
    title: 'Engineering decisions behind the system',
    intro:
      'Technology choices address concrete constraints in booking systems—consistency, multiple clients, and operational staff on mobile devices.',
    items: [
      {
        id: 'flutter',
        technology: 'Flutter and Dart',
        problem: 'Three role-specific mobile experiences with shared patterns and bilingual UI.',
        rationale:
          'One framework for customer, driver, and admin apps reduces duplication of networking, auth, and localization infrastructure.',
        alternatives: 'Separate native apps per platform or a single responsive web app for all roles.',
        tradeoffs: 'Larger app binaries and Dart ecosystem boundaries versus faster feature parity across Android deployments used in the field.',
        role: 'All mobile clients; Cubit for predictable state transitions.',
      },
      {
        id: 'fastapi',
        technology: 'Python and FastAPI',
        problem: 'Expose many domain endpoints with validation, OpenAPI docs, and async I/O for webhooks.',
        rationale:
          'FastAPI pairs Pydantic schemas with clear router modules; use cases keep endpoints thin as rules grew.',
        alternatives: 'Django REST, Node/Nest, or ASP.NET—viable for CRUD-heavy APIs.',
        tradeoffs: 'Python GIL considerations mitigated by multi-worker deployment; strong typing via Pydantic offsets dynamic language risks.',
        role: 'Entire backend API surface and Paymob webhook ingestion.',
      },
      {
        id: 'mysql',
        technology: 'MySQL',
        problem: 'Transactional reservations and payments require ACID guarantees on seat rows.',
        rationale: 'Relational models match trip-seat-booking cardinality; mature tooling for backups and reporting.',
        alternatives: 'PostgreSQL (used in other projects) or document stores for flexible schemas.',
        tradeoffs: 'Schema migrations must be planned; harder to shuffle nested documents than in NoSQL, but safer for seat inventory.',
        role: 'System of record; row locking on contention paths.',
      },
      {
        id: 'redis',
        technology: 'Redis',
        problem: 'Repeated trip and dashboard reads under staff load; ephemeral OTP verification state.',
        rationale: 'Cache with targeted invalidation after writes; OTP codes stored with TTL instead of overloading MySQL.',
        alternatives: 'In-process cache only—simpler but not shared across API workers.',
        tradeoffs: 'Another moving part; system degrades without Redis but runs with higher database load.',
        role: 'Cache layer and OTP helper store—not primary booking storage.',
      },
      {
        id: 'docker',
        technology: 'Docker',
        problem: 'Reproducible API + Redis stacks for developers and deployment targets.',
        rationale: 'Compose file encodes service dependencies and environment wiring without documenting internal hostnames publicly.',
        alternatives: 'Bare-metal install scripts per machine.',
        tradeoffs: 'Container overhead vs eliminated “works on my machine” drift for backend dependencies.',
        role: 'Backend and Redis packaging; not a substitute for secured production secrets management.',
      },
      {
        id: 'repo-pattern',
        technology: 'Repository and service patterns',
        problem: 'Mobile Cubits should not embed HTTP URLs; endpoints should not embed 200-line SQL.',
        rationale: 'Interfaces stabilise tests and allow repository swaps (mock vs live) in the customer app rollout.',
        alternatives: 'Active Record only—faster early prototypes, harder to test at scale.',
        tradeoffs: 'More files and indirection; pays off when booking rules branch across admin, driver, and customer paths.',
        role: 'Flutter repositories; backend repositories + services split.',
      },
    ],
  },
  challenges: {
    title: 'Engineering challenges and problem solving',
    intro: 'Selected problems where backend and mobile work had to meet operational reality.',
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
        id: 'payment-consistency',
        title: 'Payment state consistency',
        challenge:
          'Paymob may confirm payment while the app still shows “processing” if the webhook is delayed or the client disconnects.',
        context:
          'Asynchronous PSP events must match internal `OnlinePayment` and booking states or staff will see paid customers as unpaid.',
        investigation:
          'Trace webhook handler, idempotent transitions, open-payment queries, and hold-expiry interaction in booking use cases.',
        approach:
          'Verify HMAC on webhooks, persist event audit rows, run a periodic reconcile worker against open payments, align seat-hold expiry with gateway wait windows.',
        result:
          'Payments eventually converge without manual DB edits in normal operations; users see retriable pending states instead of false confirmation.',
        lessons:
          'Treat payments as a state machine shared by provider, API, and apps—never as a single synchronous HTTP response.',
      },
      {
        id: 'seat-availability',
        title: 'Booking and seat availability',
        challenge: 'Two customers must not receive the same seat on the same departure when tapping “confirm” seconds apart.',
        context: 'UI-disable alone fails under multi-device and agent-assisted bookings.',
        investigation:
          'Map booking create path, `with_for_update` usage on trip/seat queries, hold TTL, and cancelled/deleted seat occupancy rules.',
        approach:
          'Server-side validation on every create; transactional locking; explicit hold records; soft-delete excludes seats from sold count.',
        result: 'Conflicts surface as structured API errors; agents can use restore/swap flows instead of corrupting inventory.',
        lessons: 'Seat availability is always a backend invariant; the seat map is illustrative until the server agrees.',
      },
      {
        id: 'driver-continuity',
        title: 'Driver operational continuity',
        challenge: 'Drivers need passenger manifests even when the mobile app is unavailable or data sync lags.',
        context: 'Field operations cannot stop because of a single client failure mode.',
        investigation:
          'Identify admin PDF manifest pipeline (trip passengers report) and driver app offline-friendly caches.',
        approach:
          'Generate shareable PDF passenger lists from authoritative trip queries; driver app caches recent trip payloads where safe.',
        result: 'Staff retain a vetted fallback information channel without exposing raw exports publicly in this portfolio.',
        lessons: 'Design alternate read paths for critical operational data, not only happy-path mobile UX.',
      },
      {
        id: 'api-integration',
        title: 'API and application integration',
        challenge: 'Three apps evolve against the same backend without breaking contracts or session handling.',
        context: 'Inconsistent error shapes or silent 401s erode trust in booking and payment flows.',
        investigation: 'Review Dio interceptors, mapper layers, API versioning (v1 vs v2), and shared error mapping to user messages.',
        approach:
          'Version customer auth separately; centralise token refresh; map domain errors to localized strings; feature flags for mock vs live repositories during rollout.',
        result: 'Clients recover from auth expiry and network faults with explicit UX—not blank screens.',
        lessons: 'Invest in contract discipline and client-side state machines early when multiple apps share one API.',
      },
    ],
  },
  technology: {
    title: 'Technology stack',
    intro: 'Each item reflects a component responsibility—not a proficiency score.',
    categories: [
      {
        id: 'mobile',
        title: 'Mobile development',
        items: [
          { name: 'Flutter', role: 'Cross-platform UI for customer, driver, and admin apps', component: 'All mobile clients' },
          { name: 'Dart', role: 'Application logic, models, and async networking', component: 'Mobile codebases' },
          { name: 'flutter_bloc (Cubit)', role: 'State management and testable UI logic', component: 'View models' },
          { name: 'Dio', role: 'HTTP client with interceptors', component: 'Customer app core network' },
        ],
      },
      {
        id: 'backend',
        title: 'Backend development',
        items: [
          { name: 'Python', role: 'Server runtime and domain orchestration', component: 'Backend services' },
          { name: 'FastAPI', role: 'HTTP API, dependency injection, OpenAPI', component: 'API layer' },
          { name: 'Pydantic', role: 'Request/response validation', component: 'Schemas' },
          { name: 'SQLAlchemy', role: 'ORM and unit-of-work transactions', component: 'Repositories' },
          { name: 'JWT', role: 'Stateless auth tokens for mobile sessions', component: 'Auth dependencies' },
        ],
      },
      {
        id: 'data',
        title: 'Database and data management',
        items: [
          { name: 'MySQL', role: 'Transactional storage for trips and bookings', component: 'Primary database' },
          { name: 'Redis', role: 'Cache invalidation and OTP TTL storage', component: 'Core cache service' },
        ],
      },
      {
        id: 'infra',
        title: 'Infrastructure and tools',
        items: [
          { name: 'Docker', role: 'Compose-based API + Redis environments', component: 'Development and deployment' },
          { name: 'Paymob', role: 'Payment initiation and settlement events', component: 'External PSP' },
          { name: 'Firebase (FCM)', role: 'Push notifications to mobile clients', component: 'Notification service' },
          { name: 'Git / GitHub', role: 'Version control and collaboration', component: 'Engineering workflow' },
        ],
      },
    ],
  },
  impact: {
    title: 'Project results and engineering impact',
    paragraphs: [
      'The platform replaces ad hoc trip and booking tracking with structured digital workflows across customer self-service, driver execution, and back-office administration.',
      'Engineering outcomes are qualitative: clearer separation between mobile presentation and server rules, repeatable deployment of the API stack, and payment/booking states that staff can reason about during live operations.',
    ],
    outcomes: [
      'Centralized trip and seat inventory visible to all authorized clients.',
      'Digital reservation path from search through hold, payment, and confirmation.',
      'Role-aware APIs instead of one undifferentiated interface.',
      'Operational PDF manifests and driver tools as complementary access patterns.',
      'Maintainable layering that supports ongoing feature work without rewriting core booking logic.',
    ],
  },
  confidentiality: {
    title: 'Confidentiality note',
    body: 'This case study showcases my engineering contributions to Afifi Travel. Certain internal implementation details and proprietary information have intentionally been omitted to respect data privacy and company confidentiality.',
  },
  diagramCaptions: {
    booking: 'Passenger booking workflow (simplified)',
    payment: 'Paymob payment notification flow',
    'client-api': 'Mobile client to backend communication',
    'data-model': 'Conceptual entity relationships (not a production schema)',
  },
};