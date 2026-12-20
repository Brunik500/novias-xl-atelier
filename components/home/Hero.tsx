import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Title from "@/components/ui/Title";

export default function Hero(){
  return(
    <Section className="hero-section">
      <Container>
        <div className="hero">
          <div className="hero-content">
            <span className="hero-kicker">NOVIAS XL ATELIER</span>
            <Title>Un vestido que se adapte a ti.<br/>Nunca al revés.</Title>
            <p className="hero-description">
              Queremos que esta búsqueda se sienta tranquila: un espacio donde puedas hablar con confianza y sentirte acompañada desde el comienzo.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/agenda-tu-experiencia">Agenda tu experiencia</Link>
              <Link className="btn btn-secondary" href="/nuestra-historia">Conoce nuestra historia</Link>
            </div>
            <small className="hero-note">Atención personalizada · Sin compromiso · Pensado para mujeres reales</small>
          </div>
          <div className="hero-image">
            <div className="hero-photo">
              <Image src="/images/hero/hero.jpg" alt="Novia luciendo un vestido de Novias XL Atelier" fill priority sizes="(max-width: 900px) 100vw, 42vw" />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
