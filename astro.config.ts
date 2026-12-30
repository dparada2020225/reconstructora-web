import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { direccionDelSitio } from './src/datos/sitio.ts';

const { url } = direccionDelSitio(process.env);

export default defineConfig({
  site: url,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // Nada de estilos ni scripts dentro del HTML: así la CSP puede ser estricta.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});
