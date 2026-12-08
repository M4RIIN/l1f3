import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TreeNav } from './TreeNav';

const branchSlugsByTarget = { blog: ['premier', 'second'], projets: ['vigie'] };

describe('TreeNav', () => {
  it('lists every page and unfolds only the branches of the current one', () => {
    render(<TreeNav branchSlugsByTarget={branchSlugsByTarget} currentTarget="blog" currentSlug={undefined} />);

    expect(screen.getByRole('link', { name: /06 contact\// })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: 'premier' })).toHaveAttribute('href', '#blog/premier');
    expect(screen.queryByRole('link', { name: 'vigie' })).not.toBeInTheDocument();
  });

  it('marks the open branch as the current page', () => {
    render(<TreeNav branchSlugsByTarget={branchSlugsByTarget} currentTarget="blog" currentSlug="second" />);

    expect(screen.getByRole('link', { name: 'second' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: /03 blog\// })).not.toHaveAttribute('aria-current');
  });
});
