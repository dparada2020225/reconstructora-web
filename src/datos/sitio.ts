/**
 * Dirección pública de la página.
 *
 * Es el dominio, salvo que SITIO_URL diga otra cosa (sirve para publicar una copia
 * de prueba). Si es una dirección de workers.dev, la página le pide a Google que
 * no la indexe.
 */
const DOMINIO = 'https://reconstructora.antiguajr.com';

export interface Sitio {
  readonly url: string;
  readonly indexable: boolean;
}

export function direccionDelSitio(entorno: Record<string, string | undefined>): Sitio {
  const url = new URL(entorno['SITIO_URL']?.trim() || DOMINIO);
  if (url.protocol !== 'https:') throw new Error('SITIO_URL tiene que empezar con https://');
  return { url: url.origin, indexable: !url.hostname.endsWith('.workers.dev') };
}
