import { Route, branchHash, navigationEntries } from './navigation';

export interface PagerLink {
  href: string;
  label: string;
  hint: string;
}

export interface PagerModel {
  previous: PagerLink | undefined;
  next: PagerLink | undefined;
  count: string;
  keyHint: string;
}

const HUB_HINT = '↑↓ choisir · ↵ ouvrir · 1-9 accès direct · ←→ changer de page';
const BRANCH_HINT = '← retour à la liste · → sous-page suivante';
const PAGE_HINT = '← page précédente · → page suivante';

function formatCount(position: number, total: number): string {
  return `${String(position).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
}

function pageLink(index: number, hintPrefix: string): PagerLink | undefined {
  const entry = navigationEntries[index];
  if (!entry) return undefined;
  return { href: `#${entry.target}`, label: entry.label, hint: `${hintPrefix} : ${entry.label}` };
}

function buildBranchPager(route: Route, branchSlugs: string[], branchIndex: number): PagerModel {
  const { target, label } = navigationEntries[route.pageIndex];
  const nextSlug = branchSlugs[branchIndex + 1];
  const next = nextSlug
    ? { href: branchHash(target, nextSlug), label: 'Suivant', hint: 'Sous-page suivante' }
    : undefined;
  return {
    previous: { href: `#${target}`, label: `Retour · ${label}`, hint: `Retour à la page : ${label}` },
    next,
    count: formatCount(branchIndex + 1, branchSlugs.length),
    keyHint: BRANCH_HINT,
  };
}

export function buildPager(route: Route, branchSlugs: string[]): PagerModel {
  const branchIndex = route.subSlug ? branchSlugs.indexOf(route.subSlug) : -1;
  if (branchIndex >= 0) return buildBranchPager(route, branchSlugs, branchIndex);
  return {
    previous: pageLink(route.pageIndex - 1, 'Page précédente'),
    next: pageLink(route.pageIndex + 1, 'Page suivante'),
    count: formatCount(route.pageIndex + 1, navigationEntries.length),
    keyHint: branchSlugs.length > 0 ? HUB_HINT : PAGE_HINT,
  };
}
