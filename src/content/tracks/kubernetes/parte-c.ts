import type { Lesson } from "../../types";

/** Kubernetes (formato guiado): lecciones 17–24. Plan: docs/curriculum/kubernetes.md */
const lessons: Lesson[] = [
  {
    slug: "kubernetes-daemonsets-jobs-y-cronjobs",
    title: "DaemonSets, Jobs y CronJobs",
    summary: "Más allá del Deployment: un Pod en cada nodo con DaemonSets, tareas que terminan con Jobs y tareas programadas con CronJobs.",
    skillId: "kubernetes",
    level: "intermedio",
    minutes: 8,
    module: "Datos, tareas y escalado",
    objective: "elegir el objeto correcto para un agente por nodo, una tarea única o una tarea programada, y escribir un CronJob seguro.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo necesita tres cosas nuevas: un agente que recolecte los logs de cada máquina, un proceso que importe un archivo de productos una sola vez y un informe de ventas todas las noches a las 2:30. Ninguno es «un servicio con 3 réplicas que corre para siempre», así que el Deployment no encaja.",
      },
      {
        type: "compare",
        caption: "Cuatro objetos, cuatro tipos de trabajo",
        columns: ["Cuántos Pods", "Termina"],
        rows: [
          { label: "Deployment", values: ["Los que pidas", "No: corre siempre"] },
          { label: "DaemonSet", values: ["Uno en cada nodo", "No: corre siempre"] },
          { label: "Job", values: ["Los necesarios para completar la tarea", "Sí: cuando termina bien"] },
          { label: "CronJob", values: ["Un Job en cada horario", "Cada ejecución sí"] },
        ],
      },
      { type: "h2", text: "DaemonSet: un Pod en cada nodo" },
      {
        type: "term",
        term: "DaemonSet",
        definition: "un objeto que asegura que haya una copia de un Pod en cada nodo (o en los que elijas). Si agregas un nodo, el Pod aparece ahí solo.",
      },
      {
        type: "p",
        text: "Es el patrón de los agentes de infraestructura: recolectores de logs como Fluent Bit, exportadores de métricas del nodo, el plugin de red o el de discos. Como suelen leer archivos de la máquina, tienen más permisos que una app normal: revisa bien qué imagen usas, porque un DaemonSet comprometido está en todos tus nodos a la vez.",
      },
      {
        type: "check",
        question: "Agregas 2 nodos nuevos a un clúster que tenía 5, y tienes un DaemonSet de recolección de logs. ¿Cuántos Pods de ese DaemonSet hay ahora?",
        options: ["5", "7", "Los que diga `replicas`"],
        answer: 1,
        explanation: "Un DaemonSet no tiene `replicas`: pone un Pod por nodo. Con 7 nodos, 7 Pods, sin que hagas nada.",
      },
      { type: "h2", text: "Jobs y CronJobs: trabajo que termina" },
      {
        type: "term",
        term: "Job",
        definition: "un objeto que corre Pods hasta que una tarea termine con éxito, reintentando si falla. Cuando termina, no vuelve a arrancar.",
      },
      {
        type: "term",
        term: "CronJob",
        definition: "un objeto que crea un Job según un horario, escrito con la sintaxis de cron, como «todos los días a las 2:30».",
      },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: batch/v1
kind: CronJob
metadata:
  name: informe-diario
spec:
  schedule: "30 2 * * *"              # minuto 30, hora 2, todos los días
  timeZone: "America/Mexico_City"
  concurrencyPolicy: Forbid           # no empezar si el anterior sigue
  jobTemplate:
    spec:
      backoffLimit: 3                 # reintentos antes de darlo por fallido
      template:
        spec:
          restartPolicy: OnFailure    # en Jobs: OnFailure o Never
          containers: [{ name: informe, image: ghcr.io/acme/informes:2.3.0 }]`,
      },
      {
        type: "p",
        text: "`schedule` usa cinco campos: minuto, hora, día del mes, mes y día de la semana. Sin `timeZone`, el horario se interpreta en la zona del control plane, que suele ser UTC. `concurrencyPolicy: Forbid` evita que dos informes corran a la vez si uno se demora.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un Job es como encargarle una mudanza a una empresa: el trabajo tiene un final y, si el camión se rompe, mandan otro hasta terminar. Un CronJob es el servicio de limpieza que viene todos los martes. Un Deployment, en cambio, es el guardia de seguridad que está siempre.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un Job puede correr más de una vez: por un reintento o porque se cayó el nodo a mitad de camino. Escribe tus tareas para que repetirlas no cause daño (idempotentes): por ejemplo, «marcar como enviados los correos pendientes» y no «enviar correo a todos».",
      },
      {
        type: "try",
        prompt: "Escribe el `schedule` para un respaldo que corre los domingos a las 4:00, y piensa qué `concurrencyPolicy` usarías si a veces tarda más de una semana (caso raro, pero posible).",
        answer: "`schedule: \"0 4 * * 0\"` (minuto 0, hora 4, cualquier día y mes, domingo = 0). Con `concurrencyPolicy: Forbid`, si el respaldo anterior sigue corriendo, el nuevo no empieza y no se pisan.",
      },
      {
        type: "check",
        question: "Necesitas importar un archivo de 2 millones de productos una sola vez, después de un despliegue. ¿Qué usas?",
        options: [
          "Un Deployment con 1 réplica que termina al importar el archivo.",
          "Un Job: corre hasta terminar y reintenta si falla.",
          "Un DaemonSet, para que lo procese cada nodo.",
        ],
        answer: 1,
        explanation: "Un Deployment reiniciaría la importación al terminar, para siempre. Un DaemonSet la correría una vez por nodo. El Job está hecho para tareas con final.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora tú decides cuántas réplicas tiene cada app. En la próxima lección Kubernetes lo decide solo, según el tráfico, y suma máquinas cuando no alcanzan.",
      },
    ],
    keyTakeaways: [
      "Un DaemonSet pone un Pod en cada nodo; ideal para agentes de infraestructura.",
      "Un Job corre hasta terminar con éxito y reintenta si falla.",
      "Un CronJob crea Jobs según un horario; define `timeZone` y `concurrencyPolicy`.",
      "Las tareas deben poder repetirse sin daño, porque un Job puede correr más de una vez.",
    ],
  },
  {
    slug: "kubernetes-autoescalado-hpa-y-nodos",
    title: "Autoescalado: más copias y más máquinas cuando hacen falta",
    summary: "Escala réplicas con el HorizontalPodAutoscaler, suma nodos con Cluster Autoscaler o Karpenter y protege tu app con un PodDisruptionBudget.",
    skillId: "kubernetes",
    level: "avanzado",
    minutes: 9,
    module: "Datos, tareas y escalado",
    objective: "configurar un HPA por CPU y explicar cómo se combina con el escalado de nodos y los PodDisruptionBudgets.",
    blocks: [
      {
        type: "p",
        text: "Tu app de delivery tiene 3 réplicas que alcanzan de sobra a las 10 de la mañana. A las 21 un viernes, el tráfico se multiplica y las réplicas no dan abasto. Podrías dejar 15 réplicas todo el día, pero pagarías por máquinas que la mayor parte del tiempo no hacen nada.",
      },
      {
        type: "term",
        term: "HPA (HorizontalPodAutoscaler)",
        definition: "un objeto que sube o baja la cantidad de réplicas de un Deployment según una métrica, como el uso de CPU, entre un mínimo y un máximo que tú fijas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un supermercado que abre más cajas cuando las filas crecen y las cierra cuando se vacían. Pero las cajas no aparecen al instante: el cajero tarda en llegar y sentarse. Con las réplicas pasa igual: un Pod nuevo tarda en arrancar y estar listo.",
      },
      { type: "h2", text: "Un HPA por CPU" },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api
spec:
  scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: api }
  minReplicas: 3
  maxReplicas: 20
  metrics:
    - type: Resource
      resource:
        name: cpu
        target: { type: Utilization, averageUtilization: 70 }`,
      },
      {
        type: "p",
        text: "Este HPA busca que las réplicas usen en promedio el 70 % de la CPU que tienen pedida. Cada pocos segundos compara: si el uso promedio es 140 %, el doble del objetivo, duplica las réplicas. Si baja, las reduce, con prudencia: por defecto espera unos minutos antes de bajar para no subir y bajar sin parar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El porcentaje se calcula sobre las **requests**. Sin requests de CPU, el HPA no puede calcular nada y no escala. Además necesita metrics-server, el componente que mide el uso de CPU y memoria de cada Pod, instalado en el clúster (los servicios gestionados suelen traerlo). Y si usas HPA, quita `replicas` del manifiesto: cada `apply` pelearía con el autoescalador.",
      },
      {
        type: "check",
        question: "El HPA tiene objetivo 70 % de CPU y hay 4 réplicas usando en promedio el 35 % de su request. ¿Hacia dónde va, si el mínimo es 2?",
        options: [
          "Sube a 8 réplicas, porque está lejos del objetivo.",
          "Baja hacia 2 réplicas, porque usan la mitad del objetivo.",
          "Se queda en 4, porque el HPA nunca reduce las réplicas por su cuenta.",
        ],
        answer: 1,
        explanation: "35 % es la mitad de 70 %, así que con la mitad de réplicas el promedio quedaría cerca del objetivo: 4 × 35 / 70 = 2. Baja de forma gradual y no por debajo de `minReplicas`.",
      },
      {
        type: "p",
        text: "La CPU no siempre es la mejor señal. Un worker que procesa una cola puede estar ocioso de CPU con mil mensajes esperando. Para esos casos se escala por métricas propias, como mensajes pendientes o peticiones por segundo. **KEDA** es una herramienta popular para eso y además permite bajar a cero réplicas cuando no hay trabajo.",
      },
      { type: "h2", text: "Cuando faltan máquinas" },
      {
        type: "p",
        text: "El HPA crea Pods, pero si no hay nodos con espacio, esos Pods quedan en Pending. Ahí entra el escalado de nodos: **Cluster Autoscaler** o **Karpenter** ven Pods que no entran, piden máquinas nuevas a la nube y, cuando sobran, las devuelven. Un nodo nuevo tarda minutos, no segundos.",
      },
      {
        type: "diagram",
        caption: "Dos niveles de escalado que trabajan juntos.",
        layout: "flow",
        nodes: [
          { label: "Sube el tráfico" },
          { label: "HPA crea Pods", sub: "según la métrica" },
          { label: "Pods en Pending", sub: "no hay espacio" },
          { label: "Se suman nodos", sub: "Cluster Autoscaler / Karpenter", highlight: true },
          { label: "Los Pods arrancan" },
        ],
      },
      {
        type: "term",
        term: "PodDisruptionBudget (PDB)",
        definition: "una regla que dice cuántos Pods de tu app pueden faltar a la vez durante un mantenimiento, por ejemplo al vaciar un nodo para apagarlo.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: api
spec:
  minAvailable: 2
  selector: { matchLabels: { app: api } }`,
      },
      {
        type: "p",
        text: "Cuando el autoescalador quiere apagar un nodo o el equipo lo actualiza, Kubernetes respeta el PDB: no saca Pods de la API si eso deja menos de 2 disponibles. También existe el **VPA**, que recomienda requests según el uso real; úsalo en modo recomendación si ya escalas por CPU con HPA, para que no se pisen.",
      },
      {
        type: "try",
        prompt: "Un sábado de ofertas esperas el triple de tráfico desde las 10:00 en punto. Tu HPA tiene `minReplicas: 3`. ¿Qué harías antes para que el pico no te tome por sorpresa?",
        answer: "Subir `minReplicas` antes del evento (por ejemplo, a 9) para tener capacidad lista, y bajarlo después. El autoescalado reacciona, pero tarda: Pods y nodos nuevos necesitan minutos. Para picos conocidos, conviene adelantarse.",
      },
      {
        type: "check",
        question: "El HPA subió a 12 réplicas, pero 5 están en Pending hace 10 minutos. ¿Qué falta?",
        options: [
          "Más réplicas en el HPA, para que el máximo deje lugar a los Pods en Pending.",
          "Capacidad de nodos: un escalador de nodos configurado, o un máximo de nodos más alto.",
          "Una liveness probe que reinicie los Pods que quedaron trabados en Pending.",
        ],
        answer: 1,
        explanation: "El HPA hizo su parte. Los Pods no entran en ningún nodo. Sin escalador de nodos, o con su máximo alcanzado, se quedan esperando.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conoces las piezas que usarás todos los días. El último módulo es sobre trabajar en equipo y en producción, y empieza por algo práctico: no copiar y pegar YAML para cada entorno.",
      },
    ],
    keyTakeaways: [
      "El HPA ajusta réplicas según una métrica, entre un mínimo y un máximo.",
      "El uso de CPU se calcula sobre las requests: sin requests, no escala.",
      "Cluster Autoscaler o Karpenter suman nodos cuando los Pods no entran.",
      "Un PodDisruptionBudget evita que un mantenimiento deje tu app sin réplicas suficientes.",
    ],
  },

  // ───────────────────────────── En producción ─────────────────────────────
  {
    slug: "kubernetes-helm-y-kustomize",
    title: "Helm y Kustomize: un manifiesto, varios entornos",
    summary: "Evita copiar YAML entre entornos: bases y overlays con Kustomize, charts y releases con Helm, y cuándo conviene cada uno.",
    skillId: "kubernetes",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "armar un overlay de producción con Kustomize, instalar un chart con Helm y elegir la herramienta adecuada para cada caso.",
    blocks: [
      {
        type: "p",
        text: "Tienes la misma app en desarrollo, staging y producción. Cambian unas pocas cosas: la cantidad de réplicas, la versión de la imagen, el nivel de log. Copiaste los archivos tres veces. Un día alguien agrega una probe en producción y se olvida de staging. Lo que probaste ya no es lo que corre.",
      },
      { type: "h2", text: "Kustomize: una base y parches por entorno" },
      {
        type: "term",
        term: "Kustomize",
        definition: "una herramienta integrada en kubectl que toma unos manifiestos base y les aplica parches por entorno, sin plantillas: todo sigue siendo YAML normal.",
      },
      {
        type: "term",
        term: "Overlay",
        definition: "la carpeta de un entorno en Kustomize: apunta a la base y dice solo lo que cambia, como la imagen o las réplicas.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `# overlays/produccion/kustomization.yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization
namespace: tienda-prod
resources:
  - ../../base               # deployment.yaml, service.yaml...
images:
  - name: ghcr.io/acme/api
    newTag: "1.5.0"
patches:
  - path: replicas.yaml      # un trozo de YAML con replicas: 6
configMapGenerator:
  - name: api-config
    literals: ["LOG_LEVEL=warn"]`,
      },
      {
        type: "p",
        text: "`kubectl kustomize overlays/produccion` muestra el YAML final sin aplicar nada, y `kubectl apply -k overlays/produccion` lo aplica. El `configMapGenerator` le pone al ConfigMap un sufijo según su contenido: si cambias `LOG_LEVEL`, el Deployment cambia y hay un rollout, como viste en la lección de ConfigMaps.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Kustomize es como un documento con notas adhesivas. El documento original (la base) no se toca; cada entorno le pega sus notas encima: «acá, 6 réplicas». Helm, en cambio, es un formulario con espacios en blanco que completas con tus datos.",
      },
      {
        type: "check",
        question: "En el overlay de staging necesitas la imagen `1.6.0-rc1` en lugar de la de producción. ¿Dónde cambias eso?",
        options: [
          "En `base/deployment.yaml`, porque ahí está la imagen que usan todos los overlays.",
          "En `overlays/staging/kustomization.yaml`, con `images` y `newTag`.",
          "Copiando la base a una carpeta nueva de staging.",
        ],
        answer: 1,
        explanation: "La base es común a todos los entornos. Lo que cambia por entorno va en su overlay. Así un cambio en la base llega a todos y no hay copias que se desincronicen.",
      },
      { type: "h2", text: "Helm: paquetes con plantillas" },
      {
        type: "term",
        term: "Chart de Helm",
        definition: "un paquete de manifiestos con plantillas y un archivo `values.yaml` de opciones. Al instalarlo con tus valores se crea una «release» con historial.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Instalar o actualizar una release con valores propios
helm upgrade --install api ./charts/api \\
  --namespace tienda --create-namespace \\
  -f values-produccion.yaml --set image.tag=1.5.0

helm template api ./charts/api -f values-produccion.yaml  # ver el YAML final
helm history api -n tienda       # versiones de la release
helm rollback api 4 -n tienda    # volver a la revisión 4
helm lint ./charts/api           # revisar errores comunes`,
      },
      {
        type: "p",
        text: "La gran fuerza de Helm es la distribución: casi todo el software de infraestructura (cert-manager, Prometheus, Argo CD) se publica como chart. Su punto débil es que las plantillas pueden volverse difíciles de leer y un error de sangría produce YAML inválido. Desde fines de 2025 existe Helm 4; algunos flags cambiaron de nombre respecto a Helm 3, así que revisa la documentación de tu versión.",
      },
      {
        type: "compare",
        caption: "¿Cuál elegir?",
        columns: ["Kustomize", "Helm"],
        rows: [
          { label: "Cómo funciona", values: ["Parches sobre YAML normal", "Plantillas que se completan con valores"] },
          { label: "Ideal para", values: ["Tus apps, con pocas diferencias por entorno", "Instalar software de terceros, o apps con muchas opciones"] },
          { label: "Leerlo en un pull request", values: ["Fácil", "Hay que renderizar para ver el resultado"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Mira siempre el resultado antes de aplicar: `helm template`, `kubectl kustomize` o `kubectl diff`. Y fija la versión de los charts de terceros con `--version`: si instalas «la última», un día cambia sin que nadie lo decida.",
      },
      {
        type: "try",
        prompt: "Tu equipo tiene 2 apps propias en 3 entornos y necesita instalar Prometheus en el clúster. ¿Qué herramienta usarías para cada cosa?",
        answer: "Kustomize para las 2 apps propias (una base y un overlay por entorno) y Helm para instalar Prometheus desde su chart oficial, con la versión fija. Muchos equipos combinan ambas, y herramientas como Argo CD soportan las dos.",
      },
      {
        type: "check",
        question: "Después de `helm upgrade`, la app empieza a fallar. ¿Cuál es la forma más rápida de volver a la versión anterior instalada con Helm?",
        options: [
          "`helm rollback` a la revisión anterior que aparece en `helm history`.",
          "Borrar la release y volver a instalarla desde cero con los valores de antes.",
          "Editar los Pods a mano para que usen la imagen anterior.",
        ],
        answer: 0,
        explanation: "Helm guarda cada revisión de la release. `helm history` te dice el número de la anterior y `helm rollback` vuelve a ella. Después, corrige los valores en Git para que no se repita.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya despliegas igual en todos los entornos. Ahora toca la seguridad, empezando por la pregunta más básica: quién puede hacer qué dentro del clúster.",
      },
    ],
    keyTakeaways: [
      "Kustomize usa una base común y overlays con los cambios de cada entorno.",
      "Helm empaqueta manifiestos en charts con valores y guarda releases con historial.",
      "Kustomize para tus apps; Helm para software de terceros. Se pueden combinar.",
      "Renderiza y revisa antes de aplicar, y fija la versión de los charts.",
    ],
  },
  {
    slug: "kubernetes-rbac-y-service-accounts",
    title: "RBAC: quién puede hacer qué en el clúster",
    summary: "Da permisos mínimos con RBAC: Roles, RoleBindings, ServiceAccounts para tus apps, los permisos peligrosos y cómo comprobarlos.",
    skillId: "kubernetes",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "crear un Role y un RoleBinding de mínimo privilegio para una app y comprobar sus permisos con `kubectl auth can-i`.",
    blocks: [
      {
        type: "p",
        text: "Un job de informes necesitaba leer un ConfigMap. Para que «funcione rápido», alguien le dio permiso de administrador de todo el clúster. Meses después, la imagen de ese job tiene una vulnerabilidad y un atacante la aprovecha. Con ese permiso, puede leer todos los secretos y borrar cualquier cosa.",
      },
      {
        type: "term",
        term: "RBAC",
        definition: "el sistema de permisos de Kubernetes, basado en roles: defines qué acciones están permitidas y a quién se las das. Todo lo que no se permite está prohibido.",
      },
      {
        type: "term",
        term: "ServiceAccount",
        definition: "la identidad de una app dentro del clúster. Los Pods la usan para hablar con el API server, igual que tú usas tu usuario.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las tarjetas de acceso de una oficina. El Role dice qué puertas abre una tarjeta («archivo, solo para mirar»). El RoleBinding es entregarle esa tarjeta a alguien. Y la ServiceAccount es el empleado que la lleva: en este caso, tu app.",
      },
      { type: "h2", text: "Las piezas" },
      {
        type: "list",
        items: [
          "**Role**: permisos dentro de un namespace: qué recursos (`configmaps`, `pods`), de qué grupo de la API (`\"\"` es el grupo base) y con qué verbos (`get`, `list`, `delete`).",
          "**RoleBinding**: le asigna un Role a un usuario, un grupo o una ServiceAccount.",
          "**ClusterRole** y **ClusterRoleBinding**: lo mismo, pero para todo el clúster. Úsalos solo cuando haga falta.",
        ],
      },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: leer-configmaps
  namespace: tienda
rules:
  - apiGroups: [""]                  # "" = el grupo base (core)
    resources: ["configmaps"]
    verbs: ["get", "list", "watch"]  # solo lectura`,
      },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: informes-leer-configmaps
  namespace: tienda
subjects:
  - { kind: ServiceAccount, name: informes, namespace: tienda }
roleRef:
  { kind: Role, name: leer-configmaps, apiGroup: rbac.authorization.k8s.io }`,
        caption: "En el Pod del job, `serviceAccountName: informes` hace que use esta identidad.",
      },
      {
        type: "check",
        question: "La ServiceAccount `informes` tiene el Role de arriba. El job intenta leer un Secret del mismo namespace. ¿Qué pasa?",
        options: [
          "Lo lee, porque los Secrets son parecidos a los ConfigMaps y comparten los mismos permisos.",
          "El API server lo rechaza con «forbidden»: el Role solo permite ConfigMaps.",
          "Lo lee, porque está en el mismo namespace.",
        ],
        answer: 1,
        explanation: "En RBAC solo está permitido lo que se nombra explícitamente. Secrets es otro recurso y el Role no lo menciona.",
      },
      { type: "h2", text: "Mínimo privilegio en la práctica" },
      {
        type: "list",
        items: [
          "Una ServiceAccount por app, nunca la `default` compartida.",
          "Si la app no habla con el API server (la mayoría), `automountServiceAccountToken: false` para no darle credenciales que no usa.",
          "Nada de comodines `*` en verbos o recursos, y `cluster-admin` solo para administradores reales.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Permisos que parecen inocentes y no lo son: `create` sobre `pods` (permite montar cualquier Secret del namespace), `get` o `list` sobre `secrets`, y `escalate`, `bind` o `impersonate`, que permiten conseguir más permisos de los que tienes.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# ¿Puede la ServiceAccount "informes" leer secrets en "tienda"?
kubectl auth can-i get secrets -n tienda \\
  --as=system:serviceaccount:tienda:informes      # no

# Todo lo que puede hacer
kubectl auth can-i --list -n tienda \\
  --as=system:serviceaccount:tienda:informes`,
      },
      {
        type: "try",
        prompt: "Un Deployment de una API necesita listar los Pods de su namespace para un panel interno. Escribe en palabras qué ServiceAccount, Role y RoleBinding crearías.",
        answer: "ServiceAccount `api-panel` en el namespace; Role con `apiGroups: [\"\"]`, `resources: [\"pods\"]` y `verbs: [\"get\", \"list\"]`; RoleBinding que una ese Role con esa ServiceAccount; y en el Deployment, `serviceAccountName: api-panel`. Nada de ClusterRole, porque solo necesita su namespace.",
      },
      {
        type: "check",
        question: "Un desarrollador pide permiso para crear Pods en el namespace de pagos «solo para probar». ¿Qué riesgo tiene?",
        options: [
          "Ninguno: crear Pods no da acceso a nada más que a los recursos de ese Pod.",
          "Puede crear un Pod que monte cualquier Secret de pagos y leer las claves.",
          "Solo el riesgo de gastar más recursos del clúster si se olvida de borrarlos.",
        ],
        answer: 1,
        explanation: "Crear Pods equivale en la práctica a leer los Secrets de ese namespace. Mejor un namespace de pruebas propio, sin secretos de producción.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "RBAC controla quién habla con el API server. Pero tus Pods también hablan entre sí, y por defecto cualquier Pod puede llegar a cualquier otro. La próxima lección cierra esa red.",
      },
    ],
    keyTakeaways: [
      "RBAC permite solo lo que se nombra: Role con recursos y verbos, RoleBinding para asignarlo.",
      "Cada app tiene su ServiceAccount, y sin token si no habla con el API server.",
      "Crear Pods o leer Secrets son permisos muy poderosos: dalos con cuidado.",
      "`kubectl auth can-i --as=...` comprueba qué puede hacer una identidad.",
    ],
  },
  {
    slug: "kubernetes-networkpolicies-denegar-por-defecto",
    title: "NetworkPolicies: quién puede hablar con quién",
    summary: "Cierra la red del clúster con NetworkPolicies: denegar por defecto, permitir solo lo necesario y no romper el DNS en el intento.",
    skillId: "kubernetes",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "aplicar una política de denegación por defecto en un namespace y permitir solo el tráfico del frontend hacia la API.",
    blocks: [
      {
        type: "p",
        text: "En tu clúster corren la tienda, el panel interno y la base de datos. Un atacante logra entrar a un Pod del panel por una vulnerabilidad. Como la red de Kubernetes es «plana» por defecto, desde ahí puede conectarse directo a la base de datos. Nada se lo impide.",
      },
      {
        type: "term",
        term: "NetworkPolicy",
        definition: "una regla que elige Pods por labels y dice qué tráfico pueden recibir o enviar. Lo que no se permite en la regla, queda bloqueado para esos Pods.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Sin políticas, el clúster es una casa con todas las puertas interiores abiertas. Una NetworkPolicy es ponerle cerradura a una habitación y darle llave solo a quien la necesita. Una diferencia: acá la cerradura no se nota hasta que la pones; antes, todo está abierto.",
      },
      { type: "h2", text: "Paso 1: cerrar todo" },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: denegar-ingress
  namespace: tienda
spec:
  podSelector: {}           # {} = todos los Pods del namespace
  policyTypes: ["Ingress"]  # tráfico entrante, sin reglas = nada entra`,
      },
      {
        type: "p",
        text: "Esta política elige todos los Pods del namespace y no permite ningún tráfico entrante. «Ingress» acá significa tráfico que entra al Pod (no tiene que ver con el objeto Ingress). «Egress» es el tráfico que sale. Desde este momento, solo pasa lo que permitas con otras políticas.",
      },
      {
        type: "check",
        question: "Aplicas `denegar-ingress` en el namespace `tienda`. ¿Qué pasa con el tráfico del frontend hacia la API, ambos en `tienda`?",
        options: [
          "Sigue funcionando, porque están en el mismo namespace.",
          "Se bloquea: hace falta otra política que lo permita.",
          "Solo se bloquea el tráfico que viene de internet.",
        ],
        answer: 1,
        explanation: "La política aplica a todos los Pods del namespace, también al tráfico entre ellos. Ahora hay que abrir, de forma explícita, cada camino necesario.",
      },
      { type: "h2", text: "Paso 2: abrir solo lo necesario" },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: api-desde-frontend
  namespace: tienda
spec:
  podSelector:
    matchLabels: { app: api }          # se aplica a la API
  policyTypes: ["Ingress"]
  ingress:
    - from:
        - podSelector:
            matchLabels: { app: frontend }   # solo desde el frontend
      ports: [{ protocol: TCP, port: 8080 }]`,
      },
      {
        type: "diagram",
        caption: "Con las dos políticas, solo el frontend llega a la API, y solo al puerto 8080.",
        layout: "flow",
        nodes: [
          { label: "Pod frontend", sub: "app: frontend" },
          { label: "Política api-desde-frontend", sub: "TCP 8080 permitido", highlight: true },
          { label: "Pod api", sub: "app: api" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las políticas no hacen nada sin un plugin de red que las aplique, como Calico o Cilium (la mayoría de los clústeres gestionados lo traen o lo permiten activar). Con un plugin que no las soporta, Kubernetes las acepta y no bloquea nada. Prueba siempre que el bloqueo funcione.",
      },
      {
        type: "p",
        text: "Si también cierras el tráfico de salida (`Egress`), no te olvides del DNS. Los Pods necesitan consultar al DNS del clúster, en el namespace `kube-system`, por el puerto 53 en UDP y TCP. Si lo bloqueas, ningún Pod puede resolver nombres como `api` y los errores son muy confusos.",
      },
      {
        type: "try",
        prompt: "Con las dos políticas aplicadas en tu clúster local (con un plugin que las soporte), crea un Pod temporal sin la label `app: frontend` e intenta llamar a la API. ¿Qué esperas? ¿Y con la label?",
        answer: "Sin la label, `wget http://api:8080` queda esperando hasta agotar el tiempo: el tráfico se descarta. Con `--labels=app=frontend` en `kubectl run`, la llamada funciona. Así compruebas que la política hace lo que crees.",
      },
      {
        type: "check",
        question: "Un compañero escribe `ingress: [{}]` en la política de la API «para que funcione». ¿Qué efecto tiene?",
        options: [
          "Bloquea todo el tráfico hacia la API, porque la regla está vacía.",
          "Permite tráfico desde cualquier origen: deshace la protección.",
          "Permite solo el tráfico que viene de Pods del mismo namespace.",
        ],
        answer: 1,
        explanation: "Una regla vacía no pone condiciones, así que coincide con todo. Es un error común que convierte una política en una puerta abierta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya controlas quién usa la API de Kubernetes y quién habla con quién. Falta la última capa: qué puede hacer cada contenedor dentro de su nodo. Eso es Pod Security.",
      },
    ],
    keyTakeaways: [
      "Por defecto, cualquier Pod puede hablar con cualquier otro.",
      "Empieza con una política que deniegue todo y abre solo los caminos necesarios.",
      "Las políticas requieren un plugin de red que las aplique: comprueba que bloqueen.",
      "Si cierras la salida, permite el DNS (puerto 53) o nada resolverá nombres.",
    ],
    practice: ["kubernetes-networkpolicy-y-rbac"],
  },
  {
    slug: "kubernetes-pod-security-y-securitycontext",
    title: "Pod Security: contenedores con lo mínimo",
    summary: "Ejecuta contenedores sin root, sin privilegios y con disco de solo lectura, y haz que el namespace lo exija con Pod Security Standards.",
    skillId: "kubernetes",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir un `securityContext` que cumpla el perfil restricted y activarlo en un namespace sin romper lo que ya corre.",
    blocks: [
      {
        type: "p",
        text: "Por defecto, muchos contenedores corren como root, pueden escribir en todo su sistema de archivos y tienen permisos especiales del sistema operativo. Si un atacante entra por una vulnerabilidad de tu app, empieza con todo eso a su favor, y algunos errores le permiten saltar del contenedor al nodo.",
      },
      {
        type: "term",
        term: "securityContext",
        definition: "la parte del manifiesto donde dices con qué permisos corre un Pod o un contenedor: qué usuario, si puede ganar privilegios, si puede escribir en su disco.",
      },
      {
        type: "term",
        term: "Pod Security Standards",
        definition: "tres perfiles estándar de seguridad para Pods: privileged (sin límites), baseline (bloquea lo más peligroso) y restricted (lo más estricto).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el personal de limpieza de un hotel: entra a las habitaciones, pero con una llave que no abre la caja fuerte ni la oficina del gerente. Si alguien le roba la llave, el daño queda limitado. Tu contenedor debería tener solo la llave que necesita.",
      },
      { type: "h2", text: "Un contenedor que cumple restricted" },
      {
        type: "code",
        lang: "yaml",
        code: `    spec:
      automountServiceAccountToken: false
      securityContext:                    # nivel Pod
        runAsNonRoot: true
        seccompProfile: { type: RuntimeDefault }
      containers:
        - name: api
          image: ghcr.io/acme/api:1.4.2
          securityContext:                # nivel contenedor
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities: { drop: ["ALL"] }
          volumeMounts: [{ name: tmp, mountPath: /tmp }]
      volumes: [{ name: tmp, emptyDir: {} }]`,
      },
      {
        type: "list",
        items: [
          "`runAsNonRoot`: el contenedor no arranca si intenta correr como root. Tu imagen debe definir un usuario sin privilegios.",
          "`allowPrivilegeEscalation: false`: el proceso no puede ganar más permisos de los que tiene.",
          "`capabilities: drop: [ALL]`: le quita los permisos especiales del sistema operativo.",
          "`readOnlyRootFilesystem`: nadie puede modificar los archivos de la imagen; para temporales, un `emptyDir` en `/tmp`.",
          "`seccompProfile: RuntimeDefault`: bloquea llamadas al sistema operativo que una app normal no usa.",
        ],
      },
      {
        type: "check",
        question: "Activas `readOnlyRootFilesystem: true` y tu app falla al arrancar con «Read-only file system» al escribir en `/tmp`. ¿Qué haces?",
        options: [
          "Volver a `readOnlyRootFilesystem: false`, porque la app necesita escribir para funcionar.",
          "Montar un volumen `emptyDir` en `/tmp`, para que solo esa carpeta sea escribible.",
          "Correr el contenedor como root, para que tenga permiso de escribir en `/tmp`.",
        ],
        answer: 1,
        explanation: "La idea es que la imagen no se pueda modificar, pero tu app sí necesita un lugar para temporales. Un `emptyDir` le da justo eso, sin abrir el resto.",
      },
      { type: "h2", text: "Que el namespace lo exija" },
      {
        type: "p",
        text: "Escribir bien tus manifiestos está bien, pero alguien puede olvidarse. **Pod Security Admission**, integrado en Kubernetes, revisa cada Pod al crearlo y lo rechaza si no cumple el perfil del namespace. Se activa con labels en el namespace.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: v1
kind: Namespace
metadata:
  name: pagos
  labels:
    pod-security.kubernetes.io/enforce: restricted   # rechaza lo que no cumple
    pod-security.kubernetes.io/warn: restricted      # además, avisa en kubectl`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "En un namespace que ya tiene apps, empieza con `warn` y `audit` (solo avisan y registran) en lugar de `enforce`. Arregla lo que aparezca y recién después pasa a `enforce`. `kubectl apply --dry-run=server` también te dice si un manifiesto pasaría.",
      },
      {
        type: "p",
        text: "Si necesitas reglas propias, como «solo imágenes de nuestro registro» o «prohibido `latest`», existen motores de políticas como **Kyverno** u **OPA Gatekeeper**, y las ValidatingAdmissionPolicy nativas de Kubernetes. Con ellos también puedes exigir imágenes firmadas, para asegurarte de que lo que corre salió de tu pipeline.",
      },
      {
        type: "try",
        prompt: "En tu clúster local, crea el namespace `pagos` con `enforce: restricted` e intenta crear ahí un Pod de `nginx:1.29-alpine` sin `securityContext`. ¿Qué pasa?",
        answer: "El API server rechaza el Pod y te lista lo que falta: `allowPrivilegeEscalation`, `capabilities`, `runAsNonRoot` y `seccompProfile`. Si agregas todo, la imagen oficial de nginx puede fallar porque espera correr como root: hay variantes «unprivileged» pensadas para esto.",
      },
      {
        type: "check",
        question: "Tu namespace tiene `enforce: restricted` y un Deployment no cumple. ¿Dónde ves el error?",
        options: [
          "En los logs de la app, porque el contenedor arranca igual y la política solo deja un aviso al iniciar el proceso.",
          "El Deployment se crea, pero el ReplicaSet no puede crear Pods: lo ves en `kubectl get events` o al describir el ReplicaSet.",
          "En ningún lado: Kubernetes ajusta solo el Deployment para que cumpla con el nivel `restricted` y lo deja correr.",
        ],
        answer: 1,
        explanation: "La revisión se hace al crear el Pod. El Deployment y el ReplicaSet existen, pero cada intento de Pod es rechazado y queda registrado en los eventos. Con `warn` activado, `kubectl apply` además te avisa al aplicar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu clúster tiene ahora tres capas de protección. Pero en producción las cosas igual fallan. La próxima lección te da un método para encontrar qué pasa cuando un Pod no arranca o no responde.",
      },
    ],
    keyTakeaways: [
      "El `securityContext` define con qué permisos corre cada Pod y contenedor.",
      "Restricted exige no root, sin escalada de privilegios, sin capabilities y seccomp.",
      "Un disco de solo lectura más un `emptyDir` en `/tmp` cubre a la mayoría de las apps.",
      "Activa Pod Security con labels en el namespace: primero `warn`, luego `enforce`.",
    ],
    practice: ["kubernetes-pod-endurecido"],
  },
  {
    slug: "kubernetes-diagnosticar-pods-que-fallan",
    title: "Diagnosticar Pods que fallan",
    summary: "Un método para encontrar el problema: get, describe, eventos, logs y kubectl debug, y qué significan Pending, CrashLoopBackOff y OOMKilled.",
    skillId: "kubernetes",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "seguir un método para diagnosticar un Pod que no arranca o un Service que no responde, y reconocer los estados de error más comunes.",
    blocks: [
      {
        type: "p",
        text: "Son las 11 de la noche y te avisan: «la API no funciona». En Kubernetes los errores rara vez se presentan claros. Lo que distingue a alguien con experiencia no es memorizar cada error, sino seguir siempre el mismo camino, de lo general a lo particular.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un médico de guardia: primero mira los signos vitales (¿qué está mal?), después la historia clínica (¿qué pasó?), luego pregunta al paciente (¿qué dice la app?) y por último pide estudios (métricas, depuración). No empieza operando.",
      },
      { type: "h2", text: "El método, en cuatro pasos" },
      {
        type: "code",
        lang: "bash",
        code: `# 1. ¿Qué está mal?
kubectl get pods -n tienda -o wide

# 2. ¿Por qué? Eventos y estado de cada contenedor
kubectl describe pod api-7c9f6d8b5-x2k4q -n tienda
kubectl events -n tienda --types=Warning

# 3. ¿Qué dice la app? (--previous = el intento anterior, el que falló)
kubectl logs api-7c9f6d8b5-x2k4q -n tienda --previous

# 4. ¿Cuánto consume?
kubectl top pods -n tienda`,
      },
      {
        type: "p",
        text: "El paso 2 resuelve la mayoría de los casos: la sección «Events» al final de `describe` suele decir el motivo con todas las letras. `--previous` es clave cuando el contenedor se reinicia: los logs del intento actual pueden estar vacíos, y la explicación está en el anterior.",
      },
      { type: "h2", text: "Los estados que vas a ver siempre" },
      {
        type: "compare",
        caption: "Estado, causa típica y dónde mirar",
        columns: ["Causa típica", "Dónde mirar"],
        rows: [
          { label: "Pending", values: ["Ningún nodo tiene espacio para sus requests, o el PVC no se puede montar", "Eventos de `describe`"] },
          { label: "ImagePullBackOff", values: ["Nombre o tag de imagen mal escrito, o registro privado sin credenciales", "Eventos de `describe`"] },
          { label: "CrashLoopBackOff", values: ["La app arranca y se cae: falta configuración, error al iniciar", "`logs --previous` y código de salida"] },
          { label: "OOMKilled (137)", values: ["Superó su límite de memoria", "«Last State» en `describe`"] },
          { label: "Running, no Ready", values: ["La readiness falla", "Eventos y el endpoint de salud"] },
        ],
      },
      {
        type: "term",
        term: "CrashLoopBackOff",
        definition: "el estado de un contenedor que arranca y se cae una y otra vez. Kubernetes espera cada vez más entre reintentos (hasta 5 minutos) para no saturar el nodo.",
      },
      {
        type: "check",
        question: "Un Pod está en CrashLoopBackOff y `kubectl logs` sale vacío. ¿Cuál es tu siguiente paso?",
        options: [
          "Borrar el Pod y esperar que el nuevo funcione, porque el reinicio suele limpiar el problema.",
          "`kubectl logs <pod> --previous` para ver qué dijo el intento caído, y el código de salida en `describe`.",
          "Subir el límite de memoria por las dudas, porque un log vacío suele indicar falta de memoria.",
        ],
        answer: 1,
        explanation: "El contenedor actual acaba de arrancar o está esperando reintentar; el que falló es el anterior. Ahí suele estar el mensaje, como «falta la variable DATABASE_URL».",
      },
      { type: "h2", text: "Cuando «el Service no responde»" },
      {
        type: "list",
        ordered: true,
        items: [
          "¿El EndpointSlice del Service tiene IPs? Si está vacío, el selector no coincide o ningún Pod está listo.",
          "¿El Pod responde directo? Prueba con `kubectl port-forward pod/<nombre> 8080:8080`.",
          "Si el Pod responde, el problema está en el camino: puertos del Service, la HTTPRoute o una NetworkPolicy.",
        ],
      },
      {
        type: "term",
        term: "Contenedor efímero",
        definition: "un contenedor temporal que `kubectl debug` agrega a un Pod que ya corre, con herramientas de diagnóstico, sin reiniciarlo ni cambiar su imagen.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Entra con herramientas a un Pod cuya imagen no tiene shell
kubectl debug -it api-7c9f6d8b5-x2k4q -n tienda \\
  --image=busybox:1.37 --target=api

# Copia del Pod con otro comando, para investigar un CrashLoop
kubectl debug api-7c9f6d8b5-x2k4q -n tienda -it \\
  --copy-to=api-debug --container=api -- sh`,
      },
      {
        type: "p",
        text: "Muchas imágenes de producción son mínimas y no tienen ni `sh`: es bueno para la seguridad, pero no puedes entrar con `kubectl exec`. `kubectl debug` resuelve eso. `--target` te deja ver los procesos del contenedor de tu app. Recuerda borrar las copias de depuración cuando termines.",
      },
      {
        type: "try",
        prompt: "Un Pod nuevo lleva 15 minutos en Pending. Los eventos dicen: «0/3 nodes are available: 3 Insufficient memory». ¿Qué significa y qué opciones tienes?",
        answer: "Ningún nodo tiene memoria libre suficiente para la request del Pod. Opciones: revisar si la request es razonable (quizás pide 8Gi por error), liberar espacio, o sumar nodos (a mano o con un escalador de nodos). No es un problema de la app: el Pod ni siquiera arrancó.",
      },
      {
        type: "check",
        question: "El Service `api` no responde. El EndpointSlice tiene 3 IPs y `port-forward` directo al Pod funciona bien. ¿Dónde buscas ahora?",
        options: [
          "En el código de la app, porque si el Service no responde lo más probable es que la app tenga un error interno.",
          "En el camino hacia el Pod: el `targetPort` del Service, la HTTPRoute o una NetworkPolicy que bloquee.",
          "En el scheduler, que puede estar mandando el tráfico del Service a nodos que no tienen esos Pods.",
        ],
        answer: 1,
        explanation: "Los Pods están listos y responden, así que la app está bien. Lo que falla es cómo llega el tráfico: un puerto mal configurado o una política de red son los sospechosos habituales.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "kubectl sirve para el momento del incidente, pero no te dice qué pasó ayer a las 3 de la mañana. La última lección junta todo para producción: validar antes de desplegar, desplegar desde Git y observar lo que corre.",
      },
    ],
    keyTakeaways: [
      "Sigue siempre el mismo camino: get, describe y eventos, logs (también `--previous`) y métricas.",
      "Pending, ImagePullBackOff, CrashLoopBackOff y OOMKilled tienen causas típicas que `describe` suele mostrar.",
      "Si un Service no responde, revisa el EndpointSlice, prueba el Pod directo y luego el camino.",
      "`kubectl debug` agrega un contenedor con herramientas sin reiniciar el Pod.",
    ],
  },
  {
    slug: "kubernetes-produccion-validar-desplegar-y-observar",
    title: "En producción: validar, desplegar y observar",
    summary: "Valida manifiestos en CI, despliega con GitOps, observa con métricas, logs y trazas, y evita los errores más comunes de Kubernetes en producción.",
    skillId: "kubernetes",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "diseñar el camino de un cambio desde el pull request hasta el clúster, con validaciones automáticas y la observabilidad necesaria para operarlo.",
    blocks: [
      {
        type: "p",
        text: "Un viernes alguien aplica desde su computadora un manifiesto con un error de sangría. La API pierde sus probes, nadie lo nota y el lunes un rollout manda tráfico a Pods que todavía no arrancaron. Nada de eso habría pasado si los manifiestos se revisaran solos antes de llegar al clúster.",
      },
      { type: "h2", text: "Probar los manifiestos antes de aplicarlos" },
      {
        type: "p",
        text: "Los manifiestos también son código, y se prueban. En cada pull request, el pipeline renderiza lo que se va a aplicar y lo revisa en capas: primero que sea YAML válido para Kubernetes, después que cumpla las reglas del equipo y por último que el clúster lo acepte.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# En el pipeline, en cada pull request
kubectl kustomize overlays/produccion > render.yaml   # o: helm template ...

kubeconform -strict -summary render.yaml   # ¿son objetos válidos?
kyverno apply politicas/ --resource render.yaml   # ¿cumplen nuestras reglas?

# Con acceso al clúster (o a un clúster kind creado en el pipeline)
kubectl apply --dry-run=server -f render.yaml   # ¿lo aceptaría el API server?
kubectl diff -f render.yaml                     # ¿qué cambiaría?`,
      },
      {
        type: "list",
        items: [
          "**kubeconform** comprueba que cada objeto tenga los campos y tipos correctos.",
          "Un motor de políticas (Kyverno, Conftest) revisa reglas propias: probes obligatorias, sin `latest`, con requests.",
          "`--dry-run=server` pasa por toda la validación del clúster, incluida Pod Security, sin crear nada.",
        ],
      },
      {
        type: "check",
        question: "¿Qué prueba detecta antes un Deployment que olvida la readiness probe, si tu equipo la exige?",
        options: [
          "kubeconform, porque revisa el esquema y avisa cuando un Deployment no trae todos los campos.",
          "Una política del equipo en Kyverno o Conftest: la probe es opcional para Kubernetes, pero ustedes la exigen.",
          "Ninguna: solo se descubre en producción, cuando el Pod recibe tráfico antes de estar listo.",
        ],
        answer: 1,
        explanation: "Para Kubernetes, un Deployment sin probes es válido. Las reglas propias de tu equipo las hace cumplir un motor de políticas, en el pipeline o al admitir el objeto en el clúster.",
      },
      { type: "h2", text: "Desplegar desde Git: GitOps" },
      {
        type: "term",
        term: "GitOps",
        definition: "una forma de desplegar donde Git es la fuente de verdad: un programa dentro del clúster lee el repositorio y aplica lo que dice, en lugar de que las personas apliquen a mano.",
      },
      {
        type: "diagram",
        caption: "Con GitOps, nadie aplica cambios desde su computadora: todo pasa por un pull request.",
        layout: "flow",
        nodes: [
          { label: "Pull request", sub: "cambia la imagen a 1.5.0" },
          { label: "CI valida", sub: "kubeconform, políticas" },
          { label: "Merge a main" },
          { label: "Argo CD o Flux", sub: "aplica en el clúster", highlight: true },
          { label: "Rollout", sub: "con probes y PDB" },
        ],
      },
      {
        type: "p",
        text: "**Argo CD** y **Flux** son las herramientas más usadas. Además de aplicar, avisan si alguien cambió algo a mano en el clúster y lo devuelven a lo que dice Git. El rollback es revertir el commit: queda registrado quién, cuándo y por qué.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una partitura y una orquesta. La partitura (Git) dice qué tocar; el director (Argo CD) se asegura de que la orquesta (el clúster) toque eso. Si un músico improvisa, el director lo corrige. Para cambiar la música, se cambia la partitura.",
      },
      { type: "h2", text: "Observar lo que corre" },
      {
        type: "list",
        items: [
          "**Métricas**: Prometheus y Grafana, con alertas sobre lo que ve el usuario (errores, latencia), no sobre cada reinicio.",
          "**Logs**: tu app escribe JSON a la salida estándar y un DaemonSet los envía a un sistema central. Los del nodo se pierden si no los recoges.",
          "**Trazas**: OpenTelemetry sigue una petición entre servicios y muestra dónde se va el tiempo.",
          "**Eventos**: Kubernetes los borra después de una hora por defecto; expórtalos si quieres el historial.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los errores más comunes en producción: Pods sin requests que saturan nodos; liveness que revisa la base de datos; una sola réplica, o todas en el mismo nodo; imágenes con `latest`; límites de CPU bajos que frenan la app en silencio; y cambios aplicados a mano que el próximo despliegue borra.",
      },
      {
        type: "try",
        prompt: "Revisa el Deployment de la API que fuiste armando en la ruta. Haz una lista de qué tiene y qué le falta para pasar a producción: réplicas, probes, recursos, seguridad, PDB y cómo se despliega.",
        answer: "Una lista completa: 2 o más réplicas repartidas en nodos; readiness, liveness y, si arranca lento, startup; requests de CPU y memoria y límite de memoria; securityContext restricted y ServiceAccount propia; PDB; imagen con versión fija; configuración en ConfigMap y secretos desde un gestor; y despliegue con GitOps, validado en CI.",
      },
      {
        type: "check",
        question: "Después de un incidente, ¿qué conviene hacer para que no se repita?",
        options: [
          "Buscar a la persona responsable del cambio y quitarle el acceso a producción hasta que se capacite de nuevo.",
          "Un postmortem sin culpables, y convertir lo aprendido en algo automático: una alerta, una política o una prueba.",
          "Agregar una nota en el canal del equipo para que todos recuerden qué salió mal esa vez.",
        ],
        answer: 1,
        explanation: "Las personas se olvidan; las validaciones automáticas no. Un postmortem sin culpables hace que el equipo cuente lo que pasó de verdad, y la automatización evita que el error vuelva.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes correr, conectar, configurar, escalar, asegurar y operar apps en Kubernetes. Para seguir, practica con los ejercicios de la ruta y profundiza en Docker, CI/CD y observabilidad, o en la nube que use tu equipo.",
      },
    ],
    keyTakeaways: [
      "Valida los manifiestos en cada pull request: esquema, políticas del equipo y dry-run en el servidor.",
      "Con GitOps, Git es la fuente de verdad y el rollback es revertir un commit.",
      "Métricas, logs centralizados y trazas te dicen qué pasó cuando ya no puedes mirarlo en vivo.",
      "La mayoría de los incidentes vienen de errores conocidos: requests, probes, réplicas y `latest`.",
    ],
  },
];

export default lessons;
