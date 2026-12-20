import DressCard from "./DressCard";

import { collectionDresses } from "@/lib/data/dresses";

export default function DressGrid() {
  return (
    <section className="dress-grid">
      {collectionDresses.map((dress) => (
        <DressCard
          key={dress.id}
          dress={dress}
          showPrice
        />
      ))}
    </section>
  );
}
