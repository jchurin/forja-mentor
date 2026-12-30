import type { Lesson } from "../../types";

/**
 * Testing (formato guiado), parte B: resto de "Tests unitarios de verdad" y la pirámide de testing.
 * Plan: docs/curriculum/testing.md. Ver docs/LESSON_GUIDE.md.
 */
const lessons: Lesson[] = [
  {
    slug: "testing-codigo-testeable",
    title: "Código fácil de testear",
    summary: "Por qué cierto código es imposible de testear y cómo arreglarlo: separar la lógica de los efectos e inyectar las dependencias.",
    skillId: "testing",
    level: "intermedio",
    minutes: 7,
    module: "Tests unitarios de verdad",
    objective: "separar la lógica de una función de sus efectos e inyectar sus dependencias para poder probarla sin base de datos, red ni reloj real.",
    blocks: [
      {
        type: "p",
        text: "Una app de turnos médicos manda un SMS dos horas antes de cada cita. Quieres testear esa regla. Pero la función busca los turnos en la base de datos de verdad, mira la hora real de la computadora y envía SMS reales. Para probarla tendrías que esperar a que sean las 8:00 y mandarle mensajes a pacientes.",
      },
      {
        type: "p",
        text: "El problema no está en los tests: está en cómo se escribió la función. Mezcla la **decisión** (a quién avisar) con las **acciones** (leer la base, mirar el reloj, mandar SMS).",
      },
      {
        type: "term",
        term: "Efecto secundario",
        definition: "algo que una función hace fuera de sí misma: guardar en una base de datos, enviar un mensaje, leer la hora actual o escribir un archivo.",
      },
      {
        type: "term",
        term: "Función pura",
        definition: "una función que, con los mismos datos de entrada, siempre devuelve el mismo resultado y no tiene efectos secundarios. Es la más fácil de testear.",
      },
      { type: "h2", text: "Separar la decisión de la acción" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cocina de restaurante. El chef decide qué platos salen y el mesero los lleva a las mesas. Si quieres evaluar al chef, no necesitas abrir el restaurante: le das los pedidos y miras los platos. Separar la lógica (el chef) de los efectos (el mesero) te deja probar cada uno por su lado.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// ❌ Antes: decide y actúa a la vez. No se puede testear sin efectos reales.
export async function enviarRecordatorios() {
  const turnos = await db.turnos.deHoy();
  for (const t of turnos) {
    if (t.inicio.getTime() - Date.now() <= 2 * 60 * 60 * 1000) {
      await sms.enviar(t.telefono, "Tu turno es en menos de 2 horas");
    }
  }
}`,
      },
      {
        type: "p",
        text: "La regla importante, «faltan dos horas o menos», está enterrada entre la base de datos, el reloj y el envío de SMS. La solución es sacarla a una función pura que recibe los turnos y la hora como datos:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `const DOS_HORAS = 2 * 60 * 60 * 1000;

// ✅ La decisión: pura, se prueba con datos inventados
export function turnosPorAvisar(turnos: Turno[], ahora: Date): Turno[] {
  return turnos.filter((t) => t.inicio.getTime() - ahora.getTime() <= DOS_HORAS);
}

// La acción: recibe lo que necesita en lugar de buscarlo
export async function enviarRecordatorios(deps: { repo: RepoTurnos; sms: Sms; ahora: Date }) {
  const turnos = await deps.repo.deHoy();
  for (const t of turnosPorAvisar(turnos, deps.ahora)) {
    await deps.sms.enviar(t.telefono, "Tu turno es en menos de 2 horas");
  }
}`,
        caption: "La regla queda en una función pura. La parte con efectos recibe sus dependencias como parámetros.",
      },
      {
        type: "check",
        question: "Con el código nuevo, ¿cómo pruebas que se avisa a un turno que empieza en 90 minutos?",
        options: [
          "Esperas a que falten 90 minutos para un turno real de la base y revisas en tu teléfono si llegó el SMS de aviso.",
          "Llamas a `turnosPorAvisar` con un turno inventado y un `ahora` 90 minutos antes, y compruebas que está en el resultado.",
          "No se puede probar sin una base de datos con turnos reales y un proveedor de SMS configurado.",
        ],
        answer: 1,
        explanation: "Como `turnosPorAvisar` es pura, le pasas los datos que quieras, incluida la hora. El test corre en milisegundos y no envía nada a nadie.",
      },
      { type: "h2", text: "Inyectar las dependencias" },
      {
        type: "term",
        term: "Inyección de dependencias",
        definition: "pasarle a una función o clase las cosas externas que usa (base de datos, servicio de SMS, reloj) en lugar de que las busque o cree ella misma.",
      },
      {
        type: "p",
        text: "En `enviarRecordatorios`, el repositorio de turnos, el servicio de SMS y la hora llegan como parámetros. En producción le pasas los reales. En un test le pasas versiones de prueba: un repositorio con tres turnos inventados y un SMS que no envía nada, solo anota a quién le escribirías.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Una buena señal de diseño: si para testear una función necesitas preparar medio sistema, la función hace demasiado. La dificultad para testear casi siempre es un aviso de que el código está demasiado mezclado.",
      },
      {
        type: "try",
        prompt: "Una función `cerrarCaja()` lee las ventas del día desde la base de datos, suma los totales, resta los reembolsos y envía el resultado por correo al gerente. ¿Qué parte sacarías como función pura y qué recibiría?",
        answer: "La función pura sería algo como `calcularCierre(ventas, reembolsos)`, que recibe las listas y devuelve el total. Es donde están las reglas y donde conviene la mayoría de los tests. `cerrarCaja` quedaría como una función delgada que recibe el repositorio y el servicio de correo, lee, llama a `calcularCierre` y envía.",
      },
      {
        type: "check",
        question: "¿Cuál de estas funciones es pura?",
        options: [
          "`function saludo() { return \"Hola, son las \" + new Date().getHours(); }`",
          "`function iva(monto) { return monto * 0.21; }`",
          "`function guardar(p) { db.insert(p); return true; }`",
        ],
        answer: 1,
        explanation: "`iva` siempre devuelve lo mismo para el mismo monto y no toca nada externo. `saludo` depende de la hora actual, así que cambia según cuándo la llames, y `guardar` escribe en una base de datos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hablamos de «versiones de prueba» de la base de datos y del servicio de SMS. Tienen nombre: dobles de prueba. En la próxima lección vas a ver los tres tipos principales y cómo crearlos con Vitest.",
      },
    ],
    keyTakeaways: [
      "El código difícil de testear suele mezclar decisiones con efectos secundarios.",
      "Saca las reglas a funciones puras: reciben datos, devuelven resultados y se prueban en milisegundos.",
      "Inyecta las dependencias (base de datos, servicios, reloj) en lugar de crearlas adentro.",
      "Si testear algo exige montar medio sistema, el diseño te está pidiendo separar responsabilidades.",
    ],
  },
  {
    slug: "testing-dobles-de-prueba",
    title: "Dobles de prueba: stubs, mocks y fakes",
    summary: "Cómo reemplazar en un test una base de datos, una API o un servicio de correo: qué es un stub, un mock y un fake, y cómo crearlos con vi.fn.",
    skillId: "testing",
    level: "intermedio",
    minutes: 8,
    module: "Tests unitarios de verdad",
    objective: "elegir entre stub, mock y fake según lo que quieras comprobar, y crearlos en Vitest con `vi.fn`.",
    blocks: [
      {
        type: "p",
        text: "Tu función de checkout convierte el precio a dólares con una API de tipo de cambio y, al final, manda un correo de confirmación. En el test no quieres llamar a la API real (es lenta y el valor cambia cada día) ni mandar correos de verdad. Necesitas algo que ocupe su lugar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "En el cine, cuando una escena es peligrosa, entra un doble de riesgo: se parece lo suficiente al actor para que la escena funcione, sin arriesgar al actor real. En los tests pasa lo mismo: reemplazas una dependencia real por una versión controlada que se comporta como necesitas.",
      },
      {
        type: "term",
        term: "Doble de prueba",
        definition: "cualquier objeto que reemplaza a una dependencia real durante un test. Hay varios tipos según lo que hagan.",
      },
      { type: "h2", text: "Tres tipos de dobles" },
      {
        type: "term",
        term: "Stub",
        definition: "un doble que devuelve una respuesta fija. «Cuando te pregunten el dólar, responde 1200.» No comprueba nada: solo alimenta al código con datos.",
      },
      {
        type: "term",
        term: "Mock",
        definition: "un doble que además anota cómo lo llamaron, para que el test compruebe, por ejemplo, que se envió un correo a cierta dirección.",
      },
      {
        type: "term",
        term: "Fake",
        definition: "una versión simplificada pero funcional de la dependencia, como un repositorio que guarda los datos en una lista en memoria en lugar de una base de datos.",
      },
      {
        type: "compare",
        caption: "Qué doble usar según la pregunta del test",
        columns: ["Qué hace", "Úsalo cuando…"],
        rows: [
          { label: "Stub", values: ["Devuelve valores fijos", "tu código necesita un dato de afuera (el tipo de cambio)"] },
          { label: "Mock", values: ["Registra las llamadas", "lo importante es que se haya hecho algo (enviar el correo)"] },
          { label: "Fake", values: ["Funciona de verdad, pero simple", "el código guarda y lee varias veces (un repositorio)"] },
        ],
      },
      {
        type: "check",
        question: "Quieres comprobar que, al cancelar un pedido, se avisa al depósito llamando a `deposito.liberarStock(idPedido)`. ¿Qué doble necesitas?",
        options: [
          "Un stub que devuelva un valor fijo, así el test no depende del depósito real.",
          "Un mock, para comprobar que se llamó a `liberarStock` con el id correcto.",
          "Ninguno: llamas al depósito real y después revisas si el stock volvió a subir.",
        ],
        answer: 1,
        explanation: "Lo que quieres verificar es una acción hacia afuera, no un valor devuelto. Un mock registra la llamada y sus argumentos para que el test los revise. Llamar al depósito real liberaría stock de verdad.",
      },
      { type: "h2", text: "Crearlos con vi.fn" },
      {
        type: "p",
        text: "En Vitest, `vi.fn()` crea una función falsa que recuerda cada llamada. Puedes decirle qué devolver y después preguntarle cómo la usaron. Con la inyección de dependencias de la lección anterior, basta con pasarla como parámetro:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { it, expect, vi } from "vitest";
import { confirmarCompra } from "./checkout";

it("cobra en dólares y envía la confirmación", async () => {
  const cambio = { dolar: vi.fn().mockResolvedValue(1200) }; // stub
  const correo = { enviar: vi.fn().mockResolvedValue(undefined) }; // mock

  const total = await confirmarCompra({ pesos: 24_000, email: "ana@ejemplo.com" }, { cambio, correo });

  expect(total).toBe(20); // 24.000 / 1.200
  expect(correo.enviar).toHaveBeenCalledOnce();
  expect(correo.enviar).toHaveBeenCalledWith("ana@ejemplo.com", expect.stringContaining("USD 20"));
});`,
        caption: "`mockResolvedValue` hace que la función devuelva una promesa con ese valor, como haría una API real.",
      },
      {
        type: "p",
        text: "El stub `cambio.dolar` siempre responde 1200, así el resultado es predecible. El mock `correo.enviar` no manda nada, pero recuerda que lo llamaron. Las dos últimas líneas comprueban que se envió un solo correo, a la dirección correcta, y que el texto incluye el monto. `expect.stringContaining` acepta cualquier texto que contenga ese fragmento.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un doble solo es útil si se comporta como la dependencia real. Si tu stub devuelve `1200` pero la API real devuelve `{ valor: 1200 }`, el test pasa y producción falla. Revisa la forma real de las respuestas al escribir el doble.",
      },
      {
        type: "try",
        prompt: "Escribe, en palabras, cómo sería un fake de un repositorio de usuarios con `guardar(usuario)` y `buscarPorEmail(email)`.",
        answer: "Un objeto que guarda los usuarios en una lista (o un `Map`) en memoria: `guardar` agrega el usuario a la lista y `buscarPorEmail` lo busca ahí. Funciona de verdad, pero sin base de datos, así que es rapidísimo. Ojo: no detecta problemas propios de la base, como un índice único; para eso están los tests de integración.",
      },
      {
        type: "check",
        question: "Un test usa un stub del tipo de cambio que devuelve 1200 y comprueba `expect(cambio.dolar).toHaveBeenCalled()`. ¿Qué le aporta esa última línea?",
        options: [
          "Mucho: confirma que la conversión es correcta, porque prueba que se pidió el dólar del día.",
          "Poco: si el total sale bien, ya sabes que se usó el tipo de cambio. Importa comprobar el resultado.",
          "Es obligatoria: sin esa línea el stub no se activa y el test usaría el tipo de cambio real del día.",
        ],
        answer: 1,
        explanation: "Al stub se le pide un dato; si el total da 20, el dato se usó. Comprobar que se llamó agrega acoplamiento sin agregar confianza. Las comprobaciones de llamadas tienen sentido para acciones hacia afuera, como enviar un correo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los mocks son poderosos, y por eso es fácil abusar de ellos. En la próxima lección vas a ver cómo un exceso de mocks produce tests que se rompen con cada cambio y, aun así, no detectan errores reales.",
      },
    ],
    keyTakeaways: [
      "Un doble de prueba reemplaza una dependencia real durante un test.",
      "Stub para dar datos, mock para comprobar una acción hacia afuera y fake para algo que guarda y lee.",
      "En Vitest, `vi.fn()` crea funciones falsas que devuelven lo que pidas y recuerdan sus llamadas.",
      "Un doble debe imitar la forma real de la dependencia; si no, el test miente.",
    ],
  },
  {
    slug: "testing-cuando-no-mockear",
    title: "Cuándo no usar mocks",
    summary: "Tests que se rompen con cada refactor y no detectan errores: cómo reconocer un test atado a la implementación y qué simular de verdad.",
    skillId: "testing",
    level: "intermedio",
    minutes: 7,
    module: "Tests unitarios de verdad",
    objective: "reconocer un test atado a la implementación y reescribirlo para que pruebe comportamiento, simulando solo los límites del sistema.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo tiene 600 tests y todos pasan. Alguien reordena el cálculo de impuestos, sin cambiar el resultado, y se rompen 40 tests. Pasas la tarde arreglándolos. Una semana después, un error real en ese mismo cálculo llega a producción… y ningún test falló. Los tests molestan cuando no deberían y callan cuando deberían hablar.",
      },
      {
        type: "p",
        text: "Este es el síntoma más común de **abusar de los mocks**: los tests no comprueban lo que hace el código, sino cómo está escrito por dentro.",
      },
      {
        type: "term",
        term: "Detalle de implementación",
        definition: "cómo está resuelto algo por dentro (qué funciones internas llama, en qué orden), a diferencia de lo que hace visto desde afuera (qué devuelve, qué guarda, qué envía).",
      },
      { type: "h2", text: "Probar comportamiento, no implementación" },
      {
        type: "callout",
        tone: "analogy",
        text: "Si contratas a alguien para pintar tu casa, revisas que las paredes queden bien pintadas. No le exiges que use primero el rodillo y después el pincel, en ese orden. Si un día encuentra una forma mejor de hacerlo, el resultado sigue siendo lo que importa.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// ❌ Atado a la implementación: simula funciones internas y revisa llamadas
vi.mock("./impuestos");
it("calcula el total", () => {
  vi.mocked(calcularIva).mockReturnValue(210);
  totalFactura([{ precio: 1000 }]);
  expect(calcularIva).toHaveBeenCalledWith(1000);
});

// ✅ Prueba comportamiento: datos de entrada y resultado esperado
it("suma el IVA al total de la factura", () => {
  expect(totalFactura([{ precio: 1000 }])).toBe(1210);
});`,
        caption: "`vi.mock` reemplaza un módulo entero por dobles. Usado sobre tu propio código, ata el test a cómo está escrito.",
      },
      {
        type: "p",
        text: "El primer test reemplaza el módulo de impuestos, que es código propio, y solo comprueba que se llamó a `calcularIva`. Si mañana el IVA se calcula de otra manera, se rompe aunque el total sea correcto. Y si `calcularIva` tiene un error, pasa igual, porque nunca lo ejecutó. El segundo test sobrevive a cualquier refactor y atrapa errores reales.",
      },
      {
        type: "check",
        question: "Refactorizas una función sin cambiar lo que devuelve y se rompen cinco tests. ¿Qué te dice eso?",
        options: [
          "Que el refactor introdujo un error y hay que deshacerlo, aunque la función devuelva lo mismo.",
          "Que esos tests probablemente dependen de detalles de implementación, no del comportamiento.",
          "Que hay que agregar más mocks a esos cinco tests para que no se rompan con el próximo cambio.",
        ],
        answer: 1,
        explanation: "Si el comportamiento visible no cambió, un test que se rompe está mirando cómo está escrito el código por dentro. Más mocks empeoran el problema.",
      },
      { type: "h2", text: "Qué sí simular: los límites" },
      {
        type: "p",
        text: "La regla práctica: usa el código real para todo lo tuyo y simula solo los **límites** del sistema, es decir, lo que es lento, caro, impredecible o tiene efectos en el mundo real.",
      },
      {
        type: "compare",
        caption: "¿Simular o usar lo real en un test unitario?",
        columns: ["Usa lo real", "Simúlalo"],
        rows: [
          { label: "Tu lógica de negocio", values: ["Siempre: es lo que quieres probar", "—"] },
          { label: "Pagos, SMS, correos", values: ["—", "Tienen efectos reales y cuestan dinero"] },
          { label: "APIs de terceros", values: ["—", "Son lentas y no las controlas"] },
          { label: "El reloj y el azar", values: ["—", "Cambian en cada ejecución"] },
          { label: "Tu base de datos", values: ["En tests de integración", "Con un fake, en tests unitarios"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Cuando uses una librería de terceros (por ejemplo, la de una pasarela de pagos), envuélvela en un adaptador propio pequeño, como `pagos.cobrar(monto)`, y simula ese adaptador. Así tus tests no dependen de los detalles de una librería que no controlas.",
      },
      {
        type: "try",
        prompt: "Un test de `registrarUsuario` simula `validarEmail`, `hashearPassword` (ambas tuyas) y el repositorio, y comprueba que las tres se llamaron en orden. ¿Cómo lo reescribirías?",
        answer: "Usa las funciones reales `validarEmail` y `hashearPassword`, y un fake del repositorio en memoria. Llama a `registrarUsuario` y comprueba resultados visibles: que el usuario quedó guardado, que la contraseña guardada no es el texto original y que un email inválido da un error. Sin revisar el orden de las llamadas internas.",
      },
      {
        type: "check",
        question: "¿Cuál de estos tests unitarios usa los mocks de forma razonable?",
        options: [
          "Uno que simula el servicio de correo y comprueba que se envió el aviso de pago recibido.",
          "Uno que simula la función interna `redondear` y comprueba que se llamó exactamente dos veces.",
          "Uno que simula todos los módulos del proyecto, incluido el que prueba, para que el test sea más rápido.",
        ],
        answer: 0,
        explanation: "El correo es un límite: tiene un efecto real y enviarlo es justo el comportamiento esperado. `redondear` es un detalle interno, y simularlo todo produce tests que no prueban nada real.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Entre los límites que conviene controlar hay dos especialmente traicioneros: el reloj y el azar. En la próxima lección vas a ver por qué un test puede pasar hoy y fallar mañana sin que nadie toque el código.",
      },
    ],
    keyTakeaways: [
      "Un test atado a la implementación se rompe con cada refactor y no atrapa errores reales.",
      "Comprueba lo visible desde afuera: lo que devuelve, guarda o envía el código.",
      "Usa tu código real y simula solo los límites: servicios externos, efectos reales, reloj y azar.",
      "Envuelve las librerías de terceros en un adaptador propio y simula el adaptador.",
    ],
  },
  {
    slug: "testing-tiempo-y-azar",
    title: "Tests con fechas, tiempo y azar",
    summary: "Por qué un test pasa hoy y falla mañana: cómo controlar el reloj con fake timers y el azar inyectándolo, para tests deterministas.",
    skillId: "testing",
    level: "intermedio",
    minutes: 7,
    module: "Tests unitarios de verdad",
    objective: "controlar la fecha, los temporizadores y los números aleatorios en un test para que dé siempre el mismo resultado.",
    blocks: [
      {
        type: "p",
        text: "El 1 de enero, el equipo vuelve de vacaciones y el servidor que ejecuta los tests en cada cambio está en rojo. Falla el test «el cupón de Navidad es válido». Nadie tocó el código. El test usaba la fecha real: funcionó todo diciembre y dejó de funcionar cuando terminó la promoción.",
      },
      {
        type: "term",
        term: "Test determinista",
        definition: "un test que, con el mismo código, da siempre el mismo resultado, sin importar el día, la hora, la computadora o cuántas veces lo ejecutes.",
      },
      {
        type: "p",
        text: "El reloj y el azar son las dos fuentes más comunes de tests no deterministas. La solución en ambos casos es la misma: que el test decida qué hora es y qué número «al azar» sale.",
      },
      { type: "h2", text: "Controlar el reloj" },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como ensayar una obra de teatro: no esperas a que sea de noche para practicar la escena nocturna, bajas las luces del escenario. En un test, en lugar de esperar al 26 de diciembre, le dices al programa que ya es 26 de diciembre.",
      },
      {
        type: "term",
        term: "Reloj falso (fake timers)",
        definition: "una función del test runner que reemplaza la hora y los temporizadores reales por unos que controla el test: puedes fijar la fecha o adelantar el tiempo al instante.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { beforeEach, afterEach, it, expect, vi } from "vitest";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it("el cupón de Navidad vence el 26 de diciembre", () => {
  vi.setSystemTime(new Date("2026-12-26T12:00:00Z"));
  expect(cuponVigente("NAVIDAD")).toBe(false);
});

it("reintenta el pago a los 5 segundos", () => {
  const cobrar = vi.fn();
  programarReintento(cobrar);
  vi.advanceTimersByTime(5_000);
  expect(cobrar).toHaveBeenCalledOnce();
});`,
        caption: "`setSystemTime` fija la fecha; `advanceTimersByTime` adelanta los temporizadores sin esperar de verdad.",
      },
      {
        type: "p",
        text: "`beforeEach` y `afterEach` se ejecutan antes y después de cada test: activan el reloj falso y lo devuelven a la normalidad, para no afectar a otros tests. El segundo test no tarda cinco segundos: tarda milisegundos, porque el tiempo avanza solo cuando el test lo pide.",
      },
      {
        type: "check",
        question: "Un test comprueba que un token vence a los 15 minutos. Hoy espera 15 minutos de verdad con un temporizador. ¿Qué cambiarías?",
        options: [
          "Nada: es la forma más realista de probarlo, y 15 minutos de espera en CI no molestan a nadie.",
          "Usar el reloj falso y adelantar 15 minutos con `vi.advanceTimersByTime` (o fijar la hora con `setSystemTime`).",
          "Bajar el vencimiento del token a 1 segundo en producción para que el test termine rápido.",
        ],
        answer: 1,
        explanation: "Con el reloj falso, el test comprueba lo mismo en milisegundos. Cambiar el comportamiento de producción para acomodar un test es un error: el test debe adaptarse al código, no al revés.",
      },
      { type: "h2", text: "Controlar el azar y la zona horaria" },
      {
        type: "p",
        text: "Si una función sortea un ganador con `Math.random()`, cada ejecución da otro resultado. La salida es la misma que con las dependencias: recibir la fuente de azar como parámetro, con la real como valor por defecto.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `export function sortearGanador(participantes: string[], azar = Math.random) {
  return participantes[Math.floor(azar() * participantes.length)];
}

it("elige según el número que devuelve el azar", () => {
  expect(sortearGanador(["Ana", "Luis", "Sol"], () => 0.5)).toBe("Luis");
});`,
        caption: "En producción se usa `Math.random`; en el test, una función que siempre devuelve 0.5.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Otra trampa clásica: la zona horaria. Un test que pasa en tu computadora (hora de Bogotá o de Buenos Aires) puede fallar en el servidor que ejecuta los tests (la CI), que suele estar en UTC. Escribe las fechas de los tests con zona explícita, como `2026-12-26T12:00:00Z`, y fija la zona del entorno de tests (por ejemplo, con la variable `TZ=UTC`).",
      },
      {
        type: "try",
        prompt: "Una función `saludo()` devuelve «Buenos días» antes de las 12 y «Buenas tardes» después. ¿Cómo la probarías sin depender de la hora a la que se ejecute el test?",
        answer: "Dos opciones válidas. Con el reloj falso: `vi.setSystemTime` en una hora de la mañana y otra de la tarde, y comprobar cada saludo. O mejor aún, rediseñarla para que reciba la hora: `saludo(ahora: Date)`. Así es una función pura y los tests son triviales. No olvides probar las 12:00 justas: es la frontera.",
      },
      {
        type: "check",
        question: "Un test pasa siempre en tu computadora y falla en el servidor de CI entre las 21:00 y la medianoche. ¿Cuál es la causa más probable?",
        options: [
          "El servidor de CI es más lento de noche, porque a esa hora corren los pipelines de todos los equipos.",
          "Una diferencia de zona horaria: en UTC ya es el día siguiente y la fecha calculada cambia.",
          "Que el test usa `toEqual` en lugar de `toBe`, y `toEqual` compara las fechas de otra forma.",
        ],
        answer: 1,
        explanation: "Si estás en UTC-3, entre las 21:00 y la medianoche en UTC ya es otro día. Un test que calcula «hoy» con la hora local da resultados distintos en cada máquina. Fija la fecha y la zona en el test.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto ya sabes escribir buenos tests unitarios. Pero muchos errores no están dentro de una función, sino en cómo se conectan las piezas. En la próxima lección vas a ver los otros tipos de tests y cómo repartir el esfuerzo entre ellos.",
      },
    ],
    keyTakeaways: [
      "Un test determinista da siempre el mismo resultado, sin importar cuándo ni dónde se ejecute.",
      "Con el reloj falso de Vitest fijas la fecha y adelantas los temporizadores sin esperar.",
      "Inyecta la fuente de azar como parámetro para que el test elija el resultado.",
      "Escribe fechas con zona explícita y fija la zona del entorno de tests.",
    ],
  },
  // ───────────────────────────── Probar el sistema completo ─────────────────────────────
  {
    slug: "testing-piramide-y-estrategia",
    title: "La pirámide de testing",
    summary: "Tests unitarios, de integración y end-to-end: qué prueba cada uno, cuánto cuesta y cómo repartir el esfuerzo con la pirámide de testing.",
    skillId: "testing",
    level: "intermedio",
    minutes: 7,
    module: "Probar el sistema completo",
    objective: "explicar qué prueba cada tipo de test y proponer cómo repartir el esfuerzo entre ellos para un proyecto concreto.",
    blocks: [
      {
        type: "p",
        text: "Todos los tests unitarios de la app de delivery pasan. Aun así, nadie puede hacer pedidos: el frontend manda el campo `direccion` y el backend espera `domicilio`. Cada pieza funciona perfecto por separado. El error vive en la unión entre ellas, justo donde los tests unitarios no miran.",
      },
      {
        type: "term",
        term: "Test de integración",
        definition: "un test que comprueba que varias piezas funcionan juntas, usando al menos algunas dependencias reales, como tu código con una base de datos de verdad.",
      },
      {
        type: "term",
        term: "Test end-to-end (e2e)",
        definition: "un test que usa la aplicación completa como lo haría una persona: abre un navegador, hace clic, escribe y mira la pantalla, con frontend, backend y base de datos funcionando.",
      },
      { type: "h2", text: "Tres niveles, tres precios" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en fabricar un auto. Revisas cada pieza por separado (unitarios): rápido y barato. Pruebas que el motor encaje con la caja de cambios (integración). Y al final sales a manejar el auto entero (e2e): es la prueba más convincente, pero también la más lenta y cara, así que no la haces por cada tornillo.",
      },
      {
        type: "compare",
        caption: "Cada nivel da más confianza, pero cuesta más",
        columns: ["Unitario", "Integración", "End-to-end"],
        rows: [
          { label: "Qué prueba", values: ["Una función o clase", "Varias piezas juntas", "La app completa, como un usuario"] },
          { label: "Velocidad", values: ["Milisegundos", "Decenas de milisegundos o segundos", "Segundos o más"] },
          { label: "Si falla, ¿dónde está el error?", values: ["Muy claro", "En una zona acotada", "Puede estar en cualquier parte"] },
          { label: "Estabilidad", values: ["Muy alta", "Alta", "Más frágil (red, tiempos)"] },
        ],
      },
      {
        type: "check",
        question: "En la app de delivery, ¿qué tipo de test habría detectado lo de `direccion` y `domicilio`?",
        options: [
          "Más tests unitarios del backend, que revisen cada campo del pedido por separado.",
          "Un test que conecte las dos partes, como uno de integración de la API o un e2e del flujo de pedido.",
          "Ninguno: ese tipo de error entre equipos solo se encuentra probando la app a mano antes de cada versión.",
        ],
        answer: 1,
        explanation: "Los unitarios de cada lado pasaban porque cada lado era coherente consigo mismo. Solo un test que cruce la unión, sea de integración, de contrato o e2e, ve que los nombres no coinciden.",
      },
      { type: "h2", text: "La pirámide" },
      {
        type: "term",
        term: "Pirámide de testing",
        definition: "una guía para repartir los tests: muchos unitarios en la base, una cantidad moderada de integración en el medio y pocos e2e en la punta.",
      },
      {
        type: "diagram",
        caption: "De la base a la punta: cada nivel tiene menos tests, más lentos y más caros, pero que prueban más piezas juntas.",
        layout: "flow",
        nodes: [
          { label: "Unitarios", sub: "muchos: rápidos y precisos" },
          { label: "Integración", sub: "algunos: las uniones" },
          { label: "End-to-end", sub: "pocos: flujos críticos", highlight: true },
        ],
      },
      {
        type: "p",
        text: "La idea de fondo es simple: cada comportamiento se prueba en el nivel más bajo que pueda detectarlo. Las reglas de negocio, con unitarios. Que la consulta a la base funcione, con integración. Y solo los caminos vitales del producto, como registrarse o pagar, con e2e.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El antipatrón contrario se llama **cono de helado**: pocos unitarios y muchos e2e o pruebas manuales. La suite tarda horas, falla por motivos ajenos al código y el equipo aprende a ignorarla. Ese es el peor final posible para una suite de tests.",
      },
      {
        type: "p",
        text: "La pirámide no es una ley. En frontend, muchos equipos usan el **trofeo de testing**, que pone más peso en la integración porque probar componentes juntos refleja mejor cómo se usa una interfaz. Lo que no cambia: muchos tests rápidos, pocos lentos, y cada nivel cubriendo lo que los otros no ven.",
      },
      {
        type: "try",
        prompt: "Tienes una tienda online con estas cosas para probar: el cálculo de descuentos, que los pedidos se guarden bien en PostgreSQL y que una persona pueda comprar de principio a fin. ¿En qué nivel probarías cada una?",
        answer: "Descuentos: unitarios, con muchos casos (fronteras, cupones vencidos, combinaciones). Guardar pedidos: integración contra un PostgreSQL real. La compra completa: uno o pocos tests e2e del camino principal. Las variantes de descuentos no hace falta repetirlas en e2e: ya están cubiertas abajo.",
      },
      {
        type: "check",
        question: "Un equipo tiene 300 tests e2e, 20 unitarios y la suite tarda 50 minutos. ¿Qué le recomendarías?",
        options: [
          "Agregar más tests e2e para cubrir los casos que faltan y correr la suite solo una vez por semana.",
          "Pasar a unitarios e integración lo que no necesita navegador, y dejar en e2e solo los flujos críticos.",
          "Borrar todos los e2e porque son lentos, y reemplazarlos por pruebas manuales del equipo antes de cada deploy.",
        ],
        answer: 1,
        explanation: "Es un cono de helado. La mayoría de esos 300 casos prueban reglas que se pueden verificar más abajo, en milisegundos. Algunos e2e sí valen la pena: los de los caminos más importantes.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En las próximas lecciones vas a subir por la pirámide. Empiezas por el nivel del medio: tests de integración contra una base de datos real, sin que se pisen entre sí.",
      },
    ],
    keyTakeaways: [
      "Unitarios, integración y e2e prueban cosas distintas: piezas, uniones y la app completa.",
      "Cuanto más alto el nivel, más confianza da cada test, pero es más lento, caro y frágil.",
      "Prueba cada comportamiento en el nivel más bajo que pueda detectarlo.",
      "Evita el cono de helado: muchos e2e y pocos unitarios llevan a una suite lenta que nadie respeta.",
    ],
  },
];

export default lessons;
