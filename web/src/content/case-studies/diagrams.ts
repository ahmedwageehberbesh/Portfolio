import type { CaseStudyId } from './index';
import type { CaseStudyDiagramId } from './types';

/** Layout only. The text of each part is in `architecture.parts` of the case study, under the same id. */
export interface ArchitectureMap {
  /** Three columns, 0 to 2. */
  nodes: { id: string; row: number; col: number }[];
  edges: [string, string][];
  /** The part that is selected when the page opens. */
  initial: string;
}

export const architectureMaps: Record<CaseStudyId, ArchitectureMap> = {
  'afifi-travel': {
    nodes: [
      { id: 'customer', row: 0, col: 0 },
      { id: 'driver', row: 0, col: 1 },
      { id: 'admin', row: 0, col: 2 },
      { id: 'api', row: 1, col: 1 },
      { id: 'redis', row: 2, col: 0 },
      { id: 'usecases', row: 2, col: 1 },
      { id: 'paymob', row: 2, col: 2 },
      { id: 'repositories', row: 3, col: 1 },
      { id: 'fcm', row: 3, col: 2 },
      { id: 'mysql', row: 4, col: 1 },
    ],
    edges: [
      ['customer', 'api'],
      ['driver', 'api'],
      ['admin', 'api'],
      ['api', 'usecases'],
      ['paymob', 'api'],
      ['usecases', 'redis'],
      ['usecases', 'paymob'],
      ['usecases', 'fcm'],
      ['usecases', 'repositories'],
      ['repositories', 'mysql'],
    ],
    initial: 'usecases',
  },
  nasq: {
    nodes: [
      { id: 'admin', row: 0, col: 0 },
      { id: 'driver', row: 0, col: 2 },
      { id: 'api', row: 1, col: 1 },
      { id: 'access', row: 2, col: 1 },
      { id: 'redis', row: 3, col: 0 },
      { id: 'usecases', row: 3, col: 1 },
      { id: 'encryption', row: 3, col: 2 },
      { id: 'shared', row: 4, col: 0 },
      { id: 'company', row: 4, col: 1 },
    ],
    edges: [
      ['admin', 'api'],
      ['driver', 'api'],
      ['api', 'access'],
      ['access', 'usecases'],
      ['usecases', 'redis'],
      ['usecases', 'encryption'],
      ['usecases', 'shared'],
      ['usecases', 'company'],
    ],
    initial: 'access',
  },
};

/** Extra diagrams shown in the architecture and workflow sections. */
export const caseStudyDiagrams: Record<
  CaseStudyId,
  Record<'architecture' | 'workflows', CaseStudyDiagramId[]>
> = {
  'afifi-travel': { architecture: ['client-api', 'data-model'], workflows: ['booking', 'payment'] },
  nasq: { architecture: ['company-request', 'company-data'], workflows: ['seat-claim', 'trip-day'] },
};
