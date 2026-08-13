import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Title from "@/components/ui/Title";
import Button from "@/components/ui/Button";

export default function Hero(){
  return(
    <Section className="hero-section">
      <Container>
        <div className="hero">
          <div className="hero-content">
            <span className="hero-kicker">NOVIAS XL ATELIER</span>
            <Title>Encuentra el vestido<br/>con el que siempre soñaste.</Title>
            <p className="hero-description">
              Elige uno de nuestra colección o diseñemos juntas un vestido completamente exclusivo para ti.
            </p>
            <div className="hero-actions">
              <Button>Agenda tu experiencia</Button>
              <a href="#">Ver colección →</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-photo">
              <Image src="/images/hero/hero.jpg" alt="Novias XL Atelier" fill priority />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
