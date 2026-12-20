import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Image from "next/image";

export default function Promise() {
  return (
    <Section className="promise-section">

      <Container>

        <div className="promise-header">

          <span className="promise-kicker">¿POR QUÉ NOVIAS XL ATELIER?</span>

          <h2>
            Antes del vestido, está la mujer.
          </h2>

          <p>
            Cada novia llega con una historia, expectativas y emociones distintas. Por eso, antes de mostrarte posibilidades, queremos saber quién eres y cómo quieres sentirte.
          </p>

        </div>

        <div className="promise-image">

          <Image
            src="/images/promise/promise.jpg"
            alt="Ross acompañando a una novia durante la prueba de su vestido en Novias XL Atelier"
            width={1600}
            height={900}
            sizes="(max-width: 700px) calc(100vw - 48px), 1180px"
          />

        </div>

        <p className="promise-statement">Nuestra tarea no es decirte cómo deberías verte, sino ayudarte a reconocerte.</p>

      </Container>

    </Section>
  );
}
