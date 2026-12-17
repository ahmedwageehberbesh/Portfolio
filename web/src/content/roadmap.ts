import type { TopicStatus } from './types';

export interface RoadmapTopic {
  id: string;
  status: TopicStatus;
}

export interface RoadmapPhase {
  id: string;
  phaseNumber: string;
  topics: RoadmapTopic[];
}

export const roadmapPhases: RoadmapPhase[] = [
  {
    id: 'phase-01',
    phaseNumber: '01',
    topics: [
      { id: 'csharp-syntax', status: 'completed' },
      { id: 'data-types', status: 'completed' },
      { id: 'methods-classes', status: 'completed' },
      { id: 'oop', status: 'completed' },
      { id: 'oop-pillars', status: 'completed' },
      { id: 'interfaces-generics', status: 'learning' },
    ],
  },
  {
    id: 'phase-02',
    phaseNumber: '02',
    topics: [
      { id: 'collections-linq', status: 'exploring' },
      { id: 'exception-handling', status: 'exploring' },
      { id: 'delegates-events', status: 'exploring' },
      { id: 'async', status: 'exploring' },
      { id: 'solid', status: 'exploring' },
      { id: 'design-patterns', status: 'exploring' },
    ],
  },
  {
    id: 'phase-03',
    phaseNumber: '03',
    topics: [
      { id: 'aspnet-fundamentals', status: 'exploring' },
      { id: 'dependency-injection', status: 'exploring' },
      { id: 'middleware', status: 'exploring' },
      { id: 'web-apis', status: 'exploring' },
      { id: 'auth', status: 'exploring' },
    ],
  },
  {
    id: 'phase-04',
    phaseNumber: '04',
    topics: [
      { id: 'ef-core', status: 'exploring' },
      { id: 'linq-data', status: 'exploring' },
      { id: 'sql-server', status: 'exploring' },
      { id: 'relationships', status: 'exploring' },
      { id: 'migrations', status: 'exploring' },
    ],
  },
  {
    id: 'phase-05',
    phaseNumber: '05',
    topics: [
      { id: 'clean-architecture', status: 'exploring' },
      { id: 'repository', status: 'exploring' },
      { id: 'unit-testing', status: 'exploring' },
      { id: 'security', status: 'exploring' },
      { id: 'performance', status: 'exploring' },
    ],
  },
];