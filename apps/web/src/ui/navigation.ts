export interface NavigationEntry {
  key: string;
  label: string;
  target: string;
}

export const navigationEntries: NavigationEntry[] = [
  { key: 'F1', label: 'Présentation', target: 'presentation' },
  { key: 'F2', label: 'À propos', target: 'a-propos' },
  { key: 'F3', label: 'Blog', target: 'blog' },
  { key: 'F4', label: 'Projets', target: 'projets' },
  { key: 'F5', label: 'Compétences', target: 'competences' },
  { key: 'F6', label: 'Contact', target: 'contact' },
];

export function findEntryIndex(target: string): number {
  return navigationEntries.findIndex((entry) => entry.target === target);
}
