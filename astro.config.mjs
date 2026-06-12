import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.sparkincentive.it',
  // Output statico di default; l'endpoint /api/lead resta server-side
  // grazie a `prerender = false` e all'adapter Vercel.
  adapter: vercel(),
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) =>
        !page.includes('/api/'),
    }),
  ],
});
