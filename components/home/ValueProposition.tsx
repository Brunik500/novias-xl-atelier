import Link from "next/link";
import Container from "@/components/ui/Container";

const values = [
  { id: "real", title: "Aquí no tienes que cambiar.", text: "Te recibimos como eres, porque ningún cuerpo debería sentirse como una excepción.", href: "/nuestra-historia", linkLabel: "Conoce lo que creemos" },
  { id: "exclusive", title: "Tu vestido no tiene que ser un límite.", text: "Puedes elegirlo, adaptarlo o imaginarlo desde cero para que exprese quién eres.", href: "/coleccion", linkLabel: "Explora la colección" },
  { id: "care", title: "Puedes avanzar a tu propio ritmo.", text: "Primero te escuchamos. Después buscamos contigo el camino que te haga sentir tranquila y segura.", href: "/agenda-tu-experiencia", linkLabel: "Vive la experiencia" },
];

export default function ValueProposition() {
  return (
    <section className="home-values" aria-labelledby="home-values-title">
      <Container>
        <div className="home-section-heading">
          <p className="home-kicker">Lo que puedes esperar de nosotras</p>
          <h2 id="home-values-title">Tres promesas para que puedas sentirte tú.</h2>
        </div>
        <div className="home-value-grid">
          {values.map((value, index) => (
            <article className="home-value-card" key={value.id}>
              <span aria-hidden="true">0{index + 1}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
              <Link href={value.href}>{value.linkLabel} →</Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
