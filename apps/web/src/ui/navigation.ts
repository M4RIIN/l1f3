export interface NavigationEntry {
  key: string;
  label: string;
  target: string;
}

export const navigationEntries: NavigationEntry[] = [
  { key: 'F1', label: 'Présentation', target: 'presentation' },
  { key: 'F2', label: 'Parcours', target: 'parcours' },
  { key: 'F3', label: 'Réalisations', target: 'realisations' },
  { key: 'F4', label: 'Compétences', target: 'competences' },
  { key: 'F5', label: 'Contact', target: 'contact' },
];

export function findEntryIndex(target: string): number {
  return navigationEntries.findIndex((entry) => entry.target === target);
}
