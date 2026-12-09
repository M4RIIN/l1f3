import '@fontsource/michroma/400.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { GetPortfolio } from './application/get-portfolio';
import { StaticPortfolioRepository } from './infrastructure/static-portfolio-repository';
import { App } from './ui/App';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/navigation.css';
import './styles/hud.css';
import './styles/skill-tree.css';
import './styles/crt.css';

const portfolio = new GetPortfolio(new StaticPortfolioRepository()).execute();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App portfolio={portfolio} />
  </StrictMode>,
);
