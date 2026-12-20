# Sistema de Diseño de Novias XL Atelier

## Propósito

Este documento define el lenguaje visual de Novias XL Atelier. Es la referencia para diseñar o implementar cualquier página, componente y estado futuro sin perder la identidad de la marca.

No es un catálogo de adornos. Es un conjunto de criterios para crear una experiencia donde una novia se sienta comprendida, tranquila y segura de dar el siguiente paso.

## 1. Filosofía visual

Novias XL Atelier transmite elegancia, cercanía, lujo silencioso, confianza, feminidad y exclusividad. La exclusividad nace del cuidado y la atención personal, nunca de la distancia.

El diseño no busca ostentación ni exceso visual. Cada elemento debe tener una función y suficiente espacio para ser percibido con calma. El espacio blanco no es espacio sobrante: aporta ritmo, dirige la mirada y forma parte de la identidad.

Una composición acertada debe sentirse serena antes que espectacular. Las fotografías, el lenguaje y la historia de cada vestido son protagonistas; la interfaz los acompaña.

## 2. Personalidad de la marca

La interfaz debe sentirse:

- **editorial:** composiciones claras, imágenes protagonistas y jerarquías tipográficas expresivas;
- **atemporal:** decisiones sobrias que no dependan de una tendencia pasajera;
- **delicada:** detalles sutiles, transiciones suaves y ausencia de ruido;
- **sofisticada:** precisión en proporciones, tipografía, color y espaciado;
- **humana:** lenguaje cercano, fotografías honestas y pasos comprensibles.

Nunca debe sentirse recargada, agresiva, tecnológica o fría. La tecnología permanece en segundo plano y facilita la experiencia sin convertirse en su tema visual.

## 3. Paleta oficial

La paleta procede de la identidad implementada. No se deben incorporar colores nuevos sin actualizar primero este sistema y registrar la decisión.

| Rol | Token o referencia | Valor | Uso principal |
| --- | --- | --- | --- |
| Crema primario | `--background` | `#FAF8F5` | Fondo general y superficies amplias. |
| Blanco cálido | `--surface` | `#FFFFFF` | Tarjetas, bloques editoriales y contraste suave. |
| Negro profundo | `--text` | `#2F2F2F` | Texto principal y fondos oscuros. |
| Gris neutro | `--text-light` | `#6E6E6E` | Texto secundario y descripciones. |
| Champagne | `--champagne` | `#D8C3A5` | Selección y detalles cálidos secundarios. |
| Dorado suave | `--gold` | `#B58A4C` | Acciones principales, enlaces y acentos. |
| Beige editorial | referencia existente | `#F2EBE1` | Secciones cálidas de personalización. |
| Beige claro | referencia existente | `#F7F1E7` | Etiquetas y fondos pequeños. |
| Borde neutro | `--border` | `#E9E5DF` | Separadores y contornos discretos. |

Variaciones ya utilizadas:

- `#A97F3E`: estado hover del dorado principal;
- `rgba(250, 248, 245, 0.82)`: fondo translúcido del encabezado;
- `rgba(255, 255, 255, 0.72)`: texto secundario sobre fondo oscuro;
- negro con opacidades entre `0.05` y `0.12`: bordes y sombras.

### Reglas de color

- El crema es el fondo dominante; el blanco se usa para crear pausas y superficies.
- El dorado es un acento, no un color de relleno masivo.
- El negro profundo reemplaza al negro puro para conservar calidez.
- El gris neutro sólo se utiliza cuando mantiene contraste suficiente.
- Los fondos beige reservan momentos de acompañamiento o énfasis emocional.
- No se utilizan gradientes, colores saturados ni dorados brillantes.

## 4. Tipografía

### Familias

- **Títulos:** Cormorant Garamond, pesos 300 a 700, mediante `--font-title`.
- **Texto e interfaz:** Inter, mediante `--font-body`.

Cormorant Garamond aporta el carácter editorial. Inter sostiene claridad, accesibilidad y lectura funcional. No deben añadirse otras familias sin una decisión documentada.

### Jerarquía

