export type DressStatus = "draft" | "published";

export interface DressImage {
  id: string;
  src: string;
  alt: string;
  order: number;
}

export interface DressFeature {
  id: string;
  title: string;
  description: string;
}

export interface DressSizes {
  min: number;
  max: number;
  plus: boolean;
}

export interface DressPersonalization {
  available: boolean;
  description: string;
}

export interface DressSEO {
  title: string;
  description: string;
  keywords: string[];
  canonical: string;
}

/**
 * Registro editorial único para todo vestido, publicado o en preparación.
 * Los campos pendientes permanecen en null y nunca llegan a la interfaz.
 */
export interface Dress {
  status: DressStatus;
  id: string;
  slug: string | null;
  name: string | null;
  subtitle: string | null;
  description: string | null;
  story: string | null;
  category: string | null;
  style: string | null;
  collection: string | null;
  price: number | null;
  includesAdjustment: boolean | null;
  personalization: DressPersonalization | null;
  sizes: DressSizes | null;
  coverImage: string | null;
  heroImage: DressImage | null;
  gallery: DressImage[];
  features: DressFeature[];
  seo: DressSEO | null;
}

/** Un vestido publicado siempre tiene completos todos los campos editoriales. */
export interface PublishedDress extends Dress {
  status: "published";
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  story: string;
  category: string;
  style: string;
  collection: string;
  price: number;
  includesAdjustment: boolean;
  personalization: DressPersonalization;
  sizes: DressSizes;
  coverImage: string;
  heroImage: DressImage;
  seo: DressSEO;
}

/** Datos mínimos aprobados para mostrar un vestido en la colección. */
export interface CollectionDress extends Dress {
  slug: string;
  name: string;
  category: string;
  price: number;
  coverImage: string;
  heroImage: DressImage;
}
