import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Pager } from './Pager';

describe('Pager', () => {
  it('links to the previous and next pages', () => {
    render(<Pager pageIndex={1} />);

    expect(screen.getByRole('link', { name: /Page précédente : Présentation/ })).toHaveAttribute('href', '#presentation');
    expect(screen.getByRole('link', { name: /Page suivante : Blog/ })).toHaveAttribute('href', '#blog');
    expect(screen.getByText('02 / 06')).toBeInTheDocument();
  });

  it('offers no previous link on the first page', () => {
    render(<Pager pageIndex={0} />);

    expect(screen.queryByRole('link', { name: /Page précédente/ })).not.toBeInTheDocument();
  });

  it('offers no next link on the last page', () => {
    render(<Pager pageIndex={5} />);

    expect(screen.queryByRole('link', { name: /Page suivante/ })).not.toBeInTheDocument();
  });
});
