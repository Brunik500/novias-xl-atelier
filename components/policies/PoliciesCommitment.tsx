import Container from "@/components/ui/Container";

export default function PoliciesCommitment() {
  return (
    <section className="policies-commitment" aria-labelledby="policies-commitment-title">
      <Container>
        <div className="policies-commitment-inner">
          <span className="policies-ornament" aria-hidden="true" />
          <p className="policies-kicker">Nuestro compromiso</p>
          <h2 id="policies-commitment-title">
            Cada vestido representa
            <br />
            una historia única.
          </h2>
          <p>
            Nuestro compromiso es acompañarte con dedicación, honestidad y cercanía
            para que vivas este proceso con la tranquilidad y la ilusión que merece
            uno de los días más importantes de tu vida.
          </p>
        </div>
      </Container>
    </section>
  );
}
