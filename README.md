# Novias XL Platform

Aplicación Next.js 16 con App Router, generada como sitio estático para producción.

## Desarrollo local

```bash
npm install
npm run dev
```

## Validación

```bash
npm run lint
npm run typecheck
npm run build
```

`npm run build` regenera galerías y reseñas, compila todas las rutas y crea el artefacto desplegable en `out/`. El paso `postbuild` comprueba que estén presentes las páginas públicas, las 24 fichas, `sitemap.xml`, `robots.txt` y `.htaccess`.

Para revisar localmente el resultado estático:

```bash
npm start
```

## Producción en cPanel

Publicar el contenido completo de `out/` en el document root del dominio, incluido `out/.htaccess`. Apache sirve directamente HTML, payloads RSC, imágenes, fuentes y demás assets.

Configurar `NEXT_PUBLIC_SITE_URL` con el dominio HTTPS definitivo antes del build para generar canonical, Open Graph, sitemap y robots con el origen correcto.

La aplicación publicada no requiere un proceso Node.js, Passenger, `server.js` ni `.next/standalone`. Node.js 22 se utiliza solamente para instalar dependencias y ejecutar el build.
