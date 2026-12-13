import { defineConfig } from 'astro/config';

// Served by GitHub Pages at its own domain; public/CNAME tells GitHub which one.
export default defineConfig({
  site: 'https://humantechcompass.com',
  base: '/',
});
