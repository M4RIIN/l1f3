import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { BranchHub, HubItem } from './BranchHub';

const items: HubItem[] = [
  { slug: 'un', meta: 'A', label: 'Premier', preview: <p>Aperçu un</p> },
  { slug: 'deux', meta: 'B', label: 'Second', preview: <p>Aperçu deux</p> },
];

describe('BranchHub', () => {
  beforeEach(() => {
    window.location.hash = '';
  });

  it('previews the first entry then the one the visitor focuses', () => {
    render(<BranchHub target="blog" label="Articles" items={items} />);

    expect(screen.getByText('Aperçu un')).toBeInTheDocument();

    fireEvent.focus(screen.getByRole('link', { name: /Second/ }));

    expect(screen.getByText('Aperçu deux')).toBeInTheDocument();
    expect(screen.queryByText('Aperçu un')).not.toBeInTheDocument();
  });

  it('moves the focus with the vertical arrows', () => {
    render(<BranchHub target="blog" label="Articles" items={items} />);
    const [first, second] = screen.getAllByRole('link');
    first.focus();

    fireEvent.keyDown(first, { key: 'ArrowDown' });

    expect(second).toHaveFocus();
  });

  it('opens an entry from its number', () => {
    render(<BranchHub target="blog" label="Articles" items={items} />);

    fireEvent.keyDown(document, { key: '2' });

    expect(window.location.hash).toBe('#blog/deux');
  });
});
