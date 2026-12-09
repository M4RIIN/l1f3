import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildPager } from '../pagerModel';
import { Pager } from './Pager';

describe('Pager', () => {
  it('links to the previous and next pages', () => {
    render(<Pager {...buildPager({ pageIndex: 1, subSlug: undefined }, [], undefined)} />);

    expect(screen.getByRole('link', { name: /Page précédente : Présentation/ })).toHaveAttribute('href', '#presentation');
    expect(screen.getByRole('link', { name: /Page suivante : Journal de bord/ })).toHaveAttribute('href', '#journal-de-bord');
    expect(screen.getByText('02 / 06')).toBeInTheDocument();
  });

  it('offers no previous link on the first page', () => {
    render(<Pager {...buildPager({ pageIndex: 0, subSlug: undefined }, [], undefined)} />);

    expect(screen.queryByRole('link', { name: /Page précédente/ })).not.toBeInTheDocument();
  });

  it('offers no next link on the last page', () => {
    render(<Pager {...buildPager({ pageIndex: 5, subSlug: undefined }, [], undefined)} />);

    expect(screen.queryByRole('link', { name: /Page suivante/ })).not.toBeInTheDocument();
  });
});
