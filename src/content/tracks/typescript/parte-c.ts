import type { Lesson } from "../../types";

/** TypeScript (formato guiado): lecciones 17–24. Plan: docs/curriculum/typescript.md */
const lessons: Lesson[] = [
  {
    slug: "typescript-template-literal-types",
    title: "Template literal types: tipos hechos de texto",
    summary: "Construye y descompone textos a nivel de tipos: nombres de eventos, claves con prefijo y los parámetros de una ruta como /usuarios/:id.",
    skillId: "typescript",
    level: "avanzado",
    minutes: 8,
    module: "Tipos avanzados",
    objective: "armar uniones de textos con template literal types y extraer partes de un texto con `infer`, como hacen los routers tipados.",
    blocks: [
      {
        type: "p",
        text: "Tu app tiene una función `ruta(\"/usuarios/:id\", { id: \"42\" })` que arma enlaces. Un día alguien escribe `{ userId: \"42\" }` y el enlace sale `/usuarios/` sin el número. El patrón de la ruta ya dice qué parámetros necesita: `:id`. ¿Podría TypeScript leer ese texto y exigir exactamente esos parámetros?",
      },
      {
        type: "term",
        term: "Template literal type",
        definition: "un tipo de texto armado con la misma sintaxis de comillas invertidas que usas en JavaScript, pero con tipos dentro de `${...}` en lugar de valores.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una máquina de sellos con letras intercambiables. Si pones «on» fijo y al lado una rueda con «Click» y «Focus», la máquina puede estampar «onClick» u «onFocus», y nada más. El template literal type es la máquina; las uniones, las ruedas.",
      },
      { type: "h2", text: "Armar textos" },
      {
        type: "code",
        lang: "ts",
        code: `type Evento = "click" | "focus";
type Manejador = \`on\${Capitalize<Evento>}\`;   // "onClick" | "onFocus"

type Talle = "S" | "M" | "L";
type Color = "rojo" | "azul";
type Sku = \`\${Color}-\${Talle}\`;               // "rojo-S" | "rojo-M" | ... (6 opciones)

type ClaveCache = \`usuario:\${number}\`;
const ok: ClaveCache = "usuario:42";
const mal: ClaveCache = "usuario:ana";          // error: ana no es un número`,
      },
      {
        type: "p",
        text: "Con uniones adentro, TypeScript combina todas las opciones: dos colores por tres talles dan seis SKU posibles. También puedes usar tipos amplios, como `${number}`, para describir un formato: «la palabra usuario, dos puntos y un número». `Capitalize`, `Uppercase` y `Lowercase` vienen incluidos.",
      },
      {
        type: "check",
        question: "Tienes `type Moneda = \"ARS\" | \"CLP\"` y `type Precio = \\`\\${number} \\${Moneda}\\``. ¿Cuál de estos valores es válido?",
        options: ["`\"1500 ars\"`", "`\"1500 ARS\"`", "`\"ARS 1500\"`"],
        answer: 1,
        explanation: "El formato es número, espacio y moneda, en ese orden y con las mayúsculas exactas. `\"1500 ars\"` falla por las minúsculas y `\"ARS 1500\"`, por el orden.",
      },
      { type: "h2", text: "Desarmar textos con infer" },
      {
        type: "p",
        text: "Combinado con `infer`, un template literal type puede leer un texto y capturar partes. Es lo que hacen los routers tipados para saber qué parámetros tiene una ruta.",
      },
      {
        type: "code",
        lang: "ts",
        code: `type ParamsDe<R extends string> =
  R extends \`\${string}:\${infer P}/\${infer Resto}\`
    ? { [K in P]: string } & ParamsDe<Resto>
    : R extends \`\${string}:\${infer P}\`
      ? { [K in P]: string }
      : {};

declare function ruta<R extends string>(patron: R, params: ParamsDe<R>): string;

ruta("/usuarios/:id/pedidos/:pedidoId", { id: "42", pedidoId: "7" }); // bien
ruta("/usuarios/:id", { userId: "42" }); // error: falta id`,
        caption: "El tipo lee el patrón y exige exactamente sus parámetros.",
      },
      {
        type: "p",
        text: "La primera condición pregunta: «¿hay un `:algo/` y algo más después?». Si es así, captura el nombre en `P`, crea `{ id: string }` y sigue leyendo el resto con el mismo tipo. La segunda atrapa el último parámetro. Si no queda ningún `:`, el resultado es un objeto vacío.",
      },
      {
        type: "diagram",
        caption: "El tipo va consumiendo el texto de izquierda a derecha y suma un parámetro por cada «:nombre».",
        layout: "flow",
        nodes: [
          { label: "/usuarios/:id/pedidos/:pedidoId", sub: "patrón completo" },
          { label: "Captura «id»", sub: "resto: pedidos/:pedidoId", highlight: true },
          { label: "Captura «pedidoId»", sub: "no queda resto" },
          { label: "{ id; pedidoId }", sub: "tipo final de params" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Estos tipos son recursivos: un tipo que se llama a sí mismo. TypeScript tiene un límite de profundidad, y si lo superas verás «Type instantiation is excessively deep». Úsalos para textos cortos y conocidos (rutas, claves), no para analizar textos largos.",
      },
      { type: "h2", text: "Dónde los vas a encontrar" },
      {
        type: "p",
        text: "Casi nunca vas a escribir tipos como `ParamsDe` en la lógica de tu app. Pero los vas a usar todo el tiempo: librerías de formularios que aceptan rutas como `\"direccion.ciudad\"`, routers que conocen tus parámetros y clientes de API que saben qué endpoints existen. Entenderlos te permite leer sus errores.",
      },
      {
        type: "try",
        prompt: "Escribe un tipo `VariableEntorno` que acepte solo textos que empiezan con `APP_`, como `\"APP_PUERTO\"` o `\"APP_URL\"`.",
        answer: "`type VariableEntorno = \\`APP_\\${string}\\`;`. `${string}` acepta cualquier texto después del prefijo, así que `\"APP_PUERTO\"` vale y `\"PUERTO\"` no.",
      },
      {
        type: "check",
        question: "¿Qué parámetros exige `ruta(\"/tiendas/:tiendaId/productos\", ...)` con el tipo `ParamsDe` del ejemplo?",
        options: ["Ninguno: la ruta termina en «productos».", "`{ tiendaId: string }`", "`{ tiendaId: string; productos: string }`"],
        answer: 1,
        explanation: "Solo los tramos que empiezan con `:` son parámetros. La primera condición captura `tiendaId`, el resto `productos` no tiene `:` y aporta un objeto vacío.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conoces todas las herramientas avanzadas del sistema de tipos. Ahora vas a usarlas para lo que importa de verdad: patrones de diseño que hacen que los errores de negocio no compilen. El primero: tratar los errores como valores.",
      },
    ],
    keyTakeaways: [
      "Un template literal type arma tipos de texto con la sintaxis de comillas invertidas.",
      "Con uniones adentro, TypeScript genera todas las combinaciones posibles.",
      "Con `infer` puedes desarmar un texto, por ejemplo para sacar los parámetros de una ruta.",
      "Son la base de routers y formularios tipados; en tu lógica de negocio, úsalos con moderación.",
    ],
    practice: ["typescript-get-set-por-ruta-inmutable"],
  },
  {
    slug: "typescript-errores-como-valores-result",
    title: "Errores como valores: el tipo Result",
    summary: "Haz que los errores esperables aparezcan en la firma de la función con un tipo Result, y deja las excepciones para lo verdaderamente inesperado.",
    skillId: "typescript",
    level: "avanzado",
    minutes: 7,
    module: "Tipos avanzados",
    objective: "devolver errores esperables con un tipo `Result` para que quien llama esté obligado a tratarlos.",
    blocks: [
      {
        type: "p",
        text: "Una función `retirar(saldo, monto)` lanza un error si no hay saldo suficiente. Quien la llama no lo sabe: la firma dice que devuelve un `number` y nada más. Olvida el `try/catch`, y el primer cliente sin saldo ve una pantalla de error genérica. TypeScript no avisa, porque las excepciones no aparecen en los tipos.",
      },
      {
        type: "term",
        term: "Result",
        definition: "un tipo que representa una operación que puede salir bien o mal: una unión discriminada con una variante de éxito (con el valor) y otra de error (con el motivo).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una excepción es como una alarma de incendio: interrumpe todo y alguien, en algún lugar, tiene que reaccionar. Un `Result` es como un sobre con la respuesta del banco: «aprobado» o «rechazado por saldo». Lo abres y decides qué hacer, sin sobresaltos.",
      },
      { type: "h2", text: "El error como parte del contrato" },
      {
        type: "code",
        lang: "ts",
        code: `type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

type ErrorRetiro = "saldo_insuficiente" | "cuenta_bloqueada";

function retirar(saldo: number, monto: number, bloqueada: boolean): Result<number, ErrorRetiro> {
  if (bloqueada) return { ok: false, error: "cuenta_bloqueada" };
  if (monto > saldo) return { ok: false, error: "saldo_insuficiente" };
  return { ok: true, value: saldo - monto };
}

const r = retirar(1000, 1500, false);
if (r.ok) console.log(\`Nuevo saldo: \${r.value}\`);
else console.log(\`No se pudo: \${r.error}\`);  // TypeScript sabe que es ErrorRetiro`,
      },
      {
        type: "p",
        text: "Ahora la firma dice la verdad: «devuelvo un número o uno de estos dos errores». Quien llama no puede leer `r.value` sin revisar `r.ok` primero, porque en la variante de error no existe. Es la unión discriminada de antes, usada para fallos.",
      },
      {
        type: "check",
        question: "Con el `retirar` del ejemplo, alguien escribe `const saldo = retirar(1000, 200, false).value;`. ¿Qué pasa?",
        options: [
          "Compila y devuelve 800, porque `retirar` resta el monto aunque falle la validación.",
          "Error de compilación: `value` solo existe cuando `ok` es `true`, y no lo revisaste.",
          "Lanza una excepción al ejecutar, porque el `Result` falla y nadie la captura con `try`.",
        ],
        answer: 1,
        explanation: "Sobre la unión, solo puedes usar lo que tienen en común las dos variantes, y `value` no lo es. TypeScript te obliga a revisar `ok`, que es justamente tratar el error.",
      },
      { type: "h2", text: "¿Result o excepción?" },
      {
        type: "p",
        text: "No se trata de eliminar las excepciones. La pregunta es si el error es **esperable**: algo que forma parte del negocio y que la pantalla debe mostrar bien. Los errores inesperados (un bug, la base de datos caída) siguen siendo excepciones: no hay nada razonable que hacer en cada llamada.",
      },
      {
        type: "compare",
        caption: "Qué usar según el tipo de fallo",
        columns: ["Result", "Excepción"],
        rows: [
          { label: "Ejemplos", values: ["Saldo insuficiente, email ya registrado, dato inválido", "Bug, red caída, disco lleno"] },
          { label: "Aparece en la firma", values: ["Sí", "No"] },
          { label: "Quién lo trata", values: ["Quien llama, siempre", "Un manejador general, más arriba"] },
        ],
      },
      { type: "h2", text: "Ayudantes para escribir menos" },
      {
        type: "code",
        lang: "ts",
        code: `const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

function parsearEdad(texto: string): Result<number, "vacio" | "formato"> {
  if (texto.trim() === "") return err("vacio");
  const n = Number(texto);
  return Number.isInteger(n) && n >= 0 ? ok(n) : err("formato");
}`,
      },
      {
        type: "p",
        text: "`ok` y `err` son dos genéricos pequeños. Usan `never` en el lado que no aplica: un éxito no tiene error posible, y `Result<number, never>` encaja en cualquier `Result<number, E>`. Así puedes devolverlos directamente desde funciones con cualquier tipo de error.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar `Result` y, aun así, no tratar el error, por ejemplo con `if (!r.ok) return;` en silencio. El tipo te obliga a mirar el caso, no a resolverlo bien. Cada error esperable debería terminar en un mensaje claro, un reintento o un registro.",
      },
      {
        type: "try",
        prompt: "Escribe la firma de una función `registrarUsuario(email: string)` que puede fallar porque el email ya existe o porque no tiene formato válido, y que si sale bien devuelve el id del usuario nuevo.",
        answer: "`function registrarUsuario(email: string): Promise<Result<string, \"email_duplicado\" | \"email_invalido\">>`. Va dentro de `Promise` porque registrar implica ir a la base de datos. Si la base está caída, eso sigue siendo una excepción: no es un error de negocio.",
      },
      {
        type: "check",
        question: "¿Cuál de estos fallos conviene modelar con `Result` en lugar de lanzar una excepción?",
        options: [
          "Se perdió la conexión con la base de datos en medio de la compra.",
          "El cupón de descuento que escribió el cliente ya venció.",
          "Una variable es `undefined` por un bug en el código que calcula el total del carrito.",
        ],
        answer: 1,
        explanation: "El cupón vencido es parte normal del negocio: la pantalla debe decir «este cupón venció». La conexión perdida y el bug son inesperados y los trata un manejador general.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En la próxima lección vas a resolver otro problema clásico: dos identificadores que son `string` y que nadie debería confundir, como el id de un usuario y el de un pedido.",
      },
    ],
    keyTakeaways: [
      "Las excepciones no aparecen en la firma; un `Result` sí.",
      "`Result` es una unión discriminada: hay que revisar `ok` antes de leer el valor.",
      "Usa `Result` para errores esperables del negocio y excepciones para lo inesperado.",
      "Ayudantes como `ok` y `err` hacen el patrón cómodo de escribir.",
    ],
    practice: ["typescript-parsear-entero-result"],
  },
  {
    slug: "typescript-branded-types",
    title: "Branded types: que no se mezclen los ids",
    summary: "Distingue valores que tienen la misma forma, como el id de un usuario y el de un pedido, y obliga a pasar por un validador antes de usarlos.",
    skillId: "typescript",
    level: "avanzado",
    minutes: 7,
    module: "Tipos avanzados",
    objective: "crear tipos marcados para identificadores y datos validados, de forma que TypeScript no deje mezclarlos ni saltarse la validación.",
    blocks: [
      {
        type: "p",
        text: "Una función `reembolsar(usuarioId, pedidoId)` recibe dos textos. Alguien la llama con los argumentos al revés. Los dos son `string`, así que TypeScript no se queja, y el sistema intenta reembolsar un pedido que no existe. El tipado estructural, que suele ayudar, aquí juega en contra: misma forma, significado distinto.",
      },
      {
        type: "term",
        term: "Branded type (tipo marcado)",
        definition: "un tipo básico, como `string`, con una marca invisible que solo existe al revisar. Hace que dos textos con significados distintos no se puedan intercambiar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el sello de «revisado» en una planilla. El papel sellado y el que no lo está son iguales, pero la oficina solo acepta los sellados, y el sello solo lo pone quien hizo la revisión. La marca no cambia el contenido: certifica de dónde vino.",
      },
      { type: "h2", text: "Marcar un tipo" },
      {
        type: "code",
        lang: "ts",
        code: `declare const marca: unique symbol;
type Brand<T, B extends string> = T & { readonly [marca]: B };

type UsuarioId = Brand<string, "UsuarioId">;
type PedidoId = Brand<string, "PedidoId">;

function reembolsar(usuario: UsuarioId, pedido: PedidoId) { /* ... */ }

const u = "u_123" as UsuarioId;
const p = "p_987" as PedidoId;
reembolsar(u, p);   // bien
reembolsar(p, u);   // error: PedidoId no es UsuarioId
reembolsar("u_1", p); // error: un string común no es UsuarioId`,
      },
      {
        type: "p",
        text: "`Brand` combina el tipo base con una propiedad que nunca existe de verdad. La clave es un `unique symbol` declarado solo para el chequeo, así que nadie puede crear esa propiedad por accidente. Al ejecutar, `u` sigue siendo un texto común: la marca no ocupa nada.",
      },
      {
        type: "check",
        question: "Con los tipos del ejemplo, ¿qué pasa con `const largo = u.length;`?",
        options: [
          "Error: un `UsuarioId` ya no es un string, así que no tiene `length` ni otros métodos de texto.",
          "Funciona: `UsuarioId` sigue siendo un string, con una marca extra.",
          "Devuelve `undefined`, porque la marca reemplaza al texto.",
        ],
        answer: 1,
        explanation: "La marca se suma con `&`: el valor es un string y además tiene la marca. Puedes usar todo lo de un string; lo que no puedes es pasar un string común donde se pide un `UsuarioId`.",
      },
      { type: "h2", text: "La marca como prueba de validación" },
      {
        type: "p",
        text: "El uso más poderoso no es separar ids, sino garantizar que algo ya se validó. Si la única forma de obtener un `Email` es pasar por `parseEmail`, cualquier función que recibe un `Email` sabe que ya está revisado.",
      },
      {
        type: "code",
        lang: "ts",
        code: `type Email = Brand<string, "Email">;

function parseEmail(valor: string): Email | null {
  const limpio = valor.trim().toLowerCase();
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(limpio) ? (limpio as Email) : null;
}

function enviarBienvenida(destino: Email) { /* no hace falta revisar de nuevo */ }

const e = parseEmail("  Ana@Ejemplo.com ");
if (e) enviarBienvenida(e);
enviarBienvenida("sin-validar@x.com"); // error: string no es Email`,
        caption: "Validas una vez en la entrada; después el tipo recuerda que ya se hizo.",
      },
      {
        type: "diagram",
        caption: "Un texto cualquiera solo se vuelve Email pasando por el validador.",
        layout: "flow",
        nodes: [
          { label: "string", sub: "lo que escribe el usuario" },
          { label: "parseEmail", sub: "único lugar con «as Email»", highlight: true },
          { label: "Email", sub: "validado y normalizado" },
          { label: "enviarBienvenida", sub: "confía sin revisar" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "El `as Email` sigue siendo una afirmación sin revisión. Si lo escribes en cualquier parte del código, la marca pierde su valor. La regla del equipo debe ser: el `as` de cada marca aparece en un solo lugar, la función que valida.",
      },
      {
        type: "try",
        prompt: "En una app de pagos, los montos se guardan en centavos, pero a veces alguien pasa pesos. Diseña un tipo marcado para evitarlo y escribe la firma de la función que lo crea.",
        answer: "`type Centavos = Brand<number, \"Centavos\">;` y `function aCentavos(pesos: number): Centavos { return Math.round(pesos * 100) as Centavos; }`. Así, una función `cobrar(monto: Centavos)` no acepta un número suelto: obliga a convertir explícitamente.",
      },
      {
        type: "check",
        question: "¿Dónde aporta más un branded type?",
        options: [
          "En el nombre de un producto que se muestra en pantalla y que el cliente puede editar.",
          "En montos de dinero e identificadores que pasan entre muchas funciones.",
          "En todas las variables string del proyecto, para que ninguna se pueda mezclar con otra.",
        ],
        answer: 1,
        explanation: "La marca tiene un costo: funciones constructoras y conversiones. Vale la pena donde un error es caro (dinero, permisos, ids que se mezclan). Marcar todo llena el código de ceremonias sin beneficio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El último patrón del módulo junta todo lo anterior: uniones discriminadas para estados y eventos, en una máquina de estados donde las transiciones inválidas no pasan desapercibidas.",
      },
    ],
    keyTakeaways: [
      "Un branded type agrega una marca invisible a un tipo básico para que no se mezcle con otros.",
      "La marca solo existe al revisar: al ejecutar, el valor es el mismo texto o número.",
      "Su mejor uso: que la única forma de obtener el tipo sea pasar por un validador.",
      "Escribe el `as` de cada marca en un solo lugar y úsalas donde un error sea caro.",
    ],
  },
  {
    slug: "typescript-maquinas-de-estado",
    title: "Máquinas de estado tipadas",
    summary: "Modela estados y eventos como uniones discriminadas y escribe una función de transición donde cada paso válido está tipado y nada se escapa.",
    skillId: "typescript",
    level: "avanzado",
    minutes: 8,
    module: "Tipos avanzados",
    objective: "escribir una función de transición tipada con estados y eventos como uniones discriminadas, sin mutar el estado anterior.",
    blocks: [
      {
        type: "p",
        text: "La subida de un archivo pasa por varios momentos: esperando, subiendo con un porcentaje, lista con una URL, o fallida. Los eventos llegan desde distintos lugares: el usuario toca «subir», el servidor informa el progreso, la red se corta. Si cualquier evento puede cambiar cualquier cosa, pronto ves pantallas imposibles, como una subida «lista» que sigue mostrando la barra de progreso.",
      },
      {
        type: "term",
        term: "Máquina de estados",
        definition: "una forma de modelar un proceso con una lista cerrada de estados y reglas que dicen a qué estado se pasa cuando llega cada evento.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un semáforo. Tiene tres estados y reglas fijas: de verde pasa a amarillo, de amarillo a rojo, de rojo a verde. Nunca pasa de verde a rojo saltándose el amarillo. Una máquina de estados escribe esas reglas en código, y TypeScript vigila que nadie invente un camino.",
      },
      { type: "h2", text: "Estados y eventos como uniones" },
      {
        type: "code",
        lang: "ts",
        code: `type Estado =
  | { tipo: "inactivo" }
  | { tipo: "subiendo"; progreso: number }
  | { tipo: "listo"; url: string }
  | { tipo: "fallido"; motivo: string };

type Evento =
  | { tipo: "INICIAR" }
  | { tipo: "PROGRESO"; valor: number }
  | { tipo: "COMPLETAR"; url: string }
  | { tipo: "FALLAR"; motivo: string };`,
      },
      {
        type: "p",
        text: "Cada estado lleva solo sus datos: el progreso existe únicamente mientras se sube, y la URL solo cuando terminó. Los eventos siguen la misma idea. Por convención, los eventos se escriben en mayúsculas para no confundirlos con los estados.",
      },
      {
        type: "term",
        term: "Función de transición",
        definition: "una función que recibe el estado actual y un evento, y devuelve el estado siguiente. No modifica el estado anterior: crea uno nuevo.",
      },
      { type: "h2", text: "La función de transición" },
      {
        type: "code",
        lang: "ts",
        code: `function transicion(estado: Estado, evento: Evento): Estado {
  switch (estado.tipo) {
    case "inactivo":
    case "listo":
    case "fallido":
      return evento.tipo === "INICIAR" ? { tipo: "subiendo", progreso: 0 } : estado;
    case "subiendo":
      if (evento.tipo === "PROGRESO") return { ...estado, progreso: Math.min(100, evento.valor) };
      if (evento.tipo === "COMPLETAR") return { tipo: "listo", url: evento.url };
      if (evento.tipo === "FALLAR") return { tipo: "fallido", motivo: evento.motivo };
      return estado;   // evento que no aplica: el estado no cambia
  }
}`,
      },
      {
        type: "p",
        text: "El `switch` mira primero el estado y, dentro de cada caso, el evento. Si un evento no tiene sentido (un `PROGRESO` cuando la subida está inactiva), se devuelve el mismo estado sin tocarlo. Como el tipo de retorno es `Estado`, TypeScript revisa que cada rama devuelva un estado válido, con sus datos completos.",
      },
      {
        type: "check",
        question: "En la rama `\"subiendo\"`, alguien escribe `return { tipo: \"listo\" };` olvidando la URL. ¿Qué pasa?",
        options: [
          "Compila: la URL se puede agregar después, cuando termine de subir el archivo.",
          "Error de compilación: la variante `\"listo\"` exige `url`.",
          "Compila, pero la pantalla muestra «undefined» donde debería ir el enlace.",
        ],
        answer: 1,
        explanation: "El tipo de retorno `Estado` solo acepta variantes completas. Un estado `\"listo\"` sin `url` no existe en la unión, así que no compila.",
      },
      {
        type: "diagram",
        caption: "Las flechas válidas de la subida. Todo evento fuera de estas flechas deja el estado igual.",
        layout: "flow",
        nodes: [
          { label: "inactivo", sub: "INICIAR →" },
          { label: "subiendo", sub: "PROGRESO lo actualiza", highlight: true },
          { label: "listo o fallido", sub: "COMPLETAR / FALLAR" },
          { label: "subiendo", sub: "INICIAR otra vez" },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Devolver el mismo objeto cuando nada cambia no es un detalle menor. Frameworks como React comparan referencias para decidir si redibujan la pantalla: si devuelves una copia idéntica, redibujan sin necesidad.",
      },
      { type: "h2", text: "Por qué no mutar" },
      {
        type: "p",
        text: "Fíjate en `{ ...estado, progreso: ... }`: se crea un objeto nuevo en lugar de cambiar `estado.progreso`. Así el estado anterior queda intacto, puedes compararlo con el nuevo y repetir una secuencia de eventos en un test para obtener siempre el mismo resultado.",
      },
      {
        type: "try",
        prompt: "Agrega un evento `CANCELAR` que, solo durante la subida, lleve a `fallido` con el motivo «cancelado por el usuario». ¿Qué líneas cambias?",
        answer: "En `Evento` agregas `| { tipo: \"CANCELAR\" }`. En la rama `\"subiendo\"`, antes del `return estado`, agregas `if (evento.tipo === \"CANCELAR\") return { tipo: \"fallido\", motivo: \"cancelado por el usuario\" };`. En los otros estados no hace falta nada: el evento se ignora y el estado queda igual.",
      },
      {
        type: "check",
        question: "Llega `{ tipo: \"COMPLETAR\", url: \"...\" }` cuando el estado es `{ tipo: \"inactivo\" }`. ¿Qué devuelve `transicion`?",
        options: [
          "`{ tipo: \"listo\", url: \"...\" }`, porque `COMPLETAR` siempre lleva al estado final.",
          "El mismo `estado`, sin cambios: en `inactivo` solo `INICIAR` hace algo.",
          "Lanza un error, porque la transición de `inactivo` a `listo` no está permitida.",
        ],
        answer: 1,
        explanation: "No se puede completar una subida que nunca empezó. La regla dice que en `inactivo` solo `INICIAR` cambia algo; cualquier otro evento devuelve el estado tal cual.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste el módulo de tipos avanzados. En el último módulo vas a preparar un proyecto para un equipo real: configuración estricta, validación de datos externos, tests y migración desde JavaScript.",
      },
    ],
    keyTakeaways: [
      "Una máquina de estados tiene estados cerrados y reglas para pasar de uno a otro.",
      "Estados y eventos como uniones discriminadas: cada uno lleva solo sus datos.",
      "La función de transición devuelve un estado nuevo y no modifica el anterior.",
      "Si un evento no aplica, devuelve el mismo objeto: nada cambia.",
    ],
    practice: ["typescript-maquina-estados-pedido"],
  },
  {
    slug: "typescript-tsconfig-estricto",
    title: "Un tsconfig estricto para un equipo real",
    summary: "Las opciones de tsconfig que más bugs atrapan (strict, noUncheckedIndexedAccess y compañía), qué cambió en TypeScript 7 y cómo elegir target y lib.",
    skillId: "typescript",
    level: "intermedio",
    minutes: 8,
    module: "En producción",
    objective: "armar un `tsconfig.json` estricto para una app o un servicio y explicar qué protege cada opción importante.",
    blocks: [
      {
        type: "p",
        text: "Dos equipos usan TypeScript con el mismo código. Uno casi no tiene errores de `undefined` en producción; el otro los ve todas las semanas. La diferencia no está en el código, sino en unas pocas líneas del `tsconfig.json`. Ese archivo decide cuánto te protege TypeScript.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El `tsconfig` es como la configuración de un detector de metales en un aeropuerto. Con la sensibilidad baja no molesta a nadie, pero deja pasar cosas peligrosas. Con la sensibilidad bien ajustada suena más seguido, y cada vez que suena hay algo que revisar.",
      },
      { type: "h2", text: "Una base para un servicio en Node" },
      {
        type: "code",
        lang: "json",
        code: `{
  "compilerOptions": {
    "target": "es2023",
    "module": "nodenext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true,
    "allowImportingTsExtensions": true,
    "types": ["node"],
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["src"]
}`,
        caption: "Node ejecuta los .ts directamente; tsc solo revisa (noEmit).",
      },
      {
        type: "p",
        text: "Tres opciones preparan el proyecto para que Node ejecute los `.ts` sin sorpresas: `verbatimModuleSyntax` obliga a marcar los imports de tipos, `erasableSyntaxOnly` prohíbe la sintaxis que no se borra limpio (como `enum`) y `allowImportingTsExtensions` deja escribir `./pedido.ts` en los imports.",
      },
      {
        type: "term",
        term: "strict",
        definition: "una opción que activa de una vez un grupo de revisiones estrictas. La más importante hace que `null` y `undefined` no se cuelen en ningún tipo sin que lo digas.",
      },
      {
        type: "p",
        text: "Desde TypeScript 7, `strict` viene activado por defecto, pero conviene escribirlo igual para que quede claro. Entre otras cosas prohíbe parámetros sin tipo que terminarían siendo `any` y hace que la variable de un `catch` sea `unknown`, como viste antes.",
      },
      { type: "h2", text: "Más allá de strict" },
      {
        type: "term",
        term: "noUncheckedIndexedAccess",
        definition: "una opción que hace que leer `lista[i]` o `objeto[clave]` devuelva el tipo o `undefined`, porque nada garantiza que esa posición exista.",
      },
      {
        type: "code",
        lang: "ts",
        code: `const precios: Record<string, number> = { cafe: 2500 };

const te = precios["te"];          // number | undefined
te.toFixed(2);                     // error: puede ser undefined
const total = (precios["te"] ?? 0) * 2;  // manejo explícito

const nombres = ["Ana", "Luis"];
const primero = nombres[0];        // string | undefined
for (const n of nombres) n.toUpperCase(); // en un for...of, n es string`,
      },
      {
        type: "p",
        text: "Es la opción fuera de `strict` que más bugs reales atrapa. Al principio parece molesta, pero te obliga a pensar justo en los casos que producen «Cannot read properties of undefined» en producción. `exactOptionalPropertyTypes` es más fina: distingue «la propiedad no está» de «está con valor `undefined`».",
      },
      {
        type: "check",
        question: "Activas `noUncheckedIndexedAccess` en un proyecto y aparecen 30 errores en lugares como `usuarios[0].nombre`. ¿Qué haces?",
        options: [
          "Desactivarla: si el código funcionaba antes, esos 30 errores son falsos y solo agregan ruido.",
          "Revisar cada caso: decidir qué pasa si la lista está vacía y manejarlo, con `?.` o un `if`.",
          "Agregar `!` a cada acceso para que compile, ya que la lista casi nunca viene vacía en producción.",
        ],
        answer: 1,
        explanation: "Cada error señala un lugar donde el código supone que algo existe. Algunos serán imposibles en la práctica, pero otros son bugs esperando una lista vacía. Llenar todo de `!` es apagar la alarma sin mirar.",
      },
      { type: "h2", text: "target, lib y types: el entorno real" },
      {
        type: "list",
        items: [
          "`target`: a qué versión de JavaScript se convierte la sintaxis. Elige la que soporta tu entorno más viejo.",
          "`lib`: qué funciones existen (por ejemplo `dom` para `document`). Por defecto sale del `target`.",
          "`types`: qué paquetes `@types` se cargan. En TypeScript 7 la lista empieza vacía: agrega `\"node\"` o los que uses.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "En un servicio de Node no incluyas `dom` en `lib`: TypeScript te dejaría usar `window` o `document`, que no existen en el servidor. E instala `@types/node` de la misma versión mayor de Node que usas en producción.",
      },
      {
        type: "compare",
        caption: "Ajustes que cambian según el tipo de proyecto",
        columns: ["App con bundler (Vite, Next.js)", "Servicio en Node"],
        rows: [
          { label: "module", values: ["`esnext` con `moduleResolution: bundler`", "`nodenext`"] },
          { label: "lib", values: ["Incluye `dom`", "Sin `dom`"] },
          { label: "Quién genera el JavaScript", values: ["El bundler", "Nadie: Node borra los tipos al ejecutar (o `tsc` si compilas)"] },
        ],
      },
      {
        type: "try",
        prompt: "Heredas un proyecto con `strict: false` y al activarlo aparecen 400 errores. No puedes frenar el trabajo dos semanas. ¿Qué plan propones?",
        answer: "Activar las opciones de a una (por ejemplo, primero las de parámetros sin tipo y después las de `null`), o separar el código viejo en un subproyecto con su propio `tsconfig` menos estricto mientras lo nuevo nace estricto. Además, contar los errores en el chequeo automático y no permitir que suban: solo pueden bajar.",
      },
      {
        type: "check",
        question: "Un proyecto pasa de TypeScript 6 a 7 y de repente `process` aparece como «no encontrado». ¿Qué cambió?",
        options: [
          "TypeScript 7 ya no funciona con Node y solo sirve para código que corre en el navegador.",
          "En TypeScript 7, `types` empieza vacío: hay que agregar `\"types\": [\"node\"]` al tsconfig.",
          "Hay que reinstalar Node, porque la versión instalada no trae la variable `process`.",
        ],
        answer: 1,
        explanation: "Antes se cargaban todos los paquetes `@types` instalados. Ahora se cargan solo los que declaras en `types`, lo que hace el chequeo más rápido y predecible.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con el `tsconfig` estricto, tu código está bien revisado por dentro. Pero los datos que llegan de afuera siguen sin revisar. En la próxima lección vas a cerrar esa puerta con validación en runtime.",
      },
    ],
    keyTakeaways: [
      "`strict` es el mínimo, y en TypeScript 7 viene activado por defecto: escríbelo igual.",
      "`noUncheckedIndexedAccess` atrapa los accesos a posiciones que pueden no existir.",
      "`target`, `lib` y `types` deben reflejar el entorno real donde corre el código.",
      "Si heredas un proyecto laxo, endurécelo de a poco y no dejes que los errores suban.",
    ],
  },
  {
    slug: "typescript-validacion-en-runtime",
    title: "Validar datos externos con esquemas",
    summary: "Valida lo que llega de APIs, formularios y variables de entorno con un esquema tipo Zod, deriva el tipo de él y protege tu servidor.",
    skillId: "typescript",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "validar datos externos con un esquema, derivar el tipo con `z.infer` y aplicar las reglas de seguridad de validar en el servidor.",
    blocks: [
      {
        type: "p",
        text: "Tu frontend recibe un usuario desde la API y escribe `(await res.json()) as Usuario`. Un día el backend cambia y el email llega como `null`. TypeScript no se entera: el `as` no revisa nada. El error explota tres pantallas después, en un `toLowerCase`, con un mensaje que no apunta al origen.",
      },
      {
        type: "p",
        text: "Todo lo que entra a tu programa desde afuera es, en realidad, `unknown`: cuerpos de peticiones, respuestas de APIs, `localStorage`, variables de entorno, mensajes de colas. Los tipos se borraron; la única forma de saber qué llegó es revisarlo al ejecutar.",
      },
      {
        type: "term",
        term: "Esquema de validación",
        definition: "un objeto que describe la forma esperada de un dato y sabe revisarlo al ejecutar: dice si cumple y, si no, qué campo falló.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control de migraciones de un aeropuerto. Dentro del país, nadie te pide el pasaporte en cada esquina, porque ya te revisaron al entrar. La validación es ese control en la frontera: revisas una vez, bien, y desde ahí el resto del código confía.",
      },
      { type: "h2", text: "Un esquema, dos usos" },
      {
        type: "code",
        lang: "ts",
        code: `import { z } from "zod";

const UsuarioSchema = z.object({
  id: z.number().int().positive(),
  email: z.email(),
  nombre: z.string().min(1).max(100),
  rol: z.enum(["admin", "editor", "lector"]),
});

type Usuario = z.infer<typeof UsuarioSchema>; // el tipo sale del esquema

const resultado = UsuarioSchema.safeParse(await res.json());
if (!resultado.success) throw new Error("Respuesta de la API con formato inesperado");
const usuario: Usuario = resultado.data;      // ahora sí está revisado`,
        caption: "Ejemplo con Zod 4. Valibot y ArkType siguen la misma idea.",
      },
      {
        type: "p",
        text: "El esquema hace dos cosas a la vez: revisa al ejecutar y, con `z.infer`, genera el tipo de TypeScript. Así no escribes la forma dos veces y es imposible que el tipo y la validación se desincronicen. `safeParse` devuelve una unión discriminada, igual que el `Result` que ya conoces.",
      },
      {
        type: "check",
        question: "¿Cuál es la diferencia entre `datos as Usuario` y `UsuarioSchema.parse(datos)`?",
        options: [
          "Ninguna: los dos le dan el tipo `Usuario` al dato y revisan sus campos al ejecutar.",
          "`as` solo cambia lo que cree TypeScript; `parse` revisa el dato al ejecutar y falla si no cumple.",
          "`as` es más seguro porque no lanza errores y además convierte el dato al tipo indicado.",
        ],
        answer: 1,
        explanation: "Los dos terminan con un valor de tipo `Usuario`, pero solo el esquema comprueba algo. Si el dato vino mal, `parse` falla en la frontera con un mensaje claro, en lugar de dejar pasar el problema.",
      },
      { type: "h2", text: "Validar en el servidor es seguridad" },
      {
        type: "p",
        text: "En el backend, cada entrada se valida antes de tocar la lógica: cuerpo, parámetros de la ruta y query string. No es solo prolijidad. Un esquema bien hecho frena ataques comunes.",
      },
      {
        type: "term",
        term: "Mass assignment",
        definition: "un ataque en el que alguien envía campos extra, como `rol: \"admin\"`, esperando que el servidor los guarde sin mirar.",
      },
      {
        type: "code",
        lang: "ts",
        code: `const RegistroSchema = z.strictObject({        // rechaza claves desconocidas
  email: z.email().max(254),
  password: z.string().min(12).max(128),
  nombre: z.string().trim().min(1).max(80),
});

app.post("/registro", async (req, res) => {
  const r = RegistroSchema.safeParse(req.body);
  if (!r.success) return res.status(400).json({ error: z.flattenError(r.error).fieldErrors });
  await crearUsuario({ ...r.data, rol: "lector" }); // el rol lo decide el servidor
  res.status(201).end();
});`,
      },
      {
        type: "list",
        items: [
          "**Rechaza o descarta claves desconocidas:** nunca pases `req.body` entero a la base de datos.",
          "**Pon límites:** largo máximo de textos, tamaño de listas, rangos de números.",
          "**Responde 400 con el campo que falló**, sin trazas internas ni detalles de tu código.",
          "**Valida las variables de entorno al arrancar:** si falta la URL de la base, mejor fallar al inicio que en la primera petición.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "La validación del frontend es para la experiencia de usuario; la del servidor, para la seguridad. Cualquiera puede llamar a tu API con `curl` y saltarse tu formulario. Nunca supongas que el cliente ya validó.",
      },
      {
        type: "try",
        prompt: "Escribe un esquema para las variables de entorno de tu servicio: `DATABASE_URL` (una URL obligatoria) y `PORT` (un número, 3000 si falta). Pista: las variables de entorno siempre llegan como texto.",
        answer: "`const Env = z.object({ DATABASE_URL: z.url(), PORT: z.coerce.number().int().default(3000) }); export const env = Env.parse(process.env);`. `z.coerce.number()` convierte el texto en número antes de validar. Con `parse` (no `safeParse`), el servicio no arranca si falta algo, que es justo lo que quieres.",
      },
      {
        type: "check",
        question: "Un compañero valida el cuerpo con `z.object` y después hace `db.usuarios.update(req.body)`. ¿Qué está mal?",
        options: [
          "Nada: ya validó el cuerpo con `z.object`, así que `req.body` quedó limpio y con el tipo correcto.",
          "Usa `req.body` sin revisar en lugar de `resultado.data`: campos extra, como un `rol`, llegan a la base.",
          "Debería usar `as` en lugar de validar, porque `z.object` deja pasar cualquier dato que llegue.",
        ],
        answer: 1,
        explanation: "Validar no sirve si después usas el dato original. `z.object` descarta las claves desconocidas en `data`, pero `req.body` sigue teniéndolas. Usa siempre lo que devuelve el esquema.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código está revisado por dentro y protegido en la frontera. En la próxima lección vas a asegurar que siga así: tests de tipos, el chequeo en cada cambio y el camino hasta producción.",
      },
    ],
    keyTakeaways: [
      "Todo dato externo es `unknown` hasta que lo valides; `as` no valida nada.",
      "Un esquema revisa al ejecutar y genera el tipo con `z.infer`: una sola definición.",
      "En el servidor, validar frena mass assignment y entradas abusivas: usa siempre el dato validado.",
      "Valida también las variables de entorno al arrancar.",
    ],
    practice: ["typescript-mini-validador-esquemas"],
  },
  {
    slug: "typescript-testing-y-ci",
    title: "Tests de tipos, CI y despliegue",
    summary: "Prueba tus tipos con expectTypeOf y @ts-expect-error, corre tsc en cada cambio, mantén el chequeo rápido y lleva tu código TypeScript a producción.",
    skillId: "typescript",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "agregar tests de tipos, configurar el chequeo de tipos en integración continua y elegir cómo desplegar un proyecto TypeScript.",
    blocks: [
      {
        type: "p",
        text: "Un compañero «mejora» una utilidad genérica. Los tests pasan, la app funciona, todo se fusiona. Una semana después notas que el autocompletado dejó de funcionar en medio proyecto: la función ahora devuelve `any` y nadie lo vio. Los tipos también son código, y el código sin tests se rompe en silencio.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el control de calidad de una fábrica de enchufes. No alcanza con probar que la corriente pasa; también hay que comprobar que la forma de las patas es la correcta, porque si cambia, nada encaja. Los tests comunes prueban la corriente; los tests de tipos, la forma.",
      },
      { type: "h2", text: "Probar que un tipo es el esperado" },
      {
        type: "term",
        term: "Test de tipos",
        definition: "un test que no ejecuta nada importante: comprueba que TypeScript deduce el tipo esperado, o que rechaza un uso incorrecto.",
      },
      {
        type: "code",
        lang: "ts",
        code: `import { describe, it, expect, expectTypeOf } from "vitest";
import { parseEmail, type Email } from "../src/email.ts";

describe("parseEmail", () => {
  it("normaliza y valida", () => {
    expect(parseEmail("  Ana@Ejemplo.com ")).toBe("ana@ejemplo.com");
    expect(parseEmail("no-es-email")).toBeNull();
  });

  it("devuelve el tipo marcado", () => {
    expectTypeOf(parseEmail).returns.toEqualTypeOf<Email | null>();
    // @ts-expect-error un string común no es un Email
    const e: Email = "ana@ejemplo.com";
  });
});`,
      },
      {
        type: "p",
        text: "El primer test es común: revisa valores. El segundo revisa tipos. `expectTypeOf` falla en el chequeo si el tipo cambia. El comentario `@ts-expect-error` dice «la línea siguiente debe dar error»: si un día deja de darlo, el comentario mismo se vuelve un error. Estos tests se comprueban con `tsc` o con `vitest --typecheck`.",
      },
      {
        type: "check",
        question: "¿Por qué se prefiere `@ts-expect-error` en lugar de `@ts-ignore`?",
        options: [
          "Son iguales: los dos silencian la línea siguiente y es una cuestión de estilo.",
          "`@ts-expect-error` avisa cuando el error desaparece, así que no quedan supresiones olvidadas.",
          "`@ts-ignore` no funciona en TypeScript moderno y el compilador lo trata como un comentario más.",
        ],
        answer: 1,
        explanation: "`@ts-ignore` calla cualquier error para siempre, aunque ya no exista. `@ts-expect-error` exige que el error siga ahí: sirve como test y como deuda visible.",
      },
      { type: "h2", text: "El chequeo en cada cambio" },
      {
        type: "p",
        text: "Recuerda: Node, Vite y esbuild borran los tipos sin revisarlos. Si nadie corre `tsc`, un error de tipos puede llegar a producción. Por eso el chequeo va en la integración continua, junto a los tests, y un cambio que falla no se fusiona.",
      },
      {
        type: "term",
        term: "Integración continua (CI)",
        definition: "un servicio que, en cada cambio que alguien propone, instala el proyecto y corre automáticamente el chequeo y los tests.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `# .github/workflows/ci.yml (fragmento)
steps:
  - uses: actions/checkout@v4
  - uses: actions/setup-node@v4
    with: { node-version: 24 }
  - run: npm ci
  - run: npx tsc --noEmit      # chequeo de tipos
  - run: npx vitest run        # tests`,
      },
      {
        type: "diagram",
        caption: "Ningún cambio llega a producción sin pasar por el chequeo de tipos.",
        layout: "flow",
        nodes: [
          { label: "Pull request", sub: "un cambio propuesto" },
          { label: "tsc --noEmit", sub: "revisa tipos", highlight: true },
          { label: "Tests", sub: "revisan comportamiento" },
          { label: "Fusión y despliegue", sub: "solo si todo pasó" },
        ],
      },
      { type: "h2", text: "Que el chequeo siga siendo rápido" },
      {
        type: "p",
        text: "TypeScript 7 reescribió el compilador en Go y el chequeo es varias veces más rápido que antes. Aun así, los proyectos grandes se ponen lentos por dos causas: tipos muy complejos y revisar de más. Con `tsc --extendedDiagnostics` ves cuánto tarda cada etapa, y con `skipLibCheck` evitas revisar los tipos de `node_modules`.",
      },
      { type: "h2", text: "Llevarlo a producción" },
      {
        type: "compare",
        caption: "Tres formas comunes de desplegar código TypeScript",
        columns: ["Cómo funciona", "Cuándo conviene"],
        rows: [
          { label: "Bundler (Vite, Next.js)", values: ["Genera JavaScript optimizado para el navegador", "Frontends y apps web"] },
          { label: "`tsc` a `dist/`", values: ["Compila a `.js` y despliegas esa carpeta", "Librerías y servicios con sintaxis que no se borra"] },
          { label: "Node directo", values: ["Node borra los tipos al arrancar", "Servicios con solo sintaxis borrable"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Instala TypeScript con versión fija en `package.json` y usa `npm ci` en CI. Cada versión nueva puede agregar revisiones estrictas: actualizar sin querer en el servidor de CI hace fallar el build de un día para el otro sin que nadie haya cambiado nada.",
      },
      {
        type: "try",
        prompt: "Tu equipo despliega un servicio con `node src/index.ts`, sin compilar. ¿Qué pasos mínimos debería tener su CI antes de desplegar?",
        answer: "Instalar dependencias con `npm ci`, correr `tsc --noEmit` y correr los tests. Además, conviene `erasableSyntaxOnly` en el tsconfig, para que `tsc` avise si alguien usa sintaxis que Node no puede borrar (como `enum`) antes de que falle en el servidor.",
      },
      {
        type: "check",
        question: "Un desarrollador propone quitar `tsc --noEmit` del CI porque «Vite compila igual y es más rápido». ¿Qué le respondes?",
        options: [
          "Tiene razón: si Vite compila sin quejarse, el proyecto no tiene errores de tipos.",
          "Vite borra los tipos sin revisarlos; sin `tsc` en CI, los errores de tipos llegan a producción.",
          "Conviene reemplazarlo por `@ts-ignore` en los archivos con errores, así el CI también es rápido.",
        ],
        answer: 1,
        explanation: "Compilar no es chequear. Vite prioriza la velocidad y deja la revisión a `tsc`. Quitarlo es perder la razón principal por la que usas TypeScript.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes armar un proyecto TypeScript sólido desde cero. Pero en un trabajo real, muchas veces el proyecto ya existe y está en JavaScript. La última lección es cómo migrarlo sin frenar al equipo.",
      },
    ],
    keyTakeaways: [
      "Los tipos también se prueban: `expectTypeOf` y `@ts-expect-error` detectan cambios silenciosos.",
      "Los bundlers no revisan tipos: corre `tsc --noEmit` en CI y no fusiones si falla.",
      "Mide con `--extendedDiagnostics` si el chequeo se pone lento y usa `skipLibCheck`.",
      "Despliega con un bundler, con `tsc` a `dist/` o con Node directo, según el proyecto.",
    ],
  },
  {
    slug: "typescript-migrar-desde-javascript",
    title: "Migrar de JavaScript y errores comunes",
    summary: "Migra un proyecto JavaScript de a poco con allowJs, @ts-check y JSDoc, y evita los errores más comunes de los equipos que adoptan TypeScript.",
    skillId: "typescript",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "planificar la migración incremental de un proyecto JavaScript a TypeScript y reconocer los errores más comunes al adoptarlo.",
    blocks: [
      {
        type: "p",
        text: "Entras a un equipo con una app JavaScript de cinco años y 300 archivos. Todos quieren TypeScript, pero nadie puede frenar las entregas un mes para convertir todo. La buena noticia: no hace falta. TypeScript está pensado para convivir con JavaScript y avanzar archivo por archivo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como renovar una casa mientras vives en ella. No tiras todas las paredes a la vez: arreglas una habitación por semana y la casa sigue habitable. Empiezas por las habitaciones que menos dependen de las otras y terminas por la entrada.",
      },
      { type: "h2", text: "El plan paso a paso" },
      {
        type: "list",
        ordered: true,
        items: [
          "Instala TypeScript y crea un `tsconfig` con `allowJs: true`: los `.js` y los `.ts` conviven.",
          "Agrega `tsc --noEmit` al CI desde el primer día, aunque todavía revise poco.",
          "Instala los `@types` de tus dependencias y corrige la configuración de módulos.",
          "Convierte de las hojas hacia la raíz: primero utilidades sin dependencias, al final los puntos de entrada.",
          "Los archivos nuevos nacen en `.ts` y en modo estricto.",
        ],
      },
      {
        type: "term",
        term: "allowJs",
        definition: "una opción del tsconfig que permite tener archivos `.js` y `.ts` en el mismo proyecto e importar unos desde otros.",
      },
      {
        type: "check",
        question: "¿Por qué conviene convertir primero las utilidades que no importan nada?",
        options: [
          "Porque son las más importantes del negocio y conviene que tengan tipos antes que el resto.",
          "Porque al tiparlas, los archivos que las usan ganan tipos correctos, y ellas no dependen de nada.",
          "Porque son las únicas que TypeScript puede convertir sin cambiar el código a mano.",
        ],
        answer: 1,
        explanation: "Si empiezas por un punto de entrada, todo lo que importa sigue sin tipos y casi no ganas nada. Empezar por las hojas hace que cada archivo convertido mejore a los que vienen después.",
      },
      { type: "h2", text: "Tipos sin cambiar la extensión" },
      {
        type: "p",
        text: "Antes de renombrar un archivo, puedes pedirle a TypeScript que lo revise agregando `// @ts-check` en la primera línea. Y con comentarios JSDoc describes los tipos sin salir de JavaScript. Es un escalón intermedio muy útil para archivos grandes.",
      },
      {
        type: "code",
        lang: "js",
        code: `// @ts-check

/**
 * @param {{ cantidad: number; precio: number }[]} lineas
 * @param {number} [descuento] porcentaje entre 0 y 100
 * @returns {number}
 */
export function totalCarrito(lineas, descuento = 0) {
  const bruto = lineas.reduce((acc, l) => acc + l.cantidad * l.precio, 0);
  return Math.round(bruto * (1 - descuento / 100));
}

totalCarrito([{ cantidad: "2", precio: 500 }]); // error: string no es number`,
      },
      {
        type: "p",
        text: "TypeScript lee los comentarios `@param` y `@returns` como si fueran anotaciones. El archivo sigue siendo `.js` y corre igual que antes, pero el editor y `tsc` ya marcan los errores. Cuando quieras, lo renombras a `.ts` y pasas los tipos a la sintaxis normal.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Prioriza los archivos que más cambian o que más bugs tienen: ahí los tipos rinden más. El historial de git te dice cuáles son, por ejemplo contando cuántos commits tocó cada archivo en el último año.",
      },
      { type: "h2", text: "Los errores más comunes al adoptar TypeScript" },
      {
        type: "list",
        items: [
          "**Creer que «compila» es «funciona»:** los tipos no reemplazan tests ni validación de entradas.",
          "**Llenar de `any` y `!`** para que compile, sin medir cuántos quedan.",
          "**Quitar `tsc` del CI** porque «el bundler compila igual».",
          "**Usar `enum` numéricos**, que aceptan cualquier número; mejor uniones de literales.",
          "**Exportar tipos internos:** cada refactor rompe a quien los usa. Expón contratos pequeños.",
        ],
      },
      {
        type: "p",
        text: "Para que la deuda sea visible, usa typescript-eslint con reglas como `no-explicit-any` y `no-floating-promises`, que avisa de promesas que nadie espera. Durante la migración, cuenta los `any` y las supresiones en cada sprint: está bien que existan, siempre que el número baje.",
      },
      {
        type: "try",
        prompt: "Tu equipo tiene 120 archivos `.js`. Escribe en tres líneas el plan para las próximas cuatro semanas.",
        answer: "Una buena respuesta: semana 1, `tsconfig` con `allowJs`, `@types` instalados y `tsc --noEmit` en CI. Semanas 2 y 3, convertir utilidades y servicios más usados o con más bugs, y `// @ts-check` en archivos grandes. Semana 4, regla de que todo archivo nuevo o tocado pasa a `.ts`, y medir cuántos `any` quedan.",
      },
      {
        type: "check",
        question: "Después de la migración, el equipo nota que nadie se anima a cambiar un tipo `Pedido` que usan 60 archivos. ¿Qué indica?",
        options: [
          "Que TypeScript no sirve para proyectos grandes y conviene dividirlo en varios repositorios.",
          "Que algo falla: con buenos tipos y `tsc` en CI, cambiar `Pedido` muestra todo lo afectado y es seguro.",
          "Que hay que volver a JavaScript, donde cambiar un objeto no rompe la compilación.",
        ],
        answer: 1,
        explanation: "El éxito de una migración no se mide en porcentaje de archivos `.ts`, sino en confianza para cambiar código. Si los cambios siguen dando miedo, probablemente hay demasiados `any` o `as` que cortan la revisión.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta. Ya puedes trabajar con TypeScript en un equipo real: modelar datos, escribir código reutilizable, validar la frontera y mantener la calidad. Para seguir, aplica lo aprendido en las rutas de React, Node.js o NestJS, y practica con los ejercicios de esta ruta.",
      },
    ],
    keyTakeaways: [
      "Migra de a poco con `allowJs`: `.js` y `.ts` conviven en el mismo proyecto.",
      "Convierte de las hojas a la raíz y haz que todo archivo nuevo nazca en `.ts` estricto.",
      "`// @ts-check` y JSDoc dan tipos sin cambiar la extensión del archivo.",
      "Mide la deuda (`any`, supresiones) y mantén `tsc` en CI: la meta es cambiar código sin miedo.",
    ],
  },
];

export default lessons;
