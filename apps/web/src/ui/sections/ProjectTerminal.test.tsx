import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Project } from '../../domain/portfolio';
import { ProjectTerminal } from './ProjectTerminal';

const projects: Project[] = [
  { code: 'LOG_001', year: '2025', title: 'Premier', summary: 'Résumé un', stack: ['A'] },
  { code: 'LOG_002', year: '2024', title: 'Second', summary: 'Résumé deux', stack: ['B'] },
];

describe('ProjectTerminal', () => {
  it('shows the first project then the one the visitor selects', () => {
    render(<ProjectTerminal projects={projects} />);

    expect(screen.getByText('Résumé un')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Second/ }));

    expect(screen.getByText('Résumé deux')).toBeInTheDocument();
    expect(screen.queryByText('Résumé un')).not.toBeInTheDocument();
  });
});
