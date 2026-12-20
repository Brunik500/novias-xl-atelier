import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputRoot = path.join(projectRoot, "out");
const port = Number.parseInt(process.env.PORT ?? "3000", 10);
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

async function resolveFile(pathname) {
  const decodedPath = decodeURIComponent(pathname);
  const relativePath = decodedPath === "/" ? "index.html" : decodedPath.replace(/^\/+/, "");
  const candidates = [relativePath];

  if (!path.extname(relativePath)) {
    candidates.push(`${relativePath}.html`, path.join(relativePath, "index.html"));
  }

  for (const candidate of candidates) {
    const resolved = path.resolve(outputRoot, candidate);
    if (!resolved.startsWith(`${outputRoot}${path.sep}`) && resolved !== outputRoot) continue;

    const info = await stat(resolved).catch(() => null);
    if (info?.isFile()) return resolved;
  }

  return path.join(outputRoot, "404.html");
}

createServer(async (request, response) => {
  const pathname = new URL(request.url ?? "/", "http://localhost").pathname;
  const file = await resolveFile(pathname);
  const info = await stat(file).catch(() => null);

  if (!info?.isFile()) {
    response.writeHead(404).end("Not found");
    return;
  }

  if (file.endsWith(`${path.sep}404.html`)) response.statusCode = 404;
  response.setHeader("Content-Type", contentTypes[path.extname(file)] ?? "application/octet-stream");
  createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () => {
  console.log(`Export estatico disponible en http://localhost:${port}`);
});
