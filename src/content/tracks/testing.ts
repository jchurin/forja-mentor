import type { Track } from "../types";

const track: Track = {
  slug: "testing",
  title: "Testing de software",
  description:
    "Aprende a escribir tests que te den confianza real: la pirámide de testing, tests unitarios con TDD y tests de integración y end-to-end.",
  kind: "practicas",
  icon: "🧪",
  skillIds: ["testing"],
  lessons: [
    {
      slug: "por-que-testear-y-piramide-de-testing",
      title: "Por qué testear y la pirámide de testing",
      summary:
        "Descubre para qué sirven realmente los tests, qué tipos existen y cómo la pirámide de testing te ayuda a equilibrar velocidad y confianza.",
      skillId: "testing",
      level: "principiante",
      minutes: 11,
      blocks: [
        {
          type: "p",
          text: "Al principio, los tests parecen trabajo extra: código que no añade funcionalidad y que hay que mantener. Pero los equipos que más rápido entregan no son los que menos testean, sino los que tienen tests en los que confían. Un buen conjunto de tests es lo que te permite cambiar código sin miedo.",
        },
        { type: "h2", text: "Para qué sirven los tests" },
        {
          type: "list",
          items: [
            "**Detectar errores pronto.** Un bug encontrado mientras escribes el código cuesta minutos; en producción, puede costar clientes y noches sin dormir.",
            "**Permitir refactorizar.** Si los tests pasan después de reorganizar el código, sabes que el comportamiento no ha cambiado.",
            "**Documentar el comportamiento.** Un test bien nombrado explica qué debe hacer el código en cada caso, y nunca se queda desactualizado porque, si lo estuviera, fallaría.",
            "**Mejorar el diseño.** El código difícil de testear suele estar demasiado acoplado. Los tests te avisan de ello.",
          ],
        },
        {
          type: "p",
          text: "Probar a mano tiene su lugar, pero no escala: nadie va a repetir cien comprobaciones manuales cada vez que cambia una línea. Un test automatizado hace esas comprobaciones en segundos, todas las veces.",
        },
        { type: "h2", text: "Anatomía de un test" },
        {
          type: "p",
          text: "Casi todos los tests siguen el patrón **Arrange, Act, Assert** (preparar, actuar, comprobar): preparas los datos, ejecutas el código bajo prueba y verificas el resultado.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { describe, it, expect } from "vitest";
import { aplicarCupon } from "./carrito";

describe("aplicarCupon", () => {
  it("resta el porcentaje del cupón al total", () => {
    // Arrange
    const total = 100;
    const cupon = { codigo: "VERANO", porcentaje: 15 };

    // Act
    const resultado = aplicarCupon(total, cupon);

    // Assert
    expect(resultado).toBe(85);
  });
});`,
          caption: "Un test claro: nombre que describe el comportamiento y tres fases bien separadas.",
        },
        { type: "h2", text: "Los tipos de tests" },
        {
          type: "list",
          items: [
            "**Unitarios**: prueban una pieza pequeña (una función, una clase) de forma aislada. Son rapidísimos y señalan con precisión dónde está el fallo.",
            "**De integración**: prueban que varias piezas funcionan juntas, por ejemplo tu código con una base de datos real o dos módulos que colaboran.",
            "**End-to-end (e2e)**: prueban el sistema completo como lo usaría una persona, normalmente controlando un navegador.",
          ],
        },
        { type: "h2", text: "La pirámide de testing" },
        {
          type: "p",
          text: "La **pirámide de testing** es una guía para repartir el esfuerzo. En la base, muchos tests unitarios; en el medio, un número moderado de tests de integración; en la cima, pocos tests e2e que cubren los flujos más críticos.",
        },
        {
          type: "p",
          text: "La razón es el equilibrio entre coste y confianza. A medida que subes en la pirámide, cada test da más confianza de que el sistema real funciona, pero también es más lento, más caro de mantener y más propenso a fallar por motivos ajenos al código (red, tiempos de espera, datos compartidos). Un test unitario tarda milisegundos; uno e2e, segundos o más.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cuidado con el antipatrón del «cono de helado»: pocos tests unitarios y muchos tests e2e o manuales. La suite se vuelve lenta e inestable, el equipo deja de confiar en ella y empieza a ignorar los fallos, que es lo peor que puede pasar.",
        },
        {
          type: "p",
          text: "La pirámide no es dogma. Algunos equipos de frontend prefieren el modelo del «trofeo de testing», que da más peso a los tests de integración porque reflejan mejor cómo se usa realmente la aplicación. Lo importante es la idea de fondo: **muchos tests rápidos y baratos, pocos lentos y caros**, y cada nivel cubriendo lo que los demás no pueden.",
        },
        { type: "h2", text: "Qué hace bueno a un test" },
        {
          type: "list",
          items: [
            "**Determinista**: con el mismo código siempre da el mismo resultado. Un test que falla a veces (flaky) erosiona la confianza de todos.",
            "**Rápido**, para que lo ejecutes constantemente.",
            "**Independiente**: no depende del orden de ejecución ni del estado que deja otro test.",
            "**Prueba comportamiento, no implementación**: si refactorizas sin cambiar lo que hace el código, el test debería seguir pasando.",
            "**Falla por la razón correcta**, con un mensaje que te diga qué se esperaba y qué ocurrió.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "La cobertura de código mide qué líneas se ejecutan durante los tests, no si están bien comprobadas. Un 100 % de cobertura con aserciones débiles da una falsa sensación de seguridad. Úsala para encontrar zonas sin probar, no como objetivo en sí mismo.",
        },
      ],
      keyTakeaways: [
        "Los tests te permiten cambiar código con confianza, detectar errores pronto y documentar el comportamiento.",
        "Estructura cada test en tres fases: preparar, actuar y comprobar.",
        "La pirámide propone muchos tests unitarios, algunos de integración y pocos e2e.",
        "Un buen test es determinista, rápido, independiente y prueba comportamiento, no implementación.",
        "La cobertura sirve para encontrar huecos, no como medida de calidad.",
      ],
    },
    {
      slug: "tests-unitarios-y-tdd",
      title: "Tests unitarios y TDD",
      summary:
        "Aprende a escribir tests unitarios útiles, aislar dependencias con dobles de prueba y aplicar el ciclo rojo, verde, refactor de TDD.",
      skillId: "testing",
      level: "intermedio",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "Los tests unitarios son la base de cualquier estrategia de testing: rápidos, precisos y baratos. En esta lección verás cómo escribirlos bien, cómo tratar las dependencias externas y cómo **TDD** (Test-Driven Development) convierte los tests en una herramienta de diseño, no solo de verificación.",
        },
        { type: "h2", text: "Qué es una «unidad»" },
        {
          type: "p",
          text: "Una unidad es la pieza de comportamiento más pequeña que tiene sentido probar por sí sola: normalmente una función o una clase. Lo importante no es su tamaño, sino que el test sea **rápido** y **aislado** de cosas lentas o impredecibles como la red, el disco, la base de datos o el reloj del sistema.",
        },
        {
          type: "p",
          text: "Las funciones puras son el caso ideal: reciben datos y devuelven un resultado, sin efectos secundarios. Por eso, diseñar tu lógica de negocio como funciones puras la hace mucho más fácil de testear.",
        },
        { type: "h2", text: "Casos que no debes olvidar" },
        {
          type: "list",
          items: [
            "El **caso feliz**: la entrada típica.",
            "**Valores frontera**: cero, uno, el máximo permitido, justo por encima y por debajo de un umbral.",
            "**Entradas vacías o ausentes**: listas vacías, cadenas vacías, `null`.",
            "**Entradas inválidas**: ¿se lanza el error esperado con un mensaje útil?",
          ],
        },
        { type: "h2", text: "El ciclo de TDD" },
        {
          type: "p",
          text: "En TDD escribes el test **antes** que el código, en ciclos muy cortos de tres pasos:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Rojo**: escribe un test pequeño para un comportamiento que aún no existe. Ejecútalo y comprueba que falla, y que falla por el motivo esperado.",
            "**Verde**: escribe el código mínimo necesario para que pase. No te preocupes aún por la elegancia.",
            "**Refactor**: con los tests en verde, mejora el código (nombres, duplicación, estructura) sabiendo que cualquier rotura se detectará al instante.",
          ],
        },
        {
          type: "p",
          text: "Veamos un ejemplo: una función que calcula el coste de envío. Regla: gratis desde 50 €; si no, 4,99 €; y lanza un error si el importe es negativo.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// envio.test.ts
import { describe, it, expect } from "vitest";
import { costeEnvio } from "./envio";

describe("costeEnvio", () => {
  it("cobra 4.99 por debajo de 50", () => {
    expect(costeEnvio(49.99)).toBe(4.99);
  });

  it("es gratis a partir de 50 exactos", () => {
    expect(costeEnvio(50)).toBe(0);
  });

  it("rechaza importes negativos", () => {
    expect(() => costeEnvio(-1)).toThrow("Importe inválido");
  });
});

// envio.ts
export function costeEnvio(importe: number): number {
  if (importe < 0) throw new Error("Importe inválido");
  return importe >= 50 ? 0 : 4.99;
}`,
          caption: "Cada test nació en rojo antes de escribir la línea que lo hace pasar. Fíjate en el valor frontera de 50.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Ver el test en rojo primero no es un ritual vacío: comprueba que el test realmente es capaz de fallar. Un test que nunca ha fallado puede estar pasando por accidente, por ejemplo porque olvidaste la aserción.",
        },
        {
          type: "p",
          text: "Los beneficios de TDD van más allá de tener tests. Te obliga a pensar en la interfaz desde el punto de vista de quien la usa, produce código naturalmente testeable y te da un ritmo de trabajo en pasos pequeños donde casi siempre sabes que todo funciona. No es obligatorio usarlo siempre, pero brilla especialmente con lógica de negocio con reglas claras y al corregir bugs: primero un test que reproduce el bug, luego el arreglo.",
        },
        { type: "h2", text: "Dobles de prueba: aislar dependencias" },
        {
          type: "p",
          text: "Cuando el código depende de algo externo, como una API de pagos, lo sustituyes en el test por un **doble de prueba**. Los más comunes son:",
        },
        {
          type: "list",
          items: [
            "**Stub**: devuelve respuestas predefinidas. «Cuando pregunten el tipo de cambio, responde 1,1».",
            "**Mock o spy**: además registra cómo fue llamado, para comprobar por ejemplo que se envió un email con ciertos datos.",
            "**Fake**: una implementación simplificada pero funcional, como un repositorio en memoria en lugar de la base de datos.",
          ],
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { it, expect, vi } from "vitest";
import { confirmarPedido } from "./pedidos";

it("envía un email de confirmación al cliente", async () => {
  const mailer = { enviar: vi.fn().mockResolvedValue(undefined) };

  await confirmarPedido({ id: "p-1", email: "ana@ejemplo.com" }, mailer);

  expect(mailer.enviar).toHaveBeenCalledWith(
    "ana@ejemplo.com",
    expect.stringContaining("p-1"),
  );
});`,
          caption: "Recibir la dependencia por parámetro (inyección de dependencias) hace trivial sustituirla en el test.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "No abuses de los mocks. Si un test simula todas las dependencias y comprueba cada llamada interna, queda atado a la implementación: se rompe con cada refactor aunque el comportamiento no cambie. Simula los límites del sistema (red, reloj, servicios externos) y usa objetos reales para todo lo demás.",
        },
      ],
      keyTakeaways: [
        "Un test unitario es rápido y está aislado de red, disco, base de datos y reloj.",
        "Cubre el caso feliz, los valores frontera, las entradas vacías y las inválidas.",
        "TDD sigue el ciclo rojo, verde, refactor y mejora el diseño además de verificarlo.",
        "Usa stubs, mocks y fakes para aislar dependencias externas, inyectándolas por parámetro.",
        "Simula solo los límites del sistema para no atar los tests a la implementación.",
      ],
    },
    {
      slug: "tests-de-integracion-y-end-to-end",
      title: "Tests de integración y end-to-end",
      summary:
        "Aprende a probar cómo colaboran las piezas de tu sistema con tests de integración y a cubrir flujos críticos con tests e2e estables.",
      skillId: "testing",
      level: "intermedio",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "Los tests unitarios demuestran que cada pieza funciona por separado, pero muchos errores reales viven en las **costuras**: una consulta SQL mal escrita, un campo que el frontend espera con otro nombre, una migración que nadie aplicó. Los tests de integración y end-to-end cubren esos huecos.",
        },
        { type: "h2", text: "Tests de integración" },
        {
          type: "p",
          text: "Un test de integración comprueba que varias piezas funcionan juntas usando, al menos en parte, las dependencias reales. Los casos más habituales son probar el acceso a datos contra una base de datos real y probar un endpoint HTTP completo: ruta, validación, lógica y persistencia.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { crearApp } from "../src/app";
import { db, limpiarTablas } from "./helpers/db";

describe("POST /api/usuarios", () => {
  beforeEach(async () => {
    await limpiarTablas();
  });

  it("crea el usuario y lo persiste", async () => {
    const app = crearApp({ db });

    const res = await request(app)
      .post("/api/usuarios")
      .send({ nombre: "Ana", email: "ana@ejemplo.com" });

    expect(res.status).toBe(201);
    const guardado = await db.usuarios.buscarPorEmail("ana@ejemplo.com");
    expect(guardado?.nombre).toBe("Ana");
  });

  it("rechaza emails duplicados con 409", async () => {
    const app = crearApp({ db });
    const datos = { nombre: "Ana", email: "ana@ejemplo.com" };

    await request(app).post("/api/usuarios").send(datos);
    const res = await request(app).post("/api/usuarios").send(datos);

    expect(res.status).toBe(409);
  });
});`,
          caption: "Se prueba la petición HTTP de principio a fin contra una base de datos de pruebas.",
        },
        {
          type: "list",
          items: [
            "**Usa la misma tecnología que en producción.** Probar con SQLite cuando producción usa PostgreSQL oculta diferencias reales. Herramientas como Testcontainers levantan la base de datos real en Docker.",
            "**Aísla cada test.** Limpia los datos antes de cada test o envuelve cada uno en una transacción que se deshace al final.",
            "**Simula solo lo que no controlas.** Una pasarela de pagos de terceros se sustituye por un servidor falso; tu propia base de datos, no.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Cuando dos servicios de equipos distintos se comunican, los **tests de contrato** verifican que el consumidor y el proveedor coinciden en el formato de las peticiones y respuestas, sin necesidad de desplegar ambos a la vez.",
        },
        { type: "h2", text: "Tests end-to-end" },
        {
          type: "p",
          text: "Un test **e2e** usa la aplicación como lo haría una persona: abre un navegador, hace clic, escribe y comprueba lo que aparece en pantalla, con el frontend, el backend y la base de datos funcionando juntos. Herramientas como Playwright o Cypress automatizan esto.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { test, expect } from "@playwright/test";

test("una persona puede registrarse e iniciar sesión", async ({ page }) => {
  await page.goto("/registro");

  await page.getByLabel("Email").fill("nuevo@ejemplo.com");
  await page.getByLabel("Contraseña").fill("una-clave-larga-y-segura");
  await page.getByRole("button", { name: "Crear cuenta" }).click();

  await expect(page.getByRole("heading", { name: "Bienvenida" })).toBeVisible();
});`,
          caption: "Localizar elementos por rol y etiqueta, como lo haría una persona, hace el test más robusto y accesible.",
        },
        {
          type: "p",
          text: "Los tests e2e dan la máxima confianza, pero son los más lentos y frágiles. Resérvalos para los **flujos críticos** del negocio: registro, inicio de sesión, compra, el camino principal de tu producto. Las variantes y los casos límite, cúbrelos en niveles inferiores.",
        },
        { type: "h2", text: "Cómo evitar tests inestables" },
        {
          type: "p",
          text: "Un test **flaky** pasa unas veces y falla otras sin que el código cambie. Es veneno para la confianza del equipo. Sus causas más comunes y cómo evitarlas:",
        },
        {
          type: "list",
          items: [
            "**Esperas fijas** como «espera dos segundos». Usa esperas basadas en condiciones: espera a que el elemento sea visible o a que termine la petición. Playwright ya reintenta sus aserciones automáticamente.",
            "**Datos compartidos** entre tests. Cada test debe crear sus propios datos y no depender de lo que dejó otro.",
            "**Selectores frágiles** basados en clases CSS o en la estructura del HTML. Prefiere roles, etiquetas o atributos dedicados como `data-testid`.",
            "**Dependencias externas reales** en e2e, como servicios de terceros. Simúlalas o usa sus entornos de pruebas.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca te acostumbres a relanzar la CI «hasta que pase». Cuando detectes un test flaky, ponlo en cuarentena, investiga la causa y arréglalo. Un fallo ignorado hoy oculta el bug real de mañana.",
        },
        { type: "h2", text: "Integrarlo en tu flujo" },
        {
          type: "p",
          text: "Una configuración habitual ejecuta los tests unitarios en cada cambio local, unitarios e integración en cada pull request, y la suite e2e antes de desplegar o sobre un entorno de staging. Así obtienes retroalimentación rápida en el día a día sin renunciar a la confianza de probar el sistema completo antes de llegar a producción.",
        },
      ],
      keyTakeaways: [
        "Los tests de integración cubren las costuras entre piezas, como el acceso a datos y los endpoints HTTP.",
        "Usa en integración la misma tecnología que en producción y aísla los datos de cada test.",
        "Reserva los tests e2e para los flujos críticos y localiza elementos por rol o etiqueta.",
        "Evita los tests flaky con esperas basadas en condiciones, datos propios y selectores robustos.",
        "Escalona la ejecución: unitarios siempre, integración en cada PR y e2e antes de desplegar.",
      ],
    },
  ],
};

export default track;
