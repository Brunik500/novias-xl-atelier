# Arquitectura de Novias XL Atelier

## Propósito de esta guía

Este documento explica cómo está organizada la plataforma y establece las reglas que deben seguir las nuevas implementaciones. Debe leerse junto con el [Manifiesto](./MANIFIESTO.md) y el registro de [Decisiones](./DECISIONES.md).

## Base tecnológica

- Next.js 16.3 con App Router;
- React 19;
- TypeScript con `strict: true`;
- alias de importación `@/*` apuntando a la raíz;
- `next/image` para imágenes;
- `next/font` para tipografías;
- CSS tradicional para la identidad visual actual.

Las APIs de Next.js pueden diferir entre versiones. Antes de implementar una funcionalidad del framework, se deben consultar las guías incluidas en `node_modules/next/dist/docs/`.

## Estructura del proyecto

```text
app/
├── layout.tsx                    Layout raíz, fuentes y metadata general
├── page.tsx                      Home
├── globals.css                   Variables y estilos globales
├── coleccion/page.tsx            Colección
└── vestidos/[slug]/page.tsx      Experiencia dinámica de un vestido

components/
├── dress/                        Secciones de la página individual
├── dresses/                      Tarjeta y cuadrícula de colección
├── home/                         Secciones exclusivas de Home
├── layout/                       Navegación y estructura compartida
└── ui/                           Primitivas visuales reutilizables

lib/data/dresses.ts               Fuente de verdad comercial en código
types/dress.ts                    Modelo tipado del catálogo
public/images/                    Imágenes públicas
styles/                           CSS por componente o experiencia
docs/                             Documentación permanente
```

Las carpetas `hooks/` y `utils/` están reservadas para lógica compartida futura. No deben utilizarse como contenedores genéricos.

## App Router

Las rutas viven en `app/` y cada `page.tsx` representa una página. Los componentes son Server Components por defecto. Se debe añadir `"use client"` únicamente cuando exista una necesidad concreta de estado, efectos o APIs del navegador.

La ruta `app/vestidos/[slug]/page.tsx`:

1. recibe `params` como una promesa, según la API vigente de Next.js 16;
2. busca el vestido por `slug` en `lib/data/dresses.ts`;
3. devuelve `notFound()` cuando no existe;
4. genera rutas estáticas mediante `generateStaticParams()`;
5. genera metadata desde `dress.seo`;
6. entrega el objeto `Dress` a sus componentes hijos.

La galería es el único segmento interactivo actual de esa página y mantiene su estado dentro de `DressHero`.

## Organización de componentes

Los componentes se agrupan por responsabilidad:

- `components/home/`: sólo para la portada;
- `components/dresses/`: representación de vestidos en listados;
- `components/dress/`: secciones reutilizables de la experiencia individual;
- `components/layout/`: estructura compartida entre rutas;
- `components/ui/`: piezas genéricas sin conocimiento del negocio.

Los componentes de `components/dress/` reciben un objeto `Dress`. No consultan directamente `dresses.ts`. La página resuelve los datos y los distribuye; esto mantiene separadas la obtención de información y su presentación.

## Organización de datos

`lib/data/dresses.ts` es la única ubicación de la información comercial de los vestidos mientras el catálogo permanezca en código. Allí deben vivir nombres, descripciones, precios, tallas, indicadores de ajuste y personalización, imágenes, características y SEO.

Los componentes no deben incluir datos específicos de Matilde ni de ningún otro vestido. El catálogo institucional de Novias XL Atelier es la fuente editorial primaria; `dresses.ts` es su representación dentro de la aplicación.

Para agregar un vestido:

1. validar la información contra el catálogo institucional;
2. crear un objeto que cumpla completamente la interfaz `Dress`;
3. asignar `id` y `slug` únicos, estables y legibles;
4. incorporar sus imágenes bajo `public/images/dresses/<slug>/`;
5. agregar textos alternativos específicos;
6. ejecutar lint, comprobación de tipos y build.

No debe ser necesario modificar componentes para incorporar un nuevo vestido.

## Modelo `Dress`

El contrato se encuentra en `types/dress.ts`.

