// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';
import { sitemap } from './sitemap.mjs';

// https://astro.build/config
export default defineConfig({
  outDir: "../docs",
  vite: {
    plugins: [tailwindcss()],
    build: {
      emptyOutDir: false
    }
  },

  integrations: [react(), sitemap()],
});