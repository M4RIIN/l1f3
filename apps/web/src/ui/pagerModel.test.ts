import { describe, expect, it } from 'vitest';
import { parseRoute } from './navigation';
import { buildPager } from './pagerModel';

const slugs = ['premier', 'second'];

describe('buildPager', () => {
  it('goes back to the section page and on to the next branch', () => {
    const pager = buildPager({ pageIndex: 2, subSlug: 'premier' }, slugs);

    expect(pager.previous?.href).toBe('#blog');
    expect(pager.next?.href).toBe('#blog/second');
    expect(pager.count).toBe('01 / 02');
  });

  it('has no next link on the last branch', () => {
    expect(buildPager({ pageIndex: 2, subSlug: 'second' }, slugs).next).toBeUndefined();
  });

  it('falls back to the section pager when the branch is unknown', () => {
    const pager = buildPager({ pageIndex: 2, subSlug: 'inconnu' }, slugs);

    expect(pager.previous?.href).toBe('#a-propos');
    expect(pager.next?.href).toBe('#projets');
  });
});

describe('parseRoute', () => {
  it('reads the page and the branch from the hash', () => {
    expect(parseRoute('blog/premier')).toEqual({ pageIndex: 2, subSlug: 'premier' });
  });

  it('rejects an unknown page', () => {
    expect(parseRoute('contenu')).toBeUndefined();
  });
});
