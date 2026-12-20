import { readFile } from "node:fs/promises";

const baseUrl = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const manifest = JSON.parse(
  await readFile(new URL("../lib/data/gallery-manifest.json", import.meta.url), "utf8"),
);

const pageRoutes = [
  "/",
  "/coleccion",
  "/agenda-tu-experiencia",
  "/agenda-tu-experiencia?modalidad=online",
  "/cita-online",
  "/disenos-personalizados",
  "/nuestra-historia",
  "/politicas-para-novias",
  ...Object.keys(manifest).map((slug) => `/vestidos/${slug}`),
];
const infrastructureRoutes = ["/robots.txt", "/sitemap.xml"];
const imageRoutes = Object.values(manifest).flatMap(({ hero, gallery }) => [hero, ...gallery]);

async function request(path, expectedContentType) {
  const response = await fetch(`${baseUrl}${path}`);

  if (!response.ok) {
    throw new Error(`${path}: HTTP ${response.status}`);
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (expectedContentType && !contentType.includes(expectedContentType)) {
    throw new Error(`${path}: Content-Type inesperado (${contentType})`);
  }

  return response;
}

for (const route of pageRoutes) {
  const html = await (await request(route, "text/html")).text();
  const requiredMetadata = ["<title", 'name="description"', 'property="og:'];

  for (const marker of requiredMetadata) {
    if (!html.includes(marker)) {
      throw new Error(`${route}: falta metadata ${marker}`);
    }
  }
}

for (const route of infrastructureRoutes) {
  await request(route);
}

await request("/images/cita-online/guia-como-tomar-medidas-novias-xl.png", "image/png");

for (const route of imageRoutes) {
  await request(route, "image/webp");
}

for (const route of ["/", "/coleccion", "/agenda-tu-experiencia", "/disenos-personalizados"]) {
  const html = await (await request(route, "text/html")).text();
  if (!html.includes("Google Reviews")) {
    throw new Error(`${route}: no renderiza opiniones de Google`);
  }
}

console.log(
  `Validación correcta: ${pageRoutes.length} páginas, ${imageRoutes.length} imágenes WEBP, SEO y reseñas.`,
);
