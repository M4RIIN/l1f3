import type { Plugin } from 'vite';

const SECTION_TARGETS = ['presentation', 'a-propos', 'journal-de-bord', 'projets', 'competences', 'contact'];

export function sitemapPlugin(siteUrl: string | undefined): Plugin {
  return {
    name: 'sitemap-and-robots',
    apply: 'build',
    generateBundle() {
      if (!siteUrl) return;
      const origin = siteUrl.replace(/\/$/, '');
      const urls = SECTION_TARGETS.map((target) => `  <url><loc>${origin}/#${target}</loc></url>`).join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
      });
    },
  };
}
