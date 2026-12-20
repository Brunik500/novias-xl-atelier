import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputRoot = path.join(projectRoot, "out");
const manifest = JSON.parse(
  await readFile(path.join(projectRoot, "lib", "data", "gallery-manifest.json"), "utf8"),
);

const requiredFiles = [
  "index.html",
  "index.txt",
  "coleccion.html",
  "coleccion.txt",
  "agenda-tu-experiencia.html",
  "agenda-tu-experiencia.txt",
  "cita-online.html",
  "cita-online.txt",
  "disenos-personalizados.html",
  "disenos-personalizados.txt",
  "nuestra-historia.html",
  "nuestra-historia.txt",
  "politicas-para-novias.html",
  "politicas-para-novias.txt",
  "robots.txt",
  "sitemap.xml",
  ".htaccess",
  ...Object.keys(manifest).map((slug) => path.join("vestidos", `${slug}.html`)),
  ...Object.keys(manifest).map((slug) => path.join("vestidos", `${slug}.txt`)),
];

await Promise.all(requiredFiles.map((file) => access(path.join(outputRoot, file))));

const htmlFiles = requiredFiles.filter((file) => file.endsWith(".html"));
const htmlContents = await Promise.all(
  htmlFiles.map((file) => readFile(path.join(outputRoot, file), "utf8")),
);

if (htmlContents.some((html) => html.includes("/_next/image?url="))) {
  throw new Error("El export contiene referencias al optimizador de imagen de Next.js.");
}

console.log(
  `Export estatico validado: ${requiredFiles.length} archivos esenciales y ${Object.keys(manifest).length} fichas de vestidos.`,
);
