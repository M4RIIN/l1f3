import { describe, expect, it } from 'vitest';
import { GetPortfolio } from '../../application/get-portfolio';
import { StaticPortfolioRepository } from '../../infrastructure/static-portfolio-repository';
import { buildPageSeo } from './pageSeo';

const portfolio = new GetPortfolio(new StaticPortfolioRepository()).execute();
const origin = 'https://l1f3.test';

describe('buildPageSeo', () => {
  it('targets architect and developer keywords on the home page', () => {
    const seo = buildPageSeo(portfolio, 'presentation', undefined, origin);

    expect(seo.title).toContain('architecte logiciel');
    expect(seo.keywords).toEqual(expect.arrayContaining(['développeur frontend', 'développeur backend']));
    expect(seo.jsonLd).toEqual(expect.arrayContaining([expect.objectContaining({ '@type': 'Person' })]));
  });

  it('describes a journal entry as a blog posting with its own title and date', () => {
    const entry = portfolio.journal[0];

    const seo = buildPageSeo(portfolio, 'journal-de-bord', entry.slug, origin);

    expect(seo.type).toBe('article');
    expect(seo.title).toContain(entry.title);
    expect(seo.path).toBe(`/#journal-de-bord/${entry.slug}`);
    expect(seo.jsonLd).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ '@type': 'BlogPosting', headline: entry.title, datePublished: entry.publishedOn }),
      ]),
    );
  });

  it('keeps descriptions short enough for search results', () => {
    const seo = buildPageSeo(portfolio, 'presentation', undefined, origin);

    expect(seo.description.length).toBeLessThanOrEqual(158);
  });
});
