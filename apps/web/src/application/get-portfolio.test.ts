import { describe, expect, it } from 'vitest';
import { Portfolio } from '../domain/portfolio';
import { GetPortfolio } from './get-portfolio';

const somePortfolio: Portfolio = {
  identity: {
    handle: 'TEST',
    firstName: 'Test',
    role: 'Rôle',
    tagline: 'Slogan',
    introduction: 'Intro',
    facts: [],
  },
  experiences: [],
  posts: [],
  projects: [],
  skillGroups: [],
  contact: { email: 'test@questboard.test', availability: 'Disponible' },
};

describe('GetPortfolio', () => {
  it('returns the portfolio held by the repository', () => {
    const useCase = new GetPortfolio({ load: () => somePortfolio });

    expect(useCase.execute()).toBe(somePortfolio);
  });
});
