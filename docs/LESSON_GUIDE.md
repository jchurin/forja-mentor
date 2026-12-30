# Guía de lecciones "guiadas" de Forja

Esta guía reemplaza a la forma anterior de escribir lecciones (textos largos tipo documentación). La meta es que
**una persona sin experiencia entienda, no se aburra y quiera seguir**. Una lección guiada se siente como un buen
profesor explicándote algo en persona, no como un manual.

Lee también las dos lecciones modelo en `src/content/tracks/aws/modelo.ts`: son la vara de calidad.

## Principios

1. **Un solo concepto por lección.** Si para explicarlo necesitas otro concepto nuevo, ese otro va en su propia lección
   (antes). Mejor 3 lecciones de 5 minutos que una de 15.
2. **Primero el problema, después la solución.** Abre con una situación concreta y cercana ("tienes una app en tu
   compu y quieres que la use gente…"). El concepto aparece como respuesta a ese problema. Nunca abras con una
   definición ni con una lista.
3. **Cero jerga sin explicar.** Cada término técnico nuevo se presenta con un bloque `term` la primera vez que
   aparece, con una definición en lenguaje cotidiano. Máximo 4–5 términos nuevos por lección. Si un término no es
   necesario para entender esta lección, no lo menciones.
4. **Analogías.** Cada concepto abstracto lleva una comparación con algo cotidiano (`callout` con `tone: "analogy"`):
   la luz eléctrica, un edificio, un supermercado, una tarjeta de visitante. La analogía debe ser fiel; di dónde se
   rompe si puede confundir.
5. **El lector participa cada 2–3 párrafos.** Intercala preguntas `check` (mínimo 2 por lección), un `try` (pensar o
   hacer algo), un `diagram` o una tabla `compare`. Nunca más de 3 bloques de texto seguidos.
6. **Párrafos cortos.** Máximo ~70 palabras por párrafo (el validador corta en 90). Frases simples. Voz activa.
   Tuteo neutro ("tú puedes", "si quieres"), sin voseo ni modismos regionales fuertes.
7. **Ejemplos reales y locales.** Apps que la gente usa (tiendas online, apps de delivery, bancos), regiones y
   situaciones de Latinoamérica cuando aplique (por ejemplo, la región de São Paulo `sa-east-1`).
8. **Honestidad.** Si algo cuesta dinero, dilo. Si hay un error típico de principiante, adviértelo (`callout` warning).
   Nada de cifras inventadas: si no estás seguro de un número exacto, habla en términos relativos.
9. **Cierre que conecta.** Termina adelantando qué viene después y por qué importa.

## Estructura de una lección

```
objective   "Al terminar vas a poder…": una frase con un verbo concreto (elegir, explicar, leer, crear, decidir).
blocks:
  p         el problema / la situación (2–4 frases)
  callout   analogy: la comparación cotidiana
  term      la palabra nueva central
  h2        primera idea
  p / list  explicación corta
  diagram   o compare: el concepto en una imagen
  check     ¿lo entendiste?
  h2        segunda idea (aplicación práctica, cómo se usa en la vida real)
  p
  try       tarea corta para pensar o hacer, con respuesta escondida
  callout   warning: el error típico de principiante (si aplica)
  check     pregunta de aplicación (un caso, no una definición)
  h2        "Lo que viene" (1 párrafo corto)
keyTakeaways  3–4 ideas, una frase cada una
practice      ids de ejercicios de código relacionados (si existen)
```

No es una plantilla rígida, pero cada lección debe tener: objetivo, problema inicial, al menos un `term` (salvo
lecciones de repaso), al menos una analogía, al menos un `diagram`/`compare`/`try` y al menos dos `check`.

## Bloques disponibles (`src/content/types.ts`)

| Bloque | Para qué |
|---|---|
| `p`, `h2`, `list` | Texto. Listas de 3–5 ítems cortos. |
| `term` | `{ term, definition }` Palabra nueva explicada en una frase cotidiana. |
| `callout` | `tone`: `analogy` ("Piénsalo así"), `tip`, `warning`, `info`. |
| `check` | `{ question, options (3–4), answer (índice), explanation }`. Preguntas de **comprensión o aplicación** con un caso; los distractores son errores reales que comete un principiante. La explicación dice por qué la correcta es correcta. |
| `try` | `{ prompt, answer }`. Algo para pensar o hacer en 1–2 minutos. La respuesta se muestra al pedirla. |
| `diagram` | `layout: "flow"` (2–6 pasos con flechas: `nodes`) o `layout: "nested"` (cajas dentro de cajas: `root` con `children`). `label` corto, `sub` opcional (≤ 40 caracteres), `highlight` para resaltar. Siempre con `caption` que explique qué mirar. |
| `compare` | Tabla de 2–3 columnas: `{ caption, columns, rows: [{ label, values }] }`. |
| `code` | Solo cuando el código ayuda. Corto (≤ 15 líneas), comentado, y explicado línea por línea en el texto si es la primera vez. |

Marcado inline permitido: `código` y **negrita**. Sin HTML ni enlaces.

## Reglas que verifica el validador (formato guiado)

- Ruta con `format: "guiado"` y al menos 15 lecciones.
- Cada lección: `objective`; `minutes` entre 4 y 10; 300–950 palabras de texto (sin contar código); ≥ 2 `h2`
  recomendados (≥ 1 obligatorio); ≥ 2 `check`; ≤ 5 `term`; al menos un `diagram`, `compare` o `try`; párrafos de
  ≤ 90 palabras; ítems de lista de ≤ 35 palabras; nunca más de 3 bloques `p`/`list` seguidos; 3–6 `keyTakeaways`;
  `summary` ≤ 155 caracteres.
- `practice` solo con ids de ejercicios que existen.

```bash
npx tsx scripts/validate-content.mts aws
```

## Autocontrol antes de entregar

Lee cada lección imaginando a alguien que nunca usó la tecnología:
- ¿Entiende cada frase sin buscar nada en Google?
- ¿Hay algún término que aparece sin explicar? → `term` o quítalo.
- ¿Hay algún párrafo que se lee como una enumeración de servicios? → reescríbelo como historia o divídelo.
- ¿La pregunta `check` se puede responder solo memorizando una palabra? → cámbiala por un caso.
- ¿La correcta se nota por ser la opción más larga o la más detallada? → dale a las distractoras el mismo nivel de detalle (un porqué, una condición). El validador exige que la correcta sea la más larga en 40% o menos de las preguntas de la ruta y nunca más de 25% más larga que la distractora más larga (`npx tsx scripts/check-option-lengths.mts <ruta> --list`). El orden no importa: la pantalla mezcla las opciones.
- ¿Al terminar, la persona puede hacer lo que dice el `objective`?
