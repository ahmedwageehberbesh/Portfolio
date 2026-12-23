import { ar } from './ar';
import { en } from './en';
import type { Locale, PortfolioCopy } from './types';

export const copyByLocale: Record<Locale, PortfolioCopy> = { en, ar };

export * from './case-studies';
export * from './education';
export * from './profile';
export * from './projects';
export * from './roadmap';
export * from './skills';
export type * from './types';