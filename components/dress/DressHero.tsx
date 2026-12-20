"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import SmartCollectionLink from "@/components/dress/SmartCollectionLink";
import type { PublishedDress } from "@/types/dress";

interface DressHeroProps {
  dress: PublishedDress;
}

export default function DressHero({ dress }: DressHeroProps) {
  const [selectedImage, setSelectedImage] = useState({
    src: dress.heroImage.src,
    alt: dress.heroImage.alt,
  });

  const gallery = [dress.heroImage, ...dress.gallery].sort((a, b) => a.order - b.order);

  const formattedPrice = new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(dress.price);

  return (
    <section className="dress-detail-hero">
      <div className="container dress-detail-hero-grid">
        <div className="dress-gallery">
          <div className="dress-gallery-main">
            <Image
              key={selectedImage.src}
              src={selectedImage.src}
              alt={selectedImage.alt}
              width={900}
              height={1200}
              priority
              sizes="(max-width: 960px) 100vw, 54vw"
            />
          </div>

          <div className="dress-gallery-thumbnails" aria-label="Galería del vestido">
            {gallery.map((image) => (
              <button
                className={selectedImage.src === image.src ? "is-active" : ""}
                key={image.id}
                type="button"
                onClick={() => setSelectedImage({ src: image.src, alt: image.alt })}
                aria-label={`Ver ${image.alt.toLowerCase()}`}
                aria-pressed={selectedImage.src === image.src}
              >
                <Image src={image.src} alt="" width={140} height={180} sizes="140px" />
              </button>
            ))}
          </div>
        </div>

        <div className="dress-hero-content">
          <SmartCollectionLink className="dress-back-link">
            ← Volver a la colección
          </SmartCollectionLink>
          <p className="dress-eyebrow">{dress.collection}</p>
          <h1>{dress.name}</h1>
          <p className="dress-category">Vestido {dress.category}</p>
          <div className="dress-price">
            <span>DESDE</span>
            <strong>{formattedPrice}</strong>
          </div>
          <p className="dress-hero-description">{dress.description}</p>

          <ul className="dress-assurances" aria-label="Beneficios del vestido">
            <li>Disponible para prueba</li>
            <li>Personalizable</li>
            <li>Ajustes incluidos</li>
          </ul>

          <div className="dress-actions">
            <Link className="btn btn-primary" href="/agenda-tu-experiencia">
              Quiero probar este vestido →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
