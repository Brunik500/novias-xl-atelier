import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

interface GalleryManifestEntry {
  hero: string;
  gallery: string[];
}

type GalleryManifest = Record<string, GalleryManifestEntry>;

const projectRoot = process.cwd();
const dressesDirectory = path.join(projectRoot, "public", "images", "dresses");
const outputPath = path.join(projectRoot, "lib", "data", "gallery-manifest.json");
const galleryFilenamePattern = /^\d+\.webp$/i;

async function generateGalleryManifest() {
  const directories = (await readdir(dressesDirectory, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .sort((left, right) =>
      left.name.localeCompare(right.name, "es", { sensitivity: "base" }),
    );

  const manifest: GalleryManifest = {};

  for (const directory of directories) {
    const slug = directory.name;
    const entries = await readdir(path.join(dressesDirectory, slug), {
      withFileTypes: true,
    });
    const webpFiles = entries
      .filter(
        (entry) =>
          entry.isFile() && entry.name.toLowerCase().endsWith(".webp"),
      )
      .map((entry) => entry.name);

    const heroFilename = webpFiles.find(
      (filename) => filename.toLowerCase() === "hero.webp",
    );

    if (!heroFilename) {
      throw new Error(`Falta hero.webp en public/images/dresses/${slug}`);
    }

    const unexpectedFiles = webpFiles.filter(
      (filename) =>
        filename.toLowerCase() !== "hero.webp" &&
        !galleryFilenamePattern.test(filename),
    );

    if (unexpectedFiles.length > 0) {
      throw new Error(
        `Nombres WEBP no válidos en ${slug}: ${unexpectedFiles.join(", ")}`,
      );
    }

    const gallery = webpFiles
      .filter((filename) => galleryFilenamePattern.test(filename))
      .sort((left, right) =>
        left.localeCompare(right, "es", {
          numeric: true,
          sensitivity: "base",
        }),
      )
      .map((filename) => `/images/dresses/${slug}/${filename}`);

    manifest[slug] = {
      hero: `/images/dresses/${slug}/${heroFilename}`,
      gallery,
    };
  }

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

  const imageCount = Object.values(manifest).reduce(
    (total, entry) => total + 1 + entry.gallery.length,
    0,
  );

  console.log(
    `Galerías generadas: ${directories.length} vestidos, ${imageCount} imágenes.`,
  );
}

generateGalleryManifest().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
