export type Locale = 'en' | 'ar';

export type SkillFamiliarity = 'active' | 'practical';

export type TopicStatus = 'exploring' | 'learning' | 'completed';

export type HighlightStatus = 'implemented' | 'in-progress' | 'planned';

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
  hero: {
    headline: string;
    description: string;
    viewProjects: string;
    downloadCv: string;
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
    categories: Record<string, string>;
  };
  learning: {
    title: string;
    description: string;
    statusLegend: Record<TopicStatus, string>;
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
    screenshotPlaceholder: string;
    exploreCaseStudy: string;
    conceptualVisualLabel: string;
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
  };
  education: {
    title: string;
    subtitle: string;
    items: Record<string, EducationItemCopy>;
  };
  contact: {
    title: string;
    headline: string;
    description: string;
    emailLabel: string;
    form: {
      name: string;
      email: string;
      message: string;
      send: string;
      sending: string;
      success: string;
      successMailto: string;
      error: string;
      setupHint: string;
    };
  };
  footer: {
    tagline: string;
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