| Nivel | Familia | Tamaño de referencia | Uso |
| --- | --- | --- | --- |
| H1 editorial | Cormorant Garamond | `clamp(3.6rem, 5–7vw, 6.6rem)` | Título único y protagonista de la página. |
| H2 | Cormorant Garamond | `clamp(2.6rem, 5vw, 4.25rem)` | Inicio de grandes capítulos narrativos. |
| H3 | Cormorant Garamond | `1.6rem–2rem` | Tarjetas y subsecciones. |
| Body destacado | Inter | `1.08rem–1.1rem` | Introducciones y texto editorial breve. |
| Body | Inter | `1rem` | Lectura y contenido funcional. |
| Caption / overline | Inter | `0.78rem–0.82rem` | Contexto breve, siempre con buen contraste. |
| Botón | Inter | `1rem`, peso 500 | Acciones claras y breves. |

### Reglas tipográficas

- Cada página tiene un solo `h1`.
- Los niveles de encabezado siguen el orden semántico; el tamaño visual no justifica saltos.
- Los títulos usan peso moderado y `line-height` cercano a `1.1–1.25`.
- El cuerpo editorial utiliza interlineado amplio, cercano a `1.75–1.9`.
- Los párrafos largos mantienen un ancho máximo aproximado de `700px`.
- Las mayúsculas y el espaciado amplio se reservan para overlines breves, no para párrafos.

## 5. Espaciado

La escala reúne medidas que ya aparecen en la interfaz. Puede utilizarse una medida intermedia existente cuando la composición lo necesite, pero no deben acumularse valores arbitrarios.

| Nivel | Rango de referencia | Uso |
| --- | --- | --- |
| XS | `7–9px` | Separaciones internas mínimas y controles compactos. |
| S | `12–16px` | Relación entre icono, etiqueta, miniatura o elementos cercanos. |
| M | `20–28px` | Padding de tarjetas y separación entre texto relacionado. |
| L | `36–44px` | Grillas, grupos y separación entre bloques internos. |
| XL | `50–64px` | Columnas, encabezados y grupos editoriales. |
| XXL | `80–90px` | Secciones estándar y respiración en móvil. |
| Sección editorial | `110–140px` | Grandes pausas narrativas en desktop. |

### Principios

- La cercanía semántica determina la cercanía visual.
- Una sección debe poder leerse como una unidad sin sentirse comprimida.
- En desktop, las secciones editoriales utilizan espacios generosos.
- En móvil, el espacio se reduce con cuidado, pero nunca se elimina la respiración.
- El ancho general de contenido no supera `--max-width: 1280px`; el contenedor usa `32px` laterales y puede reducirse a `20px` en móvil.

## 6. Botones

Los botones son invitaciones claras, no órdenes agresivas. Sus etiquetas describen el siguiente paso y evitan urgencia artificial.

### Primario

- Fondo `--gold` y texto blanco.
- Forma cápsula con radio `999px`.
- Padding de referencia `17px 36px`.
- Se reserva para la acción principal, especialmente «Agenda tu experiencia».

### Secundario

- Fondo blanco, borde de `1px` y texto `--gold`.
- Misma altura, radio y peso visual tipográfico que el primario.
- Se utiliza para una alternativa relevante, especialmente solicitar el catálogo.

### Ghost

- Sin relleno ni contorno permanente.
- Texto `--gold` o `--text` según el fondo.
- Se utiliza para navegación o acciones de baja jerarquía, nunca como sustituto ambiguo de una acción principal.

### Estados

| Estado | Comportamiento |
| --- | --- |
| Normal | Contraste claro, etiqueta directa y área cómoda. |
| Hover | Cambio suave de color; elevación máxima de `3px` y sombra tenue cuando corresponda. |
| Focus | Indicador visible con contraste equivalente o superior al hover; nunca se elimina sin reemplazo. |
| Disabled | Menor contraste y cursor no interactivo, conservando legibilidad; debe incluir `disabled` o `aria-disabled`. |

No se utilizan botones con colores saturados, brillos, rebotes, mayúsculas extensas ni sombras duras. En móvil, las acciones principales pueden ocupar todo el ancho para facilitar su uso.

## 7. Tarjetas

Las tarjetas comparten una estructura sobria. No se crea un lenguaje distinto para cada página.

### Dress Card

