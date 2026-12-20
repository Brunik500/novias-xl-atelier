"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MouseEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";

const navigationItems = [
  { href: "/", label: "Inicio" },
  { href: "/coleccion", label: "Colección" },
  { href: "/nuestra-historia", label: "Nuestra Historia" },
  { href: "/disenos-personalizados", label: "Diseños Personalizados" },
];

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstMobileLinkRef.current?.focus();

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  function isActive(href: string) {
    if (href === "/coleccion" && pathname.startsWith("/vestidos/")) {
      return true;
    }

    return pathname === href;
  }

  function handleAgendaClick(event: MouseEvent<HTMLAnchorElement>) {
    if (pathname !== "/agenda-tu-experiencia") {
      setIsMenuOpen(false);
      return;
    }

    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setIsMenuOpen(false);
  }

  return (
    <header className="header">
      <div className="header-container">
        <Link
          href="/"
          className="logo"
          aria-label="Novias XL Atelier, ir al inicio"
        >
          <Image
            src="/images/brand/logo-header.png"
            alt="Novias XL Atelier"
            width={2172}
            height={724}
            priority
            style={{ height: "100%", width: "auto" }}
          />
        </Link>

        <nav
          className="nav nav-desktop"
          aria-label="Navegación principal"
        >
          {navigationItems.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              className={isActive(item.href) ? "is-active" : undefined}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/agenda-tu-experiencia"
            className={`agenda-button${
              pathname === "/agenda-tu-experiencia" ? " is-active" : ""
            }`}
            aria-current={
              pathname === "/agenda-tu-experiencia" ? "page" : undefined
            }
            onClick={handleAgendaClick}
          >
            Agenda tu experiencia
          </Link>
        </nav>

        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`nav-mobile${isMenuOpen ? " is-open" : ""}`}
        aria-label="Navegación móvil"
        aria-hidden={!isMenuOpen}
      >
        <div className="nav-mobile-inner">
          {navigationItems.map((item, index) => (
            <Link
              ref={index === 0 ? firstMobileLinkRef : undefined}
              href={item.href}
              key={item.href}
              className={isActive(item.href) ? "is-active" : undefined}
              aria-current={isActive(item.href) ? "page" : undefined}
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/agenda-tu-experiencia"
            className={`agenda-button${
              pathname === "/agenda-tu-experiencia" ? " is-active" : ""
            }`}
            aria-current={
              pathname === "/agenda-tu-experiencia" ? "page" : undefined
            }
            tabIndex={isMenuOpen ? 0 : -1}
            onClick={handleAgendaClick}
          >
            Agenda tu experiencia
          </Link>
        </div>
      </nav>
    </header>
  );
}