# Auditoría UX & Conversión V1

**Producto:** Novias XL Atelier  
**Fecha:** 14 de agosto de 2026  
**Recorrido evaluado:** Instagram → Home → Colección → Vestido → Nuestra Historia → Diseños Personalizados → Agenda tu Experiencia

## Alcance y método

La auditoría evalúa la experiencia disponible en las seis rutas actuales, el contenido del Manifiesto, la navegación, los CTA, la estructura responsive, la accesibilidad semántica, el SEO y las decisiones de arquitectura que afectan la consistencia.

La evidencia procede de la interfaz implementada, sus contenidos, destinos de navegación, estados y reglas responsive. No se contó con analítica, grabaciones de sesiones, entrevistas con novias, pruebas moderadas, Lighthouse ejecutado en producción ni datos de conversión. Por lo tanto:

- los bloqueos funcionales y de contenido son hallazgos verificables;
- las hipótesis de comportamiento se identifican como tales y deben validarse con usuarias y analítica;
- la puntuación refleja la experiencia actual, no el potencial de la propuesta.

Escala de prioridad utilizada:

- **P0 — bloqueo:** impide completar el recorrido o puede destruir la confianza;
- **P1 — alto impacto:** aumenta incertidumbre o abandono de forma importante;
- **P2 — mejora:** eleva claridad, consistencia o calidad percibida;
- **P3 — optimización:** conviene abordar después de resolver lo anterior.

## Resumen Ejecutivo

### Calificación general: 5,5/10

Novias XL Atelier tiene una dirección emocional valiosa: habla desde la escucha, evita presionar, presenta la personalización como libertad y utiliza una estética coherente de lujo silencioso. La página del vestido comunica precio, ajustes y personalización con una claridad poco habitual en el rubro. La reserva intenta reducir ansiedad explicando qué ocurrirá después.

Sin embargo, la promesa no se convierte todavía en un recorrido utilizable. La navegación principal apunta a anclas inexistentes, los CTA más importantes no llevan a la reserva, el enlace al catálogo tampoco tiene destino y en pantallas de hasta 900 px desaparece toda la navegación sin reemplazo. Una novia interesada debe conocer o adivinar las URL para avanzar. Este es el principal impedimento para pasar de la inspiración a reservar con Ross.

El segundo problema es de credibilidad. “Nuestra Historia” no presenta aún la historia de Ross, contiene un testimonio de muestra y muestra un placeholder donde debería estar su fotografía. “Diseños Personalizados” también depende de grandes placeholders. En un servicio íntimo y de alto compromiso, la ausencia de rostro, atelier, proceso y prueba social convierte una narrativa cálida en una promesa difícil de verificar.

El tercer problema es de continuidad. Cada página nueva está bien estructurada de manera aislada, pero el sistema no conecta esas páginas como una conversación única. Se repiten mensajes y CTA, mientras faltan respuestas decisivas: quién es Ross, dónde está el atelier, qué disponibilidad existe, qué ocurre con el catálogo, cuánto tiempo se recomienda anticipar y cómo se confirma realmente una visita.

### Fortalezas

- **Propuesta emocional diferenciada.** El lenguaje prioriza reconocimiento, libertad, cuidado y personalización, alineado con `docs/MANIFIESTO.md`.
- **Claridad comercial en la página del vestido.** Matilde comunica precio, ajustes incluidos y disponibilidad de personalización sin tácticas de presión.
- **Jerarquía editorial consistente.** Cormorant Garamond, Inter, crema, dorado, fondos cálidos y espacios amplios crean una base visual reconocible.
- **Fotografía protagonista donde ya existe material real.** Home, Promesa y Matilde ponen la imagen por delante de adornos o iconografía.
- **Reserva orientada a reducir ansiedad.** Explica el proceso antes del formulario, agrupa preguntas y anticipa el contacto posterior.
- **Arquitectura de datos en procesos, opciones y FAQ.** Facilita ampliar contenido sin reescribir la presentación.
- **Buenas bases técnicas.** App Router, `next/image`, metadata por vestido, HTML semántico en FAQ y validación nativa en el formulario.
- **Ausencia de presión artificial.** No hay urgencias, contadores, escasez ni lenguaje transaccional agresivo.

### Debilidades

