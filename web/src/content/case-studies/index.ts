import type { Locale } from '../types';
import { afifiTravelCaseStudyAr } from './afifi-travel.ar';
import { afifiTravelCaseStudyEn } from './afifi-travel.en';
import type { CaseStudyCopy } from './types';

export const CASE_STUDY_IDS = ['afifi-travel'] as const;
export type CaseStudyId = (typeof CASE_STUDY_IDS)[number];

const bundles: Record<CaseStudyId, Record<Locale, CaseStudyCopy>> = {
  'afifi-travel': {
    en: afifiTravelCaseStudyEn,
    ar: afifiTravelCaseStudyAr,
  },
};

export function getCaseStudy(id: CaseStudyId, locale: Locale): CaseStudyCopy {
  return bundles[id][locale];
}

export function parseCaseStudyRoute(hash: string): CaseStudyId | null {
  const normalized = hash.replace(/^#/, '').replace(/^\//, '');
  const match = /^projects\/([a-z0-9-]+)$/.exec(normalized);
  if (!match) return null;
  const id = match[1] as CaseStudyId;
  return CASE_STUDY_IDS.includes(id) ? id : null;
}

export function caseStudyPath(id: CaseStudyId): string {
  return `#/projects/${id}`;
}

export type * from './types';