import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { CrtToggle } from './CrtToggle';

describe('CrtToggle', () => {
  beforeEach(() => {
    delete document.documentElement.dataset.crt;
    localStorage.clear();
  });

  it('turns the CRT filter off then on again and remembers the choice', () => {
    render(<CrtToggle />);
    const button = screen.getByRole('button', { name: /Filtre CRT/ });

    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.dataset.crt).toBe('on');

    fireEvent.click(button);

    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(document.documentElement.dataset.crt).toBe('off');
    expect(localStorage.getItem('crt')).toBe('off');

    fireEvent.click(button);

    expect(document.documentElement.dataset.crt).toBe('on');
  });
});
