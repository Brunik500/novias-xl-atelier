# Registro de decisiones de Novias XL Atelier

Este documento registra decisiones que orientan el producto y su implementación. No reemplaza el historial de Git: explica por qué ciertas reglas existen y qué consecuencias tienen.

## Formato

Cada decisión contiene una fecha, su motivo y su impacto. Una decisión no se elimina cuando cambia: se marca como reemplazada y se enlaza con la nueva decisión.

## DEC-001 — El catálogo institucional es la fuente de verdad

**Fecha:** 13 de agosto de 2026  
**Estado:** Vigente

**Decisión:** La información comercial de cada vestido debe provenir del catálogo institucional de Novias XL Atelier.

**Motivo:** Evitar versiones contradictorias de nombres, precios, descripciones, condiciones y características.

**Impacto:** Ningún dato comercial puede inventarse o inferirse sin validación. Cualquier corrección debe comenzar en la fuente institucional y reflejarse después en la plataforma.

## DEC-002 — La información de vestidos vive en `dresses.ts`

**Fecha:** 13 de agosto de 2026  
**Estado:** Vigente

**Decisión:** Mientras no exista una fuente administrativa externa, toda la información comercial utilizada por la aplicación reside en `lib/data/dresses.ts`.

**Motivo:** Centralizar el catálogo y evitar contenido duplicado dentro de páginas y componentes.

**Impacto:** Los componentes reciben objetos tipados. Agregar un vestido no debe requerir cambios en la interfaz.

## DEC-003 — El catálogo utiliza un modelo completo y escalable

**Fecha:** 13 de agosto de 2026  
**Estado:** Vigente

**Decisión:** Cada vestido implementa el contrato `Dress`, junto con `DressImage`, `DressFeature`, `DressSizes` y `DressSEO`.

**Motivo:** Preparar la plataforma para más de 100 vestidos y para funcionalidades futuras sin rediseñar el contrato en cada sprint.

**Impacto:** Las nuevas fichas deben completar el modelo entero. Galerías, características y SEO son datos estructurados, no fragmentos hardcodeados.

## DEC-004 — Priorizar la experiencia emocional

**Fecha:** 13 de agosto de 2026  
**Estado:** Vigente

**Decisión:** La plataforma se diseña alrededor de cómo necesita sentirse una novia, no alrededor de una transacción.

**Motivo:** Elegir un vestido es una experiencia personal. La marca busca transmitir comprensión, felicidad, alivio, seguridad, confianza y exclusividad cercana.

**Impacto:** Antes de aprobar una decisión de interfaz se debe preguntar si ayuda a que una novia se sienta comprendida, segura y con confianza para dar el siguiente paso. Se evitan patrones de presión, urgencia artificial y lenguaje de ficha comercial.

## DEC-005 — Mantener dos acciones principales

**Fecha:** 13 de agosto de 2026  
**Estado:** Vigente

**Decisión:** Las llamadas a la acción principales son «Agenda tu experiencia» y «Solicitar catálogo».

**Motivo:** Ofrecer siguientes pasos claros sin sobrecargar ni presionar a la novia.

**Impacto:** Nuevas acciones deben justificar su lugar en la jerarquía y no competir innecesariamente con estos dos caminos.

## DEC-006 — Construir funcionalidades como componentes reutilizables

**Fecha:** 13 de agosto de 2026  
**Estado:** Vigente

**Decisión:** Cada sección con una responsabilidad identificable se implementa como componente tipado y reutilizable.

**Motivo:** Facilitar mantenimiento, pruebas, consistencia y crecimiento del catálogo.

**Impacto:** Las rutas coordinan datos y composición; los componentes no duplican consultas ni información comercial.

## DEC-007 — Mantener App Router y Server Components por defecto

**Fecha:** 13 de agosto de 2026  
**Estado:** Vigente

**Decisión:** La aplicación utiliza App Router. Los componentes se mantienen como Server Components salvo que requieran estado, efectos o APIs del navegador.

**Motivo:** Aprovechar renderizado en servidor, prerenderizado, metadata y una menor cantidad de JavaScript en el cliente.

**Impacto:** `"use client"` debe tener una razón concreta. En la experiencia del vestido se limita actualmente a la galería interactiva.

## DEC-008 — Mantener TypeScript estricto

**Fecha:** 13 de agosto de 2026  
**Estado:** Vigente

**Decisión:** `strict: true` permanece activo y todo dato o prop nuevo debe estar correctamente tipado.

**Motivo:** Detectar inconsistencias temprano y proteger la evolución del catálogo y sus consumidores.

**Impacto:** No se utilizan escapes como `any` para evitar diseñar un contrato. Cada entrega debe pasar `npx tsc --noEmit` y el build.

## DEC-009 — No instalar dependencias sin justificación

**Fecha:** 13 de agosto de 2026  
**Estado:** Vigente

**Decisión:** Se priorizan React, Next.js y CSS antes de incorporar paquetes externos.

**Motivo:** Reducir complejidad, superficie de mantenimiento, peso del cliente y riesgos de seguridad.

**Impacto:** Una dependencia nueva requiere una necesidad demostrable, evaluación de alternativas y registro de la decisión. La galería actual utiliza estado de React y no un carrusel externo.

## DEC-010 — Usar `next/image` para imágenes de interfaz

**Fecha:** 13 de agosto de 2026  
**Estado:** Vigente

**Decisión:** Las imágenes visibles de la aplicación se renderizan mediante `next/image` y conservan su proporción.

**Motivo:** Mantener optimización, estabilidad visual y comportamiento consistente.

**Impacto:** Toda imagen requiere dimensiones adecuadas y un texto alternativo útil. Las rutas se almacenan con los datos del vestido cuando son contenido comercial.

## DEC-011 — Generar SEO de vestidos desde el modelo

**Fecha:** 13 de agosto de 2026  
**Estado:** Vigente

**Decisión:** Las páginas dinámicas generan título y descripción mediante `generateMetadata()` y `dress.seo`.

**Motivo:** Evitar metadata repetida o desalineada con el catálogo.

**Impacto:** Cada vestido debe proporcionar su información SEO. La página no contiene títulos comerciales específicos hardcodeados.

## DEC-012 — Mantener CSS tradicional como estrategia visual actual

**Fecha:** 13 de agosto de 2026  
**Estado:** Vigente

**Decisión:** Los estilos actuales continúan organizados entre `app/globals.css` y hojas en `styles/`.

**Motivo:** Preservar la identidad implementada y evitar mezclar paradigmas sin una necesidad de producto o arquitectura.

**Impacto:** Aunque Tailwind está instalado, no debe introducirse en nuevas interfaces sin una decisión explícita. Los componentes reutilizan variables y convenciones CSS existentes.

## DEC-013 — Mantener documentación viva dentro del repositorio

**Fecha:** 13 de agosto de 2026  
**Estado:** Vigente

**Decisión:** Propósito, roadmap, arquitectura y decisiones se documentan en `docs/` y se actualizan con el cambio que las afecte.

**Motivo:** Permitir que desarrolladores, diseñadores y agentes de IA comprendan el proyecto sin depender de conversaciones anteriores.

**Impacto:** Una funcionalidad no está completamente terminada si deja desactualizados el roadmap, la arquitectura o este registro.
