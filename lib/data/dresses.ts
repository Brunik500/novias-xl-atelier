import type { CollectionDress, Dress, PublishedDress } from "@/types/dress";

interface OfficialDressSource {
  slug: string;
  name: string;
  category: string;
  price: number;
  subtitle: string;
  description: string;
}

/**
 * Orden, nombres, descripciones, categorías y precios extraídos de
 * /novias/Catalogo_NoviasXL_2026_v2.pdf. Las portadas proceden de /vestidos/.
 */
const officialDressSources: OfficialDressSource[] = [
  {
    slug: "sofia",
    name: "Sofía",
    category: "Romántica",
    price: 350000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido que combina encaje delicado y un diseño sofisticado. Su falda con volantes en capas aporta movimiento y un toque romántico.",
  },
  {
    slug: "angel",
    name: "Ángel",
    category: "Evasé",
    price: 250000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido de líneas suaves y elegantes, con encaje delicado en el torso y falda liviana para una silueta femenina y favorecedora.",
  },
  {
    slug: "ema",
    name: "Ema",
    category: "Clásica",
    price: 360000,
    subtitle: "Clásico, romántico y atemporal",
    description: "Un vestido de encaje delicado con falda de caída suave y elegante, pensado para brindar comodidad, seguridad y un estilo inolvidable.",
  },
  {
    slug: "matilde",
    name: "Matilde",
    category: "Princesa",
    price: 420000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido con detalles bordados y tul suave que crea una silueta femenina y etérea, con una falda amplia de gran movimiento.",
  },
  {
    slug: "antonella",
    name: "Antonella",
    category: "Evasé",
    price: 420000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un diseño clásico y femenino, con encaje delicado y falda de caída suave para crear un look inolvidable.",
  },
  {
    slug: "bruna",
    name: "Bruna",
    category: "Moderna",
    price: 320000,
    subtitle: "Sencillez que enamora",
    description: "Un vestido clásico y delicado, con escote corazón y caída suave que aporta elegancia y naturalidad.",
  },
  {
    slug: "amaral",
    name: "Amaral",
    category: "Evasé",
    price: 350000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido clásico con encajes y una falda de tul que aporta volumen, movimiento y una presencia radiante.",
  },
  {
    slug: "ignacia",
    name: "Ignacia",
    category: "Sirena suave",
    price: 350000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido con encaje floral y silueta favorecedora que realza la figura con naturalidad y frescura.",
  },
  {
    slug: "rayen",
    name: "Rayen",
    category: "Imperio",
    price: 320000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido de bordado floral en tonos suaves y silueta ligera, creado para acompañar el movimiento con comodidad.",
  },
  {
    slug: "danielle",
    name: "Danielle",
    category: "Princesa",
    price: 450000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido que combina romanticismo y sofisticación, con encaje delicado y falda amplia para una silueta armoniosa.",
  },
  {
    slug: "scarlett",
    name: "Scarlett",
    category: "Princesa",
    price: 380000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido que combina elegancia atemporal y diseño sofisticado, con aplicaciones de encaje y falda amplia con abertura.",
  },
  {
    slug: "iris",
    name: "Iris",
    category: "Princesa",
    price: 290000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un diseño romántico con escote drapeado y falda de volantes en capas que aporta movimiento y ligereza.",
  },
  {
    slug: "zara",
    name: "Zara",
    category: "Princesa",
    price: 420000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido que combina brillo y sofisticación, con corset estructurado y falda princesa de presencia contemporánea.",
  },
  {
    slug: "stefani",
    name: "Stefani",
    category: "Princesa",
    price: 390000,
    subtitle: "Elegancia que resalta tu mejor versión",
    description: "Un vestido de brillo, textura y diseño sofisticado, creado para una silueta femenina y etérea.",
  },
  {
    slug: "flowers",
    name: "Flowers",
    category: "Princesa",
    price: 350000,
    subtitle: "Romántico, fresco y lleno de encanto",
    description: "Un vestido que combina la ligereza del tul con un delicado estampado floral en tonos suaves.",
  },
  {
    slug: "paula",
    name: "Paula",
    category: "Princesa",
    price: 320000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un diseño clásico con escote off shoulder y falda de tul que aporta volumen y movimiento.",
  },
  {
    slug: "elisa",
    name: "Elisa",
    category: "Evasé",
    price: 320000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido de encaje floral con abertura y falda fluida, creado para aportar movimiento y sensualidad.",
  },
  {
    slug: "katherine",
    name: "Katherine",
    category: "Princesa",
    price: 450000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido de encaje floral, escote en V y falda amplia que crea una silueta armoniosa.",
  },
  {
    slug: "valeria",
    name: "Valeria",
    category: "Evasé",
    price: 350000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido con encajes, tul suave y mangas de ensueño para una silueta femenina y sofisticada.",
  },
  {
    slug: "elsa",
    name: "Elsa",
    category: "Princesa",
    price: 390000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un diseño clásico con encaje bordado, corset estructurado, mangas largas y falda amplia.",
  },
  {
    slug: "laura",
    name: "Laura",
    category: "Princesa",
    price: 350000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido de encaje delicado y tul suave, con mangas largas y falda amplia de aire romántico.",
  },
  {
    slug: "cristina",
    name: "Cristina",
    category: "Princesa",
    price: 390000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido de encaje delicado y diseño clásico, con escote corazón y falda amplia de tul.",
  },
  {
    slug: "rose",
    name: "Rose",
    category: "Princesa",
    price: 420000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido de máxima expresión con corset bordado, escote off shoulder y falda princesa de acabado satinado.",
  },
  {
    slug: "galadriel",
    name: "Galadriel",
    category: "Princesa",
    price: 420000,
    subtitle: "Romance y elegancia en cada detalle",
    description: "Un vestido de encaje delicado y tul suave, con escote en V, mangas largas y falda princesa.",
  },
];

