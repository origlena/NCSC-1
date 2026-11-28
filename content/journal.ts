export type JournalStage =
  | 'Problem Identification'
  | 'Literature Review'
  | 'Research Question'
  | 'Experimental Design'
  | 'Data Collection'
  | 'Data Analysis'
  | 'Conclusion';

export interface JournalEntry {
  id: string;
  /** ISO date YYYY-MM-DD when the verified activity actually took place */
  date: string;
  title: string;
  description: string;
  stage: JournalStage;
  /** Optional verified field or pot-trial observation note */
  observation?: string;
  /** Optional verified photograph under /public/images/ */
  imageUrl?: string;
  imageAlt?: string;
  /** Optional verified document attachment under /public/documents/ */
  documentUrl?: string;
  documentLabel?: string;
}

/**
 * Chronological research log entries.
 *
 * SCIENTIFIC INTEGRITY RULE:
 * Keep this array empty until genuine, dated project activities or experimental
 * trial observations are documented. Never add placeholder or fictional entries.
 *
 * Example entry format once verified documentation is ready:
 * {
 *   id: '2026-xx-xx-pot-setup',
 *   date: '2026-XX-XX',
 *   title: 'Pot Preparation & Soil Homogenization',
 *   description: 'Prepared 8 identical pots with equal weighed soil mass...',
 *   stage: 'Experimental Design',
 *   observation: 'Uniform drainage verified across all pots.',
 * }
 */
export const journalEntries: JournalEntry[] = [];
