import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { website } from './src/lib/site.mjs';
import { markdownPlugins } from './src/lib/markdown.mjs';

export default defineConfig({
  site: website.origin,
  base: '/',
  markdown: {
    processor: satteri({ mdastPlugins: markdownPlugins }),
  },
});
