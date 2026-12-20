import Container from "@/components/ui/Container";

export interface Story {
  id: string;
  quote: string;
  name: string;
  context?: string;
}

interface RealStoriesProps {
  stories: Story[];
}

export default function RealStories({ stories }: RealStoriesProps) {
  return (
    <section className="about-stories" aria-labelledby="stories-title">
      <Container>
        <div className="about-section-heading">
          <p className="about-kicker">Historias reales</p>
          <h2 id="stories-title">Voces que hacen suyo este lugar.</h2>
        </div>
        <div className="story-grid">
          {stories.map((story) => (
            <figure className="story-card" key={story.id}>
              <blockquote>“{story.quote}”</blockquote>
              <figcaption>
                <strong>{story.name}</strong>
                {story.context && <span>{story.context}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
