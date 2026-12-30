import type { Lesson } from "../../types";

/**
 * Testing (formato guiado), parte C: "Probar el sistema completo" (integración, API, servicios externos, e2e, flaky).
 * Plan: docs/curriculum/testing.md. Ver docs/LESSON_GUIDE.md.
 */
const lessons: Lesson[] = [
  {
    slug: "testing-integracion-con-base-de-datos",
    title: "Tests de integración con una base de datos real",
    summary: "Prueba tu acceso a datos contra la misma base que usa producción, levantada con Testcontainers, y evita que los tests se pisen entre sí.",
    skillId: "testing",
    level: "intermedio",
    minutes: 8,
    module: "Probar el sistema completo",
    objective: "probar el acceso a datos contra la misma base de datos que producción usando Testcontainers, con cada test aislado de los demás.",
    blocks: [
      {
        type: "p",
        text: "El repositorio de usuarios de tu app tiene tests unitarios con un fake en memoria, y todos pasan. En producción, al registrarse dos personas con el mismo email, la app explota con un error raro. El fake no sabía que la base de datos tiene una regla de email único. Ese error solo aparece con la base de verdad.",
      },
      {
        type: "p",
        text: "Un fake es útil, pero no es la base de datos: no tiene sus reglas, sus tipos de datos ni sus particularidades. Para el código que habla con la base necesitas tests de integración contra una base real.",
      },
      { type: "h2", text: "La misma base que producción, desechable" },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un simulador de vuelo con la cabina idéntica a la del avión real, que se reinicia al terminar cada práctica. Usas los mismos controles que en el vuelo de verdad, pero nada de lo que pase ahí afecta a un pasajero.",
      },
      {
        type: "term",
        term: "Contenedor",
        definition: "un programa empaquetado con todo lo que necesita para correr, que se enciende en segundos y se borra sin dejar rastro. Docker es la herramienta más común para usarlos.",
      },
      {
        type: "term",
        term: "Testcontainers",
        definition: "una librería que, desde tus tests, enciende un contenedor con una base de datos real (PostgreSQL, MySQL, Redis…), te da la dirección para conectarte y lo apaga al terminar.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { PostgreSqlContainer, type StartedPostgreSqlContainer } from "@testcontainers/postgresql";
import { beforeAll, afterAll, beforeEach } from "vitest";
import { conectar, migrar, type Db } from "../src/db";

let pg: StartedPostgreSqlContainer;
let db: Db;

beforeAll(async () => {
  pg = await new PostgreSqlContainer("postgres:17").start(); // la misma versión que producción
  db = await conectar(pg.getConnectionUri());
  await migrar(db); // crea las tablas como en producción
}, 60_000);

afterAll(async () => { await db.cerrar(); await pg.stop(); });
beforeEach(async () => { await db.query("TRUNCATE usuarios RESTART IDENTITY CASCADE"); });`,
        caption: "`beforeAll` corre una vez antes de todos los tests del archivo; el `60_000` le da hasta un minuto para encender el contenedor.",
      },
      {
        type: "p",
        text: "Paso a paso: antes de todos los tests, se enciende un PostgreSQL real en un contenedor, te conectas y aplicas las **migraciones**, los scripts que crean las tablas. Antes de cada test, `TRUNCATE` vacía la tabla para empezar de cero. Al final, se cierra la conexión y se borra el contenedor. Necesitas Docker instalado en tu máquina y en el servidor de CI.",
      },
      {
        type: "check",
        question: "Producción usa PostgreSQL. Un compañero propone usar SQLite en los tests de integración porque es más fácil de instalar. ¿Qué riesgo tiene?",
        options: [
          "Ninguno: SQL es SQL en cualquier base de datos, así que si la consulta pasa en una, pasa en la otra.",
          "Que SQLite tiene otros tipos, reglas y funciones: los tests pueden pasar con consultas que fallan en PostgreSQL.",
          "Que SQLite es más lento que PostgreSQL con muchos datos, y la suite de integración tardaría mucho más en CI.",
        ],
        answer: 1,
        explanation: "Cada base tiene su dialecto: tipos de fecha, `JSON`, mayúsculas en comparaciones, restricciones. Probar con otra base te da confianza en la base equivocada. Con Testcontainers, usar la real es casi igual de fácil.",
      },
      { type: "h2", text: "Que los tests no se pisen" },
      {
        type: "p",
        text: "Si un test crea a Ana y otro test cuenta usuarios esperando cero, el resultado depende de cuál corre primero. Por eso cada test debe empezar con la base en un estado conocido y crear sus propios datos.",
      },
      {
        type: "term",
        term: "Aislamiento entre tests",
        definition: "que ningún test dependa de los datos que dejó otro ni del orden en que se ejecutan. Cada uno prepara lo suyo.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { it, expect } from "vitest";
import { crearRepoUsuarios } from "../src/usuarios";

it("no permite dos usuarios con el mismo email", async () => {
  const repo = crearRepoUsuarios(db);
  await repo.guardar({ nombre: "Ana", email: "ana@ejemplo.com" });

  await expect(
    repo.guardar({ nombre: "Otra Ana", email: "ana@ejemplo.com" }),
  ).rejects.toThrow("El email ya está registrado");
});`,
        caption: "Este test solo pasa si la restricción de email único existe en la base real y el repositorio traduce el error a un mensaje claro.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Otra forma común de aislar es abrir una transacción al empezar cada test y deshacerla al final, así nada queda guardado. Es más rápida que vaciar tablas, pero no sirve si el código bajo prueba abre sus propias transacciones. Elige una estrategia y úsala en todo el proyecto.",
      },
      {
        type: "try",
        prompt: "Un test de integración pasa solo, pero falla cuando corres todo el archivo. ¿Qué es lo primero que revisarías?",
        answer: "Que otro test deje datos que este no espera, o que este dependa de datos que crea otro. Revisa que haya limpieza antes de cada test (`beforeEach`) y que cada test cree todo lo que necesita. Un test que pasa solo y falla acompañado casi siempre es un problema de aislamiento.",
      },
      {
        type: "check",
        question: "¿Qué conviene probar con tests de integración contra la base, y no solo con unitarios?",
        options: [
          "El cálculo de un descuento por cantidad, para confirmar que la cuenta da igual con datos guardados.",
          "Que una consulta con filtros y orden devuelva los pedidos correctos, y que se respeten las restricciones.",
          "El formato de un precio en pantalla, con el símbolo de la moneda y los separadores de miles en su lugar.",
        ],
        answer: 1,
        explanation: "Las consultas y las restricciones viven en la base de datos: solo una base real las ejecuta de verdad. El descuento y el formato de precio son lógica pura, más rápida y clara de probar con unitarios.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya pruebas tu código junto con la base de datos. El siguiente paso es probar la puerta de entrada de tu backend: los endpoints de tu API, desde la petición HTTP hasta lo que queda guardado.",
      },
    ],
    keyTakeaways: [
      "Un fake no tiene las reglas de la base real: el código de acceso a datos necesita tests de integración.",
      "Testcontainers enciende la misma base que producción en un contenedor y la borra al terminar.",
      "Cada test empieza con la base limpia y crea sus propios datos; nunca depende del orden.",
      "Usa en los tests la misma base y versión que en producción, no una «parecida».",
    ],
  },
  {
    slug: "testing-probar-una-api-http",
    title: "Probar una API HTTP de punta a punta",
    summary: "Escribe tests de un endpoint con supertest: la petición HTTP, la validación, el código de estado y lo que queda guardado en la base.",
    skillId: "testing",
    level: "intermedio",
    minutes: 7,
    module: "Probar el sistema completo",
    objective: "escribir tests de un endpoint con supertest que comprueben el código de estado, los errores de validación y lo que se guarda.",
    blocks: [
      {
        type: "p",
        text: "La app móvil de tu tienda crea pedidos con un `POST` a tu API. Un día alguien renombra una ruta, o cambia la validación, o se olvida de devolver el id del pedido creado. La lógica interna sigue funcionando, pero la app móvil se rompe. Necesitas tests que hablen con tu API igual que la app.",
      },
      {
        type: "term",
        term: "Endpoint",
        definition: "una dirección de tu API que responde a un tipo de petición, por ejemplo `POST /api/pedidos` para crear un pedido.",
      },
      {
        type: "term",
        term: "Código de estado",
        definition: "el número con el que el servidor resume cómo le fue a la petición: 201 creado, 400 datos inválidos, 401 sin sesión, 404 no existe, 500 error del servidor.",
      },
      { type: "h2", text: "Una petición de verdad, sin abrir un puerto" },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un cliente misterioso en un restaurante: entra por la puerta, pide como cualquier otro y mira lo que le traen. No revisa la cocina por dentro. Si el plato llega bien, todo el camino funcionó; si no, sabes que algo falló en ese recorrido.",
      },
      {
        type: "p",
        text: "**supertest** es una librería que le hace peticiones HTTP a tu app de Node (por ejemplo, una de Express) directamente en memoria, sin publicarla en internet ni abrir un puerto a mano. Para que funcione, conviene que la app se cree con una función, así el test le pasa su propia base de datos:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import request from "supertest";
import { describe, it, expect } from "vitest";
import { crearApp } from "../src/app";

describe("POST /api/pedidos", () => {
  it("crea el pedido y responde 201 con sus datos", async () => {
    const app = crearApp({ db }); // la base de prueba de la lección anterior

    const res = await request(app).post("/api/pedidos").send({ productoId: 7, cantidad: 2 });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ productoId: 7, cantidad: 2, estado: "pendiente" });
    expect(await db.pedidos.contar()).toBe(1);
  });
});`,
        caption: "`toMatchObject` comprueba que la respuesta tenga esos campos, aunque tenga otros más, como el id o la fecha.",
      },
      {
        type: "p",
        text: "El test recorre todo el camino del backend: la ruta, la lectura del JSON, la validación, la lógica y la base. Comprueba tres cosas que le importan a quien usa la API: el código de estado, la forma de la respuesta y que el pedido quedó guardado.",
      },
      {
        type: "check",
        question: "¿Por qué el test usa `toMatchObject` en lugar de `toEqual` para el cuerpo de la respuesta?",
        options: [
          "Porque `toEqual` no funciona con respuestas HTTP: solo compara números, textos y arreglos simples.",
          "Porque la respuesta trae campos que cambian en cada ejecución, como el id y la fecha, y solo importan los esperados.",
          "Porque `toMatchObject` es más rápido que `toEqual` cuando el cuerpo de la respuesta tiene muchos campos.",
        ],
        answer: 1,
        explanation: "El id y la fecha son distintos cada vez. Con `toEqual` el test tendría que adivinarlos. `toMatchObject` comprueba solo los campos que le pasas y deja pasar los demás.",
      },
      { type: "h2", text: "Los errores también son parte de la API" },
      {
        type: "p",
        text: "Las apps que usan tu API dependen tanto de las respuestas buenas como de las de error. Si un pedido con cantidad 0 devuelve 500 en lugar de 400, la app no puede mostrar un mensaje útil. Prueba los errores con la misma seriedad:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `it("rechaza cantidad 0 con 400 y no guarda nada", async () => {
  const app = crearApp({ db });

  const res = await request(app).post("/api/pedidos").send({ productoId: 7, cantidad: 0 });

  expect(res.status).toBe(400);
  expect(res.body.error).toMatch(/cantidad/i);
  expect(await db.pedidos.contar()).toBe(0);
});`,
      },
      {
        type: "compare",
        caption: "Casos que suele necesitar cada endpoint",
        columns: ["Caso", "Qué esperas"],
        rows: [
          { label: "Datos correctos", values: ["Pedido válido", "201 y el pedido guardado"] },
          { label: "Datos inválidos", values: ["Cantidad 0, campo faltante", "400 con un mensaje claro, nada guardado"] },
          { label: "Sin sesión", values: ["Petición sin token", "401"] },
          { label: "No existe", values: ["Producto inexistente", "404"] },
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Si tu backend no usa Express, la idea es la misma con otra herramienta: Fastify tiene `app.inject()` y Hono tiene `app.request()`, que también hacen peticiones en memoria. En Python, FastAPI trae `TestClient`.",
      },
      {
        type: "try",
        prompt: "Tienes el endpoint `DELETE /api/pedidos/:id`. Escribe la lista de tests que le harías.",
        answer: "Borra un pedido existente (204 o 200, y ya no está en la base); con un id que no existe responde 404; sin sesión responde 401; un usuario no puede borrar el pedido de otro (403 o 404, según la decisión del equipo); y un pedido ya despachado no se puede borrar (409 o 400, con mensaje claro).",
      },
      {
        type: "check",
        question: "Un test de API comprueba solo `expect(res.status).toBe(201)`. ¿Qué error podría dejar pasar?",
        options: [
          "Ninguno: si responde 201, todo salió bien, porque ese código solo se envía después de guardar.",
          "Que la API responda 201 pero no guarde el pedido, o devuelva un cuerpo sin los campos que la app necesita.",
          "Que la API sea lenta y tarde varios segundos en responder cuando hay muchos pedidos a la vez.",
        ],
        answer: 1,
        explanation: "El código de estado es solo una parte de la promesa. Comprueba también la forma de la respuesta y el efecto real en la base, como el conteo de pedidos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API seguramente llama a otros servicios: una pasarela de pagos, un servicio de envíos, una API de tipo de cambio. En la próxima lección vas a ver cómo simularlos de forma realista, sin llamarlos de verdad.",
      },
    ],
    keyTakeaways: [
      "Un test de API hace la petición como un cliente real y comprueba estado, respuesta y efecto guardado.",
      "supertest le hace peticiones a tu app en memoria; crea la app con una función para pasarle la base de prueba.",
      "Usa `toMatchObject` cuando la respuesta tiene campos que cambian, como ids y fechas.",
      "Prueba los errores (400, 401, 404) con la misma seriedad que el caso exitoso.",
    ],
  },
  {
    slug: "testing-simular-servicios-externos",
    title: "Simular servicios externos",
    summary: "Cómo probar código que llama a APIs de terceros sin llamarlas: interceptar las peticiones con MSW y qué aportan los tests de contrato.",
    skillId: "testing",
    level: "intermedio",
    minutes: 7,
    module: "Probar el sistema completo",
    objective: "reemplazar una API de terceros con MSW en tus tests, probar sus respuestas de error y explicar qué aporta un test de contrato.",
    blocks: [
      {
        type: "p",
        text: "Tu backend cotiza envíos llamando a la API de una empresa de correo. Si los tests la llaman de verdad, son lentos, fallan cuando esa empresa tiene problemas y quizá hasta te cobra cada consulta. Y hay algo peor: no puedes probar qué pasa cuando esa API se cae, porque no controlas cuándo se cae.",
      },
      {
        type: "term",
        term: "API de terceros",
        definition: "un servicio que no es tuyo y al que tu código llama por internet: una pasarela de pagos, una empresa de envíos, un servicio de mapas.",
      },
      { type: "h2", text: "Interceptar las peticiones" },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina una central telefónica que, durante el ensayo de una obra, desvía todas las llamadas del escenario a un actor que responde con el guion. Los personajes marcan el número de siempre; solo cambia quién atiende. Tu código hace la petición de siempre, pero responde tu simulación.",
      },
      {
        type: "term",
        term: "MSW (Mock Service Worker)",
        definition: "una librería que intercepta las peticiones HTTP que hace tu código y responde lo que tú definas, sin que el código sepa que no habló con el servicio real.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { beforeAll, afterEach, afterAll } from "vitest";

export const server = setupServer(
  http.get("https://api.correo.example/cotizar", () =>
    HttpResponse.json({ precio: 3_200, dias: 3 }),
  ),
);

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());`,
        caption: "Cada `http.get` define qué responder a una dirección. `onUnhandledRequest: \"error\"` hace fallar cualquier petición que no hayas previsto.",
      },
      {
        type: "p",
        text: "Lo bueno de este enfoque: tu código no cambia. Usa su función de siempre para hacer peticiones (por ejemplo, `fetch`), con la dirección real, y MSW responde en el camino. Así pruebas también cómo arma la petición y cómo lee la respuesta, que es donde suelen estar los errores de integración con terceros.",
      },
      {
        type: "check",
        question: "¿Qué ventaja tiene MSW frente a reemplazar con `vi.fn()` la función de tu código que llama a la API?",
        options: [
          "Ninguna: hacen exactamente lo mismo, solo cambia la forma de escribir el reemplazo.",
          "Que tu código real arma y envía la petición y lee la respuesta, así que el test también prueba esa parte.",
          "Que MSW llama a la API real para comprobar que funciona y guarda la respuesta para la próxima vez.",
        ],
        answer: 1,
        explanation: "Con un `vi.fn()` saltas todo el código de la llamada: la URL, los parámetros, la lectura del JSON. MSW solo reemplaza la red, así que ese código se ejecuta de verdad. MSW nunca llama al servicio real.",
      },
      { type: "h2", text: "Probar lo que sale mal" },
      {
        type: "p",
        text: "Con un servicio simulado puedes provocar lo que en la vida real es difícil de reproducir: que el servicio responda con un error o que devuelva algo inesperado. `server.use` cambia la respuesta solo para un test:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `it("si el correo no responde, ofrece retiro en tienda", async () => {
  server.use(
    http.get("https://api.correo.example/cotizar", () => new HttpResponse(null, { status: 503 })),
  );

  const opciones = await opcionesDeEnvio({ cp: "1406" });

  expect(opciones).toEqual([{ tipo: "retiro", precio: 0 }]);
});`,
        caption: "Tras el test, `resetHandlers` (del archivo de configuración) vuelve a la respuesta normal.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una simulación es tan buena como su parecido con el servicio real. Si la empresa de correo cambia el nombre de un campo, tus tests seguirán pasando con la respuesta vieja. Copia las respuestas de la documentación o de llamadas reales al servicio de pruebas (sandbox), y revísalas cuando el proveedor anuncie cambios.",
      },
      { type: "h2", text: "Cuando el otro servicio es de tu empresa" },
      {
        type: "term",
        term: "Test de contrato",
        definition: "un test que comprueba que quien consume una API y quien la ofrece coinciden en el formato de las peticiones y respuestas, sin tener que desplegar los dos juntos.",
      },
      {
        type: "p",
        text: "Si el servicio de pagos lo hace otro equipo de tu empresa, puedes ir más allá. El consumidor escribe qué espera recibir (el contrato) y el equipo de pagos corre ese contrato contra su servicio en su propia CI. Si alguien de pagos renombra un campo, fallan sus propios tests antes de que el cambio te rompa a ti. Pact es la herramienta más conocida para esto.",
      },
      {
        type: "try",
        prompt: "Tu app cobra con una pasarela de pagos. Escribe tres respuestas de esa pasarela que simularías en tus tests.",
        answer: "Por ejemplo: pago aprobado (el pedido pasa a «pagado»); pago rechazado por fondos insuficientes (se muestra un mensaje claro y el pedido queda pendiente); y la pasarela no responde o da error 500 (no se cobra dos veces y se avisa que hay que reintentar). La tercera es la que más errores esconde.",
      },
      {
        type: "check",
        question: "El equipo de catálogo cambia el campo `precio` por `precioFinal` en su API interna. Tu servicio lo usa. ¿Qué tipo de test lo habría detectado antes de llegar a producción?",
        options: [
          "Un test unitario de tu servicio con MSW que devuelva la respuesta vieja, con el campo `precio`.",
          "Un test de contrato que el equipo de catálogo corra en su CI con lo que tu servicio espera.",
          "Un test de carga que mande miles de pedidos a la API de catálogo para ver si responde bien.",
        ],
        answer: 1,
        explanation: "Tu simulación con MSW tiene la respuesta vieja, así que seguiría pasando. El test de contrato corre del lado del proveedor con tus expectativas, y falla en cuanto el campo cambia.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya probaste el backend por todas sus puertas. Falta la punta de la pirámide: probar la app completa desde el navegador, como lo haría una persona. Eso es lo que vas a hacer con Playwright.",
      },
    ],
    keyTakeaways: [
      "No llames a servicios de terceros en tus tests: son lentos, inestables y pueden cobrar.",
      "MSW intercepta las peticiones HTTP y responde lo que defines, sin cambiar tu código.",
      "Simula también las respuestas de error: es donde más fallas se esconden.",
      "Entre equipos de la misma empresa, los tests de contrato detectan cambios de formato antes de desplegar.",
    ],
  },
  {
    slug: "testing-end-to-end-con-playwright",
    title: "Tests end-to-end con Playwright",
    summary: "Prueba un flujo crítico como lo haría una persona: Playwright, localizadores por rol, esperas automáticas y qué conviene dejar fuera del e2e.",
    skillId: "testing",
    level: "intermedio",
    minutes: 8,
    module: "Probar el sistema completo",
    objective: "escribir un test end-to-end de un flujo crítico con Playwright, usando localizadores por rol y sin esperas fijas.",
    blocks: [
      {
        type: "p",
        text: "El viernes se despliega una versión nueva. Los tests unitarios y de API pasan. El lunes descubres que el botón «Pagar» quedó tapado por un aviso de cookies en celulares y nadie pudo comprar en todo el fin de semana. Ningún test de backend podía ver eso: hacía falta mirar la app como la mira una persona.",
      },
      {
        type: "term",
        term: "Navegador sin interfaz (headless)",
        definition: "un navegador real, como Chrome, que funciona sin mostrar ventanas. Un programa lo controla para abrir páginas, hacer clic y leer lo que aparece.",
      },
      { type: "h2", text: "Un robot que usa tu app" },
      {
        type: "callout",
        tone: "analogy",
        text: "Un test e2e es como un cliente de prueba incansable: entra a la tienda, busca el producto, lo agrega al carrito y paga, cada vez que alguien cambia el código. No sabe nada de cómo está hecha la app por dentro; solo ve botones, textos y formularios.",
      },
      {
        type: "p",
        text: "**Playwright** es la herramienta más usada hoy para esto. Controla Chromium, Firefox y WebKit (el motor de Safari), y puede imitar pantallas de celular. Se instala con `npm init playwright@latest`, que crea la configuración y descarga los navegadores.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { test, expect } from "@playwright/test";

test("una persona puede comprar un producto", async ({ page }) => {
  await page.goto("/productos/zapatillas-urbanas");

  await page.getByRole("button", { name: "Agregar al carrito" }).click();
  await page.getByRole("link", { name: "Ir al carrito" }).click();
  await page.getByLabel("Email").fill("cliente@ejemplo.com");
  await page.getByRole("button", { name: "Pagar" }).click();

  await expect(page.getByRole("heading", { name: "¡Gracias por tu compra!" })).toBeVisible();
});`,
        caption: "Se lee casi como instrucciones para una persona: ve a, haz clic en, completa, comprueba que se ve.",
      },
      {
        type: "term",
        term: "Localizador",
        definition: "la forma en que el test encuentra un elemento en la página. `getByRole(\"button\", { name: \"Pagar\" })` busca un botón cuyo texto visible sea «Pagar».",
      },
      {
        type: "p",
        text: "Fíjate en cómo se buscan los elementos: por su **rol** (botón, enlace, título) y su texto, o por la etiqueta del campo. Es lo mismo que usa una persona, y también un lector de pantalla. Si alguien cambia el diseño o las clases CSS, el test sigue funcionando mientras el botón diga «Pagar».",
      },
      {
        type: "check",
        question: "¿Cuál de estos localizadores es más robusto ante un rediseño de la página?",
        options: [
          "`page.locator(\"div.checkout > div:nth-child(3) > button.btn-primary\")`",
          "`page.getByRole(\"button\", { name: \"Pagar\" })`",
          "`page.locator(\"#btn-7f3a\")`",
        ],
        answer: 1,
        explanation: "El primero depende de la estructura exacta del HTML y el tercero de un id generado que puede cambiar. El botón con el texto «Pagar» es lo que el usuario ve, y eso cambia mucho menos. Si no hay un texto estable, usa `getByTestId` con un atributo `data-testid`.",
      },
      { type: "h2", text: "Esperas automáticas" },
      {
        type: "term",
        term: "Espera automática",
        definition: "Playwright espera solo a que un elemento exista, sea visible y esté habilitado antes de hacer clic, y reintenta las comprobaciones hasta que se cumplan o se acabe el tiempo.",
      },
      {
        type: "p",
        text: "Las páginas cargan cosas poco a poco: después de «Pagar», la confirmación tarda un segundo en aparecer. Gracias a la espera automática, no tienes que escribir «espera dos segundos». `toBeVisible()` va reintentando hasta que el título aparece o se cumple el límite de tiempo (por defecto, unos segundos).",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Cuando un test e2e falla en CI, no adivines. Configura `trace: \"on-first-retry\"` y Playwright guarda una traza: capturas de cada paso, el HTML, la consola y la red. La abres con `npx playwright show-trace` y ves exactamente qué vio el navegador.",
      },
      {
        type: "try",
        prompt: "Tu app tiene: registro, inicio de sesión, búsqueda con 12 filtros, compra, cambio de foto de perfil y modo oscuro. Elige cuáles cubrirías con e2e y explica por qué.",
        answer: "Registro, inicio de sesión y compra: son los caminos de los que vive el negocio; si fallan, no hay app. Quizá una búsqueda simple. Los 12 filtros conviene probarlos con unitarios o de API. La foto de perfil y el modo oscuro no justifican un e2e: son menos críticos y caros de mantener a ese nivel.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: hacer que cada test e2e se registre y entre por el formulario antes de probar lo suyo. La suite se vuelve lentísima. Prueba el formulario de login en un solo test; en los demás, crea el usuario y la sesión por la API o con el estado guardado de Playwright (`storageState`).",
      },
      {
        type: "check",
        question: "Un test e2e de compra falla. ¿Qué información te da sobre dónde está el error?",
        options: [
          "Exactamente la función que falló y su línea, igual que un test unitario, porque el e2e recorre todo el código.",
          "Que algo del camino de la compra falla: frontend, backend, base o configuración. La traza ayuda a acotarlo.",
          "Ninguna útil: los tests e2e solo sirven para mostrar la demo, no para buscar dónde está un error.",
        ],
        answer: 1,
        explanation: "Un e2e prueba todo junto, así que un fallo dice «la compra no funciona», no por qué. Por eso son pocos, para los flujos críticos, y por eso la traza es tan útil para investigar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los tests e2e tocan muchas piezas a la vez, y eso los vuelve propensos a un problema muy serio: tests que fallan a veces sin que nada haya cambiado. En la próxima lección vas a aprender a cazarlos.",
      },
    ],
    keyTakeaways: [
      "Un test e2e usa la app completa en un navegador real, como una persona.",
      "Busca elementos por rol, texto o etiqueta, no por clases CSS ni la estructura del HTML.",
      "Playwright espera automáticamente: no escribas pausas fijas.",
      "Reserva el e2e para los flujos críticos y prepara el estado (usuario, sesión) por la API.",
    ],
  },
  {
    slug: "testing-tests-flaky",
    title: "Tests inestables (flaky)",
    summary: "Tests que fallan a veces sin que cambie el código: sus causas más comunes, cómo arreglarlos y por qué relanzar la CI no es la solución.",
    skillId: "testing",
    level: "intermedio",
    minutes: 7,
    module: "Probar el sistema completo",
    objective: "diagnosticar por qué un test falla de forma intermitente y aplicar la corrección adecuada en lugar de relanzarlo hasta que pase.",
    blocks: [
      {
        type: "p",
        text: "En tu equipo hay un test que falla una de cada diez veces. Al principio alguien lo investiga. Después se vuelve costumbre: «ese siempre falla, relánzalo». Un día falla por un bug real… y alguien lo relanza, pasa por casualidad y el bug llega a producción.",
      },
      {
        type: "term",
        term: "Test flaky (inestable)",
        definition: "un test que a veces pasa y a veces falla con exactamente el mismo código. Del inglés «flaky», poco confiable.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una alarma de auto que suena sola cada tanto. Las primeras veces sales a mirar. Después de la décima falsa alarma, ya no te levantas. El día que de verdad intentan robar el auto, nadie hace caso. Un test flaky no solo es molesto: entrena al equipo para ignorar los fallos.",
      },
      { type: "h2", text: "Las causas más comunes" },
      {
        type: "compare",
        caption: "De dónde viene la inestabilidad y cómo se arregla",
        columns: ["Síntoma", "Corrección"],
        rows: [
          { label: "Esperas fijas", values: ["Falla cuando la máquina está lenta", "Esperar una condición, no un tiempo"] },
          { label: "Datos compartidos", values: ["Falla según el orden de los tests", "Cada test crea y limpia sus datos"] },
          { label: "Reloj y azar", values: ["Falla ciertos días u horas", "Reloj falso y azar inyectado"] },
          { label: "Servicios externos", values: ["Falla cuando un tercero está lento", "Simularlos (MSW)"] },
          { label: "Selectores frágiles", values: ["Falla tras cambios de diseño o carga", "Localizar por rol y texto"] },
        ],
      },
      {
        type: "p",
        text: "La causa número uno en tests de interfaz son las **esperas fijas**. En tu computadora la página tarda 1 segundo y esperas 2: pasa. En el servidor de CI, con diez tests en paralelo, tarda 3: falla. El tiempo justo no existe; lo que existe es esperar a que pase lo que necesitas.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// ❌ Espera fija: a veces sobra, a veces no alcanza
await page.getByRole("button", { name: "Pagar" }).click();
await page.waitForTimeout(2000);
expect(await page.getByText("Pago aprobado").isVisible()).toBe(true);

// ✅ Espera una condición: reintenta hasta que se cumpla
await page.getByRole("button", { name: "Pagar" }).click();
await expect(page.getByText("Pago aprobado")).toBeVisible();`,
        caption: "La versión buena es más corta y más rápida: sigue apenas aparece el texto.",
      },
      {
        type: "check",
        question: "Un test de integración pasa cuando lo ejecutas solo y falla a veces con la suite completa en paralelo. ¿Cuál es la sospecha principal?",
        options: [
          "Que la computadora no tiene memoria suficiente para correr tantos tests de integración en paralelo.",
          "Que comparte datos con otro test que corre al mismo tiempo, como el mismo usuario o la misma tabla.",
          "Que Vitest tiene un error con el paralelismo y conviene volver a una versión anterior de la herramienta.",
        ],
        answer: 1,
        explanation: "Pasar solo y fallar acompañado es la huella clásica de datos compartidos. Haz que cada test cree sus propios datos, con valores únicos (por ejemplo, un email distinto por test), o aísla la base para cada archivo.",
      },
      { type: "h2", text: "Qué hacer cuando aparece uno" },
      {
        type: "term",
        term: "Cuarentena",
        definition: "sacar temporalmente un test flaky de la suite que bloquea los cambios, marcándolo para investigarlo, sin borrarlo ni olvidarlo.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Confírmalo:** ejecútalo muchas veces seguidas (Playwright tiene `--repeat-each=20`) para ver que de verdad es intermitente.",
          "**Ponlo en cuarentena** con un responsable y una fecha, para que no bloquee al equipo ni se acostumbren a ignorarlo.",
          "**Busca la causa** en la tabla de arriba, con la traza o los logs del fallo.",
          "**Arréglalo y devuélvelo** a la suite. Si no aporta valor, bórralo con una decisión explícita.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los reintentos automáticos (`retries` en Playwright) son útiles en CI para no bloquear a todos por un fallo de red puntual. Pero no arreglan nada: esconden. Playwright marca como «flaky» los tests que pasaron solo al reintentar. Revisa esa lista con frecuencia y trátala como trabajo pendiente.",
      },
      {
        type: "try",
        prompt: "Un test e2e de «buscar producto» falla a veces con «no se encontró el texto Zapatillas». Pasa siempre en tu computadora. Escribe tres hipótesis ordenadas de más a menos probable.",
        answer: "1) Espera fija o comprobación sin reintento: en CI los resultados tardan más en llegar. 2) Datos compartidos: otro test borra o cambia el producto «Zapatillas» al mismo tiempo. 3) Un servicio externo (por ejemplo, el buscador) responde lento en CI. Abre la traza del fallo para ver qué había en pantalla en ese momento.",
      },
      {
        type: "check",
        question: "Tu equipo configura 3 reintentos para todos los tests y ya nadie ve fallos. ¿Qué problema puede quedar escondido?",
        options: [
          "Ninguno: si los tests terminan pasando, el código está bien y el reintento solo absorbe ruido de la red.",
          "Que tests flaky, e incluso bugs intermitentes reales del código, pasan desapercibidos porque el reintento los tapa.",
          "Que la suite se vuelve más rápida, porque los tests que fallan se cortan antes y no llegan al final.",
        ],
        answer: 1,
        explanation: "A veces la inestabilidad está en el código y no en el test, como una condición de carrera en un pago: dos operaciones que compiten y el resultado depende de cuál termina primero. Los reintentos esconden esos síntomas. Úsalos con mesura y revisa siempre la lista de tests que solo pasaron al reintentar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes probar cada nivel de tu sistema y mantener esos tests estables. Ahora toca llevar todo esto al trabajo en equipo, empezando por una pregunta frecuente: ¿cuántos tests son suficientes? La cobertura ayuda a responderla, pero también puede engañarte.",
      },
    ],
    keyTakeaways: [
      "Un test flaky falla a veces con el mismo código y enseña al equipo a ignorar los fallos.",
      "Las causas típicas: esperas fijas, datos compartidos, reloj y azar, servicios externos y selectores frágiles.",
      "Espera condiciones, no tiempos, y haz que cada test cree y limpie sus propios datos.",
      "Los reintentos no arreglan nada: confirma, pon en cuarentena, busca la causa y arréglalo.",
    ],
  },
];

export default lessons;
