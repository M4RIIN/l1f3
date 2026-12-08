import { ReactNode } from 'react';
import { Portfolio } from '../domain/portfolio';
import { PageStatic } from './layout/PageStatic';
import { Pager } from './layout/Pager';
import { SiteFooter } from './layout/SiteFooter';
import { SiteHeader } from './layout/SiteHeader';
import { StatusBar } from './layout/StatusBar';
import { usePageNavigation } from './layout/usePageNavigation';
import { navigationEntries } from './navigation';
import { ContactSection } from './sections/ContactSection';
import { AboutSection } from './sections/AboutSection';
import { BlogSection } from './sections/BlogSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';

interface AppProps {
  portfolio: Portfolio;
}

export function App({ portfolio }: AppProps) {
  const { pageIndex, staticBurst } = usePageNavigation();
  const { target, label } = navigationEntries[pageIndex];

  const pages: Record<string, ReactNode> = {
    presentation: <HeroSection identity={portfolio.identity} />,
    'a-propos': <AboutSection experiences={portfolio.experiences} />,
    blog: <BlogSection posts={portfolio.posts} />,
    projets: <ProjectsSection projects={portfolio.projects} />,
    competences: <SkillsSection skillGroups={portfolio.skillGroups} />,
    contact: <ContactSection contact={portfolio.contact} />,
  };

  return (
    <div className="app">
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <StatusBar />
      <SiteHeader handle={portfolio.identity.handle} currentTarget={target} />
      <main id="contenu" className="stage">
        <div key={target} className="page">
          {pages[target]}
        </div>
        <p className="visually-hidden" role="status">
          Page {label}
        </p>
      </main>
      <Pager pageIndex={pageIndex} />
      <SiteFooter handle={portfolio.identity.handle} />
      <PageStatic burst={staticBurst} />
    </div>
  );
}
