import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Portrait } from './Portrait';

function stubReducedMotion(reduced: boolean) {
  window.matchMedia = ((query: string) => ({
    matches: reduced,
    media: query,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  })) as unknown as typeof window.matchMedia;
}

describe('Portrait', () => {
  it('shows the animation by default and a still image once frozen', () => {
    stubReducedMotion(false);
    render(<Portrait firstName="Marin" />);

    expect(screen.getByRole('img')).toHaveAttribute('src', '/portrait-animation.gif');

    fireEvent.click(screen.getByRole('button', { name: 'Figer le portrait' }));

    expect(screen.getByRole('img')).toHaveAttribute('src', '/portrait-fixe.png');
  });

  it('starts frozen when the visitor prefers reduced motion', () => {
    stubReducedMotion(true);
    render(<Portrait firstName="Marin" />);

    expect(screen.getByRole('img')).toHaveAttribute('src', '/portrait-fixe.png');
  });
});
