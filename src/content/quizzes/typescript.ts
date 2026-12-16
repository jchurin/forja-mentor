import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "ts-01",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Qué ocurre con los tipos de TypeScript al compilar a JavaScript?",
    options: [
      "Se convierten en validaciones en tiempo de ejecución",
      "Se eliminan y el resultado es JavaScript normal",
      "Se guardan en un archivo aparte que el navegador lee",
      "Se transforman en comentarios JSDoc obligatorios",
    ],
    answer: 1,
    explanation:
      "Los tipos se borran al compilar. TypeScript no valida datos en runtime, por eso los datos externos deben validarse explícitamente.",
  },
  {
    id: "ts-02",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Cuál es la alternativa segura a `any` cuando no conoces el tipo de un valor?",
    options: ["`never`", "`object`", "`void`", "`unknown`"],
    answer: 3,
    explanation:
      "`unknown` acepta cualquier valor pero te obliga a comprobar su tipo antes de usarlo, mientras que `any` desactiva el chequeo por completo.",
  },
  {
    id: "ts-03",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Qué opción de `tsconfig.json` deberías activar desde el inicio de un proyecto?",
    options: ["`\"allowJs\": true`", "`\"strict\": true`", "`\"noEmit\": false`", "`\"sourceMap\": true`"],
    answer: 1,
    explanation:
      "`strict` activa un conjunto de comprobaciones, como `strictNullChecks`, que aportan gran parte del valor de TypeScript.",
  },
  {
    id: "ts-04",
    skillId: "typescript",
    difficulty: 2,
    prompt:
      "Dado `function f(x: string | number)`, ¿qué comprobación permite llamar a `x.toUpperCase()` dentro del bloque?",
    options: [
      "`if (typeof x === 'string')`",
      "`if (x instanceof String)`",
      "`if (x)`",
      "`if (x !== 0)`",
    ],
    answer: 0,
    explanation:
      "`typeof x === 'string'` estrecha el tipo a `string` dentro del bloque. Las demás opciones no descartan el caso `number`.",
  },
  {
    id: "ts-05",
    skillId: "typescript",
    difficulty: 2,
    prompt: "¿Qué tipo describe un objeto `Usuario` con todas sus propiedades opcionales?",
    options: ["`Required<Usuario>`", "`Readonly<Usuario>`", "`Partial<Usuario>`", "`Pick<Usuario, never>`"],
    answer: 2,
    explanation:
      "`Partial<T>` hace opcionales todas las propiedades de T, algo útil para representar actualizaciones parciales.",
  },
  {
    id: "ts-06",
    skillId: "typescript",
    difficulty: 2,
    prompt: "¿Qué hace el operador `satisfies` en `const config = {...} satisfies Config`?",
    options: [
      "Convierte el objeto al tipo `Config` y pierde el tipo inferido",
      "Valida el objeto en tiempo de ejecución",
      "Desactiva el chequeo de propiedades extra",
      "Comprueba que el valor cumple `Config` y conserva el tipo más específico inferido",
    ],
    answer: 3,
    explanation:
      "`satisfies` valida contra el tipo sin ensancharlo, así mantienes por ejemplo las claves exactas o los literales para el autocompletado.",
  },
  {
    id: "ts-07",
    skillId: "typescript",
    difficulty: 3,
    prompt:
      "En un `switch` sobre una unión discriminada, el `default` hace `const imposible: never = valor;`. ¿Qué consigue esto?",
    options: [
      "Que el código no compile si se añade una variante nueva y no se trata",
      "Que el `switch` se ejecute más rápido",
      "Que el valor se convierta automáticamente en `null`",
      "Que TypeScript ignore los casos no tratados",
    ],
    answer: 0,
    explanation:
      "Si todos los casos están cubiertos, en `default` el valor es `never`. Si falta uno, su tipo no es asignable a `never` y el compilador da error: es una comprobación exhaustiva.",
  },
  {
    id: "ts-08",
    skillId: "typescript",
    difficulty: 3,
    prompt:
      "¿Qué tipo devuelve `leer(usuario, 'edad')` si `function leer<T, K extends keyof T>(obj: T, clave: K): T[K]` y `usuario = { nombre: 'Lía', edad: 28 }`?",
    options: ["`string | number`", "`unknown`", "`number`", "`keyof T`"],
    answer: 2,
    explanation:
      "K se infiere como el literal `'edad'`, así que `T[K]` es el tipo de esa propiedad concreta: `number`.",
  },
  {
    id: "ts-09",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Qué tipo infiere TypeScript para `let modo = \"oscuro\";`?",
    options: ["`\"oscuro\"`", "`string`", "`any`", "`readonly \"oscuro\"`"],
    answer: 1,
    explanation:
      "Con `let` el literal se ensancha a su tipo base `string`, porque la variable puede reasignarse. Con `const` se conservaría el literal `\"oscuro\"`.",
  },
  {
    id: "ts-10",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Qué tipo obtienes con `const METODOS = [\"GET\", \"POST\"] as const; type M = (typeof METODOS)[number];`?",
    options: ["`string[]`", "`string`", "`\"GET\" | \"POST\"`", "`readonly string[]`"],
    answer: 2,
    explanation:
      "`as const` convierte el array en una tupla de solo lectura de literales, e indexarla con `number` produce la unión de sus elementos.",
  },
  {
    id: "ts-11",
    skillId: "typescript",
    difficulty: 1,
    prompt: "Una función espera `{ nombre: string }` y le pasas una variable `cliente` con `{ nombre: \"Rosa\", vip: true }`. ¿Qué ocurre?",
    options: [
      "Compila, porque TypeScript usa tipado estructural y el objeto tiene la forma requerida",
      "Error, porque `vip` es una propiedad de más",
      "Error, porque la variable no se declaró con el tipo exacto",
      "Compila solo si usas `as`",
    ],
    answer: 0,
    explanation:
      "La compatibilidad es por forma. La comprobación de propiedades de más solo se aplica a literales de objeto pasados directamente, no a variables.",
  },
  {
    id: "ts-12",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Para qué sirve escribir `import type { Pedido } from \"./pedido.js\"`?",
    options: [
      "Para importar el módulo solo en desarrollo",
      "Para cargar el archivo de forma diferida",
      "Para validar `Pedido` en runtime",
      "Para indicar que el import solo aporta tipos y se elimina por completo al compilar",
    ],
    answer: 3,
    explanation:
      "`import type` deja claro que no hay valor en runtime, lo que permite a herramientas que transpilan archivo por archivo borrarlo sin adivinar.",
  },
  {
    id: "ts-13",
    skillId: "typescript",
    difficulty: 2,
    prompt: "Con `noUncheckedIndexedAccess` activado, ¿qué tipo tiene `precios[\"te\"]` si `precios: Record<string, number>`?",
    options: ["`number`", "`number | undefined`", "`unknown`", "`never`"],
    answer: 1,
    explanation:
      "La opción añade `undefined` a los accesos por índice, porque nada garantiza que la clave exista. Te obliga a manejar ese caso.",
  },
  {
    id: "ts-14",
    skillId: "typescript",
    difficulty: 2,
    prompt: "Tu proyecto usa Vite, que compila los `.ts` sin errores aunque haya fallos de tipos. ¿Qué deberías añadir al pipeline de CI?",
    options: [
      "Nada, Vite ya comprueba los tipos",
      "Activar `skipLibCheck`",
      "Un paso `tsc --noEmit` que falle el build si hay errores de tipos",
      "Cambiar `target` a `esnext`",
    ],
    answer: 2,
    explanation:
      "Vite, esbuild, swc y Node solo eliminan tipos. El chequeo real lo hace `tsc` (o `svelte-check`, `vue-tsc`), y debe ejecutarse en CI.",
  },
  {
    id: "ts-15",
    skillId: "typescript",
    difficulty: 2,
    prompt: "¿Cuál es la diferencia principal entre `private campo` y `#campo` en una clase TypeScript?",
    options: [
      "`private` solo existe en el compilador; `#campo` es privado real en runtime",
      "Son equivalentes en todos los aspectos",
      "`#campo` solo funciona en TypeScript, no en JavaScript",
      "`private` es más rápido en runtime",
    ],
    answer: 0,
    explanation:
      "`private` se borra al compilar y el campo sigue accesible en JavaScript. Los campos `#` son una característica del lenguaje y no se pueden leer desde fuera.",
  },
  {
    id: "ts-16",
    skillId: "typescript",
    difficulty: 2,
    prompt: "Un paquete JavaScript de npm no trae tipos. ¿Cuál es la mejor primera opción?",
    options: [
      "Desactivar `strict`",
      "Escribir `declare module \"paquete\";` y olvidarse",
      "Hacer `as any` en cada uso",
      "Instalar `@types/paquete` si existe en DefinitelyTyped, o escribir un `.d.ts` con las firmas que usas",
    ],
    answer: 3,
    explanation:
      "Primero busca tipos mantenidos por la comunidad. Si no existen, un `.d.ts` mínimo con las firmas reales es mejor que convertir el paquete en `any`.",
  },
  {
    id: "ts-17",
    skillId: "typescript",
    difficulty: 2,
    prompt: "¿Por qué conviene validar con un esquema (Zod, Valibot) la respuesta de una API en lugar de usar `as Usuario`?",
    options: [
      "Porque `as` es más lento en runtime",
      "Porque el esquema comprueba los datos en runtime y genera el tipo estático, mientras que `as` no comprueba nada",
      "Porque `as` no funciona con `fetch`",
      "Porque los esquemas desactivan el chequeo de tipos",
    ],
    answer: 1,
    explanation:
      "Un cast es una promesa al compilador. El esquema valida la forma real y, con `z.infer`, el tipo y la validación nunca se desincronizan.",
  },
  {
    id: "ts-18",
    skillId: "typescript",
    difficulty: 3,
    prompt: "¿Qué tipo produce `type SinNull<T> = T extends null | undefined ? never : T;` aplicado a `string | null | undefined`?",
    options: ["`never`", "`string | null | undefined`", "`string`", "`unknown`"],
    answer: 2,
    explanation:
      "Los tipos condicionales sobre un parámetro desnudo se distribuyen: se evalúa cada miembro y `null` y `undefined` se convierten en `never`, que desaparece de la unión.",
  },
  {
    id: "ts-19",
    skillId: "typescript",
    difficulty: 3,
    prompt: "¿Qué resultado tiene `type EsString<T> = [T] extends [string] ? true : false;` con `EsString<string | number>`?",
    options: ["`true`", "`boolean`", "`true | false` distribuido", "`false`"],
    answer: 3,
    explanation:
      "Envolver en una tupla evita la distribución, así que se compara la unión completa: `string | number` no es asignable a `string`, por lo que el resultado es `false`.",
  },
  {
    id: "ts-20",
    skillId: "typescript",
    difficulty: 3,
    prompt: "Un tipo mapeado `G<T>` recorre `keyof T`, renombra cada clave `K` con la cláusula `as` y el template literal type `get${Capitalize<string & K>}`, y asigna como valor `() => T[K]`. ¿Qué produce con `{ edad: number }`?",
    options: [
      "`{ getEdad: () => number }`",
      "`{ edad: () => number }`",
      "`{ getedad: number }`",
      "`{ [x: string]: () => number }`",
    ],
    answer: 0,
    explanation:
      "La cláusula `as` renombra cada clave con un template literal type; `Capitalize` convierte `edad` en `Edad` y el valor pasa a ser una función que devuelve el tipo original.",
  },
  {
    id: "ts-21",
    skillId: "typescript",
    difficulty: 3,
    prompt: "¿Qué problema resuelve un branded type como `type Email = string & { readonly [marca]: \"Email\" }`?",
    options: [
      "Hace que los strings ocupen menos memoria",
      "Impide pasar un string cualquiera donde se exige un valor validado, aunque ambos tengan la misma forma",
      "Valida automáticamente el formato del email en runtime",
      "Convierte el string en un objeto en runtime",
    ],
    answer: 1,
    explanation:
      "La marca solo existe en el sistema de tipos y rompe la compatibilidad estructural: la única forma de obtener un `Email` es pasar por la función que valida.",
  },
  {
    id: "ts-22",
    skillId: "typescript",
    difficulty: 3,
    prompt: "Durante una migración, ¿por qué es preferible `// @ts-expect-error` a `// @ts-ignore`?",
    options: [
      "Porque `@ts-ignore` no funciona en archivos `.ts`",
      "Porque `@ts-expect-error` desactiva `strict` solo en esa línea",
      "Porque `@ts-expect-error` también suprime errores de runtime",
      "Porque `@ts-expect-error` falla si la línea deja de tener error, evitando supresiones huérfanas",
    ],
    answer: 3,
    explanation:
      "Cuando se corrige el problema de fondo, `@ts-expect-error` avisa de que sobra; `@ts-ignore` se queda para siempre ocultando futuros errores.",
  },
];

export default questions;
