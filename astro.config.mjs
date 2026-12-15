// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// User site on GitHub Pages: served from the domain root, so no `base` is needed.
export default defineConfig({
  site: 'https://minimaruva.github.io',
  trailingSlash: 'ignore',
  integrations: [mdx()],
});
