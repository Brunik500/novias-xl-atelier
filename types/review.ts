export type ReviewCategory =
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

export interface Review {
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
