import type { Lesson } from "../../types";

/** JavaScript (formato guiado): lecciones 1–8. Ver docs/curriculum/javascript.md */
const lessons: Lesson[] = [
  {
    slug: "javascript-que-es-y-donde-corre",
    title: "Qué es JavaScript y dónde corre",
    summary: "Qué hace JavaScript en una página y en un servidor, qué es un motor y cómo ejecutar tus primeras líneas en la consola y con Node.",
    skillId: "javascript",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué hace JavaScript en una página y en un servidor, y ejecutar tus primeras líneas en la consola del navegador y con Node.",
    blocks: [
      {
        type: "p",
        text: "Abres una tienda online, tocas el corazón de «me gusta» y se pone rojo al instante, sin que la página se recargue. Escribes en el buscador y aparecen sugerencias mientras tecleas. Nada de eso lo hace el HTML: lo hace un programa pequeño que tu navegador descargó junto con la página.",
      },
      {
        type: "term",
        term: "JavaScript",
        definition: "el lenguaje de programación que entienden todos los navegadores. Sirve para que una página reaccione a lo que haces, y también para programar servidores.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una casa. El HTML son las paredes y las habitaciones, el CSS es la pintura y los muebles, y JavaScript es la instalación eléctrica: lo que hace que al tocar un interruptor pase algo. Una casa sin electricidad se puede mirar, pero no se puede usar.",
      },
      { type: "h2", text: "Quién ejecuta tu código: el motor" },
      {
        type: "p",
        text: "Tu computadora no entiende JavaScript directamente. Necesita un programa que lea tu código y lo ejecute. Cada navegador trae el suyo: Chrome y Edge usan V8, Firefox usa SpiderMonkey y Safari usa JavaScriptCore. Por eso el mismo código funciona en todos.",
      },
      {
        type: "term",
        term: "Motor de JavaScript",
        definition: "el programa que lee tu código JavaScript y lo ejecuta. Viene dentro de cada navegador y también dentro de Node.",
      },
      {
        type: "p",
        text: "En 2009 alguien tomó el motor V8 de Chrome, lo sacó del navegador y le agregó la capacidad de leer archivos, abrir conexiones de red y escuchar pedidos. Así nació Node, que permite usar JavaScript para programar servidores y herramientas de línea de comandos.",
      },
      {
        type: "term",
        term: "Node.js",
        definition: "un programa que ejecuta JavaScript fuera del navegador, en tu computadora o en un servidor. Se usa para backends, scripts y herramientas de desarrollo.",
      },
      {
        type: "compare",
        caption: "El lenguaje es el mismo; lo que cambia es qué herramientas tienes a mano en cada lugar",
        columns: ["Navegador", "Node.js"],
        rows: [
          { label: "Dónde corre", values: ["En la compu o el celular de cada usuario", "En tu compu o en un servidor"] },
          { label: "Para qué se usa", values: ["Botones, formularios, animaciones", "APIs, scripts, herramientas"] },
          { label: "Puede tocar la página (`document`)", values: ["Sí", "No: no hay página"] },
          { label: "Puede leer archivos del disco", values: ["No, por seguridad", "Sí"] },
        ],
      },
      {
        type: "check",
        question: "Quieres un programa que todas las noches lea un archivo de ventas del servidor y mande un resumen por email. ¿Dónde corre ese JavaScript?",
        options: [
          "En el navegador del dueño de la tienda, porque JavaScript es un lenguaje de páginas web.",
          "En Node.js, porque necesita leer archivos y correr sin que nadie abra una página.",
          "En ningún lado: JavaScript no puede leer archivos.",
        ],
        answer: 1,
        explanation: "El navegador no deja leer archivos del disco y depende de que alguien tenga la página abierta. Node ejecuta JavaScript en el servidor, con acceso a archivos y red.",
      },
      { type: "h2", text: "Tus primeras líneas" },
      {
        type: "p",
        text: "No necesitas instalar nada para empezar. Abre cualquier página, presiona F12 (o clic derecho y «Inspeccionar») y busca la pestaña **Consola**. Ahí puedes escribir JavaScript y ver el resultado al instante.",
      },
      {
        type: "code",
        lang: "js",
        code: `console.log("Hola, Forja");      // muestra un texto

const nombre = "Ana";
console.log(\`Hola, \${nombre}\`);   // Hola, Ana

console.log(2 + 3 * 4);           // 14: primero la multiplicación

// Esto es un comentario: el motor lo ignora`,
        caption: "Pégalo en la consola del navegador o guárdalo como hola.js y ejecútalo con node hola.js.",
      },
      {
        type: "p",
        text: "`console.log` muestra en pantalla lo que le pases. La línea con `const` guarda un texto con un nombre para usarlo después. Las comillas invertidas permiten meter el valor de una variable dentro de un texto con `${...}`. Todo lo que va después de `//` es un comentario para personas.",
      },
      {
        type: "try",
        prompt: "Abre la consola y escribe `console.log(\"7\" + 3)` y luego `console.log(7 + 3)`. ¿Dan lo mismo? Anota el resultado: en la lección 4 vas a entender por qué.",
        answer: "El primero muestra 73 (un texto: pegó el 7 y el 3) y el segundo muestra 10 (una suma). Cuando uno de los lados del `+` es texto, JavaScript une textos en vez de sumar. Es la primera de varias conversiones automáticas que vas a aprender a predecir.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "JavaScript y Java no tienen nada que ver: el nombre fue una decisión de marketing de los años 90. Si buscas ayuda en internet, escribe «JavaScript» completo, o te van a aparecer respuestas de otro lenguaje.",
      },
      {
        type: "check",
        question: "Copias un ejemplo que usa `document.querySelector(\"button\")`, lo guardas en `app.js` y lo ejecutas con `node app.js`. Aparece el error `document is not defined`. ¿Qué pasó?",
        options: [
          "Tienes una versión vieja de Node que todavía no incluye `document`; hay que actualizarla.",
          "`document` es la página web, y en Node no hay página: ese código es para el navegador.",
          "Falta poner punto y coma al final de la línea, y Node no entiende dónde termina.",
        ],
        answer: 1,
        explanation: "El lenguaje es el mismo, pero `document` lo agrega el navegador. Node no muestra páginas, así que no existe. Saber dónde corre cada código te ahorra muchas horas de confusión.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes dónde vive JavaScript y cómo ejecutarlo. En la próxima lección vas a guardar datos en variables y a decidir, para cada dato, si puede cambiar o no.",
      },
    ],
    keyTakeaways: [
      "JavaScript es el lenguaje de los navegadores y, con Node, también de servidores y herramientas.",
      "Un motor (como V8) lee y ejecuta tu código; cada navegador trae uno.",
      "El lenguaje es el mismo en todos lados, pero cada entorno da herramientas distintas: `document` solo existe en el navegador.",
      "La consola del navegador (F12) es el lugar más rápido para probar código.",
    ],
  },
  {
    slug: "javascript-variables-let-y-const",
    title: "Variables: let y const",
    summary: "Guarda datos con nombre: cuándo usar const, cuándo let, qué significa que una variable viva dentro de un bloque y por qué var quedó atrás.",
    skillId: "javascript",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "decidir entre `let` y `const` para cada dato de un programa y explicar por qué `var` ya no se usa.",
    blocks: [
      {
        type: "p",
        text: "Estás programando un carrito de compras. Hay datos que cambian todo el tiempo, como el total, que sube con cada producto. Y hay datos que no deberían cambiar nunca mientras el programa corre, como el porcentaje de impuesto. ¿Cómo le dices a JavaScript cuál es cuál?",
      },
      {
        type: "term",
        term: "Variable",
        definition: "un nombre que le pones a un valor para poder usarlo después, por ejemplo `total` para el monto del carrito.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una variable como una etiqueta pegada a un valor, no como una caja. Con `const` la etiqueta queda pegada para siempre a ese valor. Con `let` puedes despegarla y pegarla en otro valor más adelante.",
      },
      { type: "h2", text: "const por defecto, let cuando cambia" },
      {
        type: "code",
        lang: "js",
        code: `const IMPUESTO = 0.21;   // no va a cambiar
let total = 0;            // va a cambiar

total = total + 1500;     // reasignar un let: bien
total += 800;             // atajo de lo mismo
console.log(total);       // 2300

IMPUESTO = 0.5;           // TypeError: Assignment to constant variable.`,
        caption: "Reasignar un const lanza un error y el programa se detiene en esa línea.",
      },
      {
        type: "p",
        text: "La regla que usan casi todos los equipos es simple: declara todo con `const` y cambia a `let` solo si de verdad vas a reasignar la variable. Así, quien lee tu código sabe de un vistazo qué datos pueden cambiar y cuáles no.",
      },
      {
        type: "term",
        term: "Reasignar",
        definition: "hacer que una variable pase a nombrar otro valor, usando `=` otra vez. Con `const` no se puede; con `let`, sí.",
      },
      {
        type: "check",
        question: "Vas a recorrer una lista de 10 productos y llevar la cuenta de cuántos tienen descuento. ¿Cómo declaras el contador?",
        options: [
          "`const descuentos = 0`, porque empieza en cero.",
          "`let descuentos = 0`, porque vas a reasignarlo cada vez que encuentres uno.",
          "No hace falta declararlo: basta con escribir `descuentos = 0` y JavaScript lo crea solo.",
        ],
        answer: 1,
        explanation: "El contador cambia con cada producto, así que necesitas `let`. Con `const` el primer `descuentos++` lanzaría un error. Y usar una variable sin declararla es un error en el código moderno.",
      },
      { type: "h2", text: "Cada variable vive dentro de su bloque" },
      {
        type: "p",
        text: "Un bloque es lo que va entre llaves `{ }`: el cuerpo de un `if`, de un bucle o de una función. Una variable declarada con `let` o `const` dentro de un bloque solo existe ahí adentro. Fuera de las llaves, ese nombre no está.",
      },
      {
        type: "term",
        term: "Scope de bloque",
        definition: "la regla de que una variable declarada entre llaves solo se puede usar dentro de esas llaves.",
      },
      {
        type: "code",
        lang: "js",
        code: `const precio = 1200;

if (precio > 1000) {
  const envio = 0;          // solo existe dentro del if
  console.log(envio);       // 0
}

console.log(envio);         // ReferenceError: envio is not defined`,
      },
      {
        type: "p",
        text: "Esto es una ventaja: puedes usar nombres cortos dentro de un bloque sin miedo a pisar otra variable del resto del programa. También pasa algo útil si usas una variable antes de su línea de declaración: JavaScript lanza un error claro en lugar de darte un valor vacío.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En tutoriales viejos vas a ver `var`. Funciona distinto: ignora los bloques y se puede usar antes de declararla (vale `undefined`), lo que produce errores difíciles de encontrar. En código nuevo usa siempre `const` o `let`.",
      },
      {
        type: "try",
        prompt: "Para un formulario de registro tienes: el nombre que escribe la persona, la cantidad de intentos fallidos de contraseña y la edad mínima permitida (18). Decide `const` o `let` para cada uno.",
        answer: "Edad mínima: `const`, nunca cambia. Intentos fallidos: `let`, sube con cada error. El nombre: `const` si lo lees una vez al enviar el formulario; `let` solo si tu código lo va actualizando mientras la persona escribe. Ante la duda, empieza con `const`: si te equivocas, el error te avisa.",
      },
      {
        type: "check",
        question: "Escribes `const usuario = \"ana\";` dentro de un `if` y, debajo del `if`, `console.log(usuario)`. ¿Qué pasa?",
        options: [
          "Muestra «ana», porque la variable ya se creó.",
          "Muestra `undefined`, porque la variable todavía no tiene valor.",
          "Lanza un `ReferenceError`, porque `usuario` solo existe dentro del `if`.",
        ],
        answer: 2,
        explanation: "Con `const` y `let`, la variable vive solo entre las llaves donde se declaró. Fuera del `if` el nombre no existe. Si quieres usarla después, declárala antes del `if`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes guardar datos. Pero ¿qué tipos de datos existen? En la próxima lección vas a conocer números, textos, booleanos y los dos valores que representan «nada», que confunden a casi todos al principio.",
      },
    ],
    keyTakeaways: [
      "Una variable es un nombre para un valor; se declara con `const` o `let`.",
      "Usa `const` por defecto y `let` solo si vas a reasignar la variable.",
      "Las variables con `let` y `const` existen solo dentro del bloque `{ }` donde se declaran.",
      "No uses `var` en código nuevo: ignora los bloques y genera errores sutiles.",
    ],
  },
  {
    slug: "javascript-tipos-primitivos",
    title: "Los tipos de datos primitivos",
    summary: "Números, textos, booleanos, null y undefined: qué tipos existen, cómo saber cuál tiene un valor y por qué 0.1 + 0.2 no da 0.3.",
    skillId: "javascript",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "identificar el tipo de un valor con `typeof` y evitar los errores típicos con decimales, `null` y `undefined`.",
    blocks: [
      {
        type: "p",
        text: "Tu carrito suma un producto de 0.10 y otro de 0.20, y en pantalla aparece 0.30000000000000004. No es un error de tu código ni de tu computadora: es cómo JavaScript guarda los números. Para evitar sorpresas así, primero hay que conocer los tipos de datos.",
      },
      {
        type: "term",
        term: "Tipo de dato",
        definition: "la clase de valor que es algo: un número, un texto, un sí/no… El tipo decide qué puedes hacer con el valor.",
      },
      {
        type: "term",
        term: "Primitivo",
        definition: "un valor simple que no se puede modificar por dentro, como un número o un texto. Todo lo que no es primitivo es un objeto.",
      },
      { type: "h2", text: "Los tipos que vas a usar todos los días" },
      {
        type: "list",
        items: [
          "`number`: cualquier número, entero o con decimales: `42`, `-3.5`. Incluye dos valores raros: `NaN` («no es un número») e `Infinity`.",
          "`string`: texto entre comillas: `\"hola\"`, `'hola'` o con comillas invertidas.",
          "`boolean`: solo dos valores, `true` y `false`.",
          "`undefined` y `null`: dos formas de decir «no hay valor».",
        ],
      },
      {
        type: "p",
        text: "Existen dos primitivos más que usarás poco: `bigint`, para enteros gigantes como `9007199254740993n`, y `symbol`, para crear identificadores únicos. Todo lo demás (listas, fechas, funciones) es un objeto, y lo verás más adelante.",
      },
      {
        type: "code",
        lang: "js",
        code: `console.log(typeof 42);          // "number"
console.log(typeof "42");        // "string"
console.log(typeof true);        // "boolean"
console.log(typeof undefined);   // "undefined"
console.log(typeof null);        // "object"  ← error histórico
console.log(typeof [1, 2]);      // "object"
console.log(Array.isArray([1, 2])); // true`,
        caption: "typeof te dice el tipo de un valor, con dos trampas: null y los arrays.",
      },
      {
        type: "p",
        text: "`typeof` devuelve el tipo como texto. Tiene un error histórico que nunca se corrigió para no romper sitios viejos: `typeof null` dice `\"object\"`. Y para una lista también dice `\"object\"`; si quieres saber si algo es una lista, usa `Array.isArray`.",
      },
      {
        type: "check",
        question: "Tu función recibe un dato y quiere saber si es una lista de productos. ¿Qué comprobación es correcta?",
        options: [
          "`typeof dato === \"array\"`",
          "`typeof dato === \"object\"`",
          "`Array.isArray(dato)`",
        ],
        answer: 2,
        explanation: "`typeof` nunca devuelve `\"array\"`, y `\"object\"` también es verdadero para `null`, fechas y objetos comunes. `Array.isArray` responde exactamente la pregunta.",
      },
      { type: "h2", text: "Los decimales no son exactos" },
      {
        type: "p",
        text: "JavaScript guarda todos los números en binario, con una cantidad fija de dígitos. Algunos decimales, como 0.1, no tienen una representación exacta en binario, igual que 1/3 no la tiene en decimal (0.3333…). Por eso aparecen esos restos diminutos al sumar.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para dinero, trabaja en centavos enteros: guarda `1050` en lugar de `10.50`, suma enteros y divide por 100 solo al mostrar. Para mostrar con dos decimales usa `(total / 100).toFixed(2)`.",
      },
      { type: "h2", text: "undefined y null: dos formas de «nada»" },
      {
        type: "compare",
        caption: "Los dos significan «sin valor», pero cuentan historias distintas",
        columns: ["undefined", "null"],
        rows: [
          { label: "Quién lo pone", values: ["JavaScript, solo", "Tú, a propósito"] },
          { label: "Qué significa", values: ["«Nadie le dio valor todavía»", "«No hay valor, y lo sé»"] },
          { label: "Ejemplo", values: ["Una variable `let x;` sin asignar", "`fechaDeBaja = null` en un usuario activo"] },
        ],
      },
      {
        type: "try",
        prompt: "En la consola, escribe `let telefono;` y luego `telefono`. Después escribe `0.1 + 0.2 === 0.3`. Antes de presionar Enter, predice cada resultado.",
        answer: "`telefono` muestra `undefined`, porque nadie le asignó un valor. La comparación da `false`, porque la suma da 0.30000000000000004. Si necesitas comparar decimales, compara centavos enteros o redondea antes.",
      },
      {
        type: "check",
        question: "Un usuario no cargó su segundo apellido y quieres guardarlo dejando claro que no tiene. ¿Qué valor usas?",
        options: [
          "`undefined`, porque es lo que JavaScript usa para «vacío».",
          "`null`, porque indica a propósito que no hay valor.",
          "`\"null\"`, entre comillas, para que se vea en pantalla.",
        ],
        answer: 1,
        explanation: "`null` comunica una ausencia intencional. `undefined` suele significar «todavía no se asignó», y el texto `\"null\"` es un string de cuatro letras, no la ausencia de valor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Conoces los tipos. Ahora viene la parte que le dio a JavaScript su fama de caprichoso: qué pasa cuando mezclas tipos, como sumar un texto y un número, y cómo comparar sin sorpresas.",
      },
    ],
    keyTakeaways: [
      "Los primitivos de uso diario son `number`, `string`, `boolean`, `undefined` y `null`; todo lo demás es un objeto.",
      "`typeof` dice el tipo, pero `typeof null` es `\"object\"`; para listas usa `Array.isArray`.",
      "Los decimales no son exactos: para dinero, trabaja en centavos enteros.",
      "`undefined` es «sin asignar»; `null` es «vacío a propósito».",
    ],
  },
  {
    slug: "javascript-coercion-e-igualdad",
    title: "Coerción, truthy/falsy e igualdad",
    summary: "Por qué \"5\" + 2 da \"52\", qué valores cuentan como falsos y cómo comparar y poner valores por defecto sin sorpresas con ===, ?? y ?.",
    skillId: "javascript",
    level: "principiante",
    minutes: 9,
    module: "Primeros pasos",
    objective: "predecir qué pasa cuando JavaScript convierte tipos por su cuenta y escribir comparaciones y valores por defecto seguros.",
    blocks: [
      {
        type: "p",
        text: "Un formulario pide la cantidad de entradas. La persona escribe 5, tu código le suma 2 de regalo y muestra «52 entradas». El problema: todo lo que llega de un formulario es texto, y JavaScript, en vez de avisarte, convirtió el número a texto y los pegó.",
      },
      {
        type: "term",
        term: "Coerción",
        definition: "cuando JavaScript convierte un valor de un tipo a otro sin que se lo pidas, por ejemplo un número en texto para poder unirlo con otro texto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un traductor que, si no entiende algo, adivina en lugar de preguntar. A veces acierta y otras te mete en problemas. La solución no es memorizar cada adivinanza, sino traducir tú antes de hablar: convertir explícitamente.",
      },
      { type: "h2", text: "El + une, los demás convierten a número" },
      {
        type: "code",
        lang: "js",
        code: `console.log("5" + 2);        // "52"  (+ con un texto: une)
console.log("5" - 2);        // 3     (- siempre convierte a número)
console.log("5" * "2");      // 10

console.log(Number("5") + 2);   // 7: convertiste tú
console.log(Number("12px"));    // NaN: no es un número válido
console.log(Number.parseFloat("12px")); // 12: lee hasta donde puede
console.log(Number.isFinite(Number("abc"))); // false`,
      },
      {
        type: "p",
        text: "La regla clave: si cualquiera de los lados del `+` es texto, se unen textos. Los demás operadores aritméticos convierten a número. Para no depender de esto, convierte tú con `Number(valor)` y verifica con `Number.isFinite`, que descarta `NaN` e `Infinity`.",
      },
      {
        type: "check",
        question: "Lees un precio de un campo de texto y calculas `precio + 100`. El usuario escribió 250. ¿Qué obtienes y cómo lo arreglas?",
        options: [
          "350; no hay nada que arreglar.",
          "«250100»; hay que convertir con `Number(precio) + 100`.",
          "Un error, porque JavaScript no permite sumar un texto con un número.",
        ],
        answer: 1,
        explanation: "El valor del campo es el texto «250», así que el `+` une textos. Convirtiendo primero con `Number` obtienes 350. JavaScript no lanza error: simplemente adivina, y por eso conviene convertir explícitamente.",
      },
      { type: "h2", text: "Valores que cuentan como falsos" },
      {
        type: "p",
        text: "En un `if`, JavaScript convierte la condición a verdadero o falso. Solo unos pocos valores cuentan como falsos: `false`, `0`, `-0`, `0n`, el texto vacío `\"\"`, `null`, `undefined` y `NaN`. Todo lo demás cuenta como verdadero, incluidos `\"0\"`, `[]` y `{}`.",
      },
      {
        type: "term",
        term: "Truthy y falsy",
        definition: "valores que, puestos en una condición, se comportan como verdadero (truthy) o como falso (falsy), aunque no sean `true` ni `false`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una lista vacía es truthy. `if (resultados)` entra aunque no haya ningún resultado. Para saber si una lista tiene elementos, pregunta lo que quieres saber: `if (resultados.length > 0)`.",
      },
      { type: "h2", text: "Comparar con === y poner valores por defecto con ??" },
      {
        type: "p",
        text: "`==` convierte tipos antes de comparar, con reglas difíciles de recordar: `0 == \"\"` da `true`. `===` compara sin convertir: si los tipos son distintos, da `false`. Usa siempre `===` y `!==`. Hay un caso raro: `NaN === NaN` es `false`, así que para detectarlo usa `Number.isNaN(valor)`.",
      },
      {
        type: "term",
        term: "Igualdad estricta (===)",
        definition: "comparar dos valores sin convertir tipos: solo es verdadero si son del mismo tipo y del mismo valor.",
      },
      {
        type: "code",
        lang: "js",
        code: `const cantidad = 0;               // el usuario eligió 0 a propósito

const conOr = cantidad || 10;      // 10  ← pisa el 0
const conNullish = cantidad ?? 10; // 0   ← solo reemplaza null o undefined

const usuario = { nombre: "Ana" };
console.log(usuario.direccion?.ciudad); // undefined, sin error
console.log(usuario.direccion.ciudad);  // TypeError: Cannot read properties of undefined`,
        caption: "?? respeta el 0 y el texto vacío; ?. corta la lectura si algo intermedio no existe.",
      },
      {
        type: "p",
        text: "`||` reemplaza cualquier valor falsy, y eso incluye un 0 legítimo. `??` solo reemplaza `null` y `undefined`, que casi siempre es lo que quieres. Y `?.` lee una propiedad solo si lo que está a la izquierda existe; si no, devuelve `undefined` en lugar de romper el programa.",
      },
      {
        type: "try",
        prompt: "Una app guarda el volumen del usuario, de 0 a 100. Si nunca lo configuró, vale `undefined`. Escribe la línea que calcula el volumen a usar, con 50 por defecto.",
        answer: "`const volumen = config.volumen ?? 50;` Con `||`, un usuario que bajó el volumen a 0 lo vería volver a 50 cada vez, porque 0 es falsy. Con `??`, el 0 se respeta y solo `undefined` (o `null`) usa el valor por defecto.",
      },
      {
        type: "check",
        question: "Muestras `pedido.cliente?.email ?? \"sin email\"`. El pedido no tiene cliente. ¿Qué se muestra?",
        options: [
          "Un error, porque `cliente` es `undefined` y no se puede leer `email`.",
          "«sin email», porque `?.` devuelve `undefined` y `??` lo reemplaza.",
          "`undefined`, porque `??` no se aplica a propiedades.",
        ],
        answer: 1,
        explanation: "`?.` evita el error y produce `undefined`; después `??` cambia ese `undefined` por el texto por defecto. Es una combinación muy común para leer datos que pueden faltar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes trabajar con valores sueltos sin sorpresas. El próximo paso es agrupar instrucciones para reutilizarlas: las funciones, la pieza central de JavaScript.",
      },
    ],
    keyTakeaways: [
      "Coerción es la conversión automática de tipos: `+` con un texto une; el resto de operadores convierte a número.",
      "Convierte tú con `Number()` y verifica con `Number.isFinite()` antes de calcular.",
      "Solo ocho valores son falsy; `[]`, `{}` y `\"0\"` son truthy.",
      "Usa `===` siempre, `??` para valores por defecto y `?.` para leer datos que pueden faltar.",
    ],
    practice: ["javascript-sumar-valores-numericos"],
  },
  {
    slug: "javascript-funciones-y-flechas",
    title: "Funciones y funciones flecha",
    summary: "Escribe funciones con parámetros por defecto, devuélvelas y pásalas como valor, y evita el return olvidado de las funciones flecha.",
    skillId: "javascript",
    level: "principiante",
    minutes: 8,
    module: "Funciones, objetos y colecciones",
    objective: "escribir funciones con parámetros por defecto, pasarlas como valor a otras funciones y evitar el `return` olvidado en las flechas.",
    blocks: [
      {
        type: "p",
        text: "En tu tienda, el costo de envío se calcula en el carrito, en la página del producto y en el resumen del pedido. Copiaste la misma cuenta en los tres lugares. Un día cambia la tarifa y la actualizas en dos de ellos. Ahora cada pantalla muestra un precio distinto.",
      },
      {
        type: "term",
        term: "Función",
        definition: "un bloque de código con nombre que recibe datos, hace algo con ellos y puede devolver un resultado. Se escribe una vez y se usa muchas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una función es como una receta: dice qué ingredientes necesita (los parámetros), qué pasos seguir y qué plato entrega (el valor devuelto). Cada vez que cocinas, la usas con los ingredientes del día (los argumentos). Si la receta cambia, cambias una sola hoja.",
      },
      { type: "h2", text: "Tres formas de escribirla" },
      {
        type: "code",
        lang: "js",
        code: `// 1. Declaración
function calcularEnvio(peso, express = false) {
  const base = peso * 300;
  return express ? base * 2 : base;
}

// 2. Función flecha guardada en una constante
const conImpuesto = (monto) => monto * 1.21;

console.log(calcularEnvio(2));        // 600
console.log(calcularEnvio(2, true));  // 1200
console.log(conImpuesto(1000));       // 1210`,
      },
      {
        type: "p",
        text: "`peso` y `express` son los parámetros. `express = false` es un valor por defecto: si no lo pasas, vale `false`. `return` entrega el resultado y termina la función. Si una función no tiene `return`, devuelve `undefined`.",
      },
      {
        type: "term",
        term: "Parámetro y argumento",
        definition: "el parámetro es el nombre que usa la función para un dato (`peso`); el argumento es el valor concreto que le pasas al llamarla (`2`).",
      },
      {
        type: "p",
        text: "La flecha `(monto) => monto * 1.21` es una forma corta. Si el cuerpo es una sola expresión sin llaves, la devuelve sola. Las declaraciones con `function` tienen una particularidad: puedes llamarlas antes de la línea donde están escritas, porque JavaScript las prepara al cargar el archivo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El error más común con flechas: poner llaves y olvidar el `return`. `const doble = (n) => { n * 2 }` devuelve `undefined`. Con llaves tienes que escribir `return`; sin llaves, no.",
      },
      {
        type: "check",
        question: "Escribes `const total = (precio, cantidad) => { precio * cantidad };` y `total(100, 3)` da `undefined`. ¿Por qué?",
        options: [
          "Porque las flechas no pueden recibir dos parámetros.",
          "Porque con llaves el resultado no se devuelve solo: falta `return`.",
          "Porque hay que declararla con `let` en lugar de `const`.",
        ],
        answer: 1,
        explanation: "Las llaves abren un bloque, y un bloque necesita `return` para devolver algo. Arréglalo con `{ return precio * cantidad; }` o quitando las llaves: `(precio, cantidad) => precio * cantidad`.",
      },
      { type: "h2", text: "Las funciones son valores" },
      {
        type: "p",
        text: "En JavaScript una función es un valor más, como un número. Puedes guardarla en una variable, pasarla a otra función o devolverla. Cuando le pasas una función a otra para que la ejecute después, la llamas callback.",
      },
      {
        type: "term",
        term: "Callback",
        definition: "una función que le pasas a otra para que la llame cuando corresponda, por ejemplo cuando pasa un tiempo o para cada elemento de una lista.",
      },
      {
        type: "code",
        lang: "js",
        code: `function aplicarATodos(precios, transformar) {
  const resultado = [];
  for (const p of precios) resultado.push(transformar(p));
  return resultado;
}

console.log(aplicarATodos([100, 200], conImpuesto)); // [121, 242]
setTimeout(() => console.log("Pasaron 2 segundos"), 2000);

function sumarTodos(...numeros) { // junta los argumentos en una lista
  let total = 0;
  for (const n of numeros) total += n;
  return total;
}
console.log(sumarTodos(5, 10, 20)); // 35`,
        caption: "Fíjate: se pasa conImpuesto, sin paréntesis. Con paréntesis se ejecutaría en ese momento.",
      },
      {
        type: "p",
        text: "`aplicarATodos` recibe una lista y una función, y llama a esa función con cada precio. `setTimeout` recibe una flecha y la ejecuta a los 2 segundos. Y los tres puntos de `...numeros` juntan todos los argumentos que le pases en una lista, sin importar cuántos sean.",
      },
      {
        type: "try",
        prompt: "¿Qué diferencia hay entre `setTimeout(saludar, 1000)` y `setTimeout(saludar(), 1000)`? Piensa qué recibe `setTimeout` en cada caso.",
        answer: "En el primero, `setTimeout` recibe la función y la llama al pasar un segundo. En el segundo, `saludar()` se ejecuta de inmediato y `setTimeout` recibe lo que devolvió (probablemente `undefined`), así que no saluda nada después. Sin paréntesis pasas la receta; con paréntesis pasas el plato ya cocinado.",
      },
      {
        type: "check",
        question: "`function bienvenida(nombre = \"invitado\") { return \"Hola, \" + nombre; }` ¿Qué devuelve `bienvenida()`?",
        options: ["«Hola, undefined»", "«Hola, invitado»", "Un error, porque falta el argumento."],
        answer: 1,
        explanation: "Si no pasas el argumento, el parámetro vale `undefined` y entra el valor por defecto. JavaScript nunca da error por pasar menos argumentos: por eso los valores por defecto son tan útiles.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las funciones pueden ver variables que están fuera de ellas, y hasta recordarlas después de terminar. Esa capacidad se llama closure y es la base de muchos patrones que vas a usar a diario.",
      },
    ],
    keyTakeaways: [
      "Una función agrupa pasos con nombre: recibe parámetros y devuelve un valor con `return`.",
      "Las flechas sin llaves devuelven su expresión; con llaves necesitan `return`.",
      "Las funciones son valores: se guardan, se pasan como callback y se devuelven.",
      "Pasa la función sin paréntesis cuando quieres que otro la llame después.",
    ],
  },
  {
    slug: "javascript-scope-y-closures",
    title: "Scope y closures",
    summary: "Qué variables ve una función, por qué depende de dónde la escribiste y cómo un closure guarda estado privado que nadie más puede tocar.",
    skillId: "javascript",
    level: "principiante",
    minutes: 8,
    module: "Funciones, objetos y colecciones",
    objective: "predecir qué variables ve una función y usar un closure para guardar estado privado.",
    blocks: [
      {
        type: "p",
        text: "Quieres contar cuántas veces se toca el botón «Agregar al carrito». Si guardas el contador en una variable global, cualquier parte del programa puede cambiarlo por error, o un script de terceros puede pisarlo. Necesitas un contador que solo pueda modificar la función que cuenta.",
      },
      {
        type: "term",
        term: "Scope",
        definition: "la zona del código donde una variable es visible. Fuera de esa zona, el nombre no existe.",
      },
      { type: "h2", text: "El scope depende de dónde escribes el código" },
      {
        type: "p",
        text: "Cuando una función usa una variable, JavaScript la busca primero adentro de la función. Si no está, sube a la función o bloque que la rodea, y así hasta llegar al nivel superior del archivo. Lo que importa es dónde está escrita la función, no desde dónde se la llama.",
      },
      {
        type: "term",
        term: "Scope léxico",
        definition: "la regla de que una función ve las variables del lugar donde fue escrita, buscando de adentro hacia afuera.",
      },
      {
        type: "diagram",
        caption: "Cada caja ve sus variables y las de las cajas que la contienen, nunca las de una caja interior.",
        layout: "nested",
        root: {
          label: "Archivo",
          sub: "const tienda = \"Forja\"",
          children: [
            {
              label: "function crearCarrito()",
              sub: "let items = []",
              children: [{ label: "function agregar(p)", sub: "ve p, items y tienda", highlight: true }],
            },
          ],
        },
      },
      {
        type: "check",
        question: "Según el diagrama, ¿puede el código del nivel del archivo leer `items`?",
        options: [
          "Sí, porque todas las variables que se declaran en un mismo archivo son globales para ese archivo.",
          "No, porque `items` vive dentro de `crearCarrito` y las cajas externas no ven las internas.",
          "Solo después de llamar a `agregar`, que es la que crea `items`.",
        ],
        answer: 1,
        explanation: "La visibilidad va de adentro hacia afuera: `agregar` ve `items` y `tienda`, pero el archivo no ve lo que está dentro de `crearCarrito`. Llamar a una función no cambia esto.",
      },
      { type: "h2", text: "Closure: la función que recuerda" },
      {
        type: "p",
        text: "Ahora lo interesante. Si una función interna usa variables de la externa y la devuelves, esa función sigue recordando esas variables aunque la externa ya haya terminado. Ese recuerdo se llama closure, y no necesita ninguna sintaxis especial: pasa solo.",
      },
      {
        type: "term",
        term: "Closure",
        definition: "una función junto con las variables del lugar donde fue creada, que sigue pudiendo usar aunque ese lugar ya terminó de ejecutarse.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una mochila. Cuando una función nace, se lleva en la mochila las variables de alrededor que usa. Puede salir a cualquier parte del programa y sigue teniéndolas. Nadie más puede abrir esa mochila.",
      },
      {
        type: "code",
        lang: "js",
        code: `function crearContador() {
  let cuenta = 0;            // privada: no se ve desde afuera

  return {
    sumar: () => ++cuenta,
    valor: () => cuenta,
  };
}

const clics = crearContador();
clics.sumar();
clics.sumar();
console.log(clics.valor());  // 2
console.log(clics.cuenta);   // undefined: no hay forma de tocarla
const otro = crearContador(); // mochila nueva, cuenta = 0`,
      },
      {
        type: "p",
        text: "`crearContador` terminó, pero `sumar` y `valor` siguen viendo `cuenta`. Nadie más puede leerla ni cambiarla. Cada llamada a `crearContador` crea una variable `cuenta` nueva, así que los contadores no se mezclan. Así se consigue estado privado sin clases.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un closure guarda la variable, no una foto de su valor. Si la variable cambia después, la función ve el valor nuevo. En React, esto explica los «closures obsoletos»: un callback que sigue leyendo datos viejos de un render anterior.",
      },
      {
        type: "try",
        prompt: "Escribe una función `crearSaludo(saludo)` que devuelva otra función que reciba un nombre y devuelva el saludo completo. Por ejemplo, `crearSaludo(\"Buen día\")(\"Ana\")` debe dar «Buen día, Ana».",
        answer: "`const crearSaludo = (saludo) => (nombre) => saludo + \", \" + nombre;` La función interna recuerda `saludo` gracias al closure. Así puedes crear `const formal = crearSaludo(\"Estimada\")` una vez y usarla muchas veces.",
      },
      {
        type: "check",
        question: "Creas `const a = crearContador()` y `const b = crearContador()`. Llamas tres veces a `a.sumar()`. ¿Cuánto da `b.valor()`?",
        options: [
          "3, porque `a` y `b` comparten la misma función y por lo tanto la misma `cuenta`.",
          "0, porque cada llamada a `crearContador` crea su propia variable `cuenta`.",
          "`undefined`, porque `b` nunca llamó a `sumar` y su cuenta no arrancó.",
        ],
        answer: 1,
        explanation: "Cada ejecución de `crearContador` crea un scope nuevo con su propia `cuenta`. `a` y `b` tienen mochilas distintas, así que lo que hace uno no afecta al otro.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los contadores de esta lección devolvían un objeto con dos funciones adentro. Los objetos son la forma de agrupar datos relacionados en JavaScript, y tienen una trampa importante al copiarlos. Eso viene ahora.",
      },
    ],
    keyTakeaways: [
      "El scope es dónde se ve una variable; se busca de adentro hacia afuera según dónde está escrito el código.",
      "Un closure es una función que recuerda las variables del lugar donde nació.",
      "Los closures permiten estado privado: solo las funciones devueltas pueden tocarlo.",
      "Un closure guarda la variable, no su valor: si cambia, la función ve el cambio.",
    ],
  },
  {
    slug: "javascript-objetos-y-referencias",
    title: "Objetos y referencias",
    summary: "Agrupa datos en objetos, léelos con desestructuración y cópialos bien: por qué cambiar la copia a veces cambia el original.",
    skillId: "javascript",
    level: "principiante",
    minutes: 8,
    module: "Funciones, objetos y colecciones",
    objective: "crear, leer y copiar objetos sin modificar el original por accidente.",
    blocks: [
      {
        type: "p",
        text: "En una app de turnos, la persona abre «Editar perfil», cambia su teléfono y presiona «Cancelar». Pero el teléfono nuevo ya aparece en toda la app. Tu código hizo `const borrador = perfil` para editar una copia… y resulta que no era una copia.",
      },
      {
        type: "term",
        term: "Objeto",
        definition: "un conjunto de datos con nombre, en pares clave y valor, como `{ nombre: \"Ana\", edad: 30 }`. Cada par se llama propiedad.",
      },
      { type: "h2", text: "Crear y leer objetos" },
      {
        type: "code",
        lang: "js",
        code: `const perfil = { nombre: "Ana", telefono: "1155550000", plan: "pro" };

console.log(perfil.nombre);       // "Ana"
const campo = "plan";
console.log(perfil[campo]);       // "pro": clave guardada en una variable

perfil.email = "ana@forja.dev";   // agregar una propiedad
delete perfil.plan;               // quitarla

const { nombre, telefono } = perfil;          // desestructuración
const { email, ...resto } = perfil;           // email aparte, lo demás en resto`,
      },
      {
        type: "p",
        text: "Con punto lees una propiedad cuyo nombre conoces. Con corchetes usas un nombre guardado en una variable. La desestructuración saca varias propiedades a variables en una sola línea, y `...resto` junta todas las que no nombraste.",
      },
      {
        type: "check",
        question: "Tienes `const clave = \"telefono\"`. ¿Cuál de estas lee el teléfono del perfil?",
        options: ["`perfil.clave`", "`perfil[clave]`", "`perfil.\"clave\"`"],
        answer: 1,
        explanation: "`perfil.clave` busca una propiedad que se llama literalmente «clave», que no existe. Los corchetes evalúan la variable y buscan «telefono».",
      },
      { type: "h2", text: "Las variables guardan referencias" },
      {
        type: "p",
        text: "Con los primitivos, asignar copia el valor. Con los objetos no: la variable guarda una referencia, una especie de dirección donde vive el objeto. `const borrador = perfil` copia la dirección, no el objeto. Las dos variables apuntan al mismo lugar.",
      },
      {
        type: "term",
        term: "Referencia",
        definition: "la dirección de un objeto en la memoria. Dos variables con la misma referencia ven y modifican el mismo objeto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como compartir el enlace de un documento en la nube. Si le pasas el enlace a alguien y esa persona escribe, el documento cambia para los dos. Para que tenga su propia versión, tienes que hacer una copia del documento, no del enlace.",
      },
      {
        type: "diagram",
        caption: "`borrador = perfil` crea una segunda flecha hacia el mismo objeto, no un objeto nuevo.",
        layout: "flow",
        nodes: [
          { label: "perfil", sub: "variable" },
          { label: "{ telefono: … }", sub: "un solo objeto en memoria", highlight: true },
          { label: "borrador", sub: "variable" },
        ],
      },
      { type: "h2", text: "Copiar de verdad" },
      {
        type: "code",
        lang: "js",
        code: `const perfil = { nombre: "Ana", direccion: { ciudad: "Lima" } };

const superficial = { ...perfil };    // copia el primer nivel
superficial.nombre = "Eva";           // perfil.nombre sigue "Ana"
superficial.direccion.ciudad = "Quito"; // ¡perfil también cambia!

const profunda = structuredClone(perfil); // copia todos los niveles
profunda.direccion.ciudad = "Bogotá";     // perfil no cambia

console.log({ a: 1 } === { a: 1 });   // false: son dos objetos distintos`,
        caption: "El spread copia el primer nivel; los objetos de adentro se siguen compartiendo.",
      },
      {
        type: "p",
        text: "`{ ...perfil }` crea un objeto nuevo con las mismas propiedades, pero si una propiedad es otro objeto, copia su referencia. Eso se llama copia superficial. `structuredClone` copia todos los niveles. Y `===` entre objetos compara referencias: dos objetos iguales por dentro son distintos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`const` no congela un objeto: impide reasignar la variable, pero puedes cambiar sus propiedades. `Object.freeze(obj)` sí bloquea los cambios, aunque solo del primer nivel: los objetos de adentro siguen siendo modificables.",
      },
      {
        type: "try",
        prompt: "Vuelve al problema del principio: perfil, borrador y el botón «Cancelar». ¿Cómo arreglas el código para que cancelar no deje cambios? El perfil tiene un objeto `direccion` adentro.",
        answer: "Crea el borrador con `const borrador = structuredClone(perfil)`, edita solo el borrador y, al guardar, reemplaza el perfil por el borrador. Al cancelar, descartas el borrador. Con `{ ...perfil }` no alcanza, porque editar `borrador.direccion` modificaría la dirección original.",
      },
      {
        type: "check",
        question: "`const config = { tema: \"oscuro\" }; config.tema = \"claro\";` ¿Qué pasa?",
        options: [
          "Error, porque `config` es `const` y nada de lo que contiene se puede cambiar.",
          "Funciona: `const` impide reasignar `config`, no cambiar sus propiedades.",
          "No pasa nada: el cambio se ignora en silencio y `tema` sigue siendo «oscuro».",
        ],
        answer: 1,
        explanation: "La etiqueta `config` sigue pegada al mismo objeto; lo que cambió es el contenido del objeto. Para bloquear los cambios necesitarías `Object.freeze`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los objetos agrupan datos con nombre. Cuando tienes muchos datos del mismo tipo, como una lista de pedidos, usas arrays, que traen métodos para filtrar, transformar y sumar sin escribir bucles a mano.",
      },
    ],
    keyTakeaways: [
      "Un objeto agrupa propiedades clave-valor; se leen con punto, con corchetes o con desestructuración.",
      "Las variables de objetos guardan referencias: asignar no copia el objeto.",
      "`{ ...obj }` copia solo el primer nivel; `structuredClone(obj)` copia todos.",
      "`const` no congela un objeto; `Object.freeze` sí, pero solo el primer nivel.",
    ],
  },
  {
    slug: "javascript-arrays-y-sus-metodos",
    title: "Arrays y sus métodos",
    summary: "Transforma listas con map, filter, reduce y find, distingue los métodos que cambian el array de los que crean uno nuevo y ordena sin trampas.",
    skillId: "javascript",
    level: "principiante",
    minutes: 9,
    module: "Funciones, objetos y colecciones",
    objective: "transformar listas con `map`, `filter`, `reduce` y `find`, y ordenarlas sin modificar el original.",
    blocks: [
      {
        type: "p",
        text: "Tienes la lista de pedidos del día y te piden tres cosas: cuánto se cobró en los pedidos pagados, la lista de clientes para mandarles un email y el pedido más caro. Podrías escribir tres bucles con contadores. Los arrays traen métodos que hacen cada cosa en una línea legible.",
      },
      {
        type: "term",
        term: "Array",
        definition: "una lista ordenada de valores, escrita entre corchetes: `[10, 20, 30]`. Cada valor tiene una posición, empezando en 0.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cinta de una fábrica. `filter` es un control de calidad que deja pasar solo algunas piezas, `map` es una máquina que transforma cada pieza, y `reduce` es la caja del final donde todo se junta en un solo paquete.",
      },
      { type: "h2", text: "Los cuatro métodos que más vas a usar" },
      {
        type: "code",
        lang: "js",
        code: `const pedidos = [
  { id: 1, cliente: "ana", total: 120, pagado: true },
  { id: 2, cliente: "beto", total: 35, pagado: false },
  { id: 3, cliente: "eva", total: 80, pagado: true },
];

const pagados = pedidos.filter((p) => p.pagado);           // 2 pedidos
const cobrado = pagados.reduce((suma, p) => suma + p.total, 0); // 200
const clientes = pedidos.map((p) => p.cliente);            // ["ana", "beto", "eva"]
const el2 = pedidos.find((p) => p.id === 2);               // el pedido de beto
const hayImpagos = pedidos.some((p) => !p.pagado);         // true`,
      },
      {
        type: "list",
        items: [
          "`filter(fn)`: devuelve un array nuevo con los elementos para los que `fn` da verdadero.",
          "`map(fn)`: devuelve un array nuevo del mismo largo, con `fn` aplicada a cada elemento.",
          "`reduce(fn, inicial)`: combina todo en un solo valor; `suma` arranca en el valor inicial.",
          "`find(fn)`: devuelve el primer elemento que cumple, o `undefined`. `some` y `every` responden sí o no.",
        ],
      },
      {
        type: "check",
        question: "Quieres la lista de totales con impuesto incluido (21 %) de todos los pedidos. ¿Qué método usas?",
        options: [
          "`filter`, porque elige de la lista los pedidos que llevan impuesto.",
          "`map`, porque transforma cada pedido en otro valor y conserva el largo.",
          "`reduce`, porque trabaja con totales y junta todos los pedidos en un solo valor.",
        ],
        answer: 1,
        explanation: "Quieres un resultado por cada pedido: eso es `map((p) => p.total * 1.21)`. `filter` quita elementos y `reduce` devuelve un único valor, como una suma.",
      },
      { type: "h2", text: "Métodos que cambian el array y métodos que copian" },
      {
        type: "p",
        text: "Algunos métodos modifican el array original: `push`, `pop`, `splice`, `sort` y `reverse`. Otros devuelven uno nuevo y dejan el original intacto: `map`, `filter`, `slice`, `toSorted`, `toReversed` y `with`. Esto importa por lo que viste con objetos: si el array se comparte, cambiarlo afecta a todos los que lo usan.",
      },
      {
        type: "term",
        term: "Mutar",
        definition: "modificar un valor en su lugar, en vez de crear uno nuevo. `sort()` muta el array; `toSorted()` devuelve uno nuevo ordenado.",
      },
      {
        type: "code",
        lang: "js",
        code: `const precios = [10, 9, 100, 1];

console.log(precios.toSorted());                // [1, 10, 100, 9] ← ¡como texto!
console.log(precios.toSorted((a, b) => a - b)); // [1, 9, 10, 100]
console.log(precios);                           // [10, 9, 100, 1]: intacto

const nombres = ["Óscar", "ana", "Beto"];
nombres.toSorted((a, b) => a.localeCompare(b, "es")); // ana, Beto, Óscar

console.log(precios.at(-1));                    // 1: el último elemento`,
        caption: "Sin función de comparación, ordenar compara textos, no números.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`sort()` y `toSorted()` sin argumentos ordenan como texto: «100» va antes que «9» porque «1» va antes que «9». Para números pasa siempre `(a, b) => a - b`; para nombres en español, `a.localeCompare(b, \"es\")`.",
      },
      {
        type: "try",
        prompt: "Con el array `pedidos` de arriba, escribe en una línea encadenada la lista de clientes que pagaron más de 100. Pista: primero filtra, después transforma.",
        answer: "`pedidos.filter((p) => p.pagado && p.total > 100).map((p) => p.cliente)` da `[\"ana\"]`. Encadenar se lee de izquierda a derecha como una receta: primero quedarte con los que cumplen, después quedarte con el dato que te interesa.",
      },
      {
        type: "check",
        question: "Una función recibe la lista de productos de otra parte de la app y hace `productos.sort(...)` para mostrarlos ordenados. Después, otra pantalla muestra los productos en un orden extraño. ¿Qué pasó?",
        options: [
          "`sort` es lento con muchos productos y la otra pantalla se dibujó antes de que terminara.",
          "`sort` mutó el array compartido; debió usar `toSorted`, que devuelve una copia.",
          "Los productos se desordenan solos si no se guardan en `localStorage`.",
        ],
        answer: 1,
        explanation: "El array era el mismo para las dos pantallas (una referencia compartida). `sort` lo reordenó en su lugar. `toSorted` devuelve un array nuevo y deja el original como estaba.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los arrays son ideales para listas. Pero buscar en una lista grande es lento, y eliminar duplicados con arrays es incómodo. Para eso existen `Map` y `Set`, dos colecciones que vas a conocer en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`filter` elige, `map` transforma, `reduce` combina y `find` busca el primero.",
      "Pasa siempre el valor inicial a `reduce`.",
      "`sort`, `splice` y `push` mutan; `toSorted`, `slice` y `map` devuelven arrays nuevos.",
      "Para ordenar números usa `(a, b) => a - b`; sin comparador se ordena como texto.",
    ],
  },
];

export default lessons;
