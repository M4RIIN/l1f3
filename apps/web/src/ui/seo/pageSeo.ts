import { JournalEntry, Portfolio } from '../../domain/portfolio';
import { navigationEntries } from '../navigation';

export interface PageSeo {
  title: string;
  description: string;
  keywords: string[];
  type: 'website' | 'article';
  path: string;
  jsonLd: object[];
}

const SITE_NAME = 'L1F3';
const BASE_KEYWORDS = ['architecte logiciel', 'développeur', 'développeur frontend', 'développeur backend', 'full-stack', 'architecture hexagonale', 'DDD', 'Toulouse'];
const MAX_DESCRIPTION_LENGTH = 158;

function truncate(text: string): string {
  if (text.length <= MAX_DESCRIPTION_LENGTH) return text;
  return `${text.slice(0, MAX_DESCRIPTION_LENGTH - 1).trimEnd()}…`;
}

function pathOf(target: string, slug?: string): string {
  return slug ? `/#${target}/${slug}` : `/#${target}`;
}

function personOf(portfolio: Portfolio, origin: string) {
  const { identity, skillGroups } = portfolio;
  return {
    '@type': 'Person',
    '@id': `${origin}/#personne`,
    name: identity.firstName,
    alternateName: identity.handle,
    jobTitle: identity.role,
    description: identity.introduction,
    url: `${origin}/`,
    knowsAbout: skillGroups.flatMap(({ skills }) => skills.map(({ name }) => name)),
  };
}

function articleOf(entry: JournalEntry, origin: string) {
  return {
    '@type': 'BlogPosting',
    headline: entry.title,
    description: entry.summary,
    datePublished: entry.publishedOn,
    inLanguage: 'fr',
    keywords: entry.tags.join(', '),
    articleSection: entry.topic,
    url: `${origin}${pathOf('journal-de-bord', entry.slug)}`,
    mainEntityOfPage: `${origin}${pathOf('journal-de-bord', entry.slug)}`,
    wordCount: entry.chapters.flatMap(({ paragraphs }) => paragraphs).join(' ').split(/\s+/).length,
    author: { '@id': `${origin}/#personne` },
    publisher: { '@id': `${origin}/#personne` },
    isPartOf: { '@type': 'Blog', name: `Journal de bord — ${SITE_NAME}`, url: `${origin}${pathOf('journal-de-bord')}` },
  };
}

function breadcrumbOf(items: { name: string; path: string }[], origin: string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: `${origin}${path}`,
    })),
  };
}

function seoOfEntry(entry: JournalEntry, origin: string, pageLabel: string): PageSeo {
  return {
    title: `${entry.title} — Journal de bord ${SITE_NAME}`,
    description: truncate(entry.summary),
    keywords: [...entry.tags, entry.topic.toLowerCase(), ...BASE_KEYWORDS],
    type: 'article',
    path: pathOf('journal-de-bord', entry.slug),
    jsonLd: [
      articleOf(entry, origin),
      breadcrumbOf(
        [
          { name: 'Accueil', path: '/' },
          { name: pageLabel, path: pathOf('journal-de-bord') },
          { name: entry.title, path: pathOf('journal-de-bord', entry.slug) },
        ],
        origin,
      ),
    ],
  };
}

const PAGE_DESCRIPTIONS: Record<string, string> = {
  'a-propos':
    'Parcours de Nicolas Marin, architecte logiciel et développeur frontend et backend : missions, contexte, résultats et stack technique.',
  'journal-de-bord':
    "Journal de bord d'un architecte logiciel et développeur : conception, architecture, tests, frontend et backend, notés à chaud.",
  projets: 'Projets d’architecture logicielle et de développement frontend et backend menés par Nicolas Marin : Kube, EPICC, DoubleM, Project Orcon.',
  competences:
    'Compétences en architecture logicielle, base de données (PostgreSQL), front (React, Angular), back (NestJS, Java, Spring), TypeScript, DevOps (Docker, CI/CD) et pratiques d’ingénierie.',
  contact: 'Contacter Nicolas Marin, architecte logiciel : architecture hexagonale, DDD, développement frontend et backend à Toulouse.',
};

export function buildPageSeo(portfolio: Portfolio, target: string, activeSlug: string | undefined, origin: string): PageSeo {
  const pageLabel = navigationEntries.find((entry) => entry.target === target)?.label ?? '';
  const entry = target === 'journal-de-bord' ? portfolio.journal.find(({ slug }) => slug === activeSlug) : undefined;
  if (entry) return seoOfEntry(entry, origin, pageLabel);

  const { identity } = portfolio;
  const isHome = target === 'presentation';
  const description = isHome
    ? `${identity.role} et développeur frontend / backend : ${identity.introduction}`
    : PAGE_DESCRIPTIONS[target];
  return {
    title: isHome ? `${SITE_NAME} — ${identity.firstName}, ${identity.role.toLowerCase()} et développeur full-stack` : `${pageLabel} — ${SITE_NAME}, ${identity.role.toLowerCase()}`,
    description: truncate(description),
    keywords: BASE_KEYWORDS,
    type: 'website',
    path: pathOf(target),
    jsonLd: [
      { '@type': 'WebSite', '@id': `${origin}/#site`, name: SITE_NAME, url: `${origin}/`, inLanguage: 'fr' },
      personOf(portfolio, origin),
    ],
  };
}
