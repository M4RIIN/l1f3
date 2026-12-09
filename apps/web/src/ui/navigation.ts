export interface NavigationEntry {
  key: string;
  label: string;
  target: string;
}

export interface Route {
  pageIndex: number;
  subSlug: string | undefined;
}

export const navigationEntries: NavigationEntry[] = [
  { key: 'F1', label: 'Présentation', target: 'presentation' },
  { key: 'F2', label: 'À propos', target: 'a-propos' },
  { key: 'F3', label: 'Journal de bord', target: 'journal-de-bord' },
  { key: 'F4', label: 'Projets', target: 'projets' },
  { key: 'F5', label: 'Compétences', target: 'competences' },
  { key: 'F6', label: 'Contact', target: 'contact' },
];

export function parseRoute(hash: string): Route | undefined {
  const [target, subSlug] = hash.split('/');
  const pageIndex = navigationEntries.findIndex((entry) => entry.target === target);
  return pageIndex < 0 ? undefined : { pageIndex, subSlug };
}

export function branchHash(target: string, subSlug: string): string {
  return `#${target}/${subSlug}`;
}

export function resolveActiveSlug(branchSlugs: string[], subSlug: string | undefined): string | undefined {
  return subSlug && branchSlugs.includes(subSlug) ? subSlug : branchSlugs[0];
}
