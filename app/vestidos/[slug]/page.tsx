import type { Metadata } from "next";
import { notFound } from "next/navigation";

import DressCTA from "@/components/dress/DressCTA";
import DressCustomization from "@/components/dress/DressCustomization";
import DressFeatures from "@/components/dress/DressFeatures";
import DressHero from "@/components/dress/DressHero";
import DressNavigation from "@/components/dress/DressNavigation";
import DressRelated from "@/components/dress/DressRelated";
import DressStory from "@/components/dress/DressStory";
import CollectionScrollRestoration from "@/components/dresses/CollectionScrollRestoration";
import Header from "@/components/layout/Header";
import { dresses, getDressBySlug, getRelatedDresses } from "@/lib/data/dresses";
import galleryManifest from "@/lib/data/gallery-manifest.json";
import type { DressImage, PublishedDress } from "@/types/dress";
import "@/styles/dress-detail.css";

interface DressPageProps {
  params: Promise<{ slug: string }>;
}

interface GalleryManifestEntry {
  hero: string;
  gallery: string[];
}

const galleries = galleryManifest as Record<string, GalleryManifestEntry>;

function getManifestGallery(slug: string, dressName: string) {
  const entry = galleries[slug];

  if (!entry) {
    throw new Error(`No existe una galería generada para ${dressName}`);
  }

  const createImage = (src: string, order: number): DressImage => ({
    id: `${slug}-${order === 0 ? "hero" : `gallery-${order}`}`,
    src,
    alt:
      order === 0
        ? `Vestido de novia ${dressName} en vista principal`
        : `Vestido de novia ${dressName}, fotografía ${order + 1}`,
    order,
  });

  return {
    heroImage: createImage(entry.hero, 0),
    gallery: entry.gallery.map((src, index) => createImage(src, index + 1)),
  };
}

export function generateStaticParams() {
  return dresses.map((dress) => ({ slug: dress.slug }));
}

export async function generateMetadata({ params }: DressPageProps): Promise<Metadata> {
  const { slug } = await params;
  const dress = getDressBySlug(slug);

  if (!dress) return {};

  const { heroImage } = getManifestGallery(dress.slug, dress.name);

  return {
    title: { absolute: dress.seo.title },
    description: dress.seo.description,
    keywords: dress.seo.keywords,
    alternates: {
      canonical: dress.seo.canonical,
    },
    openGraph: {
      title: dress.seo.title,
      description: dress.seo.description,
      type: "website",
      url: dress.seo.canonical,
      images: [{ url: heroImage.src, alt: heroImage.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: dress.seo.title,
      description: dress.seo.description,
      images: [heroImage.src],
    },
  };
}

export default async function DressPage({ params }: DressPageProps) {
  const { slug } = await params;
  const dress = getDressBySlug(slug);

  if (!dress) notFound();

  const { heroImage, gallery } = getManifestGallery(dress.slug, dress.name);
  const dressWithGallery = {
    ...dress,
    coverImage: heroImage.src,
    heroImage,
    gallery,
  } satisfies PublishedDress;
  const relatedDresses = getRelatedDresses(dress.id);
  const dressIndex = dresses.findIndex((item) => item.id === dress.id);
  const previousDress = dresses[(dressIndex - 1 + dresses.length) % dresses.length];
  const nextDress = dresses[(dressIndex + 1) % dresses.length];

  return (
    <>
      <Header />
      <CollectionScrollRestoration />
      <main className="dress-detail-page">
        <DressHero dress={dressWithGallery} />
        <DressStory dress={dress} />
        <DressFeatures dress={dress} />
        <DressCustomization dress={dress} />
        <DressRelated dress={dress} relatedDresses={relatedDresses} />
        <DressNavigation previousDress={previousDress} nextDress={nextDress} />
        <DressCTA />
      </main>
    </>
  );
}
