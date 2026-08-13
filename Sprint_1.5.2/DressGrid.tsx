import DressCard from "./DressCard";

import { dresses } from "@/lib/data/dresses";

export default function DressGrid() {
  return (
    <section className="dress-grid">
      {dresses.map((dress) => (
        <DressCard
          key={dress.id}
          dress={dress}
        />
      ))}
    </section>
  );
}