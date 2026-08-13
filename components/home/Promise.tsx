import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Image from "next/image";

export default function Promise() {
  return (
    <Section className="promise-section">

      <Container>

        <div className="promise-header">

          <span className="promise-kicker">
            DISEÑADO PARA MUJERES REALES
          </span>

          <h2>
            Cada novia es única.
          </h2>

          <p>
            No creemos en vestidos estándar.
            Creemos en mujeres reales, historias reales
            y vestidos que reflejen exactamente quién eres.
          </p>

        </div>

        <div className="promise-image">

          <Image
            src="/images/promise/promise1.jpg"
            alt="Novia en Novias XL Atelier"
            width={900}
            height={600}
          />

        </div>

        <div className="promise-grid">

          <article>

            <h3>Diseños exclusivos</h3>

            <p>
              Cada vestido refleja tu historia,
              tu personalidad y tu estilo.
            </p>

          </article>

          <article>

            <h3>Atención personalizada</h3>

            <p>
              Te acompañamos desde la primera prueba
              hasta el gran día.
            </p>

          </article>

          <article>

            <h3>Diseños personalizados</h3>

            <p>
              Si imaginas un vestido único,
              podemos diseñarlo contigo.
            </p>

          </article>

        </div>

      </Container>

    </Section>
  );
}