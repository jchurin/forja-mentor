import type { Lesson } from "../../types";

/** JavaScript (formato guiado): lecciones 9–16. Ver docs/curriculum/javascript.md */
const lessons: Lesson[] = [
  {
    slug: "javascript-map-set-y-colecciones",
    title: "Map, Set y cómo recorrer colecciones",
    summary: "Elimina duplicados con Set, cuenta y agrupa con Map, y recorre cada colección con el bucle correcto: for...of, entries y groupBy.",
    skillId: "javascript",
    level: "principiante",
    minutes: 9,
    module: "Funciones, objetos y colecciones",
    objective: "elegir entre objeto, `Map` y `Set` para guardar datos, y recorrer cada colección con el bucle correcto.",
    blocks: [
      {
        type: "p",
        text: "Te pasan la lista de suscriptores de un newsletter: 20.000 emails, con repetidos y mayúsculas mezcladas. Te piden dos cosas: dejar cada email una sola vez y contar cuántos hay de cada dominio. Con arrays, cada «¿ya lo vi?» recorre la lista entera. Hay herramientas mejores.",
      },
      {
        type: "term",
        term: "Set",
        definition: "una colección de valores sin repetidos. Agregar un valor que ya está no hace nada, y preguntar si algo está es instantáneo.",
      },
      {
        type: "term",
        term: "Map",
        definition: "una colección de pares clave-valor, como un objeto, pero con claves de cualquier tipo, tamaño conocido (`size`) y métodos claros para agregar y buscar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un `Set` es la lista de invitados en la puerta de una fiesta: cada nombre está una vez y el portero mira al instante si estás. Un `Map` es el guardarropa: entregas tu abrigo y te dan un número; con ese número recuperas exactamente tu abrigo.",
      },
      { type: "h2", text: "Set para valores únicos, Map para contar" },
      {
        type: "code",
        lang: "js",
        code: `const emails = ["Ana@forja.dev", "beto@mail.com", "ana@forja.dev "];

const unicos = new Set(emails.map((e) => e.trim().toLowerCase()));
console.log(unicos.size);              // 2
console.log(unicos.has("ana@forja.dev")); // true, al instante

const porDominio = new Map();
for (const email of unicos) {
  const dominio = email.split("@")[1];
  porDominio.set(dominio, (porDominio.get(dominio) ?? 0) + 1);
}
console.log(porDominio.get("forja.dev")); // 1
console.log([...unicos]);              // de vuelta a array`,
      },
      {
        type: "p",
        text: "El `Set` descarta los repetidos al crearse. `has` responde sin recorrer nada. En el `Map`, `get` lee el conteo actual de un dominio (o `undefined` si es nuevo, que `??` convierte en 0) y `set` guarda el nuevo valor. Con `[...unicos]` vuelves a tener un array.",
      },
      {
        type: "check",
        question: "Tienes que verificar, para cada uno de 50.000 pedidos, si su cupón está en una lista de 10.000 cupones válidos. ¿Qué estructura usas para los cupones?",
        options: [
          "Un array y `cupones.includes(codigo)`, porque es lo más simple.",
          "Un `Set` y `cupones.has(codigo)`, porque cada búsqueda es instantánea.",
          "Un objeto con un bucle `for...in` para cada pedido, que recorre los cupones uno por uno.",
        ],
        answer: 1,
        explanation: "`includes` recorre el array en cada búsqueda: 50.000 búsquedas por 10.000 elementos son muchísimas comparaciones. `Set.has` responde en un paso, así que el programa pasa de lento a instantáneo.",
      },
      { type: "h2", text: "Objeto o Map" },
      {
        type: "compare",
        caption: "Los dos guardan clave-valor; elige según el uso",
        columns: ["Objeto literal", "Map"],
        rows: [
          { label: "Ideal para", values: ["Datos con forma fija: un usuario, una config", "Diccionarios que crecen: conteos, cachés"] },
          { label: "Claves", values: ["Solo textos (y symbols)", "Cualquier valor, incluso objetos"] },
          { label: "Tamaño", values: ["`Object.keys(o).length`", "`m.size`"] },
          { label: "Pasar a JSON", values: ["Directo con `JSON.stringify`", "Hay que convertirlo antes"] },
        ],
      },
      { type: "h2", text: "Cómo recorrer cada colección" },
      {
        type: "p",
        text: "`for...of` recorre los valores de cualquier colección que se pueda recorrer: arrays, textos, `Set` y `Map`. En un `Map`, cada vuelta te da un par `[clave, valor]`. Para un objeto común, primero conviértelo con `Object.entries`.",
      },
      {
        type: "term",
        term: "Iterable",
        definition: "cualquier valor que se puede recorrer elemento por elemento con `for...of`, como un array, un texto, un `Set` o un `Map`.",
      },
      {
        type: "code",
        lang: "js",
        code: `for (const [dominio, cantidad] of porDominio) {
  console.log(\`\${dominio}: \${cantidad}\`);
}

const precios = { cafe: 900, pan: 500 };
for (const [producto, precio] of Object.entries(precios)) {
  console.log(producto, precio);
}

const pedidos = [{ estado: "pagado" }, { estado: "pendiente" }, { estado: "pagado" }];
const porEstado = Object.groupBy(pedidos, (p) => p.estado);
// { pagado: [ … 2 pedidos ], pendiente: [ … 1 pedido ] }`,
        caption: "Object.groupBy arma grupos sin escribir el bucle a mano.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No confundas `for...of` con `for...in`. `for...in` recorre los nombres de las propiedades, incluso heredadas, y con arrays te da las posiciones como texto. Usa `for...of` para valores y `Object.entries` para objetos.",
      },
      {
        type: "try",
        prompt: "Tienes una lista de palabras de un buscador: `[\"zapatillas\", \"camiseta\", \"zapatillas\", \"chaqueta\", \"zapatillas\"]`. ¿Cómo obtienes la palabra más buscada? Describe los pasos.",
        answer: "1) Recorre la lista con `for...of` y cuenta en un `Map`: `m.set(p, (m.get(p) ?? 0) + 1)`. 2) Convierte a array con `[...m]`, que da pares `[palabra, cantidad]`. 3) Ordena por cantidad con `toSorted((a, b) => b[1] - a[1])` y toma el primero. Resultado: «zapatillas», con 3.",
      },
      {
        type: "p",
        text: "Existe una variante, `WeakMap`, que solo acepta objetos como clave y no impide que el motor libere esos objetos cuando ya nadie los usa. Sirve para asociar datos extra a objetos que no controlas, como elementos de la página, sin provocar fugas de memoria.",
      },
      {
        type: "check",
        question: "Quieres guardar en caché el resultado de una función según su argumento, que puede ser el número 1 o el texto «1», y no deben mezclarse. ¿Qué te conviene?",
        options: [
          "Un objeto, porque `cache[1]` y `cache[\"1\"]` son claves distintas.",
          "Un `Map`, porque distingue la clave `1` de la clave `\"1\"`.",
          "Un `Set`, porque no guarda repetidos.",
        ],
        answer: 1,
        explanation: "Un objeto convierte todas sus claves en texto, así que `cache[1]` y `cache[\"1\"]` son la misma. El `Map` respeta el tipo de la clave. El `Set` no sirve: guarda valores sueltos, no pares clave-resultado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya usaste muchos métodos, como `map` o `has`, sin preguntarte de dónde salen. No están dentro de tu array ni de tu `Set`: los heredan. En la próxima lección vas a ver cómo funciona esa herencia y el misterioso `this`.",
      },
    ],
    keyTakeaways: [
      "`Set` guarda valores únicos y responde `has` al instante; ideal para eliminar duplicados.",
      "`Map` es un diccionario con claves de cualquier tipo y `size`; ideal para contar y cachear.",
      "Usa objetos para datos con forma fija y `Map` para diccionarios que crecen.",
      "Recorre valores con `for...of`, objetos con `Object.entries` y agrupa con `Object.groupBy`.",
    ],
    practice: ["javascript-memoizar-funcion", "javascript-ranking-de-dominios"],
  },
  {
    slug: "javascript-prototipos-y-this",
    title: "Prototipos y el valor de this",
    summary: "De dónde salen los métodos de tus arrays y objetos, cómo funciona la cadena de prototipos y por qué this se pierde en un callback.",
    skillId: "javascript",
    level: "intermedio",
    minutes: 8,
    module: "Objetos, clases y errores",
    objective: "explicar de dónde salen los métodos de un objeto y arreglar un `this` perdido en un callback.",
    blocks: [
      {
        type: "p",
        text: "Creas un array vacío, `const lista = []`, y ya puedes usar `lista.map`, `lista.filter` y decenas de métodos más. No los escribiste ni aparecen si miras el array. ¿Dónde están? Y otro misterio: un método que funciona perfecto deja de funcionar cuando lo pasas a un botón.",
      },
      {
        type: "term",
        term: "Prototipo",
        definition: "otro objeto al que un objeto está enlazado. Si buscas una propiedad que el objeto no tiene, JavaScript la busca en su prototipo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como preguntar una receta familiar. Si no la sabes, le preguntas a tu madre; si ella no la sabe, a tu abuela. Pero cuando anotas una receta nueva, la escribes en tu propio cuaderno, no en el de tu abuela. Leer sube por la familia; escribir queda en tu objeto.",
      },
      { type: "h2", text: "La cadena de prototipos" },
      {
        type: "diagram",
        caption: "`lista.map` no está en `lista`: JavaScript sube por la cadena hasta encontrarlo en Array.prototype.",
        layout: "flow",
        nodes: [
          { label: "lista", sub: "tus datos: [ ]" },
          { label: "Array.prototype", sub: "map, filter, push…", highlight: true },
          { label: "Object.prototype", sub: "toString, hasOwnProperty…" },
          { label: "null", sub: "fin de la cadena" },
        ],
      },
      {
        type: "term",
        term: "Cadena de prototipos",
        definition: "la fila de objetos enlazados que JavaScript recorre buscando una propiedad, hasta encontrarla o llegar a `null`.",
      },
      {
        type: "code",
        lang: "js",
        code: `const lista = [];
console.log(Object.getPrototypeOf(lista) === Array.prototype); // true
console.log(Object.hasOwn(lista, "map"));  // false: lo hereda

const animal = { hablar() { return "…"; } };
const perro = Object.create(animal);       // perro hereda de animal
perro.nombre = "Toby";
console.log(perro.hablar());               // "…" (lo encontró en animal)
perro.hablar = () => "¡Guau!";             // se escribe en perro
console.log(animal.hablar());              // "…": animal no cambió`,
      },
      {
        type: "p",
        text: "Así se comparten los métodos: viven una sola vez en el prototipo y todos los arrays los usan. `Object.hasOwn` te dice si una propiedad es propia o heredada. Y cuando escribes una propiedad, siempre se crea en el objeto mismo, como pasa con `perro.hablar`.",
      },
      {
        type: "check",
        question: "Haces `const a = Object.create(b)` y después `b.saludar = () => \"hola\"`. ¿Funciona `a.saludar()`?",
        options: [
          "No, porque `saludar` se agregó a `b` después de crear `a`, y `a` copió a `b` en ese momento.",
          "Sí, porque `a` busca en `b` cada vez que lee una propiedad que no tiene.",
          "Solo si se copia el método con `a.saludar = b.saludar`.",
        ],
        answer: 1,
        explanation: "El enlace es en vivo: `a` no guarda una copia de `b`, sino que consulta a `b` en cada lectura. Por eso todo lo que agregues al prototipo aparece en todos los objetos que lo heredan.",
      },
      { type: "h2", text: "this depende de cómo llamas a la función" },
      {
        type: "p",
        text: "Dentro de un método, `this` es el objeto «dueño» de la llamada. Pero no se decide cuando escribes la función: se decide en cada llamada, mirando lo que está antes del punto. Si llamas `carrito.vaciar()`, `this` es `carrito`. Si guardas el método en una variable y lo llamas suelto, no hay nada antes del punto.",
      },
      {
        type: "term",
        term: "this",
        definition: "una palabra especial que, dentro de una función, apunta al objeto con el que se la llamó. Con `obj.metodo()`, `this` es `obj`.",
      },
      {
        type: "code",
        lang: "js",
        code: `const carrito = {
  items: ["pan", "leche"],
  vaciar() { this.items = []; },
};

carrito.vaciar();                 // this = carrito ✔

const suelto = carrito.vaciar;
suelto();                         // TypeError: en modo estricto, this es undefined

boton.addEventListener("click", carrito.vaciar);        // ✘ this es el botón
boton.addEventListener("click", () => carrito.vaciar()); // ✔`,
        caption: "Al pasar el método sin su objeto, se pierde el «antes del punto».",
      },
      {
        type: "p",
        text: "Las funciones flecha no tienen `this` propio: usan el del lugar donde se escribieron. Por eso envolver la llamada en una flecha, `() => carrito.vaciar()`, es la forma más clara de arreglarlo. (El error de `suelto()` aparece en el modo estricto, el modo más exigente que usan los módulos y las clases; en scripts viejos, `this` apunta al objeto global y falla en silencio.) Otra opción es `carrito.vaciar.bind(carrito)`, que crea una copia con el `this` fijo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Al revés también falla: no uses una flecha como método de un objeto si necesitas `this`. En `{ total: 0, sumar: () => this.total++ }`, la flecha no ve el objeto, porque toma el `this` de afuera.",
      },
      {
        type: "try",
        prompt: "Tienes `setTimeout(reloj.avanzar, 1000)` y dentro de `avanzar` se usa `this.segundos++`. Al pasar un segundo, falla. Explica por qué y escribe el arreglo.",
        answer: "`setTimeout` recibe la función sola, sin `reloj` antes del punto, así que al llamarla `this` ya no es `reloj`. El arreglo: `setTimeout(() => reloj.avanzar(), 1000)`. La flecha llama al método con su objeto, como corresponde.",
      },
      {
        type: "check",
        question: "¿Cuál de estas llamadas ejecuta `usuario.saludar` con `this` igual a `usuario`?",
        options: [
          "`const f = usuario.saludar; f();`",
          "`[1].forEach(usuario.saludar);`",
          "`[1].forEach(() => usuario.saludar());`",
        ],
        answer: 2,
        explanation: "En las dos primeras, la función viaja sola y se la llama sin objeto delante. En la tercera, la flecha hace la llamada completa `usuario.saludar()`, así que `this` es `usuario`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Escribir prototipos a mano con `Object.create` es incómodo. Las clases ofrecen una sintaxis más clara sobre el mismo mecanismo, y además permiten tener datos realmente privados. Es lo que viene.",
      },
    ],
    keyTakeaways: [
      "Cada objeto está enlazado a un prototipo; las lecturas suben por la cadena hasta encontrar la propiedad.",
      "Los métodos de arrays viven en `Array.prototype`; escribir una propiedad siempre la crea en el propio objeto.",
      "`this` se decide en cada llamada: es lo que está antes del punto.",
      "Si pasas un método como callback, envuélvelo en una flecha para no perder el `this`.",
    ],
  },
  {
    slug: "javascript-clases-y-campos-privados",
    title: "Clases, herencia y campos privados",
    summary: "Escribe clases que protegen su estado con campos #privados, hereda con extends y super, y decide cuándo conviene componer en lugar de heredar.",
    skillId: "javascript",
    level: "intermedio",
    minutes: 8,
    module: "Objetos, clases y errores",
    objective: "escribir una clase que proteja su estado con campos `#privados` y decidir entre herencia y composición.",
    blocks: [
      {
        type: "p",
        text: "En una billetera virtual, el saldo nunca debe ser negativo. Si el saldo es una propiedad común, cualquier parte del código puede hacer `cuenta.saldo = -5000` por error, y la regla se rompe. Necesitas que el saldo solo cambie a través de operaciones que verifiquen la regla.",
      },
      {
        type: "term",
        term: "Clase",
        definition: "un molde para crear objetos del mismo tipo, con sus datos y sus métodos. Se escribe con `class` y se usa con `new`.",
      },
      {
        type: "term",
        term: "Instancia",
        definition: "cada objeto concreto creado a partir de una clase. `new Cuenta(\"Ana\")` crea una instancia de `Cuenta`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una clase es como el plano de un cajero automático. Cada cajero construido con ese plano es una instancia. El dinero está adentro, detrás de una puerta blindada (el campo privado), y solo sale a través de la pantalla y sus reglas (los métodos).",
      },
      { type: "h2", text: "Una clase con estado protegido" },
      {
        type: "code",
        lang: "js",
        code: `class Cuenta {
  #saldo = 0;                      // privado: solo la clase lo ve
  constructor(titular) {
    this.titular = titular;        // público
  }
  depositar(monto) {
    if (!(monto > 0)) throw new RangeError("El monto debe ser positivo");
    this.#saldo += monto;
  }
  retirar(monto) {
    if (monto > this.#saldo) throw new Error("Saldo insuficiente");
    this.#saldo -= monto;
  }
  get saldo() { return this.#saldo; } // se lee como propiedad
}`,
      },
      {
        type: "p",
        text: "`constructor` se ejecuta al hacer `new Cuenta(\"Ana\")` y prepara la instancia. El campo `#saldo` es privado: fuera de la clase, `cuenta.#saldo` ni siquiera se puede escribir, es un error de sintaxis. El `get saldo()` permite leerlo como `cuenta.saldo`, pero no cambiarlo.",
      },
      {
        type: "term",
        term: "Campo privado",
        definition: "una propiedad cuyo nombre empieza con `#`. Solo el código dentro de la clase puede leerla o cambiarla.",
      },
      {
        type: "check",
        question: "Con la clase de arriba, alguien escribe `cuenta.saldo = 1000000`. ¿Qué pasa?",
        options: [
          "El saldo pasa a ser un millón, porque la propiedad es pública y acepta cualquier número.",
          "El saldo no cambia: `saldo` solo tiene getter, y el valor real vive en `#saldo`, que es privado.",
          "Se crea una segunda cuenta con un millón, separada de la original.",
        ],
        answer: 1,
        explanation: "Sin un `set saldo`, la asignación no cambia nada: en un módulo, que usa el modo estricto (una versión más exigente de JavaScript que convierte fallas silenciosas en errores), lanza un `TypeError` y en scripts viejos se ignora en silencio. La única forma de cambiar `#saldo` es con `depositar` y `retirar`, que verifican la regla.",
      },
      {
        type: "p",
        text: "Por dentro, una clase es el mismo mecanismo de la lección anterior: los métodos quedan en `Cuenta.prototype` y cada instancia los hereda. La clase agrega orden y cosas nuevas, como los campos privados y la obligación de usar `new`.",
      },
      { type: "h2", text: "Heredar con extends, o componer" },
      {
        type: "code",
        lang: "js",
        code: `class CuentaAhorro extends Cuenta {
  constructor(titular, tasa) {
    super(titular);        // llama al constructor de Cuenta: obligatorio
    this.tasa = tasa;
  }
  interesMensual() { return this.saldo * this.tasa / 12; }
}

const c = new CuentaAhorro("Ana", 0.3);
c.depositar(1200);
console.log(c.interesMensual(), c instanceof Cuenta); // 30 true`,
      },
      {
        type: "term",
        term: "Herencia",
        definition: "crear una clase a partir de otra con `extends`: la nueva tiene todo lo de la original y puede agregar o cambiar cosas.",
      },
      {
        type: "p",
        text: "La herencia ata fuerte: cualquier cambio en `Cuenta` afecta a todas sus hijas. Muchas veces es mejor componer: que un objeto reciba a otro y lo use. Una regla práctica: hereda solo si la frase «X es un Y» es verdadera y estable. «Una cuenta de ahorro es una cuenta», sí. «Un pedido es un email», no.",
      },
      {
        type: "compare",
        caption: "Dos formas de reutilizar comportamiento",
        columns: ["Herencia (extends)", "Composición"],
        rows: [
          { label: "Idea", values: ["«Es un»", "«Tiene un» o «usa un»"] },
          { label: "Ejemplo", values: ["`ErrorDePago extends Error`", "`new Pedido({ notificador })`"] },
          { label: "Riesgo", values: ["Jerarquías rígidas difíciles de cambiar", "Un poco más de código para conectar piezas"] },
        ],
      },
      {
        type: "try",
        prompt: "Un `Pedido` tiene que mandar un email al confirmarse. ¿Harías `class Pedido extends Email` o le pasarías un notificador al pedido? Explica en una frase.",
        answer: "Composición: un pedido no «es un» email, sino que «usa» algo que avisa. Por ejemplo, `new Pedido({ notificador })` y adentro `this.notificador.enviar(...)`. Así mañana puedes avisar por WhatsApp sin tocar `Pedido`, y en los tests puedes pasar un notificador falso.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En una clase hija, usar `this` antes de llamar a `super(...)` lanza un error. Y no modifiques prototipos nativos como `Array.prototype` para «agregar métodos»: rompe expectativas de otras librerías y puede chocar con futuras versiones del lenguaje.",
      },
      {
        type: "check",
        question: "Un equipo quiere que todos sus errores de validación tengan un campo `campo` con el nombre del dato inválido. ¿Qué es más razonable?",
        options: [
          "`class ErrorDeValidacion extends Error`, porque es un error con un dato extra.",
          "Agregar `campo` a `Error.prototype` para que lo tengan todos los errores.",
          "Usar objetos literales `{ campo }` en lugar de errores.",
        ],
        answer: 0,
        explanation: "Un error de validación «es un» error: la herencia encaja perfecto y conserva el mensaje y la pila de llamadas. Modificar el prototipo nativo afecta a todo el programa, y un objeto literal pierde lo que hace útil a un error.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La clase `Cuenta` lanzaba errores cuando algo no cumplía las reglas. ¿Qué pasa con esos errores después? ¿Quién los atrapa y qué hace con ellos? Eso es manejo de errores, y es lo que viene.",
      },
    ],
    keyTakeaways: [
      "Una clase es un molde para crear instancias con `new`; por dentro usa prototipos.",
      "Los campos `#privados` solo se pueden tocar desde la clase: protegen las reglas del objeto.",
      "`extends` hereda y `super(...)` llama al constructor de la clase madre.",
      "Hereda solo cuando «X es un Y» es cierto y estable; si no, compón.",
    ],
  },
  {
    slug: "javascript-manejo-de-errores",
    title: "Manejo de errores",
    summary: "Lanza errores útiles con causa, crea tus propios tipos de error y captura solo lo que sabes manejar, sin catch vacíos que esconden problemas.",
    skillId: "javascript",
    level: "intermedio",
    minutes: 8,
    module: "Objetos, clases y errores",
    objective: "lanzar errores útiles con causa, crear tus propios tipos de error y capturar solo lo que sabes manejar.",
    blocks: [
      {
        type: "p",
        text: "Una persona intenta pagar y la pantalla queda en blanco. En los registros solo dice «Error». No sabes si falló la tarjeta, la red o tu código. Cuando los errores no dicen qué pasó ni dónde, cada falla se convierte en horas de búsqueda.",
      },
      {
        type: "term",
        term: "Excepción",
        definition: "un error que interrumpe el código en curso y sube por las funciones que lo llamaron hasta que alguien lo atrapa. Si nadie lo atrapa, el programa falla.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Lanzar un error es como activar una alarma de incendio: el trabajo se detiene y el aviso sube piso por piso hasta llegar a alguien preparado para actuar. Un `catch` vacío es desconectar la alarma: el fuego sigue, pero nadie se entera.",
      },
      { type: "h2", text: "Lanzar y atrapar" },
      {
        type: "code",
        lang: "js",
        code: `function leerCantidad(texto) {
  const n = Number(texto);
  if (!Number.isInteger(n) || n < 1) {
    throw new RangeError(\`Cantidad inválida: "\${texto}"\`);
  }
  return n;
}
try {
  const cantidad = leerCantidad("-3");
  console.log("Comprando", cantidad);   // no se ejecuta
} catch (error) {
  console.log(error.name, error.message); // RangeError Cantidad inválida: "-3"
} finally {
  console.log("Se ejecuta siempre: ideal para limpiar");
}`,
      },
      {
        type: "p",
        text: "`throw` lanza el error y corta la función ahí mismo. `try` marca el código que puede fallar; si algo dentro lanza, salta a `catch`, que recibe el error. `finally` corre siempre, falle o no, y sirve para cerrar cosas como un indicador de «cargando».",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Lanza siempre objetos `Error` (o subclases), nunca textos sueltos como `throw \"falló\"`. Un `Error` guarda la pila de llamadas, que dice en qué archivo y línea ocurrió. Sin eso, depurar es adivinar.",
      },
      {
        type: "term",
        term: "Pila de llamadas (stack trace)",
        definition: "la lista de funciones que se estaban ejecutando cuando ocurrió el error, con archivo y línea. Viene en `error.stack`.",
      },
      {
        type: "check",
        question: "Un compañero escribe `try { guardar(); } catch (e) {}` «para que no se rompa la app». ¿Cuál es el problema?",
        options: [
          "Ninguno: así la app nunca falla, y si algo sale mal la persona puede volver a intentarlo.",
          "Que si `guardar` falla, nadie se entera: la persona cree que se guardó y el error desaparece.",
          "Que `catch` necesita un `finally` para funcionar, y sin él el error vuelve a lanzarse igual.",
        ],
        answer: 1,
        explanation: "Un `catch` vacío no arregla el error: lo esconde. Si no puedes manejarlo, déjalo subir; si lo atrapas, al menos regístralo y avisa a la persona.",
      },
      { type: "h2", text: "Tus propios errores, con causa" },
      {
        type: "code",
        lang: "js",
        code: `class ErrorDePago extends Error {
  constructor(mensaje, opciones) {
    super(mensaje, opciones);
    this.name = "ErrorDePago";
  }
}

async function cobrar(pedido) {
  try {
    return await pasarela.cobrar(pedido.total);
  } catch (error) {
    throw new ErrorDePago(\`No se pudo cobrar el pedido \${pedido.id}\`, { cause: error });
  }
}`,
        caption: "La opción cause guarda el error original dentro del nuevo.",
      },
      {
        type: "p",
        text: "Crear una subclase de `Error` te permite distinguir tipos de falla. La opción `{ cause: error }` agrega contexto sin perder el error original: el mensaje dice qué pedido falló y `error.cause` conserva qué respondió la pasarela. Los `await` los verás en el módulo de asincronía; aquí basta saber que el error se atrapa igual.",
      },
      {
        type: "term",
        term: "Causa (cause)",
        definition: "el error original que guardas dentro de uno nuevo, para agregar contexto sin perder la información de lo que falló primero.",
      },
      { type: "h2", text: "Atrapa solo lo que sabes manejar" },
      {
        type: "code",
        lang: "js",
        code: `try {
  await cobrar(pedido);
} catch (error) {
  if (error instanceof ErrorDePago) {
    mostrarAviso("No pudimos cobrar. Prueba con otra tarjeta.");
  } else {
    throw error; // no sé qué es: que lo maneje alguien de más arriba
  }
}`,
      },
      {
        type: "try",
        prompt: "Tu función lee la configuración de la app de un texto JSON con `JSON.parse`. Si el texto está mal formado, ¿qué harías: devolver una configuración por defecto, o lanzar un error con causa? Piensa en qué caso conviene cada uno.",
        answer: "Depende de si la app puede funcionar sin esa configuración. Si es una preferencia opcional (por ejemplo, el tema de colores), usar valores por defecto y registrar el problema es razonable. Si es algo crítico, como la dirección de la API, conviene lanzar `new Error(\"Configuración inválida\", { cause: error })`: mejor fallar al arrancar con un mensaje claro que funcionar mal.",
      },
      {
        type: "check",
        question: "En el `catch` de arriba, llega un `TypeError` porque `pedido` era `undefined`. ¿Qué pasa?",
        options: [
          "Se muestra el aviso de «Prueba con otra tarjeta», porque el `catch` atrapa cualquier error.",
          "Se vuelve a lanzar, porque no es un `ErrorDePago` y este código no sabe manejarlo.",
          "Se ignora en silencio, porque ya hay un `catch`.",
        ],
        answer: 1,
        explanation: "El `instanceof` separa lo que este código entiende de lo que no. Un `TypeError` es un error de programación, no un problema de la tarjeta: mostrar «prueba con otra tarjeta» confundiría a la persona y escondería el error real.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Cobrar, guardar, consultar una API: casi todo lo que falla de verdad tarda en responder. Para entender cómo JavaScript espera sin congelarse, primero hay que conocer el event loop, el corazón de la asincronía.",
      },
    ],
    keyTakeaways: [
      "`throw` corta la ejecución; `try/catch` atrapa el error y `finally` corre siempre.",
      "Lanza siempre objetos `Error`: guardan la pila de llamadas.",
      "Crea subclases de `Error` para distinguir fallas y usa `{ cause }` para no perder el error original.",
      "Atrapa solo lo que sabes manejar y relanza el resto; nunca dejes un `catch` vacío.",
    ],
  },
  {
    slug: "javascript-event-loop",
    title: "El event loop: un solo hilo que no se bloquea",
    summary: "Cómo JavaScript hace muchas cosas a la vez con un solo hilo: la pila de llamadas, las microtareas, las macrotareas y por qué una cuenta larga congela la página.",
    skillId: "javascript",
    level: "intermedio",
    minutes: 8,
    module: "Asincronía",
    objective: "predecir el orden en que se ejecutan código normal, promesas y temporizadores, y explicar por qué un cálculo largo congela la página.",
    blocks: [
      {
        type: "p",
        text: "Tocas «Exportar reporte» y la página se congela: no puedes hacer scroll, los botones no responden y el navegador pregunta si quieres cerrar la pestaña. Sin embargo, la misma página puede esperar una respuesta del servidor durante varios segundos sin congelarse. ¿Por qué una cosa bloquea y la otra no?",
      },
      {
        type: "term",
        term: "Hilo",
        definition: "una línea de trabajo que ejecuta instrucciones de a una. JavaScript ejecuta tu código en un solo hilo: nunca corre dos partes de tu código al mismo tiempo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina una cafetería con una sola persona en la caja. Toma tu pedido, lo pasa a la cocina y atiende al siguiente sin esperar a que el café esté listo. Cuando la cocina termina, te llama. Pero si esa persona se pone a contar monedas durante diez minutos, la fila entera se detiene.",
      },
      { type: "h2", text: "La pila, las colas y el bucle" },
      {
        type: "p",
        text: "Tu código corre en la pila de llamadas. Las cosas que tardan, como un temporizador o un pedido de red, no las hace JavaScript: las delega al navegador o a Node, que trabajan aparte. Cuando terminan, dejan un aviso en una cola. El event loop mira las colas y, cuando la pila queda vacía, ejecuta el siguiente aviso.",
      },
      {
        type: "term",
        term: "Event loop",
        definition: "el mecanismo que, cada vez que tu código termina, toma la siguiente tarea pendiente de las colas y la ejecuta.",
      },
      {
        type: "diagram",
        caption: "Una vuelta del event loop: primero se vacían todas las microtareas, después entra una sola macrotarea.",
        layout: "flow",
        nodes: [
          { label: "Código actual", sub: "hasta vaciar la pila" },
          { label: "Microtareas", sub: "todas: promesas", highlight: true },
          { label: "Pintar pantalla", sub: "en el navegador, si toca" },
          { label: "Una macrotarea", sub: "timer, clic, mensaje" },
        ],
      },
      {
        type: "term",
        term: "Microtarea y macrotarea",
        definition: "dos colas de pendientes. Las microtareas (lo que sigue a una promesa) tienen prioridad y se vacían enteras; las macrotareas (temporizadores, clics) entran de a una.",
      },
      {
        type: "code",
        lang: "js",
        code: `console.log("1: código normal");

setTimeout(() => console.log("4: macrotarea"), 0);

Promise.resolve().then(() => console.log("3: microtarea"));

console.log("2: código normal");
// Se imprime: 1, 2, 3, 4`,
        caption: "Un setTimeout de 0 no corre «ya»: espera a que termine el código y las microtareas.",
      },
      {
        type: "p",
        text: "Primero corre todo el código normal: 1 y 2. Cuando la pila se vacía, se ejecutan todas las microtareas: 3. Recién después entra la macrotarea del temporizador: 4. El 0 de `setTimeout` significa «lo antes posible», no «ahora».",
      },
      {
        type: "check",
        question: "Agregas `Promise.resolve().then(() => console.log(\"5\"))` al final del ejemplo, después del «2». ¿Dónde aparece el 5?",
        options: [
          "Al final, después del 4, porque se agregó al final del código y espera a que termine todo.",
          "Entre el 3 y el 4, porque es otra microtarea y las microtareas van antes que los temporizadores.",
          "Antes del 2, porque `Promise.resolve()` ya está resuelta y su `.then` corre en el acto.",
        ],
        answer: 1,
        explanation: "Las dos promesas dejan microtareas, que se ejecutan en orden apenas termina el código normal: 3 y después 5. El temporizador es una macrotarea y espera a que la cola de microtareas quede vacía.",
      },
      { type: "h2", text: "Por qué un cálculo largo congela todo" },
      {
        type: "p",
        text: "Mientras tu código está corriendo, el event loop no puede hacer nada más: ni procesar un clic, ni pintar la pantalla. Esperar una respuesta de red no bloquea, porque la espera la hace el navegador. Pero recorrer un millón de filas en un bucle sí bloquea, porque ese trabajo lo hace tu único hilo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Hacer un bucle `while` que espere «hasta que pase un segundo» congela la página ese segundo entero. Para esperar, usa temporizadores o promesas. Y si tienes un cálculo pesado de verdad, divídelo en partes o muévelo a un Web Worker, que corre en otro hilo.",
      },
      {
        type: "try",
        prompt: "Una app debe procesar 200.000 filas de un CSV en el navegador y mostrar una barra de progreso. ¿Por qué la barra no avanza si procesas todo en un solo bucle? ¿Qué cambiarías?",
        answer: "Mientras el bucle corre, el navegador no puede repintar, así que la barra salta de 0 a 100 al final (o la página se congela). Puedes procesar por tandas de, por ejemplo, 5.000 filas y ceder el turno entre tanda y tanda con `await new Promise((r) => setTimeout(r, 0))`, para que el navegador pinte. Para trabajos muy pesados, lo mejor es un Web Worker.",
      },
      {
        type: "check",
        question: "¿Cuál de estas tareas congela la interfaz mientras ocurre?",
        options: [
          "Esperar 3 segundos la respuesta de un `fetch` a una API lenta.",
          "Un `setTimeout` de 5 segundos para mostrar un aviso de bienvenida.",
          "Ordenar en un bucle propio una lista de 5 millones de productos.",
        ],
        answer: 2,
        explanation: "Las esperas de red y de temporizador las hace el entorno, no tu hilo: mientras tanto, la página sigue respondiendo. Ordenar millones de elementos es trabajo de tu propio código, y ocupa el único hilo hasta terminar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Viste que las promesas generan microtareas. Pero ¿qué es exactamente una promesa? En la próxima lección vas a usarlas para pedir datos a una API con `fetch` y manejar lo que llega después.",
      },
    ],
    keyTakeaways: [
      "JavaScript ejecuta tu código en un solo hilo; las esperas de red y temporizadores las hace el entorno.",
      "El event loop ejecuta pendientes cuando la pila se vacía: primero todas las microtareas, luego una macrotarea.",
      "Las promesas van antes que un `setTimeout(…, 0)`.",
      "Un cálculo largo bloquea clics y repintado: divídelo o llévalo a un Web Worker.",
    ],
  },
  {
    slug: "javascript-promesas",
    title: "Promesas: valores que llegan después",
    summary: "Pide datos a una API con fetch, encadena then, catch y finally, y aprende por qué un 404 no hace fallar la promesa.",
    skillId: "javascript",
    level: "intermedio",
    minutes: 8,
    module: "Asincronía",
    objective: "consumir una petición con `fetch` usando promesas, manejar sus errores y detectar una respuesta 404 que no hace fallar la promesa.",
    blocks: [
      {
        type: "p",
        text: "Tu app muestra el clima. Pides los datos a una API y la respuesta tarda medio segundo. No puedes escribir `const clima = pedirClima()` y usarlo en la línea siguiente, porque el dato todavía no existe. Y tampoco puedes congelar la página esperando. Necesitas una forma de decir «cuando llegue, haz esto».",
      },
      {
        type: "term",
        term: "Asíncrono",
        definition: "algo que empieza ahora y termina más tarde, mientras tu programa sigue con otras cosas. Lo contrario, síncrono, termina antes de pasar a la línea siguiente.",
      },
      {
        type: "term",
        term: "Promesa",
        definition: "un objeto que representa un resultado que todavía no llegó. Empieza pendiente y termina cumplida (con un valor) o rechazada (con un error).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es el aparato que vibra en un patio de comidas. Pagas, te lo dan, y te vas a sentar. Cuando vibra, o tu comida está lista o te avisan que se acabó. Una vez que vibró, no vuelve a cambiar. La promesa es ese aparato: no es la comida, es el aviso de que llegará o fallará.",
      },
      { type: "h2", text: "Los tres estados" },
      {
        type: "diagram",
        caption: "Una promesa empieza pendiente y termina una sola vez: o se cumple, o se rechaza. Después ya no cambia.",
        layout: "flow",
        nodes: [
          { label: "Pendiente", sub: "esperando", highlight: true },
          { label: "Cumplida", sub: "llegó el valor → then" },
          { label: "Rechazada", sub: "falló → catch" },
        ],
      },
      { type: "h2", text: "Pedir datos con fetch" },
      {
        type: "code",
        lang: "js",
        code: `mostrarCargando(true);

fetch("https://api.ejemplo.com/clima?ciudad=lima")
  .then((respuesta) => {
    if (!respuesta.ok) throw new Error(\`HTTP \${respuesta.status}\`);
    return respuesta.json();       // otra promesa: leer el cuerpo
  })
  .then((datos) => mostrarClima(datos.temperatura))
  .catch((error) => mostrarAviso("No pudimos cargar el clima"))
  .finally(() => mostrarCargando(false));

console.log("Esto se imprime antes de que llegue el clima");`,
      },
      {
        type: "p",
        text: "`fetch` devuelve una promesa al instante. Cada `.then` recibe el resultado del paso anterior; si devuelves otra promesa, como `respuesta.json()`, el siguiente `.then` espera a que se cumpla. Si cualquier paso lanza un error, se saltan los `.then` restantes y se ejecuta `.catch`. `.finally` corre en ambos casos.",
      },
      {
        type: "term",
        term: "fetch",
        definition: "la función del navegador (y de Node) para hacer pedidos HTTP. Devuelve una promesa con la respuesta del servidor.",
      },
      {
        type: "check",
        question: "En el ejemplo, la última línea es un `console.log`. ¿Cuándo se ejecuta respecto de `mostrarClima`?",
        options: [
          "Después, porque está escrita al final y JavaScript ejecuta las líneas en orden, esperando a que termine cada una.",
          "Antes: `fetch` no espera, devuelve la promesa y el código sigue; los `.then` corren cuando llega la respuesta.",
          "Nunca, porque `fetch` detiene el programa hasta que llega la respuesta y después termina.",
        ],
        answer: 1,
        explanation: "`fetch` arranca el pedido y devuelve la promesa en el acto. El código sigue de largo y el `console.log` corre enseguida. Los `.then` se ejecutan más tarde, como microtareas, cuando la respuesta ya llegó.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`fetch` solo rechaza si no hubo respuesta (sin internet, servidor caído, pedido cancelado). Un 404 o un 500 sí son respuestas, así que la promesa se cumple. Por eso hay que revisar `respuesta.ok` y lanzar un error a mano, como en el ejemplo.",
      },
      {
        type: "try",
        prompt: "Si quitas la línea `if (!respuesta.ok) throw …` y la ciudad no existe, la API responde 404 con un cuerpo `{ \"error\": \"no encontrada\" }`. ¿Qué ve la persona en pantalla?",
        answer: "La promesa se cumple igual, `respuesta.json()` lee el cuerpo de error y `mostrarClima` recibe `datos.temperatura`, que es `undefined`. La persona ve «undefined °C» o una pantalla rota, y el `.catch` nunca se entera. Revisar `respuesta.ok` convierte ese 404 en un rechazo que sí llega al `.catch`.",
      },
      {
        type: "check",
        question: "Un `.then` lanza un error y la cadena no tiene `.catch`. ¿Qué pasa?",
        options: [
          "Nada: las promesas ignoran los errores que no se atrapan, y la cadena simplemente termina.",
          "Queda un rechazo sin manejar: el navegador lo muestra en la consola y Node puede terminar el proceso.",
          "El error se convierte en `undefined` y sigue la cadena hasta el siguiente `.then`.",
        ],
        answer: 1,
        explanation: "Un rechazo que nadie atrapa se reporta como «unhandled rejection». En Node, por defecto, termina el proceso. Toda cadena de promesas necesita un manejo de errores en algún punto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las cadenas de `.then` funcionan, pero con varios pasos se vuelven difíciles de leer. `async` y `await` permiten escribir lo mismo como si fuera código normal, línea por línea, y lanzar varios pedidos a la vez.",
      },
    ],
    keyTakeaways: [
      "Una promesa representa un resultado futuro: pendiente, y después cumplida o rechazada una sola vez.",
      "`.then` encadena pasos, `.catch` atrapa cualquier error de la cadena y `.finally` corre siempre.",
      "`fetch` no rechaza ante un 404 o 500: revisa `respuesta.ok`.",
      "Toda cadena de promesas necesita un manejo de errores.",
    ],
  },
  {
    slug: "javascript-async-await-y-paralelismo",
    title: "async/await y tareas en paralelo",
    summary: "Escribe código asíncrono que se lee de arriba abajo con async y await, y lanza pedidos independientes a la vez con Promise.all y compañía.",
    skillId: "javascript",
    level: "intermedio",
    minutes: 9,
    module: "Asincronía",
    objective: "reescribir promesas con `async`/`await` y lanzar pedidos independientes en paralelo con el combinador adecuado.",
    blocks: [
      {
        type: "p",
        text: "El panel de inicio de una app bancaria carga tres cosas: tu perfil, tus movimientos y tus avisos. Cada pedido tarda un segundo. El panel tarda tres segundos en aparecer, porque se piden uno detrás del otro. Ninguno depende de los demás. ¿Por qué esperar?",
      },
      {
        type: "term",
        term: "async / await",
        definition: "palabras que permiten esperar una promesa como si fuera código normal. `await` pausa la función `async` hasta que la promesa termina.",
      },
      { type: "h2", text: "La misma lógica, de arriba abajo" },
      {
        type: "code",
        lang: "js",
        code: `async function cargarClima(ciudad) {
  try {
    const respuesta = await fetch(\`/api/clima?ciudad=\${ciudad}\`);
    if (!respuesta.ok) throw new Error(\`HTTP \${respuesta.status}\`);
    const datos = await respuesta.json();
    return datos.temperatura;
  } catch (error) {
    throw new Error(\`No se pudo cargar el clima de \${ciudad}\`, { cause: error });
  }
}

const temperatura = await cargarClima("lima"); // en un módulo o dentro de otra async`,
      },
      {
        type: "p",
        text: "Es lo mismo que la cadena de `.then` de la lección anterior, pero se lee como una receta. `await` pausa solo esta función, no la página: mientras espera, el event loop sigue atendiendo clics. Los errores se atrapan con el `try/catch` de siempre. Y una función `async` siempre devuelve una promesa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "`await` es como poner una olla al fuego y quedarte mirándola. Funciona, pero si tienes que hervir pasta, hacer salsa y calentar pan, mirar cada olla hasta que termine para recién empezar la siguiente es perder tiempo. Lo sensato es encender los tres fuegos a la vez y esperar a que estén todas.",
      },
      {
        type: "check",
        question: "Llamas `const t = cargarClima(\"lima\")` sin `await` y haces `console.log(t)`. ¿Qué ves?",
        options: [
          "La temperatura de Lima, porque la función ya hizo el `fetch` adentro.",
          "Una promesa pendiente, porque una función `async` siempre devuelve una promesa.",
          "Un error, porque una función `async` no se puede llamar sin poner `await` delante.",
        ],
        answer: 1,
        explanation: "Sin `await` obtienes la promesa, no su resultado. Es un error muy común: el código no falla, pero muestra `Promise { <pending> }` o usa un objeto promesa como si fuera un número.",
      },
      { type: "h2", text: "En paralelo con Promise.all" },
      {
        type: "code",
        lang: "js",
        code: `// En serie: unos 3 segundos
const perfil = await pedir("/api/perfil");
const movimientos = await pedir("/api/movimientos");
const avisos = await pedir("/api/avisos");

// En paralelo: unos 1 segundo (lo que tarde el más lento)
const [perfil2, movimientos2, avisos2] = await Promise.all([
  pedir("/api/perfil"),
  pedir("/api/movimientos"),
  pedir("/api/avisos"),
]);`,
        caption: "pedir(url) es una función async que hace el fetch y devuelve el JSON. Promise.all espera a todas las promesas ya lanzadas.",
      },
      {
        type: "p",
        text: "En la versión en paralelo, los tres pedidos arrancan juntos, porque se crean antes del `await`. `Promise.all` espera a que se cumplan todos y devuelve sus resultados en el mismo orden. Si uno falla, `Promise.all` rechaza enseguida con ese error.",
      },
      {
        type: "term",
        term: "Combinador de promesas",
        definition: "una función como `Promise.all` que recibe varias promesas y devuelve una sola, según una regla: esperar a todas, a la primera, etc.",
      },
      {
        type: "compare",
        caption: "Elige el combinador según qué necesitas cuando algo falla",
        columns: ["Espera a…", "Si una falla…"],
        rows: [
          { label: "`Promise.all`", values: ["Todas", "Rechaza enseguida"] },
          { label: "`Promise.allSettled`", values: ["Todas, terminen como terminen", "Te dice cuál falló y cuál no"] },
          { label: "`Promise.any`", values: ["La primera que se cumpla", "La ignora, salvo que fallen todas"] },
          { label: "`Promise.race`", values: ["La primera que termine", "Si esa falla, rechaza"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "`await` dentro de `forEach` no espera: `forEach` ignora las promesas que devuelve su callback y sigue de largo. Para ir de a uno usa `for...of` con `await`; para todos a la vez, `await Promise.all(lista.map(...))`.",
      },
      {
        type: "try",
        prompt: "Un panel muestra 6 widgets independientes: ventas, stock, clima, noticias, agenda y chat. Si el de noticias falla, los otros cinco deben mostrarse igual. ¿Qué combinador usas y cómo distingues los que fallaron?",
        answer: "`Promise.allSettled`, porque espera a todos sin cortar ante el primer error. Devuelve una lista de objetos con `status`: los `\"fulfilled\"` traen `value` y los `\"rejected\"` traen `reason`. Muestras los cumplidos y, para los rechazados, un aviso de «no disponible». Con `Promise.all`, la falla de noticias tiraría el panel entero.",
      },
      {
        type: "check",
        question: "Tienes que guardar 10 fotos en un servidor que acepta una sola subida a la vez, en orden. ¿Qué código usas?",
        options: [
          "`fotos.forEach(async (f) => await subir(f))`",
          "`await Promise.all(fotos.map(subir))`",
          "`for (const f of fotos) { await subir(f); }`",
        ],
        answer: 2,
        explanation: "`for...of` con `await` espera a que termine cada subida antes de empezar la siguiente. `Promise.all` las lanza todas juntas, y `forEach` no espera nada: las lanza todas y además no te deja saber cuándo terminan.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya lanzas pedidos en paralelo. Pero ¿qué pasa si un pedido nunca responde, o si la persona cambia de pantalla y el resultado ya no sirve? En la próxima lección vas a poner límites de tiempo y cancelar pedidos.",
      },
    ],
    keyTakeaways: [
      "`await` pausa solo la función `async`; la página sigue respondiendo.",
      "Una función `async` siempre devuelve una promesa: sin `await` no tienes el resultado.",
      "Lanza las tareas independientes juntas y espéralas con `Promise.all` o `Promise.allSettled`.",
      "No uses `await` dentro de `forEach`; usa `for...of` en serie o `Promise.all` en paralelo.",
    ],
  },
  {
    slug: "javascript-errores-asincronos-y-cancelacion",
    title: "Errores asíncronos y cancelación",
    summary: "Cancela pedidos que ya no sirven con AbortController, ponles tiempo límite con AbortSignal.timeout y no dejes rechazos sin manejar.",
    skillId: "javascript",
    level: "intermedio",
    minutes: 8,
    module: "Asincronía",
    objective: "cancelar pedidos que ya no sirven con `AbortController`, ponerles un tiempo límite y no dejar rechazos sin manejar.",
    blocks: [
      {
        type: "p",
        text: "Un buscador de productos pide resultados con cada letra. La persona escribe «zapa» rápido: salen cuatro pedidos. El de «z» es el más lento y llega último, así que la pantalla termina mostrando resultados de «z» aunque buscaste «zapa». Y si el servidor nunca responde, el indicador de carga gira para siempre.",
      },
      {
        type: "term",
        term: "AbortController",
        definition: "un objeto que sirve para cancelar operaciones en curso. Tiene una `signal` que le pasas a la operación y un método `abort()` para cancelarla.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como pedir un taxi por app y poder cancelarlo. Si cambias de planes, tocas «cancelar» y el conductor deja de venir. Sin esa opción, el taxi llega igual, aunque ya no lo necesites, y además tienes que pagarlo.",
      },
      { type: "h2", text: "Cancelar el pedido anterior" },
      {
        type: "code",
        lang: "js",
        code: `let controlador = null;

async function buscar(texto) {
  controlador?.abort();                 // cancela la búsqueda anterior
  controlador = new AbortController();
  try {
    const r = await fetch(\`/api/buscar?q=\${encodeURIComponent(texto)}\`, {
      signal: controlador.signal,
    });
    mostrarResultados(await r.json());
  } catch (error) {
    if (error.name === "AbortError") return; // la cancelamos nosotros: no es una falla
    mostrarAviso("No pudimos buscar");
  }
}`,
      },
      {
        type: "p",
        text: "Cada búsqueda nueva cancela la anterior con `abort()`. El `fetch` cancelado rechaza con un error llamado `AbortError`, que el `catch` reconoce y descarta en silencio, porque no es un problema: fue a propósito. Así solo se muestra la última búsqueda.",
      },
      {
        type: "term",
        term: "Signal",
        definition: "la «antena» de un `AbortController`: se la pasas a `fetch` u otra operación, y cuando llamas a `abort()`, la operación se entera y se detiene.",
      },
      {
        type: "check",
        question: "En el código, ¿por qué el `catch` hace `return` sin mostrar aviso cuando el error es `AbortError`?",
        options: [
          "Porque `AbortError` significa que el servidor se cayó, y ese aviso ya lo muestra el navegador.",
          "Porque la cancelación la pidió el propio código al empezar otra búsqueda: no hay nada que avisar.",
          "Porque `fetch` no puede lanzar otros errores.",
        ],
        answer: 1,
        explanation: "Cancelar es una decisión del programa, no una falla. Si mostraras «No pudimos buscar» cada vez que la persona escribe una letra, la pantalla se llenaría de avisos falsos.",
      },
      { type: "h2", text: "Un límite de tiempo" },
      {
        type: "code",
        lang: "js",
        code: `try {
  const r = await fetch("/api/reporte", {
    signal: AbortSignal.timeout(5000),  // máximo 5 segundos
  });
  console.log(await r.json());
} catch (error) {
  if (error.name === "TimeoutError") mostrarAviso("El servidor tarda demasiado");
  else throw error;
}

// Las dos cosas a la vez: cancelación del usuario o tiempo límite
const signal = AbortSignal.any([controlador.signal, AbortSignal.timeout(5000)]);`,
      },
      {
        type: "p",
        text: "`AbortSignal.timeout(5000)` crea una señal que se cancela sola a los 5 segundos; el `fetch` rechaza con `TimeoutError`. `AbortSignal.any` combina varias señales: la operación se detiene con la primera que se active. Ambas funcionan en los navegadores actuales y en Node.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un `fetch` sin límite de tiempo puede quedar esperando muchísimo si el servidor no responde. En código de servidor eso acumula conexiones colgadas. Ponle un tiempo límite a todo pedido a un servicio externo.",
      },
      { type: "h2", text: "Ningún rechazo sin dueño" },
      {
        type: "p",
        text: "Una promesa rechazada que nadie atrapa es un «unhandled rejection». En el navegador aparece en la consola; en Node, por defecto, termina el proceso. Pasa sobre todo cuando lanzas una función `async` sin `await` ni `.catch`, por ejemplo en un manejador de clic.",
      },
      {
        type: "term",
        term: "Unhandled rejection",
        definition: "una promesa rechazada sin ningún `catch` que la maneje. Es un error que se pierde o que tumba el proceso.",
      },
      {
        type: "try",
        prompt: "Tienes `boton.addEventListener(\"click\", () => guardar())`, donde `guardar` es `async` y puede fallar. ¿Dónde está el riesgo y cómo lo arreglas?",
        answer: "Nadie espera la promesa de `guardar()`, así que si falla queda un rechazo sin manejar y la persona no se entera. Arreglo: `boton.addEventListener(\"click\", async () => { try { await guardar(); } catch (e) { mostrarAviso(\"No se guardó\"); registrar(e); } })`. Cada promesa lanzada necesita a alguien que maneje su error.",
      },
      {
        type: "check",
        question: "Una app de mapas pide datos al mover el mapa. La persona lo mueve 10 veces en 2 segundos. ¿Qué conviene?",
        options: [
          "Esperar a que terminen los 10 pedidos y mostrar el último que llegue.",
          "Cancelar con `AbortController` el pedido anterior cada vez que empieza uno nuevo.",
          "Lanzarlos todos con `Promise.all` para que terminen juntos y mostrar el resultado completo.",
        ],
        answer: 1,
        explanation: "Solo importa el último movimiento. Cancelar los anteriores ahorra red y servidor, y evita que una respuesta vieja que llega tarde pise a la nueva.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con lo que sabes, tu programa ya tiene varias piezas: utilidades, errores propios, funciones de red. Meter todo en un solo archivo se vuelve inmanejable. En el próximo módulo vas a dividirlo en módulos con `import` y `export`.",
      },
    ],
    keyTakeaways: [
      "`AbortController` cancela operaciones: pasas su `signal` y llamas a `abort()`.",
      "Una cancelación propia (`AbortError`) no es una falla: no la muestres como error.",
      "Pon tiempo límite con `AbortSignal.timeout` y combina señales con `AbortSignal.any`.",
      "Toda promesa lanzada necesita un `await` o un `.catch`: los rechazos sin manejar pierden errores o tumban Node.",
    ],
  },
];

export default lessons;
