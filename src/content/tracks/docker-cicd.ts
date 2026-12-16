import type { Track } from "../types";

const track: Track = {
  slug: "docker-ci-cd-y-observabilidad",
  title: "Docker, CI/CD y observabilidad",
  description:
    "Empaqueta tu aplicación en contenedores, automatiza su camino a producción y aprende a saber qué está pasando cuando ya está allí.",
  kind: "tecnologia",
  icon: "🐳",
  skillIds: ["devops"],
  lessons: [
    {
      slug: "docker-contenedores-desde-cero",
      title: "Contenedores y Docker",
      summary:
        "Qué es un contenedor, en qué se diferencia de una máquina virtual y cómo escribir un Dockerfile multi-stage pequeño y seguro.",
      skillId: "devops",
      level: "principiante",
      minutes: 14,
      blocks: [
        {
          type: "p",
          text: "La frase «en mi máquina funciona» ha costado incontables horas a los equipos de software. Los contenedores la resuelven empaquetando tu aplicación junto con todo lo que necesita para ejecutarse: runtime, librerías del sistema y configuración. El mismo artefacto que pruebas en tu portátil es el que llega a producción.",
        },
        { type: "h2", text: "Contenedor frente a máquina virtual" },
        {
          type: "p",
          text: "Una máquina virtual emula hardware completo y ejecuta su propio sistema operativo. Un contenedor, en cambio, es un **proceso aislado** que comparte el kernel del host. Linux le da la ilusión de estar solo mediante **namespaces** (su propio árbol de procesos, red y sistema de ficheros) y limita sus recursos con **cgroups** (CPU y memoria).",
        },
        {
          type: "code",
          lang: "text",
          code: `   Máquinas virtuales               Contenedores
+--------+ +--------+         +--------+ +--------+
| App A  | | App B  |         | App A  | | App B  |
| Libs   | | Libs   |         | Libs   | | Libs   |
| SO inv.| | SO inv.|         +--------+ +--------+
+--------+ +--------+         |  Motor de contenedores |
|    Hipervisor     |         +------------------------+
+-------------------+         |   SO host (kernel)     |
|     Hardware      |         |       Hardware         |
+-------------------+         +------------------------+`,
          caption: "Los contenedores no llevan un sistema operativo invitado: arrancan en milisegundos.",
        },
        { type: "h2", text: "Imágenes, capas y contenedores" },
        {
          type: "list",
          items: [
            "**Imagen:** una plantilla inmutable formada por capas de sistema de ficheros apiladas. Se identifica con un nombre y una etiqueta, como `node:22-alpine`.",
            "**Contenedor:** una instancia en ejecución de una imagen, con una capa escribible encima que desaparece al eliminarlo.",
            "**Registro:** un almacén de imágenes (Docker Hub, GitHub Container Registry, el registro de tu proveedor de nube) desde el que se hace `push` y `pull`.",
          ],
        },
        {
          type: "p",
          text: "Cada instrucción del Dockerfile genera una capa, y Docker cachea las capas que no han cambiado. Por eso el orden importa: copia primero lo que cambia poco (el `package.json`) y después lo que cambia mucho (tu código).",
        },
        { type: "h2", text: "Un Dockerfile multi-stage" },
        {
          type: "code",
          lang: "dockerfile",
          code: `# Etapa 1: instalar dependencias y compilar
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

# Etapa 2: imagen final mínima
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]`,
          caption: "La imagen final no contiene compiladores ni dependencias de desarrollo.",
        },
        {
          type: "p",
          text: "La etapa de build tiene todo lo necesario para compilar; la final solo copia el resultado. Así reduces el tamaño, el tiempo de despliegue y la superficie de ataque. Fíjate también en `USER node`: ejecutar como root dentro del contenedor es innecesario y peligroso.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Añade un `.dockerignore` con `node_modules`, `.git` y ficheros `.env`. Acelera el build y evita que secretos locales acaben dentro de la imagen.",
        },
        { type: "h2", text: "Comandos del día a día" },
        {
          type: "code",
          lang: "bash",
          code: `docker build -t mi-api:1.4.0 .
docker run --rm -p 3000:3000 --env-file .env.local mi-api:1.4.0
docker ps
docker logs -f <id-contenedor>
docker exec -it <id-contenedor> sh`,
        },
        {
          type: "p",
          text: "Para entornos locales con varios servicios (tu API, una base de datos, un Redis) usa **Docker Compose**, que describe todos los contenedores, redes y volúmenes en un único fichero. Los datos que deben sobrevivir al contenedor, como los de una base de datos, van en **volúmenes**, nunca en la capa escribible.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Evita la etiqueta `latest` en producción. Usa versiones explícitas o el digest de la imagen para que cada despliegue sea reproducible y puedas volver atrás con seguridad.",
        },
      ],
      keyTakeaways: [
        "Un contenedor es un proceso aislado con namespaces y cgroups que comparte el kernel del host.",
        "Las imágenes se construyen por capas cacheadas: ordena el Dockerfile de lo estable a lo cambiante.",
        "Los builds multi-stage producen imágenes pequeñas sin herramientas de compilación.",
        "Ejecuta como usuario no root, usa .dockerignore y etiquetas de versión explícitas.",
      ],
    },
    {
      slug: "pipelines-de-ci-cd",
      title: "Pipelines de CI/CD",
      summary:
        "Integración continua, entrega y despliegue continuos: cómo diseñar un pipeline rápido y fiable, con un ejemplo en GitHub Actions.",
      skillId: "devops",
      level: "intermedio",
      minutes: 14,
      blocks: [
        {
          type: "p",
          text: "Un pipeline de CI/CD es la cadena de montaje de tu software: cada cambio que haces pasa por las mismas comprobaciones automáticas antes de llegar a los usuarios. Bien diseñado, te permite desplegar varias veces al día con tranquilidad. Mal diseñado, es una fuente de esperas y de fallos que nadie entiende.",
        },
        { type: "h2", text: "CI, entrega continua y despliegue continuo" },
        {
          type: "list",
          items: [
            "**Integración continua (CI):** cada push o pull request dispara build, lint y tests. El objetivo es detectar problemas minutos después de introducirlos, no semanas.",
            "**Entrega continua:** cada cambio que pasa la CI produce un artefacto listo para desplegar. El paso a producción es una decisión humana de un clic.",
            "**Despliegue continuo:** el paso a producción también es automático. Requiere muy buena cobertura de tests y monitorización.",
          ],
        },
        { type: "h2", text: "Anatomía de un buen pipeline" },
        {
          type: "code",
          lang: "text",
          code: `push / PR
   |
   v
[ lint + typecheck ] -> [ tests unitarios ] -> [ build imagen ]
                                                     |
                                                     v
                         [ tests integración ] -> [ publicar artefacto ]
                                                     |
                                       (rama main)   v
                         [ desplegar staging ] -> [ smoke tests ] -> [ producción ]`,
          caption: "Lo barato y rápido primero; lo lento y caro después.",
        },
        {
          type: "p",
          text: "Ordena las etapas para **fallar rápido**: un error de tipos debería detectarse en 30 segundos, no tras diez minutos de tests de integración. Ejecuta en paralelo lo que no tiene dependencias y cachea las dependencias entre ejecuciones.",
        },
        { type: "h2", text: "Un ejemplo con GitHub Actions" },
        {
          type: "code",
          lang: "yaml",
          code: `name: ci

on:
  pull_request:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test

  imagen:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write
    steps:
      - uses: actions/checkout@v4
      - uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}
      - uses: docker/build-push-action@v6
        with:
          push: true
          tags: ghcr.io/\${{ github.repository }}:\${{ github.sha }}`,
          caption: "Tests en cada PR; imagen etiquetada con el commit solo en main.",
        },
        {
          type: "p",
          text: "Observa que la imagen se etiqueta con el SHA del commit. Así sabes exactamente qué código corre en cada entorno, y volver atrás es tan sencillo como desplegar la etiqueta anterior. El mismo artefacto pasa por staging y producción: **construye una vez, despliega muchas**.",
        },
        { type: "h2", text: "Estrategias de despliegue" },
        {
          type: "list",
          items: [
            "**Rolling update:** se reemplazan las instancias poco a poco. Es la estrategia por defecto en Kubernetes.",
            "**Blue-green:** tienes dos entornos idénticos y cambias el tráfico de uno a otro de golpe. Volver atrás es instantáneo.",
            "**Canary:** envías un pequeño porcentaje del tráfico a la versión nueva, vigilas las métricas y amplías gradualmente.",
            "**Feature flags:** separan el despliegue del lanzamiento: el código está en producción, pero la funcionalidad se activa cuando decides.",
          ],
        },
        {
          type: "p",
          text: "Sea cual sea la estrategia, define de antemano cómo volver atrás. Un rollback debería ser un comando o un clic, no un plan improvisado a las tres de la madrugada. Ten especial cuidado con las migraciones de base de datos: hazlas compatibles hacia atrás (primero añade la columna, despliega el código que la usa y solo después elimina la antigua) para que la versión anterior pueda seguir funcionando.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los tests inestables (flaky) destruyen la confianza en el pipeline: el equipo empieza a relanzar hasta que sale verde y deja de leer los fallos. Trátalos como bugs prioritarios.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Los secretos van en el gestor de secretos de tu plataforma de CI, nunca en el repositorio. Da a cada job solo los permisos que necesita.",
        },
      ],
      keyTakeaways: [
        "CI verifica cada cambio; la entrega continua lo deja listo; el despliegue continuo lo publica solo.",
        "Ordena el pipeline para fallar rápido y paraleliza lo independiente.",
        "Construye el artefacto una vez y promuévelo entre entornos, etiquetado con el commit.",
        "Canary, blue-green y feature flags reducen el riesgo de cada despliegue.",
      ],
    },
    {
      slug: "observabilidad-logs-metricas-y-trazas",
      title: "Observabilidad: logs, métricas y trazas",
      summary:
        "Los tres pilares de la observabilidad, logs estructurados, métricas RED y trazas distribuidas con OpenTelemetry, explicados con ejemplos.",
      skillId: "devops",
      level: "intermedio",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "Desplegar es solo la mitad del trabajo. Cuando un usuario dice que la app va lenta, necesitas poder responder dónde, desde cuándo y por qué sin tener que reproducir el problema. Eso es la **observabilidad**: la capacidad de entender el estado interno de un sistema a partir de las señales que emite.",
        },
        { type: "h2", text: "Logs estructurados" },
        {
          type: "p",
          text: "Un log es un registro de un evento discreto. El error más común es escribirlos como frases libres, imposibles de filtrar. Emite **logs estructurados** en JSON, con campos consistentes, para poder buscar todos los errores de un usuario o de una petición concreta.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `import pino from "pino";

const logger = pino({ level: process.env.LOG_LEVEL ?? "info" });

export function registrarPago(pedidoId: string, importe: number, traceId: string) {
  logger.info(
    { evento: "pago_completado", pedidoId, importe, traceId },
    "Pago completado"
  );
}`,
          caption: "Un log estructurado: cada campo se puede filtrar y agregar.",
        },
        {
          type: "list",
          items: [
            "Usa niveles con criterio: `error` para lo que requiere acción, `warn` para lo anómalo pero tolerado, `info` para eventos de negocio, `debug` para desarrollo.",
            "Incluye siempre un identificador de correlación (`traceId` o `requestId`).",
            "Nunca registres contraseñas, tokens ni datos personales innecesarios.",
          ],
        },
        { type: "h2", text: "Métricas" },
        {
          type: "p",
          text: "Las métricas son valores numéricos agregados en el tiempo: baratas de almacenar y perfectas para dashboards y alertas. Hay tres tipos básicos: **contadores** (solo suben, como peticiones totales), **gauges** (suben y bajan, como memoria en uso) e **histogramas** (distribuciones, como la latencia).",
        },
        {
          type: "p",
          text: "Para servicios que atienden peticiones, el método **RED** es un punto de partida excelente: **R**ate (peticiones por segundo), **E**rrors (porcentaje de errores) y **D**uration (latencia). Mide la latencia con percentiles, no con medias: un p99 de 3 segundos significa que uno de cada cien usuarios espera eso o más, aunque la media parezca estupenda.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cuidado con la cardinalidad: si usas el ID de usuario como etiqueta de una métrica, crearás millones de series temporales y tu sistema de métricas sufrirá. Esos detalles van en logs y trazas.",
        },
        { type: "h2", text: "Trazas distribuidas" },
        {
          type: "p",
          text: "En una arquitectura con varios servicios, una sola petición puede atravesar un gateway, tres servicios y dos bases de datos. Una **traza** reconstruye ese recorrido completo. Se compone de **spans**, cada uno con un inicio, una duración y un padre, y todos comparten un `trace_id` que viaja entre servicios en la cabecera `traceparent`.",
        },
        {
          type: "code",
          lang: "text",
          code: `trace 4bf92f... (total 840 ms)
|-- GET /checkout                    api-gateway     840 ms
    |-- POST /pedidos                servicio-pedidos 610 ms
    |   |-- SELECT pedidos           postgres          35 ms
    |   |-- POST /cobros             servicio-pagos   520 ms  <- cuello de botella
    |-- GET /recomendaciones         servicio-recos    90 ms`,
          caption: "Una traza muestra de un vistazo dónde se va el tiempo.",
        },
        {
          type: "p",
          text: "**OpenTelemetry** es el estándar abierto para instrumentar logs, métricas y trazas de forma independiente del proveedor. Sus SDK instrumentan automáticamente frameworks HTTP, clientes de bases de datos y colas, y exportan los datos a la herramienta que elijas.",
        },
        { type: "h2", text: "Alertas que merecen despertarte" },
        {
          type: "p",
          text: "Alerta sobre **síntomas** que afectan al usuario, no sobre causas. La CPU al 90% no es un problema si la latencia y los errores están bien. Define **SLO** (objetivos de nivel de servicio), por ejemplo que el 99,9% de las peticiones respondan en menos de 300 ms, y alerta cuando estés consumiendo tu presupuesto de error demasiado rápido.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Cada alerta debería tener un runbook: qué significa, cómo verificar el impacto y qué pasos seguir. Una alerta sin acción clara solo genera fatiga.",
        },
      ],
      keyTakeaways: [
        "Logs, métricas y trazas responden preguntas distintas y se complementan.",
        "Emite logs estructurados con un identificador de correlación.",
        "Mide servicios con RED y la latencia con percentiles; vigila la cardinalidad.",
        "Las trazas distribuidas muestran dónde se va el tiempo; OpenTelemetry es el estándar.",
        "Alerta sobre síntomas ligados a SLO, con un runbook por alerta.",
      ],
    },
  ],
};

export default track;
