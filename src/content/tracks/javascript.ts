import type { Track } from "../types";

const track: Track = {
  slug: "javascript",
  title: "JavaScript a fondo: del lenguaje a producción",
  description:
    "Entiende cómo funciona de verdad el lenguaje de la web: tipos, closures, prototipos, asincronía, metaprogramación, rendimiento, testing y seguridad.",
  kind: "tecnologia",
  icon: "🟨",
  skillIds: ["javascript"],
  lessons: [
    {
      slug: "javascript-tipos-valores-y-coercion",
      title: "Tipos, valores y coerción en JavaScript",
      summary:
        "Conoce los tipos primitivos, la diferencia entre valor y referencia, y cómo evitar las trampas de la coerción y la igualdad en JavaScript.",
      skillId: "javascript",
      level: "principiante",
      module: "Fundamentos",
      minutes: 12,
      blocks: [
        {
          type: "p",
          text: "JavaScript tiene fama de ser un lenguaje caprichoso, pero casi todas sus rarezas siguen reglas concretas. Cuando entiendes qué tipos existen y cómo el motor los convierte entre sí, los resultados sorprendentes dejan de serlo. En esta lección vas a construir ese modelo mental desde la base.",
        },
        { type: "h2", text: "Primitivos y objetos" },
        {
          type: "p",
          text: "En JavaScript los **valores** tienen tipo; las variables no. Una misma variable puede guardar un número y luego un texto. Existen siete tipos primitivos y todo lo demás es un objeto:",
        },
        {
          type: "list",
          items: [
            "`string`: texto inmutable, como `'hola'`.",
            "`number`: números de coma flotante de 64 bits, incluidos `NaN` e `Infinity`.",
            "`bigint`: enteros de precisión arbitraria, como `9007199254740993n`.",
            "`boolean`: `true` o `false`.",
            "`undefined`: el valor de algo que aún no se ha asignado.",
            "`null`: ausencia intencional de valor.",
            "`symbol`: identificadores únicos, útiles como claves de propiedades.",
          ],
        },
        {
          type: "p",
          text: "Los arrays, las funciones, las fechas y los mapas son objetos. El operador `typeof` te ayuda a inspeccionar tipos, aunque tiene dos peculiaridades históricas: `typeof null` devuelve `'object'` y `typeof` de una función devuelve `'function'`. Para detectar arrays usa `Array.isArray()`.",
        },
        { type: "h2", text: "Valor frente a referencia" },
        {
          type: "p",
          text: "Los primitivos se copian por valor: si asignas un número a otra variable, obtienes una copia independiente. Los objetos, en cambio, se manejan por **referencia**: la variable guarda un enlace al objeto, no el objeto en sí. Dos variables pueden apuntar al mismo objeto y modificarlo a la vez.",
        },
        {
          type: "code",
          lang: "js",
          code: `const a = { puntos: 10 };
const b = a;          // misma referencia
b.puntos = 20;
console.log(a.puntos); // 20

const copia = structuredClone(a); // copia profunda
copia.puntos = 99;
console.log(a.puntos); // 20, el original no cambia

console.log({} === {}); // false: son objetos distintos`,
          caption: "Las variables de objetos guardan referencias, no copias.",
        },
        {
          type: "p",
          text: "Esto explica por qué `const` no hace inmutable a un objeto: impide reasignar la variable, pero no cambiar sus propiedades. Para copias superficiales puedes usar el spread `{ ...obj }`; para copias profundas, `structuredClone()`, disponible en navegadores modernos y en Node.",
        },
        { type: "h2", text: "Coerción: cuando el motor convierte por ti" },
        {
          type: "p",
          text: "La **coerción** es la conversión automática de un tipo a otro. Ocurre sobre todo en tres situaciones: operaciones aritméticas, comparaciones con `==` y contextos booleanos como un `if`. El operador `+` es especial: si alguno de los operandos es un string, concatena. El resto de operadores aritméticos convierten a número.",
        },
        {
          type: "code",
          lang: "js",
          code: `console.log("5" + 2);   // "52"  (concatena)
console.log("5" - 2);   // 3     (convierte a número)
console.log("5" * "2"); // 10
console.log(Number("")); // 0
console.log(Number("12px")); // NaN
console.log(1 + true);  // 2`,
        },
        {
          type: "p",
          text: "En contextos booleanos, cada valor se interpreta como verdadero o falso. Solo hay un puñado de valores **falsy**: `false`, `0`, `-0`, `0n`, la cadena vacía, `null`, `undefined` y `NaN`. Todo lo demás es truthy, incluidos `'0'`, `[]` y `{}`. Esto sorprende a menudo: un array vacío entra en el `if`.",
        },
        { type: "h2", text: "Igualdad y valores por defecto" },
        {
          type: "p",
          text: "La igualdad estricta `===` compara sin convertir tipos, mientras que `==` aplica coerción con reglas difíciles de recordar. En la práctica, usa siempre `===`. La única excepción aceptada en muchos equipos es `valor == null`, que detecta a la vez `null` y `undefined`.",
        },
        {
          type: "p",
          text: "Hay dos casos donde ni siquiera `===` se comporta como esperarías: `NaN === NaN` es `false` y `0 === -0` es `true`. Para esos casos existen `Number.isNaN()` y `Object.is()`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para valores por defecto prefiere `??` sobre `||`. Con `cantidad || 10` un `0` legítimo se convierte en 10; con `cantidad ?? 10` solo se sustituyen `null` y `undefined`.",
        },
        {
          type: "p",
          text: "Del mismo modo, el encadenamiento opcional `?.` te permite leer propiedades sin romper el programa cuando algo intermedio es `null` o `undefined`: `usuario?.direccion?.ciudad` devuelve `undefined` en lugar de lanzar un error.",
        },
        { type: "h2", text: "Cómo convertir de forma explícita" },
        {
          type: "p",
          text: "La mejor defensa contra la coerción inesperada es convertir tú mismo, de forma visible. Usa `Number(texto)` o `Number.parseInt(texto, 10)` para obtener números, `String(valor)` para texto y `Boolean(valor)` para booleanos. Comprueba el resultado con `Number.isNaN()` antes de seguir. Así tu código comunica intención y quien lo lea no tendrá que adivinar qué conversión ocurre en cada línea.",
        },
        {
          type: "p",
          text: "Como práctica, abre la consola de tu navegador y predice el resultado de varias expresiones antes de ejecutarlas. Cada error de predicción es una regla nueva que incorporas a tu modelo mental.",
        },
      ],
      keyTakeaways: [
        "Existen siete tipos primitivos; todo lo demás, incluidos arrays y funciones, es un objeto.",
        "Los objetos se comparten por referencia: `const` no los vuelve inmutables.",
        "Solo ocho valores son falsy; `[]`, `{}` y `'0'` son truthy.",
        "Usa `===` por defecto y convierte tipos de forma explícita.",
        "Prefiere `??` para valores por defecto y `?.` para accesos seguros.",
      ],
    },
    {
      slug: "javascript-funciones-scope-y-closures",
      title: "Funciones, scope y closures",
      summary:
        "Aprende cómo JavaScript resuelve variables con el scope léxico, qué es un closure y cómo usarlo para encapsular estado sin sorpresas.",
      skillId: "javascript",
      level: "principiante",
      module: "Fundamentos",
      minutes: 14,
      blocks: [
        {
          type: "p",
          text: "Las funciones son el corazón de JavaScript. Se pueden guardar en variables, pasar como argumentos y devolver desde otras funciones. Esa flexibilidad, combinada con el **scope léxico**, da lugar a los closures, una de las ideas más potentes del lenguaje y la base de muchos patrones que usarás a diario.",
        },
        { type: "h2", text: "Formas de declarar funciones" },
        {
          type: "p",
          text: "Puedes crear funciones con una declaración, con una expresión o con una función flecha. Las declaraciones se elevan (hoisting) completas, así que puedes llamarlas antes de la línea donde aparecen. Las expresiones y las flechas asignadas con `const` no están disponibles hasta que se ejecuta su línea.",
        },
        {
          type: "code",
          lang: "js",
          code: `function sumar(a, b) {
  return a + b;
}

const restar = function (a, b) {
  return a - b;
};

const multiplicar = (a, b) => a * b;

// Parámetros por defecto y rest
function saludar(nombre = "invitado", ...extras) {
  return \`Hola, \${nombre}. Extras: \${extras.length}\`;
}`,
        },
        {
          type: "p",
          text: "Las funciones flecha tienen una diferencia importante: no crean su propio `this`, sino que lo heredan del contexto donde se definen. Por eso son ideales para callbacks dentro de métodos, y poco adecuadas como métodos de un objeto que necesiten referirse a sí mismo.",
        },
        { type: "h2", text: "Scope léxico y bloques" },
        {
          type: "p",
          text: "El **scope** define dónde es visible una variable. JavaScript usa scope léxico: lo que determina la visibilidad es dónde escribes el código, no desde dónde se llama la función. Cuando el motor busca una variable, mira primero en el scope actual y va subiendo por los scopes que la envuelven hasta llegar al global.",
        },
        {
          type: "list",
          items: [
            "`let` y `const` tienen scope de bloque: existen solo dentro de las llaves donde se declaran.",
            "`var` tiene scope de función e ignora los bloques, lo que provoca errores sutiles; evítalo en código nuevo.",
            "Acceder a una variable `let` o `const` antes de su declaración lanza un `ReferenceError` (la llamada zona muerta temporal).",
          ],
        },
        { type: "h2", text: "Qué es un closure" },
        {
          type: "p",
          text: "Un **closure** es una función que recuerda las variables del scope donde fue creada, incluso después de que ese scope haya terminado de ejecutarse. No es una sintaxis especial: ocurre cada vez que una función interna usa variables de la externa y sobrevive a ella.",
        },
        {
          type: "code",
          lang: "js",
          code: `function crearContador(inicial = 0) {
  let cuenta = inicial; // privada: nadie fuera puede tocarla

  return {
    incrementar: () => ++cuenta,
    reiniciar: () => {
      cuenta = inicial;
    },
    valor: () => cuenta,
  };
}

const visitas = crearContador();
visitas.incrementar();
visitas.incrementar();
console.log(visitas.valor()); // 2

const otro = crearContador(100);
console.log(otro.valor()); // 100, estado independiente`,
          caption: "Cada llamada a crearContador crea un closure con su propia variable cuenta.",
        },
        {
          type: "p",
          text: "Observa que `cuenta` no es accesible desde fuera: solo las funciones devueltas pueden leerla o cambiarla. Así consigues **encapsulación** sin clases. Cada llamada a `crearContador` genera un entorno nuevo, por eso los contadores no se pisan entre sí.",
        },
        { type: "h2", text: "Usos habituales en el día a día" },
        {
          type: "list",
          items: [
            "Fábricas de funciones configuradas, como `crearValidador(min, max)`.",
            "Callbacks y manejadores de eventos que necesitan datos del momento en que se registraron.",
            "Utilidades como `debounce` o `memoize`, que guardan estado entre llamadas.",
            "Los hooks de React, que dependen de closures para leer props y estado de cada render.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un closure captura la variable, no una foto de su valor. Si la variable cambia después, el closure verá el valor nuevo. En React esto se traduce en los famosos closures obsoletos: un callback que sigue leyendo el estado de un render anterior.",
        },
        {
          type: "p",
          text: "Un ejemplo clásico es un bucle con `var` que registra varios `setTimeout`: todos imprimen el último valor, porque comparten una única variable. Con `let`, cada iteración crea una variable nueva y cada callback captura la suya. Es una buena prueba de que entiendes el modelo.",
        },
        { type: "h2", text: "Closures y memoria" },
        {
          type: "p",
          text: "Mientras un closure siga siendo alcanzable, las variables que captura no se liberan. Normalmente no es un problema, pero si registras listeners que capturan estructuras grandes y nunca los eliminas, puedes provocar fugas de memoria. Acostúmbrate a limpiar lo que registras: `removeEventListener`, `clearInterval` o la señal de un `AbortController`.",
        },
      ],
      keyTakeaways: [
        "El scope léxico depende de dónde se escribe el código, no de dónde se llama.",
        "Usa `let` y `const`; `var` ignora los bloques y genera errores sutiles.",
        "Un closure recuerda las variables de su scope de origen y permite encapsular estado.",
        "Los closures capturan variables, no valores: cuidado con datos obsoletos.",
        "Limpia listeners e intervalos para evitar fugas de memoria.",
      ],
    },
    {
      slug: "javascript-objetos-prototipos-y-clases",
      title: "Objetos, prototipos y clases en JavaScript",
      summary:
        "Entiende la cadena de prototipos, cómo funcionan realmente las clases, `this` y los campos privados, y cuándo preferir composición.",
      skillId: "javascript",
      level: "principiante",
      module: "Fundamentos",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "Casi todo en JavaScript es un objeto o se comporta como uno. Las clases llegaron en ES2015, pero no cambiaron el modelo de fondo: el lenguaje sigue usando **herencia por prototipos**. Entender ese modelo te ayuda a leer código ajeno, depurar errores con `this` y elegir bien entre clases, funciones fábrica y objetos literales.",
        },
        { type: "h2", text: "Objetos: propiedades y descriptores" },
        {
          type: "p",
          text: "Un objeto es una colección de propiedades con clave string o symbol. Cada propiedad tiene un **descriptor** que indica si es escribible (`writable`), enumerable (`enumerable`) y configurable (`configurable`), o si se define mediante un getter y un setter. Normalmente no los ves porque los literales crean propiedades con todo a `true`, pero explican por qué algunas propiedades no aparecen en un `for...in` o por qué `Object.freeze` impide cambios.",
        },
        {
          type: "code",
          lang: "js",
          code: `const config = { entorno: "prod" };
Object.defineProperty(config, "secreto", { value: "s3cr3t", enumerable: false });

console.log(Object.keys(config));       // ["entorno"]
console.log(JSON.stringify(config));    // {"entorno":"prod"}
console.log(config.secreto);            // "s3cr3t"

const congelado = Object.freeze({ nivel: 1, extra: { a: 1 } });
congelado.nivel = 2;        // se ignora (TypeError en modo estricto)
congelado.extra.a = 99;     // ¡funciona! freeze es superficial`,
          caption: "Descriptores y los límites de Object.freeze.",
        },
        { type: "h2", text: "La cadena de prototipos" },
        {
          type: "p",
          text: "Cada objeto tiene un enlace interno a otro objeto, su **prototipo**. Cuando lees una propiedad que no existe en el objeto, el motor la busca en el prototipo, luego en el prototipo del prototipo, y así hasta llegar a `null`. Por eso un array tiene `map`: no está en tu array, está en `Array.prototype`. Puedes inspeccionar el enlace con `Object.getPrototypeOf(obj)` y crear objetos con un prototipo concreto usando `Object.create(proto)`.",
        },
        {
          type: "p",
          text: "Escribir una propiedad, en cambio, siempre la crea en el propio objeto (salvo que exista un setter en la cadena). Esa asimetría lectura/escritura es la base del sistema: los métodos se comparten en el prototipo, mientras que el estado vive en cada instancia.",
        },
        { type: "h2", text: "Clases: azúcar sintáctico con extras" },
        {
          type: "p",
          text: "Una `class` crea una función constructora y coloca sus métodos en `Clase.prototype`. Pero no es solo azúcar: las clases siempre se ejecutan en modo estricto, no se pueden llamar sin `new`, y aportan campos de instancia, campos estáticos, bloques `static {}` y **campos privados** con `#`, que son realmente inaccesibles desde fuera (no es una convención como el guion bajo).",
        },
        {
          type: "code",
          lang: "js",
          code: `class Cuenta {
  #saldo = 0;                 // privado de verdad
  static #creadas = 0;

  constructor(titular) {
    this.titular = titular;
    Cuenta.#creadas++;
  }

  depositar(monto) {
    if (!(monto > 0)) throw new RangeError("El monto debe ser positivo");
    this.#saldo += monto;
    return this;              // permite encadenar
  }

  get saldo() { return this.#saldo; }
  static get total() { return Cuenta.#creadas; }
}

class CuentaAhorro extends Cuenta {
  constructor(titular, tasa) {
    super(titular);           // obligatorio antes de usar this
    this.tasa = tasa;
  }
}

const c = new CuentaAhorro("Ana", 0.03).depositar(100);
console.log(c.saldo, c instanceof Cuenta, Cuenta.total); // 100 true 1`,
        },
        { type: "h2", text: "El valor de this" },
        {
          type: "p",
          text: "`this` no depende de dónde se define la función, sino de **cómo se llama**. Con `obj.metodo()`, `this` es `obj`; si extraes el método a una variable y lo llamas suelto, `this` es `undefined` en modo estricto. Las funciones flecha no tienen `this` propio: lo heredan del scope que las rodea, lo que las hace ideales para callbacks dentro de métodos.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "El error clásico: `boton.addEventListener(\"click\", this.guardar)` pierde el `this`. Usa una flecha (`() => this.guardar()`), `this.guardar.bind(this)` o define el método como campo flecha: `guardar = () => { ... }`.",
        },
        { type: "h2", text: "Composición antes que herencia" },
        {
          type: "p",
          text: "Las jerarquías profundas de clases se vuelven rígidas: un cambio en la clase base afecta a todas las hijas. En JavaScript es muy natural componer comportamientos con funciones y objetos pequeños. Usa herencia cuando exista una relación \"es un\" clara y estable (por ejemplo, errores personalizados que extienden `Error`); para lo demás, prefiere recibir colaboradores en el constructor o combinar funciones.",
        },
        {
          type: "list",
          items: [
            "Usa objetos literales para datos simples y configuraciones.",
            "Usa clases cuando tengas estado con invariantes y varios métodos que lo protegen.",
            "Usa funciones fábrica con closures si quieres privacidad sin `new` ni `this`.",
            "Evita modificar prototipos nativos como `Array.prototype`: rompe expectativas y puede chocar con futuras versiones del lenguaje.",
          ],
        },
        {
          type: "p",
          text: "Por último, recuerda que `instanceof` recorre la cadena de prototipos y puede fallar entre realms distintos (por ejemplo, un array creado en un iframe). Para tipos nativos prefiere comprobaciones como `Array.isArray()`, y para tus objetos, comprueba la forma de los datos en lugar del origen cuando sea posible.",
        },
      ],
      keyTakeaways: [
        "JavaScript usa herencia por prototipos; las clases se construyen sobre ella.",
        "Las lecturas recorren la cadena de prototipos; las escrituras crean propiedades propias.",
        "Los campos `#privados` son realmente privados; `Object.freeze` es superficial.",
        "`this` depende de cómo se llama la función; las flechas lo heredan.",
        "Prefiere composición y reserva la herencia para relaciones estables.",
      ],
    },
    {
      slug: "javascript-arrays-iteracion-y-colecciones",
      title: "Arrays, iteración y colecciones: Map, Set y compañía",
      summary:
        "Domina los métodos de array, la diferencia entre mutar y copiar, `Map`, `Set`, `WeakMap` y cómo elegir la estructura adecuada.",
      skillId: "javascript",
      level: "principiante",
      module: "Fundamentos",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "Gran parte del trabajo diario consiste en transformar colecciones: filtrar pedidos, agrupar usuarios, sumar importes. JavaScript ofrece un repertorio muy completo de métodos y estructuras. Elegir bien entre ellos hace tu código más legible y, a menudo, mucho más rápido.",
        },
        { type: "h2", text: "Los métodos esenciales" },
        {
          type: "list",
          items: [
            "`map(fn)`: transforma cada elemento y devuelve un array nuevo del mismo tamaño.",
            "`filter(fn)`: conserva los elementos que cumplen la condición.",
            "`reduce(fn, inicial)`: combina todos los elementos en un solo valor. Pasa siempre el valor inicial.",
            "`find` / `findLast` / `findIndex`: devuelven el primer (o último) elemento que cumple una condición.",
            "`some` / `every`: responden sí o no y cortan en cuanto conocen la respuesta.",
            "`flatMap(fn)`: transforma y aplana un nivel, útil cuando cada elemento produce cero o varios resultados.",
          ],
        },
        {
          type: "code",
          lang: "js",
          code: `const pedidos = [
  { id: 1, cliente: "ana", total: 120, estado: "pagado" },
  { id: 2, cliente: "beto", total: 35, estado: "pendiente" },
  { id: 3, cliente: "ana", total: 80, estado: "pagado" },
];

const ingresos = pedidos
  .filter((p) => p.estado === "pagado")
  .reduce((suma, p) => suma + p.total, 0); // 200

const porCliente = Object.groupBy(pedidos, (p) => p.cliente);
// { ana: [pedido1, pedido3], beto: [pedido2] }

const top = pedidos.toSorted((a, b) => b.total - a.total).at(0); // pedido 1, sin mutar`,
          caption: "Encadenar métodos expresa la intención paso a paso.",
        },
        { type: "h2", text: "Mutar o no mutar" },
        {
          type: "p",
          text: "Algunos métodos modifican el array original: `push`, `pop`, `splice`, `sort`, `reverse` y `fill`. Otros devuelven uno nuevo. Mutar no es malo en sí, pero es peligroso cuando el array se comparte, por ejemplo en el estado de React o en un argumento que recibiste de otra función. ES2023 añadió versiones que copian: `toSorted()`, `toReversed()`, `toSpliced()` y `with(indice, valor)`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`sort()` sin comparador ordena como texto: `[10, 9, 1].sort()` da `[1, 10, 9]`. Para números usa siempre `(a, b) => a - b`, y para texto en español, `(a, b) => a.localeCompare(b, \"es\")`.",
        },
        { type: "h2", text: "Formas de iterar" },
        {
          type: "p",
          text: "`for...of` recorre los **valores** de cualquier iterable (arrays, strings, `Map`, `Set`, generadores) y admite `break`, `continue` y `await`. `for...in`, en cambio, recorre las **claves enumerables**, incluidas las heredadas, así que no lo uses con arrays. `forEach` es cómodo, pero no se puede cortar y no espera promesas: un `await` dentro de su callback no detiene el bucle.",
        },
        {
          type: "p",
          text: "Para objetos, usa `Object.entries(obj)` con `for...of` y desestructuración: `for (const [clave, valor] of Object.entries(obj))`. Y si necesitas construir un objeto a partir de pares, `Object.fromEntries` es el inverso.",
        },
        { type: "h2", text: "Map, Set y sus versiones débiles" },
        {
          type: "p",
          text: "Un objeto literal sirve como diccionario, pero tiene limitaciones: sus claves se convierten a string, hereda propiedades de `Object.prototype` y no conoce su tamaño. `Map` acepta cualquier tipo como clave (incluidos objetos), mantiene el orden de inserción, expone `size` y es más eficiente con inserciones y borrados frecuentes. `Set` guarda valores únicos con búsquedas en tiempo constante; es la forma idiomática de eliminar duplicados: `[...new Set(lista)]`.",
        },
        {
          type: "code",
          lang: "js",
          code: `const vistos = new Set();
const unicos = [];
for (const email of emails) {
  const normal = email.trim().toLowerCase();
  if (!vistos.has(normal)) {   // O(1) frente a O(n) de includes
    vistos.add(normal);
    unicos.push(normal);
  }
}

const admins = new Set(["ana", "luis"]);
const activos = new Set(["luis", "eva"]);
console.log(admins.intersection(activos)); // Set { "luis" }

const metadatos = new WeakMap();   // no impide que el GC libere la clave
metadatos.set(nodoDom, { clics: 0 });`,
        },
        {
          type: "p",
          text: "`WeakMap` y `WeakSet` solo aceptan objetos como clave y no evitan que el recolector de basura los libere. Son perfectos para asociar datos a objetos que no controlas (nodos del DOM, instancias de otra librería) sin crear fugas de memoria. A cambio, no se pueden recorrer ni consultar su tamaño.",
        },
        { type: "h2", text: "Rendimiento con criterio" },
        {
          type: "p",
          text: "Encadenar `filter` y `map` crea arrays intermedios; para miles de elementos da igual, para millones puede importar. Lo que sí importa casi siempre es la complejidad: un `includes` o un `find` dentro de un bucle convierte tu algoritmo en cuadrático. Si buscas repetidamente, construye antes un `Map` o un `Set` indexado por la clave.",
        },
      ],
      keyTakeaways: [
        "`map`, `filter`, `reduce`, `find` y `some` cubren la mayoría de transformaciones.",
        "Distingue métodos que mutan (`sort`, `splice`) de los que copian (`toSorted`, `with`).",
        "Usa `for...of` para valores; evita `for...in` en arrays y `await` dentro de `forEach`.",
        "`Map` y `Set` dan búsquedas O(1); `WeakMap` asocia datos sin fugas de memoria.",
      ],
    },
    {
      slug: "javascript-asincronia-promesas-async-await-event-loop",
      title: "Asincronía: promesas, async/await y el event loop",
      summary:
        "Descubre cómo JavaScript ejecuta tareas asíncronas con un solo hilo, cómo funcionan las promesas y cómo escribir async/await correcto y paralelo.",
      skillId: "javascript",
      level: "intermedio",
      module: "Intermedio",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "JavaScript ejecuta tu código en un solo hilo, y aun así es capaz de esperar respuestas de red, temporizadores y eventos del usuario sin bloquearse. El secreto está en el **event loop** y en un modelo de tareas que, una vez entendido, te permite predecir en qué orden ocurre todo.",
        },
        { type: "h2", text: "La pila, las colas y el event loop" },
        {
          type: "p",
          text: "Cuando llamas a una función, se apila en la **call stack**. Las operaciones lentas, como una petición `fetch` o un `setTimeout`, se delegan al entorno (el navegador o Node), que avisa cuando terminan encolando un callback. El event loop repite un ciclo sencillo:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Ejecuta el código síncrono hasta vaciar la pila.",
            "Vacía por completo la cola de **microtareas**: callbacks de promesas y `queueMicrotask`.",
            "Toma una **macrotarea** de la cola, como un temporizador o un evento, y la ejecuta.",
            "Vuelve a vaciar las microtareas, y en el navegador, si toca, pinta la pantalla.",
          ],
        },
        {
          type: "code",
          lang: "js",
          code: `console.log("1: síncrono");

setTimeout(() => console.log("4: macrotarea"), 0);

Promise.resolve().then(() => console.log("3: microtarea"));

console.log("2: síncrono");
// Orden: 1, 2, 3, 4`,
          caption: "Las microtareas siempre se ejecutan antes que el siguiente temporizador.",
        },
        {
          type: "p",
          text: "Como el hilo es único, un bucle pesado de varios segundos congela la interfaz: ningún clic ni repintado puede ocurrir hasta que termine. Para trabajo intensivo en CPU, divide la tarea en trozos o muévela a un Web Worker.",
        },
        { type: "h2", text: "Promesas" },
        {
          type: "p",
          text: "Una **promesa** representa un valor que estará disponible en el futuro. Empieza en estado pendiente y termina cumplida, con un valor, o rechazada, con un error. Una vez resuelta, su estado no cambia. Con `.then()` encadenas transformaciones, con `.catch()` capturas errores y con `.finally()` ejecutas limpieza en ambos casos.",
        },
        { type: "h2", text: "async/await" },
        {
          type: "p",
          text: "Una función `async` siempre devuelve una promesa. Dentro de ella, `await` pausa esa función, no el programa entero, hasta que la promesa se resuelve. El resultado es código asíncrono que se lee como si fuera secuencial, y los errores se manejan con `try/catch` normal.",
        },
        {
          type: "code",
          lang: "js",
          code: `async function cargarPanel(userId) {
  try {
    // En paralelo: ambas peticiones arrancan a la vez
    const [perfil, pedidos] = await Promise.all([
      fetch(\`/api/usuarios/\${userId}\`).then((r) => r.json()),
      fetch(\`/api/usuarios/\${userId}/pedidos\`).then((r) => r.json()),
    ]);
    return { perfil, pedidos };
  } catch (error) {
    console.error("No se pudo cargar el panel", error);
    throw error;
  }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un error frecuente es encadenar `await` independientes uno tras otro: cada petición espera a la anterior sin necesidad. Si las operaciones no dependen entre sí, lánzalas juntas con `Promise.all`.",
        },
        { type: "h2", text: "Combinadores de promesas" },
        {
          type: "list",
          items: [
            "`Promise.all`: espera a todas y falla en cuanto una falla.",
            "`Promise.allSettled`: espera a todas y te da el resultado de cada una, haya fallado o no.",
            "`Promise.race`: se resuelve con la primera que termine, sea éxito o error.",
            "`Promise.any`: se resuelve con la primera que tenga éxito e ignora los fallos salvo que fallen todas.",
          ],
        },
        { type: "h2", text: "Errores y cancelación" },
        {
          type: "p",
          text: "Una promesa rechazada sin `catch` produce un **unhandled rejection**: en el navegador aparece en consola y en Node puede terminar el proceso. Asegúrate de que toda cadena tenga un manejador o de que el error se propague a alguien que lo gestione.",
        },
        {
          type: "p",
          text: "Para cancelar operaciones usa `AbortController`. Pasas su `signal` a `fetch` y llamas a `abort()` cuando el resultado ya no interesa, por ejemplo cuando el usuario cambia de pantalla. También puedes usar `AbortSignal.timeout(5000)` para poner un límite de tiempo sin escribir temporizadores a mano.",
        },
        {
          type: "code",
          lang: "js",
          code: `async function cargarPanel(ids, { signal } = {}) {
  const resultados = await Promise.allSettled(
    ids.map((id) =>
      fetch(\`/api/widgets/\${id}\`, { signal: AbortSignal.any([signal, AbortSignal.timeout(5000)].filter(Boolean)) })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(\`HTTP \${r.status}\`))))
    )
  );
  const ok = resultados.filter((r) => r.status === "fulfilled").map((r) => r.value);
  const fallos = resultados.filter((r) => r.status === "rejected").map((r) => r.reason.message);
  return { ok, fallos };
}`,
          caption: "Peticiones en paralelo, tolerantes a fallos parciales y con límite de tiempo.",
        },
        {
          type: "p",
          text: "Fíjate en el patrón: `allSettled` evita que un widget roto tumbe todo el panel, `AbortSignal.any` combina la cancelación del usuario con un timeout y cada respuesta no exitosa se convierte explícitamente en rechazo, porque `fetch` solo rechaza ante errores de red, no ante un 404 o un 500.",
        },
        {
          type: "p",
          text: "Con este modelo en la cabeza, la asincronía deja de ser magia: sabes qué se ejecuta ahora, qué se ejecuta en cuanto termine el código actual y qué tendrá que esperar al siguiente turno del event loop.",
        },
      ],
      keyTakeaways: [
        "JavaScript usa un solo hilo; el event loop alterna entre código síncrono, microtareas y macrotareas.",
        "Las microtareas de promesas se ejecutan antes que el siguiente `setTimeout`.",
        "`await` pausa solo la función `async`, no el programa.",
        "Lanza operaciones independientes en paralelo con `Promise.all` o `Promise.allSettled`.",
        "Maneja siempre los rechazos y cancela con `AbortController`.",
      ],
    },
    {
      slug: "javascript-modulos-y-javascript-moderno",
      title: "Módulos y JavaScript moderno",
      summary:
        "Organiza tu código con módulos ES, entiende import y export, la carga dinámica y las características modernas que conviene usar hoy.",
      skillId: "javascript",
      level: "intermedio",
      module: "Intermedio",
      minutes: 13,
      blocks: [
        {
          type: "p",
          text: "Durante años JavaScript no tuvo un sistema de módulos oficial y cada entorno inventó el suyo. Hoy el estándar son los **módulos ES** (ESM), soportados por todos los navegadores modernos, por Node y por cualquier bundler. Dominarlos te permite organizar proyectos grandes con dependencias claras.",
        },
        { type: "h2", text: "import y export" },
        {
          type: "p",
          text: "Cada archivo es un módulo con su propio scope: nada sale de él a menos que lo exportes. Hay exportaciones con nombre, de las que puede haber muchas, y una exportación por defecto opcional.",
        },
        {
          type: "code",
          lang: "js",
          code: `// precios.js
export const IVA = 0.21;

export function conIva(precio) {
  return Math.round(precio * (1 + IVA) * 100) / 100;
}

export default function formatear(precio) {
  return new Intl.NumberFormat("es", {
    style: "currency",
    currency: "EUR",
  }).format(precio);
}

// tienda.js
import formatear, { conIva } from "./precios.js";

console.log(formatear(conIva(100))); // "121,00 €"`,
        },
        {
          type: "p",
          text: "Muchos equipos prefieren las exportaciones con nombre: el nombre es el mismo en todo el proyecto, los editores autocompletan mejor y los renombrados son más seguros. Reserva `default` para casos donde el framework lo exige, como las páginas de Next.js.",
        },
        { type: "h2", text: "Características clave de ESM" },
        {
          type: "list",
          items: [
            "Las importaciones son **enlaces vivos**: si el módulo exportador cambia el valor, el importador ve el cambio.",
            "Los módulos se ejecutan una sola vez y quedan en caché; importar dos veces no repite efectos.",
            "Siempre se ejecutan en modo estricto.",
            "El análisis es estático, lo que permite a los bundlers eliminar código no usado (tree shaking).",
            "Admiten `await` en el nivel superior del módulo.",
          ],
        },
        { type: "h2", text: "Carga dinámica" },
        {
          type: "p",
          text: "La función `import()` carga un módulo bajo demanda y devuelve una promesa. Es la base del code splitting: solo descargas el código de un editor de gráficos o de una librería pesada cuando el usuario lo necesita.",
        },
        {
          type: "code",
          lang: "js",
          code: `boton.addEventListener("click", async () => {
  const { exportarPdf } = await import("./exportar-pdf.js");
  await exportarPdf(documento);
});`,
        },
        { type: "h2", text: "ESM y CommonJS en Node" },
        {
          type: "p",
          text: "Node nació con CommonJS (`require` y `module.exports`) y todavía encontrarás mucho código así. Para usar ESM, indica `\"type\": \"module\"` en el `package.json` o usa la extensión `.mjs`. Las versiones recientes de Node permiten incluso hacer `require()` de módulos ESM síncronos, lo que ha suavizado mucho la transición. En proyectos nuevos, elige ESM.",
        },
        {
          type: "callout",
          tone: "info",
          text: "En ESM nativo, las rutas relativas deben incluir la extensión, como `./precios.js`. Los bundlers suelen perdonarlo, pero Node y los navegadores no.",
        },
        { type: "h2", text: "JavaScript moderno que deberías usar" },
        {
          type: "p",
          text: "El lenguaje evoluciona cada año a través del comité TC39. Estas son algunas incorporaciones que hacen tu código más claro y que ya funcionan en todos los entornos actuales:",
        },
        {
          type: "list",
          items: [
            "Desestructuración y spread para extraer y combinar datos: `const { id, ...resto } = usuario`.",
            "`?.` y `??` para accesos seguros y valores por defecto.",
            "Métodos de array que no mutan: `toSorted()`, `toReversed()`, `with()` y `at(-1)` para el último elemento.",
            "`Object.groupBy()` para agrupar elementos sin escribir un `reduce` a mano.",
            "Campos privados de clase con `#`, realmente inaccesibles desde fuera.",
            "Métodos de `Set` como `union()` e `intersection()`.",
          ],
        },
        {
          type: "p",
          text: "La recomendación general es escribir JavaScript moderno y dejar que las herramientas de build transformen lo necesario según los navegadores que quieras soportar. No te limites por miedo a la compatibilidad sin comprobar antes qué soportan realmente tus usuarios.",
        },
        { type: "h2", text: "Organizar un proyecto con módulos" },
        {
          type: "p",
          text: "Agrupa los módulos por funcionalidad más que por tipo técnico: una carpeta `carrito/` con su lógica, sus componentes y sus tests es más fácil de mantener que carpetas genéricas como `utils/` que crecen sin control. Evita dependencias circulares entre módulos, porque provocan valores `undefined` difíciles de depurar durante la inicialización.",
        },
        {
          type: "p",
          text: "Dos detalles más que conviene conocer. Primero, en ESM existe el **top-level await**: un módulo puede hacer `await` fuera de cualquier función, por ejemplo para cargar configuración, pero eso bloquea a todos los módulos que lo importan hasta que termine, así que úsalo con moderación. Segundo, el código de nivel superior de un módulo se ejecuta **una sola vez**, la primera vez que se importa; las importaciones posteriores reciben la misma instancia. Por eso un módulo es una forma natural de compartir un singleton, como un cliente de base de datos, y también por eso los efectos secundarios en el nivel superior deben ser mínimos y predecibles.",
        },
      ],
      keyTakeaways: [
        "Los módulos ES son el estándar: cada archivo tiene su scope y exporta explícitamente.",
        "Prefiere exportaciones con nombre; usa `default` cuando el framework lo pida.",
        "`import()` dinámico permite cargar código bajo demanda.",
        "En Node, activa ESM con `\"type\": \"module\"` e incluye extensiones en rutas relativas.",
        "Aprovecha las novedades del lenguaje como `toSorted()`, `Object.groupBy()` y `??`.",
      ],
    },
    {
      slug: "javascript-manejo-de-errores-y-excepciones",
      title: "Manejo de errores en JavaScript: excepciones, causas y resiliencia",
      summary:
        "Aprende a lanzar, capturar y propagar errores con `cause`, crear errores propios, manejar fallos asíncronos y diseñar código resiliente.",
      skillId: "javascript",
      level: "intermedio",
      module: "Intermedio",
      minutes: 14,
      blocks: [
        {
          type: "p",
          text: "Los errores no son un caso raro: la red falla, los usuarios escriben cosas inesperadas y las APIs cambian. Un buen manejo de errores no consiste en envolverlo todo en `try/catch`, sino en decidir **dónde** se puede hacer algo útil con cada fallo y en conservar suficiente información para diagnosticarlo.",
        },
        { type: "h2", text: "Tipos de error y lanzar bien" },
        {
          type: "p",
          text: "El lenguaje trae varias clases nativas: `Error`, `TypeError` (operación sobre un tipo incorrecto), `RangeError` (valor fuera de rango), `SyntaxError` (por ejemplo al hacer `JSON.parse` de texto inválido), `ReferenceError` y `AggregateError` (varios errores juntos, como el que lanza `Promise.any`). Lanza siempre instancias de `Error` o sus subclases, nunca strings: solo los objetos `Error` tienen `stack`, la pila de llamadas que te dirá de dónde vino el problema.",
        },
        {
          type: "code",
          lang: "js",
          code: `class ErrorDeValidacion extends Error {
  constructor(campo, mensaje, opciones) {
    super(mensaje, opciones);   // opciones = { cause }
    this.name = "ErrorDeValidacion";
    this.campo = campo;
  }
}

async function obtenerPerfil(id) {
  let respuesta;
  try {
    respuesta = await fetch(\`/api/perfiles/\${id}\`);
  } catch (e) {
    throw new Error(\`No se pudo contactar con el servicio de perfiles (id=\${id})\`, { cause: e });
  }
  if (!respuesta.ok) throw new Error(\`Perfiles respondió \${respuesta.status}\`);
  return respuesta.json();
}`,
          caption: "Errores propios y encadenamiento con `cause`.",
        },
        {
          type: "p",
          text: "La opción `cause` (ES2022) permite envolver un error de bajo nivel en otro con más contexto sin perder el original. Tus logs y herramientas como Sentry muestran ambos, y el mensaje externo explica qué estaba intentando hacer la aplicación.",
        },
        { type: "h2", text: "Capturar con intención" },
        {
          type: "p",
          text: "Captura un error solo si puedes hacer algo con él: reintentar, usar un valor alternativo, traducirlo a un mensaje para el usuario o añadir contexto y relanzarlo. Si no, déjalo subir. Un `catch` que solo hace `console.log` y continúa convierte un fallo visible en un estado corrupto silencioso.",
        },
        {
          type: "code",
          lang: "js",
          code: `try {
  await guardarPedido(pedido);
} catch (e) {
  if (e instanceof ErrorDeValidacion) {
    mostrarError(e.campo, e.message);   // error esperado: lo gestionamos
  } else {
    throw e;                            // inesperado: que lo vea el manejador global
  }
} finally {
  ocultarSpinner();                     // se ejecuta siempre
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "En `catch (e)`, `e` puede ser cualquier cosa: una librería podría lanzar un string o `undefined`. Antes de leer `e.message`, comprueba `e instanceof Error` o normaliza con `const err = e instanceof Error ? e : new Error(String(e))`.",
        },
        { type: "h2", text: "Errores asíncronos" },
        {
          type: "p",
          text: "Con `async/await`, `try/catch` captura los rechazos de las promesas que esperas. Pero una promesa que lanzas sin `await` y sin `.catch()` queda huérfana: su error se convierte en un `unhandledrejection`. En Node, desde la versión 15, eso termina el proceso por defecto. Registra manejadores globales (`window.addEventListener(\"unhandledrejection\", ...)` o `process.on(\"unhandledRejection\", ...)`) solo para registrar y reportar, no para \"tragar\" errores.",
        },
        {
          type: "p",
          text: "Un error frecuente es `return promesa` dentro de un `try` sin `await`: la función devuelve la promesa antes de que se resuelva, y si falla, tu `catch` no se entera. Escribe `return await promesa` cuando estés dentro de un `try`.",
        },
        { type: "h2", text: "Errores como valores y resiliencia" },
        {
          type: "p",
          text: "Para fallos esperados y frecuentes (validaciones, búsquedas sin resultado), a veces es más claro devolver un resultado en lugar de lanzar: `{ ok: true, valor }` o `{ ok: false, error }`. Obliga a quien llama a considerar ambos casos y evita usar excepciones como control de flujo. Reserva las excepciones para lo verdaderamente excepcional.",
        },
        {
          type: "list",
          items: [
            "Reintenta solo operaciones idempotentes y con backoff exponencial con jitter.",
            "Pon timeouts a toda llamada de red con `AbortSignal.timeout(ms)`.",
            "Valida en los bordes del sistema (formularios, respuestas de APIs) y confía en los datos dentro.",
            "Muestra al usuario mensajes accionables; deja el detalle técnico para los logs.",
            "Nunca expongas el `stack` ni mensajes internos en respuestas HTTP de producción.",
          ],
        },
        {
          type: "p",
          text: "Por último, piensa en la observabilidad: un error que nadie ve no se corrige. En el navegador, reporta los errores no capturados (`window.onerror`, `unhandledrejection`) a un servicio de monitoreo junto con la versión desplegada y los source maps, para que el `stack` apunte a tu código original y no al bundle minificado. En el servidor, registra los errores como logs estructurados en JSON con un identificador de petición, de modo que puedas reconstruir qué pasó en una petición concreta sin adivinar.",
        },
      ],
      keyTakeaways: [
        "Lanza siempre objetos `Error` (o subclases) para conservar el `stack`.",
        "Usa `{ cause }` para añadir contexto sin perder el error original.",
        "Captura solo donde puedas actuar; relanza lo inesperado.",
        "Usa `return await` dentro de `try` y no dejes promesas huérfanas.",
        "Combina timeouts, reintentos idempotentes y validación en los bordes.",
      ],
    },
    {
      slug: "javascript-iteradores-y-generadores",
      title: "Iteradores, generadores e iteración asíncrona",
      summary:
        "Descubre el protocolo de iteración, cómo crear tus propios iterables, generadores perezosos, `for await...of` y los nuevos helpers de iteradores.",
      skillId: "javascript",
      level: "intermedio",
      module: "Intermedio",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "`for...of`, el spread `[...x]`, la desestructuración y `Array.from` funcionan con arrays, strings, `Map` y `Set`. No es casualidad: todos implementan el **protocolo de iteración**. Si lo entiendes, puedes hacer que tus propias estructuras funcionen con todas esas herramientas y procesar secuencias enormes, o infinitas, sin cargarlas en memoria.",
        },
        { type: "h2", text: "El protocolo de iteración" },
        {
          type: "p",
          text: "Un objeto es **iterable** si tiene un método en la clave `Symbol.iterator` que devuelve un **iterador**. Un iterador es un objeto con un método `next()` que devuelve `{ value, done }`. Cuando `done` es `true`, la iteración termina. Opcionalmente, un iterador puede tener `return()`, que se llama si el consumidor sale antes de tiempo con `break`; ahí se liberan recursos.",
        },
        {
          type: "code",
          lang: "js",
          code: `class Rango {
  constructor(desde, hasta, paso = 1) {
    Object.assign(this, { desde, hasta, paso });
  }
  [Symbol.iterator]() {
    let actual = this.desde;
    const { hasta, paso } = this;
    return {
      next: () =>
        actual <= hasta
          ? { value: (actual += paso) - paso, done: false }
          : { value: undefined, done: true },
    };
  }
}

console.log([...new Rango(1, 5)]);        // [1, 2, 3, 4, 5]
const [a, b] = new Rango(10, 100, 10);   // a = 10, b = 20`,
          caption: "Un iterable escrito a mano.",
        },
        { type: "h2", text: "Generadores: iteradores sin esfuerzo" },
        {
          type: "p",
          text: "Escribir iteradores a mano es verboso. Una **función generadora** (`function*`) produce un iterador automáticamente: cada `yield` entrega un valor y pausa la función hasta la siguiente llamada a `next()`. El estado local se conserva entre pausas. Esto los hace **perezosos**: solo calculan lo que alguien pide.",
        },
        {
          type: "code",
          lang: "js",
          code: `function* naturales() {
  let n = 1;
  while (true) yield n++;    // infinito, pero perezoso
}

function* tomar(iterable, cantidad) {
  if (cantidad <= 0) return;
  for (const x of iterable) {
    yield x;
    if (--cantidad === 0) return;   // llama a return() del iterador interno
  }
}

function* aplanar(arbol) {
  for (const nodo of arbol) {
    if (Array.isArray(nodo)) yield* aplanar(nodo);  // delega en otro generador
    else yield nodo;
  }
}

console.log([...tomar(naturales(), 3)]);   // [1, 2, 3]
console.log([...aplanar([1, [2, [3, 4]], 5])]); // [1, 2, 3, 4, 5]`,
        },
        {
          type: "p",
          text: "`yield*` delega en otro iterable, lo que hace triviales los recorridos recursivos de árboles. Además, `next(valor)` puede enviar datos de vuelta al generador (el valor se convierte en el resultado del `yield`), una técnica que usaron librerías como redux-saga y que hoy aparece sobre todo en código de bajo nivel.",
        },
        { type: "h2", text: "Iterator helpers" },
        {
          type: "p",
          text: "Los **iterator helpers** (ES2025, disponibles en Chrome, Firefox, Safari recientes y Node 22) añaden a todos los iteradores métodos como `map`, `filter`, `take`, `drop`, `flatMap`, `reduce`, `some`, `every`, `find` y `toArray`. A diferencia de los métodos de array, son perezosos: no crean arrays intermedios.",
        },
        {
          type: "code",
          lang: "js",
          code: `const primerosPares = naturales()
  .filter((n) => n % 2 === 0)
  .map((n) => n * n)
  .take(3)
  .toArray();   // [4, 16, 36]

// Convierte cualquier iterable en iterador con helpers
Iterator.from(new Set([1, 2, 3])).map((x) => x * 10).toArray(); // [10, 20, 30]`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Un iterador se consume una sola vez. Si recorres dos veces el resultado de `mapa.entries()` o de un generador, la segunda vuelta estará vacía. Si necesitas recorrer varias veces, guarda un array o vuelve a pedir el iterador al iterable.",
        },
        { type: "h2", text: "Iteración asíncrona" },
        {
          type: "p",
          text: "Cuando los datos llegan poco a poco (páginas de una API, líneas de un archivo, chunks de un stream), usa **generadores asíncronos** (`async function*`) y consúmelos con `for await...of`. Los `ReadableStream` del navegador y de Node son iterables asíncronos, así que puedes recorrerlos directamente.",
        },
        {
          type: "code",
          lang: "js",
          code: `async function* paginas(url) {
  let siguiente = url;
  while (siguiente) {
    const r = await fetch(siguiente);
    const { items, next } = await r.json();
    yield* items;
    siguiente = next;
  }
}

for await (const usuario of paginas("/api/usuarios?limit=100")) {
  if (usuario.bloqueado) break;   // deja de pedir páginas
  procesar(usuario);
}`,
        },
        {
          type: "p",
          text: "Este patrón aplica **backpressure** de forma natural: no se pide la siguiente página hasta que el consumidor termina con la actual. Compáralo con descargar todo en un array: consumirías memoria proporcional al total y no podrías parar a mitad.",
        },
      ],
      keyTakeaways: [
        "Un iterable expone `Symbol.iterator`; un iterador expone `next()` con `{ value, done }`.",
        "Los generadores crean iteradores perezosos con `yield` y delegan con `yield*`.",
        "Los iterator helpers (`map`, `filter`, `take`) procesan sin arrays intermedios.",
        "Un iterador se consume una sola vez.",
        "`async function*` y `for await...of` procesan datos paginados o streams con backpressure.",
      ],
    },
    {
      slug: "javascript-proxy-reflect-y-metaprogramacion",
      title: "Proxy, Reflect y metaprogramación en JavaScript",
      summary:
        "Intercepta operaciones sobre objetos con Proxy y Reflect: validación, reactividad, logging y los costes y trampas de la metaprogramación.",
      skillId: "javascript",
      level: "avanzado",
      module: "Avanzado",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "La **metaprogramación** es código que manipula el comportamiento de otro código. En JavaScript, las herramientas principales son `Proxy`, que intercepta operaciones fundamentales sobre un objeto, y `Reflect`, que expone esas mismas operaciones como funciones. Son la base de la reactividad de Vue 3, de librerías como Immer o MobX y de muchos mocks en testing.",
        },
        { type: "h2", text: "Cómo funciona un Proxy" },
        {
          type: "p",
          text: "`new Proxy(objetivo, manejador)` crea un objeto que envuelve al objetivo. El manejador define **trampas** (traps) para operaciones concretas: `get`, `set`, `has` (operador `in`), `deleteProperty`, `ownKeys` (`Object.keys`, `for...in`), `apply` (llamar a una función) y `construct` (`new`), entre otras. Si una trampa no está definida, la operación pasa directamente al objetivo.",
        },
        {
          type: "code",
          lang: "js",
          code: `function conValidacion(objeto, esquema) {
  return new Proxy(objeto, {
    set(target, prop, valor, receiver) {
      const validar = esquema[prop];
      if (!validar) throw new TypeError(\`Propiedad desconocida: \${String(prop)}\`);
      if (!validar(valor)) throw new TypeError(\`Valor inválido para \${String(prop)}: \${valor}\`);
      return Reflect.set(target, prop, valor, receiver);
    },
    deleteProperty(target, prop) {
      throw new TypeError(\`No se puede borrar \${String(prop)}\`);
    },
  });
}

const usuario = conValidacion({ nombre: "Ana", edad: 30 }, {
  nombre: (v) => typeof v === "string" && v.length > 0,
  edad: (v) => Number.isInteger(v) && v >= 0,
});

usuario.edad = 31;      // ok
usuario.edad = -5;      // TypeError: Valor inválido para edad: -5
usuario.emial = "x";    // TypeError: Propiedad desconocida: emial`,
          caption: "Un objeto que valida cada escritura.",
        },
        { type: "h2", text: "Por qué usar Reflect" },
        {
          type: "p",
          text: "Dentro de una trampa podrías escribir `target[prop] = valor`, pero `Reflect.set(target, prop, valor, receiver)` es más correcto: respeta getters y setters heredados, pasa el `receiver` adecuado (importante cuando el proxy está en la cadena de prototipos de otro objeto) y devuelve un booleano que indica si la operación tuvo éxito, que es justo lo que la trampa `set` debe devolver. Como regla, cada trampa debería delegar en su función `Reflect` homónima y añadir solo la lógica extra.",
        },
        { type: "h2", text: "Reactividad: el patrón detrás de Vue" },
        {
          type: "p",
          text: "Si interceptas `get` para registrar quién lee una propiedad y `set` para avisar a esos lectores cuando cambia, obtienes un sistema reactivo. Este es, simplificado, el mecanismo de `reactive()` en Vue 3:",
        },
        {
          type: "code",
          lang: "js",
          code: `let efectoActivo = null;
const dependencias = new WeakMap(); // objetivo -> Map(prop -> Set(efectos))

function reactivo(obj) {
  return new Proxy(obj, {
    get(t, p, r) {
      if (efectoActivo) {
        const deps = dependencias.get(t) ?? dependencias.set(t, new Map()).get(t);
        (deps.get(p) ?? deps.set(p, new Set()).get(p)).add(efectoActivo);
      }
      return Reflect.get(t, p, r);
    },
    set(t, p, v, r) {
      const ok = Reflect.set(t, p, v, r);
      dependencias.get(t)?.get(p)?.forEach((fn) => fn());
      return ok;
    },
  });
}

function efecto(fn) { efectoActivo = fn; fn(); efectoActivo = null; }

const estado = reactivo({ contador: 0 });
efecto(() => console.log("contador:", estado.contador)); // contador: 0
estado.contador++;                                         // contador: 1`,
        },
        { type: "h2", text: "Invariantes, identidad y rendimiento" },
        {
          type: "p",
          text: "Los proxies no son gratis ni transparentes del todo. Hay reglas (**invariantes**) que el motor impone: por ejemplo, una trampa `get` no puede mentir sobre una propiedad no configurable y no escribible del objetivo. Además, un proxy no es el mismo objeto que su objetivo (`proxy !== objetivo`), lo que puede romper comparaciones o claves de `Map`. Y los objetos con slots internos, como `Map`, `Date` o los campos `#privados` de una clase, fallan si sus métodos se ejecutan con el proxy como `this`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cada acceso a una propiedad de un proxy ejecuta una función y el motor no puede optimizarlo igual que un acceso normal. No envuelvas estructuras que se recorren en bucles calientes: usa proxies en los bordes (configuración, estado de UI, mocks) y trabaja con objetos planos en el núcleo.",
        },
        { type: "h2", text: "Otras herramientas de metaprogramación" },
        {
          type: "list",
          items: [
            "**Symbols bien conocidos**: `Symbol.iterator`, `Symbol.toPrimitive` (controla la coerción), `Symbol.asyncIterator` y `Symbol.hasInstance` personalizan operaciones del lenguaje.",
            "`Proxy.revocable()` crea un proxy que puedes desactivar, útil para entregar acceso temporal a un objeto.",
            "`Object.defineProperty` y los descriptores permiten getters calculados y propiedades de solo lectura sin proxies.",
            "Los **decoradores** de clase avanzan en TC39 y ya los soportan TypeScript 5 y Babel; los verás en Angular y NestJS.",
          ],
        },
        {
          type: "p",
          text: "La metaprogramación es poderosa precisamente porque cambia lo que el lector espera de una línea tan simple como `obj.x = 1`. Úsala cuando el beneficio sea grande y esté bien encapsulado en una librería o un módulo concreto, documenta su comportamiento y cúbrela con tests. Si un simple setter o una función de validación resuelve el problema, es la mejor opción.",
        },
      ],
      keyTakeaways: [
        "`Proxy` intercepta operaciones como `get`, `set`, `has`, `deleteProperty` y `apply`.",
        "Delega en `Reflect` dentro de cada trampa para respetar getters, `receiver` y valores de retorno.",
        "Get + set con registro de dependencias es la base de la reactividad de Vue 3.",
        "Los proxies tienen invariantes, cambian la identidad y cuestan rendimiento.",
        "Usa metaprogramación en los bordes y bien encapsulada.",
      ],
    },
    {
      slug: "javascript-memoria-rendimiento-y-motor-v8",
      title: "Memoria y rendimiento: cómo optimiza V8 y cómo evitar fugas",
      summary:
        "Conoce el recolector de basura, las fugas de memoria típicas, cómo optimiza V8 (JIT, hidden classes) y cómo medir antes de optimizar.",
      skillId: "javascript",
      level: "avanzado",
      module: "Avanzado",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "JavaScript gestiona la memoria por ti, pero eso no significa que no puedas tener problemas de memoria. Las aplicaciones de una sola página que llevan horas abiertas y los servidores Node que procesan millones de peticiones son especialmente sensibles a fugas y a código que el motor no puede optimizar. Esta lección te da el modelo mental de V8, el motor de Chrome, Node, Deno y Edge.",
        },
        { type: "h2", text: "El recolector de basura" },
        {
          type: "p",
          text: "Un objeto se puede liberar cuando ya no es **alcanzable** desde las raíces: variables globales, la pila de llamadas actual y los closures vivos. V8 usa un recolector **generacional**: la mayoría de objetos mueren jóvenes, así que se crean en una zona pequeña (young generation) que se limpia muy rápido y con frecuencia. Los que sobreviven varias recolecciones pasan a la old generation, que se limpia con un algoritmo mark-and-sweep incremental y concurrente para reducir las pausas.",
        },
        {
          type: "p",
          text: "La consecuencia práctica: crear objetos temporales de vida corta es barato. Lo caro es retener objetos sin necesidad, porque llenan la old generation y provocan recolecciones más largas, que en la interfaz se notan como tirones.",
        },
        { type: "h2", text: "Las fugas de memoria más comunes" },
        {
          type: "list",
          items: [
            "**Listeners que nunca se quitan**: un `addEventListener` en `window` cuyo callback captura un componente desmontado lo mantiene vivo.",
            "**Temporizadores olvidados**: un `setInterval` sigue ejecutándose y reteniendo su closure hasta que llamas a `clearInterval`.",
            "**Cachés sin límite**: un `Map` global que crece con cada petición es una fuga en un servidor. Pon límite (LRU) o expiración.",
            "**Nodos DOM desconectados**: eliminas un nodo del documento pero sigues guardando una referencia en un array o un objeto.",
            "**Closures grandes**: un callback pequeño que vive mucho tiempo puede retener un array enorme del scope donde se creó.",
          ],
        },
        {
          type: "code",
          lang: "js",
          code: `function montarBuscador(input) {
  const controlador = new AbortController();
  const { signal } = controlador;

  window.addEventListener("resize", ajustarAltura, { signal });
  input.addEventListener("input", buscar, { signal });
  const id = setInterval(refrescarSugerencias, 30_000);

  return function desmontar() {
    controlador.abort();   // quita TODOS los listeners de una vez
    clearInterval(id);
  };
}`,
          caption: "Un `AbortSignal` permite limpiar varios listeners con una sola llamada.",
        },
        {
          type: "p",
          text: "Para cachés asociadas a objetos usa `WeakMap`; para observar si algo fue recolectado existen `WeakRef` y `FinalizationRegistry`, aunque sus tiempos no están garantizados y no deben usarse para lógica de negocio.",
        },
        { type: "h2", text: "Cómo optimiza V8" },
        {
          type: "p",
          text: "V8 primero interpreta tu código con Ignition y recopila información de tipos. Las funciones que se ejecutan mucho (código \"caliente\") se compilan con compiladores optimizadores (Sparkplug, Maglev y TurboFan) que asumen que los tipos observados se mantendrán. Si una suposición falla, el código se **desoptimiza** y vuelve a un nivel más lento.",
        },
        {
          type: "p",
          text: "Internamente, los objetos con las mismas propiedades añadidas en el mismo orden comparten una **hidden class** (o shape), lo que permite accesos a propiedades casi tan rápidos como en C++ mediante **inline caches**. Si una función recibe objetos de muchas formas distintas, se vuelve megamórfica y pierde esa ventaja.",
        },
        {
          type: "list",
          items: [
            "Inicializa todas las propiedades en el constructor, siempre en el mismo orden.",
            "Evita `delete obj.prop` en objetos calientes; asigna `undefined` o usa un `Map`.",
            "Mantén los arrays homogéneos (solo números, o solo objetos de la misma forma) y sin huecos.",
            "No cambies el tipo de una variable dentro de un bucle caliente.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Mide antes de optimizar. Usa el panel Performance y Memory de Chrome DevTools (heap snapshots, allocation timeline) y en Node `node --inspect` o `node --cpu-prof`. Compara dos heap snapshots tomados antes y después de repetir una acción: lo que crece y no baja es tu sospechoso de fuga.",
        },
        { type: "h2", text: "Rendimiento percibido en el navegador" },
        {
          type: "p",
          text: "En la web, el rendimiento que importa es el que nota el usuario, y Google lo mide con Core Web Vitals; para JavaScript la métrica clave es **INP** (Interaction to Next Paint). Cualquier tarea de más de 50 ms bloquea el hilo principal y retrasa la respuesta a clics y teclas. Divide el trabajo largo en trozos y cede el control con `await scheduler.yield()` (o `setTimeout` como respaldo), mueve cálculos pesados a un Web Worker y aplica debounce a eventos frecuentes como `input` o `scroll`.",
        },
        {
          type: "p",
          text: "En Node aplica la misma idea: el event loop es compartido por todas las peticiones, así que un `JSON.parse` de 50 MB o un bucle síncrono largo bloquea a todos los usuarios a la vez. Usa streams, `worker_threads` o divide el trabajo.",
        },
      ],
      keyTakeaways: [
        "Se libera lo que no es alcanzable; retener objetos sin necesidad es lo caro.",
        "Las fugas típicas: listeners, intervalos, cachés sin límite, nodos desconectados.",
        "V8 optimiza código caliente con hidden classes; mantén formas y tipos estables.",
        "Mide con DevTools y heap snapshots antes de optimizar.",
        "No bloquees el hilo principal: divide tareas largas y usa workers.",
      ],
    },
    {
      slug: "javascript-testing-vitest-y-node-test",
      title: "Testing en JavaScript con Vitest y node:test",
      summary:
        "Escribe tests unitarios y de integración fiables en JavaScript: estructura, mocks, tiempo falso, cobertura y qué merece la pena probar.",
      skillId: "javascript",
      level: "avanzado",
      module: "En producción",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "Los tests son la red de seguridad que te permite refactorizar sin miedo y desplegar varias veces al día. En el ecosistema JavaScript de 2026 tienes dos opciones principales para tests unitarios: **Vitest**, rápido, compatible con la API de Jest y con soporte nativo de ESM y TypeScript, y el runner integrado **`node:test`**, sin dependencias, ideal para librerías y servicios Node.",
        },
        { type: "h2", text: "Anatomía de un buen test" },
        {
          type: "p",
          text: "Sigue el patrón **Arrange, Act, Assert**: prepara los datos, ejecuta la unidad y comprueba el resultado. Cada test debe verificar un comportamiento, tener un nombre que lo describa como una frase y ser independiente de los demás: sin estado compartido que dependa del orden de ejecución.",
        },
        {
          type: "code",
          lang: "js",
          code: `// carrito.test.js
import { describe, it, expect } from "vitest";
import { calcularTotal } from "./carrito.js";

describe("calcularTotal", () => {
  it("suma precio por cantidad de cada línea", () => {
    const lineas = [{ precio: 10, cantidad: 2 }, { precio: 5, cantidad: 1 }];
    expect(calcularTotal(lineas)).toBe(25);
  });

  it("aplica el cupón porcentual y redondea a 2 decimales", () => {
    expect(calcularTotal([{ precio: 9.99, cantidad: 3 }], { cupon: 0.15 })).toBe(25.47);
  });

  it("rechaza cantidades negativas", () => {
    expect(() => calcularTotal([{ precio: 1, cantidad: -1 }])).toThrow(RangeError);
  });
});`,
        },
        {
          type: "p",
          text: "Con `node:test` la estructura es casi idéntica: importas `test` y `describe` de `node:test` y `assert` de `node:assert/strict`, y ejecutas `node --test`. Ambos soportan modo watch, filtros por nombre y cobertura (`vitest --coverage`, `node --test --experimental-test-coverage`).",
        },
        { type: "h2", text: "Dobles de prueba con moderación" },
        {
          type: "p",
          text: "Los **mocks** sustituyen dependencias lentas o no deterministas: red, reloj, aleatoriedad. Úsalos en los bordes del sistema, no para cada función interna; si mockeas todo, tus tests comprobarán la implementación en vez del comportamiento y se romperán con cada refactor. Prefiere inyectar dependencias (pasar el cliente HTTP o el reloj como parámetro) frente a mockear módulos enteros.",
        },
        {
          type: "code",
          lang: "js",
          code: `import { vi, it, expect, beforeEach, afterEach } from "vitest";
import { crearSesion } from "./sesion.js";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it("expira la sesión tras 15 minutos de inactividad", () => {
  const alExpirar = vi.fn();
  crearSesion({ alExpirar });

  vi.advanceTimersByTime(14 * 60_000);
  expect(alExpirar).not.toHaveBeenCalled();

  vi.advanceTimersByTime(60_000);
  expect(alExpirar).toHaveBeenCalledOnce();
});`,
          caption: "Tiempo falso: tests de temporizadores instantáneos y deterministas.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los tests asíncronos deben devolver o esperar la promesa. Un `it(\"...\", () => { guardar().then(...) })` sin `await` ni `return` termina antes de que la aserción se ejecute y pasa siempre, aunque el código esté roto.",
        },
        { type: "h2", text: "La pirámide en la práctica" },
        {
          type: "list",
          items: [
            "**Unitarios** (muchos, milisegundos): lógica pura, validaciones, cálculos, reducers.",
            "**Integración** (algunos): tu código con dependencias reales cercanas, como una base de datos en contenedor o un servidor HTTP en memoria con `fetch` real. Para el front, MSW intercepta peticiones a nivel de red.",
            "**End-to-end** (pocos, críticos): flujos completos en un navegador real con Playwright, como registro o pago.",
          ],
        },
        {
          type: "p",
          text: "La cobertura es una herramienta para encontrar código sin probar, no un objetivo. Un 100 % de cobertura con aserciones débiles vale menos que un 70 % que verifica casos borde: listas vacías, valores negativos, unicode, límites de fechas y zonas horarias. Para funciones con muchas entradas posibles, el **testing basado en propiedades** con fast-check genera cientos de casos y encuentra los que no imaginaste.",
        },
        { type: "h2", text: "Tests que dan confianza" },
        {
          type: "p",
          text: "Un test inestable (flaky) es peor que no tener test: enseña al equipo a ignorar los fallos. Las causas habituales son dependencias del reloj real, del orden de ejecución, de la red o de datos compartidos. Elimínalas con tiempo falso, datos creados por cada test y aislamiento. Ejecuta toda la suite en CI en cada pull request y bloquea el merge si falla.",
        },
        {
          type: "p",
          text: "Finalmente, diseña el código para que sea fácil de probar. Las funciones puras que reciben datos y devuelven resultados se prueban sin mocks; la lógica enredada con `fetch`, `Date.now()` y el DOM en la misma función obliga a montar andamiajes enormes. Separar el núcleo de decisión de los efectos (\"functional core, imperative shell\") es la mejora de testabilidad más rentable que puedes hacer, y de paso mejora el diseño.",
        },
      ],
      keyTakeaways: [
        "Vitest y `node:test` cubren los tests unitarios modernos con ESM nativo.",
        "Estructura con Arrange-Act-Assert y un comportamiento por test.",
        "Mockea solo los bordes (red, reloj, azar); prefiere inyectar dependencias.",
        "Espera siempre las promesas en tests asíncronos.",
        "La cobertura orienta, no es la meta; elimina los tests inestables.",
      ],
    },
    {
      slug: "javascript-seguridad-xss-prototype-pollution",
      title: "Seguridad en JavaScript: XSS, prototype pollution y cadena de suministro",
      summary:
        "Protege tu código JavaScript de XSS, prototype pollution, ReDoS y dependencias maliciosas con técnicas concretas y CSP.",
      skillId: "javascript",
      level: "avanzado",
      module: "En producción",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "JavaScript se ejecuta en el navegador de tus usuarios y en tus servidores, y suele depender de cientos de paquetes de terceros. Eso lo convierte en un objetivo atractivo. La buena noticia es que las vulnerabilidades más comunes siguen patrones conocidos y se previenen con hábitos concretos.",
        },
        { type: "h2", text: "XSS: cuando los datos se vuelven código" },
        {
          type: "p",
          text: "El **Cross-Site Scripting** ocurre cuando un dato controlado por un atacante se interpreta como HTML o JavaScript en la página de otra persona. Con eso, el atacante puede leer datos de la sesión, hacer peticiones en nombre de la víctima o modificar la interfaz. Los puntos de entrada peligrosos en el DOM se llaman **sinks**: `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function`, `setTimeout` con string y atributos como `href` con `javascript:`.",
        },
        {
          type: "code",
          lang: "js",
          code: `// ❌ Vulnerable: el comentario puede contener <img src=x onerror=...>
lista.innerHTML += \`<li>\${comentario.texto}</li>\`;

// ✅ Seguro: textContent nunca interpreta HTML
const li = document.createElement("li");
li.textContent = comentario.texto;
lista.append(li);

// ✅ Si de verdad necesitas HTML enriquecido, sanitiza
import DOMPurify from "dompurify";
contenedor.innerHTML = DOMPurify.sanitize(htmlDelEditor);

// ✅ Valida esquemas de URL antes de usarlas en href
const url = new URL(enlaceUsuario, location.origin);
if (!["http:", "https:"].includes(url.protocol)) throw new Error("URL no permitida");`,
        },
        {
          type: "p",
          text: "Los frameworks como React, Vue o Angular escapan por defecto lo que interpolas, pero las vías de escape (`dangerouslySetInnerHTML`, `v-html`, `bypassSecurityTrustHtml`) reabren el problema. Como defensa en profundidad, configura una **Content Security Policy** estricta basada en nonces (`script-src 'nonce-...' 'strict-dynamic'`) y, cuando el navegador lo permita, **Trusted Types** (`require-trusted-types-for 'script'`), que hace que los sinks rechacen strings sin pasar por una política.",
        },
        { type: "h2", text: "Prototype pollution" },
        {
          type: "p",
          text: "Como casi todos los objetos heredan de `Object.prototype`, si un atacante consigue escribir en él, la propiedad aparece en **todos** los objetos de la aplicación. Ocurre típicamente en funciones de merge profundo, clonación o asignación por ruta (`set(obj, \"a.b.c\", valor)`) que reciben JSON del usuario con claves como `__proto__`, `constructor` o `prototype`.",
        },
        {
          type: "code",
          lang: "js",
          code: `function mergeInseguro(destino, origen) {
  for (const clave in origen) {
    if (typeof origen[clave] === "object" && origen[clave] !== null) {
      destino[clave] ??= {};
      mergeInseguro(destino[clave], origen[clave]);
    } else {
      destino[clave] = origen[clave];
    }
  }
  return destino;
}

mergeInseguro({}, JSON.parse('{"__proto__": {"esAdmin": true}}'));
console.log({}.esAdmin); // true 😱 — todos los objetos son "admin"

const PROHIBIDAS = new Set(["__proto__", "constructor", "prototype"]);
function mergeSeguro(destino, origen) {
  for (const clave of Object.keys(origen)) {       // solo propias
    if (PROHIBIDAS.has(clave)) continue;
    const v = origen[clave];
    if (v && typeof v === "object" && !Array.isArray(v)) {
      if (!Object.hasOwn(destino, clave)) destino[clave] = Object.create(null);
      mergeSeguro(destino[clave], v);
    } else {
      destino[clave] = v;
    }
  }
  return destino;
}`,
          caption: "La pollution aparece al copiar claves especiales de datos no confiables.",
        },
        {
          type: "list",
          items: [
            "Filtra `__proto__`, `constructor` y `prototype` en cualquier merge o asignación por ruta.",
            "Usa `Map` u objetos creados con `Object.create(null)` para diccionarios con claves del usuario.",
            "Valida la entrada con un esquema (Zod, Valibot, JSON Schema) que rechace propiedades desconocidas.",
            "Comprueba propiedades con `Object.hasOwn(obj, clave)`, no con `obj[clave]` ni `in`.",
            "En Node puedes ejecutar con `--disable-proto=throw` para bloquear el acceso a `__proto__`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca uses `eval`, `new Function` ni `vm` de Node para \"evaluar\" datos del usuario, ni siquiera fórmulas simples. El módulo `vm` no es un sandbox de seguridad. Para expresiones, escribe un parser o usa una librería diseñada para ello.",
        },
        { type: "h2", text: "ReDoS y otras trampas" },
        {
          type: "p",
          text: "Una expresión regular con cuantificadores anidados como `/^(a+)+$/` puede tardar un tiempo exponencial con ciertas entradas, bloqueando el event loop: es un **ReDoS**. Limita la longitud de la entrada antes de aplicar regex, evita la ambigüedad en los patrones y usa linters como `eslint-plugin-regexp`. Del mismo modo, compara tokens secretos con `crypto.timingSafeEqual` y no con `===`, y genera valores aleatorios de seguridad con `crypto.getRandomValues` o `crypto.randomUUID`, nunca con `Math.random`.",
        },
        { type: "h2", text: "La cadena de suministro" },
        {
          type: "p",
          text: "Cada dependencia es código ajeno que se ejecuta con tus permisos, y los paquetes comprometidos en npm son un ataque real y recurrente. Confirma siempre el lockfile, instala en CI con `npm ci`, revisa avisos con `npm audit` o Dependabot, desactiva los scripts de instalación cuando no los necesites (`--ignore-scripts`) y desconfía de paquetes nuevos con nombres parecidos a otros populares (typosquatting). Antes de añadir una dependencia para diez líneas de código, plantéate escribirlas tú.",
        },
      ],
      keyTakeaways: [
        "Usa `textContent` en lugar de `innerHTML`; sanitiza con DOMPurify si necesitas HTML.",
        "CSP con nonces y Trusted Types son la defensa en profundidad contra XSS.",
        "Bloquea `__proto__`, `constructor` y `prototype` en merges y usa `Map` para claves externas.",
        "Evita `eval`, regex catastróficas y `Math.random` para secretos.",
        "Protege la cadena de suministro: lockfile, `npm ci`, auditorías y pocas dependencias.",
      ],
    },
  ],
};

export default track;
