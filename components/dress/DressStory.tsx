import type { PublishedDress } from "@/types/dress";

interface DressStoryProps {
  dress: PublishedDress;
}

export default function DressStory({ dress }: DressStoryProps) {
  return (
    <section className="dress-story">
      <div className="dress-reading-width">
        <h2>{dress.subtitle}</h2>
        <p>
          Hay vestidos que no solo se ven: se sienten. {dress.name} está pensado
          para que puedas reconocerte en él, moverte con seguridad e imaginar
          cada paso hacia uno de los momentos más importantes de tu historia.
        </p>
      </div>
    </section>
  );
}
