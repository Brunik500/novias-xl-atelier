import { Dress } from "@/types/dress";

export const dresses: Dress[] = [
  {
    id: 1,

    slug: "matilde",

    name: "Matilde",

    category: "Princesa",

    silhouette: "Princesa",

    neckline: "Escote profundo",

    sleeves: "Sin mangas",

    customizable: true,

    featured: true,

    price: 490000,

    description:
      "Vestido de novia de silueta princesa con delicado encaje floral bordado, escote profundo y una amplia falda de tul que aporta elegancia y movimiento. Diseñado para novias que buscan un estilo romántico y sofisticado.",

    heroImage: "/images/dresses/matilde/hero.jpg",

    gallery: [
      "/images/dresses/matilde/gallery-01.jpg",
      "/images/dresses/matilde/gallery-02.jpg",
      "/images/dresses/matilde/gallery-03.jpg",
      "/images/dresses/matilde/gallery-04.jpg",
    ],
  },
];