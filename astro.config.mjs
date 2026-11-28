import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mudisi.novantis.co.zw',
  output: 'static',
  outDir: './dist',
  compressHTML: true,
  build: {
    assets: '_astro',
    inlineStylesheets: 'auto',
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
  vite: {
    build: {
      cssMinify: 'lightningcss',
    },
  },
});
