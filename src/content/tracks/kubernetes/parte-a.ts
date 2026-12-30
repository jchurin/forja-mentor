import type { Lesson } from "../../types";

/** Kubernetes (formato guiado): lecciones 1–8. Plan: docs/curriculum/kubernetes.md */
const lessons: Lesson[] = [
  // ───────────────────────────── Primeros pasos ─────────────────────────────
  {
    slug: "kubernetes-por-que-existe-kubernetes",
    title: "Por qué existe Kubernetes",
    summary: "Qué problema resuelve Kubernetes cuando tienes muchos contenedores en muchas máquinas, y la idea central: declarar el estado deseado.",
    skillId: "kubernetes",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve Kubernetes y qué significa que trabaje con un «estado deseado».",
    blocks: [
      {
        type: "p",
        text: "Imagina una tienda online que ya corre en contenedores de Docker: una API, un frontend y un proceso que envía correos. Al principio todo vive en un servidor. Llegan las ofertas de fin de año, sumas dos servidores más y ahora tienes doce contenedores repartidos a mano entre tres máquinas.",
      },
      {
        type: "p",
        text: "Un sábado a las 3 de la mañana se apaga uno de los servidores. Alguien tiene que despertarse, ver qué contenedores estaban ahí, decidir en qué máquina hay espacio, arrancarlos de nuevo y avisar al resto de la app de sus nuevas direcciones. Y el lunes, actualizar la API sin cortar las ventas.",
      },
      {
        type: "term",
        term: "Contenedor",
        definition: "tu aplicación empaquetada con todo lo que necesita para correr, de modo que funciona igual en cualquier máquina. Lo viste en la ruta de Docker.",
      },
      { type: "h2", text: "El trabajo que nadie quiere hacer a mano" },
      {
        type: "p",
        text: "Con pocos contenedores, hacerlo a mano funciona. Con decenas, se vuelve una fuente constante de errores: alguien olvida un paso, arranca la versión vieja o pone todo en la máquina más llena. Hace falta un programa que haga ese trabajo por ti, sin descanso.",
      },
      {
        type: "term",
        term: "Orquestador",
        definition: "un programa que decide dónde corre cada contenedor dentro de un grupo de máquinas, los vuelve a levantar si fallan y los actualiza de forma ordenada.",
      },
      {
        type: "term",
        term: "Clúster",
        definition: "un grupo de máquinas que trabajan juntas y que Kubernetes maneja como si fueran una sola computadora grande.",
      },
      {
        type: "p",
        text: "**Kubernetes** (abreviado **K8s**) es el orquestador más usado del mundo. Lo creó Google a partir de su experiencia interna y hoy lo mantiene una comunidad abierta. Todos los grandes proveedores de nube lo ofrecen como servicio.",
      },
      {
        type: "check",
        question: "Tu app tiene un solo contenedor en un solo servidor y unos 50 usuarios por día. ¿Qué tan urgente es aprender Kubernetes para ese proyecto?",
        options: [
          "Muy urgente: sin Kubernetes un contenedor no puede correr en producción con usuarios reales.",
          "Poco urgente: Kubernetes brilla cuando hay muchos contenedores y varias máquinas que coordinar.",
          "Urgente, porque Kubernetes hace que cada contenedor responda más rápido y consuma menos memoria del servidor.",
        ],
        answer: 1,
        explanation: "Un contenedor corre perfectamente sin Kubernetes, y Kubernetes no lo acelera. Su valor aparece al coordinar muchos contenedores en muchas máquinas. Para algo chico, una plataforma más simple suele bastar.",
      },
      { type: "h2", text: "La gran idea: dices qué quieres, no cómo hacerlo" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el aire acondicionado con termostato. No le dices «enciende el motor cinco minutos»: le dices «quiero 22 grados». Él mide la temperatura todo el tiempo y corrige si sube o baja. Kubernetes hace lo mismo con tu app: tú pides «3 copias de la API» y él mide y corrige. La diferencia es que vigila cientos de cosas a la vez, no una sola temperatura.",
      },
      {
        type: "term",
        term: "Estado deseado",
        definition: "la descripción de cómo quieres que esté tu sistema, por ejemplo «3 copias de la API con la versión 1.4». Kubernetes la compara sin parar con lo que hay de verdad.",
      },
      {
        type: "diagram",
        caption: "El bucle de reconciliación: Kubernetes compara lo que pediste con lo que hay y corrige la diferencia, una y otra vez.",
        layout: "flow",
        nodes: [
          { label: "Declaras", sub: "«quiero 3 copias»" },
          { label: "Kubernetes mira", sub: "hay 2 funcionando" },
          { label: "Detecta la diferencia", sub: "falta 1", highlight: true },
          { label: "Corrige", sub: "arranca otra copia" },
        ],
      },
      {
        type: "p",
        text: "A ese ciclo de mirar, comparar y corregir se le llama **reconciliación**. Gracias a él, cuando el servidor se apaga a las 3 de la mañana nadie tiene que despertarse: Kubernetes nota que faltan copias y las arranca en otra máquina.",
      },
      {
        type: "compare",
        caption: "Lo mismo, a mano y con Kubernetes",
        columns: ["A mano", "Con Kubernetes"],
        rows: [
          { label: "Se cae un servidor", values: ["Alguien reubica los contenedores", "Los reubica solo en minutos"] },
          { label: "Actualizar la app", values: ["Paso a paso, con riesgo de corte", "Reemplazo gradual de copias"] },
          { label: "Más tráfico", values: ["Arrancar copias a mano", "Sumar copias, incluso de forma automática"] },
          { label: "Saber qué corre", values: ["Notas o memoria del equipo", "Todo descrito en archivos"] },
        ],
      },
      {
        type: "try",
        prompt: "Escribe en una frase el estado deseado de una app que conozcas, como una app de delivery: qué partes tiene y cuántas copias de cada una pedirías un viernes a la noche.",
        answer: "Por ejemplo: «quiero 6 copias de la API de pedidos, 3 del frontend y 1 del proceso que envía notificaciones, todas en la versión 2.1». Fíjate que no dices en qué máquina va cada una: eso lo decide Kubernetes.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Kubernetes no es gratis en esfuerzo: tiene muchas piezas y se tarda en dominarlo. Para una app pequeña, plataformas como Railway, Render o Cloud Run te dan menos control pero mucho menos trabajo. Aprende Kubernetes porque lo usan muchos equipos, no porque todo proyecto lo necesite.",
      },
      {
        type: "check",
        question: "Pediste 4 copias de tu API. Una se cuelga y se detiene. ¿Qué hace Kubernetes?",
        options: [
          "Nada: espera a que alguien ejecute un comando para reemplazarla.",
          "Nota que hay 3 en lugar de 4 y arranca una nueva para volver a 4.",
          "Cambia tu pedido a 3 copias, porque toma como deseado lo que hay ahora.",
        ],
        answer: 1,
        explanation: "Lo que pediste no cambia: sigue siendo 4. Kubernetes compara eso con la realidad, ve la diferencia y la corrige. Nunca «ajusta» tu pedido a lo que pasó.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Para confiar en Kubernetes conviene saber quién hace cada parte de ese trabajo. En la próxima lección vas a abrir el capó: qué piezas forman un clúster y qué pasa por dentro cuando pides algo.",
      },
    ],
    keyTakeaways: [
      "Kubernetes es un orquestador: decide dónde corren tus contenedores, los reemplaza si fallan y los actualiza en orden.",
      "Un clúster es un grupo de máquinas que Kubernetes maneja como una sola.",
      "Tú declaras el estado deseado y Kubernetes lo compara y corrige sin parar: eso es la reconciliación.",
      "Para apps chicas puede ser demasiado; su valor aparece con muchos contenedores y máquinas.",
    ],
  },
  {
    slug: "kubernetes-como-esta-hecho-un-cluster",
    title: "Cómo está hecho un clúster",
    summary: "Las piezas de Kubernetes con un ejemplo cotidiano: control plane, API server, etcd, scheduler, controladores, nodos y kubelet.",
    skillId: "kubernetes",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "nombrar las piezas de un clúster y seguir el camino de un pedido desde que lo envías hasta que tu contenedor arranca.",
    blocks: [
      {
        type: "p",
        text: "Le pediste a Kubernetes «3 copias de la API» y aparecieron. Pero ¿quién recibió tu pedido? ¿Quién eligió las máquinas? ¿Quién arrancó los contenedores? Cuando algo falla, saber quién hace cada cosa es lo que te permite entender el error.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la cocina de un restaurante grande. Hay un mostrador que recibe los pedidos, un libro donde se anotan, un jefe que asigna cada plato a una estación, supervisores que revisan que no falte nada y cocineros que cocinan. Nadie le grita órdenes a nadie: todos miran el libro y actúan. Así funciona Kubernetes.",
      },
      {
        type: "term",
        term: "Control plane",
        definition: "el «cerebro» del clúster: el conjunto de programas que reciben pedidos, guardan el estado y deciden qué hacer. No corre tu app.",
      },
      {
        type: "term",
        term: "Nodo",
        definition: "cada máquina del clúster donde corren tus contenedores. Puede ser un servidor físico o una máquina virtual en la nube.",
      },
      { type: "h2", text: "El cerebro: el control plane" },
      {
        type: "list",
        items: [
          "**API server**: el mostrador. Todo pedido entra por acá, ya sea tuyo o de otra pieza. Revisa quién eres, si tienes permiso y si el pedido es válido.",
          "**etcd**: el libro de pedidos. Una base de datos donde se guarda todo el estado del clúster. Solo el API server habla con ella.",
          "**Scheduler**: el jefe que asigna. Mira los contenedores que todavía no tienen máquina y elige la más adecuada según el espacio libre.",
          "**Controladores**: los supervisores. Cada uno vigila un tipo de cosa y corrige diferencias, como «faltan copias, creo otra».",
        ],
      },
      {
        type: "term",
        term: "kubelet",
        definition: "un programa que corre en cada nodo, lee del API server qué contenedores le tocan a su máquina y se asegura de que estén funcionando.",
      },
      {
        type: "p",
        text: "El kubelet no arranca los contenedores por sí mismo: le pide ese trabajo a un **runtime de contenedores**, casi siempre containerd. Kubernetes dejó de usar Docker Engine para esto hace años, pero las imágenes que construyes con Docker funcionan igual, porque siguen un formato estándar.",
      },
      {
        type: "diagram",
        caption: "Un clúster: el control plane decide y guarda el estado; los nodos ejecutan tus contenedores.",
        layout: "nested",
        root: {
          label: "Clúster",
          children: [
            {
              label: "Control plane",
              sub: "decide, no corre tu app",
              children: [{ label: "API server", highlight: true }, { label: "etcd" }, { label: "Scheduler" }, { label: "Controladores" }],
            },
            { label: "Nodo 1", children: [{ label: "kubelet" }, { label: "Tus contenedores" }] },
            { label: "Nodo 2", children: [{ label: "kubelet" }, { label: "Tus contenedores" }] },
          ],
        },
      },
      {
        type: "check",
        question: "El servidor donde corre etcd se rompe y no había copia de seguridad. ¿Qué se pierde?",
        options: [
          "Solo los logs y las métricas de las aplicaciones, que etcd guarda para poder consultarlos después.",
          "El registro de todo lo que existe en el clúster: qué apps hay, cuántas copias, su configuración.",
          "Nada importante, porque cada nodo guarda su propia copia completa del estado del clúster.",
        ],
        answer: 1,
        explanation: "etcd es la única fuente de verdad del clúster. Sin ella, Kubernetes ya no sabe qué debería existir. Por eso etcd siempre se replica y se respalda.",
      },
      { type: "h2", text: "El viaje de un pedido" },
      {
        type: "p",
        text: "Veamos qué pasa cuando pides «3 copias de la API». Ninguna pieza le da órdenes directas a otra: cada una observa el API server y reacciona cuando ve algo que le toca.",
      },
      {
        type: "diagram",
        caption: "Cada pieza hace su parte y deja el resultado en el API server, donde la siguiente lo ve.",
        layout: "flow",
        nodes: [
          { label: "Tú envías el pedido", sub: "con la herramienta kubectl" },
          { label: "API server lo guarda", sub: "en etcd" },
          { label: "Un controlador", sub: "crea 3 copias sin máquina" },
          { label: "El scheduler", sub: "asigna un nodo a cada una" },
          { label: "El kubelet", sub: "arranca los contenedores", highlight: true },
        ],
      },
      {
        type: "try",
        prompt: "Un contenedor quedó «esperando máquina» y nunca arranca. Siguiendo el viaje del pedido, ¿qué pieza sospechas que no pudo hacer su trabajo?",
        answer: "El scheduler: es quien asigna un nodo. Si ningún nodo tiene espacio suficiente, el contenedor queda esperando. En la lección de diagnóstico vas a ver que Kubernetes llama a este estado «Pending» y te dice el motivo.",
      },
      {
        type: "callout",
        tone: "info",
        text: "En la nube casi nunca administras el control plane tú. Servicios como EKS (Amazon), GKE (Google) y AKS (Microsoft) lo operan por ti, incluidas las copias de etcd. Tú te ocupas de tus nodos y tus apps. Aun así, conocer las piezas te ayuda a leer los errores.",
      },
      {
        type: "check",
        question: "Un compañero dice: «el scheduler le ordena al kubelet que arranque el contenedor». ¿Qué corregirías?",
        options: [
          "Nada, es correcto: el scheduler elige el nodo y le envía la orden directamente al kubelet.",
          "El scheduler solo anota en el API server qué nodo eligió; el kubelet de ese nodo lo ve y arranca el contenedor.",
          "Es al revés: el kubelet de cada nodo le pide trabajo al scheduler y este le dice qué arrancar.",
        ],
        answer: 1,
        explanation: "En Kubernetes las piezas no se dan órdenes entre sí: dejan su decisión en el API server y las demás reaccionan. Ese diseño hace que el sistema siga funcionando aunque una pieza se reinicie.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cómo está hecho un clúster. Ahora vas a tener uno propio en tu computadora, gratis, y a darle tus primeros pedidos con `kubectl`.",
      },
    ],
    keyTakeaways: [
      "El control plane decide y guarda el estado; los nodos ejecutan tus contenedores.",
      "Todo pasa por el API server, y etcd guarda el estado completo del clúster.",
      "El scheduler elige el nodo y el kubelet de ese nodo arranca los contenedores.",
      "Las piezas no se dan órdenes: observan el API server y reaccionan.",
    ],
  },
  {
    slug: "kubernetes-tu-primer-cluster-con-kubectl",
    title: "Tu primer clúster con kubectl",
    summary: "Crea un clúster local gratis con kind, conoce kubectl, los namespaces y los contextos, y evita el error de trabajar en el clúster equivocado.",
    skillId: "kubernetes",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "crear un clúster local, consultarlo con kubectl y trabajar en el namespace y el clúster correctos.",
    blocks: [
      {
        type: "p",
        text: "Para aprender Kubernetes no necesitas pagar una nube. Puedes tener un clúster completo dentro de tu computadora, romperlo, borrarlo y crearlo de nuevo en un minuto. Lo único que te hace falta es Docker instalado y dos herramientas.",
      },
      {
        type: "term",
        term: "kubectl",
        definition: "la herramienta de línea de comandos para hablar con el API server de un clúster: consultar, crear, cambiar y borrar cosas. Se pronuncia «kiub-control» o «kiub-c-t-l».",
      },
      {
        type: "term",
        term: "kind",
        definition: "una herramienta que crea un clúster de Kubernetes usando contenedores de Docker como si fueran nodos. Ideal para aprender y para pruebas.",
      },
      { type: "h2", text: "Crear el clúster y mirar adentro" },
      {
        type: "code",
        lang: "bash",
        code: `# Crea un clúster local llamado "forja" (tarda un minuto)
kind create cluster --name forja

kubectl get nodes          # las máquinas del clúster
kubectl get pods -A        # todo lo que corre, en todos los namespaces
kubectl get namespaces     # los "espacios" del clúster

# ¿Qué es un "deployment" y qué campos tiene?
kubectl explain deployment.spec

# Cuando termines de practicar
kind delete cluster --name forja`,
        caption: "Instala kind y kubectl desde su documentación oficial; ambos funcionan en Linux, macOS y Windows.",
      },
      {
        type: "p",
        text: "`kubectl get` lista cosas y es el comando que más vas a usar. `-A` significa «en todos los namespaces». `kubectl explain` es documentación integrada: te dice qué significa cada campo sin salir de la terminal.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "minikube y k3d hacen lo mismo que kind con pequeñas diferencias. Cualquiera sirve para esta ruta. Lo importante es que los comandos de `kubectl` son idénticos en un clúster local y en uno de producción.",
      },
      {
        type: "check",
        question: "Ejecutas `kubectl get pods -A` en tu clúster nuevo y ves cosas corriendo, aunque todavía no creaste nada. ¿Qué son?",
        options: [
          "Restos de otro clúster que tuviste antes y que kind reutiliza cuando creas uno nuevo en tu máquina.",
          "Piezas del propio Kubernetes, como el DNS interno, que también corren dentro del clúster.",
          "Un error de kind: un clúster recién creado debería estar vacío hasta que apliques algo.",
        ],
        answer: 1,
        explanation: "Kubernetes ejecuta varias de sus propias piezas como contenedores dentro del clúster, en el namespace `kube-system`. Es normal verlas desde el primer minuto.",
      },
      { type: "h2", text: "Namespaces: carpetas para ordenar" },
      {
        type: "term",
        term: "Namespace",
        definition: "un espacio con nombre dentro del clúster para agrupar las cosas de un equipo, una app o un entorno. Dos namespaces pueden tener objetos con el mismo nombre sin chocar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un namespace es como una carpeta en tu computadora: puedes tener un archivo `notas.txt` en «Trabajo» y otro en «Personal». Ojo: la analogía se rompe en un punto. Por defecto, las apps de distintos namespaces pueden comunicarse entre sí; separar la red requiere reglas extra que verás más adelante.",
      },
      {
        type: "code",
        lang: "bash",
        code: `kubectl create namespace tienda
kubectl get pods -n tienda         # -n elige el namespace

# Que "tienda" sea el namespace por defecto de tus comandos
kubectl config set-context --current --namespace=tienda`,
      },
      { type: "h2", text: "Contextos: ¿a qué clúster le estás hablando?" },
      {
        type: "term",
        term: "Contexto",
        definition: "la combinación guardada de clúster, usuario y namespace que `kubectl` usa en cada comando. Cambiar de contexto es cambiar de clúster sin darte cuenta.",
      },
      {
        type: "p",
        text: "En un trabajo real tendrás varios contextos: tu clúster local, el de pruebas y el de producción. `kubectl` usa el actual sin preguntarte. Revisa siempre dónde estás antes de ejecutar algo que borra o cambia cosas.",
      },
      {
        type: "code",
        lang: "bash",
        code: `kubectl config current-context    # dónde estás ahora
kubectl config get-contexts       # todos los que tienes
kubectl config use-context kind-forja`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error clásico: borrar algo «en local» y descubrir que el contexto era producción. Muestra el contexto en el prompt de tu terminal (herramientas como kube-ps1 lo hacen) y usa nombres de contexto que digan claramente «prod».",
      },
      {
        type: "try",
        prompt: "Con tu clúster creado, ejecuta `kubectl get pods -n kube-system`. Busca en los nombres alguna de las piezas que viste en la lección anterior.",
        answer: "Deberías reconocer nombres que empiezan con `etcd-`, `kube-apiserver-`, `kube-scheduler-` y `kube-controller-manager-`, además de `coredns-` (el DNS interno). En kind, el control plane corre como contenedores dentro del clúster.",
      },
      {
        type: "check",
        question: "Ejecutas `kubectl get pods` y la lista sale vacía, aunque sabes que tu app está corriendo en el namespace `tienda`. ¿Qué es lo más probable?",
        options: [
          "Tu app se borró sola, porque los Pods sin dueño expiran a los pocos minutos.",
          "Estás mirando otro namespace (por defecto `default`): prueba con `-n tienda`.",
          "kubectl no puede ver apps que no creaste tú, aunque estén en el mismo clúster.",
        ],
        answer: 1,
        explanation: "Sin `-n`, `kubectl` mira el namespace del contexto actual, que suele ser `default`. Es el equivalente a buscar un archivo en la carpeta equivocada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora solo miraste. Para pedirle cosas a Kubernetes vas a escribir archivos que describen el estado deseado. En la próxima lección aprendes a leerlos y escribirlos.",
      },
    ],
    keyTakeaways: [
      "kind crea un clúster local gratis usando Docker; ideal para aprender.",
      "`kubectl get`, `-n` y `kubectl explain` son tus primeras herramientas.",
      "Los namespaces agrupan objetos y evitan choques de nombres.",
      "Revisa el contexto antes de cambiar algo: es fácil hablarle al clúster equivocado.",
    ],
  },
  {
    slug: "kubernetes-manifiestos-y-estado-deseado",
    title: "Manifiestos: el estado deseado en un archivo",
    summary: "Lee y escribe manifiestos YAML: apiVersion, kind, metadata, spec y status, y por qué aplicarlos desde Git es mejor que dar comandos sueltos.",
    skillId: "kubernetes",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "leer las partes de un manifiesto, aplicarlo con `kubectl apply` y explicar por qué el modo declarativo evita sorpresas.",
    blocks: [
      {
        type: "p",
        text: "Un viernes alguien sube a 10 las copias de la API con un comando, para aguantar un pico de tráfico. El lunes nadie lo recuerda. Una semana después otra persona aplica la configuración del repositorio y las copias vuelven a 3 en plena hora pico. ¿Cuántas copias deberían ser? Nadie lo sabe.",
      },
      {
        type: "term",
        term: "Manifiesto",
        definition: "un archivo de texto que describe un objeto de Kubernetes tal como lo quieres: su tipo, su nombre y su configuración. Es el estado deseado puesto por escrito.",
      },
      {
        type: "term",
        term: "YAML",
        definition: "un formato de texto para datos, basado en «clave: valor» y en la sangría con espacios. Es el formato habitual de los manifiestos.",
      },
      { type: "h2", text: "Las cuatro partes de todo manifiesto" },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: v1          # qué versión de la API define este tipo
kind: Namespace         # qué tipo de objeto es
metadata:               # cómo se llama y cómo se identifica
  name: tienda
  labels:
    equipo: pagos
# spec: lo que quieres (muchos objetos lo tienen; este no lo necesita)`,
      },
      {
        type: "list",
        items: [
          "**apiVersion** y **kind**: juntos dicen qué tipo de objeto es. Por ejemplo, `apps/v1` y `Deployment`.",
          "**metadata**: el nombre, el namespace y etiquetas para encontrarlo.",
          "**spec**: lo que quieres, por ejemplo cuántas copias y qué imagen. Lo escribes tú.",
          "**status**: lo que hay de verdad. Lo escribe Kubernetes; tú nunca lo pones en el archivo.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un manifiesto es como el plano de una casa. El plano dice «tres dormitorios» (spec). Luego un inspector anota lo que ve en la obra: «dos terminados, uno en construcción» (status). Tú cambias el plano; la obra se ajusta.",
      },
      {
        type: "check",
        question: "En un manifiesto descargado de internet ves un bloque `status:` con datos. ¿Qué haces?",
        options: [
          "Lo dejas: Kubernetes usará esos valores como estado deseado al aplicar el manifiesto.",
          "Lo quitas: `status` lo escribe Kubernetes con lo que observa; lo que pides va en `spec`.",
          "Lo copias dentro de `spec` para que tenga efecto, porque `status` se ignora siempre.",
        ],
        answer: 1,
        explanation: "`status` es el informe de Kubernetes, no un pedido. Suele aparecer cuando alguien copia la salida de `kubectl get -o yaml`. Lo que tú quieres siempre va en `spec`.",
      },
      { type: "h2", text: "Aplicar, comparar y borrar" },
      {
        type: "code",
        lang: "bash",
        code: `kubectl apply -f namespace.yaml     # crea o actualiza según el archivo
kubectl diff -f namespace.yaml      # qué cambiaría, sin aplicar nada
kubectl get namespace tienda -o yaml   # el objeto completo, con status
kubectl apply -f k8s/               # aplica todos los archivos de una carpeta
kubectl delete -f namespace.yaml    # borra lo que describe el archivo`,
      },
      {
        type: "p",
        text: "`kubectl apply` es idempotente: puedes ejecutarlo diez veces con el mismo archivo y el resultado es el mismo. Si el objeto no existe, lo crea; si existe y cambió el archivo, lo actualiza. Por eso se puede automatizar sin miedo.",
      },
      {
        type: "compare",
        caption: "Dos formas de pedirle cosas a Kubernetes",
        columns: ["Imperativa (comandos)", "Declarativa (manifiestos)"],
        rows: [
          { label: "Ejemplo", values: ["`kubectl scale ... --replicas=10`", "`replicas: 10` en un archivo y `kubectl apply`"] },
          { label: "Queda registro", values: ["Solo en la terminal de alguien", "En Git, con autor y motivo"] },
          { label: "Repetir en otro clúster", values: ["Recordar cada comando", "Aplicar la misma carpeta"] },
          { label: "Para qué sirve", values: ["Experimentar y emergencias", "Todo lo que va a durar"] },
        ],
      },
      { type: "h2", text: "Tres trampas de YAML" },
      {
        type: "list",
        items: [
          "La sangría es con **espacios**, nunca tabulaciones. Un espacio de más cambia el significado.",
          "`true`, `false` y los números sin comillas no son texto. Si un campo espera texto, escribe `\"true\"` o `\"8080\"`.",
          "Tres guiones `---` separan varios objetos dentro del mismo archivo.",
        ],
      },
      {
        type: "try",
        prompt: "Escribe un manifiesto para un namespace llamado `pruebas` con la etiqueta `entorno: dev`, aplícalo con `kubectl apply -f` y luego míralo con `kubectl get namespace pruebas --show-labels`.",
        answer: "El archivo queda así: `apiVersion: v1`, `kind: Namespace` y, dentro de `metadata`, `name: pruebas` y `labels` con `entorno: dev`. Al aplicarlo verás «namespace/pruebas created»; si lo aplicas otra vez, «unchanged».",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si cambias algo con un comando y no lo pasas al archivo, el próximo `apply` lo deshace sin avisar. Regla de equipo: los comandos imperativos solo para probar o apagar incendios, y después el cambio va a Git.",
      },
      {
        type: "check",
        question: "El archivo en Git dice `replicas: 3`. Durante un pico, alguien ejecutó `kubectl scale` a 8 y no tocó el archivo. Mañana el pipeline vuelve a aplicar el repositorio. ¿Qué pasa?",
        options: [
          "Quedan 8, porque el último cambio manual gana para siempre.",
          "Vuelven a 3, porque el `apply` impone lo que dice el archivo.",
          "El `apply` falla porque hay un conflicto entre el archivo y el clúster.",
        ],
        answer: 1,
        explanation: "El archivo es el estado deseado. Al aplicarlo, Kubernetes vuelve a 3 copias. Por eso los cambios deben hacerse en Git, o con un autoescalador como verás más adelante.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes escribir y aplicar un manifiesto. Ahora vas a usarlo para lo importante: correr tu primer contenedor dentro de un Pod, la unidad básica de Kubernetes.",
      },
    ],
    keyTakeaways: [
      "Un manifiesto describe un objeto: apiVersion, kind, metadata y spec.",
      "`spec` es lo que pides tú; `status` es lo que observa Kubernetes.",
      "`kubectl apply -f` es idempotente y `kubectl diff` muestra el cambio antes de aplicarlo.",
      "Lo que dura vive en Git; los comandos sueltos se pierden o se sobrescriben.",
    ],
  },

  // ───────────────────────────── Tus aplicaciones en el clúster ─────────────────────────────
  {
    slug: "kubernetes-pods-y-labels",
    title: "Pods y labels",
    summary: "Qué es un Pod, por qué Kubernetes no corre contenedores sueltos, su ciclo de vida y cómo las labels conectan unas piezas con otras.",
    skillId: "kubernetes",
    level: "principiante",
    minutes: 8,
    module: "Tus aplicaciones en el clúster",
    objective: "crear un Pod, revisar su estado y sus logs, y elegir Pods con labels y selectores.",
    blocks: [
      {
        type: "p",
        text: "Quieres correr un servidor web nginx en tu clúster. Con Docker escribirías `docker run nginx`. En Kubernetes la pieza más chica no es el contenedor, sino una «envoltura» que lo contiene y le da una dirección de red: el Pod.",
      },
      {
        type: "term",
        term: "Pod",
        definition: "la unidad mínima que Kubernetes ejecuta: uno o más contenedores que comparten dirección de red y pueden compartir archivos. Casi siempre tiene un solo contenedor principal.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un Pod es como un departamento compartido: los contenedores que viven ahí tienen la misma dirección (la misma IP) y pueden dejarse cosas en una alacena común (un volumen). Si se demuele el edificio, se van todos juntos. Por eso solo conviven contenedores que realmente van de la mano.",
      },
      { type: "h2", text: "Tu primer Pod" },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: v1
kind: Pod
metadata:
  name: web
  labels:
    app: web
spec:
  containers:
    - name: nginx
      image: nginx:1.29-alpine   # versión fija, no "latest"
      ports:
        - containerPort: 80`,
      },
      {
        type: "code",
        lang: "bash",
        code: `kubectl apply -f pod.yaml
kubectl get pod web -o wide           # estado, IP y nodo
kubectl describe pod web              # detalles y eventos
kubectl logs web                      # lo que el contenedor escribe
kubectl port-forward pod/web 8080:80  # ábrelo en http://localhost:8080`,
      },
      {
        type: "p",
        text: "`describe` es tu mejor amigo: al final muestra los **eventos**, la historia de lo que le pasó al Pod (se asignó a un nodo, se descargó la imagen, arrancó). `port-forward` crea un túnel temporal desde tu computadora, útil para probar sin exponer nada.",
      },
      {
        type: "check",
        question: "Tienes una API y su base de datos. ¿Las pones en el mismo Pod para que se hablen por `localhost`?",
        options: [
          "Sí: así la comunicación es más rápida y no necesitas crear un Service.",
          "No: escalan, se actualizan y fallan por separado; cada una va en su propio Pod.",
          "Sí, pero solo en producción, donde la latencia de la red importa más.",
        ],
        answer: 1,
        explanation: "En un mismo Pod, todo nace y muere junto. Si quieres 5 copias de la API, tendrías 5 bases de datos. Solo comparten Pod los contenedores que existen para ayudar al principal, como un recolector de logs.",
      },
      { type: "h2", text: "Los Pods son desechables" },
      {
        type: "p",
        text: "Un Pod pasa por fases: **Pending** (esperando nodo o descargando la imagen), **Running**, y al final **Succeeded** o **Failed**. Si un contenedor se cae, el kubelet lo reinicia dentro del mismo Pod. Pero si el Pod se borra o su nodo muere, ese Pod desaparece para siempre.",
      },
      {
        type: "p",
        text: "Cada Pod nuevo recibe una IP nueva y empieza con un sistema de archivos limpio. Por eso nunca debes depender de la IP de un Pod ni guardar datos importantes dentro de él. Para direcciones estables y datos que duran hay piezas específicas que verás pronto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Casi nunca vas a crear Pods sueltos como este. Un Pod suelto que se borra no vuelve. En la próxima lección verás el Deployment, que crea Pods por ti y los reemplaza cuando faltan.",
      },
      { type: "h2", text: "Labels: etiquetas que conectan todo" },
      {
        type: "term",
        term: "Label",
        definition: "una etiqueta «clave: valor» que le pones a un objeto, como `app: web` o `entorno: prod`, para poder encontrarlo y agruparlo.",
      },
      {
        type: "term",
        term: "Selector",
        definition: "una condición sobre labels, como «todos los Pods con `app: web`». Muchas piezas de Kubernetes eligen a qué Pods afectan con un selector.",
      },
      {
        type: "code",
        lang: "bash",
        code: `kubectl get pods -l app=web                     # filtra por label
kubectl get pods -l 'entorno in (dev,staging)'   # varios valores
kubectl get pods --show-labels
kubectl label pod web version=v2                # agrega una label`,
      },
      {
        type: "p",
        text: "Las labels son el pegamento de Kubernetes: un Deployment encuentra «sus» Pods por labels y un Service decide a quién enviar tráfico por labels. También existen las **annotations**, notas que no sirven para buscar sino para que las lean herramientas, como la URL de la documentación del equipo.",
      },
      {
        type: "try",
        prompt: "Crea el Pod `web`, agrégale la label `entorno=dev` con `kubectl label` y luego lista solo los Pods de ese entorno. Después bórralo con `kubectl delete pod web` y comprueba que no vuelve.",
        answer: "Usa `kubectl label pod web entorno=dev` y luego `kubectl get pods -l entorno=dev`. Tras `kubectl delete pod web`, `kubectl get pods` ya no lo muestra: nadie lo recrea porque era un Pod suelto.",
      },
      {
        type: "check",
        question: "Tres Pods tienen `app: api` y uno tiene `app: Api` (con mayúscula). Una pieza usa el selector `app=api`. ¿A cuántos Pods afecta?",
        options: ["A los cuatro, porque las labels no distinguen mayúsculas.", "A tres: las labels distinguen mayúsculas y minúsculas.", "A ninguno, porque hay un conflicto entre las labels."],
        answer: 1,
        explanation: "Los selectores comparan el texto exacto. Un error de tipeo en una label es una de las causas más comunes de «mi app no recibe tráfico».",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un Pod solo no sobrevive a nada. En la próxima lección vas a dejar que un Deployment cree y cuide varias copias de tu app por ti.",
      },
    ],
    keyTakeaways: [
      "El Pod es la unidad mínima: uno o más contenedores con la misma IP.",
      "Los Pods son desechables: IP nueva y archivos limpios cada vez; no crees Pods sueltos.",
      "`describe` muestra los eventos y `logs` lo que escribe el contenedor.",
      "Las labels y los selectores conectan Deployments, Services y políticas con sus Pods.",
    ],
  },
  {
    slug: "kubernetes-deployments-y-replicas",
    title: "Deployments: copias que se cuidan solas",
    summary: "Usa un Deployment para correr varias copias de tu app: réplicas, plantilla de Pod, selector y la relación con ReplicaSets.",
    skillId: "kubernetes",
    level: "principiante",
    minutes: 8,
    module: "Tus aplicaciones en el clúster",
    objective: "escribir un Deployment con varias réplicas y explicar cómo Kubernetes las mantiene vivas.",
    blocks: [
      {
        type: "p",
        text: "Tu Pod de nginx funciona, pero si su nodo se apaga, la página se cae y nadie la levanta. Además, una sola copia no aguanta mucho tráfico. Lo que quieres es decir «quiero 3 copias, siempre» y olvidarte.",
      },
      {
        type: "term",
        term: "Réplica",
        definition: "cada copia idéntica de tu app corriendo al mismo tiempo. Con varias réplicas repartes el tráfico y sobrevives a que una falle.",
      },
      {
        type: "term",
        term: "Deployment",
        definition: "el objeto que usas para apps sin datos propios, como APIs y frontends: dice cuántas réplicas quieres y con qué plantilla de Pod, y Kubernetes las crea y reemplaza.",
      },
      { type: "h2", text: "Anatomía de un Deployment" },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3                  # cuántas copias quieres
  selector:
    matchLabels: { app: web }  # cuáles Pods son "míos"
  template:                    # el molde de cada Pod
    metadata:
      labels: { app: web }     # debe coincidir con el selector
    spec:
      containers:
        - name: nginx
          image: nginx:1.29-alpine`,
      },
      {
        type: "p",
        text: "Lee el archivo de arriba abajo. `replicas` es tu pedido. `template` es el molde: lo que va adentro es un Pod como el de la lección anterior, sin nombre propio, porque Kubernetes le pone uno. `selector` le dice al Deployment cómo reconocer los Pods que le pertenecen.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las labels de `template` deben coincidir con `selector.matchLabels`, o Kubernetes rechaza el Deployment. Además, el selector no se puede cambiar después de crearlo. Usa labels estables como `app: web` y nunca pongas la versión en el selector.",
      },
      {
        type: "check",
        question: "Pones `selector: { matchLabels: { app: web, version: \"1.0\" } }`. Un mes después quieres actualizar a la versión 2.0 y cambiar también la label del selector. ¿Qué pasa?",
        options: [
          "Funciona sin problemas: Kubernetes actualiza el selector y adopta los Pods nuevos con la label 2.0.",
          "Kubernetes rechaza el cambio: el selector es inmutable, así que tendrías que recrear el Deployment.",
          "Se crean dos Deployments automáticamente, uno con cada versión de la label.",
        ],
        answer: 1,
        explanation: "El selector no se puede modificar. Por eso no incluyas en él cosas que cambian, como la versión. La versión va en la imagen, y si quieres, como label extra solo en la plantilla.",
      },
      { type: "h2", text: "Quién hace qué: Deployment, ReplicaSet y Pods" },
      {
        type: "term",
        term: "ReplicaSet",
        definition: "un objeto que mantiene un número exacto de Pods idénticos. El Deployment crea uno por cada versión de tu app y casi nunca lo tocas directamente.",
      },
      {
        type: "diagram",
        caption: "El Deployment crea un ReplicaSet, y el ReplicaSet mantiene la cantidad exacta de Pods.",
        layout: "nested",
        root: {
          label: "Deployment web",
          sub: "replicas: 3",
          children: [
            {
              label: "ReplicaSet web-7c9f6d",
              sub: "una por versión de la plantilla",
              highlight: true,
              children: [{ label: "Pod web-7c9f6d-a1" }, { label: "Pod web-7c9f6d-b2" }, { label: "Pod web-7c9f6d-c3" }],
            },
          ],
        },
      },
      {
        type: "p",
        text: "¿Para qué hay un intermediario? Porque cuando cambias la versión, el Deployment crea un ReplicaSet nuevo y va pasando las réplicas del viejo al nuevo. Los ReplicaSets viejos se guardan con cero Pods para poder volver atrás. Lo verás en la próxima lección.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un gerente de tienda (Deployment) que dice «necesito 3 cajeros en el turno». El supervisor del turno (ReplicaSet) se encarga de que siempre haya exactamente 3. Si uno se va, llama a otro. Si el gerente cambia el uniforme, arma un turno nuevo con el uniforme nuevo.",
      },
      {
        type: "try",
        prompt: "Aplica el Deployment, ejecuta `kubectl get pods -w` en una terminal (muestra los cambios en vivo) y en otra borra uno de los Pods con `kubectl delete pod <nombre>`. ¿Qué ves?",
        answer: "El Pod borrado pasa a «Terminating» y casi al instante aparece otro con un nombre distinto. El ReplicaSet vio 2 en lugar de 3 y creó uno nuevo. Para tener menos Pods no los borres: cambia `replicas`.",
      },
      { type: "h2", text: "Buenas costumbres desde el primer día" },
      {
        type: "list",
        items: [
          "Usa imágenes con versión fija (`nginx:1.29-alpine`), nunca `latest`: así sabes qué corre y puedes volver atrás.",
          "Pide al menos 2 réplicas para cualquier cosa que no pueda caerse.",
          "Guarda el manifiesto en Git y aplícalo con `kubectl apply -f`.",
        ],
      },
      {
        type: "check",
        question: "Tu Deployment tiene `replicas: 3` y quieres 5 de forma permanente. ¿Qué es lo correcto?",
        options: [
          "Crear 2 Pods sueltos con el mismo nombre de imagen.",
          "Cambiar `replicas: 5` en el manifiesto y aplicarlo.",
          "Crear otro Deployment con 2 réplicas.",
        ],
        answer: 1,
        explanation: "Cambias el estado deseado y Kubernetes hace el resto. Los Pods sueltos no se reemplazan si mueren, y un segundo Deployment duplica la configuración.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya se cuida sola. Pero las apps cambian: ¿cómo publicas una versión nueva sin cortar el servicio, y cómo vuelves atrás si sale mal? Eso es lo próximo.",
      },
    ],
    keyTakeaways: [
      "Un Deployment mantiene N réplicas de tu app a partir de una plantilla de Pod.",
      "El selector debe coincidir con las labels de la plantilla y no se puede cambiar.",
      "El Deployment crea un ReplicaSet por versión, y el ReplicaSet mantiene los Pods.",
      "Para cambiar la cantidad de copias, cambia `replicas`; no borres ni crees Pods a mano.",
    ],
    practice: ["kubernetes-deployment-basico"],
  },
  {
    slug: "kubernetes-rolling-updates-y-rollbacks",
    title: "Actualizar sin cortes y volver atrás",
    summary: "Publica versiones nuevas con rolling updates, controla el ritmo con maxSurge y maxUnavailable, y vuelve atrás con un rollback.",
    skillId: "kubernetes",
    level: "principiante",
    minutes: 8,
    module: "Tus aplicaciones en el clúster",
    objective: "configurar una actualización gradual sin perder capacidad y deshacerla si la versión nueva falla.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda vende las 24 horas y tienes que publicar la versión 1.5 de la API. Si apagas todo y prendes lo nuevo, hay unos minutos sin ventas. Y si la 1.5 tiene un error grave, necesitas volver a la 1.4 en segundos, no en una hora.",
      },
      {
        type: "term",
        term: "Rolling update",
        definition: "una actualización gradual: Kubernetes crea Pods de la versión nueva y quita los de la vieja de a poco, así siempre hay copias atendiendo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el cambio de turno de una guardia de hospital: los médicos del turno nuevo llegan de a uno, y cada médico saliente se va solo cuando su reemplazo ya está atendiendo. La guardia nunca queda vacía. Como en el hospital, durante el cambio conviven un rato los dos turnos: en Kubernetes, Pods de la versión vieja y de la nueva, y tu app tiene que tolerarlo.",
      },
      { type: "h2", text: "Cómo controlar el ritmo" },
      {
        type: "code",
        lang: "yaml",
        code: `spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1          # hasta 1 Pod extra durante la actualización
      maxUnavailable: 0    # nunca menos de 3 Pods listos
  # ...selector y template como antes, con la imagen nueva:
  #   image: ghcr.io/acme/api:1.5.0`,
      },
      {
        type: "list",
        items: [
          "**maxSurge**: cuántos Pods por encima de `replicas` pueden existir mientras actualiza. Más alto = más rápido, pero usa más recursos.",
          "**maxUnavailable**: cuántos Pods por debajo de `replicas` se toleran. Con `0` nunca pierdes capacidad.",
          "La estrategia **Recreate** apaga todo y luego prende lo nuevo. Hay corte, pero sirve cuando dos versiones no pueden convivir.",
        ],
      },
      {
        type: "diagram",
        caption: "Con maxSurge 1 y maxUnavailable 0: primero nace un Pod nuevo, cuando está listo se quita uno viejo, y así hasta terminar.",
        layout: "flow",
        nodes: [
          { label: "3 viejos", sub: "v1.4" },
          { label: "3 viejos + 1 nuevo", sub: "el nuevo arranca", highlight: true },
          { label: "2 viejos + 2 nuevos" },
          { label: "3 nuevos", sub: "v1.5" },
        ],
      },
      {
        type: "check",
        question: "Con `replicas: 3`, `maxSurge: 1` y `maxUnavailable: 0`, ¿cuántos Pods puede haber como máximo en algún momento de la actualización?",
        options: ["3", "4", "6"],
        answer: 1,
        explanation: "maxSurge permite 1 por encima de 3, así que hasta 4. Con maxUnavailable en 0, Kubernetes espera a que el Pod nuevo esté listo antes de quitar uno viejo.",
      },
      { type: "h2", text: "Seguir el progreso y volver atrás" },
      {
        type: "term",
        term: "Rollback",
        definition: "volver a una versión anterior que funcionaba. En un Deployment es rápido porque Kubernetes guarda los ReplicaSets de versiones pasadas.",
      },
      {
        type: "code",
        lang: "bash",
        code: `kubectl apply -f deployment.yaml          # con la imagen 1.5.0
kubectl rollout status deployment/api     # espera y muestra el avance
kubectl rollout history deployment/api    # versiones anteriores
kubectl rollout undo deployment/api       # vuelve a la anterior
kubectl rollout restart deployment/api    # recrea Pods con la misma versión`,
      },
      {
        type: "p",
        text: "`rollout status` es ideal para un pipeline de despliegue: espera a que termine y falla si algo sale mal. `rollout undo` pasa las réplicas de vuelta al ReplicaSet anterior, que estaba guardado con cero Pods. Por eso el rollback tarda segundos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si el manifiesto en Git sigue diciendo 1.5.0, el próximo `apply` deshace tu `rollout undo`. En equipos que despliegan desde Git, el rollback de verdad es revertir el commit; `rollout undo` es para la emergencia de los primeros minutos.",
      },
      { type: "h2", text: "Cuando la versión nueva no arranca" },
      {
        type: "p",
        text: "Si los Pods nuevos nunca quedan listos (la imagen no existe, la app se cae al arrancar), el rollout se detiene. Con `maxUnavailable: 0`, los Pods viejos siguen atendiendo: tus usuarios no ven el error. Tras un plazo (10 minutos por defecto, `progressDeadlineSeconds`), Kubernetes marca el despliegue como fallido y `rollout status` termina con error.",
      },
      {
        type: "p",
        text: "Hay una trampa: ¿cómo sabe Kubernetes que un Pod nuevo está «listo»? Si no se lo dices, lo da por listo apenas arranca el contenedor, aunque tu app tarde 20 segundos en poder responder. Lo resuelves con una readiness probe, que verás en el módulo de apps sanas.",
      },
      {
        type: "try",
        prompt: "En tu clúster local, cambia la imagen del Deployment a `nginx:no-existe` y aplica. Mira `kubectl get pods` y `kubectl rollout status deployment/web`. Luego vuelve atrás.",
        answer: "Verás un Pod nuevo en `ErrImagePull` o `ImagePullBackOff` y los 3 viejos todavía en Running: el rollout quedó trabado sin cortar el servicio. `kubectl rollout undo deployment/web` lo resuelve, y después corriges el archivo.",
      },
      {
        type: "check",
        question: "Publicaste la versión 2.0 y a los 5 minutos los clientes reportan errores en el pago. Los Pods están todos Running. ¿Qué haces primero?",
        options: [
          "Borrar el Deployment y crearlo de nuevo, para que los Pods arranquen desde un estado limpio.",
          "`kubectl rollout undo` para volver a la versión anterior ya, y después revertir el commit en Git.",
          "Esperar a que Kubernetes detecte el error y vuelva atrás solo, como hace con los Pods caídos.",
        ],
        answer: 1,
        explanation: "Kubernetes no sabe que tu lógica de pagos falla: para él los Pods están bien. Tú decides el rollback. Primero lo rápido, después dejas Git consistente.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tienes copias que se reemplazan y se actualizan, cada una con su propia IP que cambia todo el tiempo. ¿Cómo hace el frontend para encontrar a la API? Con un Service, la próxima pieza.",
      },
    ],
    keyTakeaways: [
      "Un rolling update reemplaza Pods de a poco para no cortar el servicio.",
      "maxSurge marca cuántos Pods extra se permiten y maxUnavailable cuántos pueden faltar.",
      "`rollout status` sigue el avance y `rollout undo` vuelve a la versión anterior en segundos.",
      "Si despliegas desde Git, el rollback definitivo es revertir el commit.",
    ],
  },

  // ───────────────────────────── Conectar y configurar ─────────────────────────────
  {
    slug: "kubernetes-services-direccion-estable",
    title: "Services: una dirección fija para Pods que cambian",
    summary: "Conecta partes de tu app con Services: IP y nombre estables, port y targetPort, EndpointSlices y el DNS interno del clúster.",
    skillId: "kubernetes",
    level: "principiante",
    minutes: 8,
    module: "Conectar y configurar",
    objective: "crear un Service para un Deployment y llamarlo por su nombre desde otro Pod del clúster.",
    blocks: [
      {
        type: "p",
        text: "Tu frontend necesita hablar con la API. La API tiene 3 Pods, y cada vez que uno se reemplaza recibe otra IP. Si escribes una IP en la configuración del frontend, mañana ya no sirve. Necesitas una dirección que no cambie y que reparta el tráfico entre los Pods sanos.",
      },
      {
        type: "term",
        term: "Service",
        definition: "un objeto que da una IP y un nombre fijos a un grupo de Pods elegidos por labels, y reparte el tráfico entre los que están listos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un Service es como el número de atención al cliente de una empresa. Tú siempre llamas al mismo número, sin saber qué persona te atiende ni si es nueva. Detrás, el sistema te conecta con alguien disponible. Los Pods son esas personas: entran y salen; el número queda.",
      },
      { type: "h2", text: "Tu primer Service" },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: v1
kind: Service
metadata:
  name: api
spec:
  selector:
    app: api            # envía tráfico a los Pods con esta label
  ports:
    - port: 80          # el puerto del Service
      targetPort: 8080  # el puerto donde escucha el contenedor`,
        caption: "Sin `type`, el Service es ClusterIP: solo se alcanza desde dentro del clúster.",
      },
      {
        type: "p",
        text: "`selector` elige los Pods: deben tener exactamente esas labels. `port` es donde escucha el Service y `targetPort` el puerto del contenedor. Pueden ser distintos: los clientes llaman al 80 y el tráfico llega al 8080. Si en el Pod le pusiste nombre al puerto, puedes usar `targetPort: http`.",
      },
      {
        type: "term",
        term: "ClusterIP",
        definition: "el tipo de Service por defecto: una IP virtual que solo existe dentro del clúster. Es el que usas para que las partes de tu app se hablen entre sí.",
      },
      {
        type: "check",
        question: "Los Pods de la API tienen la label `app: backend`, pero el Service tiene `selector: { app: api }`. ¿Qué pasa al llamar al Service?",
        options: [
          "Funciona, porque el Service busca los Pods por el nombre del Deployment y no por las labels.",
          "No responde: el selector no encuentra ningún Pod, así que no hay a quién enviar el tráfico.",
          "Kubernetes corrige la label automáticamente para que coincida con el selector del Service.",
        ],
        answer: 1,
        explanation: "El Service solo usa labels; el nombre del Deployment no importa. Un selector que no coincide es el error más común cuando «el Service no responde».",
      },
      { type: "h2", text: "Cómo sabe a quién enviar" },
      {
        type: "term",
        term: "EndpointSlice",
        definition: "la lista, mantenida por Kubernetes, de las IPs y puertos de los Pods que coinciden con el selector de un Service y están listos para recibir tráfico.",
      },
      {
        type: "diagram",
        caption: "El frontend llama siempre al mismo nombre; el Service reparte entre los Pods listos de su lista.",
        layout: "flow",
        nodes: [
          { label: "Pod del frontend", sub: "llama a http://api" },
          { label: "DNS del clúster", sub: "api → IP del Service" },
          { label: "Service api", sub: "IP fija", highlight: true },
          { label: "Pods listos", sub: "según el EndpointSlice" },
        ],
      },
      {
        type: "p",
        text: "No hay un programa «Service» por el que pase el tráfico. En cada nodo, un componente llamado **kube-proxy** (o el plugin de red) programa reglas en el sistema operativo que redirigen lo que va a la IP del Service hacia uno de los Pods de la lista.",
      },
      {
        type: "code",
        lang: "bash",
        code: `kubectl get svc api
kubectl get endpointslices -l kubernetes.io/service-name=api
# Lista vacía = el selector no coincide o ningún Pod está listo

# Probar desde dentro del clúster con un Pod temporal
kubectl run tmp --rm -it --image=busybox:1.37 --restart=Never -- \\
  wget -qO- http://api`,
      },
      { type: "h2", text: "El DNS interno" },
      {
        type: "p",
        text: "Kubernetes trae un DNS interno (CoreDNS) que da a cada Service un nombre. Desde el mismo namespace basta con `api`. Desde otro namespace, `api.tienda`. El nombre completo es `api.tienda.svc.cluster.local`. Así tu configuración usa nombres, nunca IPs.",
      },
      {
        type: "list",
        items: [
          "**Headless** (`clusterIP: None`): sin IP virtual; el DNS devuelve las IPs de cada Pod. Lo usan las bases de datos con identidad propia.",
          "**ExternalName**: un alias hacia un nombre de afuera, como una base de datos gestionada en la nube.",
        ],
      },
      {
        type: "try",
        prompt: "El frontend vive en el namespace `web` y la API (Service `api`) en `tienda`. ¿Qué URL pones en la configuración del frontend?",
        answer: "`http://api.tienda` (o el nombre completo `http://api.tienda.svc.cluster.local`). Solo `http://api` buscaría un Service llamado `api` en el namespace `web`, que no existe.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Las conexiones largas, como gRPC o HTTP/2, se reparten por conexión y no por petición. Un cliente que abre una sola conexión manda todo a un mismo Pod. Si te pasa, hace falta balanceo en el cliente o un proxy que entienda HTTP.",
      },
      {
        type: "check",
        question: "Uno de los 3 Pods de la API está arrancando y todavía no puede responder. ¿Recibe tráfico del Service?",
        options: [
          "Sí, el Service reparte siempre entre los 3 por igual, estén listos o no.",
          "No: solo aparecen en el EndpointSlice los Pods marcados como listos.",
          "Depende del puerto que uses en el Service y en el contenedor.",
        ],
        answer: 1,
        explanation: "El Service solo envía a Pods listos. Que Kubernetes sepa si tu app está lista de verdad depende de la readiness probe, que configurarás en el módulo de apps sanas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un ClusterIP conecta las partes de tu app por dentro. Pero tus clientes están en internet. En la próxima lección vas a abrir la puerta de entrada, con Ingress y Gateway API.",
      },
    ],
    keyTakeaways: [
      "Un Service da IP y nombre fijos a un grupo de Pods elegidos por labels.",
      "`port` es el puerto del Service y `targetPort` el del contenedor.",
      "Solo los Pods listos están en el EndpointSlice y reciben tráfico.",
      "Usa nombres DNS como `api` o `api.tienda`, nunca IPs de Pods.",
    ],
  },
];

export default lessons;