- **P0: el recorrido de conversión está roto.** La mayoría de CTA críticos usa `href="#"`, anclas locales que no llevan a la ruta adecuada o un `<button>` sin acción.
- **P0: no existe navegación móvil.** A 900 px o menos `.nav` pasa a `display:none` sin menú alternativo.
- **P0: la reserva simula recepción sin backend.** La confirmación incluye el texto “Recibimos tu solicitud”, aunque después aclara que los datos no fueron enviados. La contradicción puede afectar seriamente la confianza si llega a producción.
- **P1: Ross no está presente.** No hay retrato real, biografía aprobada, firma, voz personal ni evidencia de su experiencia; la relación que se promete no llega a materializarse.
- **P1: prueba social no lista para producción.** “Historia real próximamente” y “Aquí sí me entienden” funcionan como contenido de muestra, no como testimonio verificable.
- **P1: Home termina demasiado pronto.** Presenta hero y promesa, pero no ofrece acceso funcional a colección, historia, personalización, prueba social, FAQ, ubicación o reserva.
- **P1: el catálogo es una promesa sin experiencia asociada.** Aparece como CTA principal en varias páginas, pero no existe destino ni explicación.
- **P1: faltan datos operativos que reducen incertidumbre.** Ubicación, modalidad, horarios, anticipación recomendada, acompañantes y eventuales condiciones de reserva quedan sin respuesta concreta.
- **P2: alta repetición narrativa.** “Historia”, “acompañarte”, “única”, “pensado para ti” y los dobles CTA se repiten hasta perder especificidad.
- **P2: componentes y estilos paralelos duplican patrones.** FAQ, timeline, encabezados editoriales, CTA finales, placeholders y grupos de acciones se implementan varias veces.

## Diagnóstico del recorrido completo

| Etapa | Pregunta de la novia | Respuesta actual | Riesgo de abandono | Prioridad |
| --- | --- | --- | --- | --- |
| Instagram → Home | “¿Este lugar es para mí?” | La promesa inclusiva es clara y cálida. | El CTA principal no hace nada y “Ver colección” usa `#`. | P0 |
| Home → Colección | “¿Qué vestidos tienen?” | La colección explica personalización y muestra una tarjeta real. | No existe enlace funcional desde Home o header; un solo vestido puede hacer sentir que la oferta es mínima. | P0/P1 |
| Colección → Vestido | “¿Me imagino en este vestido?” | Galería, precio, detalles y ajuste ayudan a decidir. | Los CTA de agenda, catálogo y personalizados usan `#`; no hay regreso visible a colección ni ayuda contextual. | P0 |
| Vestido → Nuestra Historia | “¿Quién me va a acompañar?” | El manifiesto comunica cuidado y respeto. | La navegación no lleva allí y la página no cuenta aún una historia personal de Ross. | P0/P1 |
| Historia → Personalizados | “¿Pueden crear lo que imagino?” | Proceso, inspiración y opciones hacen tangible el servicio. | Los CTA se desplazan dentro de la misma página, no a reserva; las imágenes son placeholders. | P0/P1 |
| Personalizados → Agenda | “¿Qué debo hacer ahora?” | El proceso está explicado con cercanía. | No existe enlace funcional hacia `/agenda-tu-experiencia`. | P0 |
| Solicitud | “¿Ya quedó reservada mi visita?” | Se muestra una confirmación emocional local. | El mensaje primero afirma recepción y luego admite que no hubo envío; no existe número de solicitud, canal ni plazo real. | P0 |

Conclusión del recorrido: la arquitectura narrativa sugiere una secuencia correcta, pero la arquitectura de navegación no la ejecuta. Antes de optimizar textos o animaciones se debe garantizar que cada decisión tenga un siguiente paso funcional y predecible.

## Quick Wins

Mejoras estimadas en menos de una hora cada una, una vez autorizado un sprint de implementación:

