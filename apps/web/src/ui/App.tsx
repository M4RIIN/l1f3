import { Portfolio } from '../domain/portfolio';
import { SiteFooter } from './layout/SiteFooter';
import { SiteHeader } from './layout/SiteHeader';
import { StatusBar } from './layout/StatusBar';
import { ContactSection } from './sections/ContactSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';

interface AppProps {
  portfolio: Portfolio;
}

export function App({ portfolio }: AppProps) {
  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <StatusBar />
      <SiteHeader handle={portfolio.identity.handle} />
      <main id="contenu">
        <HeroSection identity={portfolio.identity} />
        <ExperienceSection experiences={portfolio.experiences} />
        <ProjectsSection projects={portfolio.projects} />
        <SkillsSection skillGroups={portfolio.skillGroups} />
        <ContactSection contact={portfolio.contact} />
      </main>
      <SiteFooter handle={portfolio.identity.handle} />
    </>
  );
}