| Tipo | Responsabilidad |
| --- | --- |
| `Dress` | Información completa y comercial de un vestido. |
| `DressImage` | Imagen de galería con identidad, texto alternativo y orden. |
| `DressFeature` | Característica editorial con título, descripción e icono opcional. |
| `DressSizes` | Rango disponible e indicador de tallas plus. |
| `DressSEO` | Título y descripción para buscadores. |

Campos principales de `Dress`:

```ts
interface Dress {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  category: string;
  style: string;
  collection?: string;
  price: number;
  includesAdjustment: boolean;
  customizable: boolean;
  sizes: DressSizes;
  heroImage: string;
  gallery: DressImage[];
  features: DressFeature[];
  seo: DressSEO;
}
```

El precio se almacena como un número entero en pesos chilenos y se formatea únicamente al presentarlo. Las rutas de imágenes son absolutas respecto de `public/`, por ejemplo `/images/dresses/matilde/hero.jpg`.

## Convenciones de nombres

- Componentes y archivos de componentes: `PascalCase`, por ejemplo `DressStory.tsx`.
- Funciones y variables: `camelCase`.
- Interfaces y tipos: `PascalCase`.
- Rutas y carpetas públicas: minúsculas y `kebab-case` cuando haya varias palabras.
- Slugs: minúsculas, sin tildes, espacios ni caracteres dependientes del idioma.
- Clases CSS: nombres descriptivos en `kebab-case`, con prefijo del dominio cuando ayude a evitar colisiones.
- Identificadores de galería y características: estables y precedidos por el slug del vestido.

## Reglas para nuevos componentes

1. Definir una responsabilidad clara y acotada.
2. Recibir información mediante props tipadas.
3. No acceder a la fuente de datos cuando el componente pueda recibir el dato desde la ruta.
4. No duplicar contenido comercial.
5. Mantener el componente en el servidor salvo que necesite interacción del cliente.
6. Reutilizar componentes existentes antes de crear variantes.
7. Mantener jerarquía semántica de encabezados y navegación por teclado.
8. Preguntar si cada decisión ayuda a la novia a sentirse comprendida, segura y preparada para continuar.
9. Evitar dependencias nuevas cuando React, Next.js o CSS resuelvan la necesidad de forma mantenible.
10. Verificar cambios con ESLint, TypeScript y build de producción.

## Estrategia SEO

El layout raíz define la metadata general. Cada vestido define `seo.title` y `seo.description` en el catálogo y la ruta dinámica los consume mediante `generateMetadata()`.

Reglas:

- no hardcodear metadata de vestidos en componentes o páginas;
- mantener títulos y descripciones únicos;
- usar slugs estables y descriptivos;
- proporcionar `alt` útil a todas las imágenes;
- utilizar `notFound()` para slugs inexistentes;
- prerenderizar las fichas conocidas mediante `generateStaticParams()`.

## Manejo de imágenes

Todas las imágenes visibles deben renderizarse con `next/image`. La estructura esperada es:

```text
public/images/dresses/<slug>/
├── hero.jpg
├── gallery-01.jpg
├── gallery-02.jpg
└── ...
```

El nombre de archivo expresa su función y el objeto `DressImage.order` controla el orden editorial. El atributo `alt` debe describir el contenido o detalle visible, no repetir mecánicamente el nombre del archivo.

Se deben declarar dimensiones y preservar la proporción mediante CSS. `priority` se reserva para imágenes principales visibles al cargar la página.

## Estilos y responsive

La identidad visual se construye con variables globales en `app/globals.css` y hojas específicas en `styles/`. Los nuevos estilos deben reutilizar colores, tipografías, espaciado y patrones existentes.

La experiencia se diseña desde el contenido y se adapta a desktop, tablet y móvil. Las imágenes nunca deben deformarse. Los estados `hover` deben tener equivalente perceptible para teclado mediante `focus-visible`.

## Reutilización y escalabilidad

La fuente de datos, el modelo y los componentes forman un flujo único:

```text
Catálogo institucional
        ↓
lib/data/dresses.ts
        ↓
Ruta de Next.js
        ↓
Componentes tipados
        ↓
Interfaz y metadata
```

Esta separación permite ampliar el catálogo sin cambiar la interfaz. Si en el futuro los datos se trasladan a un panel administrativo o una base de datos, los objetos entregados a la interfaz deberán conservar el contrato `Dress` o introducir una migración explícita.