1. **P0 — Corregir los destinos de navegación.** Enlazar Colección con `/coleccion`, Nuestra Historia con `/nuestra-historia`, Diseños Personalizados con `/disenos-personalizados` y Agenda con `/agenda-tu-experiencia`.
2. **P0 — Convertir todos los CTA de agenda en enlaces reales.** Reemplazar botones sin acción, `href="#"` y anclas internas falsas por la ruta de reserva.
3. **P0 — Definir temporalmente el CTA de catálogo.** Si el catálogo aún no existe, cambiar la acción por una invitación honesta a solicitarlo dentro de la reserva, o retirarla hasta que tenga destino.
4. **P0 — Corregir la confirmación local.** Mientras no exista envío, usar “Esta demostración está lista para conectarse” y nunca “Recibimos tu solicitud”.
5. **P1 — Añadir metadata específica a Colección.** Actualmente hereda el título y descripción globales.
6. **P1 — Añadir un enlace “Volver a la colección” en la página del vestido.** Mejora orientación y reduce dependencia del botón Atrás.
7. **P1 — Indicar claramente la condición del formulario.** Antes del envío, explicar si es una solicitud de contacto o una reserva confirmada; son compromisos distintos.
8. **P1 — Eliminar o esconder contenido de muestra en producción.** No publicar “Historia real próximamente” como prueba social.
9. **P2 — Mejorar los `alt` genéricos de Home.** “Novias XL Atelier” no describe la fotografía ni lo que aporta al contexto.
10. **P2 — Añadir `aria-label` al `<nav>`.** Por ejemplo, “Navegación principal”.
11. **P2 — Incorporar foco visible consistente en header, enlaces secundarios y tarjetas enlazadas.** No depender solamente de hover.
12. **P2 — Añadir `sizes` a imágenes responsive con `fill` o anchos variables.** Permite que Next entregue recursos más adecuados.
13. **P2 — Evitar una fecha matrimonial pasada mediante validación mínima.** Complementar `required` con una fecha mínima apropiada.

## Alto Impacto

### 1. Reparar el embudo de extremo a extremo — P0

Crear un camino funcional y medible:

Instagram → landing relevante → colección o personalizados → prueba de confianza → agenda → solicitud enviada → confirmación real.

Cada CTA debe tener un solo propósito identificable. La acción primaria constante debe ser “Agenda tu experiencia”; la secundaria puede ser “Solicita el catálogo” únicamente cuando exista una experiencia real detrás.

**Impacto esperado:** elimina el mayor bloqueo observable de conversión.  
**Métrica:** CTR de CTA a agenda, inicio de formulario, tasa de envío y errores por destino.

### 2. Hacer visible a Ross y al atelier — P1

La futura novia quiere saber quién la recibirá, cómo será tratada y dónde ocurrirá la experiencia. Se necesitan fotografía real, historia aprobada, palabras en primera persona, atelier y proceso auténtico. No basta con afirmar cercanía; hay que demostrarla.

**Impacto esperado:** aumenta confianza antes de compartir datos personales.  
**Métrica:** avance desde Nuestra Historia hacia Agenda, profundidad de scroll y respuestas cualitativas.

### 3. Activar una reserva real y transparente — P0

Conectar el formulario con un canal persistente, incluir estados de envío, errores, reintento, consentimiento y confirmación verificable. Diferenciar “solicitud recibida” de “hora confirmada”. Informar el plazo de respuesta real.

**Impacto esperado:** transforma intención en lead recuperable y evita pérdida silenciosa.  
**Métrica:** envíos exitosos, fallos, tiempo de respuesta y porcentaje de solicitudes confirmadas.

### 4. Crear navegación móvil completa — P0

La llegada desde Instagram será predominantemente móvil como hipótesis razonable, pero hoy la navegación desaparece. Se necesita menú accesible, CTA de agenda visible y rutas reales, sin ocultar contenido crítico.

**Impacto esperado:** permite explorar y convertir desde el canal de adquisición planteado.  
**Métrica:** CTR móvil, páginas por sesión, abandono de Home y conversión por dispositivo.

### 5. Incorporar prueba social auténtica — P1

Publicar historias aprobadas con nombre o iniciales consentidas, contexto de la experiencia y fotografía real cuando exista autorización. Priorizar lo que la novia temía, cómo fue acompañada y cómo terminó sintiéndose; evitar testimonios genéricos.

**Impacto esperado:** reduce riesgo percibido y valida la promesa inclusiva.  
**Métrica:** interacción con historias y avance a reserva después de verlas.

### 6. Completar Home como puerta de entrada — P1

Home necesita orientar sin obligar a seguir un orden largo: propuesta, caminos Colección/Personalizados, evidencia real, experiencia, Ross y CTA final. Una novia preparada debe poder reservar directamente; una novia exploratoria debe poder construir confianza.

