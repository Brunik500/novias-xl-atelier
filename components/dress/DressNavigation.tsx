import Link from "next/link";

import SmartCollectionLink from "@/components/dress/SmartCollectionLink";
import type { PublishedDress } from "@/types/dress";

interface DressNavigationProps {
  previousDress: PublishedDress;
  nextDress: PublishedDress;
}

export default function DressNavigation({
  previousDress,
  nextDress,
}: DressNavigationProps) {
  return (
    <nav className="dress-navigation" aria-label="Navegación entre vestidos">
      <div className="container dress-navigation-inner">
        <Link
          href={`/vestidos/${previousDress.slug}`}
          replace
          aria-label={`Ver vestido anterior: ${previousDress.name}`}
        >
          <span aria-hidden="true">←</span> Vestido anterior
        </Link>
        <SmartCollectionLink className="dress-navigation-collection">
          Colección
        </SmartCollectionLink>
        <Link
          href={`/vestidos/${nextDress.slug}`}
          replace
          aria-label={`Ver vestido siguiente: ${nextDress.name}`}
        >
          Vestido siguiente <span aria-hidden="true">→</span>
        </Link>
      </div>
    </nav>
  );
}
