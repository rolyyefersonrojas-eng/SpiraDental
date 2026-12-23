import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://spiradental.spiratech.pe',
  base: '/',                      
  output: 'static',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') }), icon()],
  vite: { plugins: [tailwindcss()] },
});