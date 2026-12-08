export interface NavigationEntry {
  number: string;
  label: string;
  target: string;
}

export const navigationEntries: NavigationEntry[] = [
  { number: '01', label: 'Présentation', target: 'presentation' },
  { number: '02', label: 'Parcours', target: 'parcours' },
  { number: '03', label: 'Réalisations', target: 'realisations' },
  { number: '04', label: 'Compétences', target: 'competences' },
  { number: '05', label: 'Contact', target: 'contact' },
];
