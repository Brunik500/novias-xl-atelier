import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Inicio" },
  { href: "/coleccion", label: "Colección" },
  { href: "/nuestra-historia", label: "Nuestra Historia" },
  { href: "/disenos-personalizados", label: "Diseños Personalizados" },
  { href: "/agenda-tu-experiencia", label: "Agenda" },
  { href: "/politicas-para-novias", label: "Políticas para Novias" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <Link className="site-footer-logo" href="/" aria-label="Novias XL Atelier, ir al inicio">Novias XL Atelier</Link>
        <nav className="site-footer-nav" aria-label="Navegación del pie de página">
          {footerLinks.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
        </nav>
        <div className="site-footer-areas">
          <h2>Dónde atendemos</h2>
          <ul>
            <li>Villarrica · Lican Ray</li>
            <li>Santiago · Buin</li>
            <li><Link href="/cita-online">Citas online</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
