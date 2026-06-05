import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tinawong.com',
  output: 'static',
  build: {
    format: 'file',
  },
  integrations: [
    sitemap({
      serialize(item) {
        const url = new URL(item.url);
        if (url.pathname === '/') {
          item.url = `${url.origin}/`;
        } else if (!url.pathname.endsWith('.html')) {
          item.url = `${url.origin}${url.pathname}.html`;
        }
        return item;
      },
    }),
  ],
  image: {
    responsiveStyles: true,
  },
});
