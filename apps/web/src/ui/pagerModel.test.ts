import { describe, expect, it } from 'vitest';
import { parseRoute, resolveActiveSlug } from './navigation';
import { buildPager } from './pagerModel';

const slugs = ['premier', 'second', 'troisieme'];
const blogRoute = { pageIndex: 2, subSlug: undefined };

describe('buildPager', () => {
  it('links the neighbouring pages', () => {
    const pager = buildPager(blogRoute, slugs, 'premier');

    expect(pager.previous?.href).toBe('#a-propos');
    expect(pager.next?.href).toBe('#projets');
  });

  it('links the neighbouring entries of the list', () => {
    const pager = buildPager(blogRoute, slugs, 'second');

    expect(pager.listPreviousHref).toBe('#journal-de-bord/premier');
    expect(pager.listNextHref).toBe('#journal-de-bord/troisieme');
  });

  it('has no list link beyond the first and last entries', () => {
    expect(buildPager(blogRoute, slugs, 'premier').listPreviousHref).toBeUndefined();
    expect(buildPager(blogRoute, slugs, 'troisieme').listNextHref).toBeUndefined();
  });

  it('has no list link on a page without entries', () => {
    const pager = buildPager({ pageIndex: 5, subSlug: undefined }, [], undefined);

    expect(pager.listPreviousHref).toBeUndefined();
    expect(pager.listNextHref).toBeUndefined();
  });
});

describe('resolveActiveSlug', () => {
  it('selects the first entry by default or when the slug is unknown', () => {
    expect(resolveActiveSlug(slugs, undefined)).toBe('premier');
    expect(resolveActiveSlug(slugs, 'inconnu')).toBe('premier');
  });

  it('keeps a known slug', () => {
    expect(resolveActiveSlug(slugs, 'second')).toBe('second');
  });
});

describe('parseRoute', () => {
  it('reads the page and the entry from the hash', () => {
    expect(parseRoute('journal-de-bord/premier')).toEqual({ pageIndex: 2, subSlug: 'premier' });
  });

  it('rejects an unknown page', () => {
    expect(parseRoute('contenu')).toBeUndefined();
  });
});
