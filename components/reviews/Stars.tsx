import styles from "./reviews.module.css";

interface StarsProps {
  rating: number;
}

export default function Stars({ rating }: StarsProps) {
  const normalizedRating = Math.max(0, Math.min(5, Math.round(rating)));

  return (
    <span className={styles.stars} aria-label={`${rating} de 5 estrellas`}>
      <span aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) =>
          index < normalizedRating ? "★" : "☆",
        ).join("")}
      </span>
    </span>
  );
}
