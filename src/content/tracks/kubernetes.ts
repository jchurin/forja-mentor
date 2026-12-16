import type { Track } from "../types";

const track: Track = {
  slug: "kubernetes",
  title: "Kubernetes de cero a producción",
  description:
    "Aprende cómo piensa Kubernetes y opera aplicaciones reales: Pods, Deployments, Services, configuración, almacenamiento, escalado, seguridad y diagnóstico de problemas.",
  kind: "tecnologia",
  icon: "☸️",
  skillIds: ["kubernetes"],
  lessons: [
    // ───────────────────────────── FUNDAMENTOS ─────────────────────────────
    {
      slug: "kubernetes-arquitectura-y-control-plane",
      title: "Arquitectura de Kubernetes: control plane, nodos y reconciliación",
      summary:
        "Cómo funciona Kubernetes por dentro: API server, etcd, scheduler, controladores, kubelet y el bucle de reconciliación que mantiene el estado deseado.",
      skillId: "kubernetes",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Kubernetes es un sistema para ejecutar contenedores en un conjunto de máquinas como si fueran una sola. Pero la idea clave no es «ejecutar contenedores»: es que **declaras el estado deseado** —«quiero tres réplicas de esta imagen, accesibles por este puerto»— y un conjunto de controladores trabaja sin descanso para que el estado real coincida. Si un nodo muere, nadie tiene que ejecutar un script: el sistema detecta la diferencia y la corrige.",
        },
        { type: "h2", text: "El control plane" },
        {
          type: "list",
          items: [
            "**kube-apiserver**: la puerta de entrada. Toda interacción —kubectl, controladores, kubelets— pasa por su API REST, que autentica, autoriza, valida y persiste los objetos.",
            "**etcd**: base de datos clave-valor distribuida y consistente (usa el algoritmo de consenso Raft) donde vive todo el estado del clúster. Solo el API server habla con ella. Si pierdes etcd sin backup, pierdes el clúster.",
            "**kube-scheduler**: observa Pods sin nodo asignado y elige uno según recursos solicitados, afinidades, taints y tolerations y restricciones de topología.",
            "**kube-controller-manager**: ejecuta decenas de controladores (Deployment, ReplicaSet, Job, Node, EndpointSlice…), cada uno un bucle que compara el estado deseado con el real.",
            "**cloud-controller-manager**: integra con el proveedor de nube para crear balanceadores de carga, rutas y gestionar nodos.",
          ],
        },
        { type: "h2", text: "Los nodos de trabajo" },
        {
          type: "p",
          text: "En cada nodo corre el **kubelet**, un agente que recibe del API server los Pods asignados a su nodo y se asegura de que sus contenedores estén en ejecución a través de un runtime compatible con **CRI**, normalmente containerd o CRI-O. Kubernetes dejó de hablar directamente con Docker Engine en la versión 1.24, pero las imágenes que construyes con Docker siguen funcionando igual porque son imágenes OCI. El kubelet también ejecuta las probes de salud e informa del estado del nodo. **kube-proxy** (o un plugin CNI como Cilium que lo reemplaza) programa las reglas de red que hacen funcionar los Services.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Ningún componente «empuja» órdenes a otro. Todos observan el API server (mediante watches) y reaccionan a cambios. Este diseño desacoplado es lo que hace a Kubernetes tan resistente y extensible: puedes añadir tus propios controladores con CustomResourceDefinitions (el patrón operador).",
        },
        { type: "h2", text: "Qué pasa al aplicar un Deployment" },
        {
          type: "list",
          ordered: true,
          items: [
            "`kubectl apply` envía el manifiesto al API server, que lo valida, pasa por los admission controllers y lo guarda en etcd.",
            "El controlador de Deployments ve el objeto nuevo y crea un ReplicaSet.",
            "El controlador de ReplicaSets ve que faltan Pods y crea tres objetos Pod sin nodo.",
            "El scheduler asigna cada Pod a un nodo y escribe esa decisión en el API server.",
            "El kubelet de cada nodo ve su Pod, descarga la imagen y arranca los contenedores mediante el runtime.",
            "Si un Pod muere, el ReplicaSet detecta que hay dos en lugar de tres y crea otro.",
          ],
        },
        { type: "h2", text: "Primeros pasos con kubectl" },
        {
          type: "code",
          lang: "bash",
          code: `# Un clúster local en segundos (también sirven k3d o minikube)
kind create cluster --name forja

kubectl cluster-info
kubectl get nodes -o wide
kubectl get pods -A                  # todos los namespaces
kubectl api-resources                # tipos de objeto disponibles
kubectl explain deployment.spec.strategy   # documentación de cada campo

# Contextos: a qué clúster y namespace apuntas
kubectl config get-contexts
kubectl config set-context --current --namespace=tienda`,
        },
        {
          type: "p",
          text: "Los objetos se organizan en **namespaces**, que agrupan recursos de un equipo o entorno y son la unidad para aplicar cuotas, RBAC y políticas de red. Todo objeto tiene `apiVersion`, `kind`, `metadata` (nombre, namespace, labels, annotations) y normalmente `spec` (lo que quieres) y `status` (lo que hay, escrito por los controladores).",
        },
        {
          type: "p",
          text: "Trabaja siempre de forma **declarativa**: guarda los manifiestos en Git y aplícalos con `kubectl apply -f` o, mejor aún, con una herramienta GitOps como Argo CD o Flux. Los comandos imperativos (`kubectl run`, `kubectl scale`) son útiles para experimentar, pero los cambios que no están en Git se pierden o, peor, se sobrescriben sin que nadie sepa por qué.",
        },
        {
          type: "p",
          text: "En la nube rara vez gestionarás el control plane tú mismo: servicios como EKS, GKE o AKS lo operan por ti, incluidas las copias de etcd y las actualizaciones. Aun así, entender sus piezas es lo que te permite interpretar errores, elegir configuraciones y saber qué esperar cuando algo falla.",
        },
      ],
      keyTakeaways: [
        "Kubernetes reconcilia continuamente el estado deseado con el estado real.",
        "El API server es el único punto de entrada y etcd guarda todo el estado.",
        "El scheduler asigna Pods a nodos; el kubelet los ejecuta mediante un runtime CRI.",
        "Los componentes observan el API server y reaccionan: nadie da órdenes directas.",
        "Gestiona los manifiestos de forma declarativa y versionada en Git.",
      ],
    },
    {
      slug: "kubernetes-pods-la-unidad-minima",
      title: "Pods: la unidad mínima de ejecución",
      summary:
        "Qué es un Pod, por qué agrupa contenedores, cómo funcionan init containers y sidecars nativos, su ciclo de vida y las labels que lo conectan todo.",
      skillId: "kubernetes",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Kubernetes no programa contenedores sueltos: programa **Pods**. Un Pod es un grupo de uno o más contenedores que comparten namespace de red (la misma IP y el mismo `localhost`), pueden compartir volúmenes y siempre se ubican juntos en el mismo nodo. En la práctica, la mayoría de los Pods tienen un único contenedor principal, y algunos añaden contenedores auxiliares.",
        },
        { type: "h2", text: "Un Pod mínimo" },
        {
          type: "code",
          lang: "yaml",
          code: `apiVersion: v1
kind: Pod
metadata:
  name: web
  labels:
    app: web
    tier: frontend
spec:
  containers:
    - name: nginx
      image: nginx:1.27-alpine
      ports:
        - containerPort: 80
          name: http`,
        },
        {
          type: "code",
          lang: "bash",
          code: `kubectl apply -f pod.yaml
kubectl get pod web -o wide          # estado, IP y nodo
kubectl describe pod web             # eventos: scheduling, pull, arranque
kubectl logs web
kubectl port-forward pod/web 8080:80 # prueba local sin Service
kubectl delete pod web`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Casi nunca crearás Pods directamente. Un Pod suelto que muere —o cuyo nodo cae— no se recrea. Usa controladores como Deployment, StatefulSet o Job, que crean y reemplazan Pods a partir de una plantilla.",
        },
        { type: "h2", text: "Ciclo de vida" },
        {
          type: "p",
          text: "Un Pod pasa por las fases **Pending** (aceptado, pero sin nodo o descargando imágenes), **Running**, **Succeeded**, **Failed** o **Unknown**. Dentro de esas fases, cada contenedor tiene su propio estado: `Waiting` (con razones como `ImagePullBackOff` o `CrashLoopBackOff`), `Running` o `Terminated` (con código de salida y razón, por ejemplo `OOMKilled`). La política `restartPolicy` (`Always`, `OnFailure`, `Never`) decide si el kubelet reinicia contenedores que terminan, con un retraso exponencial que llega hasta cinco minutos.",
        },
        {
          type: "p",
          text: "Los Pods son **efímeros e intercambiables**: cada uno recibe una IP nueva, y cuando se reemplaza no conserva nada de su sistema de ficheros. Nunca dependas de la IP o del nombre de un Pod concreto; para eso existen los Services y, en cargas con estado, los StatefulSets.",
        },
        {
          type: "p",
          text: "¿Cuándo poner dos contenedores en el mismo Pod? Solo cuando están **acoplados de verdad**: comparten ciclo de vida, se comunican por `localhost` o por archivos en un volumen común y deben escalar juntos. Una API y su base de datos **no** van en el mismo Pod: escalan de forma distinta, se actualizan por separado y un reinicio de una no debería tumbar a la otra. La regla práctica es un proceso principal por Pod y, si acaso, auxiliares que existen solo para servirlo.",
        },
        { type: "h2", text: "Init containers y sidecars" },
        {
          type: "p",
          text: "Los **init containers** se ejecutan en orden y hasta completarse antes de que arranquen los contenedores principales: ideales para esperar una dependencia, ejecutar migraciones o preparar archivos en un volumen compartido. Desde Kubernetes 1.29 (estable en 1.33) existen los **sidecars nativos**: un init container con `restartPolicy: Always` que arranca antes que la aplicación, sigue corriendo junto a ella y se detiene después. Es el patrón correcto para proxies de service mesh o agentes de logs.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `spec:
  initContainers:
    - name: migraciones
      image: ghcr.io/acme/api:1.4.2
      command: ["./migrate", "up"]
    - name: log-shipper          # sidecar nativo
      image: fluent/fluent-bit:3.2
      restartPolicy: Always
      volumeMounts:
        - { name: logs, mountPath: /var/log/app }
  containers:
    - name: api
      image: ghcr.io/acme/api:1.4.2
      volumeMounts:
        - { name: logs, mountPath: /var/log/app }
  volumes:
    - name: logs
      emptyDir: {}`,
        },
        { type: "h2", text: "Labels y selectores" },
        {
          type: "p",
          text: "Las **labels** son pares clave-valor en `metadata.labels`, y son el pegamento de Kubernetes: un Deployment encuentra sus Pods por labels, un Service decide a qué Pods envía tráfico por labels y una NetworkPolicy elige a quién se aplica por labels. Usa un esquema consistente, por ejemplo las labels recomendadas `app.kubernetes.io/name`, `app.kubernetes.io/component` y `app.kubernetes.io/part-of`. Las **annotations**, en cambio, guardan metadatos no identificativos que leen herramientas: checksums, URLs de documentación, configuración de controladores.",
        },
        {
          type: "code",
          lang: "bash",
          code: `kubectl get pods -l app=web,tier=frontend
kubectl get pods -l 'tier in (frontend,backend)' --show-labels
kubectl label pod web version=v2`,
        },
        {
          type: "p",
          text: "Al eliminar un Pod, el kubelet envía SIGTERM a sus contenedores y espera `terminationGracePeriodSeconds` (30 s por defecto) antes de forzar SIGKILL. Al mismo tiempo, el Pod deja de recibir tráfico de los Services. Diseña tus aplicaciones para cerrar conexiones de forma ordenada dentro de ese margen.",
        },
      ],
      keyTakeaways: [
        "Un Pod agrupa contenedores que comparten red y pueden compartir volúmenes.",
        "Los Pods son efímeros: no crees Pods sueltos, usa controladores.",
        "Init containers preparan el entorno; los sidecars nativos usan `restartPolicy: Always`.",
        "Las labels conectan Deployments, Services y políticas con sus Pods.",
      ],
    },
    {
      slug: "kubernetes-deployments-y-replicasets",
      title: "Deployments y ReplicaSets: réplicas, rolling updates y rollbacks",
      summary:
        "Despliega aplicaciones sin estado con Deployments: réplicas, estrategia RollingUpdate, maxSurge y maxUnavailable, historial y rollback seguro.",
      skillId: "kubernetes",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "El **Deployment** es el objeto que usarás para el 90 % de tus aplicaciones sin estado: APIs, frontends, workers. Declara cuántas réplicas quieres y una plantilla de Pod, y se encarga de crearlas, reemplazarlas si mueren y actualizarlas de forma gradual cuando cambias la imagen o la configuración.",
        },
        { type: "h2", text: "Anatomía de un Deployment" },
        {
          type: "code",
          lang: "yaml",
          code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
  labels:
    app: api
spec:
  replicas: 3
  revisionHistoryLimit: 5
  selector:
    matchLabels:
      app: api
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: ghcr.io/acme/api:1.4.2
          ports:
            - containerPort: 8080`,
        },
        {
          type: "p",
          text: "El `selector.matchLabels` debe coincidir con las labels de `template.metadata.labels`; si no, el API server rechaza el objeto. Además, el selector es **inmutable**: no puedes cambiarlo después de crear el Deployment. Elige labels estables (`app: api`) y no incluyas en el selector cosas que cambian, como la versión.",
        },
        {
          type: "p",
          text: "Fíjate también en que `replicas` es el estado deseado, no una orden puntual. Si borras un Pod a mano, el ReplicaSet lo recrea en segundos; si quieres menos Pods, cambia `replicas`. Esta es la mentalidad declarativa en acción: no gestionas Pods, gestionas la especificación, y los controladores se ocupan del resto.",
        },
        { type: "h2", text: "Deployment, ReplicaSet y Pods" },
        {
          type: "p",
          text: "Un Deployment no crea Pods directamente: crea un **ReplicaSet** por cada versión de la plantilla, y cada ReplicaSet mantiene un número de Pods idénticos. Cuando cambias la imagen, el Deployment crea un ReplicaSet nuevo y va escalándolo hacia arriba mientras escala el antiguo hacia abajo. Los ReplicaSets antiguos se conservan con cero réplicas (hasta `revisionHistoryLimit`) para poder volver atrás.",
        },
        { type: "h2", text: "Rolling updates" },
        {
          type: "list",
          items: [
            "`maxSurge`: cuántos Pods por encima de `replicas` pueden existir durante la actualización (número o porcentaje).",
            "`maxUnavailable`: cuántos Pods por debajo de `replicas` se toleran. Con `0`, nunca pierdes capacidad, a cambio de necesitar recursos extra.",
            "Un Pod nuevo solo cuenta como disponible cuando su **readiness probe** pasa (y tras `minReadySeconds`). Sin readiness probe, Kubernetes enviará tráfico a Pods que aún están arrancando.",
            "La estrategia `Recreate` elimina todos los Pods antes de crear los nuevos: implica corte, pero es necesaria si dos versiones no pueden coexistir.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `kubectl set image deployment/api api=ghcr.io/acme/api:1.5.0
kubectl rollout status deployment/api      # espera y muestra el progreso
kubectl rollout history deployment/api
kubectl rollout undo deployment/api        # vuelve a la revisión anterior
kubectl rollout undo deployment/api --to-revision=3
kubectl rollout restart deployment/api     # recrea Pods sin cambiar la imagen
kubectl scale deployment/api --replicas=5`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "En un flujo GitOps, `kubectl set image` y `rollout undo` son herramientas de emergencia: el rollback «de verdad» es revertir el commit en Git. Si no, la próxima sincronización volverá a aplicar la versión defectuosa.",
        },
        { type: "h2", text: "Rollouts que se atascan" },
        {
          type: "p",
          text: "Si los Pods nuevos no llegan a estar listos —imagen inexistente, crash al arrancar, readiness que nunca pasa— el rollout se detiene. Con `maxUnavailable: 0`, los Pods antiguos siguen sirviendo tráfico, así que el error no llega a los usuarios. Tras `progressDeadlineSeconds` (600 s por defecto), el Deployment marca la condición `Progressing=False` y `kubectl rollout status` falla, lo que permite a tu pipeline de CD detectar el problema y alertar.",
        },
        { type: "h2", text: "Buenas prácticas" },
        {
          type: "list",
          items: [
            "Usa imágenes con etiqueta inmutable o digest, nunca `latest`: Kubernetes no detecta cambios si la etiqueta es la misma.",
            "Define readiness probes y requests de recursos en todos los contenedores.",
            "Al menos dos réplicas para cualquier servicio que deba sobrevivir a la caída de un nodo, idealmente repartidas con `topologySpreadConstraints`.",
            "Si usas HPA, no fijes `replicas` en el manifiesto que aplicas: cada `apply` competiría con el autoescalador.",
            "Añade un PodDisruptionBudget para limitar cuántos Pods pueden caer durante mantenimientos de nodos.",
          ],
        },
        {
          type: "p",
          text: "Para despliegues más sofisticados —canary con porcentajes de tráfico, blue-green con validación automática por métricas— existen herramientas como Argo Rollouts o Flagger, que extienden este mismo modelo con objetos propios.",
        },
      ],
      keyTakeaways: [
        "Un Deployment gestiona ReplicaSets, y cada ReplicaSet mantiene Pods idénticos.",
        "El selector debe coincidir con las labels de la plantilla y es inmutable.",
        "maxSurge y maxUnavailable controlan el ritmo y la capacidad durante un rolling update.",
        "Sin readiness probe, los Pods reciben tráfico antes de estar listos.",
        "`kubectl rollout undo` vuelve atrás, pero en GitOps el rollback real es revertir el commit.",
      ],
    },

    // ───────────────────────────── INTERMEDIO ─────────────────────────────
    {
      slug: "kubernetes-services-y-dns",
      title: "Services y DNS: dar una dirección estable a Pods efímeros",
      summary:
        "Cómo los Services balancean tráfico entre Pods: ClusterIP, NodePort, LoadBalancer y headless, port y targetPort, EndpointSlices y DNS interno.",
      skillId: "kubernetes",
      level: "intermedio",
      minutes: 15,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Los Pods aparecen y desaparecen con IPs nuevas, así que nadie puede depender de ellas. Un **Service** ofrece una IP virtual y un nombre DNS estables delante de un conjunto de Pods elegidos por labels, y reparte el tráfico entre los que están listos. Es la pieza que convierte un montón de réplicas efímeras en un servicio fiable.",
        },
        { type: "h2", text: "Un Service ClusterIP" },
        {
          type: "code",
          lang: "yaml",
          code: `apiVersion: v1
kind: Service
metadata:
  name: api
spec:
  type: ClusterIP
  selector:
    app: api
  ports:
    - name: http
      port: 80          # puerto del Service
      targetPort: http  # nombre o número del containerPort del Pod
      protocol: TCP`,
          caption: "Otros Pods llegan a la API con http://api (mismo namespace) en el puerto 80.",
        },
        {
          type: "p",
          text: "`port` es el puerto en el que escucha el Service; `targetPort` es el puerto del contenedor al que se reenvía. Usar el **nombre** del puerto (`http`) en lugar del número te permite cambiar el puerto del contenedor sin tocar el Service. El `selector` debe coincidir con las labels de los Pods: es el error más común cuando «el Service no responde».",
        },
        { type: "h2", text: "Tipos de Service" },
        {
          type: "list",
          items: [
            "**ClusterIP** (por defecto): IP virtual accesible solo dentro del clúster. Lo correcto para comunicación interna.",
            "**NodePort**: además abre un puerto (30000–32767) en todos los nodos. Útil en laboratorios; rara vez en producción.",
            "**LoadBalancer**: pide al proveedor de nube un balanceador externo que apunta al Service. Uno por Service, así que puede salir caro.",
            "**Headless** (`clusterIP: None`): sin IP virtual; el DNS devuelve directamente las IPs de los Pods. Lo usan los StatefulSets y clientes que balancean por su cuenta.",
            "**ExternalName**: un alias DNS (CNAME) hacia un nombre externo, como una base de datos gestionada.",
          ],
        },
        { type: "h2", text: "EndpointSlices y kube-proxy" },
        {
          type: "p",
          text: "El controlador de EndpointSlices observa los Pods que coinciden con el selector y mantiene la lista de IPs y puertos de los que están **listos**. kube-proxy, en cada nodo, traduce esa lista en reglas de iptables, IPVS o nftables que interceptan el tráfico dirigido a la IP del Service y lo redirigen a uno de los Pods. No hay ningún proceso «Service» por el que pase el tráfico: es enrutamiento en el kernel. Plugins como Cilium hacen lo mismo con eBPF.",
        },
        {
          type: "code",
          lang: "bash",
          code: `kubectl get svc api
kubectl get endpointslices -l kubernetes.io/service-name=api
# Si la lista está vacía: el selector no coincide o ningún Pod está Ready

# Probar desde dentro del clúster
kubectl run tmp --rm -it --image=busybox:1.37 --restart=Never -- \\
  sh -c 'nslookup api && wget -qO- http://api/health'`,
        },
        { type: "h2", text: "DNS interno" },
        {
          type: "p",
          text: "CoreDNS da a cada Service el nombre `<servicio>.<namespace>.svc.cluster.local`. Desde el mismo namespace basta con `api`; desde otro, `api.pagos` o el nombre completo. Los Pods de un StatefulSet con Service headless obtienen además nombres individuales como `db-0.db.datos.svc.cluster.local`.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Con la configuración por defecto (`ndots:5`), un nombre externo como `api.stripe.com` se prueba primero con los sufijos de búsqueda del clúster, generando consultas DNS extra. Si tu app hace muchas llamadas externas, usa nombres completos terminados en punto o ajusta `dnsConfig` en el Pod.",
        },
        { type: "h2", text: "Detalles que importan en producción" },
        {
          type: "list",
          items: [
            "`externalTrafficPolicy: Local` en LoadBalancer/NodePort preserva la IP de origen del cliente y evita un salto extra, pero solo envía a nodos con Pods del Service.",
            "`sessionAffinity: ClientIP` ofrece afinidad básica por IP; para algo más fino usa un Ingress o Gateway.",
            "Las conexiones HTTP/2 o gRPC de larga duración se balancean por conexión, no por petición: una réplica puede recibir casi todo el tráfico. Usa balanceo en el cliente o un proxy L7.",
            "`trafficDistribution: PreferClose` prioriza endpoints de la misma zona para reducir latencia y costes de tráfico entre zonas.",
          ],
        },
        {
          type: "p",
          text: "Un Service resuelve el tráfico interno y, con LoadBalancer, la exposición básica en L4. Para enrutar HTTP por host o ruta, terminar TLS y compartir un único balanceador entre muchos servicios, necesitas la siguiente pieza: Ingress o, mejor aún, Gateway API.",
        },
      ],
      keyTakeaways: [
        "Un Service da IP y DNS estables a un conjunto de Pods elegidos por labels.",
        "`port` es el del Service y `targetPort` el del contenedor; usa puertos con nombre.",
        "Solo los Pods Ready aparecen en los EndpointSlices y reciben tráfico.",
        "ClusterIP para interno, LoadBalancer para exponer en L4, headless para identidad por Pod.",
      ],
    },
    {
      slug: "kubernetes-ingress-y-gateway-api",
      title: "Exponer aplicaciones HTTP: Ingress y Gateway API",
      summary:
        "Enruta tráfico HTTP por host y ruta con Ingress y con Gateway API: controladores, TLS, separación de roles y por qué Gateway API es el futuro.",
      skillId: "kubernetes",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Exponer cada servicio con su propio LoadBalancer es caro y no permite enrutar por dominio o ruta. La solución es un **proxy L7** dentro del clúster que recibe todo el tráfico HTTP por un único balanceador, termina TLS y lo reparte a los Services según reglas. Kubernetes define esas reglas con dos APIs: el veterano **Ingress** y su sucesor, **Gateway API**.",
        },
        { type: "h2", text: "Ingress" },
        {
          type: "code",
          lang: "yaml",
          code: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: tienda
spec:
  ingressClassName: nginx
  tls:
    - hosts: ["tienda.example.com"]
      secretName: tienda-tls
  rules:
    - host: tienda.example.com
      http:
        paths:
          - path: /api
            pathType: Prefix
            backend:
              service:
                name: api
                port:
                  number: 80
          - path: /
            pathType: Prefix
            backend:
              service:
                name: web
                port:
                  name: http`,
        },
        {
          type: "p",
          text: "Un objeto Ingress no hace nada por sí solo: necesitas un **Ingress controller** instalado (Traefik, HAProxy, Contour, el del proveedor de nube…) que lea los Ingress y configure su proxy. `ingressClassName` indica qué controlador debe atenderlo. El certificado vive en un Secret de tipo `kubernetes.io/tls`, normalmente gestionado por **cert-manager** con Let's Encrypt.",
        },
        {
          type: "p",
          text: "El problema de Ingress es que su especificación es mínima. Reescrituras de rutas, timeouts, límites de tamaño, CORS o pesos para canary se configuran con **annotations** propias de cada controlador, que no son portables ni validables y mezclan responsabilidades: el equipo de la app acaba tocando configuración del proxy compartido.",
        },
        {
          type: "p",
          text: "Otro matiz de Ingress es `pathType`. Con `Prefix`, la coincidencia se hace por segmentos de ruta completos: `/api` coincide con `/api` y `/api/pedidos`, pero no con `/apiv2`. Con `Exact`, solo con la ruta exacta. `ImplementationSpecific` deja la interpretación al controlador y es mejor evitarlo si buscas un comportamiento predecible al cambiar de controlador.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "El proyecto comunitario ingress-nginx anunció su retirada, con mantenimiento solo hasta marzo de 2026. Si tu clúster lo usa, planifica la migración a otro controlador o, preferiblemente, a una implementación de Gateway API. La API Ingress en sí sigue existiendo, pero está congelada: no recibirá nuevas funciones.",
        },
        { type: "h2", text: "Gateway API: roles separados y más expresividad" },
        {
          type: "p",
          text: "**Gateway API** (estable desde v1.0) divide la configuración en objetos que corresponden a roles distintos:",
        },
        {
          type: "list",
          items: [
            "**GatewayClass**: el tipo de implementación (Envoy Gateway, Istio, Cilium, NGINX Gateway Fabric, GKE…). La define el proveedor de infraestructura.",
            "**Gateway**: un punto de entrada concreto con sus listeners (puertos, protocolos, certificados). Lo gestiona el equipo de plataforma.",
            "**HTTPRoute** (y GRPCRoute, TLSRoute…): las reglas de enrutamiento de una aplicación. Las escribe el equipo de producto, en su propio namespace, y se adjuntan al Gateway si este lo permite.",
          ],
        },
        {
          type: "code",
          lang: "yaml",
          code: `apiVersion: gateway.networking.k8s.io/v1
kind: Gateway
metadata:
  name: publico
  namespace: infra
spec:
  gatewayClassName: envoy
  listeners:
    - name: https
      protocol: HTTPS
      port: 443
      hostname: "*.example.com"
      tls:
        certificateRefs:
          - name: wildcard-tls
      allowedRoutes:
        namespaces:
          from: All
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
  name: tienda
  namespace: tienda
spec:
  parentRefs:
    - name: publico
      namespace: infra
  hostnames: ["tienda.example.com"]
  rules:
    - matches:
        - path: { type: PathPrefix, value: /api }
      backendRefs:
        - name: api-v1
          port: 80
          weight: 90
        - name: api-v2
          port: 80
          weight: 10`,
          caption: "Un canary del 10 % expresado en la propia especificación, sin annotations.",
        },
        { type: "h2", text: "Qué ganas con Gateway API" },
        {
          type: "list",
          items: [
            "Reparto de tráfico por pesos, coincidencia por cabeceras y parámetros, redirecciones y reescrituras como campos estándar.",
            "Separación de responsabilidades con control explícito de qué namespaces pueden adjuntar rutas.",
            "Referencias entre namespaces controladas con **ReferenceGrant**.",
            "Portabilidad real entre implementaciones, verificada por pruebas de conformidad.",
            "Soporte de protocolos más allá de HTTP: gRPC, TLS passthrough, TCP y UDP.",
          ],
        },
        {
          type: "p",
          text: "Para proyectos nuevos, elige una implementación de Gateway API. Si tienes muchos Ingress, la herramienta `ingress2gateway` convierte los manifiestos existentes y te ayuda a migrar de forma gradual, ya que ambos pueden convivir en el mismo clúster.",
        },
        {
          type: "p",
          text: "Un último consejo: trata el Gateway como infraestructura compartida y crítica. Asigna su gestión al equipo de plataforma, monitoriza su latencia y errores por ruta, dimensiona sus réplicas con margen y protégelo con un PodDisruptionBudget. Si el punto de entrada cae, caen a la vez todas las aplicaciones que dependen de él.",
        },
      ],
      keyTakeaways: [
        "Un proxy L7 comparte un balanceador entre muchos servicios y termina TLS.",
        "Ingress necesita un controlador y depende de annotations no portables.",
        "Gateway API separa GatewayClass, Gateway y Routes por roles.",
        "Pesos, cabeceras y reescrituras son campos estándar en HTTPRoute.",
        "Para proyectos nuevos, elige Gateway API; ingress-nginx está retirado.",
      ],
    },
    {
      slug: "kubernetes-configmaps-y-secrets",
      title: "Configuración: ConfigMaps y Secrets",
      summary:
        "Separa configuración y código con ConfigMaps y Secrets: variables de entorno, volúmenes, actualizaciones en caliente y cómo proteger los Secrets de verdad.",
      skillId: "kubernetes",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La misma imagen debe poder correr en desarrollo, staging y producción. Lo que cambia —URLs, flags, niveles de log, credenciales— se inyecta desde fuera. Kubernetes ofrece dos objetos para ello: **ConfigMap** para configuración no sensible y **Secret** para datos sensibles. Técnicamente son muy parecidos; la diferencia está en cómo los protege el clúster y cómo debes gestionarlos tú.",
        },
        { type: "h2", text: "ConfigMap" },
        {
          type: "code",
          lang: "yaml",
          code: `apiVersion: v1
kind: ConfigMap
metadata:
  name: api-config
data:
  LOG_LEVEL: info
  FEATURE_CHECKOUT_V2: "true"   # los valores siempre son strings
  app.yaml: |
    cache:
      ttlSeconds: 300
    pagos:
      timeoutMs: 2500`,
        },
        { type: "h2", text: "Secret" },
        {
          type: "code",
          lang: "yaml",
          code: `apiVersion: v1
kind: Secret
metadata:
  name: api-secrets
type: Opaque
stringData:                 # texto plano; el API server lo guarda en base64 en "data"
  DATABASE_URL: postgres://app:s3cr3t@db:5432/app
  STRIPE_API_KEY: sk_live_xxx`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Base64 no es cifrado. Cualquiera con permiso de lectura sobre Secrets en el namespace —o acceso a etcd— puede leerlos. Activa el cifrado en reposo de etcd (en la nube, con KMS), restringe `get/list` sobre Secrets con RBAC y nunca subas manifiestos de Secrets con valores reales a Git.",
        },
        { type: "h2", text: "Consumir la configuración" },
        {
          type: "code",
          lang: "yaml",
          code: `spec:
  containers:
    - name: api
      image: ghcr.io/acme/api:1.4.2
      envFrom:
        - configMapRef:
            name: api-config          # todas las claves como variables
      env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: api-secrets
              key: DATABASE_URL
        - name: POD_NAME              # Downward API
          valueFrom:
            fieldRef:
              fieldPath: metadata.name
      volumeMounts:
        - name: config
          mountPath: /etc/api
          readOnly: true
  volumes:
    - name: config
      configMap:
        name: api-config
        items:
          - key: app.yaml
            path: app.yaml`,
        },
        { type: "h2", text: "Variables de entorno frente a volúmenes" },
        {
          type: "list",
          items: [
            "**Variables de entorno**: simples y universales, pero se leen solo al arrancar el contenedor. Cambiar el ConfigMap no afecta a los Pods existentes hasta que se recrean.",
            "**Volúmenes**: el kubelet actualiza los archivos montados cuando cambia el ConfigMap o Secret (con un retraso de hasta un minuto aproximadamente). Útil si tu app recarga la configuración. Excepción: los montajes con `subPath` no se actualizan.",
            "Para Secrets, los volúmenes son preferibles: los archivos viven en tmpfs, se pueden restringir con `defaultMode` y no aparecen en volcados de entorno ni en logs de errores.",
          ],
        },
        {
          type: "p",
          text: "Para forzar un rollout cuando cambia la configuración, un patrón habitual es poner un hash del ConfigMap en una annotation de la plantilla del Pod (Helm y Kustomize lo hacen automáticamente con `configMapGenerator`, que además añade un sufijo de hash al nombre). Así, cada cambio de configuración es un despliegue versionado que puedes revertir.",
        },
        {
          type: "p",
          text: "Marcar un ConfigMap o Secret como `immutable: true` impide modificaciones accidentales y reduce la carga del API server, porque los kubelets dejan de vigilarlo. Encaja perfectamente con los nombres con hash: nunca modificas, siempre creas uno nuevo.",
        },
        {
          type: "p",
          text: "Ten presente que un ConfigMap o Secret tiene un tamaño máximo de 1 MiB y que no está pensado para datos voluminosos ni binarios grandes. Si un Pod referencia un ConfigMap o una clave que no existe, el contenedor no arranca y queda en `CreateContainerConfigError`; marca la referencia con `optional: true` solo si tu aplicación sabe funcionar sin ella. Esta comprobación ocurre al arrancar el contenedor, así que un error de nombre en un Secret solo se descubre al desplegar: valídalo antes en CI.",
        },
        { type: "h2", text: "Gestionar Secrets en el mundo real" },
        {
          type: "list",
          items: [
            "**External Secrets Operator**: sincroniza secretos desde AWS Secrets Manager, Google Secret Manager, Azure Key Vault o Vault hacia Secrets de Kubernetes.",
            "**Secrets Store CSI Driver**: monta secretos externos directamente como volumen, sin pasar necesariamente por un objeto Secret.",
            "**Sealed Secrets** o **SOPS**: cifran los secretos para poder guardarlos en Git de forma segura en un flujo GitOps.",
            "Prefiere identidades de carga de trabajo (IRSA, Workload Identity) a claves estáticas: el Pod obtiene credenciales temporales de la nube sin ningún Secret.",
          ],
        },
        {
          type: "p",
          text: "Recuerda también que cualquiera que pueda crear Pods en un namespace puede montar cualquier Secret de ese namespace. El permiso de crear Pods es, en la práctica, un permiso de leer Secrets; tenlo en cuenta al diseñar RBAC.",
        },
      ],
      keyTakeaways: [
        "ConfigMap para configuración, Secret para datos sensibles; ambos separan config de imagen.",
        "Los Secrets están en base64, no cifrados: cifrado en reposo y RBAC son imprescindibles.",
        "Las variables de entorno se leen al arrancar; los volúmenes se actualizan en caliente.",
        "Versiona la configuración con hashes para provocar rollouts reversibles.",
        "Usa External Secrets, CSI o Sealed Secrets en lugar de Secrets con valores en Git.",
      ],
    },
    {
      slug: "kubernetes-probes-recursos-y-qos",
      title: "Probes, requests, limits y clases de QoS",
      summary:
        "Configura liveness, readiness y startup probes sin provocar caídas, y dimensiona requests y limits para entender el scheduling y las clases QoS.",
      skillId: "kubernetes",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Dos configuraciones separan un despliegue de juguete de uno de producción: las **probes**, que le dicen a Kubernetes si tu aplicación está viva y lista, y los **recursos**, que le dicen cuánto necesita. Mal configuradas, ambas causan exactamente los problemas que pretenden evitar: reinicios en cascada, nodos saturados y latencias impredecibles.",
        },
        { type: "h2", text: "Tres tipos de probes" },
        {
          type: "list",
          items: [
            "**readinessProbe**: ¿puede recibir tráfico ahora? Si falla, el Pod sale de los EndpointSlices, pero no se reinicia. Úsala para arranque, sobrecarga temporal o dependencias críticas caídas.",
            "**livenessProbe**: ¿está bloqueado sin remedio? Si falla repetidamente, el kubelet **reinicia** el contenedor. Solo debe detectar estados de los que la app no puede salir sola, como un deadlock.",
            "**startupProbe**: protege aplicaciones de arranque lento. Mientras no pasa, las otras dos probes no se ejecutan.",
          ],
        },
        {
          type: "code",
          lang: "yaml",
          code: `containers:
  - name: api
    image: ghcr.io/acme/api:1.4.2
    ports:
      - { name: http, containerPort: 8080 }
    startupProbe:
      httpGet: { path: /healthz, port: http }
      periodSeconds: 5
      failureThreshold: 24        # hasta 120 s para arrancar
    readinessProbe:
      httpGet: { path: /ready, port: http }
      periodSeconds: 5
      failureThreshold: 3
    livenessProbe:
      httpGet: { path: /healthz, port: http }
      periodSeconds: 10
      timeoutSeconds: 2
      failureThreshold: 3
    resources:
      requests:
        cpu: 250m
        memory: 256Mi
      limits:
        memory: 256Mi`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca hagas que la liveness probe compruebe la base de datos u otros servicios externos. Si la base de datos tiene un problema, todos tus Pods fallarán la liveness a la vez y Kubernetes los reiniciará en bucle, convirtiendo una degradación en una caída total. Las dependencias, como mucho, en readiness.",
        },
        {
          type: "p",
          text: "Las probes pueden ser `httpGet`, `tcpSocket`, `grpc` o `exec`. Mantén los endpoints de salud baratos y rápidos, y ajusta `timeoutSeconds`: el valor por defecto es 1 segundo, y bajo carga un endpoint lento puede provocar falsos negativos.",
        },
        { type: "h2", text: "Requests y limits" },
        {
          type: "p",
          text: "Las **requests** son lo que el contenedor tiene reservado: el scheduler solo coloca un Pod en un nodo si la suma de requests cabe en la capacidad asignable del nodo. Los **limits** son el techo que aplica el kernel mediante cgroups. La CPU se mide en núcleos (`250m` es un cuarto de núcleo) y la memoria en bytes (`256Mi`).",
        },
        {
          type: "list",
          items: [
            "**CPU por encima del límite**: el contenedor sufre throttling. No muere, pero la latencia se dispara.",
            "**Memoria por encima del límite**: el kernel mata el proceso, `OOMKilled`, y el contenedor se reinicia.",
            "**Sin requests**: el scheduler no sabe cuánto ocupa el Pod y sobrecarga nodos.",
          ],
        },
        {
          type: "p",
          text: "Una práctica muy extendida: fijar siempre la request de CPU y la de memoria, poner un límite de memoria igual a su request y **no poner límite de CPU** en servicios sensibles a la latencia, para que puedan aprovechar CPU ociosa sin throttling. Dimensiona con datos reales de uso (percentiles de Prometheus o recomendaciones del VPA), no a ojo.",
        },
        { type: "h2", text: "Clases de QoS" },
        {
          type: "list",
          items: [
            "**Guaranteed**: todos los contenedores tienen requests iguales a limits, tanto en CPU como en memoria. Son los últimos en ser desalojados.",
            "**Burstable**: al menos un contenedor tiene alguna request o limit, sin cumplir lo anterior.",
            "**BestEffort**: ningún contenedor define requests ni limits. Son los primeros en ser desalojados cuando el nodo se queda sin memoria.",
          ],
        },
        {
          type: "p",
          text: "Cuando un nodo sufre presión de memoria, el kubelet desaloja (evicts) Pods empezando por los BestEffort y por los Burstable que más exceden sus requests. Para cargas críticas como bases de datos, Guaranteed es la opción más predecible.",
        },
        { type: "h2", text: "Barreras a nivel de namespace" },
        {
          type: "p",
          text: "Un **LimitRange** define requests y limits por defecto, y mínimos y máximos por contenedor, para los Pods que no los especifican. Una **ResourceQuota** limita el total de CPU, memoria, Pods o volúmenes que puede consumir un namespace. Juntos evitan que un equipo, o un manifiesto olvidado, acapare el clúster.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `apiVersion: v1
kind: ResourceQuota
metadata:
  name: cuota-equipo
  namespace: tienda
spec:
  hard:
    requests.cpu: "8"
    requests.memory: 16Gi
    limits.memory: 24Gi
    pods: "60"`,
        },
      ],
      keyTakeaways: [
        "Readiness controla el tráfico; liveness reinicia; startup protege arranques lentos.",
        "La liveness nunca debe depender de servicios externos.",
        "El scheduler usa las requests; los limits los aplica el kernel.",
        "Exceder CPU provoca throttling; exceder memoria, OOMKilled.",
        "QoS Guaranteed, Burstable y BestEffort determinan el orden de desalojo.",
      ],
    },

    // ───────────────────────────── AVANZADO ─────────────────────────────
    {
      slug: "kubernetes-almacenamiento-y-statefulsets",
      title: "Almacenamiento persistente y StatefulSets",
      summary:
        "PersistentVolumes, PersistentVolumeClaims y StorageClasses con aprovisionamiento dinámico, y StatefulSets para cargas con identidad y datos propios.",
      skillId: "kubernetes",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Los Pods son desechables, pero los datos no. Kubernetes separa **quién necesita almacenamiento** de **cómo se proporciona** mediante tres objetos, y añade un controlador específico, el **StatefulSet**, para aplicaciones donde cada réplica tiene identidad y datos propios: bases de datos, colas, sistemas de consenso.",
        },
        { type: "h2", text: "PV, PVC y StorageClass" },
        {
          type: "list",
          items: [
            "**PersistentVolume (PV)**: un trozo de almacenamiento real (un disco EBS, un Persistent Disk, un volumen NFS) representado como objeto del clúster.",
            "**PersistentVolumeClaim (PVC)**: la petición de un Pod: «necesito 20 GiB, ReadWriteOnce, de clase rápida». Vive en un namespace.",
            "**StorageClass**: el tipo de almacenamiento y el driver **CSI** que lo crea bajo demanda. Con ella, crear un PVC aprovisiona automáticamente un PV: es el aprovisionamiento dinámico.",
          ],
        },
        {
          type: "code",
          lang: "yaml",
          code: `apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: ssd-retain
provisioner: ebs.csi.aws.com
parameters:
  type: gp3
reclaimPolicy: Retain
allowVolumeExpansion: true
volumeBindingMode: WaitForFirstConsumer
---
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: uploads
spec:
  storageClassName: ssd-retain
  accessModes: ["ReadWriteOnce"]
  resources:
    requests:
      storage: 20Gi`,
        },
        { type: "h2", text: "Decisiones que importan" },
        {
          type: "list",
          items: [
            "**accessModes**: `ReadWriteOnce` (un nodo), `ReadWriteOncePod` (un solo Pod), `ReadOnlyMany` y `ReadWriteMany` (varios nodos; requiere almacenamiento compartido como NFS o EFS). Los discos de bloque en la nube son casi siempre RWO.",
            "**reclaimPolicy**: con `Delete` (frecuente por defecto), borrar el PVC borra el disco y los datos. Para datos importantes usa `Retain`.",
            "**volumeBindingMode: WaitForFirstConsumer**: retrasa la creación del disco hasta saber en qué nodo y zona se programará el Pod. Sin esto, el disco puede crearse en una zona donde el Pod no puede ejecutarse.",
            "**allowVolumeExpansion**: permite ampliar un PVC editando su tamaño.",
            "**VolumeSnapshots**: copias instantáneas a través del driver CSI, útiles para backups y clonado.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un PersistentVolume no es un backup. Protege contra la muerte del Pod, no contra un `DROP TABLE`, un borrado accidental del namespace ni la corrupción de datos. Usa snapshots programados y herramientas como Velero, y prueba la restauración periódicamente.",
        },
        { type: "h2", text: "StatefulSets" },
        {
          type: "p",
          text: "Un Deployment trata sus Pods como intercambiables: nombres aleatorios, arranque en paralelo y, si usan un PVC, todos comparten el mismo. Un **StatefulSet** garantiza en cambio identidad estable: Pods con nombre ordinal (`db-0`, `db-1`, `db-2`), un nombre DNS fijo para cada uno a través de un Service headless y un PVC propio por réplica, creado a partir de `volumeClaimTemplates`, que se conserva aunque el Pod se reprograme en otro nodo.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `apiVersion: v1
kind: Service
metadata:
  name: db
spec:
  clusterIP: None          # headless: DNS por Pod
  selector: { app: db }
  ports: [{ port: 5432, name: pg }]
---
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: db
spec:
  serviceName: db
  replicas: 3
  selector:
    matchLabels: { app: db }
  template:
    metadata:
      labels: { app: db }
    spec:
      containers:
        - name: postgres
          image: postgres:17
          ports: [{ containerPort: 5432, name: pg }]
          volumeMounts:
            - name: data
              mountPath: /var/lib/postgresql/data
  volumeClaimTemplates:
    - metadata:
        name: data
      spec:
        accessModes: ["ReadWriteOnce"]
        storageClassName: ssd-retain
        resources:
          requests:
            storage: 50Gi`,
          caption: "Cada réplica obtiene su PVC: data-db-0, data-db-1, data-db-2.",
        },
        {
          type: "p",
          text: "Por defecto los Pods se crean en orden (`db-0` debe estar Ready antes de crear `db-1`) y se eliminan en orden inverso; `podManagementPolicy: Parallel` relaja esto cuando no hace falta. Las actualizaciones también van de mayor a menor ordinal, y `partition` permite actualizar solo algunas réplicas para probar una versión nueva. Al reducir réplicas o borrar el StatefulSet, los PVCs se conservan por defecto; `persistentVolumeClaimRetentionPolicy` permite cambiarlo.",
        },
        {
          type: "p",
          text: "Un detalle operativo importante: un disco RWO de la nube está ligado a una zona. Si el nodo donde corría `db-1` cae, su Pod solo puede reprogramarse en otro nodo de la **misma zona**. Asegúrate de tener capacidad en cada zona, o el Pod quedará Pending esperando a que vuelva su volumen.",
        },
        { type: "h2", text: "¿Bases de datos en Kubernetes?" },
        {
          type: "p",
          text: "Un StatefulSet te da identidad y almacenamiento, pero no sabe nada de replicación, failover ni backups de Postgres. Si vas a operar bases de datos en el clúster, usa un **operador** maduro (CloudNativePG, Percona, Strimzi para Kafka) que codifica ese conocimiento operativo. Y pregúntate si un servicio gestionado de tu nube no te resulta más barato en horas de guardia.",
        },
      ],
      keyTakeaways: [
        "Los PVC piden almacenamiento; las StorageClass lo aprovisionan dinámicamente vía CSI.",
        "Usa `reclaimPolicy: Retain` para datos importantes y `WaitForFirstConsumer` en clústeres multizona.",
        "Un volumen persistente no sustituye a los backups.",
        "Los StatefulSets dan nombres, DNS y PVC estables por réplica.",
        "Para bases de datos en el clúster, usa un operador maduro.",
      ],
    },
    {
      slug: "kubernetes-daemonsets-jobs-y-autoescalado",
      title: "DaemonSets, Jobs, CronJobs y autoescalado con HPA",
      summary:
        "Ejecuta agentes por nodo con DaemonSets, tareas finitas con Jobs y CronJobs, y escala réplicas automáticamente con el HorizontalPodAutoscaler.",
      skillId: "kubernetes",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "No todo es un servicio web con N réplicas. Algunos procesos deben correr una vez en **cada nodo**, otros deben ejecutarse **hasta terminar** y otros, **según un horario**. Y los servicios que sí son réplicas idénticas deberían ajustar su número a la demanda sin intervención humana. Esta lección cubre los controladores para cada caso.",
        },
        { type: "h2", text: "DaemonSet: un Pod por nodo" },
        {
          type: "p",
          text: "Un DaemonSet garantiza que haya una copia de un Pod en cada nodo (o en los que elijas con `nodeSelector` o afinidad). Al añadir un nodo, se crea automáticamente su Pod. Es el patrón de los agentes de infraestructura: recolectores de logs (Fluent Bit), métricas (node-exporter), plugins de red CNI o drivers de almacenamiento CSI. Suelen necesitar **tolerations** para correr también en nodos con taints, como los del control plane.",
        },
        {
          type: "p",
          text: "Los DaemonSets también se actualizan de forma gradual (`updateStrategy: RollingUpdate`, con `maxUnavailable` por defecto en 1). Como sus Pods suelen tener acceso privilegiado al nodo —rutas del host, la red del host—, revisa con especial cuidado qué imagen despliegas y con qué permisos: un DaemonSet comprometido está en todos tus nodos a la vez.",
        },
        { type: "h2", text: "Jobs y CronJobs" },
        {
          type: "code",
          lang: "yaml",
          code: `apiVersion: batch/v1
kind: CronJob
metadata:
  name: informe-diario
spec:
  schedule: "30 2 * * *"
  timeZone: "America/Mexico_City"
  concurrencyPolicy: Forbid          # no solapar ejecuciones
  startingDeadlineSeconds: 600
  successfulJobsHistoryLimit: 3
  failedJobsHistoryLimit: 3
  jobTemplate:
    spec:
      backoffLimit: 3                # reintentos antes de marcar Failed
      activeDeadlineSeconds: 1800    # tiempo máximo del Job
      ttlSecondsAfterFinished: 86400 # limpieza automática
      template:
        spec:
          restartPolicy: OnFailure
          containers:
            - name: informe
              image: ghcr.io/acme/informes:2.3.0
              args: ["--fecha", "ayer"]`,
        },
        {
          type: "list",
          items: [
            "Un **Job** crea Pods hasta que `completions` terminen con éxito, con hasta `parallelism` en paralelo. Los Jobs indexados (`completionMode: Indexed`) reparten trabajo por índice.",
            "`restartPolicy` debe ser `OnFailure` o `Never`; `Always` no está permitido en Jobs.",
            "Un **CronJob** crea Jobs según una expresión cron. `concurrencyPolicy` decide qué hacer si la ejecución anterior sigue corriendo: `Allow`, `Forbid` o `Replace`.",
            "Diseña las tareas para que sean **idempotentes**: un Job puede ejecutarse más de una vez por reintentos o por fallos de nodo.",
          ],
        },
        { type: "h2", text: "HorizontalPodAutoscaler" },
        {
          type: "p",
          text: "El **HPA** ajusta las réplicas de un Deployment o StatefulSet según métricas. Cada 15 segundos compara la métrica actual con el objetivo y calcula `réplicas deseadas = ceil(réplicas actuales × valor actual / objetivo)`. Para CPU y memoria necesita **metrics-server**, y el porcentaje de utilización se calcula **sobre las requests**: sin requests, el HPA no puede funcionar.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api
  minReplicas: 3
  maxReplicas: 30
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300
      policies:
        - type: Percent
          value: 50
          periodSeconds: 60`,
          caption: "Escala rápido hacia arriba y con prudencia hacia abajo para evitar oscilaciones.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "La CPU es un mal indicador para servicios limitados por I/O o colas. Escala por métricas de negocio —peticiones por segundo, mensajes pendientes en la cola— usando métricas personalizadas o externas, o con **KEDA**, que además permite escalar a cero.",
        },
        { type: "h2", text: "El resto del autoescalado" },
        {
          type: "list",
          items: [
            "**VPA** (Vertical Pod Autoscaler): recomienda o ajusta requests y limits. Úsalo en modo recomendación si ya usas HPA por CPU, para que no se pisen.",
            "**Cluster Autoscaler** o **Karpenter**: añaden nodos cuando hay Pods Pending por falta de recursos y eliminan los infrautilizados. El HPA crea Pods; estos crean las máquinas para alojarlos.",
            "**PodDisruptionBudget**: con `minAvailable` o `maxUnavailable`, evita que el escalado hacia abajo de nodos o un mantenimiento dejen tu servicio sin réplicas suficientes.",
          ],
        },
        {
          type: "p",
          text: "El escalado tiene inercia: un Pod nuevo tarda en programarse, descargar la imagen, arrancar y pasar la readiness, y un nodo nuevo puede tardar minutos. Mantén `minReplicas` con margen para picos repentinos, optimiza el tiempo de arranque y no esperes que el HPA salve un servicio de una subida de tráfico de diez veces en segundos.",
        },
      ],
      keyTakeaways: [
        "DaemonSet ejecuta un Pod por nodo, ideal para agentes de infraestructura.",
        "Jobs ejecutan tareas finitas con reintentos; CronJobs las programan. Hazlas idempotentes.",
        "El HPA calcula la utilización sobre las requests: sin requests no escala.",
        "Combina HPA con Cluster Autoscaler o Karpenter y con PodDisruptionBudgets.",
      ],
    },
    {
      slug: "kubernetes-helm-y-kustomize",
      title: "Empaquetar y parametrizar manifiestos: Helm y Kustomize",
      summary:
        "Gestiona manifiestos para varios entornos con Kustomize (bases y overlays) y con Helm (charts, values y releases), y cuándo conviene cada uno.",
      skillId: "kubernetes",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Cuando tienes la misma aplicación en desarrollo, staging y producción, copiar y pegar YAML con pequeñas diferencias termina en desastre: alguien cambia un archivo y olvida los otros dos. Dos herramientas dominan el ecosistema para evitarlo: **Kustomize**, que parchea YAML sin plantillas, y **Helm**, que genera YAML a partir de plantillas y gestiona releases.",
        },
        { type: "h2", text: "Kustomize: bases y overlays" },
        {
          type: "p",
          text: "Kustomize está integrado en kubectl (`kubectl apply -k`). Defines una **base** con los manifiestos comunes y **overlays** por entorno que aplican parches: cambiar réplicas, la etiqueta de la imagen, añadir labels o generar ConfigMaps. Todo sigue siendo YAML válido de Kubernetes, sin lenguaje de plantillas.",
        },
        {
          type: "p",
          text: "Los parches pueden ser **strategic merge** (un fragmento de YAML parcial que Kustomize fusiona con el recurso por nombre y tipo) o JSON 6902 (operaciones `add`, `replace` y `remove` sobre rutas concretas). El primero es más legible para cambios pequeños; el segundo es más preciso cuando necesitas modificar un elemento concreto de una lista.",
        },
        {
          type: "code",
          lang: "text",
          code: `k8s/
├── base/
│   ├── kustomization.yaml
│   ├── deployment.yaml
│   └── service.yaml
└── overlays/
    ├── staging/kustomization.yaml
    └── produccion/
        ├── kustomization.yaml
        └── replicas.yaml`,
        },
        {
          type: "code",
          lang: "yaml",
          code: `# overlays/produccion/kustomization.yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization
namespace: tienda-prod
resources:
  - ../../base
images:
  - name: ghcr.io/acme/api
    newTag: "1.5.0"
labels:
  - pairs:
      entorno: produccion
patches:
  - path: replicas.yaml
configMapGenerator:
  - name: api-config
    literals:
      - LOG_LEVEL=warn`,
          caption: "`kubectl kustomize overlays/produccion` muestra el resultado sin aplicarlo.",
        },
        { type: "h2", text: "Helm: charts, values y releases" },
        {
          type: "p",
          text: "Helm empaqueta una aplicación como un **chart**: plantillas con Go templates, un archivo `values.yaml` con los valores por defecto y metadatos en `Chart.yaml`. Al instalarlo con tus valores se crea una **release** versionada, con historial y rollback. Su gran fuerza es la distribución: casi todo el software de infraestructura (cert-manager, Prometheus, Argo CD, bases de datos) se publica como chart, hoy normalmente en registros OCI.",
        },
        {
          type: "p",
          text: "El precio de esa flexibilidad es la complejidad: un chart grande puede tener cientos de valores y plantillas difíciles de leer, donde un espacio de indentación mal puesto genera YAML inválido. Mantén tus charts pequeños, documenta cada valor en `values.yaml`, añade un `values.schema.json` para validar los tipos y prueba el renderizado en CI con distintos archivos de valores.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `# templates/deployment.yaml (fragmento)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ include "api.fullname" . }}
  labels:
    {{- include "api.labels" . | nindent 4 }}
spec:
  {{- if not .Values.autoscaling.enabled }}
  replicas: {{ .Values.replicaCount }}
  {{- end }}
  template:
    metadata:
      annotations:
        checksum/config: {{ include (print $.Template.BasePath "/configmap.yaml") . | sha256sum }}
    spec:
      containers:
        - name: api
          image: "{{ .Values.image.repository }}:{{ .Values.image.tag | default .Chart.AppVersion }}"
          resources:
            {{- toYaml .Values.resources | nindent 12 }}`,
        },
        {
          type: "code",
          lang: "bash",
          code: `helm upgrade --install api ./charts/api \\
  --namespace tienda --create-namespace \\
  -f values-produccion.yaml \\
  --set image.tag=1.5.0 \\
  --atomic --timeout 5m        # revierte automáticamente si falla

helm list -n tienda
helm history api -n tienda
helm rollback api 4 -n tienda
helm template api ./charts/api -f values-produccion.yaml   # renderizar sin instalar
helm lint ./charts/api`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Revisa siempre lo que vas a aplicar. `helm template` o el plugin `helm diff` muestran el YAML final; un values mal indentado o una plantilla con un condicional equivocado puede borrar recursos. Y fija la versión de los charts de terceros: `--version 1.16.2`, nunca la última sin más.",
        },
        { type: "h2", text: "¿Cuál elegir?" },
        {
          type: "list",
          items: [
            "**Kustomize** para tus propias aplicaciones con pocas variaciones entre entornos: sin plantillas, fácil de leer y revisar en un pull request.",
            "**Helm** para distribuir software a terceros o cuando necesitas lógica real (condicionales, bucles, muchos parámetros) y gestión de releases.",
            "**Ambos**: muchos equipos instalan charts de terceros con Helm y aplican sus personalizaciones con Kustomize; Argo CD y Flux soportan ambos de forma nativa.",
          ],
        },
        {
          type: "p",
          text: "Sea cual sea la herramienta, valida el resultado renderizado en CI: `kubeconform` comprueba el esquema de los manifiestos, y herramientas de políticas como Kyverno, OPA Gatekeeper o Conftest verifican reglas de tu organización (probes obligatorias, sin `latest`, sin contenedores privilegiados) antes de que lleguen al clúster.",
        },
      ],
      keyTakeaways: [
        "Kustomize parchea YAML con bases y overlays, sin plantillas.",
        "Helm genera YAML desde plantillas y gestiona releases con historial y rollback.",
        "Renderiza y revisa siempre el resultado antes de aplicar.",
        "Valida los manifiestos finales en CI con esquemas y políticas.",
      ],
    },

    // ───────────────────────────── EN PRODUCCIÓN ─────────────────────────────
    {
      slug: "kubernetes-seguridad-rbac-networkpolicies-y-pod-security",
      title: "Seguridad en Kubernetes: RBAC, NetworkPolicies y Pod Security",
      summary:
        "Protege tu clúster con RBAC de mínimo privilegio, NetworkPolicies de denegación por defecto, Pod Security Standards y un securityContext estricto.",
      skillId: "kubernetes",
      level: "avanzado",
      minutes: 24,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Un clúster recién creado es permisivo: cualquier Pod puede hablar con cualquier otro, los Pods montan un token de su ServiceAccount por defecto y nada impide ejecutar contenedores privilegiados. La seguridad en Kubernetes consiste en ir cerrando esas puertas en capas: **quién puede hacer qué en la API**, **quién puede hablar con quién en la red** y **qué puede hacer cada contenedor en su nodo**.",
        },
        { type: "h2", text: "RBAC: mínimo privilegio en la API" },
        {
          type: "p",
          text: "RBAC define permisos con cuatro objetos. Un **Role** (en un namespace) o un **ClusterRole** (en todo el clúster) lista reglas: grupos de API, recursos y verbos (`get`, `list`, `watch`, `create`, `update`, `patch`, `delete`). Un **RoleBinding** o **ClusterRoleBinding** asigna ese rol a usuarios, grupos o **ServiceAccounts**, que son las identidades de los Pods.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `apiVersion: v1
kind: ServiceAccount
metadata:
  name: lector-config
  namespace: tienda
automountServiceAccountToken: false
---
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: leer-configmaps
  namespace: tienda
rules:
  - apiGroups: [""]
    resources: ["configmaps"]
    verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: lector-config-leer-configmaps
  namespace: tienda
subjects:
  - kind: ServiceAccount
    name: lector-config
    namespace: tienda
roleRef:
  kind: Role
  name: leer-configmaps
  apiGroup: rbac.authorization.k8s.io`,
        },
        {
          type: "list",
          items: [
            "Evita comodines (`*`) en verbos y recursos, y los ClusterRoleBindings a `cluster-admin` salvo para administradores reales.",
            "Permisos peligrosos aunque parezcan inocentes: `create pods` (permite montar cualquier Secret), `get secrets`, `escalate`, `bind`, `impersonate` y `nodes/proxy`.",
            "Una ServiceAccount por aplicación, con `automountServiceAccountToken: false` si no habla con la API.",
            "Audita con `kubectl auth can-i --list --as=system:serviceaccount:tienda:lector-config`.",
          ],
        },
        { type: "h2", text: "NetworkPolicies: denegar por defecto" },
        {
          type: "p",
          text: "Sin políticas, la red de un clúster es plana. Una **NetworkPolicy** selecciona Pods por labels y, en cuanto un Pod queda seleccionado para un tipo de tráfico (`Ingress` o `Egress`), todo lo no permitido explícitamente se bloquea. Requieren un plugin CNI que las aplique (Calico, Cilium y la mayoría de los gestionados): con uno que no las soporte, se aceptan pero no hacen nada.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `# 1) Denegar todo el tráfico entrante en el namespace
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: denegar-ingress
  namespace: tienda
spec:
  podSelector: {}
  policyTypes: ["Ingress"]
---
# 2) Permitir solo frontend -> api en el puerto 8080
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: api-desde-frontend
  namespace: tienda
spec:
  podSelector:
    matchLabels: { app: api }
  policyTypes: ["Ingress"]
  ingress:
    - from:
        - podSelector:
            matchLabels: { app: frontend }
      ports:
        - protocol: TCP
          port: 8080`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si aplicas una política de egress por defecto, recuerda permitir el DNS (UDP y TCP 53 hacia kube-dns en kube-system). Olvidarlo rompe la resolución de nombres de todos los Pods del namespace y produce errores muy confusos.",
        },
        { type: "h2", text: "Pod Security Standards" },
        {
          type: "p",
          text: "El admission controller **Pod Security Admission** (que reemplazó a PodSecurityPolicy, eliminada en 1.25) aplica tres perfiles por namespace mediante labels: **privileged** (sin restricciones), **baseline** (impide escaladas conocidas como `privileged` o `hostPath`) y **restricted** (exige no root, sin escalada de privilegios, capabilities eliminadas y seccomp). Puedes usar el modo `warn` o `audit` antes de `enforce` para migrar sin romper nada.",
        },
        {
          type: "p",
          text: "Si los perfiles estándar se quedan cortos —exigir registros concretos, prohibir `latest`, obligar a definir requests—, añade un motor de políticas como **Kyverno** u **OPA Gatekeeper**, o usa las ValidatingAdmissionPolicies nativas basadas en CEL. Rechazar un manifiesto inseguro en la admisión es mucho más barato que detectarlo después en producción.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `apiVersion: v1
kind: Namespace
metadata:
  name: tienda
  labels:
    pod-security.kubernetes.io/enforce: restricted
    pod-security.kubernetes.io/warn: restricted`,
        },
        { type: "h2", text: "Un securityContext que cumple restricted" },
        {
          type: "code",
          lang: "yaml",
          code: `spec:
  automountServiceAccountToken: false
  securityContext:
    runAsNonRoot: true
    runAsUser: 10001
    runAsGroup: 10001
    fsGroup: 10001
    seccompProfile:
      type: RuntimeDefault
  containers:
    - name: api
      image: ghcr.io/acme/api@sha256:<digest>
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop: ["ALL"]
      volumeMounts:
        - { name: tmp, mountPath: /tmp }
  volumes:
    - name: tmp
      emptyDir: {}`,
        },
        {
          type: "p",
          text: "Completa el cuadro con medidas de cadena de suministro y plataforma: admite solo imágenes firmadas de tus registros (con Kyverno o Sigstore policy-controller), activa los logs de auditoría del API server, cifra los Secrets en reposo, mantén el clúster actualizado dentro de las versiones soportadas y vigila el comportamiento en ejecución con herramientas como Falco o Tetragon.",
        },
      ],
      keyTakeaways: [
        "RBAC con mínimo privilegio: Roles concretos, sin comodines, una ServiceAccount por app.",
        "Crear Pods equivale en la práctica a poder leer los Secrets del namespace.",
        "Empieza con NetworkPolicies de denegación por defecto y permite lo necesario, incluido el DNS.",
        "Aplica Pod Security Standards `restricted` y un securityContext estricto.",
      ],
    },
    {
      slug: "kubernetes-observabilidad-y-troubleshooting",
      title: "Observabilidad y troubleshooting con kubectl",
      summary:
        "Un método para diagnosticar Pending, CrashLoopBackOff, ImagePullBackOff y OOMKilled con kubectl, eventos, logs, kubectl debug, métricas y trazas.",
      skillId: "kubernetes",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "En Kubernetes los problemas rara vez se anuncian con un mensaje claro: un Pod que no arranca, un Service que no responde o latencias que aparecen solo a ciertas horas. Lo que distingue a un ingeniero con experiencia no es memorizar errores, sino seguir un **método** que va de lo general a lo concreto y saber qué señal mirar en cada paso.",
        },
        { type: "h2", text: "El método: de arriba abajo" },
        {
          type: "code",
          lang: "bash",
          code: `# 1. ¿Qué está mal? Estado general
kubectl get pods -n tienda -o wide
kubectl get deploy,rs,svc,ingress -n tienda

# 2. ¿Por qué? Eventos y condiciones
kubectl describe pod api-7c9f6d8b5-x2k4q -n tienda
kubectl events -n tienda --types=Warning

# 3. ¿Qué dice la aplicación?
kubectl logs deploy/api -n tienda --since=15m
kubectl logs api-7c9f6d8b5-x2k4q -n tienda --previous   # el intento que falló

# 4. ¿Qué consume?
kubectl top pods -n tienda --containers
kubectl top nodes`,
        },
        { type: "h2", text: "Los estados que verás una y otra vez" },
        {
          type: "list",
          items: [
            "**Pending**: el scheduler no encuentra nodo. `describe` muestra el motivo: CPU o memoria insuficientes para las requests, un `nodeSelector` o afinidad imposibles, taints sin toleration o un PVC sin enlazar.",
            "**ImagePullBackOff / ErrImagePull**: nombre o etiqueta incorrectos, registro privado sin `imagePullSecrets` o límites de descargas.",
            "**CrashLoopBackOff**: el contenedor arranca y muere una y otra vez. Mira `logs --previous` y el código de salida en `describe`: configuración ausente, migraciones fallidas, la app escucha en otro puerto o la liveness lo mata.",
            "**OOMKilled** (código 137): superó su límite de memoria. Revisa el uso real y la configuración del heap del runtime.",
            "**Running pero no Ready**: la readiness falla. El Pod no recibe tráfico; revisa el endpoint de salud y sus dependencias.",
            "**CreateContainerConfigError**: falta un ConfigMap o Secret referenciado, o una clave concreta dentro de él.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Cuando «el Service no responde», sigue la cadena: ¿hay EndpointSlices con IPs? Si no, el selector no coincide o no hay Pods Ready. Si sí, prueba el Pod directamente con `kubectl port-forward`. Si el Pod responde, el problema está en el Service, el Ingress o una NetworkPolicy.",
        },
        { type: "h2", text: "Entrar a depurar" },
        {
          type: "code",
          lang: "bash",
          code: `# Contenedor efímero con herramientas, compartiendo el namespace de procesos
kubectl debug -it api-7c9f6d8b5-x2k4q -n tienda \\
  --image=nicolaka/netshoot --target=api

# Copia del Pod con otro comando, para investigar un CrashLoop sin tocar el original
kubectl debug api-7c9f6d8b5-x2k4q -n tienda -it \\
  --copy-to=api-debug --container=api -- sh

# Depurar un nodo
kubectl debug node/worker-3 -it --image=busybox:1.37

# Probar red y DNS desde dentro del clúster
kubectl run tmp --rm -it --image=nicolaka/netshoot --restart=Never -- \\
  sh -c 'dig api.tienda.svc.cluster.local && curl -sv http://api.tienda/health'`,
        },
        {
          type: "p",
          text: "Los **contenedores efímeros** de `kubectl debug` son la respuesta a las imágenes distroless sin shell: añaden un contenedor temporal al Pod en marcha, con `--target` para ver los procesos del contenedor objetivo, sin reiniciarlo ni modificar su imagen. Para extraer información estructurada, `-o jsonpath` o `-o yaml` muestran el estado completo, por ejemplo `kubectl get pod X -o jsonpath='{.status.containerStatuses[*].lastState}'`.",
        },
        { type: "h2", text: "Observabilidad: más allá de kubectl" },
        {
          type: "p",
          text: "kubectl sirve para el momento del incidente, pero no para saber qué pasó ayer a las 3:00. Para eso necesitas los tres pilares, recogidos de forma centralizada:",
        },
        {
          type: "list",
          items: [
            "**Métricas**: Prometheus (o un servicio gestionado compatible) con kube-state-metrics y node-exporter, y paneles en Grafana. Alerta sobre síntomas visibles para el usuario —tasa de errores, latencia p99, saturación— y no sobre cada reinicio.",
            "**Logs**: la aplicación escribe JSON estructurado a stdout; un DaemonSet (Fluent Bit, Vector, el colector de OpenTelemetry) los envía a Loki, Elasticsearch o al servicio de tu nube. Los logs del nodo se rotan y se pierden si no los recoges.",
            "**Trazas**: instrumenta con OpenTelemetry para seguir una petición a través de varios servicios y encontrar dónde se va el tiempo.",
            "**Eventos**: los eventos de Kubernetes caducan en una hora por defecto; expórtalos si quieres conservar el historial de OOMs, desalojos y fallos de scheduling.",
          ],
        },
        { type: "h2", text: "Errores comunes en producción" },
        {
          type: "list",
          items: [
            "Pods sin requests que saturan nodos y provocan desalojos en cascada.",
            "Liveness probes demasiado agresivas que reinician Pods bajo carga.",
            "Throttling de CPU invisible por límites de CPU demasiado bajos: mira `container_cpu_cfs_throttled_periods_total`.",
            "Una única réplica, o todas en el mismo nodo o zona, sin PodDisruptionBudget.",
            "Imágenes con `latest` y `imagePullPolicy: IfNotPresent`: nodos distintos ejecutan versiones distintas.",
          ],
        },
        {
          type: "p",
          text: "Tras cada incidente, escribe un postmortem sin culpables y convierte lo aprendido en automatización: una alerta, una política de admisión o un test en el pipeline. Así, el mismo problema no vuelve a despertar a nadie.",
        },
      ],
      keyTakeaways: [
        "Sigue un método: get, describe y eventos, logs (también `--previous`) y métricas.",
        "Pending, ImagePullBackOff, CrashLoopBackOff y OOMKilled tienen causas típicas y diagnosticables.",
        "`kubectl debug` añade contenedores efímeros para depurar imágenes sin shell.",
        "Centraliza métricas, logs y trazas: kubectl no sirve para el pasado.",
      ],
    },
  ],
};

export default track;
