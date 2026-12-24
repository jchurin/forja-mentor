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
  {
    id: "ts-23",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Qué hace el compilador `tsc` con tus archivos `.ts`?",
    options: [
      "Los ejecuta directamente en el navegador",
      "Comprueba los tipos y genera JavaScript",
      "Los convierte en código máquina nativo",
      "Solo los formatea según las reglas del equipo",
    ],
    answer: 1,
    explanation:
      "`tsc` hace dos tareas: verificar los tipos y emitir el JavaScript equivalente, que es lo que realmente se ejecuta.",
  },
  {
    id: "ts-24",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Qué hace `npx tsc --init` en una carpeta nueva?",
    options: [
      "Instala TypeScript de forma global en todo el sistema",
      "Convierte todos los archivos `.js` de la carpeta a `.ts`",
      "Crea un `tsconfig.json` con opciones comentadas",
      "Compila el proyecto y abre un servidor de desarrollo",
    ],
    answer: 2,
    explanation:
      "`--init` genera la configuración base del compilador para que ajustes opciones como `strict`, `target` o `outDir`.",
  },
  {
    id: "ts-25",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Cómo se anota una variable que guarda una lista de números de cualquier largo?",
    options: [
      "`let notas: number[]`",
      "`let notas: [number]`",
      "`let notas: list<number>`",
      "`let notas: Array<num>`",
    ],
    answer: 0,
    explanation:
      "`number[]` (o `Array<number>`) es un array de números; `[number]` sería una tupla de exactamente un elemento.",
  },
  {
    id: "ts-26",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Qué tipo infiere TypeScript para `const intentos = 3;`?",
    options: [
      "`number`",
      "`any`",
      "`readonly number`",
      "El tipo literal `3`",
    ],
    answer: 3,
    explanation:
      "Una `const` primitiva no puede cambiar, así que TypeScript infiere el literal exacto; con `let` inferiría `number`.",
  },
  {
    id: "ts-27",
    skillId: "typescript",
    difficulty: 1,
    prompt: "En `function saludar(nombre?: string)`, ¿qué tipo tiene `nombre` dentro de la función?",
    options: [
      "`string`",
      "`string | null | undefined`",
      "`string | void`",
      "`string | undefined`",
    ],
    answer: 3,
    explanation:
      "Un parámetro opcional puede no recibirse, así que su tipo incluye `undefined` y hay que comprobarlo antes de usarlo.",
  },
  {
    id: "ts-28",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Qué tipo de retorno se anota en una función que no devuelve ningún valor útil?",
    options: [
      "`null`",
      "`void`",
      "`never`",
      "`unknown`",
    ],
    answer: 1,
    explanation:
      "`void` indica que el valor de retorno no se usa; `never` es para funciones que nunca terminan normalmente, como las que siempre lanzan.",
  },
  {
    id: "ts-29",
    skillId: "typescript",
    difficulty: 1,
    prompt: "Una interfaz declara `readonly id: number`. ¿Qué pasa si haces `pedido.id = 7`?",
    options: [
      "Error de compilación: la propiedad es de solo lectura",
      "Se asigna sin problema, `readonly` es solo un comentario",
      "Lanza un `TypeError` al ejecutar el código",
      "Se ignora la asignación sin avisar",
    ],
    answer: 0,
    explanation:
      "`readonly` lo comprueba el compilador; en el JavaScript generado no hay ninguna protección.",
  },
  {
    id: "ts-30",
    skillId: "typescript",
    difficulty: 1,
    prompt: "Con `type Estado = \"activo\" | \"inactivo\"`, ¿qué pasa con `const e: Estado = \"borrado\"`?",
    options: [
      "Error de compilación: no está en la unión",
      "Se acepta, porque `\"borrado\"` también es un `string`",
      "Se acepta, pero aparece un aviso en la consola",
      "Se convierte en `\"inactivo\"` de forma automática",
    ],
    answer: 0,
    explanation:
      "Una unión de literales solo admite exactamente esos valores; así el compilador detecta errores de escritura.",
  },
  {
    id: "ts-31",
    skillId: "typescript",
    difficulty: 1,
    prompt: "Si `x: string | string[]`, ¿qué comprobación estrecha `x` a `string[]`?",
    options: [
      "`typeof x === \"array\"`",
      "`x instanceof String`",
      "`x.length > 1`",
      "`Array.isArray(x)`",
    ],
    answer: 3,
    explanation:
      "`typeof` devuelve `\"object\"` para los arrays; `Array.isArray` es el chequeo que TypeScript reconoce para estrechar.",
  },
  {
    id: "ts-32",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Qué efecto tiene anotar una variable como `any`?",
    options: [
      "Desactiva la comprobación de tipos de ese valor",
      "Obliga a comprobar el tipo antes de poder usarlo",
      "La convierte en una variable de solo lectura",
      "Hace que acepte solo valores `string` o `number`",
    ],
    answer: 0,
    explanation:
      "Con `any` todo compila y los errores aparecen en ejecución; `unknown` es la alternativa que obliga a comprobar.",
  },
  {
    id: "ts-33",
    skillId: "typescript",
    difficulty: 1,
    prompt: "Con `function primero<T>(xs: T[]): T | undefined`, ¿qué tipo tiene `primero([4, 8])`?",
    options: [
      "`T | undefined`",
      "`number[] | undefined`",
      "`number | undefined`",
      "`any`",
    ],
    answer: 2,
    explanation:
      "TypeScript infiere `T = number` a partir del argumento y lo sustituye en el tipo de retorno.",
  },
  {
    id: "ts-34",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Qué tipo produce `Pick<Usuario, \"id\" | \"email\">`?",
    options: [
      "`Usuario` sin las propiedades `id` y `email`",
      "Un `Usuario` con `id` y `email` como opcionales",
      "La unión de los tipos de `id` y de `email`",
      "Un objeto con solo `id` y `email`",
    ],
    answer: 3,
    explanation:
      "`Pick` elige propiedades; `Omit` hace lo contrario y quita las indicadas.",
  },
  {
    id: "ts-35",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Qué significa `class CarritoMemoria implements Carrito`?",
    options: [
      "Que la clase hereda el código de `Carrito`",
      "Que `Carrito` se genera automáticamente al compilar",
      "Que debe cumplir la forma de la interfaz `Carrito`",
      "Que la clase no puede declarar métodos propios",
    ],
    answer: 2,
    explanation:
      "`implements` solo pide al compilador comprobar que la clase tenga las propiedades y métodos de la interfaz; no hereda implementación.",
  },
  {
    id: "ts-36",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Qué contiene un archivo `.d.ts`?",
    options: [
      "Solo declaraciones de tipos, sin código",
      "El JavaScript minificado de una librería",
      "Los tests unitarios que acompañan al paquete",
      "La configuración del compilador para la librería",
    ],
    answer: 0,
    explanation:
      "Los archivos de declaración describen la forma de un código JavaScript para que TypeScript lo pueda comprobar.",
  },
  {
    id: "ts-37",
    skillId: "typescript",
    difficulty: 1,
    prompt: "¿Qué consigue `strictNullChecks` (incluida en `strict`)?",
    options: [
      "Que `null` y `undefined` solo quepan donde se declaran",
      "Que todas las variables se inicialicen en `null`",
      "Que el código lance un error en ejecución al ver `null`",
      "Que `null` y `undefined` se traten como el mismo valor",
    ],
    answer: 0,
    explanation:
      "Sin esta opción, `null` cabe en cualquier tipo y los errores por valores ausentes llegan a producción.",
  },
  {
    id: "ts-38",
    skillId: "typescript",
    difficulty: 1,
    prompt: "Al empezar a migrar un proyecto JavaScript, ¿qué permite la opción `allowJs`?",
    options: [
      "Que convivan archivos `.js` y `.ts` en el proyecto",
      "Que TypeScript ignore los errores de tipos del proyecto",
      "Que los archivos `.js` se renombren a `.ts` solos",
      "Que el proyecto se pueda ejecutar sin compilar",
    ],
    answer: 0,
    explanation:
      "Con `allowJs` el compilador incluye los `.js`, de modo que puedes convertir archivos de a uno sin romper el build.",
  },
  {
    id: "ts-39",
    skillId: "typescript",
    difficulty: 2,
    prompt: "¿Qué tiene `n` al ejecutar `const n: number = JSON.parse('\"5\"');`?",
    options: [
      "El número `5`, convertido por la anotación",
      "El string `\"5\"`, sin ningún error",
      "Nada: el código no llega a compilar",
      "Lanza un `TypeError` al asignar el valor",
    ],
    answer: 1,
    explanation:
      "`JSON.parse` devuelve `any`, que se asigna a cualquier cosa; la anotación no convierte ni comprueba nada en ejecución.",
  },
  {
    id: "ts-40",
    skillId: "typescript",
    difficulty: 2,
    prompt: "¿Qué tipo infiere TypeScript para `const xs = [1, \"a\"];`?",
    options: [
      "`[number, string]`",
      "`any[]`",
      "`(string | number)[]`",
      "`readonly (1 | \"a\")[]`",
    ],
    answer: 2,
    explanation:
      "Sin `as const`, un array mezclado se infiere como array de la unión de sus elementos, no como tupla.",
  },
  {
    id: "ts-41",
    skillId: "typescript",
    difficulty: 2,
    prompt: "Con `cfg.puerto = 0`, ¿qué valen `cfg.puerto ?? 3000` y `cfg.puerto || 3000`?",
    options: [
      "`3000` y `3000`",
      "`0` y `3000`",
      "`0` y `0`",
      "`3000` y `0`",
    ],
    answer: 1,
    explanation:
      "`??` solo reemplaza `null` o `undefined`; `||` reemplaza cualquier valor falsy, incluido el `0`.",
  },
  {
    id: "ts-42",
    skillId: "typescript",
    difficulty: 2,
    prompt: "Declaras dos veces `interface Config` en el mismo ámbito, cada una con propiedades distintas. ¿Qué ocurre?",
    options: [
      "Error de compilación por identificador duplicado",
      "Gana la última declaración y se pierde la primera",
      "Gana la primera declaración y se ignora la segunda",
      "Se fusionan en una interfaz con todas las propiedades",
    ],
    answer: 3,
    explanation:
      "Las interfaces admiten fusión de declaraciones; con dos `type` del mismo nombre sí habría error.",
  },
  {
    id: "ts-43",
    skillId: "typescript",
    difficulty: 2,
    prompt: "Si `interface Usuario { nombre: string }`, ¿qué pasa con `const u: Usuario = { nombre: \"Ana\", edad: 30 };`?",
    options: [
      "Compila y `edad` se elimina al ejecutar el código",
      "Compila y `u.edad` se puede leer sin ningún error",
      "Error: un literal no admite propiedades extra",
      "Error: falta declarar `edad` como propiedad opcional",
    ],
    answer: 2,
    explanation:
      "Los literales asignados directamente pasan por la comprobación de propiedades sobrantes, que suele delatar errores de escritura.",
  },
  {
    id: "ts-44",
    skillId: "typescript",
    difficulty: 2,
    prompt: "Con `type Animal = Perro | Gato`, ¿qué estrecha `animal` a `Perro` si solo `Perro` tiene el método `ladrar`?",
    options: [
      "`if (animal.ladrar)`",
      "`if (animal instanceof Perro)` siempre",
      "`if (\"ladrar\" in animal)`",
      "`if (typeof animal === \"Perro\")`",
    ],
    answer: 2,
    explanation:
      "El operador `in` estrecha uniones según la presencia de una propiedad; `animal.ladrar` no compila sobre la unión y `instanceof` solo sirve con clases.",
  },
  {
    id: "ts-45",
    skillId: "typescript",
    difficulty: 2,
    prompt: "¿Cuál es el bug?\n\n`function etiqueta(cantidad?: number) {\n  if (cantidad) return cantidad + \" u.\";\n  return \"sin dato\";\n}`",
    options: [
      "No compila porque `cantidad` es opcional",
      "Con `undefined` devuelve `\"undefined u.\"`",
      "Con `cantidad = 0` devuelve `\"sin dato\"`",
      "Devuelve siempre `\"sin dato\"`",
    ],
    answer: 2,
    explanation:
      "El chequeo por verdad descarta también el `0`; usa `cantidad !== undefined` para distinguir ausencia de cero.",
  },
  {
    id: "ts-46",
    skillId: "typescript",
    difficulty: 2,
    prompt: "¿Qué aporta la firma `function esPerro(a: Animal): a is Perro`?",
    options: [
      "Que la función convierta el animal en un `Perro`",
      "Que lance un error si el animal no es un `Perro`",
      "Que tras `if (esPerro(x))`, `x` sea `Perro`",
      "Que `Perro` pase a ser un subtipo de `Animal`",
    ],
    answer: 2,
    explanation:
      "Es un predicado de tipo: el compilador confía en el `boolean` devuelto para estrechar el tipo en quien llama.",
  },
  {
    id: "ts-47",
    skillId: "typescript",
    difficulty: 2,
    prompt: "Con `type R = { estado: \"ok\"; datos: string[] } | { estado: \"error\"; mensaje: string }`, ¿dónde puedes leer `r.mensaje`?",
    options: [
      "En cualquier parte, porque está en la unión",
      "Dentro de `if (r.estado === \"error\")`",
      "Solo después de `r as any`",
      "Dentro de `if (r.datos)`",
    ],
    answer: 1,
    explanation:
      "`estado` es el discriminante: al compararlo, TypeScript sabe cuál variante tienes y habilita sus propiedades.",
  },
  {
    id: "ts-48",
    skillId: "typescript",
    difficulty: 2,
    prompt: "¿Qué hace el `!` en `document.getElementById(\"app\")!.append(nodo)`?",
    options: [
      "Comprueba en ejecución que el elemento existe en la página",
      "Afirma ante el compilador que no es `null`, sin comprobarlo",
      "Crea el elemento si no existe todavía en la página",
      "Ignora el error en ejecución si el elemento es `null`",
    ],
    answer: 1,
    explanation:
      "La aserción no nula solo silencia al compilador; si el elemento falta, el código falla igual en ejecución.",
  },
  {
    id: "ts-49",
    skillId: "typescript",
    difficulty: 2,
    prompt: "Con `function largo<T extends { length: number }>(x: T)`, ¿qué llamada da error de compilación?",
    options: [
      "`largo(\"hola\")`",
      "`largo(42)`",
      "`largo([1, 2, 3])`",
      "`largo({ length: 0 })`",
    ],
    answer: 1,
    explanation:
      "La restricción exige una propiedad `length`; los strings, arrays y ese objeto la tienen, pero `number` no.",
  },
  {
    id: "ts-50",
    skillId: "typescript",
    difficulty: 2,
    prompt: "Tienes `function crearSesion() { return { token: \"x\", expira: new Date() }; }`. ¿Cómo obtienes su tipo de retorno sin escribirlo a mano?",
    options: [
      "`ReturnType<typeof crearSesion>`",
      "`typeof crearSesion()`",
      "`ReturnType<crearSesion>`",
      "`Awaited<typeof crearSesion>`",
    ],
    answer: 0,
    explanation:
      "`typeof` obtiene el tipo de la función y `ReturnType` extrae su retorno; `typeof` no acepta llamadas.",
  },
  {
    id: "ts-51",
    skillId: "typescript",
    difficulty: 2,
    prompt: "¿Qué ocurre con `const textos: Record<\"es\" | \"en\", string> = { es: \"Hola\" };`?",
    options: [
      "Error de compilación: falta la clave `en`",
      "Compila; `en` queda como `undefined`",
      "Compila; las claves de `Record` son opcionales",
      "Error: `Record` solo admite claves `string`",
    ],
    answer: 0,
    explanation:
      "`Record<K, V>` exige todas las claves de `K`; si quieres opcionales usa `Partial<Record<K, V>>`.",
  },
  {
    id: "ts-52",
    skillId: "typescript",
    difficulty: 2,
    prompt: "¿Qué hace `constructor(private readonly repo: Repo) {}` en una clase?",
    options: [
      "Solo declara el parámetro; la propiedad no existe",
      "Crea un `Repo` nuevo cada vez que se instancia",
      "Hace que `repo` sea un parámetro opcional",
      "Declara la propiedad `repo` y la asigna",
    ],
    answer: 3,
    explanation:
      "Son propiedades de parámetro: el modificador hace que TypeScript declare y asigne `this.repo` automáticamente.",
  },
  {
    id: "ts-53",
    skillId: "typescript",
    difficulty: 2,
    prompt: "En Node con `\"module\": \"nodenext\"` y paquete ESM, el import relativo `import { x } from \"./util\"` da error. ¿Qué lo arregla?",
    options: [
      "Cambiar el import a `\"./util.ts\"`",
      "Escribir la extensión: `\"./util.js\"`",
      "Quitar `\"type\": \"module\"` sin más",
      "Agregar `import type` delante del import",
    ],
    answer: 1,
    explanation:
      "En ESM de Node los imports relativos llevan extensión, y se escribe la del archivo emitido (`.js`) aunque el fuente sea `.ts`.",
  },
  {
    id: "ts-54",
    skillId: "typescript",
    difficulty: 2,
    prompt: "¿A qué utility type equivale `type M<T> = { [K in keyof T]?: T[K] }`?",
    options: [
      "`Required<T>`",
      "`Readonly<T>`",
      "`Partial<T>`",
      "`Record<keyof T, T>`",
    ],
    answer: 2,
    explanation:
      "El tipo mapeado recorre cada clave y le añade `?`, que es exactamente la definición de `Partial`.",
  },
  {
    id: "ts-55",
    skillId: "typescript",
    difficulty: 2,
    prompt: "`type Evento` es un template literal type que antepone `on` a cada miembro de `\"Click\" | \"Hover\"`. ¿Qué tipo resulta?",
    options: [
      "`\"on\" | \"Click\" | \"Hover\"`",
      "`string`",
      "`\"onClickHover\"`",
      "`\"onClick\" | \"onHover\"`",
    ],
    answer: 3,
    explanation:
      "Un template literal type distribuye sobre la unión y genera una cadena literal por cada miembro.",
  },
  {
    id: "ts-56",
    skillId: "typescript",
    difficulty: 2,
    prompt: "¿Qué ventaja tiene que `parsear()` devuelva `Result<Pedido, ErrorParseo>` en lugar de lanzar una excepción?",
    options: [
      "Se ejecuta bastante más rápido que un `try/catch`",
      "Evita tener que validar los datos de entrada",
      "El error queda en la firma y obliga a tratarlo",
      "Permite ignorar el error sin que el código deje de compilar",
    ],
    answer: 2,
    explanation:
      "Las excepciones no aparecen en los tipos; un `Result` hace visible el fallo y el compilador exige revisar `ok` antes de usar el valor.",
  },
  {
    id: "ts-57",
    skillId: "typescript",
    difficulty: 2,
    prompt: "Con Zod, ¿qué consigues con `type Pedido = z.infer<typeof PedidoSchema>`?",
    options: [
      "Validar los datos recibidos en tiempo de compilación",
      "Convertir el tipo `Pedido` en un esquema en ejecución",
      "Derivar el tipo del esquema y no definirlo dos veces",
      "Que el esquema acepte cualquier objeto sin validar",
    ],
    answer: 2,
    explanation:
      "El esquema es la única fuente de verdad: valida en ejecución y de él se obtiene el tipo estático.",
  },
  {
    id: "ts-58",
    skillId: "typescript",
    difficulty: 2,
    prompt: "¿En qué se diferencia `Esquema.safeParse(datos)` de `Esquema.parse(datos)` en Zod?",
    options: [
      "No lanza: devuelve `success` con `data` o `error`",
      "Solo valida los campos obligatorios del esquema",
      "Convierte los datos inválidos en valores por defecto",
      "Valida en segundo plano y devuelve siempre una promesa",
    ],
    answer: 0,
    explanation:
      "`parse` lanza un `ZodError` si los datos no cumplen; `safeParse` devuelve el resultado para que lo trates sin `try/catch`.",
  },
  {
    id: "ts-59",
    skillId: "typescript",
    difficulty: 2,
    prompt: "Quieres comprobar tipos en archivos `.js` que aún no migras, usando comentarios JSDoc. ¿Qué activas?",
    options: [
      "`checkJs` junto con `allowJs`",
      "Solo `strict`",
      "`skipLibCheck` con `allowJs`",
      "`isolatedModules`",
    ],
    answer: 0,
    explanation:
      "`checkJs` hace que el compilador analice los `.js` y lea los tipos de JSDoc, un paso intermedio útil en migraciones.",
  },
  {
    id: "ts-60",
    skillId: "typescript",
    difficulty: 2,
    prompt: "Una petición se modela con `cargando: boolean; error?: string; datos?: Item[]`. ¿Qué mejora modelarla como unión discriminada por `estado`?",
    options: [
      "Reduce el tamaño del JavaScript que se genera",
      "Evita tener que inicializar el estado al principio",
      "Impide estados imposibles, como cargar con error",
      "Permite que `datos` sea `any` sin ningún riesgo",
    ],
    answer: 2,
    explanation:
      "Con booleanos y opcionales caben combinaciones absurdas; cada variante de la unión lleva solo los datos válidos para ese estado.",
  },
  {
    id: "ts-61",
    skillId: "typescript",
    difficulty: 3,
    prompt: "¿Qué valores acepta una variable de tipo `{}` (objeto vacío)?",
    options: [
      "Solo objetos literales sin ninguna propiedad",
      "Solo objetos, nunca valores primitivos",
      "Cualquier valor, incluidos `null` y `undefined`",
      "Cualquier valor salvo `null` y `undefined`",
    ],
    answer: 3,
    explanation:
      "`{}` significa \"algo con las propiedades de un objeto vacío\", y los primitivos lo cumplen; para objetos sin claves conocidas usa `Record<string, unknown>`.",
  },
  {
    id: "ts-62",
    skillId: "typescript",
    difficulty: 3,
    prompt: "Una función tiene dos sobrecargas y una firma de implementación `(x: string | number, y?: boolean)`. ¿Qué pueden usar quienes la llaman?",
    options: [
      "Las sobrecargas y la de implementación",
      "Solo las dos firmas de sobrecarga",
      "Solo la firma de implementación",
      "Cualquier combinación de argumentos",
    ],
    answer: 1,
    explanation:
      "La firma de implementación no es visible desde fuera; por eso debe ser compatible con todas las sobrecargas declaradas.",
  },
  {
    id: "ts-63",
    skillId: "typescript",
    difficulty: 3,
    prompt: "Con `strict` activado, `catch (e) { log(e.message) }` no compila. ¿Por qué y cómo se arregla?",
    options: [
      "`e` es `unknown`; comprueba `instanceof Error`",
      "`e` es `never`; hay que eliminar el bloque `catch`",
      "`e` es `string`; basta con usar `log(e)` directamente",
      "Falta anotar `catch (e: Error)` en la firma del bloque",
    ],
    answer: 0,
    explanation:
      "`useUnknownInCatchVariables` (parte de `strict`) tipa el error como `unknown`, porque puede lanzarse cualquier valor.",
  },
  {
    id: "ts-64",
    skillId: "typescript",
    difficulty: 3,
    prompt: "¿Qué ocurre con este código?\n\n`const cfg: Readonly<{ db: { host: string } }> = cargar();\ncfg.db.host = \"otro\";`",
    options: [
      "Error de compilación en la asignación",
      "Compila: `Readonly` es superficial",
      "Lanza un `TypeError` al ejecutar",
      "Compila y la asignación se ignora",
    ],
    answer: 1,
    explanation:
      "`Readonly` solo marca las propiedades del primer nivel; para objetos anidados necesitas un tipo recursivo o `as const` en literales.",
  },
  {
    id: "ts-65",
    skillId: "typescript",
    difficulty: 3,
    prompt: "¿Qué produce `type F<T> = { [K in keyof T]: T[K] extends Function ? K : never }[keyof T]` con `{ id: number; guardar(): void }`?",
    options: [
      "`\"id\" | \"guardar\"`",
      "`never`",
      "`() => void`",
      "`\"guardar\"`",
    ],
    answer: 3,
    explanation:
      "El tipo mapeado deja cada clave cuyo valor es una función y `never` en las demás; indexar con `keyof T` une los valores y `never` desaparece.",
  },
  {
    id: "ts-66",
    skillId: "typescript",
    difficulty: 3,
    prompt: "¿Qué es `ElementoDe<Pedido[]>` con `type ElementoDe<T> = T extends (infer U)[] ? U : never`?",
    options: [
      "`Pedido[]`",
      "`never`",
      "`Pedido`",
      "`unknown`",
    ],
    answer: 2,
    explanation:
      "`infer U` captura el tipo de los elementos cuando `T` es un array y lo devuelve en la rama verdadera.",
  },
  {
    id: "ts-67",
    skillId: "typescript",
    difficulty: 3,
    prompt: "`Param<S>` es un tipo condicional que compara `S` con el template literal type `${string}:${infer P}`, y devuelve `P` o `never`. ¿Qué es `Param<\"id:42\">`?",
    options: [
      "`42`",
      "`\"id\"`",
      "`string`",
      "`\"42\"`",
    ],
    answer: 3,
    explanation:
      "El patrón separa el texto por `:` y `infer P` captura lo que sigue como literal de cadena.",
  },
  {
    id: "ts-68",
    skillId: "typescript",
    difficulty: 3,
    prompt: "Usas un branded type `Email`. ¿Dónde debería aparecer la aserción `as Email`?",
    options: [
      "En cada lugar donde se usa un email del sistema",
      "En los tests, para no tener que validar nada",
      "En ningún lado: TypeScript la deduce sola",
      "Solo en la función que valida el texto",
    ],
    answer: 3,
    explanation:
      "Un constructor inteligente concentra la validación; el resto del código solo obtiene `Email` pasando por él.",
  },
  {
    id: "ts-69",
    skillId: "typescript",
    difficulty: 3,
    prompt: "En un servicio que usa `Result` para errores esperables, una función recibe un estado que \"no puede ocurrir\". ¿Qué es más adecuado?",
    options: [
      "Devolver un `Result` con un error genérico",
      "Lanzar una excepción: es un bug",
      "Devolver `undefined` y seguir como si nada",
      "Registrar un aviso en el log y continuar",
    ],
    answer: 1,
    explanation:
      "`Result` sirve para fallos que quien llama puede tratar; violar un invariante indica un bug y conviene fallar en voz alta.",
  },
  {
    id: "ts-70",
    skillId: "typescript",
    difficulty: 3,
    prompt: "¿Qué compromiso implica `\"skipLibCheck\": true` en `tsconfig.json`?",
    options: [
      "Deja de comprobar tu propio código",
      "Desactiva `strict` en las librerías y en tu código",
      "Compila más rápido, pero no revisa los `.d.ts`",
      "No permite importar paquetes sin tipos",
    ],
    answer: 2,
    explanation:
      "Se omite la verificación de los archivos de declaración, incluidos los de dependencias; acelera el build pero puede ocultar conflictos entre tipos.",
  },
  {
    id: "ts-71",
    skillId: "typescript",
    difficulty: 3,
    prompt: "Con `exactOptionalPropertyTypes` activo y `interface Perfil { apodo?: string }`, ¿qué pasa con `const p: Perfil = { apodo: undefined }`?",
    options: [
      "Compila igual que si la opción no estuviera activa",
      "Error: `apodo` puede faltar, no valer `undefined`",
      "Compila y elimina `apodo` del objeto resultante",
      "Error: hay que asignar un `string` a `apodo`",
    ],
    answer: 1,
    explanation:
      "La opción distingue entre propiedad ausente y presente con `undefined`; para permitir ambas declara `apodo?: string | undefined`.",
  },
  {
    id: "ts-72",
    skillId: "typescript",
    difficulty: 3,
    prompt: "¿Dónde conviene validar con un esquema en ejecución en una app TypeScript?",
    options: [
      "En los bordes: peticiones, entorno y storage",
      "En cada función, para estar seguros siempre",
      "Solo en los tests, porque en producción es lento",
      "En ningún lugar si `strict` está activado",
    ],
    answer: 0,
    explanation:
      "Los datos externos no tienen garantía de tipo; una vez validados en la frontera, el compilador protege el resto del código.",
  },
  {
    id: "ts-73",
    skillId: "typescript",
    difficulty: 3,
    prompt: "Un test crea `const repo = { buscar: vi.fn() } as any`. Cambias la interfaz `Repo` y el test sigue compilando pero falla. ¿Qué es mejor?",
    options: [
      "Usar `@ts-ignore` en la línea del doble",
      "Tipar el doble como `Repo`, sin `as any`",
      "Excluir los tests de la compilación de tipos",
      "Convertir el test a JavaScript",
    ],
    answer: 1,
    explanation:
      "Si el doble respeta el tipo real, cualquier cambio en la interfaz rompe la compilación del test y lo detectas antes de ejecutarlo.",
  },
  {
    id: "ts-74",
    skillId: "typescript",
    difficulty: 3,
    prompt: "Migras 300 archivos JavaScript a TypeScript con el equipo trabajando en paralelo. ¿Qué estrategia suele funcionar mejor?",
    options: [
      "Convertir por módulos, empezando por los que no dependen de nadie",
      "Renombrar todo a `.ts` en un único PR y arreglar los errores después",
      "Activar `strict` primero y pausar el resto del desarrollo",
      "Escribir `any` en todas partes y quitarlo al final de la migración",
    ],
    answer: 0,
    explanation:
      "Avanzar de las hojas hacia arriba mantiene el build verde y cada archivo migrado aporta tipos fiables a los que dependen de él.",
  },
  {
    id: "ts-75",
    skillId: "typescript",
    difficulty: 3,
    prompt: "Quieres añadir una propiedad `usuario` al tipo `Request` de una librería sin modificar sus tipos. ¿Qué técnica usas?",
    options: [
      "Copiar sus `.d.ts` en tu proyecto y editarlos",
      "Hacer `(req as any).usuario` en cada uso",
      "Crear una clase que herede de `Request`",
      "Aumentar el módulo y fusionar la interfaz",
    ],
    answer: 3,
    explanation:
      "Con `declare module` o `declare global`, la fusión de declaraciones agrega propiedades a la interfaz existente para todo el proyecto.",
  },
];

export default questions;
