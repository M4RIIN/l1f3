import { PageSeo } from './pageSeo';

const JSON_LD_ID = 'seo-json-ld';

function metaElement(attribute: 'name' | 'property', key: string): HTMLMetaElement {
  const existing = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (existing) return existing;
  const created = document.createElement('meta');
  created.setAttribute(attribute, key);
  document.head.appendChild(created);
  return created;
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  metaElement(attribute, key).content = content;
}

function setCanonical(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
}

function setJsonLd(graph: object[]) {
  let script = document.getElementById(JSON_LD_ID);
  if (!script) {
    script = document.createElement('script');
    script.id = JSON_LD_ID;
    script.setAttribute('type', 'application/ld+json');
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

export function applySeo(seo: PageSeo, origin: string) {
  const url = `${origin}${seo.path}`;
  document.title = seo.title;
  setMeta('name', 'description', seo.description);
  setMeta('name', 'keywords', seo.keywords.join(', '));
  setMeta('property', 'og:title', seo.title);
  setMeta('property', 'og:description', seo.description);
  setMeta('property', 'og:type', seo.type);
  setMeta('property', 'og:url', url);
  setMeta('name', 'twitter:title', seo.title);
  setMeta('name', 'twitter:description', seo.description);
  setCanonical(url);
  setJsonLd(seo.jsonLd);
}
