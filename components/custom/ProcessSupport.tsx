import Container from "@/components/ui/Container";

const supportPoints = ["Pruebas", "Ajustes", "Comodidad", "Asesoría", "Acompañamiento"];

export default function ProcessSupport() {
  return (
    <section className="custom-support" aria-labelledby="custom-support-title">
      <Container>
        <div className="custom-support-inner">
          <p className="custom-kicker">Con calma, paso a paso</p>
          <h2 id="custom-support-title">Te acompañamos durante todo el proceso</h2>
          <p>Diseñar un vestido no significa tener que resolverlo todo sola. Conversamos, probamos y ajustamos contigo para que cada decisión se sienta clara y el resultado se sienta verdaderamente tuyo.</p>
          <ul aria-label="Acompañamiento incluido en el proceso">
            {supportPoints.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </Container>
    </section>
  );
}
