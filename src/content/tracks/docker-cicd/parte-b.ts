import type { Lesson } from "../../types";

/** Docker, CI/CD y observabilidad — Entrega y despliegue. Plan: docs/curriculum/docker-ci-cd-y-observabilidad.md */
const lessons: Lesson[] = [
  {
    slug: "devops-entornos-configuracion-y-secretos",
    title: "Entornos, configuración y secretos",
    summary: "Separa la configuración del código con variables de entorno y guarda contraseñas y claves fuera del repositorio, en el pipeline y en producción.",
    skillId: "devops",
    level: "intermedio",
    minutes: 7,
    module: "Entrega y despliegue",
    objective: "separar la configuración del código con variables de entorno y guardar los secretos fuera del repositorio.",
    blocks: [
      {
        type: "p",
        text: "Tu imagen es la misma en staging y en producción. Pero en staging la app debe usar la base de pruebas y la pasarela de pagos en modo test, y en producción, las reales. Si esos datos están escritos en el código, necesitarías dos imágenes. Y si la contraseña de la base está en el repositorio, cualquiera con acceso al código la tiene.",
      },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "un valor con nombre, como `DATABASE_URL`, que el sistema le pasa a un programa al arrancarlo. El programa la lee en lugar de tenerla escrita en el código.",
      },
      {
        type: "term",
        term: "Secreto",
        definition: "un dato de configuración que da acceso a algo: contraseñas, claves de API, tokens. Si se filtra, alguien puede hacerse pasar por tu app.",
      },
      { type: "h2", text: "La configuración vive afuera" },
      {
        type: "p",
        text: "La regla es simple: todo lo que cambia entre entornos se lee de variables de entorno. El código pregunta «¿cuál es la base?» y el entorno responde. Así la misma imagen sirve en todas partes.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un control remoto universal: es el mismo aparato en cada casa, pero se configura para el televisor de cada una. No fabricas un control distinto por casa; cambias su configuración.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// config.ts: leer y validar la configuración al arrancar
function requerida(nombre: string): string {
  const valor = process.env[nombre];
  if (!valor) throw new Error(\`Falta la variable de entorno \${nombre}\`);
  return valor;
}

export const config = {
  databaseUrl: requerida("DATABASE_URL"),
  pagosApiKey: requerida("PAGOS_API_KEY"),
  puerto: Number(process.env.PORT ?? 3000),
};`,
        caption: "Si falta algo, la app no arranca y lo dice claro, en lugar de fallar más tarde.",
      },
      {
        type: "p",
        text: "`requerida` lee la variable y, si no existe, corta el arranque con un mensaje que dice cuál falta. Es mucho mejor que descubrirlo cuando el primer cliente intenta pagar. `PORT` tiene un valor por defecto porque no es crítico.",
      },
      {
        type: "check",
        question: "En staging, la app arranca pero falla al procesar el primer pago porque `PAGOS_API_KEY` estaba vacía. ¿Qué habría evitado el problema?",
        options: [
          "Escribir la clave directamente en el código para que nunca falte en ningún entorno.",
          "Validar las variables obligatorias al arrancar, para que la app no inicie si falta una.",
          "Reiniciar la app cada vez que falla un pago, para que vuelva a leer las variables de entorno.",
        ],
        answer: 1,
        explanation: "Fallar al arrancar es lo mejor: el despliegue se detiene y el health check lo detecta antes de que llegue tráfico. Escribir la clave en el código la expone a todo el que vea el repositorio.",
      },
      { type: "h2", text: "Dónde guardar los secretos" },
      {
        type: "compare",
        caption: "Lugares donde aparecen secretos, de peor a mejor",
        columns: ["¿Seguro?", "Por qué"],
        rows: [
          { label: "En el código o en Git", values: ["No", "Queda en el historial para siempre, aunque lo borres después"] },
          { label: "Dentro de la imagen", values: ["No", "Cualquiera que baje la imagen puede leerlo"] },
          { label: "Secretos del pipeline", values: ["Sí, para CI", "Cifrados y ocultos en los logs del pipeline"] },
          { label: "Gestor de secretos", values: ["Sí, para producción", "Control de acceso, registro de uso y rotación"] },
        ],
      },
      {
        type: "term",
        term: "Gestor de secretos",
        definition: "un servicio que guarda secretos cifrados y se los entrega solo a quien tiene permiso, como AWS Secrets Manager, Google Secret Manager, Azure Key Vault o HashiCorp Vault.",
      },
      {
        type: "p",
        text: "En GitHub Actions los secretos se cargan en la configuración del repositorio y se leen como `secrets.NOMBRE`. En producción, la plataforma donde corre la app (un servicio de contenedores, Kubernetes) los toma del gestor de secretos y se los pasa como variables de entorno o archivos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si un secreto llegó alguna vez a Git, considéralo filtrado. Borrar el archivo no alcanza: el historial lo conserva. Lo correcto es **rotarlo** (generar uno nuevo y anular el viejo) de inmediato.",
      },
      {
        type: "try",
        prompt: "Revisa un proyecto tuyo (o imagina uno): ¿qué valores cambian entre tu computadora y producción? Sepáralos en «configuración común» y «secretos».",
        answer: "Configuración común: puerto, nivel de logs, URL pública de la app, nombre del entorno. Secretos: URL de la base con contraseña, claves de APIs externas (pagos, emails), claves para firmar sesiones o tokens. Los dos grupos van en variables de entorno; los secretos, además, salen de un gestor de secretos y nunca de un archivo en el repositorio.",
      },
      {
        type: "check",
        question: "Un compañero subió por error un `.env` con la clave de la pasarela de pagos y lo borró en el commit siguiente. ¿Qué hay que hacer?",
        options: [
          "Nada: ya se borró en el commit siguiente, así que la clave dejó de estar en el repositorio.",
          "Rotar la clave en la pasarela, porque sigue en el historial de Git y debe considerarse filtrada.",
          "Hacer el repositorio privado, para que nadie más pueda ver el commit donde quedó la clave.",
        ],
        answer: 1,
        explanation: "El historial de Git conserva el archivo, y puede haber copias en clones o forks. La única medida segura es anular esa clave y generar una nueva.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes una imagen y su configuración. Antes de mandarle tráfico, la plataforma necesita saber si la app está lista y cómo apagarla sin cortar a nadie. Eso son los health checks.",
      },
    ],
    keyTakeaways: [
      "Todo lo que cambia entre entornos se lee de variables de entorno, no del código.",
      "Valida la configuración obligatoria al arrancar para fallar temprano y claro.",
      "Los secretos van en los secretos del pipeline y en un gestor de secretos, nunca en Git ni en la imagen.",
      "Un secreto que llegó a Git está filtrado: rótalo.",
    ],
  },
  {
    slug: "devops-health-checks-y-apagado-ordenado",
    title: "Health checks y apagado ordenado",
    summary: "Agrega endpoints de salud para que la plataforma sepa cuándo mandar tráfico a tu app y haz que se apague sin cortar peticiones en curso.",
    skillId: "devops",
    level: "intermedio",
    minutes: 7,
    module: "Entrega y despliegue",
    objective: "agregar endpoints de salud a una API y hacer que se apague sin cortar peticiones en curso.",
    blocks: [
      {
        type: "p",
        text: "Despliegas una versión nueva. La plataforma arranca el contenedor y le manda clientes de inmediato, pero la app todavía se está conectando a la base: los primeros pedidos fallan. Al mismo tiempo, apaga el contenedor viejo de golpe y corta los pagos que estaba procesando. Nadie le dijo a la plataforma cuándo la app está lista ni cómo apagarla.",
      },
      {
        type: "term",
        term: "Health check",
        definition: "una pregunta automática y periódica que la plataforma le hace a tu app, normalmente pidiendo una URL como `/healthz`, para saber si está bien.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un restaurante que abre a las 12. A las 11:50 las luces están prendidas (la app está viva), pero la cocina todavía no está lista (no puede atender). Abrir la puerta antes de tiempo deja clientes esperando con hambre.",
      },
      { type: "h2", text: "Dos preguntas distintas" },
      {
        type: "compare",
        caption: "Vivo y listo no son lo mismo",
        columns: ["Liveness: ¿está vivo?", "Readiness: ¿está listo?"],
        rows: [
          { label: "Qué responde", values: ["El proceso no está colgado", "Puede atender: dependencias conectadas"] },
          { label: "Si falla", values: ["La plataforma lo reinicia", "Deja de mandarle tráfico, sin reiniciarlo"] },
          { label: "Qué debe revisar", values: ["Casi nada: responder ya es suficiente", "Lo que necesita para trabajar, como la base"] },
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `import express from "express";
import { pool } from "./db";

const app = express();
let apagando = false;

app.get("/healthz", (_req, res) => res.send("ok")); // liveness

app.get("/readyz", async (_req, res) => {            // readiness
  if (apagando) return res.status(503).send("apagando");
  try { await pool.query("SELECT 1"); res.send("listo"); }
  catch { res.status(503).send("sin base de datos"); }
});`,
        caption: "Dos endpoints: uno solo dice «sigo vivo»; el otro revisa la base de datos.",
      },
      {
        type: "p",
        text: "`/healthz` responde siempre que el proceso funcione. `/readyz` prueba la base con una consulta mínima y devuelve **503** (servicio no disponible) si no puede atender. La variable `apagando` la vas a usar enseguida.",
      },
      {
        type: "check",
        question: "Tu base de datos se cae por un minuto. El chequeo de liveness también consulta la base. ¿Qué pasa?",
        options: [
          "Nada grave: la app espera a que vuelva la base y mientras tanto responde errores sin reiniciarse.",
          "La plataforma reinicia los contenedores una y otra vez, aunque el problema no esté en ellos, y empeora todo.",
          "La plataforma deja de mandar tráfico a la app y espera tranquila a que la base vuelva, sin reiniciar nada.",
        ],
        answer: 1,
        explanation: "Si liveness depende de la base, una caída de la base hace que se reinicien todas las copias de la app sin necesidad. Las dependencias se revisan en readiness, que solo deja de mandar tráfico.",
      },
      { type: "h2", text: "Apagarse sin cortar a nadie" },
      {
        type: "term",
        term: "SIGTERM",
        definition: "la señal que el sistema le envía a un proceso para pedirle que termine. Es un aviso amable: si no termina en unos segundos, llega SIGKILL y lo corta de golpe.",
      },
      {
        type: "p",
        text: "Cuando la plataforma reemplaza un contenedor, le manda SIGTERM. Tu app debería dejar de aceptar trabajo nuevo, terminar las peticiones que están en curso y recién ahí salir. A eso se le llama **apagado ordenado** (graceful shutdown).",
      },
      {
        type: "code",
        lang: "typescript",
        code: `const server = app.listen(3000);

process.on("SIGTERM", () => {
  apagando = true;                 // readiness pasa a 503
  server.close(async () => {       // espera las peticiones en curso
    await pool.end();              // cierra la base de datos
    process.exit(0);
  });
});`,
        caption: "Al recibir SIGTERM: dejar de recibir, terminar lo pendiente y salir.",
      },
      {
        type: "p",
        text: "`apagando = true` hace que readiness responda 503, así la plataforma deja de mandarle clientes nuevos. `server.close` no acepta conexiones nuevas y llama a la función cuando terminaron las que estaban abiertas. Al final se cierran las conexiones a la base y el proceso sale.",
      },
      {
        type: "check",
        question: "Tu API recibe SIGTERM durante un despliegue y corta de inmediato con `process.exit(0)`. ¿Qué ven los clientes que estaban pagando en ese instante?",
        options: [
          "Nada: la plataforma reenvía su petición a otra copia de la app sin que lo noten.",
          "Un error o una conexión cortada, porque su petición se interrumpió a mitad de camino.",
          "Su pago se procesa igual, porque SIGTERM espera a que terminen las peticiones en curso.",
        ],
        answer: 1,
        explanation: "SIGTERM solo avisa; si la app sale sin esperar, corta lo que estaba haciendo. El apagado ordenado deja de recibir trabajo nuevo y termina el que ya estaba en curso antes de salir.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: en el Dockerfile, `CMD npm start` (sin corchetes) arranca un shell que no reenvía SIGTERM a tu app. Usa la forma `CMD [\"node\", \"dist/server.js\"]` para que la señal llegue a tu proceso.",
      },
      {
        type: "try",
        prompt: "Un endpoint de tu API genera reportes que tardan 90 segundos. La plataforma espera 30 segundos entre SIGTERM y SIGKILL. ¿Qué problema ves y qué harías?",
        answer: "Los reportes en curso se cortarían en cada despliegue. Opciones: aumentar el tiempo de espera de la plataforma, o mejor, mover los reportes a una cola de trabajos en segundo plano, que puede reintentar un trabajo interrumpido. Las peticiones HTTP deberían ser cortas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con health checks y apagado ordenado, la plataforma puede reemplazar versiones de forma segura. En la próxima lección vas a ver las distintas formas de hacer ese reemplazo y cuál elegir.",
      },
    ],
    keyTakeaways: [
      "Liveness responde «¿está vivo?»; readiness, «¿puede atender ahora?».",
      "Las dependencias, como la base de datos, se revisan en readiness, no en liveness.",
      "Al recibir SIGTERM, deja de aceptar trabajo nuevo, termina lo pendiente y sal.",
      "Usa la forma exec de `CMD` para que las señales lleguen a tu app.",
    ],
  },
  {
    slug: "devops-estrategias-de-despliegue",
    title: "Estrategias de despliegue",
    summary: "Rolling update, blue-green y canary: cómo reemplazar una versión por otra con poco riesgo y cuándo conviene cada estrategia.",
    skillId: "devops",
    level: "intermedio",
    minutes: 8,
    module: "Entrega y despliegue",
    objective: "elegir entre rolling update, blue-green y canary según el riesgo y el costo de cada cambio.",
    blocks: [
      {
        type: "p",
        text: "Una tienda online tiene cuatro copias de su API corriendo. Hay que publicar una versión nueva. Si apagas las cuatro y prendes las nuevas, la tienda queda fuera de servicio un rato. Y si la versión nueva tiene un error, todos los clientes lo sufren a la vez. Hay maneras mucho mejores de hacer el cambio.",
      },
      {
        type: "term",
        term: "Instancia",
        definition: "cada copia de tu app que está corriendo. Tener varias permite repartir el tráfico y seguir funcionando si una falla.",
      },
      {
        type: "term",
        term: "Balanceador de carga",
        definition: "el componente que recibe todas las peticiones y las reparte entre las instancias que están listas.",
      },
      { type: "h2", text: "Rolling update: de a poco" },
      {
        type: "p",
        text: "Se reemplazan las instancias de a una o de a pocas: prendes una nueva, esperas a que su readiness diga «listo», apagas una vieja y repites. Nunca hay corte. Es la estrategia por defecto de Kubernetes y de muchos servicios de contenedores.",
      },
      {
        type: "p",
        text: "Su costo: durante unos minutos conviven las dos versiones atendiendo clientes. Y si la nueva tiene un error, volver atrás es otro rolling update, que también tarda.",
      },
      {
        type: "check",
        question: "Durante un rolling update, la versión nueva lee un campo de la base que la vieja no escribe. ¿Qué problema puede aparecer?",
        options: [
          "Ninguno: en un rolling update solo corre una versión a la vez, así que nunca se mezclan los datos.",
          "Que, mientras conviven las dos versiones, algunas peticiones fallen porque cada una espera datos distintos.",
          "Que el balanceador no pueda repartir el tráfico, porque las dos versiones escuchan en puertos distintos.",
        ],
        answer: 1,
        explanation: "En un rolling update ambas versiones atienden a la vez por un rato. Por eso cada cambio debe ser compatible con la versión anterior, algo que vas a ver en la lección de migraciones.",
      },
      { type: "h2", text: "Blue-green: dos entornos y un interruptor" },
      {
        type: "p",
        text: "Tienes dos entornos completos e idénticos: «azul» (el actual) y «verde» (el nuevo). Despliegas en verde, lo pruebas sin clientes y, cuando estás conforme, cambias el balanceador para que todo el tráfico vaya a verde. Si algo sale mal, lo vuelves a azul en segundos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un teatro con dos escenarios giratorios: mientras se actúa en uno, en el otro se arma la escena siguiente. Cuando está lista, se gira el escenario. Si algo falla, se gira de vuelta.",
      },
      { type: "h2", text: "Canary: probar con pocos primero" },
      {
        type: "term",
        term: "Canary",
        definition: "publicar la versión nueva para un porcentaje pequeño del tráfico, vigilar sus errores y su velocidad, y ampliarlo de a poco si todo va bien.",
      },
      {
        type: "p",
        text: "El nombre viene de los canarios que los mineros llevaban para detectar gases: si el canario se descomponía, salían. Mandas, por ejemplo, el 5 % del tráfico a la versión nueva. Si sus errores suben, vuelves atrás y solo lo notó ese 5 %. Si va bien, pasas a 25 %, 50 % y 100 %.",
      },
      {
        type: "diagram",
        caption: "En un canary, el tráfico pasa a la versión nueva por etapas, mirando las métricas en cada una.",
        layout: "flow",
        nodes: [
          { label: "5 %", sub: "mirar errores y latencia", highlight: true },
          { label: "25 %", sub: "si todo va bien" },
          { label: "50 %" },
          { label: "100 %", sub: "versión vieja apagada" },
        ],
      },
      {
        type: "compare",
        caption: "Qué ofrece y qué cuesta cada estrategia",
        columns: ["Rolling", "Blue-green", "Canary"],
        rows: [
          { label: "Corte de servicio", values: ["No", "No", "No"] },
          { label: "Volver atrás", values: ["Lento: otro rolling", "Inmediato: cambiar el tráfico", "Rápido: sacar el porcentaje"] },
          { label: "Costo extra", values: ["Bajo", "Alto: doble infraestructura un rato", "Medio: requiere buenas métricas"] },
          { label: "Cuántos sufren un error", values: ["Crece a medida que avanza", "Todos, hasta que vuelves", "Solo el porcentaje del canary"] },
        ],
      },
      {
        type: "try",
        prompt: "Elige una estrategia para cada caso: 1) un blog interno con poco tráfico; 2) el cambio del cálculo de precios de una aerolínea; 3) una migración de servidor en la que quieres poder volver atrás al instante.",
        answer: "1) Rolling update: simple y barato, el riesgo es bajo. 2) Canary: un error en precios es caro, así que conviene que lo vea primero un porcentaje chico mientras miras las métricas de errores y de ventas. 3) Blue-green: tienes el entorno viejo intacto y volver es cambiar el tráfico.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un canary sin métricas no sirve: si nadie mira los errores y la latencia de la versión nueva comparados con la vieja, solo estás repartiendo el riesgo a ciegas. Por eso la observabilidad, que verás en el próximo módulo, es parte del despliegue.",
      },
      {
        type: "check",
        question: "Tu equipo no puede pagar el doble de servidores, pero quiere que un error afecte a la menor cantidad de clientes posible. ¿Qué estrategia le conviene?",
        options: ["Blue-green, porque permite volver atrás al instante.", "Canary, con buenas métricas para decidir cada etapa.", "Apagar todo y prender la versión nueva de una sola vez."],
        answer: 1,
        explanation: "Canary limita el impacto a un porcentaje y no necesita duplicar todo el entorno. Blue-green da un rollback instantáneo, pero exige dos entornos completos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Todas estas estrategias publican código. Pero ¿y si quieres publicar el código hoy y mostrar la función nueva a los clientes la semana que viene? Para eso existen los feature flags.",
      },
    ],
    keyTakeaways: [
      "Rolling update reemplaza instancias de a poco; es simple, pero conviven dos versiones.",
      "Blue-green tiene dos entornos y cambia todo el tráfico de golpe; volver es instantáneo.",
      "Canary manda un porcentaje pequeño a la versión nueva y lo amplía mirando las métricas.",
      "Ninguna estrategia funciona sin health checks y sin métricas para decidir.",
    ],
  },
  {
    slug: "devops-feature-flags",
    title: "Feature flags: desplegar no es lanzar",
    summary: "Usa feature flags para publicar código apagado, activarlo para algunos usuarios, lanzarlo de forma gradual y apagarlo sin desplegar.",
    skillId: "devops",
    level: "intermedio",
    minutes: 7,
    module: "Entrega y despliegue",
    objective: "usar un feature flag para publicar código apagado y activarlo de forma gradual.",
    blocks: [
      {
        type: "p",
        text: "El equipo de marketing quiere lanzar el nuevo carrito de compras el lunes a las 9, con una campaña. El código está listo el jueves. Si esperas al lunes para desplegarlo, cualquier problema del despliegue coincide con el lanzamiento. ¿Y si el código ya estuviera en producción el jueves, apagado, y el lunes solo hubiera que prenderlo?",
      },
      {
        type: "term",
        term: "Feature flag",
        definition: "un interruptor en el código que decide, mientras la app corre, si una función está activa o no, sin necesidad de desplegar de nuevo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la instalación eléctrica de una casa nueva: los cables ya están dentro de las paredes, pero la luz del cuarto se prende cuando alguien acciona el interruptor. Instalar y encender son dos momentos distintos.",
      },
      { type: "h2", text: "Separar el despliegue del lanzamiento" },
      {
        type: "p",
        text: "**Desplegar** es poner código nuevo en producción. **Lanzar** es que los usuarios vean la función. Con un flag, despliegas cuando el código está listo y lanzas cuando el negocio quiere. Si algo falla después del lanzamiento, apagas el flag en segundos, sin rollback.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { flags } from "./flags";

app.get("/carrito", async (req, res) => {
  const usuario = req.user;
  const nuevo = await flags.isEnabled("carrito-nuevo", {
    userId: usuario.id,
    pais: usuario.pais,
  });
  res.render(nuevo ? "carrito-v2" : "carrito");
});`,
        caption: "El flag decide qué carrito ver según el usuario; las reglas se cambian afuera del código.",
      },
      {
        type: "p",
        text: "`flags.isEnabled` consulta un servicio de flags con el nombre del flag y datos del usuario. Las reglas («activo para el equipo interno», «activo para el 10 % de Chile») se configuran en ese servicio, no en el código. Hay servicios comerciales y abiertos, y el estándar **OpenFeature** permite cambiar de proveedor sin reescribir el código.",
      },
      {
        type: "check",
        question: "El nuevo carrito, ya lanzado, empieza a fallar a las 10 de la mañana. Está detrás de un flag. ¿Cuál es la forma más rápida de proteger a los clientes?",
        options: [
          "Revertir el commit y esperar a que el pipeline vuelva a desplegar.",
          "Apagar el flag: todos vuelven al carrito anterior en segundos, sin desplegar.",
          "Escribir a los clientes para que usen otra página mientras el equipo busca el error.",
        ],
        answer: 1,
        explanation: "La gracia del flag es poder apagar una función sin pasar por el pipeline. Después, con calma, arreglas el error y lo vuelves a activar.",
      },
      { type: "h2", text: "Lanzamientos graduales" },
      {
        type: "list",
        ordered: true,
        items: [
          "Activo solo para el equipo interno, para probar en producción con datos reales.",
          "Activo para un porcentaje chico de usuarios, mirando errores y cuántos terminan la compra.",
          "Activo para todos.",
          "Se borra el flag y el código viejo.",
        ],
      },
      {
        type: "p",
        text: "Se parece a un canary, pero a nivel de función y de usuario: el mismo cliente ve siempre la misma versión, y puedes elegir quién la ve (un país, un plan, los usuarios beta).",
      },
      {
        type: "try",
        prompt: "Dos equipos trabajan en la misma rama principal. Uno está a mitad de una función que tardará tres semanas. ¿Cómo puede integrar su código todos los días sin que los usuarios vean algo a medio hacer?",
        answer: "Poniendo la función detrás de un flag apagado. El código se integra y se despliega cada día (y pasa los tests), pero nadie lo ve. Así no hay una rama larga que después cueste unir. Cuando esté terminada, se activa para el equipo interno y luego de forma gradual.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cada flag es un `if` más en el código y una combinación más para probar. Un flag que quedó activo para todos hace meses es deuda: ponle fecha de vencimiento al crearlo y bórralo, junto con el código viejo, cuando el lanzamiento termine.",
      },
      {
        type: "check",
        question: "¿Cuál de estos usos de un feature flag es una mala idea?",
        options: [
          "Ocultar una función a medio hacer mientras se integra todos los días.",
          "Activar una función nueva solo para el 5 % de los usuarios de Perú, para medir su efecto.",
          "Dejar para siempre el flag y las dos versiones del código, «por si acaso».",
        ],
        answer: 2,
        explanation: "Los flags de lanzamiento son temporales. Mantener dos versiones para siempre duplica el código que hay que probar y mantener, y con el tiempo nadie recuerda qué hace cada flag.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los flags resuelven muchos problemas, pero no todos: a veces hay que volver atrás una versión entera. Y lo más difícil de volver atrás no es el código, es la base de datos.",
      },
    ],
    keyTakeaways: [
      "Desplegar es poner código en producción; lanzar es mostrarlo a los usuarios.",
      "Un feature flag decide en tiempo real si una función está activa, sin desplegar.",
      "Permite lanzamientos graduales y apagar una función con problemas en segundos.",
      "Los flags de lanzamiento son temporales: ponles fecha y bórralos al terminar.",
    ],
  },
  {
    slug: "devops-rollback-y-migraciones",
    title: "Rollback y migraciones sin miedo",
    summary: "Planea cómo volver atrás antes de desplegar y escribe migraciones de base de datos compatibles hacia atrás con el patrón expandir y contraer.",
    skillId: "devops",
    level: "intermedio",
    minutes: 8,
    module: "Entrega y despliegue",
    objective: "planear un rollback y escribir migraciones de base de datos compatibles hacia atrás con el patrón expandir y contraer.",
    blocks: [
      {
        type: "p",
        text: "Son las tres de la mañana. La versión nueva tiene un error grave y decides volver a la anterior. Lo haces, pero la anterior tampoco arranca: la versión nueva había renombrado una columna de la base, y el código viejo busca el nombre viejo. Ahora no puedes ir ni para adelante ni para atrás.",
      },
      {
        type: "term",
        term: "Rollback",
        definition: "volver a la versión anterior de la app cuando la nueva tiene un problema.",
      },
      {
        type: "term",
        term: "Migración",
        definition: "un script versionado que cambia la estructura de la base de datos, por ejemplo, agregar una tabla o una columna.",
      },
      { type: "h2", text: "El rollback se planea antes" },
      {
        type: "p",
        text: "Volver atrás debería ser un comando o un clic, no una idea improvisada en medio de un incidente. Si etiquetas cada imagen con su commit, el rollback del código es desplegar la imagen anterior. Lo difícil es todo lo que no está en la imagen: la base de datos, los mensajes en colas, los archivos ya guardados.",
      },
      {
        type: "check",
        question: "¿Qué hace que el rollback del código sea simple cuando sigues lo visto en esta ruta?",
        options: [
          "Que el pipeline vuelve a compilar el código del commit anterior y lo despliega en unos minutos.",
          "Que la imagen anterior, etiquetada con su SHA, sigue en el registro y se despliega tal cual.",
          "Que Git guarda una copia de la base de datos en cada commit, así que se vuelve atrás todo junto.",
        ],
        answer: 1,
        explanation: "Con artefactos inmutables y etiquetados, volver atrás es desplegar uno que ya existe y ya fue probado. Git no guarda los datos de la base.",
      },
      { type: "h2", text: "La regla: la base acepta las dos versiones" },
      {
        type: "p",
        text: "Durante un rolling update o un canary conviven la versión vieja y la nueva, y las dos usan la misma base. Además, si haces rollback, la versión vieja vuelve a usar una base que ya cambió. Por eso cada migración debe dejar la base compatible con la versión anterior del código.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como mudar una oficina sin cerrarla: primero abres la nueva y trabajas en las dos durante un tiempo, después llevas a la gente de a poco y recién al final entregas la llave de la vieja. Si cierras la vieja el primer día, no tienes adónde volver.",
      },
      {
        type: "term",
        term: "Expandir y contraer",
        definition: "un patrón para cambiar la base en pasos seguros: primero agregas lo nuevo sin quitar lo viejo (expandir) y solo cuando nada usa lo viejo lo borras (contraer).",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Expandir:** agregas la columna nueva `nombre_completo`, opcional. La versión vieja la ignora.",
          "**Desplegar:** el código nuevo escribe en las dos columnas y lee de la nueva.",
          "**Copiar:** un proceso llena `nombre_completo` en las filas viejas.",
          "**Contraer:** semanas después, cuando ninguna versión usa la columna vieja, la borras.",
        ],
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Migración 1 (expandir): segura con la versión vieja
ALTER TABLE clientes ADD COLUMN nombre_completo text;

-- Migración 2 (copiar), en lotes para no bloquear la tabla
UPDATE clientes SET nombre_completo = nombre
WHERE nombre_completo IS NULL AND id BETWEEN 1 AND 10000;

-- Migración 3 (contraer): en un despliegue posterior
ALTER TABLE clientes DROP COLUMN nombre;`,
        caption: "Renombrar una columna en tres pasos, en lugar de un `RENAME` que rompe la versión vieja.",
      },
      {
        type: "p",
        text: "En cada momento, la versión que corre y la anterior funcionan con la base. La copia se hace en lotes porque un `UPDATE` sobre millones de filas puede bloquear la tabla y frenar la app. La migración 3 va en un despliegue posterior, cuando ya no quieres volver a una versión que use `nombre`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cambios que rompen la versión vieja si se hacen en un solo paso: renombrar o borrar columnas y tablas, cambiar el tipo de una columna y agregar una columna obligatoria sin valor por defecto. Todos se pueden hacer con expandir y contraer.",
      },
      {
        type: "try",
        prompt: "Quieres que la columna `telefono` sea obligatoria (`NOT NULL`), pero hay clientes viejos sin teléfono y la versión actual a veces no lo envía. ¿En qué pasos lo harías?",
        answer: "1) Desplegar código que siempre envíe un teléfono (o un valor por defecto). 2) Completar las filas viejas que no tienen, en lotes. 3) Cuando no queden filas vacías y ninguna versión en uso pueda insertar vacíos, agregar la restricción `NOT NULL`. Si la agregas primero, la versión actual empezaría a fallar al guardar.",
      },
      {
        type: "check",
        question: "Una migración hace `ALTER TABLE pedidos RENAME COLUMN total TO importe` en el mismo despliegue que el código que usa `importe`. ¿Qué pasa durante el rolling update?",
        options: [
          "Nada: el cambio de nombre es instantáneo, así que las instancias viejas nunca lo llegan a notar.",
          "Las instancias viejas, que aún atienden clientes, fallan al buscar `total`, y un rollback tampoco serviría.",
          "La base mantiene los dos nombres automáticamente hasta que la última instancia vieja se apaga.",
        ],
        answer: 1,
        explanation: "Mientras conviven versiones, la vieja necesita `total`. Con expandir y contraer agregarías `importe`, usarías las dos y borrarías `total` mucho después.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes llevar cambios a producción de forma segura y volver atrás si hace falta. Pero ¿cómo te enteras de que hace falta? En el próximo módulo vas a aprender a ver qué pasa adentro de tu app: la observabilidad.",
      },
    ],
    keyTakeaways: [
      "El rollback se planea antes de desplegar: debe ser un comando, no una improvisación.",
      "Con imágenes etiquetadas, volver atrás el código es desplegar la imagen anterior.",
      "Cada migración debe dejar la base compatible con la versión anterior del código.",
      "Expandir y contraer: agrega lo nuevo, migra, y borra lo viejo en un despliegue posterior.",
    ],
  },
];

export default lessons;
