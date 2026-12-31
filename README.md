# Página de Reconstructora Antigua Jr.

Página pública del taller. Es estática (Astro + TypeScript estricto): no tiene cuentas, formularios, base de datos ni secretos.

## Trabajar en ella

```
npm install
npm run dev      # verla en http://localhost:4321
npm run build    # revisa tipos y construye en dist/
npm test         # revisa la página construida (correr después de build)
```

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Teléfono, correo, horario, dirección, redes | `src/datos/negocio.ts` |
| Servicios | `src/datos/servicios.ts` |
| Pasos del proceso | `src/datos/proceso.ts` |
| Fotos de la galería | `src/imagenes/` y `src/datos/galeria.ts` |
| Colores y letras | arriba de `src/estilos/global.css` |

Las fotos nuevas van con la placa tapada y sin datos EXIF; `npm test` revisa lo segundo.

## Publicar (Cloudflare gratis)

1. En Cloudflare: Workers & Pages > Create > importar este repositorio.
2. Build command: `npm run build && npm test`. Deploy command: `npx wrangler deploy`.
3. Desde ahí, cada push a `main` publica solo si las pruebas pasan.

## Dirección

- La página vive en `https://reconstructora.antiguajr.com`. El dominio `antiguajr.com` está en Cloudflare y la conexión se declara en `routes`, en `wrangler.jsonc`.
- La dirección que usa la página para Google y para compartir está en `src/datos/sitio.ts`. La variable `SITIO_URL` la reemplaza si hace falta una copia de prueba; con una dirección de `workers.dev` la copia lleva `noindex`.
