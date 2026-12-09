import { ReactNode } from 'react';
import { Portfolio } from '../domain/portfolio';
import { PageStatic } from './layout/PageStatic';
import { Pager } from './layout/Pager';
import { SiteFooter } from './layout/SiteFooter';
import { SiteHeader } from './layout/SiteHeader';
import { StatusBar } from './layout/StatusBar';
import { useArrowKeys } from './layout/useArrowKeys';
import { usePageRoute } from './layout/usePageRoute';
import { navigationEntries, resolveActiveSlug } from './navigation';
import { buildPager } from './pagerModel';
import { AboutSection } from './sections/AboutSection';
import { JournalSection } from './sections/JournalSection';
import { ContactSection } from './sections/ContactSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { useDocumentSeo } from './seo/useDocumentSeo';

interface AppProps {
  portfolio: Portfolio;
}

function slugsOf(branches: { slug: string }[]): string[] {
  return branches.map(({ slug }) => slug);
}

export function App({ portfolio }: AppProps) {
  const { route, staticBurst } = usePageRoute();
  const { target, label } = navigationEntries[route.pageIndex];

  const branchSlugsByTarget: Record<string, string[]> = {
    presentation: [],
    'a-propos': slugsOf(portfolio.experiences),
    'journal-de-bord': slugsOf(portfolio.journal),
    projets: slugsOf(portfolio.projects),
    competences: slugsOf(portfolio.skillGroups),
    contact: [],
  };
  const branchSlugs = branchSlugsByTarget[target];
  const activeSlug = resolveActiveSlug(branchSlugs, route.subSlug);

  const contents: Record<string, ReactNode> = {
    presentation: <HeroSection identity={portfolio.identity} />,
    'a-propos': <AboutSection experiences={portfolio.experiences} activeSlug={activeSlug} />,
    'journal-de-bord': <JournalSection entries={portfolio.journal} activeSlug={activeSlug} />,
    projets: <ProjectsSection projects={portfolio.projects} activeSlug={activeSlug} />,
    competences: <SkillsSection skillGroups={portfolio.skillGroups} activeSlug={activeSlug} />,
    contact: <ContactSection contact={portfolio.contact} />,
  };

  useDocumentSeo(portfolio, target, activeSlug);

  const pager = buildPager(route, branchSlugs, activeSlug);
  useArrowKeys({
    ArrowLeft: pager.previous?.href,
    ArrowRight: pager.next?.href,
    ArrowUp: pager.listPreviousHref,
    ArrowDown: pager.listNextHref,
  });

  return (
    <div className="app">
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <StatusBar />
      <SiteHeader handle={portfolio.identity.handle} currentTarget={target} />
      <main id="contenu" className="stage">
        <div key={target} className="page">
          {contents[target]}
          <p className="hud__hint" aria-hidden="true">
            {pager.keyHint}
          </p>
        </div>
        <p className="visually-hidden" role="status">
          Page {label}
        </p>
      </main>
      <Pager {...pager} />
      <SiteFooter handle={portfolio.identity.handle} />
      <PageStatic burst={staticBurst} />
    </div>
  );
}