- Fotografía como elemento dominante, proporción `3 / 4`.
- Fondo transparente en su versión editorial actual.
- Imagen con esquinas de `20px`.
- Nombre, categoría y enlace con jerarquía simple.
- Zoom máximo aproximado de `1.04` en hover.
- Sin precio cuando la intención sea descubrir antes que comparar.

### Feature Card

- Fondo `--surface`.
- Borde de `1px` en `--border`.
- Radio `--radius: 18px`.
- Padding generoso, actualmente `42px` en desktop y `30px` en móvil.
- Título y descripción; no utiliza listas con viñetas.

### Testimonial Card

Todavía no existe un componente implementado. Cuando se diseñe debe reutilizar `--surface`, `--border`, `--radius` y `--shadow`; priorizar la voz de la novia y evitar adornos que compitan con su testimonio. Su diseño definitivo debe incorporarse aquí cuando se implemente.

### Reglas comunes

- Las sombras son suaves: la referencia global es `0 12px 35px rgba(0, 0, 0, 0.06)`.
- Los radios existentes se concentran entre `18px` y `30px`.
- La elevación no reemplaza una jerarquía de contenido clara.
- Una tarjeta no debe parecer un bloque de comercio electrónico si su propósito es inspirar o acompañar.

## 8. Imágenes

La fotografía tiene un rol protagonista y debe transmitir cómo se siente el vestido, no sólo registrar el producto.

Las imágenes deben:

- tener resolución y nitidez suficientes para su tamaño de presentación;
- conservar siempre su proporción;
- evitar recortes bruscos en rostros, cuerpos y detalles importantes;
- priorizar luz natural y tonos compatibles con la paleta cálida;
- mostrar silueta, movimiento, textura y detalles del vestido;
- mantener una dirección visual coherente dentro de cada galería.

Cuando aparezcan personas, se priorizan emociones reales y gestos naturales antes que poses rígidas. La representación debe ser respetuosa y permitir que distintas novias puedan imaginarse en la experiencia.

En implementación se utiliza exclusivamente `next/image`. Cada imagen requiere dimensiones, `alt` descriptivo y `object-fit` apropiado. `priority` se reserva para la imagen principal visible al cargar.

## 9. Iconografía

La iconografía es minimalista, de trazo fino y geometría sencilla. Debe sentirse secundaria frente al texto y la fotografía.

- Evitar iconos rellenos o visualmente pesados.
- Mantener grosor, tamaño y estilo consistentes.
- No utilizar un icono cuando una etiqueta clara comunique mejor.
- Los iconos decorativos se ocultan a tecnologías de asistencia.
- Los iconos funcionales requieren nombre accesible.

No existe todavía una biblioteca oficial de iconos. Incorporar una requiere justificación y una decisión documentada.

## 10. Animaciones

Las animaciones acompañan, orientan y confirman. Nunca distraen ni retrasan el acceso al contenido.

- Duración recomendada: `250–350ms`.
- Curva habitual: `ease`.
- Transformaciones pequeñas: elevación de `2–3px` o zoom cercano a `1.04`.
- Animar preferentemente `opacity` y `transform`.
- Evitar rebotes, giros, parallax intenso y entradas teatrales.
- No encadenar animaciones que obliguen a esperar para leer o actuar.

Toda animación nueva debe respetar `prefers-reduced-motion`. En ese modo se eliminan movimientos no esenciales y se conservan los cambios de estado necesarios.

## 11. Responsive

Las nuevas experiencias se piensan desde mobile first, aunque algunas hojas existentes expresen sus reglas desde desktop mediante `max-width`.

Principios:

- no esconder contenido importante para resolver falta de espacio;
- conservar el orden semántico y la jerarquía visual;
- transformar dos o tres columnas en una cuando la lectura lo requiera;
- permitir que las acciones principales ocupen todo el ancho en móvil;
- mantener imágenes proporcionadas y áreas táctiles cómodas;
- evitar texto centrado en bloques largos;
- comprobar el contenido real, no sólo cajas vacías.

Breakpoints actualmente utilizados: `700px`, `900px`, `960px` y `1100px`. Antes de añadir otro, se debe comprobar que ninguno de ellos resuelve la necesidad.

## 12. Accesibilidad

