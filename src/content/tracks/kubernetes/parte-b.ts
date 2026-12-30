import type { Lesson } from "../../types";

/** Kubernetes (formato guiado): lecciones 9–16. Plan: docs/curriculum/kubernetes.md */
const lessons: Lesson[] = [
  {
    slug: "kubernetes-exponer-tu-app-ingress-y-gateway-api",
    title: "Abrir tu app a internet: Ingress y Gateway API",
    summary: "Cómo llega el tráfico de internet a tu app: LoadBalancer, el proxy de entrada, Ingress y Gateway API con rutas por dominio y por camino.",
    skillId: "kubernetes",
    level: "intermedio",
    minutes: 9,
    module: "Conectar y configurar",
    objective: "elegir cómo exponer una app HTTP y escribir una HTTPRoute que envíe `/api` a un Service y el resto a otro.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda tiene un frontend y una API, cada uno con su Service ClusterIP. Funcionan, pero solo desde dentro del clúster. Quieres que `tienda.example.com` muestre el frontend y que `tienda.example.com/api` llegue a la API, con HTTPS. ¿Cómo entra ese tráfico?",
      },
      { type: "h2", text: "La puerta más simple: un balanceador por Service" },
      {
        type: "term",
        term: "LoadBalancer",
        definition: "un tipo de Service que le pide a tu nube un balanceador de carga (un servicio que reparte el tráfico entre varias máquinas) con IP pública, apuntando a ese Service. Fácil, pero cada uno se paga aparte.",
      },
      {
        type: "compare",
        caption: "Las tres formas de dejar entrar tráfico de afuera",
        columns: ["Cómo funciona", "Cuándo usarla"],
        rows: [
          { label: "NodePort", values: ["Abre un puerto alto (30000–32767) en cada nodo", "Laboratorios y pruebas; casi nunca en producción"] },
          { label: "LoadBalancer", values: ["Un balanceador de la nube por cada Service", "Tráfico que no es HTTP, o un solo servicio"] },
          { label: "Proxy de entrada", values: ["Un único punto de entrada que reparte por dominio y camino", "Lo habitual para apps web y APIs"] },
        ],
      },
      {
        type: "p",
        text: "Con diez servicios, diez balanceadores salen caros y no te dejan decir «este dominio va acá, este camino va allá». La solución es poner un solo **proxy** en la entrada: recibe todo el tráfico HTTP, maneja HTTPS y lo reparte a los Services según reglas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es la recepción de un edificio de oficinas. Hay una sola puerta a la calle. La recepcionista mira a quién buscas («Contabilidad, piso 3») y te manda al lugar correcto. Cada oficina no necesita su propia puerta a la calle.",
      },
      {
        type: "check",
        question: "Tienes 8 microservicios HTTP que deben verse desde internet, todos bajo el mismo dominio. ¿Qué conviene?",
        options: [
          "8 Services de tipo LoadBalancer, uno por microservicio, cada uno con su IP.",
          "Un proxy de entrada con reglas por camino, y Services ClusterIP detrás.",
          "8 NodePort y que los clientes usen el puerto de cada uno.",
        ],
        answer: 1,
        explanation: "Un único punto de entrada comparte un solo balanceador, maneja HTTPS en un lugar y enruta por camino. Los Services internos siguen siendo ClusterIP.",
      },
      { type: "h2", text: "Ingress: la API veterana" },
      {
        type: "term",
        term: "Ingress",
        definition: "un objeto con reglas del tipo «este dominio y camino van a este Service». No hace nada solo: necesita un controlador instalado que lo lea y configure el proxy.",
      },
      {
        type: "p",
        text: "Ingress existe hace muchos años y lo vas a encontrar en muchos clústeres. Su problema es que define muy poco: timeouts, reescrituras o repartos de tráfico se configuran con annotations distintas en cada controlador, que no sirven si cambias de controlador.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El controlador comunitario ingress-nginx, uno de los más usados, fue retirado: su mantenimiento terminó en marzo de 2026 y ya no recibe parches de seguridad. Si un clúster lo usa, hay que migrarlo. La API Ingress sigue existiendo, pero está congelada: no recibe funciones nuevas.",
      },
      { type: "h2", text: "Gateway API: la forma actual" },
      {
        type: "term",
        term: "Gateway API",
        definition: "el conjunto de objetos estándar que reemplaza a Ingress. Separa la puerta de entrada (Gateway) de las reglas de cada app (rutas) y trae en su especificación lo que antes requería annotations.",
      },
      {
        type: "diagram",
        caption: "Cada objeto de Gateway API lo maneja un rol distinto: la plataforma pone la puerta y cada equipo escribe sus rutas.",
        layout: "flow",
        nodes: [
          { label: "GatewayClass", sub: "qué software (Envoy, Cilium…)" },
          { label: "Gateway", sub: "la puerta: puerto 443 y certificado" },
          { label: "HTTPRoute", sub: "reglas de tu app", highlight: true },
          { label: "Services", sub: "ClusterIP de siempre" },
        ],
      },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
  name: tienda
  namespace: tienda
spec:
  parentRefs:
    - { name: publico, namespace: infra }   # el Gateway compartido
  hostnames: ["tienda.example.com"]
  rules:
    - matches: [{ path: { type: PathPrefix, value: /api } }]
      backendRefs: [{ name: api, port: 80 }]
    - backendRefs: [{ name: web, port: 80 }]  # todo lo demás`,
      },
      {
        type: "p",
        text: "`parentRefs` dice a qué puerta se engancha la ruta: un Gateway llamado `publico` que administra el equipo de plataforma en el namespace `infra`. La primera regla manda `/api` y todo lo que empiece así al Service `api`. La segunda no tiene condición, así que atrapa el resto y lo manda a `web`.",
      },
      {
        type: "p",
        text: "En `backendRefs` también puedes poner pesos, por ejemplo 90 a la versión actual y 10 a la nueva, para probar una versión con poca gente antes de pasar a todos. El certificado de HTTPS lo pone el Gateway, y suele emitirlo y renovarlo **cert-manager**, una herramienta que pide certificados gratuitos a Let's Encrypt y los renueva antes de que venzan.",
      },
      {
        type: "try",
        prompt: "Agrega a la HTTPRoute una regla para que `/admin` vaya al Service `backoffice` en el puerto 8080. ¿Dónde la pondrías?",
        answer: "Una regla nueva con `matches: [{ path: { type: PathPrefix, value: /admin } }]` y `backendRefs: [{ name: backoffice, port: 8080 }]`. Ponla antes de la regla sin condición para que sea fácil de leer; Gateway API igual prioriza la coincidencia más específica.",
      },
      {
        type: "check",
        question: "Arrancas un proyecto nuevo en 2026 y necesitas exponer varias APIs con HTTPS. ¿Qué eliges?",
        options: [
          "Ingress con el controlador ingress-nginx, porque es el más conocido y tiene más ejemplos.",
          "Una implementación de Gateway API, con un Gateway compartido y una HTTPRoute por app.",
          "Un LoadBalancer por API y HTTPS dentro de cada app.",
        ],
        answer: 1,
        explanation: "Gateway API es el estándar actual, más expresivo y portable. ingress-nginx ya no recibe mantenimiento, y un balanceador por API es caro y duplica el manejo de certificados.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya recibe tráfico de internet. Pero su configuración (URLs, niveles de log, claves) todavía está metida en la imagen o en el manifiesto. La próxima lección la saca afuera con ConfigMaps.",
      },
    ],
    keyTakeaways: [
      "NodePort es para pruebas y LoadBalancer crea un balanceador pago por Service.",
      "Para HTTP se usa un único proxy de entrada que reparte por dominio y camino.",
      "Ingress necesita un controlador y depende de annotations; ingress-nginx fue retirado.",
      "Gateway API separa la puerta (Gateway) de las reglas de cada app (HTTPRoute).",
    ],
  },
  {
    slug: "kubernetes-configmaps-configuracion-fuera-de-la-imagen",
    title: "ConfigMaps: la configuración fuera de la imagen",
    summary: "Separa la configuración del código con ConfigMaps: variables de entorno, archivos montados y cómo aplicar un cambio de configuración.",
    skillId: "kubernetes",
    level: "intermedio",
    minutes: 8,
    module: "Conectar y configurar",
    objective: "crear un ConfigMap, pasarlo a tu app como variables o como archivo y hacer que un cambio llegue a los Pods.",
    blocks: [
      {
        type: "p",
        text: "Tu API usa `LOG_LEVEL=debug` en desarrollo y `LOG_LEVEL=warn` en producción. Si ese valor está dentro de la imagen, necesitas una imagen distinta por entorno, y probarías en staging algo diferente a lo que corre en producción. Lo correcto es una sola imagen y la configuración por fuera.",
      },
      {
        type: "term",
        term: "ConfigMap",
        definition: "un objeto que guarda configuración no sensible en pares «clave: valor» o como archivos, para que tus Pods la lean sin meterla en la imagen.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La imagen es como un electrodoméstico y el ConfigMap, su panel de ajustes. El mismo microondas sirve en cualquier cocina; lo que cambia es cómo lo programas. No fabricas un microondas nuevo para calentar a otra potencia.",
      },
      { type: "h2", text: "Crear un ConfigMap" },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: v1
kind: ConfigMap
metadata:
  name: api-config
data:
  LOG_LEVEL: warn
  FEATURE_CHECKOUT_V2: "true"   # los valores siempre son texto
  app.yaml: |                   # una clave puede ser un archivo entero
    cache:
      ttlSeconds: 300`,
      },
      {
        type: "p",
        text: "En `data` todo es texto. Por eso `\"true\"` va entre comillas: sin ellas, YAML lo lee como booleano y Kubernetes rechaza el objeto. El símbolo `|` permite guardar un archivo de varias líneas como valor de una clave.",
      },
      {
        type: "check",
        question: "Escribes `PUERTO: 8080` (sin comillas) dentro de `data` de un ConfigMap y lo aplicas. ¿Qué pasa?",
        options: [
          "Funciona y la app recibe el número 8080, porque YAML conserva el tipo del valor.",
          "Kubernetes lo rechaza, porque en `data` los valores deben ser texto: hay que escribir `\"8080\"`.",
          "Se guarda vacío, porque Kubernetes descarta en silencio los valores de `data` que no son texto.",
        ],
        answer: 1,
        explanation: "YAML interpreta `8080` como número, y los valores de un ConfigMap tienen que ser strings. Con comillas queda resuelto, y tu app lo recibe como texto igual que cualquier variable de entorno.",
      },
      { type: "h2", text: "Dos formas de dárselo a tu app" },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "un valor con nombre que el sistema le pasa a un programa al arrancar, como `LOG_LEVEL=warn`. Casi todos los lenguajes las leen fácil.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `    spec:
      containers:
        - name: api
          image: ghcr.io/acme/api:1.4.2
          envFrom:
            - configMapRef: { name: api-config }   # cada clave, una variable
          volumeMounts:
            - { name: config, mountPath: /etc/api, readOnly: true }
      volumes:
        - name: config
          configMap: { name: api-config }          # cada clave, un archivo`,
        caption: "Fragmento de la plantilla de Pod de un Deployment.",
      },
      {
        type: "compare",
        caption: "Variables de entorno frente a archivos montados",
        columns: ["Variables de entorno", "Archivos (volumen)"],
        rows: [
          { label: "Cómo se leen", values: ["Como `LOG_LEVEL` en el proceso", "Como `/etc/api/app.yaml`"] },
          { label: "Si cambias el ConfigMap", values: ["Nada cambia hasta reiniciar el Pod", "El archivo se actualiza solo, con un retraso de hasta un minuto aprox."] },
          { label: "Mejor para", values: ["Valores sueltos y simples", "Archivos de configuración completos"] },
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Que el archivo se actualice no significa que tu app lo relea: eso depende de tu código. Y si montas una sola clave con `subPath`, ese archivo nunca se actualiza.",
      },
      { type: "h2", text: "Cómo hacer que el cambio llegue" },
      {
        type: "p",
        text: "Cambiaste `LOG_LEVEL` y aplicaste el ConfigMap. Los Pods que ya corren siguen con el valor viejo. Para que tomen el nuevo, `kubectl rollout restart deployment/api` recrea los Pods de forma gradual, sin corte.",
      },
      {
        type: "p",
        text: "Los equipos suelen ir un paso más allá: le ponen al ConfigMap un nombre con un sufijo que depende de su contenido, como `api-config-7f9k2`. Cada cambio crea un ConfigMap nuevo, el Deployment cambia y hay un rollout normal, que se puede deshacer. Kustomize y Helm lo hacen solos, como verás después.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si un Pod pide un ConfigMap o una clave que no existe, el contenedor no arranca y queda en `CreateContainerConfigError`. Un error de tipeo en el nombre se descubre recién al desplegar, así que revisa los nombres con cuidado.",
      },
      {
        type: "try",
        prompt: "Tienes un ConfigMap con `LOG_LEVEL: info` cargado con `envFrom`. Lo cambias a `debug` y aplicas. Entras al Pod con `kubectl exec deploy/api -- env | grep LOG_LEVEL`. ¿Qué ves y qué haces?",
        answer: "Sigues viendo `info`: las variables se leen al arrancar el contenedor. Ejecuta `kubectl rollout restart deployment/api` y, cuando terminen los Pods nuevos, verás `debug`.",
      },
      {
        type: "check",
        question: "¿Cuál de estos valores NO debería ir en un ConfigMap?",
        options: ["El nivel de log.", "La URL pública del frontend.", "La contraseña de la base de datos.", "El tiempo de caché de las respuestas, en segundos."],
        answer: 2,
        explanation: "Cualquiera con acceso de lectura al namespace puede ver un ConfigMap tal cual. Los datos sensibles van en un Secret, con más cuidados, como verás en la próxima lección.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las contraseñas y claves de APIs necesitan otro trato. En la próxima lección vas a usar Secrets y a entender qué protegen de verdad y qué no.",
      },
    ],
    keyTakeaways: [
      "Una sola imagen para todos los entornos; la configuración va en un ConfigMap.",
      "Los valores de `data` son texto: pon comillas a números y booleanos.",
      "Las variables se leen al arrancar; los archivos montados se actualizan solos.",
      "Para aplicar un cambio, recrea los Pods con `rollout restart` o usa nombres con sufijo.",
    ],
  },
  {
    slug: "kubernetes-secrets-datos-sensibles",
    title: "Secrets: contraseñas y claves",
    summary: "Guarda contraseñas y claves en Secrets, entiende por qué base64 no es cifrado y cómo los equipos protegen y sincronizan sus secretos.",
    skillId: "kubernetes",
    level: "intermedio",
    minutes: 8,
    module: "Conectar y configurar",
    objective: "pasar una contraseña a tu app con un Secret y explicar qué medidas lo protegen de verdad.",
    blocks: [
      {
        type: "p",
        text: "Tu API necesita la contraseña de la base de datos y la clave de la pasarela de pagos. Si las pones en un ConfigMap o, peor, en el manifiesto que subes a Git, cualquiera que lea el repositorio puede vaciar tu base de datos o cobrar a tu nombre.",
      },
      {
        type: "term",
        term: "Secret",
        definition: "un objeto parecido a un ConfigMap, pensado para datos sensibles como contraseñas, tokens y certificados, con permisos y manejo más cuidadosos.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: v1
kind: Secret
metadata:
  name: api-secrets
type: Opaque
stringData:                  # lo escribes en texto plano...
  DATABASE_URL: postgres://app:CAMBIAR@db:5432/app
# ...y Kubernetes lo guarda en base64 dentro de "data"`,
        caption: "Este archivo es para practicar en local: un Secret con valores reales nunca va a Git.",
      },
      { type: "h2", text: "Base64 no es cifrado" },
      {
        type: "term",
        term: "Base64",
        definition: "una forma de escribir cualquier dato usando solo letras y números. Sirve para transportar datos, no para ocultarlos: cualquiera lo decodifica en un segundo.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# Cualquiera con permiso de lectura puede ver el valor
kubectl get secret api-secrets -o jsonpath='{.data.DATABASE_URL}' | base64 -d`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Base64 es como escribir una nota en letra cursiva: parece distinta, pero cualquiera que sepa leer la entiende. La protección real no está en la letra, sino en quién tiene la llave del cajón donde guardas la nota.",
      },
      {
        type: "check",
        question: "Un compañero sube a Git un Secret con la clave de producción y dice: «no pasa nada, está en base64». ¿Qué le respondes?",
        options: [
          "Tiene razón: base64 cifra el contenido y solo el clúster tiene la clave para leerlo.",
          "La clave quedó expuesta: base64 se decodifica con un comando. Hay que rotarla y sacarla del repositorio.",
          "Solo es un problema si el repositorio es público; en uno privado la clave está a salvo.",
        ],
        answer: 1,
        explanation: "Base64 no protege nada. Un secreto que pasó por Git hay que darlo por filtrado: se rota (se cambia por uno nuevo) aunque el repositorio sea privado, porque queda en el historial.",
      },
      { type: "h2", text: "Usarlo en tu app" },
      {
        type: "code",
        lang: "yaml",
        code: `      containers:
        - name: api
          image: ghcr.io/acme/api:1.4.2
          env:
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef: { name: api-secrets, key: DATABASE_URL }`,
        caption: "Fragmento de la plantilla de Pod. También puedes montar el Secret como archivos, igual que un ConfigMap.",
      },
      {
        type: "p",
        text: "Montarlo como archivo es un poco más seguro: los archivos viven en memoria, no en disco, y el valor no aparece si alguien vuelca las variables de entorno en un log de errores. Las variables son más simples. Ambas opciones son comunes.",
      },
      { type: "h2", text: "Lo que protege de verdad" },
      {
        type: "list",
        items: [
          "**Permisos**: limita quién puede leer Secrets en cada namespace. Lo verás en la lección de RBAC.",
          "**Cifrado en reposo**: que etcd guarde los Secrets cifrados. En la nube se activa con el servicio de claves del proveedor (KMS).",
          "**Nada en Git**: los valores reales viven en un gestor de secretos, no en el repositorio.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Quien puede crear Pods en un namespace puede leer todos sus Secrets: basta con crear un Pod que los monte. Dar permiso para crear Pods es, en la práctica, dar permiso para ver los secretos.",
      },
      {
        type: "p",
        text: "En equipos reales los secretos viven en un gestor como AWS Secrets Manager, Google Secret Manager, Azure Key Vault o Vault. **External Secrets Operator** los copia al clúster como Secrets. Si trabajas con GitOps, **Sealed Secrets** o **SOPS** cifran el archivo para que sí pueda ir a Git. Y para hablar con la nube, mejor una identidad del Pod (como IRSA o Workload Identity) que una clave guardada.",
      },
      {
        type: "try",
        prompt: "Crea el Secret de ejemplo en tu clúster local y léelo con el comando de `jsonpath` y `base64 -d`. Después piensa: ¿qué tres personas o programas de tu equipo deberían poder hacer lo mismo en producción?",
        answer: "En local verás la URL completa. En producción, idealmente nadie la lee a mano: la app la recibe y un operador como External Secrets la sincroniza. Las personas, solo con un permiso de emergencia que queda registrado.",
      },
      {
        type: "check",
        question: "¿Cuál es la mejor forma de que el clúster de producción tenga la clave de la pasarela de pagos?",
        options: [
          "Un manifiesto de Secret con el valor, guardado en el repositorio privado junto al resto de los manifiestos.",
          "Guardarla en un gestor de secretos y sincronizarla al clúster con External Secrets Operator.",
          "Ponerla en un ConfigMap con un nombre poco obvio, para que nadie sepa qué contiene.",
        ],
        answer: 1,
        explanation: "El gestor de secretos controla el acceso, registra quién la usa y permite rotarla. El operador la entrega al clúster sin que el valor pase por Git.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app ya está conectada y configurada. El siguiente módulo trata de que se mantenga sana: cómo sabe Kubernetes si tu app está viva y lista para recibir tráfico.",
      },
    ],
    keyTakeaways: [
      "Los Secrets guardan datos sensibles, pero base64 no los cifra.",
      "Pásalos como variable con `secretKeyRef` o montados como archivos.",
      "Lo que protege es el permiso de lectura, el cifrado en reposo y no subir valores a Git.",
      "En equipos reales, un gestor de secretos y External Secrets Operator los entregan al clúster.",
    ],
    practice: ["kubernetes-configmap-y-secret"],
  },

  // ───────────────────────────── Apps sanas y estables ─────────────────────────────
  {
    slug: "kubernetes-probes-de-salud",
    title: "Probes: ¿tu app está viva y lista?",
    summary: "Configura readiness, liveness y startup probes para que Kubernetes envíe tráfico solo a Pods listos y reinicie solo los que están trabados.",
    skillId: "kubernetes",
    level: "intermedio",
    minutes: 8,
    module: "Apps sanas y estables",
    objective: "configurar las tres probes de un contenedor y evitar el error que convierte una falla pequeña en una caída total.",
    blocks: [
      {
        type: "p",
        text: "Tu API tarda 20 segundos en arrancar porque carga un catálogo en memoria. Para Kubernetes, el contenedor arrancó y el Pod está listo, así que le manda clientes de inmediato. Durante 20 segundos esos clientes reciben errores. Kubernetes no lo sabía porque nadie se lo dijo.",
      },
      {
        type: "term",
        term: "Probe",
        definition: "una revisión que el kubelet le hace a tu contenedor cada pocos segundos, por ejemplo pedir `/ready` por HTTP, para saber cómo está.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante. «¿El cocinero está consciente?» es una pregunta; «¿la cocina puede tomar pedidos?» es otra. Si falta gas, no echas al cocinero: dejas de tomar pedidos un rato. Si el cocinero se desmayó, necesitas otro. Kubernetes hace esas dos preguntas por separado.",
      },
      { type: "h2", text: "Tres preguntas distintas" },
      {
        type: "compare",
        caption: "Qué pregunta cada probe y qué hace Kubernetes si falla",
        columns: ["Pregunta", "Si falla"],
        rows: [
          { label: "readinessProbe", values: ["¿Puede recibir tráfico ahora?", "Lo saca del Service; no lo reinicia"] },
          { label: "livenessProbe", values: ["¿Está trabado sin remedio?", "Reinicia el contenedor"] },
          { label: "startupProbe", values: ["¿Terminó de arrancar?", "Sigue esperando; las otras dos no corren todavía"] },
        ],
      },
      {
        type: "code",
        lang: "yaml",
        code: `        ports:
          - { name: http, containerPort: 8080 }
        startupProbe:                  # hasta 24 × 5 s = 120 s para arrancar
          httpGet: { path: /healthz, port: http }
          periodSeconds: 5
          failureThreshold: 24
        readinessProbe:
          httpGet: { path: /ready, port: http }
          periodSeconds: 5
        livenessProbe:
          httpGet: { path: /healthz, port: http }
          periodSeconds: 10
          timeoutSeconds: 2`,
        caption: "Fragmento de un contenedor. Tu app expone `/healthz` y `/ready`.",
      },
      {
        type: "p",
        text: "`periodSeconds` es cada cuánto pregunta y `failureThreshold`, cuántos fallos seguidos tolera (3 por defecto). Además de `httpGet`, una probe puede abrir una conexión (`tcpSocket`), usar `grpc` o ejecutar un comando (`exec`). `timeoutSeconds` es 1 segundo por defecto: bajo carga, un endpoint lento puede fallar sin que la app esté mal.",
      },
      {
        type: "check",
        question: "Tu API está sobrecargada y responde lento. Quieres que deje de recibir clientes nuevos un rato, sin reiniciarla. ¿Qué probe usas para eso?",
        options: ["livenessProbe", "readinessProbe", "startupProbe"],
        answer: 1,
        explanation: "La readiness saca al Pod del Service mientras falla y lo devuelve cuando se recupera. La liveness lo reiniciaría, perdiendo lo que estaba haciendo.",
      },
      { type: "h2", text: "El error que tumba todo" },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca hagas que la liveness revise la base de datos u otro servicio externo. Si la base tiene un problema, todos tus Pods fallan la liveness a la vez y Kubernetes los reinicia en bucle. Una lentitud de la base se convierte en una caída total de tu API.",
      },
      {
        type: "p",
        text: "La regla práctica: `/healthz` (liveness) responde «sí» si el proceso puede contestar, sin consultar a nadie más. `/ready` (readiness) puede revisar lo que tu app necesita para atender, pero con cuidado: si todos los Pods dejan de estar listos a la vez, el Service queda sin nadie.",
      },
      {
        type: "list",
        items: [
          "Mantén los endpoints de salud rápidos y baratos.",
          "Usa startupProbe para apps lentas en arrancar, en lugar de esperar mucho en la liveness.",
          "Prueba qué pasa con tu app bajo carga antes de ajustar los tiempos.",
        ],
      },
      {
        type: "try",
        prompt: "Escribe qué debería revisar `/healthz` y qué `/ready` para una API de pedidos que usa una base de datos y una caché.",
        answer: "`/healthz`: solo que el proceso responde (devuelve 200 sin consultar nada). `/ready`: que terminó de arrancar y que tiene conexión a la base de datos, de la que depende para atender. La caché, si la app puede funcionar sin ella aunque sea más lenta, mejor no incluirla.",
      },
      {
        type: "check",
        question: "Después de un deploy, los Pods se reinician cada 30 segundos con el motivo «Liveness probe failed». La app tarda unos 45 segundos en arrancar. ¿Qué arreglo es el mejor?",
        options: [
          "Quitar todas las probes, para que Kubernetes deje de reiniciar los Pods durante el arranque.",
          "Agregar una startupProbe que dé tiempo suficiente al arranque, y dejar la liveness como está.",
          "Subir `replicas` para que haya más Pods y alguno llegue a arrancar antes de los 30 segundos.",
        ],
        answer: 1,
        explanation: "La liveness mata al Pod antes de que termine de arrancar. La startupProbe frena a la liveness hasta que la app esté arriba. Sacar las probes esconde el problema y más réplicas fallarían igual.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Kubernetes ya sabe si tu app está bien. Ahora tiene que saber cuánto necesita de CPU y memoria, para ubicarla en un nodo con espacio y no dejar que acapare todo.",
      },
    ],
    keyTakeaways: [
      "readiness decide si el Pod recibe tráfico; liveness decide si se reinicia.",
      "startupProbe protege a las apps lentas en arrancar.",
      "La liveness nunca debe depender de la base de datos ni de otros servicios.",
      "Endpoints de salud rápidos y `timeoutSeconds` ajustado evitan falsos fallos.",
    ],
  },
  {
    slug: "kubernetes-requests-limits-y-qos",
    title: "Requests, limits y clases de QoS",
    summary: "Dile a Kubernetes cuánta CPU y memoria usa tu app: requests para ubicarla, limits como techo, OOMKilled, throttling y cuotas por namespace.",
    skillId: "kubernetes",
    level: "intermedio",
    minutes: 9,
    module: "Apps sanas y estables",
    objective: "definir requests y limits para un contenedor y diagnosticar un OOMKilled o una app lenta por falta de CPU.",
    blocks: [
      {
        type: "p",
        text: "Un nodo tiene 4 núcleos de CPU y 16 GB de memoria. Kubernetes le pone 15 Pods porque «parecían chicos». Uno de ellos empieza a usar 10 GB y los demás se quedan sin memoria. ¿Cómo iba a saber Kubernetes cuánto ocupaba cada uno? Tienes que decírselo.",
      },
      {
        type: "term",
        term: "Request",
        definition: "la cantidad de CPU y memoria que tu contenedor tiene reservada. El scheduler solo lo pone en un nodo donde esa reserva entra.",
      },
      {
        type: "term",
        term: "Limit",
        definition: "el techo de CPU o memoria que el contenedor no puede pasar. Lo hace cumplir el sistema operativo del nodo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como reservar mesa en un restaurante. La request es la reserva: «somos 4», y el local te asegura ese lugar. El limit es la regla de la casa: «máximo 6 por mesa». Si llegas con 8, no entran. Donde la analogía se rompe: si el local está vacío, en Kubernetes puedes usar más que tu reserva, hasta el limit.",
      },
      { type: "h2", text: "Cómo se escriben" },
      {
        type: "code",
        lang: "yaml",
        code: `        resources:
          requests:
            cpu: 250m        # un cuarto de núcleo
            memory: 256Mi    # 256 mebibytes
          limits:
            memory: 256Mi    # mismo valor que la request
            # sin límite de CPU: puede usar la que sobre`,
        caption: "Fragmento de un contenedor dentro de la plantilla del Pod.",
      },
      {
        type: "p",
        text: "La CPU se mide en núcleos: `1` es un núcleo entero y `250m` (milinúcleos) es un cuarto. La memoria se mide en bytes: `Mi` y `Gi` son mebibytes y gibibytes, unidades parecidas a MB y GB. Ojo con la `M` sola: `256M` es otra unidad, y `256m` de memoria sería un error grave.",
      },
      { type: "h2", text: "Qué pasa cuando te pasas" },
      {
        type: "compare",
        caption: "Pasarse de CPU y pasarse de memoria no tienen el mismo efecto",
        columns: ["Qué le pasa al contenedor", "Cómo lo notas"],
        rows: [
          { label: "Pasa el límite de CPU", values: ["Lo frenan: recibe menos tiempo de CPU (throttling)", "La app va lenta, pero no se cae"] },
          { label: "Pasa el límite de memoria", values: ["El sistema mata el proceso", "Estado `OOMKilled`, código 137 y reinicio"] },
          { label: "Sin requests", values: ["El scheduler no sabe cuánto ocupa", "Nodos saturados y Pods desalojados"] },
        ],
      },
      {
        type: "check",
        question: "Tu API se reinicia varias veces al día y `kubectl describe pod` muestra «Last State: Terminated, Reason: OOMKilled». ¿Qué está pasando?",
        options: [
          "Le falta CPU, y cuando un contenedor se queda sin CPU Kubernetes lo mata y lo vuelve a arrancar.",
          "Superó su límite de memoria y el kernel la mató: mide cuánta usa y sube el límite o arregla la fuga.",
          "La liveness probe está mal configurada y Kubernetes reinicia la API aunque esté sana.",
        ],
        answer: 1,
        explanation: "OOM significa «sin memoria». El arreglo es medir el uso real: si es normal, sube request y limit; si crece sin parar, hay una fuga en tu código.",
      },
      {
        type: "p",
        text: "Una práctica muy extendida: siempre requests de CPU y memoria, límite de memoria igual a su request y **sin límite de CPU** en apps sensibles a la latencia, para que usen la CPU que sobra sin ser frenadas. Los valores se eligen mirando el uso real en tus métricas, no a ojo.",
      },
      { type: "h2", text: "Clases de QoS: quién se va primero" },
      {
        type: "term",
        term: "QoS (calidad de servicio)",
        definition: "la categoría que Kubernetes le asigna a cada Pod según sus requests y limits. Decide a quién desaloja (saca del nodo) primero si el nodo se queda sin memoria.",
      },
      {
        type: "list",
        items: [
          "**Guaranteed**: requests iguales a limits en CPU y memoria, en todos los contenedores. Los últimos en irse.",
          "**Burstable**: tiene alguna request o limit, sin cumplir lo anterior. Es lo más común.",
          "**BestEffort**: sin requests ni limits. Los primeros en ser desalojados.",
        ],
      },
      {
        type: "p",
        text: "Para que un equipo no acapare el clúster, se ponen reglas por namespace. Una **ResourceQuota** limita el total que puede usar el namespace. Un **LimitRange** pone valores por defecto a los contenedores que no los declaran.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: v1
kind: ResourceQuota
metadata:
  name: cuota-tienda
  namespace: tienda
spec:
  hard:
    requests.cpu: "8"
    requests.memory: 16Gi
    pods: "60"`,
      },
      {
        type: "try",
        prompt: "Tu API usa normalmente 180Mi de memoria y en picos llega a 300Mi. Su CPU ronda 0,2 núcleos. Propón requests y limits.",
        answer: "Por ejemplo: `requests: { cpu: 250m, memory: 384Mi }` y `limits: { memory: 384Mi }`, sin límite de CPU. La memoria cubre el pico con margen y queda igual en request y limit; la CPU reserva un poco más del uso habitual. Después ajustas con métricas reales.",
      },
      {
        type: "check",
        question: "Los usuarios notan lentitud en horas pico, pero los Pods nunca se reinician. El contenedor tiene `limits.cpu: 200m`. ¿Cuál es la sospecha principal?",
        options: [
          "OOMKilled: la app se queda sin memoria en los picos y se vuelve lenta.",
          "Throttling: el límite de CPU frena a la app justo cuando más trabaja.",
          "Le falta una readiness probe que saque de servicio a los Pods más cargados.",
        ],
        answer: 1,
        explanation: "Pasarse de CPU no mata al contenedor: lo frena. Es un problema silencioso que se ve en métricas de throttling. Subir o quitar el límite de CPU suele resolverlo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app arranca bien, se revisa sola y tiene recursos claros. Falta que se apague bien, y conocer a los contenedores ayudantes que corren junto a ella. Eso es lo próximo.",
      },
    ],
    keyTakeaways: [
      "Las requests son la reserva que usa el scheduler; los limits son el techo.",
      "Pasarse de CPU frena la app (throttling); pasarse de memoria la mata (OOMKilled).",
      "Práctica común: límite de memoria igual a la request y sin límite de CPU en apps sensibles a la latencia.",
      "ResourceQuota y LimitRange ponen reglas de recursos por namespace.",
    ],
    practice: ["kubernetes-deployment-y-service"],
  },
  {
    slug: "kubernetes-init-containers-sidecars-y-apagado",
    title: "Init containers, sidecars y apagado ordenado",
    summary: "Prepara el terreno con init containers, suma ayudantes con sidecars nativos y apaga tu app sin perder peticiones al actualizar.",
    skillId: "kubernetes",
    level: "intermedio",
    minutes: 8,
    module: "Apps sanas y estables",
    objective: "agregar un init container y un sidecar a un Pod, y configurar el apagado para que un rollout no corte peticiones.",
    blocks: [
      {
        type: "p",
        text: "Cada vez que actualizas la API, algunos clientes reciben un error justo en el momento del cambio. Además, antes de arrancar, la API necesita aplicar las migraciones de la base de datos. ¿Dónde pones ese paso previo y cómo evitas los errores al apagar?",
      },
      { type: "h2", text: "Init containers: antes de que empiece la función" },
      {
        type: "term",
        term: "Init container",
        definition: "un contenedor que corre hasta terminar antes de que arranquen los contenedores principales del Pod. Si falla, el Pod no arranca.",
      },
      {
        type: "term",
        term: "Sidecar",
        definition: "un contenedor ayudante que corre al lado del principal durante toda su vida, por ejemplo para enviar logs o hacer de proxy.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "En un teatro, el init container es el equipo que arma el escenario antes de abrir la sala: termina y se va. El sidecar es el técnico de sonido: está toda la función al lado de los actores y se va después que ellos.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `spec:
  initContainers:
    - name: migraciones              # corre y termina antes de la app
      image: ghcr.io/acme/api:1.4.2
      command: ["./migrate", "up"]
    - name: envio-de-logs            # sidecar nativo
      image: fluent/fluent-bit:4.0
      restartPolicy: Always          # esto lo convierte en sidecar
  containers:
    - name: api
      image: ghcr.io/acme/api:1.4.2`,
        caption: "Para compartir archivos entre contenedores, ambos montarían un volumen `emptyDir` común (omitido acá).",
      },
      {
        type: "p",
        text: "Los init containers corren en orden, de a uno. Un sidecar se declara como un init container con `restartPolicy: Always`: arranca antes que tu app, sigue corriendo a su lado y se detiene después. Esta forma «nativa» es estable desde Kubernetes 1.33; antes se ponía el sidecar como un contenedor más y el orden no estaba garantizado.",
      },
      {
        type: "check",
        question: "Tu Pod tiene un init container que espera a que exista la base de datos, pero la base nunca se crea. ¿Qué ves en `kubectl get pods`?",
        options: [
          "El Pod en Running, con la app fallando porque no encuentra la base.",
          "El Pod en estado `Init:0/1` o similar, sin llegar a arrancar la app.",
          "El Pod en Succeeded, porque el init container terminó de esperar.",
        ],
        answer: 1,
        explanation: "Mientras un init container no termina bien, los principales ni empiezan. El estado `Init:...` te dice en qué paso está atascado; `kubectl logs <pod> -c <init>` muestra por qué.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Correr migraciones en un init container es simple, pero con 3 réplicas se ejecutan 3 veces a la vez. Tus migraciones tienen que tolerarlo (con un bloqueo en la base), o puedes moverlas a un Job aparte antes del despliegue.",
      },
      { type: "h2", text: "Apagarse sin cortar a nadie" },
      {
        type: "term",
        term: "SIGTERM",
        definition: "la señal con la que el sistema le pide a un proceso que termine. Una app bien hecha la recibe, deja de aceptar trabajo nuevo, termina lo pendiente y sale.",
      },
      {
        type: "diagram",
        caption: "Al borrar un Pod pasan dos cosas a la vez: se lo quita del Service y recibe SIGTERM. Si la app sale de golpe, algunas peticiones todavía en camino fallan.",
        layout: "flow",
        nodes: [
          { label: "Kubernetes borra el Pod", sub: "por ejemplo, en un rollout" },
          { label: "Lo quita del Service", sub: "tarda unos segundos en propagarse" },
          { label: "preStop: espera", sub: "unos segundos", highlight: true },
          { label: "SIGTERM a la app", sub: "termina lo pendiente" },
          { label: "SIGKILL", sub: "si pasan 30 s y sigue viva" },
        ],
      },
      {
        type: "code",
        lang: "yaml",
        code: `spec:
  terminationGracePeriodSeconds: 30   # plazo total (30 s por defecto)
  containers:
    - name: api
      image: ghcr.io/acme/api:1.4.2
      lifecycle:
        preStop:
          sleep: { seconds: 5 }       # deja que el Service deje de enviarle`,
      },
      {
        type: "p",
        text: "El `preStop` corre antes de enviar SIGTERM y le da tiempo a la red para dejar de mandar tráfico a ese Pod. Después, tu app recibe SIGTERM y tiene el resto del plazo para terminar. Si tu app ignora SIGTERM, a los 30 segundos recibe SIGKILL y muere en seco, con peticiones a medias.",
      },
      {
        type: "try",
        prompt: "Tu app procesa pagos que pueden tardar hasta 40 segundos. ¿Qué cambiarías en la configuración de apagado?",
        answer: "Subir `terminationGracePeriodSeconds` a algo como 60, para que el preStop y los pagos en curso entren en el plazo. Y asegurarte de que la app, al recibir SIGTERM, deje de aceptar pagos nuevos y espere a los que están en curso.",
      },
      {
        type: "check",
        question: "En cada rollout aparecen unos pocos errores «connection refused» durante un par de segundos, aunque los Pods nuevos ya estaban listos. ¿Qué es lo más probable?",
        options: [
          "La imagen nueva tiene un error que solo aparece en las primeras peticiones, mientras se calienta la caché.",
          "Los Pods viejos se cierran al recibir SIGTERM, antes de que el Service deje de enviarles tráfico: un `preStop` corto lo evita.",
          "Faltan réplicas: con más Pods en paralelo, el rollout reparte mejor la carga y no aparecen esos errores.",
        ],
        answer: 1,
        explanation: "Sacar un Pod del Service tarda unos segundos en llegar a todos los nodos. Si la app se cierra al instante, el tráfico que todavía le llega falla. Una espera breve en preStop cubre ese hueco.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app sin estado está lista para producción. Pero algunas apps guardan datos, como una base de datos o archivos subidos. El próximo módulo empieza por el almacenamiento que sobrevive a los Pods.",
      },
    ],
    keyTakeaways: [
      "Los init containers corren hasta terminar antes de tu app, en orden.",
      "Un sidecar nativo es un init container con `restartPolicy: Always`.",
      "Al borrar un Pod, la app recibe SIGTERM y tiene un plazo antes del SIGKILL.",
      "Un `preStop` breve y una app que maneje SIGTERM evitan errores en cada rollout.",
    ],
  },

  // ───────────────────────────── Datos, tareas y escalado ─────────────────────────────
  {
    slug: "kubernetes-volumenes-persistentes",
    title: "Volúmenes: datos que sobreviven al Pod",
    summary: "Guarda datos que duran con PersistentVolumeClaims y StorageClasses: modos de acceso, qué pasa al borrar y por qué un volumen no es un backup.",
    skillId: "kubernetes",
    level: "intermedio",
    minutes: 8,
    module: "Datos, tareas y escalado",
    objective: "pedir un disco persistente con un PVC, montarlo en un Pod y elegir sus opciones sin perder datos por accidente.",
    blocks: [
      {
        type: "p",
        text: "Tu app guarda las fotos que suben los usuarios en una carpeta. Un día el Pod se reemplaza por un rollout y todas las fotos desaparecen. Recuerda: cada Pod nuevo empieza con un sistema de archivos limpio. Para datos que deben durar hace falta un disco que viva aparte del Pod.",
      },
      {
        type: "term",
        term: "PersistentVolumeClaim (PVC)",
        definition: "un pedido de almacenamiento: «necesito 20 GiB de este tipo». El Pod usa el PVC y los datos quedan aunque el Pod se borre.",
      },
      {
        type: "term",
        term: "PersistentVolume (PV)",
        definition: "el disco real que atiende ese pedido, por ejemplo un disco de la nube, representado como objeto del clúster.",
      },
      {
        type: "term",
        term: "StorageClass",
        definition: "un «tipo de disco» disponible en el clúster (rápido, barato, compartido). Cuando pides un PVC con una clase, Kubernetes crea el disco solo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como pedir un auto de alquiler. Tú llenas el formulario: «un auto mediano» (PVC). La agencia tiene categorías (StorageClass) y te entrega un auto concreto con su patente (PV). Si cambias de conductor (Pod), el auto con tus cosas sigue siendo tuyo.",
      },
      { type: "h2", text: "Pedir y usar un disco" },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: fotos
spec:
  storageClassName: ssd          # una clase que exista en tu clúster
  accessModes: ["ReadWriteOnce"]
  resources:
    requests:
      storage: 20Gi`,
      },
      {
        type: "code",
        lang: "yaml",
        code: `    spec:
      containers:
        - name: api
          image: ghcr.io/acme/api:1.4.2
          volumeMounts:
            - { name: datos, mountPath: /app/fotos }
      volumes:
        - name: datos
          persistentVolumeClaim: { claimName: fotos }`,
        caption: "Fragmento de la plantilla de Pod que monta el PVC.",
      },
      {
        type: "p",
        text: "Con `kubectl get storageclass` ves las clases de tu clúster. Detrás de cada una hay un **driver CSI**, el programa que sabe crear discos en tu nube o tu almacenamiento. Ese «crear el disco al pedirlo» se llama aprovisionamiento dinámico.",
      },
      {
        type: "check",
        question: "Borras el Pod que usaba el PVC `fotos` y se crea uno nuevo que monta el mismo PVC. ¿Qué pasa con las fotos?",
        options: [
          "Se pierden, como siempre que se borra un Pod.",
          "Siguen ahí: el disco pertenece al PVC, no al Pod.",
          "Se copian a cada nodo del clúster para que cualquier Pod las vea.",
        ],
        answer: 1,
        explanation: "El PVC vive aparte del Pod. Mientras no borres el PVC, el disco y sus datos siguen y cualquier Pod nuevo que lo monte los ve.",
      },
      { type: "h2", text: "Tres decisiones que importan" },
      {
        type: "list",
        items: [
          "**accessModes**: `ReadWriteOnce` = lo monta un solo nodo a la vez (los discos de la nube casi siempre). `ReadWriteMany` = varios nodos a la vez; requiere almacenamiento compartido, como NFS o EFS.",
          "**reclaimPolicy** de la clase: con `Delete`, borrar el PVC borra el disco y los datos. Con `Retain`, el disco queda y hay que limpiarlo a mano.",
          "**volumeBindingMode: WaitForFirstConsumer**: crea el disco recién cuando sabe en qué zona corre el Pod, para no terminar con un disco en otra zona.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un volumen persistente no es un backup. Te protege de que se caiga el Pod, no de un borrado accidental, un error en tu código que corrompe los datos o que alguien borre el namespace. Programa snapshots o usa herramientas como Velero, y prueba restaurar de vez en cuando.",
      },
      {
        type: "try",
        prompt: "Tu Deployment de 3 réplicas monta el mismo PVC `ReadWriteOnce` y dos de los Pods se quedan en Pending o con error al montar. ¿Por qué? ¿Qué opciones tienes?",
        answer: "Un disco ReadWriteOnce solo se monta en un nodo; los Pods en otros nodos no pueden usarlo. Opciones: guardar las fotos en un almacenamiento de objetos como S3 (lo más común para archivos subidos), usar una clase ReadWriteMany, o si cada réplica necesita su propio disco, un StatefulSet.",
      },
      {
        type: "check",
        question: "Vas a guardar datos de clientes que no pueden perderse. ¿Qué reclaimPolicy prefieres en la StorageClass?",
        options: [
          "`Delete`, para no pagar discos olvidados cuando se borra un PVC.",
          "`Retain`, para que borrar el PVC por error no borre el disco.",
          "Da igual, porque Kubernetes hace backups automáticos.",
        ],
        answer: 1,
        explanation: "Con `Retain`, un `kubectl delete pvc` equivocado no se lleva los datos. Kubernetes no hace backups por su cuenta: eso lo agregas tú.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un Deployment trata a sus Pods como intercambiables. Una base de datos con varias réplicas necesita lo contrario: que cada copia tenga nombre y disco propios. Para eso existe el StatefulSet.",
      },
    ],
    keyTakeaways: [
      "Un PVC pide almacenamiento y el disco (PV) sobrevive a los Pods.",
      "La StorageClass define el tipo de disco y lo crea al pedirlo.",
      "ReadWriteOnce se monta en un solo nodo; ReadWriteMany necesita almacenamiento compartido.",
      "Usa `Retain` para datos valiosos y recuerda que un volumen no es un backup.",
    ],
  },
  {
    slug: "kubernetes-statefulsets-identidad-y-datos",
    title: "StatefulSets: réplicas con nombre y disco propios",
    summary: "Corre apps con estado, como bases de datos, con StatefulSets: nombres estables, DNS por réplica, un disco por copia y orden al arrancar.",
    skillId: "kubernetes",
    level: "avanzado",
    minutes: 8,
    module: "Datos, tareas y escalado",
    objective: "explicar en qué se diferencia un StatefulSet de un Deployment y decidir si conviene correr una base de datos en el clúster.",
    blocks: [
      {
        type: "p",
        text: "Quieres correr una base de datos con 3 copias: una principal y dos réplicas que copian sus datos. Con un Deployment, los Pods tienen nombres al azar, comparten el mismo PVC y cualquiera puede reemplazar a cualquiera. Para una base de datos eso es un desastre: cada copia es distinta y necesita su propio disco.",
      },
      {
        type: "term",
        term: "StatefulSet",
        definition: "un objeto para apps con estado: cada réplica tiene un nombre fijo con número (`db-0`, `db-1`), un nombre de red propio y su propio disco, que conserva aunque se reprograme.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un Deployment es como las cajas de un supermercado: cualquier cajero puede atender cualquier caja. Un StatefulSet es como los consultorios de una clínica: el doctor del consultorio 1 tiene sus historias clínicas en su cajón. Si se enferma, el reemplazo usa el consultorio 1 y ese mismo cajón.",
      },
      {
        type: "compare",
        caption: "Deployment frente a StatefulSet",
        columns: ["Deployment", "StatefulSet"],
        rows: [
          { label: "Nombres de Pods", values: ["Al azar: `api-7c9f6d-x2k4q`", "Fijos y numerados: `db-0`, `db-1`"] },
          { label: "Disco", values: ["Compartido o ninguno", "Uno propio por réplica"] },
          { label: "Arranque", values: ["Todos a la vez", "En orden: `db-0`, luego `db-1`…"] },
          { label: "Para qué", values: ["APIs, frontends, workers", "Bases de datos, colas, sistemas de consenso"] },
        ],
      },
      { type: "h2", text: "Cómo se escribe" },
      {
        type: "code",
        lang: "yaml",
        code: `apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: db
spec:
  serviceName: db              # Service headless que da DNS a cada Pod
  replicas: 3
  selector:
    matchLabels: { app: db }
  # template: igual que en un Deployment, montando el volumen "data"
  volumeClaimTemplates:        # un PVC nuevo por réplica
    - metadata: { name: data }
      spec:
        accessModes: ["ReadWriteOnce"]
        resources: { requests: { storage: 50Gi } }`,
        caption: "Fragmento: la plantilla del Pod se omite para mostrar lo propio del StatefulSet.",
      },
      {
        type: "p",
        text: "`volumeClaimTemplates` es un molde de PVC: Kubernetes crea `data-db-0`, `data-db-1` y `data-db-2`, uno por réplica. Si `db-1` se reprograma en otro nodo, vuelve a montar `data-db-1`. `serviceName` apunta a un Service headless (`clusterIP: None`), que da a cada Pod un nombre propio como `db-0.db.datos.svc.cluster.local`.",
      },
      {
        type: "check",
        question: "Bajas `replicas` de 3 a 2 en un StatefulSet. ¿Qué pasa con el disco de `db-2`?",
        options: [
          "Se borra junto con el Pod, porque el StatefulSet ya no lo necesita.",
          "Por defecto se conserva: si vuelves a 3, `db-2` recupera sus datos.",
          "Se reparte entre `db-0` y `db-1` para que no se pierdan sus datos.",
        ],
        answer: 1,
        explanation: "Los PVC de un StatefulSet se conservan por defecto al reducir o borrar, para no perder datos. Puedes cambiarlo con `persistentVolumeClaimRetentionPolicy`, pero hazlo con cuidado.",
      },
      {
        type: "p",
        text: "Por defecto, `db-1` no se crea hasta que `db-0` esté listo, y al reducir se borran de mayor a menor. Las actualizaciones también van de a una, desde la réplica de número más alto. Si tu app no necesita ese orden, `podManagementPolicy: Parallel` lo relaja.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un disco de la nube vive en una zona. Si cae el nodo de `db-1`, su Pod solo puede volver en otro nodo de esa misma zona. Si no hay espacio ahí, queda en Pending esperando su disco. Asegúrate de tener capacidad en cada zona.",
      },
      { type: "h2", text: "¿Base de datos en Kubernetes o fuera?" },
      {
        type: "p",
        text: "Un StatefulSet te da nombres y discos, pero no sabe nada de replicar datos, elegir una nueva principal si se cae o hacer backups. Ese conocimiento lo traen los **operadores**: programas que instalas en el clúster y saben manejar una base concreta, como CloudNativePG para PostgreSQL o Strimzi para Kafka.",
      },
      {
        type: "try",
        prompt: "Tu equipo de 4 personas lanza una app con PostgreSQL y nadie es experto en bases de datos. ¿La correrías en el clúster o usarías un servicio gestionado de la nube? Piensa en quién se despierta si falla.",
        answer: "Para un equipo así, un servicio gestionado (como RDS o Cloud SQL) suele ser la mejor opción: la nube se ocupa de réplicas, backups y actualizaciones. Correrla en el clúster tiene sentido con un operador maduro y alguien que sepa operarla.",
      },
      {
        type: "check",
        question: "¿Qué carga de trabajo es una buena candidata para un StatefulSet?",
        options: [
          "Una API sin estado que guarda todo en una base de datos externa y escala según la carga.",
          "Un clúster de 3 nodos de una cola de mensajes donde cada nodo guarda sus propios datos.",
          "Un frontend que sirve archivos estáticos desde una imagen ya construida.",
        ],
        answer: 1,
        explanation: "Cada nodo de la cola tiene identidad y datos propios, justo lo que da un StatefulSet. Una API sin estado y un frontend son trabajo de un Deployment.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "No todo es un servicio que corre para siempre. En la próxima lección vas a conocer las cargas que corren una vez por nodo, las que terminan y las que se repiten según un horario.",
      },
    ],
    keyTakeaways: [
      "Un StatefulSet da a cada réplica un nombre fijo, DNS propio y su propio disco.",
      "`volumeClaimTemplates` crea un PVC por réplica, que se conserva por defecto.",
      "Los Pods se crean, actualizan y borran en orden.",
      "Para bases de datos en el clúster, usa un operador; si no, un servicio gestionado.",
    ],
  },
];

export default lessons;
