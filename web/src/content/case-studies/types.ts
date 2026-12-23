import type { Locale } from '../types';

export type CaseStudyDiagramId =
  | 'architecture'
  | 'booking'
  | 'payment'
  | 'client-api'
  | 'data-model';

export interface CaseStudyNavSection {
  id: string;
  label: string;
}

export interface CaseStudyHero {
  title: string;
  subtitle: string;
  arabicTitle?: string;
  category: string;
  headline: string;
  description: string;
  roleSummary: string;
}

export interface CaseStudyOverview {
  title: string;
  paragraphs: string[];
  audiences: { label: string; detail: string }[];
}

export interface CaseStudyProblemArea {
  title: string;
  paragraphs: string[];
  note?: string;
}

export interface CaseStudyCapability {
  id: string;
  title: string;
  purpose: string;
  value: string;
  components: string;
  status?: 'implemented' | 'in-progress' | 'planned';
}

export interface CaseStudyContributionArea {
  id: string;
  title: string;
  paragraphs: string[];
  points: string[];
}

export interface CaseStudyArchitectureLayer {
  name: string;
  responsibility: string;
}

export interface CaseStudyWorkflowStep {
  label: string;
  detail: string;
}

export interface CaseStudyWorkflow {
  id: string;
  title: string;
  trigger: string;
  steps: CaseStudyWorkflowStep[];
  validation: string;
  components: string;
  outcome: string;
  failures: string;
}

export interface CaseStudyDecision {
  id: string;
  technology: string;
  problem: string;
  rationale: string;
  alternatives: string;
  tradeoffs: string;
  role: string;
}

export interface CaseStudyChallenge {
  id: string;
  title: string;
  challenge: string;
  context: string;
  investigation: string;
  approach: string;
  result: string;
  lessons: string;
}

export interface CaseStudyTechItem {
  name: string;
  role: string;
  component: string;
}

export interface CaseStudyTechCategory {
  id: string;
  title: string;
  items: CaseStudyTechItem[];
}

export interface CaseStudyCopy {
  nav: CaseStudyNavSection[];
  hero: CaseStudyHero;
  overview: CaseStudyOverview;
  businessProblem: {
    title: string;
    intro: string;
    areas: CaseStudyProblemArea[];
  };
  proposedSolution: {
    title: string;
    intro: string;
    capabilities: CaseStudyCapability[];
  };
  contributions: {
    title: string;
    intro: string;
    scopeNote: string;
    areas: CaseStudyContributionArea[];
  };
  architecture: {
    title: string;
    intro: string;
    diagramCaption: string;
    layers: CaseStudyArchitectureLayer[];
    requestFlow: string[];
    separation: string;
    integrations: string;
  };
  workflows: {
    title: string;
    intro: string;
    items: CaseStudyWorkflow[];
  };
  decisions: {
    title: string;
    intro: string;
    items: CaseStudyDecision[];
  };
  challenges: {
    title: string;
    intro: string;
    labels: {
      challenge: string;
      context: string;
      investigation: string;
      approach: string;
      result: string;
      lessons: string;
    };
    items: CaseStudyChallenge[];
  };
  technology: {
    title: string;
    intro: string;
    categories: CaseStudyTechCategory[];
  };
  impact: {
    title: string;
    paragraphs: string[];
    outcomes: string[];
  };
  confidentiality: {
    title: string;
    body: string;
  };
  diagramCaptions: Record<CaseStudyDiagramId, string>;
}

export interface CaseStudyBundle {
  id: string;
  copy: Record<Locale, CaseStudyCopy>;
}