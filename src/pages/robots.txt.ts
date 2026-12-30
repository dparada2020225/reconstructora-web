import type { APIRoute } from 'astro';
import { direccionDelSitio } from '../datos/sitio.ts';

// La dirección temporal no se bloquea aquí: Google tiene que poder leer el "noindex" de la página.
export const GET: APIRoute = () => {
  const { url, indexable } = direccionDelSitio(process.env);
  const lineas = ['User-agent: *', 'Allow: /'];
  if (indexable) lineas.push(`Sitemap: ${url}/sitemap-index.xml`);
  return new Response(`${lineas.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
