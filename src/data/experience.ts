export interface ExperienceEntry {
  key: 'cognizant' | 'kosmos' | 'daimler' | 'hackathon' | 'education';
  category: 'work' | 'hackathon' | 'personal';
  period: string;
}

export const experience: ExperienceEntry[] = [
  { key: 'cognizant', category: 'work', period: '2026-present' },
  { key: 'kosmos', category: 'work', period: '2026' },
  { key: 'daimler', category: 'work', period: '2025-2026' },
  { key: 'hackathon', category: 'hackathon', period: '2025' },
  { key: 'education', category: 'personal', period: '2020-2026' },
];
