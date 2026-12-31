/** Revisa la página ya construida (dist). Correr después de `npm run build`. */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { negocio } from '../src/datos/negocio.ts';
import { direccionDelSitio } from '../src/datos/sitio.ts';

const html = readFileSync('dist/index.html', 'utf8');
const cabeceras = readFileSync('dist/_headers', 'utf8');
const texto = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ');

describe('reglas del negocio', () => {
  it('no muestra precios', () => {
    expect(texto).not.toMatch(/\bQ\s?\d|quetzales|precio/i);
  });
  it('no enlaza ni menciona la app interna', () => {
    expect(html).not.toMatch(/reconstructora-presupuestos|\/login|\/dashboard/i);
  });
  it('no usa las cifras de relleno de la versión vieja', () => {
    expect(texto).not.toMatch(/100\+|15\+|98\s?%/);
  });
  it('usa siempre el mismo teléfono', () => {
    const numeros = [...html.matchAll(/(?:wa\.me\/|tel:\+)(\d+)/g)].map((m) => m[1]);
    expect(numeros.length).toBeGreaterThan(3);
    expect(new Set(numeros)).toEqual(new Set([negocio.telefono.internacional]));
  });
});

describe('seguridad', () => {
  it('manda HSTS y una CSP sin excepciones', () => {
    expect(cabeceras).toContain('Strict-Transport-Security');
    expect(cabeceras).toContain("default-src 'none'");
    expect(cabeceras).not.toMatch(/unsafe-|\*\.|https?:\/\//);
  });
  it('no tiene scripts ni estilos dentro del HTML', () => {
    expect(html).not.toMatch(/<style|\sstyle=|\son\w+="/);
    const enLinea = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>/g)].map((m) => m[0]);
    expect(enLinea.every((s) => s.includes('application/ld+json'))).toBe(true);
  });
  it('solo usa enlaces seguros y protege los que abren otra pestaña', () => {
    expect(html).not.toMatch(/(?:href|src)="http:\/\//);
    for (const [enlace] of html.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) expect(enlace).toContain('noopener');
  });
  it('ninguna foto lleva ubicación ni datos del teléfono', async () => {
    const carpeta = 'src/imagenes';
    for (const f of readdirSync(carpeta)) {
      expect((await sharp(join(carpeta, f)).metadata()).exif, f).toBeUndefined();
    }
  });
});

describe('Google', () => {
  it('no indexa la dirección temporal, pero sí el dominio', () => {
    expect(direccionDelSitio({})).toEqual({ url: 'https://reconstructora.antiguajr.com', indexable: true });
    expect(direccionDelSitio({ SITIO_URL: 'https://reconstructora-web.x.workers.dev' }).indexable).toBe(false);
    expect(direccionDelSitio({ SITIO_URL: 'https://reconstructora.antiguajr.com' })).toEqual({ url: 'https://reconstructora.antiguajr.com', indexable: true });
    expect(() => direccionDelSitio({ SITIO_URL: 'http://reconstructora.antiguajr.com' })).toThrow();
  });
  it('tiene un solo h1, descripción corta y ficha del negocio válida', () => {
    expect(html.match(/<h1/g)).toHaveLength(1);
    const descripcion = html.match(/name="description" content="([^"]+)"/)?.[1] ?? '';
    expect(descripcion.length).toBeGreaterThan(70);
    expect(descripcion.length).toBeLessThan(165);
    const ficha: unknown = JSON.parse(html.match(/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? '');
    expect(ficha).toMatchObject({ '@type': 'AutoBodyShop', telephone: '+50253312311' });
  });
  it('todas las imágenes tienen texto alternativo', () => {
    for (const [img] of html.matchAll(/<img [^>]*>/g)) expect(img).toMatch(/\salt(=|\s|>)/);
  });
});