La accesibilidad es parte de una experiencia acogedora, no una revisión posterior.

- Mantener contraste suficiente entre texto, fondo, bordes y estados.
- Permitir recorrer y activar toda interacción mediante teclado.
- Proporcionar un foco claramente visible.
- Usar `alt` que describa la imagen y su función contextual.
- Mantener un único `h1` y una jerarquía ordenada de encabezados.
- Utilizar enlaces para navegación y botones para acciones o cambios de estado.
- No comunicar información únicamente mediante color.
- Mantener etiquetas comprensibles para controles e iconos.
- Preservar legibilidad al ampliar texto y en pantallas pequeñas.
- Respetar `prefers-reduced-motion`.

Los grises secundarios deben revisarse especialmente sobre fondos beige o fotográficos. Si el contraste no es suficiente, se utiliza `--text`.

## 13. Principios de UX

Cada página responde primero a una emoción y después a una necesidad funcional.

Orden recomendado:

1. reconocer cómo puede sentirse la novia;
2. comunicar que existe una experiencia pensada para ella;
3. ofrecer información suficiente para reducir incertidumbre;
4. mostrar posibilidades de ajuste o personalización;
5. proponer un siguiente paso claro y amable.

La interfaz no debe parecer una ficha de producto. El precio puede mostrarse con claridad, pero no domina la narrativa. La experiencia evita urgencias artificiales, comparaciones centradas en el cuerpo y obstáculos antes del contacto.

## 14. Microinteracciones

Las microinteracciones confirman que la interfaz responde sin buscar protagonismo.

- Hover elegante con cambio de tono o elevación mínima.
- Zoom fotográfico sutil, con referencia máxima de `1.04`.
- Sombras suaves y cálidas, con baja opacidad.
- Transiciones entre `250ms` y `350ms` cuando sea posible.
- Estado activo visible en galerías y controles de selección.
- Focus al menos tan claro como hover.

No se utilizan rebotes, destellos, pulsos constantes, desplazamientos amplios ni efectos exagerados.

## 15. Voz de la interfaz

La interfaz habla como una asesora cercana: escucha, orienta e invita. Nunca presiona ni reduce la experiencia a una compra.

### Correcto

- «Agenda tu experiencia».
- «Solicita nuestro catálogo».
- «Descubre tu estilo».
- «Haz este vestido completamente tuyo».
- «Vestidos que también pueden inspirarte».

### Incorrecto

- «Comprar ahora».
- «Añadir al carrito».
- «Oferta».
- «Últimas unidades».
- «No te lo pierdas».

### Reglas de voz

- Usar frases breves, cálidas y concretas.
- Hablar directamente a la novia sin asumir inseguridades.
- Evitar superlativos vacíos, presión y lenguaje corporativo.
- Explicar ajustes, precios y procesos con honestidad.
- Preferir «experiencia», «acompañamiento» y «personalización» cuando describan realmente el servicio.

## 16. Principios de producto

Antes de aprobar una funcionalidad o decisión visual, el equipo debe responder:

1. ¿Hace sentir más tranquila a la novia?
2. ¿Reduce una incertidumbre real?
3. ¿Genera confianza mediante claridad y cuidado?
4. ¿La ayuda a sentirse comprendida y representada?
5. ¿Le permite dar el siguiente paso sin presión?

Si la respuesta es negativa, la solución debe replantearse. La coherencia visual no basta cuando la experiencia emocional falla.

## Lista de comprobación para nuevas interfaces

- [ ] Utiliza exclusivamente la paleta documentada.
- [ ] Respeta Cormorant Garamond e Inter y su jerarquía.
- [ ] Mantiene espacio blanco suficiente.
- [ ] Reutiliza botones, tarjetas, radios y sombras existentes.
- [ ] Las fotografías conservan proporción y tienen `alt` útil.
- [ ] Funciona con teclado y presenta foco visible.
- [ ] Conserva contenido y jerarquía en móvil.
- [ ] Las animaciones son sutiles y respetan reducción de movimiento.
- [ ] La voz es cercana y no transaccional.
- [ ] La acción principal es clara y no compite con estímulos innecesarios.
- [ ] Ayuda a que la novia se sienta comprendida, segura y preparada para continuar.
