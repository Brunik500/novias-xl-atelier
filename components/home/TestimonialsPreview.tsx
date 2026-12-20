import Link from "next/link";
import Container from "@/components/ui/Container";

export interface StoryPreview {
  id: string;
  quote: string;
  attribution: string;
}

interface TestimonialsPreviewProps {
  stories: StoryPreview[];
}

export default function TestimonialsPreview({ stories }: TestimonialsPreviewProps) {
  return (
    <section className="home-stories" aria-labelledby="home-stories-title">
      <Container>
        <div className="home-section-heading">
          <p className="home-kicker">Queremos darte la bienvenida</p>
          <h2 id="home-stories-title">Queremos que este sea un lugar de ilusión, cuidado y confianza.</h2>
        </div>
        <div className="home-story-list">
          {stories.slice(0, 1).map((story) => (
            <figure className="home-story" key={story.id}>
              <blockquote>“{story.quote}”</blockquote>
              <figcaption>{story.attribution}</figcaption>
            </figure>
          ))}
        </div>
        <Link className="home-text-link" href="/nuestra-historia">Leer nuestra historia →</Link>
      </Container>
    </section>
  );
}
