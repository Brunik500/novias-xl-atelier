import DressCard from "@/components/dresses/DressCard";
import type { PublishedDress } from "@/types/dress";

interface DressRelatedProps {
  dress: PublishedDress;
  relatedDresses: PublishedDress[];
}

export default function DressRelated({ dress, relatedDresses }: DressRelatedProps) {
  if (relatedDresses.length === 0) return null;

  return (
    <section className="dress-related">
      <div className="container">
        <p className="dress-section-eyebrow">Sigue descubriendo</p>
        <h2>Vestidos que también pueden inspirarte</h2>
        <div className="dress-related-grid">
          {relatedDresses.map((relatedDress) => (
            <DressCard
              key={`${dress.id}-${relatedDress.id}`}
              dress={relatedDress}
              replace
            />
          ))}
        </div>
      </div>
    </section>
  );
}
