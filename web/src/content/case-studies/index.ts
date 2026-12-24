import type { Locale } from '../types';
import { afifiTravelCaseStudyAr } from './afifi-travel.ar';
import { afifiTravelCaseStudyEn } from './afifi-travel.en';
import { nasqCaseStudyAr } from './nasq.ar';
import { nasqCaseStudyEn } from './nasq.en';
import type { CaseStudyCopy } from './types';

export const CASE_STUDY_IDS = ['afifi-travel', 'nasq'] as const;
export type CaseStudyId = (typeof CASE_STUDY_IDS)[number];

const bundles: Record<CaseStudyId, Record<Locale, CaseStudyCopy>> = {
  'afifi-travel': {
    en: afifiTravelCaseStudyEn,
    ar: afifiTravelCaseStudyAr,
  },
  nasq: {
    en: nasqCaseStudyEn,
    ar: nasqCaseStudyAr,
  },
};

export function getCaseStudy(id: CaseStudyId, locale: Locale): CaseStudyCopy {
  return bundles[id][locale];
}

export interface CaseStudyRoute {
  id: CaseStudyId;
  section: string | null;
}

/** Reads `#/projects/<id>` and `#/projects/<id>/<section>`. */
export function parseCaseStudyRoute(hash: string): CaseStudyRoute | null {
  const normalized = hash.replace(/^#/, '').replace(/^\//, '');
  const match = /^projects\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/.exec(normalized);
  if (!match) return null;
  const id = match[1] as CaseStudyId;
  return CASE_STUDY_IDS.includes(id) ? { id, section: match[2] ?? null } : null;
}

export function caseStudyPath(id: CaseStudyId, section?: string): string {
  return `#/projects/${id}${section ? `/${section}` : ''}`;
}

export * from './diagrams';
export type * from './types';