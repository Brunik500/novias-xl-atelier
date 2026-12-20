"use client";

import Image from "next/image";
import Link from "next/link";
import { MouseEvent, useEffect, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import { onlineBookingHref } from "@/components/online-appointment/OnlineAppointmentHero";

const guide = {
  src: "/images/cita-online/guia-como-tomar-medidas-novias-xl.png",
  alt: "Guía visual de Novias XL Atelier para tomar las medidas necesarias de un vestido",
  width: 2624,
  height: 2398,
};

export default function OnlineMeasurementGuide() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const triggerElement = triggerRef.current;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])',
        ),
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements.at(-1);

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      triggerElement?.focus();
    };
  }, [isOpen]);

  function closeFromBackdrop(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) setIsOpen(false);
  }

  return (
    <section className="online-measurements" aria-labelledby="online-measurements-title">
      <Container>
        <div className="online-measurements-heading">
          <p className="online-kicker">Toma de medidas</p>
          <h2 id="online-measurements-title">Te guiamos para tomar cada medida correctamente.</h2>
          <div className="online-measurements-copy">
            <p>No necesitas saber hacerlo antes de tu cita. Te explicaremos paso a paso cómo tomar las medidas necesarias para tu vestido, desde dónde comenzar y cómo colocar correctamente la huincha.</p>
            <p>Esta guía visual te acompañará durante el proceso para que cada medida sea fácil de identificar y registrar.</p>
          </div>
        </div>

        <p className="online-guide-hint">
          <span className="online-guide-hint-desktop">Haz clic en la guía para verla en detalle</span>
          <span className="online-guide-hint-mobile">Toca la guía para verla en detalle</span>
        </p>
        <button
          ref={triggerRef}
          className="online-guide-trigger"
          type="button"
          aria-haspopup="dialog"
          aria-label="Abrir la guía de toma de medidas en detalle"
          onClick={() => setIsOpen(true)}
        >
          <Image
            src={guide.src}
            alt={guide.alt}
            width={guide.width}
            height={guide.height}
            sizes="(max-width: 700px) calc(100vw - 48px), (max-width: 1200px) calc(100vw - 64px), 1120px"
          />
        </button>

        <div className="online-measurements-closing">
          <h3>No tienes que hacerlo sola.</h3>
          <p>Durante el proceso podremos orientarte para que sepas exactamente cómo tomar cada medida. La guía es un apoyo visual; el acompañamiento sigue siendo parte de la experiencia Novias XL Atelier.</p>
          <Link className="btn btn-primary" href={onlineBookingHref}>Agenda tu cita online</Link>
        </div>
      </Container>

      {isOpen && (
        <div
          className="online-guide-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Guía ampliada de toma de medidas"
          onMouseDown={closeFromBackdrop}
        >
          <div ref={dialogRef} className="online-guide-dialog">
            <button
              ref={closeRef}
              className="online-guide-close"
              type="button"
              aria-label="Cerrar guía ampliada"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
            <div className="online-guide-scroll" tabIndex={0}>
              <Image
                src={guide.src}
                alt={guide.alt}
                width={guide.width}
                height={guide.height}
                sizes="1200px"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
