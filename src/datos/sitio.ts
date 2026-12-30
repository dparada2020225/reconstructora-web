/**
 * Dirección pública de la página.
 *
 * SITIO_URL se configura en Cloudflare (Settings > Build > Variables). Mientras
 * no exista, o mientras sea la dirección temporal de workers.dev, la página le
 * pide a Google que no la indexe: así no se posiciona una dirección que va a cambiar.
 */
const PROVISIONAL = 'https://reconstructora-web.dparada-2020225.workers.dev';

export interface Sitio {
  readonly url: string;
  readonly indexable: boolean;
}

export function direccionDelSitio(entorno: Record<string, string | undefined>): Sitio {
  const url = new URL(entorno['SITIO_URL']?.trim() || PROVISIONAL);
  if (url.protocol !== 'https:') throw new Error('SITIO_URL tiene que empezar con https://');
  return { url: url.origin, indexable: !url.hostname.endsWith('.workers.dev') };
}
