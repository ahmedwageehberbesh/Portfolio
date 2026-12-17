export interface EducationEntry {
  id: string;
  /** Optional ISO date or year string — leave empty until provided */
  period: string;
}

export const educationEntries: EducationEntry[] = [
  { id: 'comm-electronics', period: 'Oct 2023 – Present' },
  { id: 'alx-aice', period: 'Sep 2024 – Nov 2024' },
  { id: 'iti-cs50', period: 'Sep 2024 – Oct 2024' },
];