export const dressCatalog: Dress[] = officialDressSources.map((source) => {
  const coverImage = `/images/dresses/${source.slug}/hero.webp`;

  return {
    status: "published",
    id: source.slug,
    slug: source.slug,
    name: source.name,
    subtitle: source.subtitle,
    description: source.description,
    story: source.description,
    category: source.category,
    style: source.category,
    collection: "Novias XL Atelier",
    price: source.price,
    includesAdjustment: true,
    personalization: {
      available: true,
      description: `${source.name} puede personalizarse para acompañar tu cuerpo, tu estilo y la historia que quieres contar.`,
    },
    sizes: {
      min: 40,
      max: 58,
      plus: true,
    },
    coverImage,
    heroImage: {
      id: `${source.slug}-hero`,
      src: coverImage,
      alt: `Vestido de novia ${source.name} en vista principal`,
      order: 0,
    },
    gallery: [],
    features: [],
    seo: {
      title: `Vestido de novia ${source.name} | Novias XL Atelier`,
      description: source.description,
      keywords: [],
      canonical: `/vestidos/${source.slug}`,
    },
  } satisfies PublishedDress;
});

export function isPublishedDress(dress: Dress): dress is PublishedDress {
  return (
    dress.status === "published" &&
    dress.slug !== null &&
    dress.name !== null &&
    dress.subtitle !== null &&
    dress.description !== null &&
    dress.story !== null &&
    dress.category !== null &&
    dress.style !== null &&
    dress.collection !== null &&
    dress.price !== null &&
    dress.includesAdjustment !== null &&
    dress.personalization !== null &&
    dress.sizes !== null &&
    dress.coverImage !== null &&
    dress.heroImage !== null &&
    dress.seo !== null
  );
}

export function isCollectionDress(dress: Dress): dress is CollectionDress {
  return (
    dress.slug !== null &&
    dress.name !== null &&
    dress.category !== null &&
    dress.price !== null &&
    dress.coverImage !== null &&
    dress.heroImage !== null
  );
}

export const collectionDresses: CollectionDress[] = dressCatalog.filter(isCollectionDress);
export const dresses: PublishedDress[] = dressCatalog.filter(isPublishedDress);

export function getDressBySlug(slug: string) {
  return dresses.find((dress) => dress.slug === slug);
}

export function getRelatedDresses(dressId: string, limit = 3) {
  const safeLimit = Math.min(Math.max(limit, 0), 3);
  return dresses.filter((dress) => dress.id !== dressId).slice(0, safeLimit);
}
