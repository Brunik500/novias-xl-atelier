import Link from "next/link";

import type { PublishedDress } from "@/types/dress";

interface DressCustomizationProps {
  dress: PublishedDress;
}

export default function DressCustomization({ dress }: DressCustomizationProps) {
  if (!dress.personalization.available) return null;

  return (
    <section className="dress-customization">
      <div className="container dress-customization-inner">
        <p className="dress-section-eyebrow">Tu vestido, tu historia</p>
        <h2>Haz este vestido completamente tuyo</h2>
        <p>{dress.personalization.description}</p>
        <Link className="btn btn-secondary" href="/disenos-personalizados">
          Conoce nuestros Diseños Personalizados
        </Link>
      </div>
    </section>
  );
}
