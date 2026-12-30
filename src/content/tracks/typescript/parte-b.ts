import type { Lesson } from "../../types";

/** TypeScript (formato guiado): lecciones 9–16. Plan: docs/curriculum/typescript.md */
const lessons: Lesson[] = [
  {
    slug: "typescript-any-unknown-y-aserciones",
    title: "any, unknown y las salidas de emergencia",
    summary: "Qué hacen any, unknown, as, ! y satisfies, por qué any se contagia y cómo trabajar con datos de tipo desconocido sin mentirle al compilador.",
    skillId: "typescript",
    level: "intermedio",
    minutes: 8,
    module: "Modelar datos",
    objective: "elegir entre `any`, `unknown`, `as` y `satisfies` en cada situación, y explicar por qué `unknown` es la opción segura.",
    blocks: [
      {
        type: "p",
        text: "El compilador marca un error que no entiendes. Es viernes, quieres terminar, y alguien te sugiere: «ponle `as any` y listo». El error desaparece. Dos semanas después, ese mismo lugar provoca un fallo en producción que el compilador habría atrapado. Silenciar a TypeScript es fácil; lo difícil es saber cuándo no hacerlo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "`any` es como desactivar el detector de humo porque suena cuando cocinas. Deja de molestar, sí, pero también deja de avisarte cuando hay un incendio de verdad. `unknown` es como un detector que te pide revisar la cocina antes de seguir.",
      },
      { type: "h2", text: "any apaga el chequeo (y se contagia)" },
      {
        type: "term",
        term: "any",
        definition: "un tipo que desactiva la revisión: acepta cualquier valor y permite hacer cualquier cosa con él, sin avisos.",
      },
      {
        type: "code",
        lang: "ts",
        code: `const dato: any = JSON.parse('{"precio": "1500"}');

const precio = dato.precio;       // precio también es any
const total = precio * 2;         // compila; al ejecutar da 3000 o NaN según el dato
dato.funcionQueNoExiste();        // compila; explota al ejecutar`,
      },
      {
        type: "p",
        text: "Lo peligroso de `any` es que se contagia: todo lo que sacas de un `any` también es `any`. Un solo `any` en una función muy usada puede apagar la revisión en decenas de archivos sin que nadie lo note.",
      },
      { type: "h2", text: "unknown: «no sé qué es, voy a revisar»" },
      {
        type: "term",
        term: "unknown",
        definition: "un tipo para valores que no conoces. Acepta cualquier valor, pero no te deja usarlo hasta que compruebes qué es.",
      },
      {
        type: "code",
        lang: "ts",
        code: `function leerPrecio(json: string): number {
  const dato: unknown = JSON.parse(json);
  // dato.precio;  // error: dato es unknown, primero hay que revisar

  if (typeof dato === "object" && dato !== null && "precio" in dato
      && typeof dato.precio === "number") {
    return dato.precio;  // aquí ya es seguro
  }
  throw new Error("JSON sin un precio numérico");
}`,
      },
      {
        type: "p",
        text: "Con `unknown`, el narrowing de las lecciones anteriores es la única forma de avanzar. Parece más trabajo, y lo es, pero ese trabajo es exactamente revisar lo que podía fallar. Más adelante vas a hacer esto con una librería de validación en lugar de a mano.",
      },
      {
        type: "check",
        question: "Recibes un mensaje de una cola de tareas y no sabes qué forma tiene. ¿Qué tipo le das?",
        options: [
          "`any`, para poder leer sus campos sin problemas y descubrir la forma sobre la marcha.",
          "`unknown`, para que TypeScript te obligue a revisar la forma antes de usarlo.",
          "La interface que esperas, porque seguramente llega bien y así el editor autocompleta.",
        ],
        answer: 1,
        explanation: "Con `any` y con la interface estás suponiendo que el mensaje llega bien; si no, el error aparece lejos de su origen. `unknown` te obliga a revisar en la puerta de entrada.",
      },
      { type: "h2", text: "as y !: «confía en mí»" },
      {
        type: "p",
        text: "Una **aserción** con `as` le dice a TypeScript que trate un valor como cierto tipo, sin comprobar nada. El `!` después de un valor hace algo parecido: dice «esto no es `null` ni `undefined`». Ninguno de los dos agrega código: si te equivocas, nadie te frena.",
      },
      {
        type: "code",
        lang: "ts",
        code: `const usuario = (await res.json()) as Usuario;   // nadie revisa que lo sea
const boton = document.querySelector("#pagar")!;  // si no existe, falla después

// satisfies: revisa la forma sin perder el tipo exacto
const rutas = {
  inicio: "/",
  perfil: "/perfil",
} satisfies Record<string, string>;

rutas.perfil;   // el editor conoce las claves exactas
rutas.carrito;  // error: esa clave no existe`,
      },
      {
        type: "term",
        term: "satisfies",
        definition: "un operador que comprueba que un valor cumple un tipo, pero conserva el tipo más preciso que dedujo TypeScript.",
      },
      {
        type: "compare",
        caption: "Herramientas para cuando el tipo no es el que esperabas",
        columns: ["Qué hace", "Cuándo usarla"],
        rows: [
          { label: "`any`", values: ["Apaga la revisión", "Casi nunca; como paso temporal al migrar"] },
          { label: "`unknown`", values: ["Obliga a revisar antes de usar", "Datos de afuera: JSON, mensajes, errores"] },
          { label: "`as` / `!`", values: ["Afirma un tipo sin revisar", "Cuando sabes algo que TypeScript no puede saber, y lo comentas"] },
          { label: "`satisfies`", values: ["Revisa la forma y conserva el detalle", "Objetos de configuración y tablas fijas"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Antes de escribir `as` o `!`, lee el mensaje de error con calma. Casi siempre señala un caso real que tu código no contempla: un elemento que puede no existir, un campo que puede faltar. Silenciarlo es firmar un bug a futuro.",
      },
      {
        type: "try",
        prompt: "En un bloque `catch (error)`, el `error` es `unknown`. Escribe cómo mostrarías su mensaje sin usar `as`.",
        answer: "`const mensaje = error instanceof Error ? error.message : String(error);`. En JavaScript se puede lanzar cualquier cosa (un texto, un número), por eso TypeScript usa `unknown` en el `catch`. `instanceof Error` estrecha el tipo y `String(...)` cubre el resto.",
      },
      {
        type: "check",
        question: "Un objeto de colores de tu tema debe tener solo valores de texto, pero quieres que el editor siga sugiriendo `colores.primario`. ¿Qué usas?",
        options: [
          "`const colores: Record<string, string> = { ... }`",
          "`const colores = { ... } satisfies Record<string, string>`",
          "`const colores = { ... } as Record<string, string>`",
        ],
        answer: 1,
        explanation: "Con la anotación `: Record<string, string>` las claves se vuelven «cualquier texto» y pierdes el autocompletado. `satisfies` revisa que todos los valores sean texto y conserva las claves exactas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste de modelar datos. En el próximo módulo vas a escribir código reutilizable que funcione con muchos tipos sin perder precisión, empezando por los genéricos.",
      },
    ],
    keyTakeaways: [
      "`any` apaga la revisión y se contagia a todo lo que toca: evítalo.",
      "`unknown` acepta cualquier valor pero obliga a revisarlo antes de usarlo.",
      "`as` y `!` afirman un tipo sin comprobar nada: úsalos poco y con un comentario.",
      "`satisfies` revisa la forma de un valor sin perder su tipo exacto.",
    ],
  },
  {
    slug: "typescript-genericos",
    title: "Genéricos: tipos como parámetros",
    summary: "Escribe funciones que sirven para muchos tipos sin perder precisión: parámetros de tipo, restricciones con extends y claves con keyof.",
    skillId: "typescript",
    level: "intermedio",
    minutes: 9,
    module: "Código reutilizable",
    objective: "escribir funciones genéricas con restricciones y explicar cuándo un genérico conviene más que `any` o una unión.",
    blocks: [
      {
        type: "p",
        text: "Necesitas una función `primero` que devuelva el primer elemento de una lista. La usas con números, con textos, con pedidos. Si la tipas con `number[]`, solo sirve para números. Si usas `any[]`, sirve para todo, pero lo que devuelve es `any` y pierdes la revisión. Quieres las dos cosas: que sirva para todo y que no pierda el tipo.",
      },
      {
        type: "term",
        term: "Genérico",
        definition: "una función o un tipo que recibe otro tipo como parámetro, escrito entre `<` y `>`. Así el tipo de lo que devuelve depende del tipo de lo que recibe.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un genérico es como un molde de repostería con forma de estrella. Si echas chocolate, sale una estrella de chocolate; si echas vainilla, una de vainilla. El molde no sabe de antemano qué vas a echar, pero garantiza que lo que sale es del mismo material que lo que entró.",
      },
      { type: "h2", text: "Tu primera función genérica" },
      {
        type: "code",
        lang: "ts",
        code: `function primero<T>(lista: readonly T[]): T | undefined {
  return lista[0];
}

const n = primero([10, 20, 30]);        // number | undefined
const s = primero(["ana", "luis"]);     // string | undefined
const vacio = primero<string>([]);      // puedes indicarlo a mano si hace falta`,
      },
      {
        type: "p",
        text: "`<T>` declara un parámetro de tipo, como una variable pero para tipos. Cuando llamas a `primero([10, 20, 30])`, TypeScript deduce que `T` es `number` y el resultado es `number | undefined`. Casi nunca hace falta escribir `<number>` a mano: la inferencia lo resuelve mirando los argumentos.",
      },
      {
        type: "check",
        question: "¿Qué tipo tiene `x` en `const x = primero([true, false])`?",
        options: ["`boolean[] | undefined`", "`boolean | undefined`", "`T`"],
        answer: 1,
        explanation: "TypeScript deduce `T = boolean` a partir del array. El resultado incluye `undefined` porque un array puede estar vacío.",
      },
      { type: "h2", text: "Restricciones: no cualquier tipo" },
      {
        type: "p",
        text: "A veces tu función necesita algo del tipo: por ejemplo, que tenga un `id`. Con `T extends { id: string }` limitas los tipos aceptados a los que tienen esa forma. Y lo mejor: lo que devuelves sigue siendo el tipo completo, con todas sus otras propiedades.",
      },
      {
        type: "code",
        lang: "ts",
        code: `function buscarPorId<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

const productos = [{ id: "p1", nombre: "Mate", precio: 9000 }];
const p = buscarPorId(productos, "p1");  // tiene id, nombre y precio
buscarPorId([1, 2, 3], "p1");            // error: number no tiene id

function leer<T, K extends keyof T>(obj: T, clave: K): T[K] {
  return obj[clave];
}
leer({ nombre: "Lía", edad: 28 }, "edad"); // number`,
      },
      {
        type: "term",
        term: "keyof",
        definition: "un operador que da la unión de las claves de un tipo. `keyof { nombre: string; edad: number }` es `\"nombre\" | \"edad\"`.",
      },
      {
        type: "p",
        text: "En `leer`, `K extends keyof T` garantiza que la clave existe en el objeto, y `T[K]` es el tipo de esa propiedad. Por eso `leer(..., \"edad\")` devuelve `number` y `leer(..., \"email\")` ni siquiera compila.",
      },
      {
        type: "diagram",
        caption: "El tipo que entra decide el tipo que sale: eso es lo que conecta un genérico.",
        layout: "flow",
        nodes: [
          { label: "Argumento", sub: "Producto[]" },
          { label: "TypeScript deduce T", sub: "T = Producto", highlight: true },
          { label: "Resultado", sub: "Producto | undefined" },
        ],
      },
      { type: "h2", text: "¿Genérico, unión o nada?" },
      {
        type: "p",
        text: "Una pista práctica: si el parámetro de tipo aparece una sola vez en la firma, probablemente sobra. Un genérico tiene sentido cuando **conecta** dos lugares, como la entrada y la salida. Si una función acepta texto o número y devuelve siempre un texto, alcanza con una unión.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// Sobra el genérico: T aparece una sola vez
function mostrarMal<T>(valor: T): string { return String(valor); }
function mostrar(valor: unknown): string { return String(valor); }

// Aquí sí conecta: lo que entra es lo que sale
function conLog<T>(valor: T): T { console.log(valor); return valor; }`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una función que solo lee una lista conviene recibirla como `readonly T[]`. Así acepta también listas de solo lectura y te impide modificarla por error. Si recibe `T[]` y hace `push`, podrías meter un elemento del tipo equivocado en la lista de otra parte del código.",
      },
      {
        type: "try",
        prompt: "Escribe la firma de una función `agruparPor` que recibe una lista de objetos y el nombre de una de sus claves, y devuelve un objeto con listas agrupadas. Solo la firma: piensa qué parámetros de tipo necesitas.",
        answer: "Por ejemplo: `function agruparPor<T, K extends keyof T>(items: readonly T[], clave: K): Record<string, T[]>`. `T` conecta los elementos de entrada con los de salida, y `K extends keyof T` garantiza que la clave existe. (`Record` lo vas a ver en la próxima lección: es un objeto con claves y valores de cierto tipo.)",
      },
      {
        type: "check",
        question: "Una compañera escribió `function guardar<T>(dato: T): void`. ¿Qué le sugieres?",
        options: [
          "Nada: los genéricos siempre son mejores que los tipos fijos, porque aceptan cualquier dato que llegue.",
          "Cambiar `T` por el tipo concreto o por `unknown`: el genérico aparece una sola vez y no conecta nada.",
          "Agregar un segundo parámetro de tipo `U` para que sea más flexible y pueda guardar dos datos.",
        ],
        answer: 1,
        explanation: "Un genérico que no conecta entrada con salida no aporta precisión, solo ruido. Más parámetros de tipo empeoran el problema.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los genéricos también existen en los tipos, no solo en las funciones. TypeScript trae varios ya hechos para transformar tipos que ya tienes: los utility types.",
      },
    ],
    keyTakeaways: [
      "Un genérico recibe un tipo como parámetro: lo que sale depende de lo que entra.",
      "TypeScript deduce los parámetros de tipo a partir de los argumentos.",
      "Con `extends` limitas los tipos aceptados; con `keyof T` y `T[K]` relacionas claves y valores.",
      "Si el parámetro de tipo aparece una sola vez, probablemente no lo necesitas.",
    ],
  },
  {
    slug: "typescript-utility-types",
    title: "Utility types: transformar tipos que ya tienes",
    summary: "Partial, Pick, Omit, Record y compañía: crea variantes de un tipo sin copiarlo, para que todo quede sincronizado con una única definición.",
    skillId: "typescript",
    level: "intermedio",
    minutes: 7,
    module: "Código reutilizable",
    objective: "derivar tipos para crear, editar y resumir datos a partir de una única definición usando `Partial`, `Pick`, `Omit` y `Record`.",
    blocks: [
      {
        type: "p",
        text: "Tienes una interface `Producto` con id, nombre, precio y stock. El formulario de alta no lleva id, porque lo genera la base de datos. La edición permite cambiar solo algunos campos. El listado muestra solo id y nombre. ¿Escribes cuatro interfaces casi iguales? Si mañana `precio` pasa a llamarse `precioUnitario`, tendrás que acordarte de cambiarlas todas.",
      },
      {
        type: "term",
        term: "Utility type",
        definition: "un tipo genérico que ya trae TypeScript para crear un tipo nuevo a partir de otro: hacer todo opcional, quedarse con algunas propiedades, quitar otras.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como sacar fotocopias con distintos ajustes del mismo documento original: una con algunos párrafos tapados, otra en borrador. Si corriges el original, la próxima copia sale corregida. Nunca editas las copias a mano.",
      },
      { type: "h2", text: "Los cuatro que vas a usar siempre" },
      {
        type: "code",
        lang: "ts",
        code: `interface Producto {
  id: string;
  nombre: string;
  precio: number;
  stock: number;
}

type NuevoProducto = Omit<Producto, "id">;          // todo menos id
type CambiosProducto = Partial<NuevoProducto>;      // todo opcional
type ResumenProducto = Pick<Producto, "id" | "nombre">; // solo esas dos
type StockPorSucursal = Record<"centro" | "norte", number>;

function actualizar(id: string, cambios: CambiosProducto) {
  // cambios.precio es number | undefined
}`,
      },
      {
        type: "list",
        items: [
          "`Omit<T, \"a\">`: el tipo sin la propiedad `a`.",
          "`Pick<T, \"a\" | \"b\">`: solo las propiedades `a` y `b`.",
          "`Partial<T>`: todas las propiedades opcionales. Su contrario es `Required<T>`.",
          "`Record<K, V>`: un objeto cuyas claves son `K` y cuyos valores son `V`.",
        ],
      },
      {
        type: "check",
        question: "La ruta de tu API para editar productos (`PATCH /productos/:id`) permite cambiar uno o varios campos, pero nunca el id. ¿Qué tipo describe mejor el cuerpo?",
        options: [
          "`Omit<Producto, \"id\">`",
          "`Partial<Omit<Producto, \"id\">>`",
          "`Pick<Producto, \"nombre\" | \"precio\">`",
        ],
        answer: 1,
        explanation: "`Producto` exigiría todos los campos. `Partial<Producto>` dejaría mandar un id nuevo. Combinar `Omit` y `Partial` dice exactamente: cualquier subconjunto de campos, salvo el id.",
      },
      { type: "h2", text: "Sacar tipos de funciones y promesas" },
      {
        type: "p",
        text: "Otro grupo de utility types extrae información de cosas que ya existen. Son útiles cuando una librería no exporta el tipo que necesitas, o para no repetir lo que una función ya dice.",
      },
      {
        type: "code",
        lang: "ts",
        code: `async function obtenerPerfil(id: string) {
  return { id, nombre: "Ana", plan: "pro" as const };
}

type Perfil = Awaited<ReturnType<typeof obtenerPerfil>>;
// { id: string; nombre: string; plan: "pro" }

type ArgsPerfil = Parameters<typeof obtenerPerfil>; // [id: string]
type SinNulos = NonNullable<string | null | undefined>; // string`,
      },
      {
        type: "p",
        text: "`ReturnType` da lo que devuelve una función. Como `obtenerPerfil` es `async`, devuelve una promesa, y `Awaited` saca el valor de adentro. `Parameters` da los parámetros como tupla, y `NonNullable` quita `null` y `undefined` de una unión.",
      },
      {
        type: "compare",
        caption: "Qué utility type usar según lo que necesitas",
        columns: ["Necesitas", "Usa"],
        rows: [
          { label: "Formulario de alta", values: ["El tipo sin campos generados", "`Omit<T, \"id\" | \"creadoEn\">`"] },
          { label: "Edición parcial", values: ["Todos los campos opcionales", "`Partial<T>`"] },
          { label: "Vista de lista", values: ["Pocos campos", "`Pick<T, ...>`"] },
          { label: "Tabla por clave fija", values: ["Un valor por cada opción", "`Record<Opciones, V>`"] },
        ],
      },
      {
        type: "try",
        prompt: "Tienes `type Dia = \"lun\" | \"mar\" | \"mie\"`. Declara un objeto con el horario de apertura de cada día (un texto como `\"9:00\"`) de forma que TypeScript avise si falta un día.",
        answer: "`const apertura: Record<Dia, string> = { lun: \"9:00\", mar: \"9:00\", mie: \"10:00\" };`. `Record` con una unión como claves exige todas: si olvidas `mie`, no compila. Si agregas un día a `Dia`, TypeScript te marca este objeto.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si te encuentras copiando una interface para cambiarle una o dos propiedades, detente: casi siempre hay un utility type que lo resuelve. Una sola definición, muchas vistas.",
      },
      {
        type: "check",
        question: "Usas `Record<string, number>` para el stock de cada producto por id. Lees `stock[\"p99\"]`, que no existe. ¿Qué tipo te da TypeScript por defecto?",
        options: [
          "`number | undefined`, siempre, porque TypeScript sabe que una clave puede no estar en el objeto.",
          "`number`, aunque al ejecutar sea `undefined`. Para que avise hay que activar una opción del tsconfig.",
          "Un error de compilación, porque `\"p99\"` no es una de las claves que se cargaron al crear el objeto.",
        ],
        answer: 1,
        explanation: "Con claves `string`, TypeScript supone que cualquier clave existe. La opción `noUncheckedIndexedAccess` cambia eso y devuelve `number | undefined`. La vas a activar en la lección de configuración.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora todo fueron objetos planos. Cuando un objeto tiene estado interno que proteger, entran las clases. En la próxima lección vas a ver qué les agrega TypeScript.",
      },
    ],
    keyTakeaways: [
      "Los utility types crean variantes de un tipo sin copiarlo.",
      "`Omit`, `Pick`, `Partial` y `Record` cubren la mayoría de los casos del día a día.",
      "`ReturnType`, `Parameters` y `Awaited` extraen tipos de funciones y promesas existentes.",
      "Una sola definición y muchas vistas: si cambias el original, todo se actualiza.",
    ],
  },
  {
    slug: "typescript-clases",
    title: "Clases con tipos",
    summary: "Qué agrega TypeScript a las clases de JavaScript: tipos en propiedades, private frente a #privado, implements y cuándo conviene un objeto plano.",
    skillId: "typescript",
    level: "intermedio",
    minutes: 7,
    module: "Código reutilizable",
    objective: "escribir una clase tipada que proteja su estado y decidir cuándo usar una clase y cuándo un objeto plano con una interface.",
    blocks: [
      {
        type: "p",
        text: "Un carrito de compras tiene reglas: la cantidad nunca es negativa y el total siempre coincide con los productos. Si cualquier parte del código puede tocar la lista de productos directamente, tarde o temprano alguien rompe una regla. Necesitas algo que guarde el estado y solo deje cambiarlo por métodos que respetan las reglas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una clase es como un cajero automático. No metes la mano en la caja fuerte: usas los botones, y el cajero comprueba que tengas saldo antes de darte el dinero. Los métodos son los botones; el estado privado, la caja fuerte.",
      },
      { type: "h2", text: "Una clase tipada" },
      {
        type: "code",
        lang: "ts",
        code: `interface Linea { sku: string; cantidad: number; precio: number }

class Carrito {
  #lineas: Linea[] = [];              // privado de verdad (JavaScript)

  agregar(linea: Linea): void {
    if (linea.cantidad <= 0) throw new Error("Cantidad inválida");
    this.#lineas.push(linea);
  }

  get total(): number {
    return this.#lineas.reduce((acc, l) => acc + l.cantidad * l.precio, 0);
  }
}`,
      },
      {
        type: "p",
        text: "Las propiedades se declaran con su tipo, como en una interface. El campo `#lineas` empieza con `#`, la forma de JavaScript de hacerlo privado: nada fuera de la clase puede leerlo ni modificarlo. El `get total()` se usa como una propiedad (`carrito.total`), pero se calcula cada vez.",
      },
      { type: "h2", text: "private, # y readonly" },
      {
        type: "p",
        text: "TypeScript también tiene la palabra `private`. Parece lo mismo, pero no lo es: `private` es una regla del chequeo que desaparece al ejecutar, mientras que `#` es privado también en ejecución.",
      },
      {
        type: "compare",
        caption: "Dos formas de ocultar un campo",
        columns: ["`private campo`", "`#campo`"],
        rows: [
          { label: "Quién lo impone", values: ["Solo TypeScript, al revisar", "JavaScript, al ejecutar"] },
          { label: "Se puede leer desde afuera al ejecutar", values: ["Sí, con trucos", "No"] },
          { label: "Lo ejecuta Node sin compilar", values: ["Sí (se borra la palabra)", "Sí"] },
          { label: "Recomendado para código nuevo", values: ["Aceptable", "Sí"] },
        ],
      },
      {
        type: "check",
        question: "Una clase guarda un token de acceso y no quieres que ningún otro código pueda leerlo, ni siquiera con `(obj as any).token`. ¿Qué usas?",
        options: ["`private token: string`", "`#token: string`", "`readonly token: string`"],
        answer: 1,
        explanation: "`private` solo existe mientras TypeScript revisa; con `as any` se esquiva. `readonly` impide reasignar, no leer. `#token` es privado también al ejecutar.",
      },
      { type: "h2", text: "implements: cumplir un contrato" },
      {
        type: "term",
        term: "implements",
        definition: "una palabra que pide a TypeScript comprobar que una clase tiene todo lo que exige una interface. No hereda código: solo revisa.",
      },
      {
        type: "code",
        lang: "ts",
        code: `interface Notificador {
  enviar(destino: string, mensaje: string): Promise<void>;
}

class NotificadorEmail implements Notificador {
  async enviar(destino: string, mensaje: string) { /* llama al proveedor de email */ }
}

class NotificadorFalso implements Notificador {   // para tests
  enviados: string[] = [];
  async enviar(destino: string, mensaje: string) { this.enviados.push(mensaje); }
}`,
      },
      {
        type: "p",
        text: "El resto del código depende de `Notificador`, no de una clase concreta. Así puedes cambiar el proveedor de email o usar una versión falsa en los tests sin tocar nada más.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Quizás veas `constructor(private nombre: string)`, un atajo que declara y asigna la propiedad a la vez. Es cómodo, pero genera código propio: Node no lo ejecuta directamente. Escribe la propiedad y la asignación por separado si quieres que tu código se borre limpio.",
      },
      { type: "h2", text: "¿Clase u objeto plano?" },
      {
        type: "p",
        text: "Gracias al tipado estructural, no necesitas clases para tener tipos. Para datos que viajan (respuestas de API, filas de una base), usa interfaces y objetos planos: se convierten a JSON sin perder nada. Las clases convienen cuando hay estado con reglas que proteger, como el carrito, una conexión o una caché.",
      },
      {
        type: "try",
        prompt: "Recibes un pedido de una API como JSON y escribes `if (pedido instanceof Pedido)`. Siempre da `false`. ¿Por qué?",
        answer: "Porque el JSON se convierte en un objeto plano: tiene la forma de un `Pedido`, pero no fue creado con `new Pedido()`. `instanceof` mira cómo se creó el objeto, no su forma. Para datos que llegan de afuera, usa uniones discriminadas o validación con esquemas.",
      },
      {
        type: "check",
        question: "¿Cuál de estos casos pide una clase más que un objeto plano?",
        options: [
          "La respuesta de `GET /usuarios/:id` que muestras en un perfil, con nombre, foto y correo.",
          "Un limitador que cuenta intentos por minuto y bloquea si se pasan del límite.",
          "La configuración de colores de tu app, que se lee una vez al arrancar y no cambia.",
        ],
        answer: 1,
        explanation: "El limitador tiene estado interno (los contadores) y reglas que nadie de afuera debería saltarse. Los otros dos son datos: viajan o se leen, y una interface alcanza.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus tipos, funciones y clases viven en muchos archivos. En la próxima lección vas a ver cómo compartirlos entre archivos con módulos y por qué conviene marcar los imports de tipos.",
      },
    ],
    keyTakeaways: [
      "Las clases de TypeScript son clases de JavaScript con tipos en propiedades y métodos.",
      "`#campo` es privado también al ejecutar; `private` solo mientras TypeScript revisa.",
      "`implements` comprueba que una clase cumple una interface, sin heredar código.",
      "Usa objetos planos para datos y clases para estado con reglas que proteger.",
    ],
  },
  {
    slug: "typescript-modulos-e-import-type",
    title: "Módulos e imports de tipos",
    summary: "Comparte tipos y funciones entre archivos con import y export, marca los imports de tipos con import type y elige la resolución de módulos correcta.",
    skillId: "typescript",
    level: "intermedio",
    minutes: 7,
    module: "Código reutilizable",
    objective: "organizar tipos y funciones en módulos, usar `import type` y elegir entre `bundler` y `nodenext` según dónde corre tu código.",
    blocks: [
      {
        type: "p",
        text: "Tu proyecto creció: los tipos del dominio viven en un archivo, los servicios en otro, las pantallas en otro más. Al ejecutar con Node aparece un error raro: un import apunta a algo que «no existe». Era un tipo, y los tipos se borran antes de ejecutar. Hay que decirle claramente a cada herramienta qué es tipo y qué es código.",
      },
      {
        type: "term",
        term: "Módulo",
        definition: "un archivo con `import` o `export`. Lo que declara es privado salvo que lo exportes, y otros archivos lo usan importándolo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una mudanza. Las cajas con muebles (código) viajan en el camión; los planos de la casa (tipos) se usan para planificar, pero no se suben. Si una etiqueta no dice qué contiene la caja, alguien puede dejar un mueble en la vereda. `import type` es la etiqueta «esto es solo un plano».",
      },
      { type: "h2", text: "Exportar e importar tipos" },
      {
        type: "code",
        lang: "ts",
        code: `// src/dominio/pedido.ts
export interface Pedido { id: string; total: number }
export function crearPedido(total: number): Pedido {
  return { id: crypto.randomUUID(), total };
}

// src/servicios/facturacion.ts
import { crearPedido, type Pedido } from "../dominio/pedido.ts";

export function facturar(p: Pedido): string {
  return \`Factura \${p.id}: \${p.total.toFixed(2)}\`;
}`,
      },
      {
        type: "p",
        text: "Los tipos se exportan igual que las funciones. Al importarlos, la palabra `type` delante de `Pedido` dice «esto es solo un tipo, bórralo al ejecutar». Puedes marcarlo dentro de las llaves, como en el ejemplo, o en una línea aparte con `import type { Pedido } from ...`.",
      },
      {
        type: "p",
        text: "Con la opción `verbatimModuleSyntax` en el `tsconfig`, TypeScript te obliga a marcar todo import que solo sea un tipo. Es la configuración recomendada hoy: Node, Vite y esbuild procesan cada archivo por separado y no tienen cómo adivinar qué era un tipo.",
      },
      {
        type: "check",
        question: "Con `verbatimModuleSyntax` activado, escribes `import { Pedido } from \"./pedido.ts\"` y solo usas `Pedido` como tipo. ¿Qué pasa?",
        options: [
          "Nada: TypeScript detecta que solo es un tipo y borra el import solo, sin avisar.",
          "TypeScript marca un error y te pide `import type` (o `type Pedido` dentro de las llaves).",
          "Node lo convierte en un objeto vacío al ejecutar, así que el import funciona pero no sirve.",
        ],
        answer: 1,
        explanation: "Esa opción hace explícita la diferencia: lo que no lleva `type` se conserva al ejecutar. Como `Pedido` no existe en JavaScript, el import fallaría; por eso TypeScript te avisa antes.",
      },
      { type: "h2", text: "Cómo encuentra TypeScript cada archivo" },
      {
        type: "term",
        term: "Resolución de módulos",
        definition: "las reglas que usa una herramienta para encontrar el archivo detrás de un import como `\"./pedido\"` o `\"zod\"`.",
      },
      {
        type: "p",
        text: "TypeScript necesita usar las mismas reglas que la herramienta que ejecuta tu código, o te dirá que algo está bien cuando no lo está. Hoy hay dos opciones que importan, y se eligen según dónde corre tu código.",
      },
      {
        type: "compare",
        caption: "Elige según quién va a ejecutar el código",
        columns: ["`bundler`", "`nodenext`"],
        rows: [
          { label: "Para", values: ["Apps con Vite, Next.js, esbuild", "Código que corre en Node y librerías para npm"] },
          { label: "Extensión en imports relativos", values: ["Opcional: `./pedido`", "Obligatoria: `./pedido.ts` o `./pedido.js`"] },
          { label: "Configuración", values: ["`module: esnext` y `moduleResolution: bundler`", "`module: nodenext`"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los alias como `@/componentes` se configuran en `paths` del `tsconfig`, pero TypeScript no reescribe esas rutas al ejecutar. El bundler o Node también tienen que conocerlos. Si solo los configuras en TypeScript, el editor no se queja y la app falla al arrancar.",
      },
      {
        type: "try",
        prompt: "Vas a crear un script que corre con `node` en un servidor y una página hecha con Vite. ¿Qué `moduleResolution` usarías en cada uno?",
        answer: "El script de Node: `nodenext` (con `module: nodenext`), porque sigue las reglas exactas de Node, incluidas las extensiones obligatorias. La página con Vite: `bundler`, que imita cómo Vite resuelve los imports. Si fuera una librería para publicar en npm, también `nodenext`: si funciona ahí, funciona en todos lados.",
      },
      {
        type: "check",
        question: "En un proyecto con `module: nodenext`, ¿cuál de estos imports relativos es válido?",
        options: [
          "`import { crearPedido } from \"./pedido\";`, porque la extensión se resuelve sola.",
          "`import { crearPedido } from \"./pedido.ts\";` o `.js`, según la configuración.",
          "`import { crearPedido } from \"pedido\";`, porque `nodenext` busca primero en la carpeta actual.",
        ],
        answer: 1,
        explanation: "Node exige la extensión en imports relativos, y `nodenext` copia esa regla. Sin `./`, `\"pedido\"` se buscaría como un paquete de `node_modules`. Usar `.ts` en el import requiere `allowImportingTsExtensions` o `rewriteRelativeImportExtensions`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya compartes tipos entre tus archivos. Pero ¿de dónde saca TypeScript los tipos de un paquete de npm escrito en JavaScript? En la próxima lección vas a conocer los archivos de declaración.",
      },
    ],
    keyTakeaways: [
      "Los tipos se exportan e importan como cualquier otra cosa de un módulo.",
      "Marca los imports de solo tipos con `type`; `verbatimModuleSyntax` lo vuelve obligatorio.",
      "Usa `moduleResolution: bundler` en apps con bundler y `module: nodenext` para Node y librerías.",
      "Los alias de `paths` también deben configurarse en la herramienta que ejecuta el código.",
    ],
  },
  {
    slug: "typescript-archivos-de-declaracion",
    title: "Archivos de declaración (.d.ts)",
    summary: "De dónde salen los tipos de un paquete de npm, qué hacer cuando no tiene, cómo ampliar tipos globales y cómo publicar los tipos de tu librería.",
    skillId: "typescript",
    level: "intermedio",
    minutes: 8,
    module: "Código reutilizable",
    objective: "conseguir o escribir los tipos de una librería que no los trae, ampliar tipos de terceros y publicar los de tu propio paquete.",
    blocks: [
      {
        type: "p",
        text: "Instalas una librería pequeña para generar slugs y al importarla aparece: «Could not find a declaration file for module». La librería funciona, pero TypeScript no sabe qué funciones tiene ni qué reciben. Es uno de los errores más comunes al empezar, y tiene una solución ordenada.",
      },
      {
        type: "term",
        term: "Archivo de declaración (.d.ts)",
        definition: "un archivo que solo contiene tipos: describe la forma de un código JavaScript que vive en otro lugar, sin incluir ese código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un `.d.ts` es como el manual de un electrodoméstico importado. El aparato funciona igual con o sin manual, pero sin él no sabes qué hace cada botón. Algunos fabricantes lo traen en la caja; para otros, alguien de la comunidad escribió uno; y a veces te toca escribir tú una hoja con los botones que usas.",
      },
      { type: "h2", text: "De dónde salen los tipos de un paquete" },
      {
        type: "list",
        ordered: true,
        items: [
          "**El propio paquete:** muchos traen sus `.d.ts`. No tienes que hacer nada.",
          "**DefinitelyTyped:** un repositorio de la comunidad. Se instalan con `npm install -D @types/nombre`.",
          "**Tú:** si no hay nada, escribes un `.d.ts` con lo que usas.",
        ],
      },
      {
        type: "term",
        term: "@types",
        definition: "los paquetes de npm con tipos escritos por la comunidad para librerías que no los traen, como `@types/node` o `@types/express`.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// src/tipos/legacy-slugify.d.ts
declare module "legacy-slugify" {
  export interface OpcionesSlug {
    separador?: string;
    minusculas?: boolean;
  }
  export default function slugify(texto: string, opciones?: OpcionesSlug): string;
}`,
        caption: "Solo describes lo que usas: no hace falta tipar la librería entera.",
      },
      {
        type: "p",
        text: "`declare module` le dice a TypeScript: «cuando alguien importe `\"legacy-slugify\"`, esta es su forma». La palabra `declare` indica que el código existe en otro lado y que aquí solo describes cómo es.",
      },
      {
        type: "check",
        question: "Importas `express` y TypeScript dice que no encuentra los tipos. ¿Qué haces primero?",
        options: [
          "Escribir un `.d.ts` con todas las funciones de Express.",
          "Instalar `@types/express`, que mantiene la comunidad.",
          "Agregar `declare module \"express\";` sin cuerpo para que se calle.",
        ],
        answer: 1,
        explanation: "Para librerías populares casi siempre existe un paquete `@types`. Escribir los tipos a mano es el último recurso. Y la declaración sin cuerpo convierte todo el paquete en `any`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`declare module \"x\";` sin cuerpo silencia el error, pero todo lo que importes de `x` será `any`, y ya sabes que `any` se contagia. Úsalo solo como paso temporal y reemplázalo pronto por las firmas que de verdad usas.",
      },
      { type: "h2", text: "Ampliar tipos que ya existen" },
      {
        type: "p",
        text: "Las interfaces se combinan: si declaras dos veces una interface con el mismo nombre en el mismo lugar, TypeScript une sus propiedades. Las librerías aprovechan esto para que agregues tus propios campos, por ejemplo el usuario autenticado en la petición de Express.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// src/tipos/entorno.d.ts
declare global {
  interface Window {
    __CONFIG__: { apiUrl: string; version: string };
  }
}

declare module "express-serve-static-core" {
  interface Request { usuarioId?: string }   // se suma a lo que ya tiene
}

export {}; // hace que el archivo sea un módulo`,
      },
      {
        type: "term",
        term: "Module augmentation",
        definition: "agregar propiedades a los tipos de una librería desde tu código, declarando de nuevo su interface dentro de `declare module \"paquete\"`.",
      },
      { type: "h2", text: "Publicar los tipos de tu librería" },
      {
        type: "p",
        text: "Si publicas un paquete, activa `declaration: true` para que `tsc` genere los `.d.ts` junto al JavaScript, y apunta a ellos desde `exports` en `package.json`, con la condición `types` primero.",
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "name": "@acme/utilidades",
  "type": "module",
  "exports": {
    ".": { "types": "./dist/index.d.ts", "default": "./dist/index.js" }
  },
  "files": ["dist"]
}`,
      },
      {
        type: "try",
        prompt: "Tu app guarda en `window.__CONFIG__` la URL de la API, y TypeScript dice que esa propiedad no existe en `Window`. ¿Qué escribes y dónde?",
        answer: "Un archivo `.d.ts` (por ejemplo `src/tipos/entorno.d.ts`) con `declare global { interface Window { __CONFIG__: { apiUrl: string } } }` y un `export {}` al final. La interface `Window` se combina con la tuya, y desde ahí `window.__CONFIG__.apiUrl` es un `string`.",
      },
      {
        type: "check",
        question: "Agregas `usuarioId` a `Request` de Express con module augmentation. ¿Qué garantiza eso al ejecutar?",
        options: [
          "Que cada petición tendrá un `usuarioId`, porque Express lo agrega al construir el `Request`.",
          "Nada: solo le dice a TypeScript que la propiedad puede existir. Tu middleware tiene que asignarla.",
          "Que Express valide el `usuarioId` en cada petición y rechace las que no lo traen con un 401.",
        ],
        answer: 1,
        explanation: "Los `.d.ts` describen, no ejecutan. Si nadie asigna `usuarioId`, valdrá `undefined`. Por eso conviene declararla opcional (`?`) y revisarla antes de usarla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste el módulo de código reutilizable. En el próximo vas a conocer las herramientas con las que están hechos los utility types, empezando por los tipos mapeados.",
      },
    ],
    keyTakeaways: [
      "Un `.d.ts` describe código JavaScript que existe en otro lugar; no contiene código.",
      "Los tipos vienen del propio paquete, de `@types/nombre` o de un `.d.ts` que escribes tú.",
      "`declare module \"x\";` sin cuerpo vuelve `any` todo el paquete: úsalo solo como paso temporal.",
      "Amplía tipos de terceros con `declare global` o `declare module`, y publica los tuyos con `declaration` y `exports`.",
    ],
  },
  {
    slug: "typescript-tipos-mapeados",
    title: "Tipos mapeados: recorrer las claves de un tipo",
    summary: "Cómo funcionan por dentro Partial y Readonly: recorre las claves de un tipo con keyof, cambia modificadores y renombra o filtra claves con as.",
    skillId: "typescript",
    level: "avanzado",
    minutes: 8,
    module: "Tipos avanzados",
    objective: "leer y escribir tipos mapeados simples que transforman cada propiedad de otro tipo.",
    blocks: [
      {
        type: "p",
        text: "Tu formulario de registro tiene campos: nombre, email, edad. Para cada campo necesitas guardar un mensaje de error. Podrías escribir una interface `ErroresRegistro` a mano, pero cada vez que agregues un campo al formulario tendrás que acordarte de agregarlo también ahí. ¿Y si el tipo de errores se construyera solo, a partir del formulario?",
      },
      {
        type: "term",
        term: "Tipo mapeado",
        definition: "un tipo que recorre las claves de otro tipo y crea una propiedad nueva por cada una. Es el «bucle for» del sistema de tipos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una planilla de calificaciones generada desde la lista de alumnos: por cada nombre aparece una fila nueva. Si se inscribe alguien más, la planilla suma su fila sola. Nadie copia los nombres a mano.",
      },
      { type: "h2", text: "La forma básica" },
      {
        type: "code",
        lang: "ts",
        code: `interface Registro { nombre: string; email: string; edad: number }

type Errores<T> = { [K in keyof T]?: string };

type ErroresRegistro = Errores<Registro>;
// { nombre?: string; email?: string; edad?: string }

const errores: ErroresRegistro = { email: "El email no es válido" };`,
      },
      {
        type: "p",
        text: "Léelo así: «para cada clave `K` de las claves de `T`, crea una propiedad opcional de tipo `string`». `keyof T` es la unión de claves que viste con los genéricos, y `in` las recorre de a una.",
      },
      {
        type: "p",
        text: "Con la misma idea puedes conservar el tipo original de cada propiedad usando `T[K]`. Así está definido `Partial` de verdad: `{ [K in keyof T]?: T[K] }`. No hay magia en los utility types: son tipos mapeados que ya vienen escritos.",
      },
      {
        type: "check",
        question: "¿Qué produce `type Banderas<T> = { [K in keyof T]: boolean }` aplicado a `{ nombre: string; edad: number }`?",
        options: [
          "`{ nombre: string; edad: number }`",
          "`{ nombre: boolean; edad: boolean }`",
          "`boolean[]` con una posición por clave",
        ],
        answer: 1,
        explanation: "Recorre cada clave (`nombre`, `edad`) y le asigna `boolean`. Por ejemplo, sirve para guardar qué campos del formulario ya tocó el usuario.",
      },
      { type: "h2", text: "Cambiar modificadores" },
      {
        type: "p",
        text: "Dentro de un tipo mapeado puedes agregar o quitar `readonly` y `?`. Un signo `-` delante los quita; sin signo (o con `+`) los agrega.",
      },
      {
        type: "code",
        lang: "ts",
        code: `type Mutable<T> = { -readonly [K in keyof T]: T[K] };   // quita readonly
type Completo<T> = { [K in keyof T]-?: T[K] };          // quita el ?

interface Config { readonly tema?: "claro" | "oscuro" }
type ConfigEditable = Mutable<Config>;   // { tema?: "claro" | "oscuro" }
type ConfigFinal = Completo<Config>;     // { readonly tema: "claro" | "oscuro" }`,
      },
      { type: "h2", text: "Renombrar y filtrar claves" },
      {
        type: "p",
        text: "Con `as` después de la clave puedes cambiarle el nombre. Y si el nuevo nombre resulta ser `never`, esa propiedad desaparece: así se filtran claves.",
      },
      {
        type: "code",
        lang: "ts",
        code: `type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};
type GettersRegistro = Getters<Registro>;
// { getNombre: () => string; getEmail: () => string; getEdad: () => number }

type SoloTextos<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};
type TextosRegistro = SoloTextos<Registro>; // { nombre: string; email: string }`,
      },
      {
        type: "p",
        text: "En `Getters`, el nombre nuevo se arma con un template literal type (los verás en dos lecciones) y `Capitalize` pone la primera letra en mayúscula. En `SoloTextos`, la parte `T[K] extends string ? K : never` es un tipo condicional: si el valor es texto, conserva la clave; si no, la descarta.",
      },
      {
        type: "diagram",
        caption: "Un tipo mapeado toma cada clave, decide qué hacer con ella y arma el tipo nuevo.",
        layout: "flow",
        nodes: [
          { label: "keyof T", sub: "\"nombre\" | \"email\" | \"edad\"" },
          { label: "Para cada K", sub: "[K in keyof T]", highlight: true },
          { label: "Renombrar o filtrar", sub: "as ..." },
          { label: "Tipo nuevo", sub: "una propiedad por clave" },
        ],
      },
      {
        type: "try",
        prompt: "Escribe un tipo mapeado `Validadores<T>` que, para cada propiedad de `T`, guarde una función que recibe el valor de esa propiedad y devuelve `true` o `false`.",
        answer: "`type Validadores<T> = { [K in keyof T]: (valor: T[K]) => boolean };`. Con `Registro`, `edad` tendría `(valor: number) => boolean` y `email`, `(valor: string) => boolean`. Si el formulario suma un campo, TypeScript exige su validador.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Antes de escribir tu propio tipo mapeado, revisa si un utility type ya lo resuelve (`Partial`, `Readonly`, `Record`, `Pick`). Son conocidos por todo el equipo y dan mensajes de error más claros.",
      },
      {
        type: "check",
        question: "Agregas el campo `telefono: string` a `Registro`. ¿Qué pasa con `ErroresRegistro` y `TextosRegistro`?",
        options: [
          "Nada: hay que agregar `telefono` a mano en cada uno, porque se copiaron al definirlos.",
          "Los dos se actualizan solos: aparece `telefono?` en errores y `telefono` en textos.",
          "Solo se actualiza `ErroresRegistro`, porque los tipos con `?` se recalculan y los otros no.",
        ],
        answer: 1,
        explanation: "Los dos se construyen recorriendo las claves de `Registro`. Como `telefono` es un texto, también pasa el filtro de `SoloTextos`. Esa es la gracia: una sola definición manda.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En el filtro de claves usaste un `extends ? :` sin explicarlo del todo. En la próxima lección vas a ver los tipos condicionales y cómo sacar un tipo de adentro de otro con `infer`.",
      },
    ],
    keyTakeaways: [
      "Un tipo mapeado recorre las claves de otro tipo: `{ [K in keyof T]: ... }`.",
      "`T[K]` conserva el tipo original de cada propiedad; así están hechos `Partial` y `Readonly`.",
      "Con `-readonly` y `-?` quitas modificadores; con `+` (o sin signo) los agregas.",
      "Con `as` renombras claves, y si el resultado es `never`, la clave se descarta.",
    ],
  },
  {
    slug: "typescript-tipos-condicionales",
    title: "Tipos condicionales e infer",
    summary: "Elige un tipo u otro según una condición con extends ? :, extrae partes de un tipo con infer y entiende cómo se reparten sobre las uniones.",
    skillId: "typescript",
    level: "avanzado",
    minutes: 8,
    module: "Tipos avanzados",
    objective: "leer tipos condicionales con `infer` como los de las librerías que usas, y escribir uno simple que extraiga un tipo de otro.",
    blocks: [
      {
        type: "p",
        text: "Abres los tipos de una librería para entender qué devuelve una función y te encuentras con `T extends Promise<infer V> ? V : T`. Parece un idioma extraño, pero es una pregunta con dos respuestas posibles. Cuando aprendas a leerla, los tipos de las librerías dejan de ser una caja negra.",
      },
      {
        type: "term",
        term: "Tipo condicional",
        definition: "un tipo que elige entre dos resultados según una condición: `A extends B ? X : Y` significa «si A encaja en B, el resultado es X; si no, Y».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el control de equipaje de un aeropuerto. Si tu valija entra en la medida, va a la cabina; si no, a la bodega. `extends` es la medida, y las dos ramas son los destinos. Y con `infer`, además de medirla, anotas qué traías adentro.",
      },
      { type: "h2", text: "Elegir un tipo según una condición" },
      {
        type: "code",
        lang: "ts",
        code: `type EsTexto<T> = T extends string ? "sí" : "no";

type A = EsTexto<"hola">;  // "sí"
type B = EsTexto<42>;      // "no"

type Respuesta<T> = T extends unknown[] ? { items: T; total: number } : { item: T };
type R1 = Respuesta<string[]>; // { items: string[]; total: number }
type R2 = Respuesta<string>;   // { item: string }`,
      },
      {
        type: "p",
        text: "En `extends`, «encaja» significa «se puede usar donde se pide B». `\"hola\"` encaja en `string`, así que el resultado es `\"sí\"`. En `Respuesta`, una API que devuelve listas lleva `items` y `total`, y una que devuelve un solo elemento lleva `item`.",
      },
      {
        type: "check",
        question: "¿Qué tipo es `type X = Respuesta<number[]>`?",
        options: ["`{ items: number[][]; total: number }`", "`{ items: number[]; total: number }`", "`number[]`"],
        answer: 1,
        explanation: "`number[]` encaja en `unknown[]` (cualquier array), así que se elige la primera rama.",
      },
      { type: "h2", text: "infer: sacar un tipo de adentro" },
      {
        type: "term",
        term: "infer",
        definition: "una palabra que, dentro de la condición, captura una parte del tipo en una variable nueva para usarla en el resultado.",
      },
      {
        type: "code",
        lang: "ts",
        code: `type ElementoDe<T> = T extends readonly (infer E)[] ? E : never;
type C = ElementoDe<string[]>;                // string

type Desenvolver<T> = T extends Promise<infer V> ? V : T;
type D = Desenvolver<Promise<number>>;        // number
type E = Desenvolver<boolean>;                // boolean (no era promesa)

type Retorno<F> = F extends (...args: never[]) => infer R ? R : never;
type G = Retorno<() => Date>;                 // Date (como ReturnType)`,
      },
      {
        type: "p",
        text: "En `ElementoDe`, la pregunta es «¿T es un array de algo?», y `infer E` le pone nombre a ese «algo». Si la respuesta es sí, el resultado es `E`. Así están hechos `ReturnType` y `Awaited`, que ya usaste.",
      },
      { type: "h2", text: "Sobre uniones, se reparte" },
      {
        type: "p",
        text: "Hay un detalle que sorprende: si pasas una unión a un tipo condicional genérico, la condición se aplica a cada miembro por separado y los resultados se vuelven a unir. Gracias a eso existe `Exclude`.",
      },
      {
        type: "code",
        lang: "ts",
        code: `type SinNulos<T> = T extends null | undefined ? never : T;
type H = SinNulos<string | null | undefined>;   // string

type Quitar<T, U> = T extends U ? never : T;      // así es Exclude
type Metodo = Quitar<"GET" | "POST" | "DELETE", "DELETE">; // "GET" | "POST"

type EsTextoTodo<T> = [T] extends [string] ? true : false; // corchetes: no reparte
type I = EsTextoTodo<string | number>;          // false`,
      },
      {
        type: "diagram",
        caption: "Con una unión, el condicional se aplica a cada miembro y junta lo que queda.",
        layout: "flow",
        nodes: [
          { label: "string | null | undefined", sub: "entra la unión" },
          { label: "Se evalúa por miembro", sub: "string → string; null → never…", highlight: true },
          { label: "Se juntan", sub: "string | never | never" },
          { label: "string", sub: "never desaparece de una unión" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Estos tipos se pueden anidar y volver recursivos, pero cada nivel hace más lento el editor y más confusos los mensajes de error. Úsalos en código de infraestructura (clientes de API, formularios, routers) y mantén simple la lógica de negocio.",
      },
      {
        type: "try",
        prompt: "Escribe un tipo `PrimerArgumento<F>` que devuelva el tipo del primer parámetro de una función. Pista: la forma de una función con primer parámetro es `(primero: infer P, ...resto: never[]) => unknown`.",
        answer: "`type PrimerArgumento<F> = F extends (primero: infer P, ...resto: never[]) => unknown ? P : never;`. Con `PrimerArgumento<(id: string, n: number) => void>` obtienes `string`. Es lo mismo que `Parameters<F>[0]`.",
      },
      {
        type: "check",
        question: "¿Qué da `Quitar<\"tarjeta\" | \"efectivo\" | \"cripto\", \"cripto\" | \"efectivo\">`?",
        options: ["`never`", "`\"tarjeta\"`", "`\"cripto\" | \"efectivo\"`"],
        answer: 1,
        explanation: "La condición se reparte: `\"tarjeta\"` no encaja en lo que se quita y se conserva; `\"efectivo\"` y `\"cripto\"` sí encajan y se vuelven `never`, que desaparece de la unión.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes bucles (mapeados), condiciones e `infer`. Falta una pieza: trabajar con textos a nivel de tipos. En la próxima lección vas a sacar los parámetros de una ruta como `/usuarios/:id`.",
      },
    ],
    keyTakeaways: [
      "`A extends B ? X : Y` elige un tipo según si A encaja en B.",
      "`infer` captura una parte del tipo para usarla en el resultado; así están hechos `ReturnType` y `Awaited`.",
      "Sobre una unión, el condicional se aplica a cada miembro; con `[T]` entre corchetes se evita.",
      "Reserva estos tipos para infraestructura: en la lógica de negocio, tipos simples.",
    ],
  },
];

export default lessons;
