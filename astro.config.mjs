import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://dialogas.net',
  compressHTML: true,
  build: { inlineStylesheets: 'always' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
