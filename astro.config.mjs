import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mosakowski.dev',
  // Keep the /section/page/ URLs the previous site used.
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Keep line breaks in templates as spaces between words and links.
  compressHTML: true,
});
