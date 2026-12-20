# Planes de estudio por tecnología (formato guiado)

Cada ruta de Forja tiene acá su plan de estudio: para quién es, qué va a poder hacer la persona al terminar, en qué
orden se aprenden los temas y qué lección cubre cada uno. El plan se escribe **antes** que las lecciones y las
lecciones lo siguen. Formato de lección: `docs/LESSON_GUIDE.md` (la vara de calidad son `src/content/tracks/aws/modelo.ts`).

## Proceso para convertir una ruta al formato guiado

1. **Leer** `docs/LESSON_GUIDE.md`, `src/content/types.ts`, las lecciones modelo `src/content/tracks/aws/modelo.ts`,
   el compositor `src/content/tracks/aws.ts`, y la ruta actual (`src/content/tracks/<archivo>.ts`): su temario es la
   cobertura mínima. De `docs/CONTENT_GUIDE.md` valen las convenciones de código, marcado y slugs; **su regla de
   10–12 lecciones largas quedó reemplazada** por el formato guiado.
2. **Escribir el plan** en `docs/curriculum/<slug-de-la-ruta>.md` con la plantilla de abajo.
3. **Escribir las lecciones** siguiendo el plan:
   - Entre **18 y 24 lecciones** por tecnología (rutas de conceptos que cubren varias habilidades: hasta 30).
   - En archivos de hasta 8 lecciones: `src/content/tracks/<archivo>/parte-a.ts`, `parte-b.ts`, … Cada uno
     exporta `const lessons: Lesson[]` por defecto.
   - El compositor `src/content/tracks/<archivo>.ts` (mismo nombre de archivo que hoy) arma la ruta como el de AWS:
     `order` con los slugs, `format: "guiado"`, mismo `slug`, `skillIds` e `icon` que la ruta actual, `title` y
     `description` pensados para alguien que empieza, `fastTrack` para quien ya tiene experiencia, y
     **`legacySlugs`**: cada slug de la ruta anterior → la lección nueva que mejor cubre ese tema.
   - Slugs nuevos en kebab-case, prefijados con el `skillId`, descriptivos y distintos de los anteriores si el
     contenido cambió (un slug anterior puede reutilizarse si la lección cubre exactamente el mismo tema).
   - `module`: nombres de etapa que cuenten la progresión ("Primeros pasos", "El día a día", "En producción"…).
   - `practice`: enlaza los ejercicios existentes de `src/content/exercises/<skillId>.ts` en la lección donde la
     persona ya sabe lo necesario para resolverlos. Cada ejercicio existente debe quedar enlazado al menos una vez.
4. **Validar** hasta que diga `✔ contenido válido`:
   `cd /home/claude/forja-mentor && npx tsx scripts/validate-content.mts <skillId>`

## Calidad (lo que más importa)

- Pensado para alguien que **nunca usó la tecnología**: problema primero, una idea por lección, cero jerga sin
  explicar, analogías fieles, preguntas de comprensión con casos reales.
- Profundidad: al terminar la ruta la persona tiene que poder trabajar con la tecnología en un equipo real. Las
  últimas lecciones cubren producción: testing, seguridad específica, rendimiento, despliegue y errores comunes.
- En rutas de lenguajes, frameworks y herramientas, **el código es protagonista**: la mayoría de las lecciones lleva
  un bloque `code` corto (≤ 15 líneas), correcto, idiomático y explicado en el texto.
- Vigente a fines de 2026. Si no estás seguro de un detalle que depende de la versión, verifícalo (búsqueda web) o
  explica el concepto sin atarlo a la versión. Nada de cifras inventadas.
- Español neutro con tuteo ("tú puedes"), sin voseo.

## Plantilla del plan (`docs/curriculum/<slug>.md`)

```markdown
# <Título de la ruta>

**Para quién:** …  
**Al terminar vas a poder:** 3–5 resultados concretos.  
**Antes conviene:** rutas de Forja recomendadas (o "nada").  
**Duración estimada:** suma de minutos de las lecciones.

## Temario

### <Módulo 1>
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `skill-...` Título | Al terminar vas a poder… | 6 | — |

### <Módulo 2>
…

## Ruta rápida
Desde qué lección empezar con experiencia previa y por qué.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|

## Fuera de alcance
Qué no cubre la ruta y por qué (y dónde aprenderlo en Forja, si existe).
```

## Lo que no se toca

Ningún archivo fuera de los de tu ruta (`src/content/tracks/<archivo>.ts`, `src/content/tracks/<archivo>/`,
`docs/curriculum/<slug>.md` y, solo si la consigna lo pide, `src/content/quizzes/<skillId>.ts` y
`src/content/exercises/<skillId>.ts`). Nada de git, `npm install`, builds ni tests e2e.
