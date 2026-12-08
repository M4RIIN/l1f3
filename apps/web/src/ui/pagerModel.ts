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
  listPreviousHref: string | undefined;
  listNextHref: string | undefined;
}

const LIST_HINT = '▲▼ choisir · ◄► changer de page';
const PAGE_HINT = '◄► changer de page';

function formatCount(position: number, total: number): string {
  return `${String(position).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
}

function pageLink(index: number, hintPrefix: string): PagerLink | undefined {
  const entry = navigationEntries[index];
  if (!entry) return undefined;
  return { href: `#${entry.target}`, label: entry.label, hint: `${hintPrefix} : ${entry.label}` };
}

function listLink(target: string, slug: string | undefined): string | undefined {
  return slug && branchHash(target, slug);
}

export function buildPager(route: Route, branchSlugs: string[], activeSlug: string | undefined): PagerModel {
  const { target } = navigationEntries[route.pageIndex];
  const activeIndex = activeSlug ? branchSlugs.indexOf(activeSlug) : -1;
  return {
    previous: pageLink(route.pageIndex - 1, 'Page précédente'),
    next: pageLink(route.pageIndex + 1, 'Page suivante'),
    count: formatCount(route.pageIndex + 1, navigationEntries.length),
    keyHint: branchSlugs.length > 0 ? LIST_HINT : PAGE_HINT,
    listPreviousHref: activeIndex > 0 ? listLink(target, branchSlugs[activeIndex - 1]) : undefined,
    listNextHref: activeIndex >= 0 ? listLink(target, branchSlugs[activeIndex + 1]) : undefined,
  };
}
