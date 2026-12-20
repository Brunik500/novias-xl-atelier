# SEO técnico y configuración de producción

## URL pública

La URL canónica se resuelve en este orden:

1. `NEXT_PUBLIC_SITE_URL`;
2. `VERCEL_PROJECT_PRODUCTION_URL`, disponible automáticamente en producción sobre Vercel;
3. `http://localhost:3000`, únicamente como fallback local.

Para cualquier proveedor distinto de Vercel se debe configurar `NEXT_PUBLIC_SITE_URL` con el origen HTTPS definitivo, sin rutas. Ejemplo de formato: `https://dominio.cl`.

Esta misma URL alimenta `metadataBase`, canonical, Open Graph, `sitemap.xml`, la directiva `Host` y la referencia al sitemap en `robots.txt`.

## Imágenes sociales

Open Graph y Twitter Cards utilizan fotografías editoriales reales ya presentes en el proyecto. No se incorporaron imágenes generadas ni temporales.

Cuando exista una pieza social oficial de 1200 × 630 px podrá sustituir estas fotografías sin cambiar la arquitectura de metadata.

## Iconos

- `favicon.ico`: existe en 32 × 32 px, pero corresponde al icono genérico heredado del proyecto y debe reemplazarse por el favicon oficial antes de la publicación definitiva.
- `icon`: actualmente resuelto mediante `favicon.ico`; falta un recurso de marca específico si se desea cubrir tamaños adicionales.
- `shortcut icon`: declarado mediante `favicon.ico`.
- `apple-touch-icon`: pendiente porque no existe un recurso oficial aprobado.

No se generaron iconos ficticios. Cuando estén aprobados, deben incorporarse mediante las convenciones nativas `app/favicon.ico`, `app/icon.png` y `app/apple-icon.png`.

## Indexación

`sitemap.xml` incluye únicamente las cinco páginas editoriales públicas y los vestidos presentes en la colección publicada. Los registros con estado `draft` quedan excluidos porque el sitemap consume exclusivamente `dresses`.

`robots.txt` permite rastrear el contenido público y no bloquea los recursos de Next.js necesarios para que los buscadores rendericen correctamente las páginas.
