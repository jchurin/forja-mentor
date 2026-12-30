import type { Lesson } from "../../types";

/** Docker, CI/CD y observabilidad — En producción. Plan: docs/curriculum/docker-ci-cd-y-observabilidad.md */
const lessons: Lesson[] = [
  {
    slug: "devops-seguridad-del-pipeline",
    title: "Seguridad del pipeline",
    summary: "Protege tu cadena de entrega: permisos mínimos en CI, OIDC en lugar de claves fijas, acciones fijadas por SHA y escaneo de imágenes.",
    skillId: "devops",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "reducir los permisos de un pipeline, evitar credenciales fijas con OIDC, fijar dependencias y escanear imágenes.",
    blocks: [
      {
        type: "p",
        text: "Tu pipeline tiene permiso para publicar imágenes y desplegar en producción. Si alguien logra meter código en él, por una acción de terceros comprometida o una dependencia maliciosa, tiene las llaves de todo. Muchos ataques recientes no entraron por la app, sino por la cadena que la construye.",
      },
      {
        type: "term",
        term: "Cadena de suministro",
        definition: "todo lo que interviene en construir tu software: dependencias, imágenes base, acciones del pipeline y las herramientas que lo ejecutan.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una fábrica de alimentos. Puedes tener la cocina impecable, pero si un proveedor te vende harina contaminada, el producto sale contaminado. Hay que controlar también lo que entra a la fábrica y quién tiene la llave del depósito.",
      },
      { type: "h2", text: "Permisos mínimos" },
      {
        type: "p",
        text: "En GitHub Actions, cada ejecución recibe un token (una credencial temporal) con permisos sobre el repositorio. Declara arriba del workflow que, por defecto, solo pueda leer, y dale más permisos únicamente al job que los necesita, como el que publica la imagen.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `permissions:
  contents: read          # por defecto, todo el workflow solo lee

jobs:
  deploy:
    environment: produccion   # exige aprobación y usa sus propios secretos
    permissions:
      contents: read
      id-token: write         # permite pedir un token OIDC
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
      - run: ./scripts/deploy.sh`,
        caption: "Permisos mínimos, un entorno protegido y una acción fijada por SHA.",
      },
      {
        type: "p",
        text: "`environment: produccion` hace que el job use un entorno de GitHub, que puede exigir una aprobación humana y tener secretos que otros jobs no ven. `id-token: write` habilita OIDC, que verás enseguida. Y la acción `checkout` no se referencia por `v7`, sino por el SHA exacto de un commit, con la versión en un comentario.",
      },
      {
        type: "check",
        question: "¿Por qué fijar una acción de terceros por SHA en lugar de por etiqueta, como `@v7`?",
        options: [
          "Porque el SHA hace que la acción corra más rápido, ya que GitHub no tiene que resolver la etiqueta.",
          "Porque una etiqueta se puede mover a otro código (por ejemplo, si roban la cuenta del autor); el SHA no.",
          "Porque GitHub no permite usar etiquetas en acciones de terceros, solo en las acciones oficiales de `actions/`.",
        ],
        answer: 1,
        explanation: "Es el mismo problema que con `latest` en las imágenes: una etiqueta es un nombre reasignable. Herramientas como Dependabot o Renovate abren pull requests automáticos que actualizan los SHA cuando sale una versión nueva.",
      },
      { type: "h2", text: "Sin claves fijas: OIDC" },
      {
        type: "term",
        term: "OIDC",
        definition: "un estándar con el que el pipeline demuestra quién es (este repositorio, esta rama) y la nube le da a cambio credenciales que duran minutos.",
      },
      {
        type: "p",
        text: "La forma vieja de desplegar en la nube era guardar una clave de acceso permanente como secreto del pipeline. Si se filtra, sirve para siempre. Con OIDC no hay clave guardada: en cada ejecución, la nube verifica que el pedido viene de tu repositorio y de la rama `main`, y entrega credenciales temporales con los permisos justos. AWS, Azure y Google Cloud lo soportan.",
      },
      {
        type: "check",
        question: "Un atacante ve los logs de un pipeline que despliega con OIDC y encuentra unas credenciales de la nube impresas por error. ¿Qué tan grave es comparado con una clave permanente?",
        options: [
          "Igual de grave: una credencial es una credencial, y el atacante puede usarla todo el tiempo que quiera.",
          "Menos grave: las credenciales de OIDC vencen en minutos y solo valen para lo que el rol permite; igual corrige el log.",
          "No es grave: OIDC cifra las credenciales antes de escribirlas en los logs, así que lo impreso no sirve.",
        ],
        answer: 1,
        explanation: "Las credenciales temporales reducen mucho la ventana de abuso. Con una clave permanente, el atacante podría usarla durante meses hasta que alguien la note.",
      },
      { type: "h2", text: "Escanear lo que publicas" },
      {
        type: "term",
        term: "Vulnerabilidad conocida (CVE)",
        definition: "un fallo de seguridad ya descubierto y publicado en una librería o un programa, con un identificador como `CVE-2025-1234`.",
      },
      {
        type: "p",
        text: "Tu imagen incluye una imagen base y decenas de dependencias, y cada semana se publican vulnerabilidades nuevas. Un escáner, como Trivy o Grype, compara lo que hay en la imagen contra esas listas. Lo habitual es correrlo en el pipeline y bloquear la publicación si aparece algo crítico con arreglo disponible.",
      },
      {
        type: "try",
        prompt: "El escáner encuentra 40 vulnerabilidades en tu imagen: 2 críticas con arreglo, 8 medias y 30 bajas sin arreglo disponible. El pipeline bloquea por todas. ¿Qué regla propondrías?",
        answer: "Bloquear solo por críticas y altas que tengan arreglo disponible, y registrar las demás para revisarlas. Bloquear por todo hace que el equipo desactive el escáner. Muchas de las bajas desaparecen usando una imagen base más chica, con menos programas adentro (como las variantes slim o distroless), y actualizándola seguido.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca imprimas secretos en los logs del pipeline (por ejemplo, con `echo` para depurar) y no ejecutes workflows con secretos sobre código de pull requests que vienen de forks (copias del repositorio hechas por personas de afuera) sin revisarlo: es una vía clásica de robo de credenciales.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Aun con todo esto, algún día algo va a fallar en producción. Lo que distingue a un buen equipo es cómo responde. Eso es lo que vas a ver en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "La cadena de suministro (dependencias, imágenes, acciones) también es superficie de ataque.",
      "Da permisos de solo lectura por defecto y amplía solo en el job que lo necesita.",
      "Usa OIDC para obtener credenciales temporales en lugar de guardar claves permanentes.",
      "Fija acciones por SHA y escanea las imágenes, bloqueando lo crítico con arreglo.",
    ],
  },
  {
    slug: "devops-incidentes-y-postmortems",
    title: "Incidentes y postmortems",
    summary: "Qué hacer cuando producción falla: roles, mitigar antes de investigar, comunicar, y escribir un postmortem sin culpas con acciones concretas.",
    skillId: "devops",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "seguir los pasos de respuesta a un incidente y escribir un postmortem sin culpas con acciones concretas.",
    blocks: [
      {
        type: "p",
        text: "Viernes, 20:30. Suena la alerta: falla el 30 % de los pagos. Cinco personas entran al mismo canal, todas prueban cosas a la vez, alguien reinicia la base «por las dudas», nadie avisa a atención al cliente. Dos horas después se arregla, pero nadie sabe bien qué pasó ni qué cambio lo solucionó.",
      },
      {
        type: "term",
        term: "Incidente",
        definition: "una situación en la que el servicio está fallando o degradado para los usuarios y hace falta actuar ya.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los bomberos. Cuando llegan a un incendio, una persona coordina, cada uno sabe su rol y primero se apaga el fuego. Averiguar qué lo causó viene después, con calma. Nadie investiga el cortocircuito mientras la casa se quema.",
      },
      { type: "h2", text: "Durante el incidente" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Declarar el incidente** y abrir un canal único para él.",
          "**Asignar roles:** quien coordina y decide, quien investiga y quien comunica.",
          "**Mitigar primero:** rollback, apagar un flag o desviar tráfico, aunque no sepas la causa.",
          "**Comunicar** el estado a la empresa y, si hace falta, a los clientes, cada cierto tiempo.",
          "**Anotar** en el canal lo que se hace y a qué hora.",
        ],
      },
      {
        type: "p",
        text: "El punto 3 es el más contraintuitivo. Si el problema empezó justo después de un despliegue, vuelve a la versión anterior primero y pregunta después. Entender la causa puede tardar horas; un rollback, minutos. Los clientes no necesitan que entiendas: necesitan que funcione.",
      },
      {
        type: "check",
        question: "Los errores de pagos empezaron 5 minutos después de un despliegue. Una compañera dice: «antes de hacer rollback, entendamos bien qué pasa». ¿Qué conviene?",
        options: [
          "Esperar a entender la causa, para no hacer cambios a ciegas que puedan empeorar el incidente.",
          "Hacer rollback ya para cortar el impacto, y después investigar con la versión anterior funcionando.",
          "Reiniciar todos los servidores, que suele resolver errores raros sin tener que tocar el código ni la versión.",
        ],
        answer: 1,
        explanation: "Mitigar va primero: el rollback está planeado y probado, y la versión anterior funcionaba. Investigar con los clientes sufriendo alarga el incidente sin necesidad.",
      },
      { type: "h2", text: "Después: el postmortem sin culpas" },
      {
        type: "term",
        term: "Postmortem",
        definition: "un documento escrito después de un incidente que cuenta qué pasó, por qué, cómo se resolvió y qué se va a cambiar para que no se repita.",
      },
      {
        type: "p",
        text: "**Sin culpas** significa que se busca qué del sistema permitió el error, no a quién castigar. Si una persona pudo borrar la base de producción con un comando, el problema es que el sistema lo permitía. Si la gente teme ser culpada, esconde errores y el equipo deja de aprender.",
      },
      {
        type: "code",
        lang: "markdown",
        code: `## Postmortem: pagos fallidos, 14 de marzo
**Impacto:** 30 % de pagos fallidos durante 42 min (unos 1.800 clientes).
**Línea de tiempo:** 20:24 despliegue · 20:30 alerta · 20:41 rollback · 21:06 normal.
**Causa:** la versión nueva leía una columna que la migración aún no había llenado.
**Qué funcionó:** la alerta por SLO avisó en 6 minutos.
**Qué falló:** el rollback tardó porque nadie sabía cómo hacerlo.
**Acciones:**
- [ ] Migraciones con expandir y contraer, revisadas en el PR (resp.: Ana, 30/3).
- [ ] Rollback de un clic documentado en el runbook (resp.: Leo, 21/3).`,
        caption: "Un postmortem breve: impacto, línea de tiempo, causa y acciones con responsable y fecha.",
      },
      {
        type: "try",
        prompt: "En un postmortem alguien escribe como acción: «Tener más cuidado al desplegar». ¿Por qué es una mala acción y cómo la reescribirías?",
        answer: "No se puede verificar ni tiene dueño: nadie sabe cuándo está cumplida, y «más cuidado» depende de la memoria de las personas. Una buena acción cambia el sistema: por ejemplo, «agregar al pipeline un test que corra las migraciones contra la versión anterior del código (responsable y fecha)». Así el error no depende de que alguien se acuerde.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un postmortem cuyas acciones nunca se hacen es peor que no tenerlo: da la sensación de que se aprendió algo. Sigue las acciones como cualquier otra tarea del equipo, con responsable y fecha.",
      },
      {
        type: "check",
        question: "¿Cuál de estas frases encaja con un postmortem sin culpas?",
        options: [
          "«Pedro desplegó sin revisar y rompió los pagos; de ahora en más tiene que tener más cuidado».",
          "«El pipeline permitió desplegar una migración incompatible sin ninguna verificación automática».",
          "«El incidente fue mala suerte y no se va a repetir, así que no hace falta cambiar nada».",
        ],
        answer: 1,
        explanation: "Describir la falla del sistema lleva a acciones que la evitan para todos. Culpar a una persona no impide que otra cometa el mismo error mañana.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con el tiempo, ¿cómo sabes si tu equipo entrega mejor? ¿Despliega más seguido, falla menos, se recupera más rápido? Para responderlo hay cuatro métricas muy usadas en la industria.",
      },
    ],
    keyTakeaways: [
      "En un incidente: declararlo, asignar roles, mitigar primero, comunicar y anotar.",
      "Mitigar (rollback, flag) va antes que entender la causa.",
      "Un postmortem sin culpas busca qué del sistema permitió el error, no a quién culpar.",
      "Las acciones de un postmortem cambian el sistema y tienen responsable y fecha.",
    ],
  },
  {
    slug: "devops-metricas-dora",
    title: "Medir la entrega: métricas DORA",
    summary: "Las cuatro métricas DORA para saber si tu equipo entrega software mejor: frecuencia, tiempo de entrega, tasa de fallas y tiempo de recuperación.",
    skillId: "devops",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "medir cómo entrega software tu equipo con las cuatro métricas DORA y elegir qué mejorar primero.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo armó el pipeline, los health checks y las alertas. El gerente pregunta: «¿y mejoramos?». Contestar «se siente más tranquilo» no alcanza. Contar líneas de código o pull requests tampoco: miden actividad, no resultados. ¿Qué medir para saber si entregas mejor?",
      },
      {
        type: "term",
        term: "DORA",
        definition: "un programa de investigación (DevOps Research and Assessment, hoy parte de Google Cloud) que estudió durante años a miles de equipos y propuso métricas para medir la entrega de software.",
      },
      { type: "h2", text: "Las cuatro métricas" },
      {
        type: "compare",
        caption: "Dos miden velocidad y dos miden estabilidad",
        columns: ["Qué mide", "Pregunta"],
        rows: [
          { label: "Frecuencia de despliegue", values: ["Velocidad", "¿Cada cuánto llegan cambios a producción?"] },
          { label: "Tiempo de entrega de cambios", values: ["Velocidad", "¿Cuánto tarda un commit en llegar a producción?"] },
          { label: "Tasa de fallas de cambios", values: ["Estabilidad", "¿Qué porcentaje de despliegues causa un problema?"] },
          { label: "Tiempo de recuperación", values: ["Estabilidad", "¿Cuánto tardas en recuperarte de un despliegue que falló?"] },
        ],
      },
      {
        type: "p",
        text: "La conclusión más importante de esa investigación: velocidad y estabilidad no se oponen. Los equipos que mejor rinden despliegan más seguido **y** fallan menos, porque cada cambio es pequeño, fácil de probar y fácil de deshacer.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el control de un auto en una curva: quien maneja bien no va lento por miedo ni rápido sin control. Va a buen ritmo porque tiene buenos frenos. El rollback, los tests y las alertas son los frenos que permiten ir rápido.",
      },
      {
        type: "check",
        question: "Un equipo despliega una vez por trimestre «para no romper nada», y cada despliegue causa problemas. ¿Qué dicen las métricas DORA de esa estrategia?",
        options: [
          "Que es correcta: menos despliegues significan menos oportunidades de fallar, aunque cada falla tarde más.",
          "Que tiene baja velocidad y baja estabilidad: cada despliegue junta tantos cambios que se vuelve riesgoso.",
          "Que solo debe mejorar la frecuencia de despliegue, porque la estabilidad no forma parte de DORA.",
        ],
        answer: 1,
        explanation: "Juntar meses de cambios en un despliegue lo hace grande y riesgoso. Los datos de DORA muestran que desplegar más seguido, en cambios chicos, mejora también la estabilidad.",
      },
      { type: "h2", text: "Cómo medirlas en tu equipo" },
      {
        type: "list",
        items: [
          "**Frecuencia:** cuenta los despliegues a producción que registra tu pipeline.",
          "**Tiempo de entrega:** resta la hora del commit a la hora en que ese commit llegó a producción.",
          "**Tasa de fallas:** despliegues que necesitaron rollback, arreglo urgente o un incidente, sobre el total.",
          "**Recuperación:** desde que empieza el problema hasta que el servicio vuelve a la normalidad, según tus incidentes.",
        ],
      },
      {
        type: "p",
        text: "No hace falta una herramienta cara para empezar: el historial del pipeline y la lista de incidentes alcanzan. Lo valioso es la tendencia mes a mes de tu propio equipo, no compararte con otros.",
      },
      {
        type: "try",
        prompt: "Tu equipo mide: 2 despliegues por mes, 12 días desde el commit hasta producción, 30 % de despliegues con problemas y 6 horas para recuperarse. ¿Qué mejorarías primero y con qué herramienta de esta ruta?",
        answer: "Hay varias buenas respuestas. Por ejemplo: el tiempo de recuperación de 6 horas sugiere que no hay un rollback simple; desplegar imágenes etiquetadas con un rollback de un clic y feature flags lo bajaría mucho. El 30 % de fallas pide mejores tests en CI y migraciones compatibles. Desplegar más seguido, en cambios más chicos, ayuda a ambas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si las métricas se usan para premiar o castigar personas, se deforman: aparecen despliegues vacíos para subir la frecuencia o incidentes que nadie registra. Úsalas para ver dónde trabar menos al equipo, no para rankear gente.",
      },
      {
        type: "check",
        question: "Para «mejorar la frecuencia de despliegue», alguien propone desplegar cada hora aunque no haya cambios. ¿Qué problema tiene?",
        options: [
          "Ninguno: la métrica sube, y eso ya muestra que el equipo entrega con más frecuencia.",
          "Mejora el número sin mejorar nada real: la métrica deja de reflejar lo que mide.",
          "Que el pipeline se rompería por correr tantas veces seguidas sin ningún cambio nuevo.",
        ],
        answer: 1,
        explanation: "Cuando una métrica se convierte en objetivo, la gente la optimiza aunque no sirva. Lo que importa es que los cambios reales lleguen rápido y seguros.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Para cerrar la ruta, vas a repasar los errores más comunes que aparecen en equipos reales y una lista de control para revisar cualquier proyecto antes de que llegue a producción.",
      },
    ],
    keyTakeaways: [
      "DORA mide la entrega con cuatro métricas: frecuencia, tiempo de entrega, tasa de fallas y recuperación.",
      "Velocidad y estabilidad no se oponen: cambios chicos y frecuentes mejoran ambas.",
      "Puedes medirlas con el historial del pipeline y la lista de incidentes.",
      "Úsalas para mejorar el sistema, nunca para premiar o castigar personas.",
    ],
  },
  {
    slug: "devops-errores-comunes",
    title: "Errores comunes y lista de control",
    summary: "Los errores de DevOps más frecuentes en equipos reales, cómo reconocerlos y una lista de control para revisar un proyecto antes de producción.",
    skillId: "devops",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "revisar un proyecto con una lista de control de producción y reconocer los errores de DevOps más frecuentes.",
    blocks: [
      {
        type: "p",
        text: "Te suman a un proyecto que «ya está en producción». Tiene Dockerfile, pipeline y un panel con gráficos. Pero ¿está bien hecho? Muchos problemas graves no se ven hasta el día que algo falla. Esta lección junta los errores más comunes de toda la ruta para que los reconozcas en cinco minutos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la lista de control de un piloto antes de despegar. El piloto sabe volar, pero igual revisa cada punto, porque un olvido pequeño en tierra es un problema enorme en el aire. La lista no reemplaza saber: evita olvidos.",
      },
      { type: "h2", text: "Errores en la imagen y el pipeline" },
      {
        type: "compare",
        caption: "Señales de alarma y su arreglo",
        columns: ["Lo que ves", "Qué hacer"],
        rows: [
          { label: "`FROM node:latest` o deploy de `latest`", values: ["No sabes qué versión corre", "Versión explícita; desplegar por SHA o digest"] },
          { label: "La app corre como root", values: ["Más daño si la comprometen", "`USER` sin privilegios en el Dockerfile"] },
          { label: "Se reconstruye la imagen para producción", values: ["Publicas algo no probado", "Construir una vez y promover"] },
          { label: "Se relanza el pipeline hasta que pase", values: ["Tests inestables ignorados", "Registrarlos como bugs y aislarlos"] },
        ],
      },
      {
        type: "check",
        question: "Revisando un repositorio encuentras un `.env` con claves en el historial de Git, de hace un año. El archivo ya no está. ¿Qué haces?",
        options: [
          "Nada, porque ya no está en la rama actual y nadie revisa commits de hace un año.",
          "Avisar y rotar esas claves: siguen en el historial y deben considerarse filtradas.",
          "Reescribir el historial de Git para quitar el archivo, y con eso las claves dejan de estar expuestas.",
        ],
        answer: 1,
        explanation: "Reescribir el historial no garantiza nada: puede haber clones y copias. Lo único seguro es anular esas claves y generar nuevas, y después prevenirlo con `.gitignore` y escaneo de secretos.",
      },
      { type: "h2", text: "Errores en el despliegue y la operación" },
      {
        type: "list",
        items: [
          "**No hay rollback probado:** nadie sabe cómo volver atrás hasta que lo necesita a las tres de la mañana.",
          "**Migraciones que rompen la versión anterior:** renombrar o borrar columnas en un solo paso.",
          "**Liveness que revisa la base:** una caída de la base reinicia todas las copias de la app.",
          "**Alertas sobre causas:** cuarenta alertas de CPU y memoria que nadie atiende.",
          "**Logs con datos sensibles:** contraseñas, tokens o tarjetas copiados a todos los sistemas de logs.",
        ],
      },
      {
        type: "try",
        prompt: "Un proyecto usa `CMD npm start` en el Dockerfile y en cada despliegue algunos clientes ven errores 502 durante unos segundos. ¿Qué dos lecciones de la ruta explican el problema?",
        answer: "La de health checks y apagado ordenado: con `CMD npm start` (forma shell), SIGTERM no llega a la app, que no termina las peticiones en curso y muere de golpe con SIGKILL. Además, si no hay readiness, el balanceador puede mandar tráfico a instancias nuevas antes de que estén listas. Arreglo: forma exec de `CMD`, manejo de SIGTERM y un endpoint de readiness.",
      },
      { type: "h2", text: "La lista de control" },
      {
        type: "list",
        ordered: true,
        items: [
          "Imagen multi-stage, sin root, con versiones fijas, `.dockerignore` y escaneo en CI.",
          "Pipeline en cada pull request, rápido, con la rama principal protegida.",
          "Imagen construida una vez, etiquetada con el SHA y promovida entre entornos.",
          "Configuración en variables de entorno y secretos en un gestor, nunca en Git.",
          "Liveness, readiness, apagado ordenado y rollback de un clic.",
        ],
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Migraciones compatibles con la versión anterior (expandir y contraer).",
          "Logs estructurados con identificador de correlación y sin datos sensibles.",
          "Métricas RED y trazas con OpenTelemetry.",
          "SLO definidos, alertas sobre síntomas y un runbook por alerta.",
          "Permisos mínimos en el pipeline, OIDC y acciones fijadas por SHA.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "No hace falta tener todo el primer día. Si heredas un proyecto con huecos, empieza por lo que más reduce el riesgo: rollback probado, secretos fuera de Git y una alerta sobre el síntoma más importante. Después avanza punto por punto.",
      },
      {
        type: "check",
        question: "Heredas un proyecto sin rollback, sin alertas y con un pipeline lento pero que funciona. Tienes una semana. ¿Por dónde empiezas?",
        options: [
          "Por acelerar el pipeline, porque es lo que más molesta al equipo y frena cualquier otra mejora que quieras hacer.",
          "Por un rollback probado y una alerta sobre el síntoma principal, porque reducen el daño cuando algo falle.",
          "Por agregar trazas a todos los servicios, para entender a fondo el sistema antes de tocar nada.",
        ],
        answer: 1,
        explanation: "Lo primero es poder enterarte de un problema y deshacerlo rápido. Un pipeline lento es incómodo, pero no deja a los clientes sin servicio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes llevar una app de tu computadora a producción y saber qué pasa con ella. Para profundizar, Forja tiene rutas de Docker, GitHub Actions, Kubernetes y Terraform, cada una sobre una de las piezas que usaste aquí.",
      },
    ],
    keyTakeaways: [
      "Muchos problemas graves no se ven hasta que algo falla: revisa con una lista de control.",
      "Imagen, pipeline, despliegue, observabilidad y seguridad tienen errores típicos reconocibles.",
      "Si heredas un proyecto con huecos, empieza por rollback, secretos y una alerta de síntoma.",
      "La lista no reemplaza entender: cada punto tiene su lección en esta ruta.",
    ],
  },
];

export default lessons;
