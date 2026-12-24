export type Locale = 'en' | 'ar';

export type SkillFamiliarity = 'active' | 'practical';

export type TopicStatus = 'exploring' | 'learning' | 'completed';

export type HighlightStatus = 'implemented' | 'in-progress' | 'planned';

export type ArchitectureNodeId =
  | 'customer'
  | 'driver'
  | 'admin'
  | 'api'
  | 'usecases'
  | 'repositories'
  | 'mysql'
  | 'redis'
  | 'paymob'
  | 'fcm';

export interface NavItem {
  id: string;
  label: string;
}

export interface ProjectHighlightCopy {
  text: string;
  status?: HighlightStatus;
}

export interface ProjectCopy {
  title: string;
  category: string;
  description: string;
  role: string;
  contributions: string[];
  highlights: ProjectHighlightCopy[];
}

export interface EducationItemCopy {
  title: string;
  institution: string;
  detail: string;
}

export interface RoadmapPhaseCopy {
  title: string;
  topics: Record<string, string>;
}

export interface PortfolioCopy {
  meta: {
    title: string;
    description: string;
  };
  nav: NavItem[];
  navLabels: { primary: string; openMenu: string; closeMenu: string };
  hero: {
    headline: string;
    description: string;
    viewProjects: string;
    downloadCv: string;
    contact: string;
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  skills: {
    title: string;
    subtitle: string;
    familiarity: {
      active: string;
      practical: string;
    };
    noEvidence: string;
    notInProject: string;
    readCaseStudy: string;
    categories: Record<string, string>;
  };
  learning: {
    title: string;
    description: string;
    statusLegend: Record<TopicStatus, string>;
    /** Uses {done} and {total}. */
    completedCount: string;
    phases: Record<string, RoadmapPhaseCopy>;
  };
  projects: {
    title: string;
    subtitle: string;
    roleLabel: string;
    contributionsLabel: string;
    technologiesLabel: string;
    githubLabel: string;
    liveDemoLabel: string;
    exploreCaseStudy: string;
    highlightStatus: Record<HighlightStatus, string>;
    items: Record<string, ProjectCopy>;
  };
  caseStudy: {
    backToProjects: string;
    tableOfContents: string;
    onThisPage: string;
    capabilityStatus: Record<HighlightStatus, string>;
    workflowLabels: {
      trigger: string;
      steps: string;
      validation: string;
      components: string;
      outcome: string;
      failures: string;
    };
    solutionLabels: {
      purpose: string;
      value: string;
      components: string;
    };
    decisionLabels: {
      problem: string;
      rationale: string;
      alternatives: string;
      tradeoffs: string;
      role: string;
    };
    architectureRequestFlow: string;
    explorer: {
      hint: string;
      connects: string;
      nodes: Record<ArchitectureNodeId, string>;
      redis: string;
      paymob: string;
      fcm: string;
    };
  };
  education: {
    title: string;
    items: Record<string, EducationItemCopy>;
  };
  contact: {
    title: string;
    headline: string;
    description: string;
    emailLabel: string;
    copyEmail: string;
    copied: string;
    location: string;
    form: {
      name: string;
      email: string;
      message: string;
      send: string;
      sending: string;
      success: string;
      successMailto: string;
      error: string;
      openEmailApp: string;
      mailtoNote: string;
      errors: { name: string; email: string; message: string };
    };
  };
  footer: {
    name: string;
    tagline: string;
  };
  /** Seat strings use {n} for the seat number. */
  booking: {
    label: string;
    route: string;
    note: string;
    front: string;
    seat: string;
    seatStates: Record<'free' | 'taken' | 'selected' | 'held' | 'confirmed', string>;
    legend: Record<'free' | 'yours' | 'taken', string>;
    titles: Record<'browsing' | 'selected' | 'held' | 'confirmed' | 'conflict' | 'expired', string>;
    actions: Record<'hold' | 'confirm' | 'release' | 'rival' | 'rivalHeld' | 'again', string>;
    timeLeft: string;
    server: string;
    explain: Record<
      | 'browsing'
      | 'selected'
      | 'rivalWaiting'
      | 'held'
      | 'protected'
      | 'confirmed'
      | 'conflict'
      | 'expired',
      string
    >;
    ticket: string;
  };
  language: {
    en: string;
    ar: string;
    switchTo: string;
  };
  theme: {
    switchToLight: string;
    switchToDark: string;
  };
}