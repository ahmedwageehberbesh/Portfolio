import type { CaseStudyId } from './case-studies';

export interface ProjectData {
  id: string;
  technologies: string[];
  screenshot: string;
  github: string;
  live: string;
  /** When set, project card links to the engineering case study route. */
  caseStudyId?: CaseStudyId;
}

export const projects: ProjectData[] = [
  {
    id: 'afifi-travel',
    technologies: ['Flutter', 'Dart', 'Python', 'FastAPI', 'MySQL', 'Redis', 'Docker'],
    screenshot: '',
    github: '',
    live: '',
    caseStudyId: 'afifi-travel',
  },
  {
    id: 'nasq',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Redis'],
    screenshot: '',
    github: '',
    live: '',
  },
];