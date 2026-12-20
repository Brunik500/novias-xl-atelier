import Stars from "@/components/reviews/Stars";
import type { Review } from "@/types/review";
import styles from "./reviews.module.css";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <figure className={styles.card}>
      <Stars rating={review.rating} />
      <blockquote>“{review.quote}”</blockquote>
      <figcaption>
        <strong>{review.name}</strong>
        <span>{review.source}</span>
      </figcaption>
    </figure>
  );
}
