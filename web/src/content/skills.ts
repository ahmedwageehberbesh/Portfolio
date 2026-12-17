import type { SkillFamiliarity } from './types';

export interface SkillEntry {
  name: string;
  familiarity: SkillFamiliarity;
}

export interface SkillCategory {
  id: string;
  skills: SkillEntry[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'mobile',
    skills: [
      { name: 'Flutter', familiarity: 'active' },
      { name: 'Dart', familiarity: 'active' },
      { name: 'Firebase', familiarity: 'practical' },
      { name: 'State Management', familiarity: 'practical' },
      { name: 'REST API Integration', familiarity: 'practical' },
    ],
  },
  {
    id: 'backend',
    skills: [
      { name: 'Python', familiarity: 'active' },
      { name: 'FastAPI', familiarity: 'active' },
      { name: 'RESTful APIs', familiarity: 'practical' },
      { name: 'Authentication and Authorization', familiarity: 'practical' },
      { name: 'Backend Architecture', familiarity: 'practical' },
    ],
  },
  {
    id: 'databases',
    skills: [
      { name: 'MySQL', familiarity: 'active' },
      { name: 'PostgreSQL', familiarity: 'active' },
      { name: 'Database Design', familiarity: 'practical' },
      { name: 'SQL', familiarity: 'practical' },
    ],
  },
  {
    id: 'engineering',
    skills: [
      { name: 'Object-Oriented Programming', familiarity: 'practical' },
      { name: 'MVVM', familiarity: 'practical' },
      { name: 'Repository Pattern', familiarity: 'practical' },
      { name: 'API Design', familiarity: 'practical' },
      { name: 'Git and GitHub', familiarity: 'practical' },
      { name: 'Docker', familiarity: 'active' },
    ],
  },
];