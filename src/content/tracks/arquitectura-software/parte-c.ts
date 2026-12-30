import type { Lesson } from "../../types";

/**
 * Parte C del temario guiado de Arquitectura de software: "Cuando el sistema crece" y "En un equipo real".
 * Ver docs/LESSON_GUIDE.md y docs/curriculum/arquitectura-de-software.md.
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Cuando el sistema crece ─────────────────────────────
  {
    slug: "arquitectura-monolito-modular",
    title: "Monolito y monolito modular",
    summary: "Las ventajas reales de un monolito, por qué se convierte en una bola de barro y cómo dividirlo en módulos con fronteras estrictas.",
    skillId: "arquitectura",
    level: "avanzado",
    minutes: 8,
    module: "Cuando el sistema crece",
    objective: "explicar las ventajas reales de un monolito y dividirlo en módulos con fronteras estrictas.",
    blocks: [
      {
        type: "p",
        text: "Una startup de cinco personas lee que las grandes empresas usan microservicios y decide empezar así: doce servicios para una app que todavía no tiene clientes. Seis meses después pasan más tiempo arreglando cómo se comunican los servicios que construyendo lo que el negocio necesita.",
      },
      {
        type: "term",
        term: "Monolito",
        definition: "una aplicación que se despliega como una sola unidad: todo el código corre junto y suele compartir una base de datos.",
      },
      {
        type: "term",
        term: "Desplegar",
        definition: "poner una versión nueva del código a funcionar en los servidores donde la usan las personas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio de departamentos frente a un barrio de casas. El edificio comparte ascensor, agua y portero: es más barato y simple de mantener. Pero si cada departamento tira paredes a su gusto, el edificio entero se debilita. El monolito modular es un edificio con paredes que nadie puede tirar.",
      },
      { type: "h2", text: "Lo bueno del monolito (que se subestima)" },
      {
        type: "list",
        items: [
          "Llamar a otro módulo es llamar a una función: rápido, con tipos y sin fallas de red.",
          "Una transacción de base de datos mantiene todo consistente sin esfuerzo extra.",
          "Un solo despliegue, un solo lugar para buscar logs y errores.",
          "Renombrar o mover código entre módulos se hace con el editor en minutos.",
        ],
      },
      {
        type: "term",
        term: "Bola de barro",
        definition: "un sistema sin fronteras internas, donde cualquier parte usa los datos y funciones de cualquier otra, y todo cambio puede romper algo lejano.",
      },
      {
        type: "p",
        text: "El riesgo del monolito no es estar junto, es **estar mezclado**. Cuando cualquier módulo lee las tablas de cualquier otro, el sistema se vuelve una bola de barro. Ese problema no lo resuelven los microservicios: lo resuelven las fronteras.",
      },
      {
        type: "check",
        question: "Un equipo de cuatro personas con una app de reservas dice que su monolito «es un desastre» porque todo depende de todo. ¿Qué propones primero?",
        options: [
          "Dividirlo ya en microservicios, uno por cada pantalla de la app, para que nada dependa de nada.",
          "Poner fronteras dentro del monolito: módulos con interfaz pública que no tocan los datos de los demás.",
          "Reescribirlo desde cero en otro lenguaje, esta vez con una carpeta por cada tipo de archivo.",
        ],
        answer: 1,
        explanation: "El problema es la falta de fronteras, no el despliegue único. Si lo divides en servicios sin fronteras claras, obtienes el mismo desastre más fallas de red. Primero las fronteras.",
      },
      { type: "h2", text: "El monolito modular" },
      {
        type: "p",
        text: "Un monolito modular se despliega como una sola unidad, pero por dentro está dividido en módulos con reglas estrictas: cada uno expone una **interfaz pública**, es dueño de sus tablas y nadie accede a los datos de otro sin pasar por esa interfaz.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// pedidos/api.ts: lo único que otros módulos pueden importar
export { confirmarPedido } from "./aplicacion/confirmar-pedido";
export type { ResumenPedido } from "./dominio/resumen";

// facturacion/generar-factura.ts
import { obtenerResumen } from "../pedidos/api"; // bien: interfaz pública
// import { db } from "../pedidos/infraestructura/db"; // prohibido`,
        caption: "Un archivo api.ts por módulo marca la frontera. Una regla del linter puede prohibir saltearla.",
      },
      {
        type: "p",
        text: "Las fronteras conviene trazarlas por áreas del negocio, como los contextos delimitados de la lección anterior: pedidos, facturación, inventario. Si algún día un módulo necesita escalar aparte o un equipo necesita independencia total, extraerlo como servicio es mucho más fácil porque la frontera ya existe.",
      },
      {
        type: "try",
        prompt: "Una app de cursos online tiene: alumnos, cursos, pagos, certificados y foro. El módulo de certificados necesita saber si un alumno terminó un curso. ¿Cómo lo resolverías respetando las fronteras?",
        answer: "Cursos expone en su interfaz pública algo como `cursoCompletado(alumnoId, cursoId)`. Certificados la llama sin leer las tablas de cursos. Otra opción: cursos publica un evento `CursoCompletado` y certificados reacciona emitiendo el certificado.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: crear módulos pero dejar que todos compartan las mismas tablas. Si facturación hace `JOIN` con la tabla de pedidos, la frontera es solo decorativa. Cada módulo es dueño de sus datos.",
      },
      {
        type: "check",
        question: "¿Qué ganas con un monolito modular frente a microservicios, para un equipo chico?",
        options: [
          "Fronteras claras sin la complejidad de red, despliegues múltiples y datos repartidos.",
          "Poder usar un lenguaje y una base de datos distintos en cada módulo del sistema.",
          "Escalar cada módulo en servidores distintos según la carga que recibe cada uno.",
        ],
        answer: 0,
        explanation: "Lenguajes distintos y escala independiente son ventajas de los microservicios. El monolito modular te da la claridad de las fronteras sin pagar el costo operativo de un sistema distribuido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "A veces sí conviene separar en servicios. La próxima lección muestra qué compras con los microservicios, cuánto cuestan de verdad y cómo saber si tu equipo los necesita.",
      },
    ],
    keyTakeaways: [
      "Un monolito se despliega como una unidad y tiene ventajas reales: simple, consistente y fácil de cambiar.",
      "Su riesgo es la bola de barro: módulos sin fronteras que usan los datos de todos.",
      "Un monolito modular divide el código en módulos con interfaz pública y datos propios.",
      "Con fronteras claras, extraer un servicio más adelante es mucho más fácil.",
    ],
  },
  {
    slug: "arquitectura-microservicios-y-sus-costos",
    title: "Microservicios y lo que cuestan",
    summary: "Qué compras con microservicios (autonomía), qué pagas (un sistema distribuido), qué es un monolito distribuido y cómo decidir.",
    skillId: "arquitectura",
    level: "avanzado",
    minutes: 8,
    module: "Cuando el sistema crece",
    objective: "decidir si un equipo necesita microservicios y reconocer un monolito distribuido.",
    blocks: [
      {
        type: "p",
        text: "Una empresa de delivery creció a ocho equipos que trabajan en el mismo monolito. Cada despliegue requiere coordinar a todos, un error en el módulo de promociones frena la salida de una mejora de pagos y los tests tardan una hora. Aquí sí aparece una buena razón para separar.",
      },
      {
        type: "term",
        term: "Microservicios",
        definition: "una forma de dividir un sistema en servicios pequeños que se despliegan por separado, cada uno con su propia base de datos y a cargo de un área del negocio.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un barrio de casas frente a un edificio. Cada familia pinta, amplía o arregla su casa cuando quiere, sin pedir permiso a nadie. A cambio, cada casa necesita su propia conexión de agua y luz, y para visitar a un vecino tienes que salir a la calle, aunque llueva.",
      },
      { type: "h2", text: "Lo que compras: autonomía" },
      {
        type: "p",
        text: "La ventaja principal no es técnica, es de organización: cada equipo **despliega, escala y decide** sobre su servicio sin coordinar con los demás. Además, puedes escalar solo la parte que recibe mucha carga, como la búsqueda, sin escalar todo.",
      },
      {
        type: "term",
        term: "Sistema distribuido",
        definition: "un sistema cuyas partes corren en computadoras distintas y se comunican por la red. Eso trae fallas que no existen dentro de un solo programa.",
      },
      {
        type: "compare",
        caption: "Lo que cambia al pasar de módulos a servicios",
        columns: ["Monolito modular", "Microservicios"],
        rows: [
          { label: "Llamar a otra parte", values: ["Una función: no falla por red", "Una petición por red: puede fallar, tardar o duplicarse"] },
          { label: "Consistencia de datos", values: ["Una transacción", "Consistencia eventual y patrones como sagas"] },
          { label: "Desplegar", values: ["Una vez, todo junto", "Cada servicio por separado, con automatización"] },
          { label: "Encontrar un error", values: ["Un log", "Trazas que siguen el pedido entre servicios"] },
        ],
      },
      {
        type: "term",
        term: "Consistencia eventual",
        definition: "los datos de distintos servicios no coinciden al instante, pero terminan coincidiendo después de un rato, cuando llegan los mensajes pendientes.",
      },
      {
        type: "check",
        question: "Al confirmar un pedido, el servicio de pedidos llama por HTTP al de pagos, que tarda 30 segundos en responder por una falla. ¿Qué problema nuevo es este?",
        options: [
          "Ninguno: en un monolito pasaría exactamente lo mismo, porque una función lenta también hace esperar al resto.",
          "Es un problema de sistema distribuido: hay que decidir tiempos de espera, reintentos y qué hacer si pagos no responde.",
          "Es un error de sintaxis en el código de pagos, que hace que el servidor tarde en interpretar cada pedido.",
        ],
        answer: 1,
        explanation: "Dentro de un monolito, una llamada a función no queda colgada por la red. Con servicios separados, tienes que diseñar qué hacer cuando el otro lado tarda o no responde.",
      },
      { type: "h2", text: "Síncrono, asíncrono y el monolito distribuido" },
      {
        type: "p",
        text: "Los servicios pueden hablar de forma **síncrona** (uno llama y espera la respuesta, como HTTP) o **asíncrona** (uno publica un evento en una cola y sigue; el otro lo procesa cuando puede). Lo asíncrono reduce la dependencia en el momento, pero suma consistencia eventual.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Lo peor de los dos mundos es el **monolito distribuido**: servicios separados que igual tienen que desplegarse juntos porque comparten base de datos o se llaman en cadenas de cinco llamadas síncronas. Si no puedes desplegar un servicio solo, no tienes microservicios: tienes un monolito con fallas de red.",
      },
      {
        type: "try",
        prompt: "Un equipo de tres personas tiene una app de turnos con 500 usuarios y quiere pasar a microservicios «para escalar». ¿Qué le preguntarías antes de aceptar?",
        answer: "¿Qué problema concreto tienen hoy? ¿Varios equipos se bloquean? ¿Una parte tiene mucha más carga que el resto? ¿Tienen despliegue automatizado y monitoreo? Con tres personas y 500 usuarios, lo más probable es que un monolito modular resuelva todo con mucho menos costo.",
      },
      {
        type: "list",
        items: [
          "**Varios equipos se bloquean entre sí** en cada despliegue.",
          "**Una parte tiene necesidades muy distintas** de escala o de tecnología.",
          "**Conoces bien el dominio**, así que las fronteras no van a moverse seguido.",
          "**Tienes madurez operativa:** despliegue automatizado, monitoreo y trazas.",
        ],
      },
      {
        type: "check",
        question: "¿Cuál de estas situaciones justifica más extraer un microservicio?",
        options: [
          "El equipo quiere probar un lenguaje nuevo por curiosidad, y un servicio aparte es el lugar ideal.",
          "El módulo de búsqueda recibe mucha más carga que el resto y otro equipo, dedicado, lo mantiene.",
          "El proyecto recién empieza y todavía no se sabe bien qué hace, así que conviene separar desde el día uno.",
        ],
        answer: 1,
        explanation: "Carga muy distinta más un equipo dedicado son dos señales fuertes. Probar un lenguaje no justifica el costo, y en un proyecto nuevo las fronteras todavía se mueven: separarlas tan temprano suele salir caro.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Elijas monolito o servicios, las fronteras hay que cuidarlas todos los días. En el último módulo vas a ver cómo se hace eso en un equipo real, empezando por los tests.",
      },
    ],
    keyTakeaways: [
      "Los microservicios compran autonomía de equipos y escala independiente.",
      "El precio es un sistema distribuido: fallas de red, consistencia eventual y operación más compleja.",
      "Un monolito distribuido (servicios que se despliegan juntos) es lo peor de los dos mundos.",
      "Separa cuando haya un motivo concreto: equipos que se bloquean, cargas distintas y madurez operativa.",
    ],
  },

  // ───────────────────────────── En un equipo real ─────────────────────────────
  {
    slug: "arquitectura-testear-la-arquitectura",
    title: "Testear la arquitectura",
    summary: "Qué probar en cada capa y cómo hacer que una herramienta impida romper las fronteras entre módulos, en lugar de confiar en la memoria del equipo.",
    skillId: "arquitectura",
    level: "avanzado",
    minutes: 8,
    module: "En un equipo real",
    objective: "elegir qué probar en cada capa y hacer que una herramienta impida romper las fronteras.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo acordó que el dominio no importa nada de infraestructura. Tres meses después, alguien apurado agregó un `import` del ORM en una entidad, la revisión no lo vio y ahora hay diez archivos así. Las reglas que solo viven en la cabeza de las personas se pierden.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las barandas de una escalera. Nadie planea caerse, pero en un mal día te salvan. Una regla automática que revisa los `import` es una baranda: no confía en que todos recuerden el acuerdo.",
      },
      { type: "h2", text: "Qué probar en cada capa" },
      {
        type: "p",
        text: "Una buena arquitectura se nota en los tests: si el dominio no depende de nada, se prueba en milisegundos. Cada capa tiene un tipo de test que le conviene.",
      },
      {
        type: "compare",
        caption: "Qué tipo de test conviene en cada parte",
        columns: ["Qué pruebas", "Con qué"],
        rows: [
          { label: "Dominio", values: ["Reglas e invariantes", "Tests unitarios, sin dobles"] },
          { label: "Casos de uso", values: ["La coordinación de pasos", "Repositorios en memoria y dobles de los puertos"] },
          { label: "Adaptadores", values: ["Que el SQL o el SDK funcionen", "Tests de integración contra una base o servicio real"] },
          { label: "Todo junto", values: ["Los flujos críticos", "Pocos tests de punta a punta"] },
        ],
      },
      {
        type: "term",
        term: "Doble de prueba",
        definition: "un objeto que reemplaza a una dependencia real en un test, como un repositorio en memoria o un notificador que solo guarda los mensajes.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { describe, it, expect } from "vitest";

describe("ConfirmarPedido", () => {
  it("confirma un pedido en borrador y lo guarda", async () => {
    const repo = new RepositorioPedidosEnMemoria();
    const pedido = Pedido.nuevo("cliente-1");
    await repo.guardar(pedido);

    await new ConfirmarPedido(repo).ejecutar(pedido.id);

    expect((await repo.buscar(pedido.id))?.confirmado).toBe(true);
  });
});`,
        caption: "Un caso de uso probado sin base de datos, gracias al puerto.",
      },
      {
        type: "check",
        question: "Para probar un caso de uso, tu equipo tiene que levantar Postgres, un servidor de email falso y la app entera. ¿Qué dice eso de la arquitectura?",
        options: [
          "Que los tests están bien así: es la única forma de probar de verdad que el caso de uso funciona.",
          "Que el caso de uso depende de detalles concretos en lugar de puertos inyectables.",
          "Que hay que borrar esos tests y probar el caso de uso solo a mano, en un entorno de prueba.",
        ],
        answer: 1,
        explanation: "Si un caso de uso necesita infraestructura real para probarse, está acoplado a ella. Con puertos e inyección, los casos de uso se prueban con dobles y la infraestructura se prueba aparte.",
      },
      { type: "h2", text: "Reglas de fronteras automáticas" },
      {
        type: "term",
        term: "Linter",
        definition: "una herramienta que revisa el código sin ejecutarlo y avisa cuando algo no cumple una regla. Se corre en el editor y en la integración continua.",
      },
      {
        type: "p",
        text: "En TypeScript, herramientas como dependency-cruiser o reglas de ESLint como `no-restricted-imports` pueden prohibir ciertos `import`. Si alguien rompe una frontera, la revisión automática falla antes de que el cambio se mezcle con el resto del código.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `// eslint.config.js (fragmento)
export default [
  {
    files: ["src/**/dominio/**/*.ts"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: ["**/infraestructura/**", "@prisma/*", "express"],
      }],
    },
  },
];`,
        caption: "Los archivos del dominio no pueden importar infraestructura, el ORM ni el framework web.",
      },
      {
        type: "try",
        prompt: "En tu monolito modular cada módulo tiene un `api.ts`. Escribe en palabras la regla que agregarías al linter para proteger esas fronteras.",
        answer: "Algo como: «un archivo de un módulo solo puede importar de otro módulo a través de su `api.ts`; importar cualquier otra ruta interna (`../pedidos/dominio/...`, `../pedidos/infraestructura/...`) es un error». Con dependency-cruiser se expresa como una regla de rutas prohibidas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir muchos tests de punta a punta porque «prueban todo». Son lentos y fallan por motivos que no tienen que ver con lo que cambiaste. La base debería ser de tests rápidos del dominio y los casos de uso.",
      },
      {
        type: "check",
        question: "¿Cuál es la ventaja principal de una regla automática de fronteras frente a un documento que explica la arquitectura?",
        options: [
          "Que se aplica sola en cada cambio, sin depender de que alguien la recuerde o la revise.",
          "Que reemplaza todos los tests de la app, porque ya comprueba que el código está bien armado.",
          "Que hace que el código sea más rápido, porque el compilador puede optimizar mejor cada módulo.",
        ],
        answer: 0,
        explanation: "Un documento se olvida y una revisión puede pasar algo por alto. La regla automática falla en cada cambio que la rompe. El documento sigue siendo útil para explicar el porqué.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las fronteras también importan para la seguridad. En la próxima lección vas a ver dónde validar los datos que llegan y dónde comprobar quién puede hacer qué.",
      },
    ],
    keyTakeaways: [
      "Una buena arquitectura se nota en los tests: dominio y casos de uso se prueban sin infraestructura.",
      "Los adaptadores se prueban con tests de integración contra servicios reales.",
      "Las reglas de fronteras se automatizan con el linter o dependency-cruiser, no se confían a la memoria.",
      "Pocos tests de punta a punta, muchos tests rápidos de dominio y casos de uso.",
    ],
  },
  {
    slug: "arquitectura-seguridad-fronteras-de-confianza",
    title: "Seguridad en las fronteras",
    summary: "Dónde validar los datos que llegan de afuera y dónde comprobar permisos en una app con capas, para que ninguna entrada se saltee las reglas.",
    skillId: "arquitectura",
    level: "avanzado",
    minutes: 7,
    module: "En un equipo real",
    objective: "decidir dónde validar datos y dónde comprobar permisos en una app con capas.",
    blocks: [
      {
        type: "p",
        text: "Tu app de turnos verifica en el controlador web que solo el dueño de un turno pueda cancelarlo. Meses después se agrega la app móvil, con otra ruta, y nadie copia esa verificación. Cualquiera que conozca el número de un turno puede cancelar el de otra persona.",
      },
      {
        type: "term",
        term: "Frontera de confianza",
        definition: "el punto donde entran datos que tu sistema no controla, como un pedido HTTP o un mensaje de otro servicio. Todo lo que cruza esa línea es sospechoso hasta que se verifica.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un aeropuerto. Los controles de seguridad están en la entrada a las puertas de embarque, no repartidos en cada asiento del avión. Y además, en la puerta de embarque se vuelve a revisar que tu pasaje sea para ese vuelo. Hay un control general en la entrada y uno específico donde se toma la decisión.",
      },
      { type: "h2", text: "Validar en el borde" },
      {
        type: "p",
        text: "Los datos que llegan de afuera se validan **apenas entran**, en el adaptador: que el formato sea correcto, que los campos existan y que los tipos sean los esperados. Así el resto del sistema trabaja con datos ya confiables.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { z } from "zod";

const CancelarTurnoBody = z.object({
  motivo: z.string().max(200).optional(),
});

app.post("/turnos/:id/cancelar", async (req, res) => {
  const body = CancelarTurnoBody.safeParse(req.body);
  if (!body.success) return res.status(400).json({ error: "Datos inválidos" });
  await cancelarTurno.ejecutar({ usuarioId: req.user.id, turnoId: req.params.id, ...body.data });
  res.status(204).end();
});`,
        caption: "El adaptador HTTP valida la forma de los datos con un esquema antes de llamar al caso de uso.",
      },
      {
        type: "p",
        text: "`zod` describe la forma esperada del cuerpo y `safeParse` la verifica sin lanzar excepciones. Fíjate que el caso de uso recibe el `usuarioId` de la sesión (`req.user`, que el servidor completó al verificar quién inició sesión), no de lo que mandó el cliente: el usuario nunca decide quién es.",
      },
      {
        type: "check",
        question: "Un pedido HTTP trae en el body `{ \"usuarioId\": 42, \"turnoId\": 7 }`. ¿De dónde debería tomar el caso de uso el id del usuario?",
        options: [
          "Del body, porque lo mandó el cliente y es quien mejor sabe qué usuario está haciendo la reserva.",
          "De la sesión autenticada, que el servidor verificó; nunca de datos que el cliente puede cambiar.",
          "De cualquiera de los dos, es lo mismo: si el usuario inició sesión, los dos valores coinciden.",
        ],
        answer: 1,
        explanation: "El body lo controla el cliente: cualquiera puede escribir otro `usuarioId`. La identidad sale de la sesión o del token que verificó el servidor.",
      },
      { type: "h2", text: "Permisos en el caso de uso" },
      {
        type: "term",
        term: "Autorización",
        definition: "comprobar si alguien que ya sabes quién es tiene permiso para hacer una acción concreta, como cancelar este turno.",
      },
      {
        type: "p",
        text: "La validación de formato vive en el borde, pero **la decisión de permisos va en el caso de uso o en el dominio**. Así se aplica igual desde la web, la app móvil, una cola o una tarea programada. Ninguna entrada nueva puede olvidarla.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `class CancelarTurno {
  constructor(private readonly turnos: RepositorioTurnos) {}

  async ejecutar(cmd: { usuarioId: string; turnoId: string }) {
    const turno = await this.turnos.buscar(cmd.turnoId);
    if (!turno || turno.pacienteId !== cmd.usuarioId) throw new NoAutorizado();
    turno.cancelar();
    await this.turnos.guardar(turno);
  }
}`,
        caption: "La verificación de dueño vale para cualquier entrada que llame a este caso de uso.",
      },
      {
        type: "try",
        prompt: "En el ejemplo, si el turno no existe o es de otra persona se lanza el mismo error. ¿Por qué no dar un mensaje distinto para cada caso?",
        answer: "Si respondes «no existe» en un caso y «no autorizado» en el otro, un atacante puede probar números y descubrir qué turnos existen. Un único error para los dos casos no revela información.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: confiar en que el frontend oculta el botón. Ocultar un botón no es seguridad: cualquiera puede mandar el pedido HTTP a mano. Los permisos se comprueban siempre en el servidor.",
      },
      {
        type: "check",
        question: "Se agrega un comando de consola para que soporte cancele turnos. ¿Qué pasa con los permisos si están en el caso de uso?",
        options: [
          "Hay que reescribirlos dentro del comando de consola, porque el caso de uso solo sabe de pedidos HTTP.",
          "El comando llama al mismo caso de uso, que aplica la verificación; solo falta definir qué permisos tiene soporte.",
          "Los comandos de consola no necesitan permisos, porque solo los puede ejecutar alguien que ya tiene acceso al servidor.",
        ],
        answer: 1,
        explanation: "Como la regla vive en el caso de uso, cualquier entrada nueva la hereda. Solo tienes que decidir, en un único lugar, qué puede hacer el rol de soporte.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las capas y los repositorios hacen el código más claro, pero a veces esconden problemas de rendimiento. La próxima lección muestra el más común y cómo resolverlo sin romper el diseño.",
      },
    ],
    keyTakeaways: [
      "Una frontera de confianza es donde entran datos que no controlas: todo lo que cruza se verifica.",
      "Valida el formato de los datos en el adaptador, apenas entran.",
      "La identidad sale de la sesión verificada, nunca de lo que manda el cliente.",
      "Los permisos van en el caso de uso o el dominio, para que ninguna entrada los saltee.",
    ],
  },
  {
    slug: "arquitectura-rendimiento-y-abstracciones",
    title: "Rendimiento sin romper el diseño",
    summary: "Cuándo una abstracción esconde un problema de rendimiento, como el N+1 detrás de un repositorio, y cómo resolverlo sin romper las capas.",
    skillId: "arquitectura",
    level: "avanzado",
    minutes: 7,
    module: "En un equipo real",
    objective: "detectar cuándo una abstracción esconde un problema de rendimiento (como N+1) y resolverlo sin romper capas.",
    blocks: [
      {
        type: "p",
        text: "La pantalla «Mis pedidos» tardaba medio segundo con diez pedidos. Ahora, con clientes que tienen cientos, tarda ocho segundos. El código se ve limpio: un bucle que pide cada pedido al repositorio. El problema es lo que no se ve: cada vuelta del bucle es una consulta a la base de datos.",
      },
      {
        type: "term",
        term: "Problema N+1",
        definition: "cuando haces una consulta para traer una lista y después una consulta más por cada elemento. Con 200 pedidos, son 201 viajes a la base de datos en lugar de uno o dos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en ir al supermercado. Puedes ir una vez con la lista completa, o ir y volver de tu casa por cada producto. Cada viaje por separado es razonable; doscientos viajes no. La abstracción del repositorio esconde cuántos viajes estás haciendo.",
      },
      { type: "h2", text: "Cómo se ve el N+1" },
      {
        type: "code",
        lang: "typescript",
        code: `// N+1: una consulta por cada pedido
const ids = await pedidos.idsDeCliente(clienteId);
const lista = [];
for (const id of ids) {
  lista.push(await pedidos.buscar(id)); // un viaje a la base por vuelta
}

// Mejor: el repositorio ofrece una operación para el caso de uso
const lista2 = await pedidos.deClienteConItems(clienteId); // una o dos consultas`,
        caption: "Ambas versiones se leen parecido; la diferencia está en cuántas consultas hacen.",
      },
      {
        type: "p",
        text: "La solución no es meter SQL en el caso de uso. Es que el repositorio ofrezca **una operación pensada para lo que necesitas**, como `deClienteConItems`, y que su implementación traiga todo de una vez. El diseño queda intacto y la consulta es eficiente.",
      },
      {
        type: "check",
        question: "Detectas un N+1 en un caso de uso. ¿Cuál es la mejor solución que respeta la arquitectura?",
        options: [
          "Escribir el SQL directamente en el caso de uso, con un `JOIN` que traiga todo de una vez.",
          "Agregar al repositorio un método que traiga los datos necesarios de una sola vez.",
          "Agregar más servidores para que las 201 consultas corran más rápido.",
        ],
        answer: 1,
        explanation: "El repositorio es el lugar para optimizar el acceso a datos. Un método específico mantiene la lógica limpia y resuelve el problema. Agregar servidores no reduce los viajes a la base.",
      },
      { type: "h2", text: "Medir antes de optimizar" },
      {
        type: "p",
        text: "No todas las capas son lentas. Una llamada a función entre capas cuesta casi nada; lo caro es la red, la base de datos y el disco. Por eso, antes de cambiar el diseño, **mide** dónde se va el tiempo: registra cuántas consultas hace cada pedido HTTP y cuánto tarda cada una.",
      },
      {
        type: "list",
        items: [
          "Activa el log de consultas del ORM en desarrollo y cuenta cuántas hace cada pantalla.",
          "Busca consultas dentro de bucles, o llamadas a servicios externos dentro de bucles.",
          "Si un dato se lee mucho y cambia poco, considera una caché con un Decorator.",
        ],
      },
      {
        type: "term",
        term: "Lectura optimizada",
        definition: "una consulta pensada solo para mostrar datos (un listado, un reporte), que puede saltear las entidades y devolver directamente lo que la pantalla necesita.",
      },
      {
        type: "p",
        text: "Para pantallas de solo lectura, como un listado o un reporte, no hace falta cargar entidades completas con todas sus reglas. Puedes tener una consulta específica que devuelva un objeto simple con lo justo. Las entidades se usan cuando vas a **cambiar** algo y hay reglas que proteger.",
      },
      {
        type: "try",
        prompt: "Un reporte mensual carga 10.000 entidades `Pedido` completas solo para sumar los totales y tarda mucho. ¿Qué harías?",
        answer: "Una consulta de lectura específica que haga la suma en la base de datos (por ejemplo, un `SUM` agrupado por día) y devuelva solo los números. No hace falta crear 10.000 entidades para leer un total: no se va a modificar nada.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: abandonar la arquitectura «porque es lenta» sin medir. En la mayoría de los casos el problema son consultas de más, no las capas. Mide, encuentra el cuello de botella y arréglalo en el adaptador.",
      },
      {
        type: "check",
        question: "Un compañero propone eliminar las interfaces de los repositorios «para que la app sea más rápida». ¿Qué le responderías?",
        options: [
          "Tiene razón: cada interfaz agrega una demora en cada llamada, y en una app grande eso se acumula mucho.",
          "Una interfaz no agrega una demora que se note; la lentitud suele estar en la red o la base. Midamos primero.",
          "Hay que reescribir la app en otro lenguaje, porque en TypeScript las interfaces siempre hacen todo más lento.",
        ],
        answer: 1,
        explanation: "Llamar a un método a través de una interfaz es prácticamente gratis comparado con una consulta a la base de datos. La medición dirá dónde está el tiempo de verdad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Toda decisión de arquitectura, como agregar una caché o separar un servicio, tiene ventajas y costos. La próxima lección muestra cómo comparar opciones y dejar la decisión por escrito para que el equipo no la discuta otra vez cada seis meses.",
      },
    ],
    keyTakeaways: [
      "Las abstracciones pueden esconder consultas de más, como el problema N+1.",
      "Resuelve el rendimiento en el adaptador, con métodos pensados para cada caso de uso.",
      "Mide antes de optimizar: lo caro es la red y la base de datos, no las capas.",
      "Para pantallas de solo lectura, una consulta específica puede saltear las entidades.",
    ],
  },
  {
    slug: "arquitectura-decisiones-y-adr",
    title: "Decidir y dejarlo por escrito: ADR",
    summary: "Cómo comparar opciones de arquitectura por atributos de calidad y registrar cada decisión importante en un ADR corto que el equipo pueda consultar.",
    skillId: "arquitectura",
    level: "avanzado",
    minutes: 7,
    module: "En un equipo real",
    objective: "comparar opciones por atributos de calidad y registrar la decisión en un ADR corto.",
    blocks: [
      {
        type: "p",
        text: "Llegas a un equipo y ves que los eventos se mandan por una cola en lugar de llamar directo a los servicios. Preguntas por qué y nadie sabe: quien lo decidió se fue hace un año. Unos quieren cambiarlo y otros temen romper algo. La decisión se discute otra vez desde cero.",
      },
      {
        type: "term",
        term: "Atributo de calidad",
        definition: "una característica que el sistema debe tener más allá de lo que hace: rendimiento, disponibilidad, seguridad, facilidad de cambio, costo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en elegir un auto. No existe «el mejor auto»: hay uno más barato, otro más rápido, otro con más espacio. Primero decides qué te importa más (llevar a la familia, gastar poco) y después eliges. En arquitectura pasa lo mismo: no hay soluciones mejores, hay soluciones que priorizan cosas distintas.",
      },
      { type: "h2", text: "Toda decisión es un intercambio" },
      {
        type: "p",
        text: "Cada opción mejora algunos atributos y empeora otros. Una caché mejora el rendimiento pero puede mostrar datos viejos. Separar un servicio mejora la autonomía pero aumenta la complejidad operativa. Decidir bien es saber qué atributos importan **en este proyecto** y elegir a conciencia.",
      },
      {
        type: "compare",
        caption: "Cómo notificar a facturación cuando se confirma un pedido",
        columns: ["Llamada directa", "Evento en una cola"],
        rows: [
          { label: "Simplicidad", values: ["Alta: se lee en una función", "Menor: hay que seguir el evento"] },
          { label: "Disponibilidad", values: ["Si facturación cae, falla la confirmación", "Pedidos sigue funcionando; facturación procesa después"] },
          { label: "Consistencia", values: ["Inmediata", "Eventual: la factura llega unos segundos más tarde"] },
        ],
      },
      {
        type: "check",
        question: "Para una tienda que no puede dejar de vender aunque falle la facturación, ¿qué opción de la tabla prioriza lo importante?",
        options: [
          "La llamada directa, porque es más simple y la factura queda lista en el mismo momento de la venta.",
          "El evento en una cola, porque prioriza la disponibilidad de las ventas sobre la consistencia inmediata.",
          "Ninguna: hay que eliminar la facturación automática y hacerla a mano a fin de mes.",
        ],
        answer: 1,
        explanation: "El negocio dijo qué importa más: seguir vendiendo. La cola acepta facturas un poco más tarde a cambio de que una caída de facturación no frene las ventas.",
      },
      { type: "h2", text: "El ADR: una página por decisión" },
      {
        type: "term",
        term: "ADR",
        definition: "Architecture Decision Record, o registro de decisión de arquitectura: un documento corto que cuenta qué se decidió, por qué y qué consecuencias trae.",
      },
      {
        type: "code",
        lang: "markdown",
        code: `# ADR 007: Notificar a facturación con eventos en una cola

Estado: aceptado (2026-11-03)

## Contexto
Si facturación falla, hoy no se pueden confirmar pedidos.

## Decisión
Pedidos publica PedidoConfirmado en una cola; facturación lo consume.

## Consecuencias
+ Las ventas siguen aunque facturación esté caída.
- La factura llega unos segundos después; hay que manejar duplicados.`,
        caption: "Corto, fechado y guardado en el repositorio, junto al código.",
      },
      {
        type: "p",
        text: "Los ADR se guardan en el repositorio, por ejemplo en `docs/adr/`, y se revisan como cualquier cambio de código. No se borran: si una decisión cambia, se escribe un ADR nuevo que **reemplaza** al anterior, y así queda la historia completa.",
      },
      {
        type: "try",
        prompt: "Tu equipo decidió usar un monolito modular en lugar de microservicios. Escribe en tres frases el contexto, la decisión y una consecuencia negativa para su ADR.",
        answer: "Contexto: somos un equipo de cuatro personas y el dominio todavía cambia mucho. Decisión: un solo despliegue con módulos que solo se comunican por su `api.ts`. Consecuencia negativa: no podemos escalar un módulo por separado; si alguno lo necesita, habrá que extraerlo y escribir un ADR nuevo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir ADR solo con las ventajas. Si no anotas lo que pierdes, dentro de un año nadie sabrá que fue un costo aceptado a propósito y lo tratarán como un error.",
      },
      {
        type: "check",
        question: "¿Qué decisión merece un ADR?",
        options: [
          "El nombre de una variable del módulo de pagos.",
          "Elegir la base de datos principal del sistema.",
          "Arreglar un error de tipeo en un mensaje de la pantalla.",
        ],
        answer: 1,
        explanation: "Un ADR es para decisiones caras de cambiar y que afectan al equipo, como la base de datos. Lo que se cambia en minutos no necesita registro.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Para cerrar la ruta, vas a repasar los errores de arquitectura más comunes en equipos reales y cómo mejorar un sistema existente de a poco, sin la tentación de reescribirlo todo.",
      },
    ],
    keyTakeaways: [
      "Los atributos de calidad (rendimiento, disponibilidad, facilidad de cambio, costo) guían las decisiones.",
      "Toda decisión de arquitectura mejora unos atributos y empeora otros: elige según lo que importa en tu proyecto.",
      "Un ADR registra en una página el contexto, la decisión y sus consecuencias, buenas y malas.",
      "Los ADR viven en el repositorio y no se borran: una decisión nueva reemplaza a la anterior.",
    ],
  },
  {
    slug: "arquitectura-errores-comunes-y-evolucion",
    title: "Errores comunes y cómo evolucionar",
    summary: "Los errores de arquitectura más comunes (sobreingeniería, bola de barro, monolito distribuido) y cómo mejorar un sistema de a poco sin reescribirlo.",
    skillId: "arquitectura",
    level: "avanzado",
    minutes: 8,
    module: "En un equipo real",
    objective: "reconocer los errores de arquitectura más comunes y mejorar un sistema de a poco, sin reescribirlo.",
    blocks: [
      {
        type: "p",
        text: "El sistema de tu empresa tiene ocho años y está enredado. Alguien propone: «tiremos todo y empecemos de cero, esta vez bien». Un año y medio después, la versión nueva todavía no tiene todo lo que hacía la vieja, y la vieja siguió cambiando mientras tanto.",
      },
      {
        type: "term",
        term: "Deuda técnica",
        definition: "el costo futuro de atajos o decisiones que hoy hacen el código más difícil de cambiar. Como una deuda de dinero, se paga con «intereses»: cada cambio cuesta más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en remodelar una casa donde vives. No la demueles para construir otra: arreglas una habitación por vez y sigues viviendo ahí. Es más lento por ambiente, pero nunca te quedas en la calle.",
      },
      { type: "h2", text: "Los errores que más se repiten" },
      {
        type: "compare",
        caption: "Errores comunes, sus señales y qué hacer",
        columns: ["Señal", "Qué hacer"],
        rows: [
          { label: "Sobreingeniería", values: ["Interfaces con una sola implementación, diez archivos para algo simple", "Abstraer cuando aparezca la segunda variante real"] },
          { label: "Bola de barro", values: ["Cualquier módulo usa las tablas de cualquier otro", "Trazar fronteras y protegerlas con el linter"] },
          { label: "Monolito distribuido", values: ["Servicios que se despliegan juntos o comparten base", "Unirlos o darles datos y contratos propios"] },
          { label: "Dominio anémico", values: ["Entidades con solo datos; reglas repartidas en servicios", "Mover las reglas a las entidades"] },
        ],
      },
      {
        type: "p",
        text: "Fíjate que los errores vienen en pares opuestos: poca estructura (bola de barro) o demasiada (sobreingeniería). La meta no es aplicar todos los patrones, sino la estructura justa para los problemas que tienes hoy, con fronteras que permitan crecer mañana.",
      },
      {
        type: "check",
        question: "Un proyecto de una semana tiene puertos, adaptadores, cinco patrones y un framework de inyección, para un formulario de contacto. ¿Qué error es?",
        options: [
          "Bola de barro, porque hay demasiadas piezas mezcladas en un proyecto tan chico.",
          "Sobreingeniería: estructura que no resuelve ningún problema que el proyecto tenga.",
          "Monolito distribuido, porque cada patrón agrega una dependencia más entre las partes.",
        ],
        answer: 1,
        explanation: "Toda esa estructura tiene costo y no protege nada, porque casi no hay reglas de negocio. Es el error opuesto a la bola de barro.",
      },
      { type: "h2", text: "Evolucionar sin reescribir" },
      {
        type: "term",
        term: "Patrón estrangulador",
        definition: "reemplazar un sistema viejo de a poco: cada funcionalidad nueva o reescrita se construye aparte, y el tráfico se va desviando hacia ella hasta que lo viejo deja de usarse.",
      },
      {
        type: "diagram",
        caption: "Con el patrón estrangulador, cada paso es chico y reversible; nunca hay un «gran día del cambio».",
        layout: "flow",
        nodes: [
          { label: "Poner una fachada", sub: "todo el tráfico pasa por ahí" },
          { label: "Elegir una parte", sub: "por ejemplo, facturación" },
          { label: "Construirla con fronteras", sub: "puertos, tests, dominio", highlight: true },
          { label: "Desviar el tráfico", sub: "de a poco, midiendo" },
          { label: "Apagar lo viejo", sub: "solo de esa parte" },
        ],
      },
      {
        type: "p",
        text: "Dentro del mismo código pasa algo parecido: cada vez que tocas una zona enredada, déjala un poco mejor. Extrae una regla a una entidad, pon un repositorio delante de un SQL suelto o agrega un test. Muchas mejoras chicas, siempre con el sistema funcionando.",
      },
      {
        type: "try",
        prompt: "Tienes un controlador de 600 líneas que mezcla HTTP, reglas de descuento y SQL. No puedes parar el desarrollo. Ordena tres pasos chicos para mejorarlo.",
        answer: "Un orden posible: 1) escribir tests que fijen el comportamiento actual de la ruta; 2) extraer las reglas de descuento a funciones o entidades del dominio, con sus tests unitarios; 3) mover el SQL a un repositorio con una interfaz. Cada paso se despliega solo y el sistema sigue andando.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: refactorizar sin tests. Si cambias la estructura y no tienes cómo comprobar que el comportamiento sigue igual, estás apostando. Primero tests que fijen lo que hoy hace el código; después, los cambios.",
      },
      {
        type: "check",
        question: "¿Por qué el patrón estrangulador suele salir mejor que la reescritura total?",
        options: [
          "Porque es más rápido terminar todo: se reemplaza el sistema viejo entero en un solo paso, bien planificado.",
          "Porque entrega valor en pasos chicos, cada uno reversible, mientras el sistema viejo sigue funcionando.",
          "Porque no necesita tests: cada parte nueva se compara a mano con la vieja antes de reemplazarla.",
        ],
        answer: 1,
        explanation: "La reescritura total apuesta todo a un único gran día y persigue a un sistema viejo que sigue cambiando. El estrangulador reduce el riesgo: cada paso chico se prueba, se mide y, si falla, se revierte.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta. Ya puedes mirar un código y hablar de acoplamiento, responsabilidades y fronteras, elegir patrones con criterio y defender una decisión con un ADR. El siguiente paso natural es Diseño de sistemas, donde estas ideas se aplican a sistemas con millones de usuarios.",
      },
    ],
    keyTakeaways: [
      "Los errores comunes vienen en pares: poca estructura (bola de barro) o demasiada (sobreingeniería).",
      "La deuda técnica se paga con intereses: cada cambio cuesta más si no se reduce de a poco.",
      "Evoluciona con pasos chicos y reversibles, como el patrón estrangulador, en lugar de reescribir todo.",
      "Antes de refactorizar, escribe tests que fijen el comportamiento actual.",
    ],
  },
];

export default lessons;
