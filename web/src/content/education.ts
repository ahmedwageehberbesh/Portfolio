import type { Locale } from './types';

export interface EducationEntry {
  id: string;
  period: Record<Locale, string>;
}

export const educationEntries: EducationEntry[] = [
  { id: 'comm-electronics', period: { en: 'Oct 2023 to present', ar: 'أكتوبر 2023 حتى الآن' } },
  { id: 'alx-aice', period: { en: 'Sep to Nov 2024', ar: 'سبتمبر إلى نوفمبر 2024' } },
  { id: 'iti-cs50', period: { en: 'Sep to Oct 2024', ar: 'سبتمبر إلى أكتوبر 2024' } },
];