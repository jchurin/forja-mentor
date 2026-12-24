# Guía para escribir contenido de Forja

Forja es una plataforma en español (neutro, tuteo, tono de mentor cálido y técnicamente preciso, actualizado a 2026)
que enseña ingeniería de software. Cada **tecnología** tiene tres archivos, todos en TypeScript:

| Archivo | Exporta (`export default`) | Tipo |
|---|---|---|
| `src/content/tracks/<skillId>.ts` | `const track: Track` | `import type { Track } from "../types";` |
| `src/content/quizzes/<skillId>.ts` | `const questions: QuizQuestion[]` | `import type { QuizQuestion } from "../types";` |
| `src/content/exercises/<skillId>.ts` | `const exercises: Exercise[]` | `import type { Exercise } from "../exercise-types";` |

Lee primero `src/content/types.ts`, `src/content/exercise-types.ts`, `src/content/skills.ts` y los ejemplos de
`docs/exercise-examples.ts`. No modifiques ningún otro archivo del proyecto.

**Validación obligatoria** — cuando termines, ejecuta y corrige hasta que diga `✔ contenido válido`:

```bash
cd /home/claude/forja && npx tsx scripts/validate-content.mts <skillId> [<skillId2>]
```

El validador compila los archivos, revisa cantidades y formato, ejecuta tu **solución de referencia contra todos los
tests** (visibles y ocultos) y comprueba que el **código inicial no pase** todos los tests. Si dice que una solución
de cierto lenguaje "NO se verificó" porque falta el compilador en la máquina, revisa esa solución con el máximo
cuidado a mano (C#, Kotlin, Swift y Dart).

## 1. La ruta (track) — cobertura profunda

- `slug` = el `skillId` (salvo rutas existentes, que conservan su slug), `kind: "tecnologia"`, `icon` = un emoji,
  `skillIds: ["<skillId>"]`, `title` atractivo y claro (p.ej. "Java de cero a producción"), `description` de 1–2 frases.
- **Entre 10 y 12 lecciones** que cubran la tecnología a fondo, de principiante a avanzado y producción. Agrúpalas con
  el campo `module` usando estos valores, en este orden:
  1. `"Fundamentos"` (3–4 lecciones) — modelo mental, instalación/herramientas, sintaxis o conceptos base.
  2. `"Intermedio"` (3–4) — lo que se usa todos los días en un trabajo real.
  3. `"Avanzado"` (2–3) — internals, concurrencia, rendimiento, patrones avanzados, casos borde.
  4. `"En producción"` (2) — testing, seguridad específica de la tecnología, observabilidad, despliegue,
     errores comunes y buenas prácticas de la industria.
- Cada lección: **600–1000 palabras** entre todos sus bloques; varios `h2`; párrafos, listas; **al menos un bloque
  de código correcto y realista**; **al menos un `callout`** (tip/warning/info); `keyTakeaways` de 3–5 puntos;
  `summary` ≤ 155 caracteres (es la meta description SEO); `minutes` realista (10–25); `level` coherente con el módulo.
- Slugs en kebab-case, únicos en toda la plataforma, **prefijados con el skillId** y descriptivos para SEO
  (p.ej. `java-colecciones-y-genericos`).
- Marcado inline permitido en textos: `código` entre backticks y **negrita**. Nada de HTML ni enlaces markdown.
  Si necesitas mostrar una etiqueta HTML en un texto, ponla entre backticks.
- Contenido original y vigente (versiones actuales: Java 21+, Python 3.13, React 19, Node 22/24, .NET 8/9, etc.).
- En los bloques de código usa template literals; escapa `` ` `` y `${` dentro (`` \` `` y `\${`).

## 2. El banco de preguntas (quiz)

- **75 preguntas exactas** (cada evaluación toma 30), ids `<skillId>-01`, `<skillId>-02`, … (si la tecnología ya tenía preguntas, conserva esas
  y sus ids, y agrega nuevas con el mismo prefijo existente).
- Dificultad: al menos 22 de nivel 1, 28 de nivel 2 y 20 de nivel 3. Cubre todos los módulos de la ruta.
- Exactamente 4 opciones de largo parecido (la correcta no puede delatarse por ser la más larga ni la más corta), distractores plausibles, la respuesta correcta repartida en las 4 posiciones,
  `explanation` de 1–2 frases. Preguntas conceptuales y de lectura de código ("¿qué imprime…?").

## 3. Ejercicios de código (estilo HackerRank)

**Entre 4 y 6 ejercicios** por tecnología, de dificultad creciente (al menos uno de dificultad 3), cada uno con
**2–3 tests visibles** y **3–5 tests ocultos** que cubran casos borde (vacío, negativos, grandes, repetidos, unicode
cuando aplique). Los tests ocultos son la validación real: diseñalos para que una solución incorrecta o "hardcodeada"
contra los visibles falle. Escribe un `starterCode` útil (esqueleto que compila pero no resuelve) y una `solution`
correcta y idiomática. `prompt` explica entrada, salida y un ejemplo; agrega 1–2 `hints`.

Elige el tipo según la tecnología:

- **`io`** (lenguajes): programa completo que lee stdin y escribe stdout. Lenguajes: `python`, `java` (clase
  `public class Main`), `csharp` (programa de nivel superior o `class Program` con `static void Main`), `cpp`
  (C++20), `c` (C17), `go` (`package main`), `rust`, `php` (empieza con `<?php`), `ruby`, `kotlin` (`fun main()`),
  `swift`, `dart` (`void main()`; leer con `stdin.readLineSync()` de `dart:io`), `bash`, `javascript`/`typescript`
  (en `io` JS/TS usa `readline()` para leer una línea —devuelve `undefined` al final—, `input` con toda la entrada y
  `console.log` para imprimir; **no hay Node.js**: sin `require`, `process`, `fs`).
  Solo biblioteca estándar, sin red, sin archivos, sin dependencias externas. Salida determinista; se compara línea a
  línea ignorando espacios finales. Formato de números explícito en el enunciado (p.ej. "dos decimales").
- **`function`** (JavaScript/TypeScript y frameworks del ecosistema JS: React, Next.js, Angular, Vue, Svelte, Node,
  Express, NestJS, React Native…): el usuario escribe funciones/clases de nivel superior (sin `export`, sin `import`,
  sin DOM, sin Node.js) y cada test evalúa una expresión `call` cuyo resultado JSON se compara con `expected`.
  Para frameworks, modela la **lógica real** del framework en JS puro: reducers y hooks como funciones puras,
  matching de rutas, middleware encadenado, validación de DTOs, pipes/guards, selectores, normalización de estado,
  cálculo de props derivadas, etc. Explica en el enunciado cómo se relaciona con el framework.
- **`sql`** (SQL, PostgreSQL, MySQL, SQLite, SQL Server): consulta sobre `schema` (DDL + datos). Se ejecuta en
  **SQLite**, así que usa SQL portable compatible con SQLite (CTEs, funciones de ventana, `CASE`, `COALESCE`,
  subconsultas, `JOIN`s). Para conceptos propios de un motor (p.ej. `DISTINCT ON`, `TOP`, `JSONB`, `AUTO_INCREMENT`)
  usa un ejercicio `config` de tipo `text`. Usa `setup` para variar datos en tests ocultos y `verify` para ejercicios
  de `INSERT/UPDATE/DELETE/CREATE`. Define `columns` en al menos un test visible.
- **`config`** (HTML/CSS, Tailwind, Docker, Kubernetes, Terraform, GitHub Actions, AWS/Azure/GCP, Linux/Git como
  texto de comandos, MongoDB/Elasticsearch como JSON de consulta, Redis como comandos): el usuario escribe un archivo
  (`yaml`, `json`, `dockerfile`, `hcl`, `html`, `css`, `text`) y lo validan funciones `test(ctx)` que **tú escribes**
  en TypeScript. `ctx.raw` es el texto, `ctx.lines` las líneas sin comentarios ni vacías y `ctx.data` el objeto
  parseado (YAML/JSON) o el árbol de `node-html-parser` (HTML: `ctx.data.querySelector(...)`,
  `.querySelectorAll(...)`, `.getAttribute(...)`, `.textContent`). Si hay varios documentos YAML (`---`), `ctx.data`
  es un array. Cada chequeo devuelve `true` o un **mensaje en español que diga qué corregir**. Escribe los chequeos
  de forma defensiva (`?.`, verifica tipos) para que nunca lancen excepciones con entradas raras.

Cosas que el validador rechaza: menos de 4 ejercicios, menos de 2 tests visibles o 3 ocultos, soluciones que fallan,
código inicial que ya pasa todo, ids duplicados o que no empiezan con el `skillId`.

## 4. Calidad

Escribe como un ingeniero senior que enseña: ejemplos realistas, por qué y no solo cómo, errores comunes, trade-offs,
seguridad. Nada de relleno. Revisa la corrección técnica de cada afirmación y de cada bloque de código.
