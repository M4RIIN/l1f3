import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SkillMeter } from './SkillMeter';

describe('SkillMeter', () => {
  it('announces the level out of the maximum', () => {
    render(<SkillMeter level={4} />);

    expect(screen.getByRole('img', { name: 'Niveau 4 sur 5' })).toBeInTheDocument();
  });

  it('fills as many segments as the level', () => {
    const { container } = render(<SkillMeter level={3} />);

    expect(container.querySelectorAll('[data-filled="true"]')).toHaveLength(3);
  });
});
