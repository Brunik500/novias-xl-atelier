import {
  copyFile,
  mkdir,
  readdir,
  rename,
  rm,
  stat,
  unlink,
} from "node:fs/promises";
import path from "node:path";
import process from "node:process";

import sharp from "sharp";

const dressesRoot = path.resolve(process.cwd(), "public", "images", "dresses");
const sourcePattern = /\.(?:jpe?g|png|webp)$/i;
sharp.cache(false);

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

async function renameWithRetry(source, destination) {
  for (let attempt = 1; attempt <= 12; attempt += 1) {
    try {
      await rename(source, destination);
      return;
    } catch (error) {
      if (error.code !== "EBUSY" || attempt === 12) throw error;
      await wait(250);
    }
  }
}

function assertInsideRoot(target) {
  const relative = path.relative(dressesRoot, target);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`Ruta fuera de public/images/dresses: ${target}`);
  }
}

async function normalizeDressFolder(directoryName) {
  const directory = path.resolve(dressesRoot, directoryName);
  assertInsideRoot(directory);

  const stagingDirectory = path.join(directory, ".webp-normalization-temp");
  assertInsideRoot(stagingDirectory);

  const stagedEntries = await readdir(stagingDirectory, { withFileTypes: true }).catch(
    () => [],
  );
  const stagedWebp = stagedEntries.filter(
    (entry) => entry.isFile() && entry.name.endsWith(".webp"),
  );
  if (stagedWebp.some((entry) => entry.name === "hero.webp")) {
    await wait(500);
    for (const entry of stagedWebp) {
      await renameWithRetry(
        path.join(stagingDirectory, entry.name),
        path.join(directory, entry.name),
      );
    }
    await rm(stagingDirectory, {
      force: true,
      maxRetries: 12,
      recursive: true,
      retryDelay: 250,
    });
  }

  const entries = await readdir(directory, { withFileTypes: true });
  const sourceFiles = entries
    .filter((entry) => entry.isFile() && sourcePattern.test(entry.name))
    .map((entry) => entry.name);

  const heroSource = sourceFiles.find(
    (filename) => path.parse(filename).name.toLowerCase() === "hero",
  );

  if (!heroSource) {
    throw new Error(`Falta la imagen hero en ${directoryName}`);
  }

  const gallerySources = sourceFiles
    .filter((filename) => filename !== heroSource)
    .sort((left, right) =>
      left.localeCompare(right, "es", { numeric: true, sensitivity: "base" }),
    );
  const expectedGalleryNames = gallerySources.map(
    (_, index) => `${String(index + 1).padStart(2, "0")}.webp`,
  );
  const alreadyNormalized =
    heroSource === "hero.webp" &&
    sourceFiles.every((filename) => path.extname(filename).toLowerCase() === ".webp") &&
    gallerySources.every(
      (filename, index) => filename === expectedGalleryNames[index],
    );

  if (alreadyNormalized) {
    return { dress: directoryName, images: sourceFiles.length };
  }

  const conversionPlan = [heroSource, ...gallerySources].map(
    (sourceFilename, index) => ({
      sourceFilename,
      outputFilename: index === 0 ? "hero.webp" : `${String(index).padStart(2, "0")}.webp`,
    }),
  );

  await rm(stagingDirectory, {
    force: true,
    maxRetries: 12,
    recursive: true,
    retryDelay: 250,
  });
  await mkdir(stagingDirectory);

  try {
    for (const item of conversionPlan) {
      const sourcePath = path.join(directory, item.sourceFilename);
      const outputPath = path.join(stagingDirectory, item.outputFilename);
      const sourceMetadata = await sharp(sourcePath).metadata();

      if (path.extname(sourcePath).toLowerCase() === ".webp") {
        await copyFile(sourcePath, outputPath);
      } else {
        await sharp(sourcePath).webp({ quality: 88 }).toFile(outputPath);
      }

      const outputMetadata = await sharp(outputPath).metadata();
      const outputStats = await stat(outputPath);
      if (
        outputMetadata.format !== "webp" ||
        outputMetadata.width !== sourceMetadata.width ||
        outputMetadata.height !== sourceMetadata.height ||
        outputStats.size === 0
      ) {
        throw new Error(`Conversión WEBP inválida: ${directoryName}/${item.sourceFilename}`);
      }
    }

    for (const sourceFilename of sourceFiles) {
      await unlink(path.join(directory, sourceFilename));
    }

    for (const item of conversionPlan) {
      await renameWithRetry(
        path.join(stagingDirectory, item.outputFilename),
        path.join(directory, item.outputFilename),
      );
    }
  } finally {
    await rm(stagingDirectory, {
      force: true,
      maxRetries: 12,
      recursive: true,
      retryDelay: 250,
    });
  }

  return { dress: directoryName, images: conversionPlan.length };
}

const dressDirectories = (await readdir(dressesRoot, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort((left, right) => left.localeCompare(right, "es"));

const results = [];
for (const directoryName of dressDirectories) {
  results.push(await normalizeDressFolder(directoryName));
}

for (const result of results) {
  console.log(`${result.dress}: ${result.images} imágenes WEBP`);
}
