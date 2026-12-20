import Image from "next/image";
import Container from "@/components/ui/Container";

const experienceSteps = [
  {
    number: "01",
    title: "Descubre tu vestido",
    description:
      "Todo comienza con una prueba tranquila, donde podrás descubrir los diseños que mejor se adaptan a ti y encontrar el vestido con el que siempre soñaste.",
    image: "/images/home/experience-01-mirror.webp",
    alt: "Novia descubriendo su vestido frente al espejo en Novias XL Atelier",
    act: "atelier",
    orientation: "portrait",
    width: 1023,
    height: 1537,
  },
  {
    number: "02",
    title: "Lo adaptamos completamente a ti",
    description:
      "Cada ajuste se realiza pensando en tu comodidad, tu figura y cada detalle, para que el vestido se sienta realmente hecho para ti.",
    image: "/images/home/experience-02-fitting.webp",
    alt: "Prueba y ajuste personalizado de un vestido de novia en el atelier",
    act: "atelier",
    orientation: "portrait",
    width: 1023,
    height: 1537,
  },
  {
    number: "03",
    title: "Experiencia que respalda cada diseño",
    description:
      "Nuestra trayectoria, participación en eventos y cientos de novias atendidas respaldan cada vestido que creamos.",
    image: "/images/home/experience-03-showcase.webp",
    alt: "Presentación de diseños de Novias XL Atelier en un evento de novias",
    act: "result",
    orientation: "landscape",
    width: 1537,
    height: 1023,
  },
  {
    number: "04",
    title: "Ahora solo queda disfrutar",
    description:
      "Después de cada prueba, cada ajuste y cada detalle, llega el momento de vivir tu matrimonio con tranquilidad y confianza.",
    image: "/images/home/experience-04-wedding-day.webp",
    alt: "Novia disfrutando el día de su matrimonio con su vestido terminado",
    act: "result",
    orientation: "landscape",
    width: 1537,
    height: 1023,
  },
];

export default function ExperienceFlow() {
  return (
    <section className="home-flow" aria-labelledby="home-flow-title">
      <Container>
        <div className="home-section-heading home-flow-heading">
          <p className="home-kicker">Sin prisa, paso a paso</p>
          <h2 id="home-flow-title">
            No queremos que solo encuentres un vestido.
            Queremos que disfrutes el camino.
          </h2>
          <p>
            Cada prueba, cada conversación y cada ajuste forman parte de una
            experiencia pensada para que llegues al día de tu matrimonio con
            tranquilidad, seguridad y la certeza de que ese vestido fue creado
            para ti.
          </p>
        </div>
        <ol className="home-flow-list">
          {experienceSteps.map((step, index) => (
            <li
              className={`home-flow-chapter is-${step.act}${index % 2 === 1 ? " is-reversed" : ""}${index === 2 ? " begins-new-act" : ""}`}
              key={step.number}
            >
              <div
                className={`home-flow-image is-${step.orientation}`}
              >
                <Image
                  src={step.image}
                  alt={step.alt}
                  width={step.width}
                  height={step.height}
                  sizes={
                    step.orientation === "portrait"
                      ? "(max-width: 700px) calc(100vw - 48px), (max-width: 1024px) 46vw, 460px"
                      : "(max-width: 700px) calc(100vw - 48px), (max-width: 1024px) 52vw, 680px"
                  }
                />
              </div>
              <div className="home-flow-copy">
                <span aria-hidden="true">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
