import type { CaseStudyId } from './case-studies';

export type ProjectId = 'afifi-travel' | 'nasq';

export interface ProjectData {
  id: ProjectId;
  technologies: string[];
  github: string;
  live: string;
  /** When set, project card links to the engineering case study route. */
  caseStudyId?: CaseStudyId;
}

export const projects: ProjectData[] = [
  {
    id: 'afifi-travel',
    technologies: ['Flutter', 'Dart', 'Python', 'FastAPI', 'MySQL', 'Redis', 'Docker'],
    github: '',
    live: '',
    caseStudyId: 'afifi-travel',
  },
  {
    id: 'nasq',
    technologies: ['Flutter', 'Dart', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    github: '',
    live: '',
    caseStudyId: 'nasq',
  },
];