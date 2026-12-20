import Container from "@/components/ui/Container";
import OnlineAppointmentIcon, { type OnlineIconName } from "@/components/online-appointment/OnlineAppointmentIcon";

const steps: Array<{ number: string; title: string; icon: OnlineIconName; paragraphs: string[] }> = [
  { number: "01", title: "Cuéntanos sobre ti", icon: "story", paragraphs: ["Al agendar tu experiencia nos cuentas cuándo es tu matrimonio, desde dónde nos escribes y qué estás buscando. No importa si todavía no tienes claro cuál será tu vestido."] },
  { number: "02", title: "Nos conocemos por videollamada", icon: "video", paragraphs: ["Coordinamos una cita online personalizada para conversar contigo, conocer tus ideas y orientarte según tu estilo, tu matrimonio y lo que quieres sentir con tu vestido."] },
  { number: "03", title: "Te ayudamos con tus medidas", icon: "measure", paragraphs: ["Si decides avanzar, te explicaremos cómo tomar correctamente las medidas que necesitamos para orientarte sobre talla, calce y las alternativas más adecuadas para ti."] },
  { number: "04", title: "Descubrimos tu vestido", icon: "dress", paragraphs: ["Revisamos contigo los diseños que mejor se adapten a lo que buscas y conversamos sobre siluetas, detalles, telas y las alternativas disponibles.", "También podremos orientarte si estás pensando en una modificación o en un diseño personalizado."] },
  { number: "05", title: "Te acompañamos durante el proceso", icon: "support", paragraphs: ["Si decides continuar con Novias XL Atelier, estaremos en contacto contigo durante las siguientes etapas para que conozcas el avance y podamos resolver las dudas que aparezcan en el camino."] },
  { number: "06", title: "Coordinamos la entrega", icon: "delivery", paragraphs: ["Cuando tu vestido esté listo, coordinaremos contigo la forma de entrega según tu ubicación y las condiciones correspondientes a tu pedido."] },
];

export default function OnlineAppointmentProcess() {
  return (
    <section className="online-process" aria-labelledby="online-process-title">
      <Container>
        <div className="online-heading">
          <p className="online-kicker">Cómo funciona</p>
          <h2 id="online-process-title">Un proceso cercano,<br />también a la distancia.</h2>
        </div>
        <ol className="online-process-list">
          {steps.map((step) => (
            <li key={step.number}>
              <div className="online-step-symbol">
                <span className="online-step-icon"><OnlineAppointmentIcon name={step.icon} /></span>
                <span className="online-step-number" aria-hidden="true">{step.number}</span>
              </div>
              <div className="online-step-copy">
                <h3>{step.title}</h3>
                {step.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
