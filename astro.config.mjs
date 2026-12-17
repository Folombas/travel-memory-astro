import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://folombas.github.io',
  base: '/travel-memory-astro',
  integrations: [vue()],
  vite: {
    plugins: [tailwindcss()],
  },
});
