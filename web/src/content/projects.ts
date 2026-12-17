export interface ProjectData {
  id: string;
  technologies: string[];
  screenshot: string;
  github: string;
  live: string;
}

export const projects: ProjectData[] = [
  {
    id: 'afifi-travel',
    technologies: ['Flutter', 'Dart', 'Python', 'FastAPI', 'MySQL', 'Redis', 'Docker'],
    screenshot: '',
    github: '',
    live: '',
  },
  {
    id: 'nasq',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Redis'],
    screenshot: '',
    github: '',
    live: '',
  },
];