**Impacto esperado:** adapta el recorrido a distintas intenciones y reduce pasos innecesarios.  
**Métrica:** distribución de clics por camino y conversión asistida por sección.

## UX

1. **P0 — Navegación global no funcional.** `components/layout/Header.tsx` usa `#coleccion`, `#atelier`, `#nosotros` y `#agenda`, anclas que no existen de forma consistente en las páginas. La usuaria no recibe cambio de página ni explicación.
2. **P0 — Navegación móvil ausente.** `styles/header.css` oculta `.nav` por completo bajo 900 px. Desde Instagram, la usuaria queda con el logo como única navegación global.
3. **P0 — CTA sin resultado.** Home presenta “Agenda tu experiencia” como `<button>` sin evento y “Ver colección” con `href="#"`. La página del vestido repite destinos `#` cinco veces entre hero, personalización y cierre.
4. **P0 — Personalizados no conduce a Agenda.** Sus CTA apuntan a `#agenda-personalizada`, que es la propia sección final, y desde allí vuelven a esa misma ancla.
5. **P1 — Nuestra Historia tampoco conduce a Agenda.** Sus CTA apuntan a `#agenda`, ubicado en el CTA final de la misma página, no a la ruta de reserva.
6. **P1 — El recorrido obligatorio es demasiado largo si se interpreta literalmente.** Una novia lista para reservar no debería atravesar seis páginas. La navegación debe permitir atajos según intención sin perder el relato.
7. **P1 — Falta orientación en páginas interiores.** No hay breadcrumbs, estados activos en navegación, pie de página ni rutas de retorno claras.
8. **P1 — “Reserva” y “solicitud” se mezclan.** El título de página habla de reservar, pero el formulario envía una solicitud y luego el equipo contactaría. Debe explicarse desde el hero que la hora aún no queda confirmada.
9. **P1 — Faltan expectativas operativas.** No se comunica plazo de respuesta, ubicación, canal de contacto, disponibilidad ni qué debe preparar la novia.
10. **P2 — El formulario sigue siendo largo en móvil.** Aunque el tono es conversacional, todos los campos aparecen en una sola superficie extensa. Conviene validar si agrupar en dos pasos reduce carga sin ocultar el progreso.
11. **P2 — La fecha del matrimonio exige una precisión que algunas novias no tienen.** Considerar “Aún no tengo fecha” o fecha aproximada para no excluir exploración temprana.
12. **P2 — El teléfono usa un patrón rígido sin ejemplo visible.** La validación puede fallar sin que la novia sepa el formato esperado hasta intentar enviar.
13. **P2 — El formulario no conserva progreso.** En una futura integración, un error de red o navegación accidental podría obligar a repetir información emocional.

## Conversión

1. **P0 — No hay conversión técnicamente posible.** El único formulario no transmite datos y los CTA no llegan a él.
2. **P0 — No existe medición del embudo.** Sin eventos no puede conocerse qué página inspira, dónde se abandona ni qué CTA funciona.
3. **P1 — Exceso de CTA duplicados sin destino.** “Agenda” y “Catálogo” aparecen juntos en varias páginas, pero su repetición no añade claridad porque ambas acciones carecen de desenlace.
4. **P1 — Falta prueba de confianza junto al momento de pedir datos.** La reserva no incluye rostro de Ross, ubicación, testimonio breve, indicadores de privacidad o un canal alternativo visible.
5. **P1 — La colección tiene un único vestido.** Esto puede generar una interpretación de inventario escaso, aunque el diferencial sea la personalización.
6. **P1 — El precio aparece solamente en la ficha.** Es positivo por transparencia, pero faltan marcos de precio para diseños personalizados o una explicación honesta de cómo se cotizan.
7. **P2 — No existe CTA contextual después de una acción de alta intención.** Cambiar imágenes de galería, leer personalización o abrir FAQ podría ser un momento oportuno para una invitación discreta, no invasiva.
8. **P2 — No hay alternativa para quien aún no quiere reservar.** El catálogo podría cumplir esa función si se implementa con una promesa clara, privacidad y entrega inmediata o con plazo explícito.

## Contenido

