import { ReactNode } from 'react';
import { Portfolio } from '../domain/portfolio';
import { PageStatic } from './layout/PageStatic';
import { Pager } from './layout/Pager';
import { SiteFooter } from './layout/SiteFooter';
import { SiteHeader } from './layout/SiteHeader';
import { StatusBar } from './layout/StatusBar';
import { TerminalWindow } from './layout/TerminalWindow';
import { TreeNav } from './layout/TreeNav';
import { useArrowKeys } from './layout/useArrowKeys';
import { usePageRoute } from './layout/usePageRoute';
import { navigationEntries } from './navigation';
import { buildPager } from './pagerModel';
import { AboutSection } from './sections/AboutSection';
import { BlogSection } from './sections/BlogSection';
import { ContactSection } from './sections/ContactSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';

interface AppProps {
  portfolio: Portfolio;
}

const COVER_TARGET = 'presentation';

function slugsOf(branches: { slug: string }[]): string[] {
  return branches.map(({ slug }) => slug);
}

export function App({ portfolio }: AppProps) {
  const { route, staticBurst } = usePageRoute();
  const { target, label } = navigationEntries[route.pageIndex];

  const branchSlugsByTarget: Record<string, string[]> = {
    presentation: [],
    'a-propos': slugsOf(portfolio.experiences),
    blog: slugsOf(portfolio.posts),
    projets: slugsOf(portfolio.projects),
    competences: slugsOf(portfolio.skillGroups),
    contact: [],
  };
  const branchSlugs = branchSlugsByTarget[target];
  const subSlug = route.subSlug && branchSlugs.includes(route.subSlug) ? route.subSlug : undefined;

  const contents: Record<string, ReactNode> = {
    presentation: <HeroSection identity={portfolio.identity} />,
    'a-propos': <AboutSection biography={portfolio.identity.biography} experiences={portfolio.experiences} subSlug={subSlug} />,
    blog: <BlogSection posts={portfolio.posts} subSlug={subSlug} />,
    projets: <ProjectsSection projects={portfolio.projects} subSlug={subSlug} />,
    competences: <SkillsSection skillGroups={portfolio.skillGroups} subSlug={subSlug} />,
    contact: <ContactSection contact={portfolio.contact} />,
  };

  const pager = buildPager(route, branchSlugs);
  useArrowKeys(pager.previous?.href, pager.next?.href);

  const page =
    target === COVER_TARGET ? (
      contents[target]
    ) : (
      <TerminalWindow
        title={`archive / ${[target, subSlug].filter(Boolean).join(' / ')}`}
        indicator={pager.count}
        hint={pager.keyHint}
        tree={<TreeNav branchSlugsByTarget={branchSlugsByTarget} currentTarget={target} currentSlug={subSlug} />}
      >
        {contents[target]}
      </TerminalWindow>
    );

  return (
    <div className="app">
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <StatusBar />
      <SiteHeader handle={portfolio.identity.handle} currentTarget={target} />
      <main id="contenu" className="stage">
        <div key={`${target}/${subSlug ?? ''}`} className="page">
          {page}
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
