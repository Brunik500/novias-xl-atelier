# Documentación de Novias XL Atelier

Novias XL Atelier es una plataforma digital que acompaña a mujeres reales desde el primer encuentro con la marca hasta la elección o creación de su vestido de novia. No está concebida como una tienda en línea tradicional: su propósito es generar confianza, representar distintos cuerpos y facilitar una experiencia personal.

Este directorio reúne la documentación oficial del proyecto y debe actualizarse junto con cualquier cambio relevante de producto, arquitectura o alcance.

## Índice

- [Manifiesto](./MANIFIESTO.md): propósito, valores y principios de diseño.
- [Sistema de Diseño](./DESIGN_SYSTEM.md): lenguaje visual, interacción, accesibilidad y voz de la interfaz.
- [Roadmap](./ROADMAP.md): estado actual y próximas etapas del producto.
- [Arquitectura](./ARQUITECTURA.md): estructura técnica y reglas de implementación.
- [Decisiones](./DECISIONES.md): registro de las decisiones permanentes del proyecto.

## Estado actual

La plataforma cuenta con:

- una página de inicio;
- una colección de vestidos;
- una ruta dinámica para la experiencia individual de cada vestido;
- un catálogo centralizado y tipado;
- SEO dinámico para las páginas de vestidos.

La única ficha migrada al modelo completo es Matilde. La arquitectura está preparada para incorporar el resto del catálogo sin modificar los componentes existentes.

## Tecnologías

- Next.js 16.3 con App Router;
- React 19;
- TypeScript en modo estricto;
- `next/image` para optimización de imágenes;
- `next/font` para las tipografías Inter y Cormorant Garamond;
- CSS tradicional organizado por secciones y componentes;
- ESLint 9.

Tailwind CSS se encuentra instalado como dependencia de desarrollo, pero no forma parte del patrón visual actual. No debe introducirse en nuevas funcionalidades sin una decisión técnica explícita.

## Ejecución local

Requisitos: Node.js compatible con Next.js 16 y npm.

```bash
npm install
npm run dev
```

La aplicación estará disponible normalmente en `http://localhost:3000`.

## Comandos

| Comando | Propósito |
| --- | --- |
| `npm run dev` | Inicia el entorno de desarrollo. |
| `npm run build` | Genera y valida el build de producción. |
| `npm run start` | Ejecuta el build de producción. |
| `npm run lint` | Ejecuta ESLint sobre el repositorio. |
| `npx tsc --noEmit` | Comprueba los tipos sin generar archivos. |

## Estructura principal

```text
app/                  Rutas, layout raíz y estilos globales
components/           Componentes por dominio y componentes reutilizables
lib/data/dresses.ts   Fuente de datos comercial de los vestidos
types/dress.ts        Contrato TypeScript del catálogo
public/images/        Recursos gráficos servidos por la aplicación
styles/               Estilos CSS por experiencia o componente
docs/                 Documentación estratégica y técnica
```

Antes de contribuir, se deben leer el [Manifiesto](./MANIFIESTO.md), el [Sistema de Diseño](./DESIGN_SYSTEM.md), la [Arquitectura](./ARQUITECTURA.md) y las [Decisiones](./DECISIONES.md).