1. **P1 — “Nuestra Historia” no cuenta todavía una historia.** Reorganiza el manifiesto, pero no presenta origen, trayectoria, motivación o voz personal de Ross. El título de la ruta crea una expectativa que no se cumple.
2. **P1 — El contenido de muestra reduce credibilidad.** “Historia real próximamente” no debe convivir con una sección titulada “Historias reales” en una experiencia pública.
3. **P1 — Faltan respuestas concretas.** El tono tranquiliza, pero muchas FAQ postergan la información a una conversación posterior. La calidez no debe reemplazar claridad operativa.
4. **P2 — Repetición semántica alta.** “Tu historia”, “acompañarte”, “única”, “para ti” y “conversación” aparecen de manera transversal. Mantener la voz exige variar evidencia y especificidad, no solamente vocabulario.
5. **P2 — El diferencial tarda en volverse concreto.** Home dice que existen colección y diseño exclusivo, pero no explica enseguida que el vestido puede elegirse, adaptarse o crearse desde cero.
6. **P2 — La voz de Ross no está identificada.** La marca habla como “nosotras/nosotros”, pero la usuaria no sabe qué frases pertenecen a Ross ni quién la acompañará.
7. **P2 — Faltan detalles sensoriales y verificables.** Telas, pruebas, decisiones, formas de acompañamiento y escenas del atelier harían que la posibilidad se sienta real.
8. **P3 — Algunos titulares son intercambiables.** Expresiones como “el vestido con el que siempre soñaste” son cálidas pero comunes; conviene equilibrarlas con formulaciones propias de la marca.

## Diseño

1. **P1 — Placeholders dominantes rompen la ilusión de lujo.** En Nuestra Historia y Diseños Personalizados ocupan el espacio reservado al contenido de mayor confianza.
2. **P1 — Ausencia de rostro humano en páginas decisivas.** La fotografía existente presenta vestidos, pero no hace visible la relación con Ross ni el ambiente real del servicio.
3. **P2 — Buena consistencia de base.** Paleta cálida, serif editorial, radios suaves, sombras discretas y espacio amplio hacen que las páginas se perciban como familia.
4. **P2 — Las páginas nuevas comparten una fórmula demasiado visible.** Kicker + gran titular + lista numerada + tarjetas + CTA oscuro se repite. La consistencia empieza a sentirse como plantilla y reduce singularidad narrativa.
5. **P2 — Home está visualmente menos desarrollada que las páginas interiores.** Su final abrupto crea desequilibrio en profundidad y percepción de producto terminado.
6. **P2 — El dorado se usa correctamente como acento, pero algunos textos secundarios deben verificarse sobre beige.** `--text-light` y textos pequeños pueden acercarse al límite de contraste según tamaño y peso real renderizado.
7. **P3 — Falta un sistema visual para estados activos y orientación.** Navegación actual, breadcrumbs, selección de ruta y progreso del formulario necesitan una convención compartida.

## Responsive

### Mobile — P0/P1

- **P0:** la navegación desaparece totalmente bajo 900 px.
- **P1:** Home apila correctamente hero y acciones, pero el hero de `100vh` más header puede retrasar contenido relevante en pantallas bajas.
- **P1:** titulares con `14vw` pueden ocupar muchas líneas en equipos estrechos o con zoom de texto.
- **P1:** los placeholders mantienen alturas mínimas de 350–360 px y consumen una pantalla completa sin aportar evidencia real.
- **P2:** el formulario pasa a una columna y el CTA ocupa todo el ancho, decisiones apropiadas para interacción táctil.
- **P2:** conviene comprobar teclado virtual, selectores de fecha, mensajes de error nativos, zoom al 200 % y textos largos reales.

### Tablet — P0/P2

- **P0:** tablets bajo 900 px sufren la misma ausencia de navegación.
- **P2:** las grillas colapsan de forma razonable, pero varios cambios ocurren en 900/960 px y deben probarse cerca de esos límites para evitar saltos perceptibles.
- **P2:** la galería del vestido pasa a una columna y conserva miniaturas; verificar área táctil y desplazamiento horizontal con cinco o más imágenes.

### Desktop — P1/P2

- **P1:** el recorrido depende del header defectuoso pese a tener espacio suficiente para navegación completa.
- **P2:** anchos de lectura y espacios son adecuados para una experiencia editorial.
- **P2:** secciones de 120–140 px producen calma, pero en páginas largas pueden amplificar repetición y distancia hasta el CTA. Conviene medir profundidad de scroll antes de reducirlos.

