import type { Lesson } from "../../types";

/**
 * Testing (formato guiado), parte A: Primeros pasos y el comienzo de "Tests unitarios de verdad".
 * Plan: docs/curriculum/testing.md. Ver docs/LESSON_GUIDE.md.
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Primeros pasos ─────────────────────────────
  {
    slug: "testing-por-que-testear",
    title: "Qué es un test y por qué probar a mano no alcanza",
    summary: "Qué es un test automatizado, qué problema resuelve frente a probar a mano y qué puede (y qué no puede) prometerte.",
    skillId: "testing",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar qué es un test automatizado y por qué un equipo lo prefiere a repetir pruebas a mano cada vez que cambia el código.",
    blocks: [
      {
        type: "p",
        text: "Trabajas en una tienda online. Te piden cambiar cómo se calcula el envío y lo pruebas: abres la página, agregas un producto, miras el total. Funciona. Lo subes. Dos días después, un cliente se queja: los cupones de descuento dejaron de aplicarse. Tu cambio rompió algo que ni siquiera tocaste.",
      },
      {
        type: "p",
        text: "No fue descuido. Probaste lo que cambiaste, como hace casi todo el mundo. El problema es que una app tiene cientos de comportamientos, y nadie puede revisarlos todos a mano cada vez que mueve una línea.",
      },
      {
        type: "term",
        term: "Regresión",
        definition: "un error que aparece en algo que antes funcionaba, como efecto de un cambio en otra parte del código.",
      },
      { type: "h2", text: "Un programa que revisa tu programa" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un detector de humo. No te pide que recorras la casa oliendo cada habitación: vigila solo, todo el tiempo, y suena apenas detecta algo. Un test automatizado es un detector para un comportamiento de tu código. Igual que el detector, solo vigila lo que se diseñó para vigilar: si no escribiste un test para los cupones, nadie avisa cuando se rompen.",
      },
      {
        type: "term",
        term: "Test automatizado",
        definition: "un pedacito de código que ejecuta otra parte de tu programa con datos conocidos y comprueba que el resultado sea el esperado. Si no lo es, avisa.",
      },
      {
        type: "p",
        text: "Así se ve uno. No te preocupes por cada palabra: en la próxima lección vas a escribirlo tú. Lo importante es la idea: llamamos a la función con datos que conocemos y decimos qué resultado esperamos.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { it, expect } from "vitest";
import { aplicarCupon } from "./carrito";

it("un cupón del 10 % deja un total de 1000 en 900", () => {
  expect(aplicarCupon(1000, 10)).toBe(900);
});`,
        caption: "Un test: ejecuta `aplicarCupon` con datos conocidos y comprueba el resultado.",
      },
      {
        type: "p",
        text: "Si mañana alguien cambia el cálculo del envío y rompe los cupones, este test falla en segundos, en la computadora de quien hizo el cambio, antes de que llegue a ningún cliente.",
      },
      {
        type: "check",
        question: "En la historia de la tienda, ¿qué habría evitado el problema de los cupones?",
        options: [
          "Probar con más cuidado el cálculo del envío antes de subirlo a producción.",
          "Tener un test automatizado de los cupones que se ejecute con cada cambio.",
          "No tocar nunca el código que ya funciona, aunque haya que agregar algo nuevo.",
        ],
        answer: 1,
        explanation: "El envío sí se probó bien; lo que se rompió fue otra cosa. Un test de los cupones, que corre solo en cada cambio, detecta la regresión aunque nadie se acuerde de revisar esa parte.",
      },
      { type: "h2", text: "Probar a mano frente a tests automatizados" },
      {
        type: "p",
        text: "Probar a mano no está mal: sirve para explorar y para ver si algo se siente bien. Pero tiene un límite claro: cuesta lo mismo cada vez y depende de que alguien se acuerde. Un test se escribe una vez y se ejecuta miles de veces gratis.",
      },
      {
        type: "compare",
        caption: "Lo que cambia al automatizar las pruebas",
        columns: ["Probar a mano", "Test automatizado"],
        rows: [
          { label: "Cuánto tarda", values: ["Minutos por cada revisión", "Milisegundos o segundos"] },
          { label: "Cuántas cosas revisa", values: ["Lo que te acuerdas de mirar", "Todo lo que tiene un test, siempre"] },
          { label: "Si cambia el equipo", values: ["Se pierde lo que sabía cada persona", "Queda escrito en el código"] },
          { label: "Para qué es bueno", values: ["Explorar, probar la experiencia", "Repetir comprobaciones sin error"] },
        ],
      },
      {
        type: "p",
        text: "Hay un beneficio menos obvio: los tests te dejan **cambiar código sin miedo**. Si quieres reordenar una función enredada y los tests siguen pasando, sabes que no rompiste su comportamiento. Sin tests, muchos equipos dejan de mejorar su código porque tocarlo da pánico.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un test que pasa no demuestra que tu código no tenga errores: demuestra que funciona en los casos que probaste. Por eso, buena parte de esta ruta trata de **qué** casos probar, no solo de cómo escribir tests.",
      },
      {
        type: "try",
        prompt: "Piensa en una app que usas seguido, por ejemplo la de tu banco. Elige una función (transferir, ver el saldo) y escribe tres cosas que un test debería comprobar.",
        answer: "Para una transferencia, por ejemplo: que el saldo de origen baja exactamente el monto enviado; que no se puede transferir más de lo que hay en la cuenta; que no se acepta un monto negativo ni cero. Fíjate que dos de las tres son casos de error: ahí suelen esconderse los bugs.",
      },
      {
        type: "check",
        question: "Tu equipo tiene buenos tests automatizados. ¿Para qué sigue teniendo sentido probar a mano?",
        options: [
          "Para nada: con buenos tests, probar a mano es perder el tiempo que podrías usar en escribir más tests.",
          "Para explorar la app y encontrar problemas que a nadie se le ocurrió testear, o que dependen de cómo se siente usarla.",
          "Para volver a revisar a mano todo lo que ya cubren los tests, por si acaso alguno se equivoca al comparar.",
        ],
        answer: 1,
        explanation: "Repetir a mano lo que ya revisa un test no aporta nada. Probar a mano sirve para lo que un test no puede: descubrir casos nuevos y juzgar la experiencia. Cuando encuentras un bug así, lo ideal es escribirle un test.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es un test y para qué sirve. En la próxima lección vas a instalar una herramienta, escribir tu primer test, verlo pasar y, sobre todo, verlo fallar y entender qué te dice.",
      },
    ],
    keyTakeaways: [
      "Una regresión es un error nuevo en algo que antes funcionaba, causado por otro cambio.",
      "Un test automatizado ejecuta tu código con datos conocidos y comprueba el resultado esperado.",
      "Los tests se escriben una vez y se repiten gratis; por eso te dejan cambiar código sin miedo.",
      "Un test solo vigila lo que probaste: elegir bien los casos es tan importante como escribirlos.",
    ],
  },
  {
    slug: "testing-tu-primer-test-con-vitest",
    title: "Tu primer test con Vitest",
    summary: "Instala Vitest, escribe y ejecuta tu primer test, y aprende a leer el mensaje que aparece cuando un test falla.",
    skillId: "testing",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "instalar Vitest en un proyecto, escribir un test, ejecutarlo y leer el mensaje de error cuando falla.",
    blocks: [
      {
        type: "p",
        text: "Tienes una función que convierte precios en pesos a un texto como «$ 1.500». La usas en toda la tienda: el carrito, los correos, las facturas. Quieres asegurarte de que siempre funcione. Para eso necesitas dos cosas: el test, y algo que lo ejecute.",
      },
      {
        type: "term",
        term: "Test runner",
        definition: "el programa que busca los archivos de tests de tu proyecto, los ejecuta y te muestra cuáles pasaron y cuáles fallaron.",
      },
      {
        type: "p",
        text: "En proyectos de JavaScript y TypeScript, uno de los runners más usados hoy es **Vitest**. Otros lenguajes tienen el suyo (pytest en Python, JUnit en Java), y funcionan con las mismas ideas que vas a ver aquí.",
      },
      { type: "h2", text: "Instalar y escribir el test" },
      {
        type: "p",
        text: "Vitest se instala como dependencia de desarrollo, porque solo se usa mientras programas, no en la app que usa la gente. En la terminal, dentro de tu proyecto:",
      },
      {
        type: "code",
        lang: "bash",
        code: `npm install -D vitest
npx vitest`,
        caption: "Instala Vitest y lo ejecuta. Se queda mirando tus archivos y repite los tests cuando guardas.",
      },
      {
        type: "p",
        text: "Vitest busca archivos cuyo nombre termina en `.test.ts` (o `.test.js`). La costumbre es ponerlos junto al archivo que prueban: `precio.ts` y `precio.test.ts`. Este es el test:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// precio.test.ts
import { describe, it, expect } from "vitest";
import { formatearPrecio } from "./precio";

describe("formatearPrecio", () => {
  it("agrega el signo y el separador de miles", () => {
    expect(formatearPrecio(1500)).toBe("$ 1.500");
  });
});`,
      },
      {
        type: "list",
        items: [
          "`describe` agrupa los tests de una misma función, como una carpeta.",
          "`it` define un test. El texto dice qué comportamiento se espera.",
          "`expect(valor).toBe(esperado)` compara el resultado real con el que esperas.",
        ],
      },
      {
        type: "term",
        term: "Aserción",
        definition: "la línea del test que comprueba algo, como `expect(x).toBe(y)`. Si la comprobación no se cumple, el test falla.",
      },
      {
        type: "check",
        question: "Creas `carrito.ts` con tu función y, al lado, `carrito-pruebas.ts` con los tests. Ejecutas `npx vitest` y dice que no encontró tests. ¿Por qué?",
        options: [
          "Porque los tests tienen que estar en una carpeta llamada `tests` en la raíz del proyecto, no al lado del código.",
          "Porque Vitest busca archivos que terminan en `.test.ts` y el tuyo no sigue ese nombre.",
          "Porque falta compilar el TypeScript a JavaScript con `tsc` antes de ejecutar los tests.",
        ],
        answer: 1,
        explanation: "Vitest encuentra los tests por el nombre del archivo. Renómbralo a `carrito.test.ts`. No hace falta una carpeta especial ni compilar antes: Vitest entiende TypeScript directamente.",
      },
      { type: "h2", text: "Leer un test que falla" },
      {
        type: "p",
        text: "Supón que alguien cambia la función y ahora devuelve «$1.500», sin espacio. El test falla y Vitest te muestra algo así:",
      },
      {
        type: "code",
        lang: "text",
        code: `FAIL  precio.test.ts > formatearPrecio > agrega el signo y el separador de miles
AssertionError: expected '$1.500' to be '$ 1.500'

Expected: "$ 1.500"
Received: "$1.500"

 ❯ precio.test.ts:7:34`,
        caption: "Qué test falló, qué se esperaba, qué se obtuvo y en qué línea.",
      },
      {
        type: "p",
        text: "Léelo de arriba hacia abajo. Primero, **qué test** falló (archivo, grupo y nombre). Después, la diferencia: `Expected` es lo que dijiste que esperabas y `Received` es lo que la función devolvió de verdad. Al final, la línea exacta. Con eso, casi siempre sabes qué pasó sin abrir el código.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Haz fallar tu test a propósito al menos una vez: cambia el valor esperado y mira que se ponga rojo. Un test que nunca viste fallar puede estar pasando por accidente, por ejemplo porque te olvidaste la línea del `expect`.",
      },
      {
        type: "try",
        prompt: "El test `formatearPrecio(0)` falla con `Expected: \"$ 0\"` y `Received: \"$ 0,00\"`. ¿El error está en el código o en el test? ¿Cómo lo decides?",
        answer: "Depende de qué se acordó que debe mostrar la tienda. El mensaje solo te dice que no coinciden. Si el equipo decidió mostrar precios sin decimales, el código está mal. Si se decidió mostrar siempre dos decimales, el que está mal es el test. Un test fallido es una pregunta, no siempre una acusación al código.",
      },
      {
        type: "check",
        question: "Un test falla con `Expected: 900` y `Received: 1000` al probar un cupón del 10 % sobre 1000. ¿Qué es lo más probable?",
        options: [
          "Que el cupón no se esté aplicando: la función devolvió el total sin descuento.",
          "Que Vitest esté calculando mal la resta cuando compara números grandes con decimales.",
          "Que el test esté mal escrito, porque 900 no es el 10 % de 1000 sino el 90 %.",
        ],
        answer: 0,
        explanation: "`Received` es lo que devolvió tu función: 1000, el total original. El descuento no se aplicó. Vitest no calcula nada, solo compara; y 900 sí es 1000 menos el 10 %.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya escribiste y ejecutaste un test. Ahora toca escribirlos bien: en la próxima lección vas a ver la estructura que usan casi todos los tests profesionales y cómo ponerles nombres que expliquen qué se rompió.",
      },
    ],
    keyTakeaways: [
      "Un test runner, como Vitest, encuentra los tests por el nombre del archivo y los ejecuta.",
      "`describe` agrupa, `it` define un test y `expect(...).toBe(...)` es la aserción que comprueba.",
      "Cuando un test falla, compara `Expected` (lo que esperabas) con `Received` (lo que pasó).",
      "Haz fallar cada test nuevo al menos una vez para saber que de verdad comprueba algo.",
    ],
  },
  {
    slug: "testing-arrange-act-assert",
    title: "La anatomía de un buen test",
    summary: "Preparar, actuar y comprobar: la estructura de casi todo test profesional y cómo nombrarlo para que un fallo se explique solo.",
    skillId: "testing",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "estructurar un test en preparar, actuar y comprobar, y ponerle un nombre que explique qué comportamiento se espera.",
    blocks: [
      {
        type: "p",
        text: "Llegas a un proyecto nuevo y un test falla. Se llama `test 3`. Tiene 40 líneas, crea cinco objetos, llama a tres funciones y comprueba siete cosas. Media hora después sigues sin saber qué se rompió. El test detectó un problema, pero no te ayuda a entenderlo.",
      },
      {
        type: "p",
        text: "Un buen test no solo avisa: explica. Para eso casi todos los equipos siguen la misma forma, que se lee igual en cualquier lenguaje.",
      },
      {
        type: "term",
        term: "Preparar, actuar, comprobar (AAA)",
        definition: "la estructura de un test en tres partes: preparas los datos, ejecutas lo que quieres probar y compruebas el resultado. En inglés: Arrange, Act, Assert.",
      },
      { type: "h2", text: "Las tres partes" },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como probar una receta. Primero preparas los ingredientes (preparar). Después cocinas (actuar). Al final pruebas el plato (comprobar). Si mezclas los pasos, por ejemplo pruebas mientras sigues agregando sal, no sabes qué causó el sabor.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `it("rechaza el retiro si supera el saldo", () => {
  // Preparar: una cuenta con 500 de saldo
  const cuenta = crearCuenta({ saldo: 500 });

  // Actuar: intentar retirar más de lo que hay
  const resultado = cuenta.retirar(800);

  // Comprobar: no se retiró nada
  expect(resultado.ok).toBe(false);
  expect(cuenta.saldo).toBe(500);
});`,
        caption: "Tres bloques separados por una línea en blanco. Se lee de arriba abajo como una historia.",
      },
      {
        type: "p",
        text: "Fíjate en tres detalles. El **actuar** es una sola línea: si necesitas varias acciones, quizá estás probando dos cosas. Las dos aserciones del final comprueban el mismo comportamiento desde dos lados. Y los datos son mínimos: solo lo necesario para este caso.",
      },
      {
        type: "check",
        question: "Un test crea un usuario, lo guarda, comprueba que se guardó, le cambia el email, comprueba el cambio, lo borra y comprueba que no existe. ¿Cuál es el problema?",
        options: [
          "Ninguno: cuantas más cosas comprueba un test, mejor, porque así cubres todo el ciclo del usuario de una vez.",
          "Mezcla tres comportamientos en un test: si falla, no sabes cuál se rompió. Conviene dividirlo en tres.",
          "Que no usa `describe` para agrupar los pasos, y sin eso Vitest no sabe en qué orden ejecutarlos.",
        ],
        answer: 1,
        explanation: "Cada test debería probar un comportamiento. Si guardar, editar y borrar viven en el mismo test, un fallo al editar te oculta si borrar funciona. Tres tests cortos te dan tres respuestas claras.",
      },
      { type: "h2", text: "Nombres que explican el fallo" },
      {
        type: "p",
        text: "El nombre del test es lo primero que ves cuando falla. Un buen nombre describe el **comportamiento esperado** en una situación, no cómo está programado. Debería entenderlo alguien que nunca vio el código.",
      },
      {
        type: "compare",
        caption: "Nombres de tests: de inútiles a útiles",
        columns: ["Nombre poco útil", "Nombre que explica"],
        rows: [
          { label: "Genérico", values: ["test 3", "rechaza el retiro si supera el saldo"] },
          { label: "Habla del código", values: ["llama a validarSaldo", "no cambia el saldo si el retiro falla"] },
          { label: "Demasiado vago", values: ["funciona bien", "aplica el envío gratis desde 30000"] },
        ],
      },
      {
        type: "try",
        prompt: "Tienes un test llamado `test login`. Comprueba que, con una contraseña equivocada, la respuesta dice «Credenciales inválidas» y no se crea la sesión. Escribe un nombre mejor.",
        answer: "Por ejemplo: «con una contraseña incorrecta no inicia sesión y muestra un error genérico». Dice la situación (contraseña incorrecta) y qué se espera (sin sesión, mensaje de error). Si falla, ya sabes qué buscar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: copiar la lógica de la función dentro del test para calcular el valor esperado, por ejemplo `expect(precioFinal(100)).toBe(100 * 1.21)`. Si la lógica está mal, el test está mal igual y pasa. Escribe el resultado esperado como un valor concreto: `toBe(121)`.",
      },
      {
        type: "check",
        question: "¿Cuál de estas aserciones es mejor para probar que un IVA del 21 % sobre 100 da 121?",
        options: [
          "`expect(conIva(100)).toBe(100 + 100 * 0.21)`",
          "`expect(conIva(100)).toBe(121)`",
          "`expect(conIva(100)).toBeTruthy()`",
        ],
        answer: 1,
        explanation: "El valor concreto (121) es independiente de cómo está programada la función. Repetir la fórmula en el test copia el posible error, y `toBeTruthy` acepta casi cualquier número.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cómo se escribe un test claro. Ahora la pregunta importante: ¿qué casos pruebas? Con un solo caso feliz no alcanza, y en la próxima lección vas a ver dónde suelen esconderse los errores.",
      },
    ],
    keyTakeaways: [
      "Un test tiene tres partes: preparar los datos, actuar (una sola acción) y comprobar el resultado.",
      "Cada test prueba un comportamiento: si falla, debe quedar claro qué se rompió.",
      "El nombre describe la situación y el resultado esperado, no cómo está programado.",
      "Escribe el valor esperado como un dato concreto, no repitiendo la fórmula del código.",
    ],
  },
  {
    slug: "testing-que-casos-probar",
    title: "Qué casos probar",
    summary: "Dónde se esconden los errores: el caso feliz, los valores frontera, las entradas vacías y las inválidas, escritos con it.each.",
    skillId: "testing",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "elegir los casos que vale la pena probar en una función y escribirlos como un test parametrizado con `it.each`.",
    blocks: [
      {
        type: "p",
        text: "La tienda tiene una regla: el envío es gratis en compras desde $30.000; si no, cuesta $2.500. Escribes un test con una compra de $50.000, ves que el envío da 0 y piensas: «listo». Pero el día del lanzamiento, una clienta paga $30.000 justos y le cobran el envío. El error estaba en el único lugar que no probaste.",
      },
      {
        type: "p",
        text: "Probar un solo caso típico se llama probar el **caso feliz**. Es necesario, pero los errores casi nunca viven ahí: viven en los bordes.",
      },
      {
        type: "term",
        term: "Valor frontera",
        definition: "el valor justo donde una regla cambia de comportamiento, y los que están al lado. En el ejemplo: 29.999, 30.000 y 30.001.",
      },
      { type: "h2", text: "Las cuatro familias de casos" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un control de edad en la entrada de un evento para mayores de 18. Nadie duda con alguien de 40 ni con alguien de 10. Las dudas aparecen con quien cumple 18 hoy, con quien no trae documento o con un documento ilegible. Los tests buenos revisan justo esas situaciones incómodas.",
      },
      {
        type: "list",
        items: [
          "**Caso feliz:** la entrada típica. Una compra de $50.000.",
          "**Fronteras:** justo antes, en y después del límite. $29.999, $30.000 y $30.001.",
          "**Vacíos o extremos:** cero, una lista vacía, un texto vacío. Un carrito de $0.",
          "**Inválidos:** datos que no deberían llegar. Un monto negativo: ¿la función da un error claro?",
        ],
      },
      {
        type: "check",
        question: "Una función acepta contraseñas de 8 a 64 caracteres. ¿Qué conjunto de casos es mejor?",
        options: [
          "Una contraseña de 12 caracteres.",
          "Contraseñas de 7, 8, 64 y 65 caracteres, y una vacía.",
          "Diez contraseñas distintas de entre 10 y 20 caracteres.",
        ],
        answer: 1,
        explanation: "Los errores típicos, como escribir `<` en lugar de `<=`, aparecen en los límites. Probar 7, 8, 64 y 65 los atrapa. Diez casos en el medio prueban diez veces lo mismo.",
      },
      { type: "h2", text: "Muchos casos, un solo test" },
      {
        type: "p",
        text: "Escribir un `it` por cada caso repite mucho código. Cuando varios casos siguen la misma forma (entrada y resultado esperado), conviene una tabla.",
      },
      {
        type: "term",
        term: "Test parametrizado",
        definition: "un test que se ejecuta una vez por cada fila de una tabla de datos. Cada fila aparece como un test separado en el resultado.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { describe, it, expect } from "vitest";
import { costoEnvio } from "./envio";

describe("costoEnvio", () => {
  it.each([
    [29_999, 2_500], // justo debajo del límite
    [30_000, 0],     // en el límite: ya es gratis
    [30_001, 0],
    [0, 2_500],      // carrito vacío
  ])("con una compra de %i cobra %i", (compra, esperado) => {
    expect(costoEnvio(compra)).toBe(esperado);
  });

  it("rechaza montos negativos", () => {
    expect(() => costoEnvio(-1)).toThrow("Monto inválido");
  });
});`,
        caption: "`it.each` recibe filas `[entrada, esperado]`. `%i` muestra cada número en el nombre del test.",
      },
      {
        type: "p",
        text: "Cada fila se ejecuta como un test con su propio nombre, por ejemplo «con una compra de 30000 cobra 0». Si una falla, sabes cuál. Los guiones bajos en `30_000` son solo para leer mejor el número. El caso inválido va aparte porque comprueba otra cosa: que se lance un error.",
      },
      {
        type: "callout",
        tone: "info",
        text: "¿Qué hace la función con un monto como $30.000,50? Decidirlo es parte del trabajo. Escribir casos te obliga a hacer preguntas que la regla original no respondía, y muchas veces descubres un error en la especificación antes que en el código.",
      },
      {
        type: "try",
        prompt: "Una función `puedeVotar(edad)` devuelve verdadero desde los 16 años. Escribe la lista de edades que probarías y qué debería devolver cada una.",
        answer: "15 → falso, 16 → verdadero, 17 → verdadero (fronteras); 40 → verdadero (caso feliz); 0 → falso (extremo). Y como inválidos: -1 o una edad no entera, donde la función debería dar un error claro en lugar de devolver verdadero o falso.",
      },
      {
        type: "check",
        question: "Tu compañero probó `costoEnvio` con 10.000, 20.000, 50.000 y 80.000. Todos pasan. ¿Qué le dirías?",
        options: [
          "Que está perfecto: cuatro casos son suficientes, porque ya cubren montos chicos, medianos y grandes.",
          "Que le faltan los valores alrededor de 30.000 y un monto negativo, donde suelen estar los errores.",
          "Que agregue 100.000 y 200.000 para estar más seguro de que los montos grandes también funcionan.",
        ],
        answer: 1,
        explanation: "Cuatro casos lejos del límite prueban dos veces cada lado de la regla. El error de cobrar el envío en $30.000 justos pasaría desapercibido. Más números grandes no agregan información.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora usaste `toBe` para casi todo. Pero comparar objetos, números con decimales, errores o funciones asíncronas tiene sus trampas. En la próxima lección vas a ver qué aserción usar en cada caso para que un test verde signifique algo.",
      },
    ],
    keyTakeaways: [
      "El caso feliz es necesario, pero los errores suelen esconderse en los bordes.",
      "Prueba justo antes, en y después de cada límite, además de vacíos e inválidos.",
      "Con `it.each` escribes muchos casos de la misma forma como filas de una tabla.",
      "Pensar los casos te obliga a aclarar reglas que nadie había definido.",
    ],
  },
  // ───────────────────────────── Tests unitarios de verdad ─────────────────────────────
  {
    slug: "testing-aserciones-utiles",
    title: "Aserciones que dicen la verdad",
    summary: "toBe, toEqual, toBeCloseTo y toThrow: qué aserción usar en cada caso y cómo probar código asíncrono sin falsos verdes.",
    skillId: "testing",
    level: "principiante",
    minutes: 7,
    module: "Tests unitarios de verdad",
    objective: "elegir el matcher adecuado para objetos, decimales y errores, y probar funciones asíncronas sin que un test pase por accidente.",
    blocks: [
      {
        type: "p",
        text: "Escribes un test para una función que arma un pedido: `expect(crearPedido()).toBe({ total: 900 })`. Falla, aunque el objeto que imprime es idéntico. Cambias otro test por `toBeTruthy()` y pasa siempre, incluso cuando el código está mal. Las dos cosas tienen la misma causa: elegiste mal la comparación.",
      },
      {
        type: "term",
        term: "Matcher",
        definition: "la parte de la aserción que dice cómo comparar: `toBe`, `toEqual`, `toThrow`… Cada uno responde una pregunta distinta.",
      },
      { type: "h2", text: "Igual no siempre es igual" },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina dos llaves recién hechas a partir del mismo molde. ¿Son «la misma llave»? Son iguales en forma, pero son dos objetos distintos. `toBe` pregunta «¿es exactamente esta misma llave?». `toEqual` pregunta «¿tienen la misma forma?».",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// Números y textos: toBe compara el valor
expect(sumar(2, 3)).toBe(5);

// Objetos y listas: toEqual compara el contenido
expect(crearPedido(900)).toEqual({ total: 900, estado: "nuevo" });

// Decimales: toBeCloseTo tolera el error de redondeo
expect(0.1 + 0.2).toBeCloseTo(0.3);

// Errores: la llamada va dentro de una función flecha
expect(() => retirar(-5)).toThrow("Monto inválido");`,
      },
      {
        type: "list",
        items: [
          "`toBe` sirve para números, textos y booleanos. Con objetos falla, porque compara si son el mismo objeto en memoria.",
          "`toEqual` revisa el contenido, campo por campo. Es lo que quieres casi siempre con objetos y listas.",
          "`toBeCloseTo` existe porque las computadoras guardan decimales con pequeños errores: `0.1 + 0.2` da `0.30000000000000004`.",
          "`toThrow` necesita recibir una función que el test pueda ejecutar y observar.",
        ],
      },
      {
        type: "check",
        question: "Escribes `expect(retirar(-5)).toThrow()` y el test termina con un error en lugar de pasar. ¿Por qué?",
        options: [
          "Porque `toThrow` solo funciona con funciones asíncronas, y `retirar` es una función común que devuelve su valor al instante.",
          "Porque `retirar(-5)` se ejecuta antes de llegar a `expect` y el error explota ahí. Hay que pasar `() => retirar(-5)`.",
          "Porque falta indicar el mensaje exacto del error, y sin ese texto `toThrow` no sabe qué error esperar.",
        ],
        answer: 1,
        explanation: "Sin la flecha, JavaScript llama a `retirar` primero y el error interrumpe el test antes de que `expect` pueda atraparlo. Con `() => retirar(-5)`, es `expect` quien la ejecuta y comprueba que lance.",
      },
      { type: "h2", text: "Código asíncrono: el falso verde" },
      {
        type: "p",
        text: "Muchas funciones devuelven una **promesa**: el resultado llega después, como cuando consultas una base de datos. Si el test no espera ese resultado, termina antes de que llegue y pasa sin haber comprobado nada.",
      },
      {
        type: "term",
        term: "Falso verde",
        definition: "un test que pasa aunque el código esté mal, porque en realidad no comprueba lo que parece.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// ✅ El test es async y espera con await
it("devuelve el usuario por id", async () => {
  const usuario = await buscarUsuario(1);
  expect(usuario.nombre).toBe("Ana");
});

// ✅ Para un error asíncrono: await + rejects
it("falla si el usuario no existe", async () => {
  await expect(buscarUsuario(999)).rejects.toThrow("No encontrado");
});`,
        caption: "Sin el `await` delante del segundo `expect`, el test terminaría antes de comprobar el error.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Desconfía de `toBeTruthy()` y `toBeDefined()` como única aserción. Pasan con casi cualquier valor: un pedido con el total equivocado sigue siendo «verdadero». Úsalos solo cuando de verdad lo único que importa es que algo exista.",
      },
      {
        type: "try",
        prompt: "Este test pasa siempre, incluso si `guardarPedido` falla: `it(\"guarda el pedido\", () => { expect(guardarPedido(p)).resolves.toEqual({ ok: true }); })`. ¿Qué le falta?",
        answer: "Le faltan dos cosas: que la función del test sea `async` y un `await` delante de `expect(...)`. Sin eso, el test termina antes de que la promesa se resuelva, y el resultado de la comprobación llega cuando ya nadie lo mira.",
      },
      {
        type: "check",
        question: "`calcularTotal()` devuelve `{ subtotal: 1000, envio: 0 }`. ¿Qué aserción usas?",
        options: [
          "`expect(calcularTotal()).toBe({ subtotal: 1000, envio: 0 })`",
          "`expect(calcularTotal()).toEqual({ subtotal: 1000, envio: 0 })`",
          "`expect(calcularTotal()).toBeTruthy()`, porque el objeto existe",
        ],
        answer: 1,
        explanation: "`toEqual` compara el contenido del objeto. `toBe` fallaría porque son dos objetos distintos aunque iguales, y `toBeTruthy` pasaría con cualquier objeto, incluso uno con valores equivocados.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya escribes tests que comprueban lo correcto. En la próxima lección vas a dar vuelta el orden de siempre: escribir el test **antes** que el código, una técnica llamada TDD que cambia cómo diseñas.",
      },
    ],
    keyTakeaways: [
      "`toBe` compara valores simples; `toEqual`, el contenido de objetos y listas.",
      "Usa `toBeCloseTo` con decimales y `toThrow` con la llamada dentro de una función flecha.",
      "Con promesas, el test debe ser `async` y usar `await`, también con `resolves` y `rejects`.",
      "Las aserciones débiles como `toBeTruthy` producen falsos verdes: prefiere valores concretos.",
    ],
  },
  {
    slug: "testing-tdd-rojo-verde-refactor",
    title: "TDD: rojo, verde, refactor",
    summary: "Escribe el test antes que el código: el ciclo rojo, verde, refactor aplicado a una regla de negocio y a la corrección de un bug.",
    skillId: "testing",
    level: "intermedio",
    minutes: 8,
    module: "Tests unitarios de verdad",
    objective: "aplicar el ciclo rojo, verde, refactor para construir una regla de negocio paso a paso y para corregir un bug con un test de regresión.",
    blocks: [
      {
        type: "p",
        text: "Te piden una función que valide códigos de cupón: tienen que ser de 6 a 10 letras o números, sin espacios, y no importan mayúsculas o minúsculas. Lo normal es escribir la función entera, probarla un poco y descubrir después que olvidaste un caso. Hay otra forma: empezar por los tests.",
      },
      {
        type: "term",
        term: "TDD (desarrollo guiado por tests)",
        definition: "una forma de trabajar en la que escribes un test pequeño antes del código que lo hace pasar, y avanzas en ciclos muy cortos.",
      },
      { type: "h2", text: "El ciclo de tres pasos" },
      {
        type: "diagram",
        caption: "Cada vuelta del ciclo dura pocos minutos. Al terminar el refactor, empiezas otra vez con el siguiente comportamiento.",
        layout: "flow",
        nodes: [
          { label: "Rojo", sub: "un test nuevo que falla", highlight: true },
          { label: "Verde", sub: "el código mínimo para pasar" },
          { label: "Refactor", sub: "mejorar sin cambiar lo que hace" },
        ],
      },
      {
        type: "term",
        term: "Refactorizar",
        definition: "cambiar cómo está escrito el código (nombres, orden, duplicación) sin cambiar lo que hace. Los tests en verde confirman que no rompiste nada.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Rojo:** escribes un test para un comportamiento que todavía no existe y lo ejecutas. Tiene que fallar, y por el motivo esperado.",
          "**Verde:** escribes lo mínimo para que pase. Aunque sea feo.",
          "**Refactor:** con todo en verde, ordenas el código. Si algo se rompe, lo sabes al instante.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como armar un mueble verificando cada paso con el instructivo: atornillas una pieza, compruebas que quedó firme y recién ahí sigues. Si algo falla, sabes que fue la última pieza. Sin ese control, descubres el problema al final y tienes que desarmar todo.",
      },
      {
        type: "check",
        question: "Escribes un test nuevo, lo ejecutas y pasa enseguida, sin haber escrito código. ¿Qué deberías pensar?",
        options: [
          "Que tuviste suerte y puedes seguir con el siguiente test, porque si pasa es que el código ya está bien.",
          "Que algo raro pasa: o el comportamiento ya existía, o el test no comprueba lo que crees.",
          "Que TDD no sirve para este caso y conviene escribir el código primero y los tests después.",
        ],
        answer: 1,
        explanation: "En TDD, ver el rojo primero confirma que el test es capaz de fallar. Si pasa sin código nuevo, quizá olvidaste un `await`, la aserción es débil o estás probando algo que ya funcionaba.",
      },
      { type: "h2", text: "Un ejemplo, paso a paso" },
      {
        type: "p",
        text: "Así quedan los tests y el código del validador después de varias vueltas. Cada test se escribió primero, se vio fallar y después se agregó lo justo al código.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// cupon.test.ts (cada it nació en rojo)
it("acepta letras y números", () => expect(esCuponValido("VERANO26")).toBe(true));
it("no distingue mayúsculas", () => expect(esCuponValido("verano26")).toBe(true));
it("rechaza menos de 6", () => expect(esCuponValido("ABC12")).toBe(false));
it("rechaza más de 10", () => expect(esCuponValido("ABCDEFGHIJK")).toBe(false));
it("rechaza espacios", () => expect(esCuponValido("VERANO 26")).toBe(false));

// cupon.ts
export function esCuponValido(codigo: string): boolean {
  return /^[a-z0-9]{6,10}$/i.test(codigo);
}`,
        caption: "La versión final es una sola línea. Llegó ahí en el paso de refactor, con todos los tests protegiendo el cambio.",
      },
      {
        type: "p",
        text: "En las primeras vueltas, el código era una cadena de `if` que revisaba el largo y los caracteres. Cuando los cinco tests estuvieron en verde, se reemplazó todo por una expresión regular. Si esa línea tuviera un error, algún test se pondría rojo de inmediato.",
      },
      { type: "h2", text: "TDD para corregir bugs" },
      {
        type: "p",
        text: "Donde TDD rinde más, incluso en equipos que no lo usan siempre, es al corregir errores. Llega el reporte: «el cupón `navidad` no funciona». Antes de tocar el código, escribes un test que reproduce el problema. Lo ves fallar. Recién entonces lo arreglas.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Ese test se queda en el proyecto para siempre como **test de regresión**: si alguien vuelve a introducir el mismo error, falla. Un bug arreglado sin test tiene buenas chances de volver.",
      },
      {
        type: "try",
        prompt: "Un usuario reporta que el cupón «VERANO26 » (con un espacio al final, copiado de un correo) es rechazado. El equipo decide que hay que aceptarlo. ¿Qué haces primero, siguiendo TDD?",
        answer: "Primero escribes un test rojo: `expect(esCuponValido(\"VERANO26 \")).toBe(true)`, y lo ves fallar. Después cambias el código lo mínimo, por ejemplo aplicando `codigo.trim()` antes de validar. Ojo: el test que rechaza espacios en el medio debe seguir pasando.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "TDD no es «escribir todos los tests primero». Es un test a la vez, en ciclos de minutos. Escribir veinte tests de golpe y después el código pierde la gracia: no recibes la señal de cada paso.",
      },
      {
        type: "check",
        question: "¿En cuál de estas tareas TDD suele dar más valor?",
        options: [
          "Probar a qué color de botón responden mejor los usuarios en la página de compra.",
          "Implementar el cálculo de intereses de un préstamo, con reglas claras y muchos casos.",
          "Explorar si una librería nueva sirve para el proyecto, armando un prototipo rápido para descartarlo.",
        ],
        answer: 1,
        explanation: "TDD brilla con lógica de reglas claras, donde cada regla se vuelve un test. Para explorar o experimentar con diseño, escribir tests antes suele frenar: ahí primero se aprende y después se testea.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El validador de cupones era fácil de testear porque solo recibe un texto y devuelve un resultado. Pero mucho código real consulta bases de datos, lee la hora o llama a otras APIs. En la próxima lección vas a ver cómo escribir código que se deje testear.",
      },
    ],
    keyTakeaways: [
      "TDD avanza en ciclos cortos: un test que falla, el código mínimo para pasarlo y una mejora.",
      "Ver el test en rojo primero confirma que de verdad es capaz de detectar un error.",
      "Refactorizar con los tests en verde te deja mejorar el código sin miedo.",
      "Ante un bug, primero un test que lo reproduce; ese test evita que el error vuelva.",
    ],
  },
];

export default lessons;
