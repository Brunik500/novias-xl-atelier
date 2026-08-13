// Test GitHub Plugin
import Image from "next/image";
import Link from "next/link";

import { Dress } from "@/types/dress";

interface DressCardProps {
  dress: Dress;
}

export default function DressCard({ dress }: DressCardProps) {
  return (
    <article className="dress-card">
      <Link href={`/vestidos/${dress.slug}`}>
        <div className="dress-card-image">
          <Image
            src={dress.heroImage}
            alt={dress.name}
            width={500}
            height={700}
          />
        </div>

        <div className="dress-card-content">
          <h3>{dress.name}</h3>
          <p>Vestido {dress.category}</p>
          <span className="dress-link">
            Descubrir vestido →
          </span>
        </div>
      </Link>
    </article>
  );
}