## Accesibilidad

1. **P0 — No existe alternativa móvil a la navegación oculta.** Esto afecta a todas las personas, incluidas quienes navegan con teclado, zoom o viewport reducido.
2. **P1 — Foco inconsistente.** Las páginas nuevas definen foco para varios CTA y FAQ, pero el header, enlaces de Home y tarjetas de colección no tienen un tratamiento explícito uniforme.
3. **P1 — Jerarquía de Colección incompleta.** Después del `h1`, las tarjetas usan `h3` sin un `h2` que nombre el listado.
4. **P1 — Texto alternativo demasiado genérico en Home.** `alt="Novias XL Atelier"` no describe la imagen hero. Los alt de la galería Matilde son más útiles y marcan el estándar correcto.
5. **P1 — Placeholders con `role="img"` anuncian fotografías que no existen.** En producción podrían confundir a tecnologías de asistencia y presentar contenido interno como experiencia real.
6. **P2 — FAQ con `details/summary` ofrece una base accesible.** Debe comprobarse que el signo “+” y su rotación no sean la única señal visual del estado; el estado nativo sí queda disponible semánticamente.
7. **P2 — La galería usa botones, `aria-label` y `aria-pressed`.** Es una implementación sólida; falta validar orden de foco y visibilidad del estado en contraste alto.
8. **P2 — El formulario tiene `label`, `fieldset`, `legend`, tipos y `required`.** Son buenas bases. Faltan mensajes de error propios asociados con `aria-describedby` si se busca una experiencia realmente cercana.
9. **P2 — Consentimiento insuficientemente informado.** No existe enlace a política de privacidad, responsable de datos, finalidad completa ni forma de retirar consentimiento.
10. **P2 — No se observa enlace “Saltar al contenido”.** Con un header repetido, mejora la navegación por teclado.
11. **P2 — Revisar contraste con medición.** Especial atención a `--text-light` (`#6E6E6E`), texto blanco secundario con opacidad y captions pequeños sobre beige u oscuro.
12. **P3 — Verificar reflow a 320 px y zoom 400 %.** El CSS parece adaptarse, pero esto requiere prueba visual, no puede certificarse solamente desde las reglas.

## SEO

1. **P1 — Colección no tiene metadata específica.** Hereda “Novias XL Atelier”, perdiendo intención de búsqueda y diferenciación en resultados.
2. **P1 — No existen sitemap ni robots.** No se encontraron convenciones `sitemap` o `robots` en `app/`.
3. **P1 — No existen imágenes Open Graph ni metadata social específica.** La llegada desde Instagram hace especialmente relevante que los enlaces compartidos tengan una presentación cuidada.
4. **P2 — No se define `metadataBase`, canonical ni alternates.** Deben incorporarse cuando exista dominio final para consolidar señales.
5. **P2 — No hay datos estructurados.** Evaluar `LocalBusiness`, `Product`, `BreadcrumbList` y FAQ solamente cuando el contenido visible y los datos oficiales estén completos.
6. **P2 — Las rutas principales sí usan un único `h1`.** Es una fortaleza estructural; Colección necesita corregir el salto a `h3`.
7. **P2 — La ficha Matilde tiene metadata dinámica específica.** Buen patrón para escalar el catálogo.
8. **P2 — La descripción SEO de Matilde centra “tallas XL”.** Revisar si esa formulación respeta la regla del manifiesto de no convertir la talla en centro de identidad y si coincide con la estrategia de búsquedas.
9. **P3 — Faltan contenido local y señales geográficas.** Ciudad, dirección y área de servicio ayudarán cuando sean oficiales.
10. **P3 — Validar indexación de páginas con contenido provisional.** Nuestra Historia y Personalizados no deberían posicionarse con placeholders o prueba social ficticia.

## Performance

