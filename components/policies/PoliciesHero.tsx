import Container from "@/components/ui/Container";

export default function PoliciesHero() {
  return (
    <section className="policies-hero" aria-labelledby="policies-title">
      <Container>
        <div className="policies-hero-inner">
          <p className="policies-kicker">Políticas para novias</p>
          <h1 id="policies-title">
            Todo claro,
            <br />
            desde el primer día.
          </h1>
          <p className="policies-lead">
            En Novias XL Atelier queremos que vivas la elección de tu vestido con
            tranquilidad y seguridad. Estas políticas nos permiten acompañarte con
            claridad en cada etapa y cuidar la experiencia de todas nuestras novias.
          </p>
        </div>
      </Container>
    </section>
  );
}
