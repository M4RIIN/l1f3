import { ReactNode } from 'react';
import { Portfolio } from '../domain/portfolio';
import { PageStatic } from './layout/PageStatic';
import { Pager } from './layout/Pager';
import { SiteFooter } from './layout/SiteFooter';
import { SiteHeader } from './layout/SiteHeader';
import { StatusBar } from './layout/StatusBar';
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

function slugsOf(branches: { slug: string }[]): string[] {
  return branches.map(({ slug }) => slug);
}

export function App({ portfolio }: AppProps) {
  const { route, staticBurst } = usePageRoute();
  const { target, label } = navigationEntries[route.pageIndex];
  const { subSlug } = route;

  const pages: Record<string, { content: ReactNode; branchSlugs: string[] }> = {
    presentation: { content: <HeroSection identity={portfolio.identity} />, branchSlugs: [] },
    'a-propos': {
      content: <AboutSection experiences={portfolio.experiences} subSlug={subSlug} />,
      branchSlugs: slugsOf(portfolio.experiences),
    },
    blog: { content: <BlogSection posts={portfolio.posts} subSlug={subSlug} />, branchSlugs: slugsOf(portfolio.posts) },
    projets: {
      content: <ProjectsSection projects={portfolio.projects} subSlug={subSlug} />,
      branchSlugs: slugsOf(portfolio.projects),
    },
    competences: {
      content: <SkillsSection skillGroups={portfolio.skillGroups} subSlug={subSlug} />,
      branchSlugs: slugsOf(portfolio.skillGroups),
    },
    contact: { content: <ContactSection contact={portfolio.contact} />, branchSlugs: [] },
  };

  const { content, branchSlugs } = pages[target];
  const pager = buildPager(route, branchSlugs);
  useArrowKeys(pager.previous?.href, pager.next?.href);

  return (
    <div className="app">
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <StatusBar />
      <SiteHeader handle={portfolio.identity.handle} currentTarget={target} />
      <main id="contenu" className="stage">
        <div key={`${target}/${subSlug ?? ''}`} className="page">
          {content}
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