1. **P1 — Medir antes de optimizar.** Ejecutar Lighthouse móvil sobre producción o una build servida, Web Vitals reales y pruebas en red móvil chilena. El build correcto no equivale a una experiencia rápida.
2. **P2 — `next/image` está utilizado en todas las fotografías reales.** Es una base positiva para estabilidad y formatos modernos.
3. **P2 — Añadir `sizes` a imágenes responsive.** Hero usa `fill` y las galerías se presentan a tamaños variables; sin `sizes` puede descargarse una variante mayor de la necesaria.
4. **P2 — Revisar el peso de la imagen Promise.** Es el archivo actual más pesado, aproximadamente 327 KB; debe evaluarse por calidad percibida y LCP, no comprimirse a ciegas.
5. **P2 — Se cargan siete pesos de Cormorant Garamond.** La interfaz parece usar principalmente 400–600; reducir pesos tras inventario puede disminuir transferencia tipográfica.
6. **P2 — Header con `backdrop-filter` fijo.** Puede aumentar coste de composición en móviles de gama baja; medir antes de decidir.
7. **P2 — DressHero es un Client Component por la galería.** Es justificable, pero conviene mantener el resto de la ficha en servidor como sucede actualmente.
8. **P3 — CSS global fragmentado por ruta.** Next advierte que estilos globales importados en páginas pueden persistir al navegar. Los selectores están mayormente prefijados, pero CSS Modules ofrecerían aislamiento y carga más predecible.
9. **P3 — No existe inventario de prioridades de carga.** Reservar `priority` solamente para la imagen LCP de cada página real y mantener el resto en lazy loading.

## Arquitectura

1. **P1 — Unificar CTA navegables.** `Button` solo renderiza `<button>`, por lo que cada página recrea enlaces con clases globales. Se necesita una abstracción que conserve semántica de enlace o botón según acción.
2. **P1 — Centralizar rutas y acciones comerciales.** Agenda y catálogo aparecen con destinos distintos o inexistentes. Una única fuente de verdad evita nuevos enlaces rotos.
3. **P2 — Unificar FAQ.** `FAQCustom` y `BookingFAQ` tienen estructura y estilos casi idénticos.
4. **P2 — Unificar recorridos numerados.** `ExperienceTimeline`, `HowItWorks` y `BookingSteps` resuelven el mismo patrón con nombres y CSS paralelos.
5. **P2 — Unificar encabezados editoriales y CTA finales.** Kicker, `h2`, introducción, acciones y superficies oscuras se repiten en varias familias.
6. **P2 — Definir un componente de placeholder solo para entornos internos.** Debe resultar imposible publicarlo accidentalmente o anunciarlo como imagen real.
7. **P2 — Separar contenido de presentación.** Datos de FAQ, procesos y opciones ya siguen esta dirección; extenderla a navegación, CTA, testimonios y textos comerciales aprobados.
8. **P2 — El Header no necesita ser Client Component en su estado actual.** Puede mantenerse en servidor hasta incorporar una interacción móvil; cuando exista, aislar solamente el control interactivo.
9. **P3 — Revisar CSS global acumulado.** `app/globals.css` contiene definiciones históricas y overrides duplicados de Dress Card. Esto aumenta deuda visual y dificulta conocer la regla vigente.

## Consistencia y voz de marca

### Lo que sí se mantiene

- La novia aparece antes que la transacción.
- Se ofrece colección, adaptación y diseño desde cero como caminos válidos.
- El tono evita juicio, presión, escasez y lenguaje de e-commerce.
- La estética transmite calma, feminidad y cuidado.
- Las páginas nuevas respetan la paleta y jerarquía editorial documentadas.

### Lo que rompe la promesa

- Un CTA que no responde contradice “claridad que tranquiliza”.
- Un menú que desaparece contradice accesibilidad y acompañamiento.
- Un mensaje que dice “recibimos” sin haber enviado contradice honestidad.
- Un testimonio de muestra bajo “Historias reales” contradice representación honesta.
- Hablar de Ross sin mostrar su rostro, historia o voz deja incompleta la relación prometida.
- Posponer casi toda información operativa hasta el contacto puede sentirse cálido, pero no suficientemente claro para decidir.

La voz general se alinea con el Manifiesto, pero todavía no puede describirse como “voz de Ross”. Es una voz de marca coherente y cuidada; falta evidencia personal para que se sienta como una conversación con la fundadora.

## Roadmap recomendado

## Versión 1.1 — Recorrido confiable y convertible

Objetivo: que una novia pueda llegar desde Instagram, comprender la propuesta y enviar una solicitud real sin callejones sin salida.

