import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { sitemapPlugin } from './sitemapPlugin.ts';

export default defineConfig({
  plugins: [react(), sitemapPlugin(process.env.SITE_URL)],
  server: { proxy: { '/api': 'http://localhost:3000' } },
  test: { environment: 'jsdom', setupFiles: ['./src/test-setup.ts'], globals: true },
});
