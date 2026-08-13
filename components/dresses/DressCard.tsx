import Image from "next/image";
import Link from "next/link";

import { Dress } from "@/types/dress";

interface DressCardProps {
  dress: Dress;
}

export default function DressCard({ dress }: DressCardProps) {
  return (
    <article className="dress-card">
      <Link
        className="dress-card-link"
        href={`/vestidos/${dress.slug}`}
      >
        <div className="dress-card-image">
          <Image
            src={dress.heroImage}
            alt={dress.name}
            width={500}
            height={700}
            sizes="(max-width: 640px) 100vw, (max-width: 1199px) 50vw, 33vw"
          />

          <span className="dress-card-badge">
            {dress.category}
          </span>
        </div>

        <div className="dress-card-content">
          <div className="dress-card-heading">
            <p className="dress-card-eyebrow">
              Diseño Novias XL
            </p>
            <h2>{dress.name}</h2>
          </div>

          <span className="dress-card-cta">
            Descubrir vestido
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
