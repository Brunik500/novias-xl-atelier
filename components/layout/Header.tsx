"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="header">

      <div className="header-container">

        <Link href="/" className="logo">
          Novias XL Atelier
        </Link>

        <nav className="nav">

          <Link href="#coleccion">
            Colección
          </Link>

          <Link href="#atelier">
            Diseños Personalizados
          </Link>

          <Link href="#nosotros">
            Nosotros
          </Link>

          <Link href="#agenda" className="agenda-button">
            Agenda
          </Link>

        </nav>

      </div>

    </header>
  );
}