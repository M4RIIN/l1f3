import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GetPortfolio } from '../application/get-portfolio';
import { StaticPortfolioRepository } from '../infrastructure/static-portfolio-repository';
import { App } from './App';
import { STATIC_SWAP_DELAY_MS } from './layout/usePageRoute';

const portfolio = new GetPortfolio(new StaticPortfolioRepository()).execute();

function showHash(hash: string) {
  window.location.hash = hash;
  act(() => {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    vi.advanceTimersByTime(STATIC_SWAP_DELAY_MS);
  });
}

describe('App', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.location.hash = '';
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows a single page at a time, starting with the presentation', () => {
    render(<App portfolio={portfolio} />);

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'À propos' })).not.toBeInTheDocument();
  });

  it('swaps the page after the static burst when the hash changes', () => {
    const { container } = render(<App portfolio={portfolio} />);

    showHash('journal-de-bord');

    expect(screen.getByRole('heading', { name: 'Journal de bord' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument();
    expect(container.querySelector('.page-static')).toBeInTheDocument();
  });

  it('opens the first entry of a page and lists all the others as buttons', () => {
    render(<App portfolio={portfolio} />);

    showHash('journal-de-bord');

    expect(screen.getByRole('heading', { level: 3, name: /Jour 1/ })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Des tests qui font peur/ })).toHaveLength(1);
    expect(screen.getByRole('link', { name: /Jour 1/ })).toHaveAttribute('aria-current', 'true');
  });

  it('writes the first journal entry as a full article in the first person', () => {
    render(<App portfolio={portfolio} />);

    showHash('journal-de-bord');

    expect(screen.getByRole('heading', { level: 4, name: 'Entropie : le désordre est le défaut' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /Jour 1/ })).toHaveTextContent('Je suis échoué');
  });

  it('switches entry inside a page without a static burst', () => {
    const { container } = render(<App portfolio={portfolio} />);
    showHash('journal-de-bord');
    const burstsBefore = container.querySelectorAll('.page-static').length;

    showHash('journal-de-bord/tests-qui-font-peur');

    expect(screen.getByRole('heading', { level: 3, name: /Des tests qui font peur/ })).toBeInTheDocument();
    expect(container.querySelectorAll('.page-static')).toHaveLength(burstsBefore);
  });

  it('draws every skill on one tree and opens the skill picked on it', () => {
    render(<App portfolio={portfolio} />);

    showHash('competences/pratiques');

    expect(screen.getByRole('link', { name: /Famille Architecture/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Famille Pratiques' })).toHaveAttribute('aria-current', 'true');
    expect(screen.getByText('Écrire l’échec avant la solution.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /NestJS/ }));

    expect(screen.getByText('Des modules propres, des tests rapides.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /NestJS/ })).toHaveAttribute('aria-pressed', 'true');
  });

  it('splits development into databases, front, back, both and devops', () => {
    render(<App portfolio={portfolio} />);

    showHash('competences/devops');

    ['Base de données', 'Front', 'Back', 'DevOps'].forEach((family) =>
      expect(screen.getByRole('link', { name: `Famille ${family}` })).toBeInTheDocument(),
    );
    expect(screen.getByRole('link', { name: 'Famille DevOps' })).toHaveAttribute('aria-current', 'true');
    expect(screen.queryByRole('link', { name: 'Famille Front et back' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /TypeScript/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Java, niveau/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Docker/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /CI\/CD/ })).toBeInTheDocument();
  });

  it('links a skill to the related skills of other families', () => {
    const { container } = render(<App portfolio={portfolio} />);
    showHash('competences/back');

    fireEvent.click(screen.getByRole('button', { name: /NestJS/ }));

    expect(screen.getByText(/Lié à : .*TypeScript.*API REST/)).toBeInTheDocument();
    expect(container.querySelectorAll('.skill-tree__relation[data-highlighted="true"]').length).toBeGreaterThan(0);
  });

  it('changes page with the horizontal arrows and entry with the vertical ones', () => {
    render(<App portfolio={portfolio} />);

    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(window.location.hash).toBe('#a-propos');

    showHash('journal-de-bord');
    fireEvent.keyDown(document, { key: 'ArrowDown' });
    expect(window.location.hash).toBe('#journal-de-bord/frontiere-avant-domaine');
  });

  it('ignores unknown hashes such as the skip link target', () => {
    render(<App portfolio={portfolio} />);

    showHash('contenu');

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });
});

describe('App SEO', () => {
  beforeEach(() => {
    window.location.hash = '';
    window.matchMedia = vi.fn().mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
  });

  it('puts the opened journal entry in the document title', () => {
    render(<App portfolio={portfolio} />);

    act(() => {
      window.location.hash = 'journal-de-bord/tests-qui-font-peur';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(document.title).toContain('Des tests qui font peur');
    expect(document.head.querySelector('script[type="application/ld+json"]')?.textContent).toContain('BlogPosting');
  });
});

describe('App projects', () => {
  beforeEach(() => {
    window.location.hash = '';
    window.matchMedia = vi.fn().mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() });
  });

  it('shows a scrollable detailed article for a project', () => {
    render(<App portfolio={portfolio} />);

    act(() => {
      window.location.hash = 'projets/kube';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(screen.getByRole('region', { name: /Kube/ })).toHaveTextContent('Système multi-plugins');
  });
});
