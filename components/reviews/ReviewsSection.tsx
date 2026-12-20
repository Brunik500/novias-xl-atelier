import ReviewCard from "@/components/reviews/ReviewCard";
import Stars from "@/components/reviews/Stars";
import Container from "@/components/ui/Container";
import reviewsData from "@/lib/data/reviews.json";
import { reviewsConfig } from "@/lib/data/reviews-config";
import type { Review, ReviewCategory } from "@/types/review";
import styles from "./reviews.module.css";

interface ReviewsSectionProps {
  featured?: boolean;
  category?: ReviewCategory;
  categories?: ReviewCategory[];
  limit?: number;
  eyebrow?: string;
  title?: string;
}

const reviews = reviewsData as Review[];

export default function ReviewsSection({
  featured = false,
  category,
  categories = [],
  limit = 3,
  eyebrow = "Historias reales",
  title = "La experiencia, contada por nuestras novias",
}: ReviewsSectionProps) {
  const requestedCategories = category ? [category, ...categories] : categories;
  const selectedReviews = reviews
    .filter((review) => !featured || review.featured)
    .filter(
      (review) =>
        requestedCategories.length === 0 ||
        requestedCategories.some((item) => review.categories.includes(item)),
    )
    .map((review, index) => ({
      review,
      index,
      relevance: requestedCategories.filter((item) =>
        review.categories.includes(item),
      ).length,
    }))
    .sort(
      (left, right) =>
        right.relevance - left.relevance || left.index - right.index,
    )
    .map(({ review }) => review)
    .slice(0, Math.max(0, limit));

  if (selectedReviews.length === 0) return null;

  const formattedRating = reviewsConfig.rating.toLocaleString("es-CL", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  return (
    <section className={styles.section} aria-label="Opiniones de Google">
      <Container>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2>{title}</h2>
        </header>

        <div className={styles.reputation}>
          <p>Valoración de nuestras novias</p>
          <Stars rating={reviewsConfig.rating} />
          <strong>{formattedRating} de 5</strong>
          <span>
            Basado en {reviewsConfig.totalReviews} opiniones reales de Google.
          </span>
        </div>

        <div className={styles.grid}>
          {selectedReviews.map((review) => (
            <ReviewCard review={review} key={review.id} />
          ))}
        </div>

        <a
          className={styles.link}
          href={reviewsConfig.googleProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver todas las opiniones en Google →
        </a>
      </Container>
    </section>
  );
}
