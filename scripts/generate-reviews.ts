import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

type ReviewCategory =
  | "experiencia"
  | "atencion"
  | "confianza"
  | "emocion"
  | "vestidos"
  | "personalizacion"
  | "acompanamiento"
  | "calidad"
  | "inclusion"
  | "pruebas";

interface ParsedReview {
  id: string;
  name: string;
  rating: number;
  date: string | null;
  featured: boolean;
  categories: ReviewCategory[];
  quote: string;
  fullQuote: string;
  source: "Google Reviews";
}

const projectRoot = process.cwd();
const sourcePath = path.join(
  projectRoot,
  "brand-assets",
  "google-reviews",
  "opiniones-google.txt",
);
const outputPath = path.join(projectRoot, "lib", "data", "reviews.json");

const categoryRules: Record<ReviewCategory, string[]> = {
  experiencia: ["experiencia", "visita", "lugar", "local", "espacio", "momento", "comprar"],
  atencion: ["atencion", "atiende", "dueña", "dedicado", "dedicada"],
  confianza: ["segura", "seguro", "satisfecha", "comodo", "comoda", "recomendable", "a la segura"],
  emocion: ["soñada", "soñe", "sueño", "maravillosa", "feliz", "amor", "encantada", "ilusion"],
  vestidos: ["vestido", "vestidos", "novia"],
  personalizacion: ["personalizada", "personalizado", "a medida", "ajuste"],
  acompanamiento: ["acompaña", "acompan", "velando", "asesora", "apoyo"],
  calidad: ["lindos", "lindo", "hermoso", "terminacion", "calidad", "un sueño"],
  inclusion: ["talla", "tallas", "inclus", "cuerpo"],
  pruebas: ["prueba", "postura", "probar"],
};

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function classify(quote: string): ReviewCategory[] {
  const normalizedQuote = normalize(quote);
  const categories = (Object.entries(categoryRules) as [ReviewCategory, string[]][])
    .filter(([, keywords]) => keywords.some((keyword) => normalizedQuote.includes(normalize(keyword))))
    .map(([category]) => category);

  return categories.length > 0 ? categories : ["experiencia"];
}

function createExcerpt(fullQuote: string) {
  const maximumLength = 320;
  if (fullQuote.length <= maximumLength) return fullQuote;

  const candidate = fullQuote.slice(0, maximumLength - 1);
  const lastBoundary = Math.max(
    candidate.lastIndexOf(". "),
    candidate.lastIndexOf("; "),
    candidate.lastIndexOf(" "),
  );

  return `${candidate.slice(0, lastBoundary > 150 ? lastBoundary : candidate.length).trim()}…`;
}

function parseReviews(source: string): ParsedReview[] {
  const lines = source.replace(/^\uFEFF/, "").split(/\r?\n/);
  const recordStarts = lines
    .map((line, index) => (line.trim().endsWith("open_in_new") ? index : -1))
    .filter((index) => index >= 0);

  return recordStarts.map((start, reviewIndex) => {
    const end = recordStarts[reviewIndex + 1] ?? lines.length;
    const record = lines.slice(start, end).map((line) => line.trim());
    const name = record[0].replace(/\s*open_in_new\s*$/, "").trim();
    const ratingIndex = record.findIndex((line) => /^(?:star)+/i.test(line));

    if (!name || ratingIndex < 0) {
      throw new Error(`No fue posible interpretar la opinión ${reviewIndex + 1}`);
    }

    const ratingLine = record[ratingIndex];
    const rating = Math.min(5, ratingLine.match(/star/gi)?.length ?? 0);
    const date = ratingLine.replace(/^(?:star)+\s*/i, "").trim() || null;
    const responseIndex = record.findIndex(
      (line, index) =>
        index > ratingIndex && /^respuesta del propietario/i.test(line),
    );
    const quoteEnd = responseIndex >= 0 ? responseIndex : record.length;
    const fullQuote = record
      .slice(ratingIndex + 1, quoteEnd)
      .filter(Boolean)
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();

    if (rating < 1 || !fullQuote) {
      throw new Error(`La opinión de ${name} no contiene estrellas o texto`);
    }

    return {
      id: `review-${String(reviewIndex + 1).padStart(3, "0")}`,
      name,
      rating,
      date,
      featured: false,
      categories: classify(fullQuote),
      quote: createExcerpt(fullQuote),
      fullQuote,
      source: "Google Reviews",
    };
  });
}

function markFeatured(reviews: ParsedReview[]) {
  const representativeCategories = new Set([
    "experiencia",
    "confianza",
    "emocion",
    "acompanamiento",
  ]);
  const featuredCount = Math.min(3, reviews.length);
  const ranked = reviews
    .map((review, index) => ({
      index,
      score:
        review.rating * 2 +
        review.categories.filter((category) => representativeCategories.has(category)).length * 4 +
        new Set(review.categories).size,
    }))
    .sort((left, right) => right.score - left.score || left.index - right.index)
    .slice(0, featuredCount);

  for (const { index } of ranked) reviews[index].featured = true;
}

async function generateReviews() {
  const source = await readFile(sourcePath, "utf8");
  const reviews = parseReviews(source);

  if (reviews.length === 0) {
    throw new Error("No se encontraron opiniones válidas en el archivo oficial");
  }

  markFeatured(reviews);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(reviews, null, 2)}\n`, "utf8");

  console.log(
    `Opiniones generadas: ${reviews.length}; destacadas: ${reviews.filter((review) => review.featured).length}.`,
  );
}

generateReviews().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