1. Corregir navegación desktop y crear navegación móvil accesible.
2. Conectar todos los CTA a destinos reales y definir el camino del catálogo.
3. Implementar envío persistente del formulario con estados de carga, error, reintento y confirmación real.
4. Explicar que se solicita contacto y que la hora se confirma después; informar plazo real de respuesta.
5. Retirar contenido de muestra y placeholders de cualquier despliegue público.
6. Añadir metadata de Colección, sitemap, robots, metadata social y canonical cuando exista dominio.
7. Corregir foco, jerarquía de encabezados, alt y privacidad del formulario.
8. Instrumentar eventos mínimos: vista de ruta, CTA, inicio, error y envío de formulario.

**Criterio de salida:** el 100 % de los CTA conduce a un destino válido, la navegación funciona con teclado y móvil, y cada solicitud exitosa queda registrada y confirmada.

## Versión 1.2 — Evidencia humana y optimización

Objetivo: elevar confianza y conversión con contenido real y aprendizaje de usuarias.

1. Incorporar fotografías reales de Ross, atelier, pruebas, confección y novias con consentimiento.
2. Publicar la historia aprobada de Ross y testimonios verificables.
3. Completar Home con caminos por intención, prueba social y CTA final.
4. Definir contenido operativo: ubicación, horarios, tiempos, acompañantes, anticipación y proceso de cotización.
5. Implementar catálogo real o una entrega claramente definida.
6. Ejecutar pruebas moderadas con futuras novias en desktop y móvil.
7. Analizar embudo por canal y dispositivo; ajustar orden y cantidad de CTA con datos.
8. Medir Core Web Vitals, contraste, reflow, zoom y lectores de pantalla.
9. Consolidar componentes repetidos de FAQ, timeline, encabezados y CTA.

**Criterio de salida:** al menos cinco usuarias objetivo completan la reserva sin ayuda, comprenden qué ocurrirá después y pueden explicar por qué confiarían en Ross.

## Versión 2.0 — Servicio conectado y personalizado

Objetivo: convertir el sitio en una extensión operativa del atelier sin perder humanidad.

1. Integrar CRM como fuente de seguimiento y evitar pérdida de solicitudes.
2. Conectar disponibilidad real con Calendar sin prometer una cita antes de confirmarla.
3. Incorporar WhatsApp como continuidad contextual, con consentimiento y mensaje preparado.
4. Integrar Asesor Inteligente para orientar, no sustituir la conversación humana.
5. Personalizar el seguimiento según interés: colección, diseño personalizado o indecisión.
6. Crear panel de contenido aprobado para vestidos, testimonios, FAQ y datos operativos.
7. Implementar experimentación ética sobre jerarquía y mensajes, nunca sobre presión o inseguridad corporal.
8. Medir el recorrido completo hasta visita realizada y no solamente formularios enviados.

**Criterio de salida:** la experiencia digital y la atención del atelier comparten contexto, la novia no repite su historia y el equipo puede medir desde inspiración hasta visita confirmada.

## Métricas recomendadas

Para convertir la auditoría en evidencia continua:

- CTR de Instagram a página de llegada;
- CTR de Home a Colección, Personalizados, Historia y Agenda;
- apertura de ficha de vestido;
- interacción con galería;
- clic en CTA de agenda por página y posición;
- inicio de formulario;
- error de validación por campo;
- abandono del formulario;
- solicitud enviada correctamente;
- tiempo hasta primer contacto;
- solicitud → cita confirmada;
- cita confirmada → visita realizada;
- conversión segmentada por dispositivo y fuente;
- respuesta cualitativa: “¿Qué te hizo confiar o dudar antes de escribirnos?”.

No se recomienda optimizar únicamente el número de leads. La métrica principal debe combinar solicitudes calificadas, visitas efectivamente realizadas y percepción de confianza.

## Decisión recomendada

No iniciar nuevas páginas antes de cerrar Versión 1.1. El producto ya tiene suficiente narrativa para evaluar interés, pero todavía no cuenta con la conectividad mínima para transformar ese interés en una relación real.

La prioridad no es añadir más persuasión. Es cumplir las promesas que la interfaz ya hace: orientar, responder, escuchar y permitir que una novia llegue hasta Ross sin perderse ni dudar de si su mensaje fue recibido.
