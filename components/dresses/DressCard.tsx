import Image from "next/image";
import Link from "next/link";

import type { CollectionDress } from "@/types/dress";

interface DressCardProps {
  dress: CollectionDress;
  replace?: boolean;
  showPrice?: boolean;
}

export default function DressCard({
  dress,
  replace = false,
  showPrice = false,
}: DressCardProps) {
  const formattedPrice = new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(dress.price);

  return (
    <article className="dress-card">
      <Link href={`/vestidos/${dress.slug}`} replace={replace}>
        <div className="dress-card-image">
          <Image
            src={showPrice ? dress.coverImage : dress.heroImage.src}
            alt={`Vestido de novia ${dress.name}, silueta ${dress.category.toLowerCase()}`}
            width={500}
            height={700}
            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
          />
        </div>

        <div className="dress-card-content">
          <h3>{dress.name}</h3>
          <p>Vestido {dress.category}</p>
          {showPrice && (
            <div className="dress-card-price">
              <span className="dress-card-price-label">DESDE</span>
              <span className="dress-card-price-value">{formattedPrice}</span>
            </div>
          )}
          <span className="dress-link">
            Descubrir vestido →
          </span>
        </div>
      </Link>
    </article>
  );
}
