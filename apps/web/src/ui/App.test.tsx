import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GetPortfolio } from '../application/get-portfolio';
import { StaticPortfolioRepository } from '../infrastructure/static-portfolio-repository';
import { App } from './App';
import { STATIC_SWAP_DELAY_MS } from './layout/usePageNavigation';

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
    expect(screen.queryByRole('heading', { name: 'Parcours' })).not.toBeInTheDocument();
  });

  it('swaps the page after the static burst when the hash changes', () => {
    const { container } = render(<App portfolio={portfolio} />);

    showHash('parcours');

    expect(screen.getByRole('heading', { name: 'Parcours' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument();
    expect(container.querySelector('.page-static')).toBeInTheDocument();
  });

  it('steps through the pages with the arrow keys', () => {
    render(<App portfolio={portfolio} />);

    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(window.location.hash).toBe('#parcours');
  });

  it('ignores unknown hashes such as the skip link target', () => {
    render(<App portfolio={portfolio} />);

    showHash('contenu');

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });
});
