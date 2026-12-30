import type { Lesson } from "../../types";

/** GitHub Actions, formato guiado. Lecciones 9–16. Plan: docs/curriculum/github-actions.md */
const lessons: Lesson[] = [
  {
    slug: "github-actions-expresiones-y-condiciones",
    title: "Expresiones y condiciones: decidir qué corre",
    summary: "Usa expresiones, contextos e if para que un paso o un job corra solo en main, solo si algo falló o según lo que eligió quien lo lanzó.",
    skillId: "github-actions",
    level: "principiante",
    minutes: 8,
    module: "Cuándo y dónde se ejecuta",
    objective: "usar `${{ }}`, los contextos y `if` para decidir cuándo corre un step o un job.",
    blocks: [
      {
        type: "p",
        text: "Tu workflow corre en cada PR y en cada push a `main`. Los tests deben correr siempre, pero publicar la web solo tiene sentido en `main`. Y si algo falla, quieres un aviso en el chat del equipo. Necesitas que ciertos pasos decidan si corren o no.",
      },
      {
        type: "term",
        term: "Expresión",
        definition: "un pedacito de lógica entre `${{` y `}}` que GitHub calcula antes de ejecutar el paso, como comparar la rama actual con `main`.",
      },
      {
        type: "term",
        term: "Contexto",
        definition: "un conjunto de datos que GitHub te da sobre la ejecución: `github` (evento, rama, autor), `inputs`, `needs`, `steps`, `matrix`, `secrets`, `vars` o `runner`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el tablero de un auto. Te muestra la velocidad, el combustible y si hay una puerta abierta. Tú no los calculas: los lees y decides. Los contextos son ese tablero, y las expresiones, las decisiones que tomas mirándolo.",
      },
      { type: "h2", text: "if: el paso decide si corre" },
      {
        type: "code",
        lang: "yaml",
        code: `steps:
  - run: npm test
  - name: Publicar
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    run: ./scripts/publicar.sh
  - name: Avisar si algo falló
    if: failure()
    run: ./scripts/avisar.sh "Falló \${{ github.workflow }} en \${{ github.ref_name }}"`,
        caption: "Publicar solo en push a main, y avisar solo si un paso anterior falló.",
      },
      {
        type: "list",
        items: [
          "`github.ref` es la referencia completa: `refs/heads/main` para la rama `main`.",
          "`github.ref_name` es solo el nombre corto: `main`.",
          "`github.event_name` es el evento que disparó el run: `push`, `pull_request`…",
          "Dentro de `if` puedes omitir `${{ }}`; en el resto de los lugares es obligatorio.",
        ],
      },
      {
        type: "check",
        question: "Un step tiene `if: github.ref == 'main'` y nunca se ejecuta, ni siquiera en `main`. ¿Por qué?",
        options: [
          "Porque `if` no funciona en steps, solo a nivel de job, y la condición se ignora.",
          "Porque `github.ref` vale `refs/heads/main`; hay que comparar con eso o usar `github.ref_name`.",
          "Porque falta escribir la condición entre `${{ }}`, y sin eso se compara el texto literal.",
        ],
        answer: 1,
        explanation: "`github.ref` incluye el prefijo `refs/heads/`. Compara con `'refs/heads/main'` o usa `github.ref_name == 'main'`.",
      },
      { type: "h2", text: "Funciones de estado" },
      {
        type: "p",
        text: "Por defecto, un paso solo corre si todos los anteriores salieron bien. Eso equivale a `if: success()`. Hay otras tres funciones para cambiar esa regla, muy útiles para avisos y limpieza.",
      },
      {
        type: "compare",
        caption: "Cuándo corre un paso según su función de estado",
        columns: ["Corre si…"],
        rows: [
          { label: "success() (por defecto)", values: ["todo lo anterior salió bien"] },
          { label: "failure()", values: ["algún paso anterior falló"] },
          { label: "!cancelled()", values: ["el run no fue cancelado, haya fallado o no"] },
          { label: "always()", values: ["siempre, incluso si alguien canceló el run"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para pasos de limpieza o de reporte, prefiere `!cancelled()` a `always()`. Si alguien cancela un run a propósito, normalmente no quiere que siga corriendo nada.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos trampas. Primera: los inputs y outputs llegan como texto, y el texto `'false'` cuenta como verdadero; compara explícitamente, como `inputs.publicar == 'true'`. Segunda: si la condición empieza con `!`, escríbela entera entre `${{ }}`, porque YAML interpreta `!` de otra forma.",
      },
      {
        type: "try",
        prompt: "Escribe la condición de un step que corre los tests E2E solo si el PR no es un borrador. El dato está en `github.event.pull_request.draft`.",
        answer: "`if: ${{ !github.event.pull_request.draft }}`. Como empieza con `!`, va entre `${{ }}`. En un push no hay pull request, el valor está vacío y `!` lo convierte en verdadero: en `main` también correría.",
      },
      {
        type: "p",
        text: "Las expresiones también traen funciones: `contains()`, `startsWith()`, `format()` o `hashFiles()`, que verás en la lección de caché. Y `if` funciona igual a nivel de job: un job entero puede saltarse según la rama o el evento.",
      },
      {
        type: "check",
        question: "Quieres subir el reporte de tests como resumen del run tanto si pasaron como si fallaron, pero no si alguien canceló. ¿Qué condición usas?",
        options: ["`if: ${{ success() }}`", "`if: ${{ failure() }}`", "`if: ${{ !cancelled() }}`", "`if: ${{ always() }}`"],
        answer: 2,
        explanation: "`!cancelled()` corre con éxito o con fallo y se salta si el run fue cancelado. `always()` correría incluso al cancelar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya decides qué corre y cuándo. Falta decidir dónde: hasta ahora usaste siempre `ubuntu-latest`. En la próxima lección vas a conocer los tipos de runner y a levantar una base de datos para tus tests.",
      },
    ],
    keyTakeaways: [
      "Las expresiones `${{ }}` leen contextos como `github`, `inputs`, `needs` o `matrix`.",
      "`if` decide si un step o un job corre; dentro de `if` las llaves son opcionales.",
      "`failure()` sirve para avisos y `!cancelled()` para limpieza o reportes.",
      "Los inputs llegan como texto: compara con `'true'` en lugar de confiar en el valor.",
    ],
  },
  {
    slug: "github-actions-runners-contenedores-y-servicios",
    title: "Runners, contenedores y servicios",
    summary: "Elige entre runners de GitHub, grandes o propios, fija la versión del sistema y levanta una base de datos Postgres para tests de integración.",
    skillId: "github-actions",
    level: "intermedio",
    minutes: 8,
    module: "Cuándo y dónde se ejecuta",
    objective: "elegir el runner adecuado, fijar su versión y levantar una base de datos para tests de integración.",
    blocks: [
      {
        type: "p",
        text: "Tus tests de integración necesitan una base de datos Postgres real. En tu computadora la levantas con Docker, pero el runner arranca vacío. Además, un día el CI empezó a fallar sin que cambiaras nada: `ubuntu-latest` pasó a una versión nueva del sistema.",
      },
      { type: "h2", text: "Qué máquina elegir" },
      {
        type: "compare",
        caption: "Los tres tipos de runner",
        columns: ["Cuándo conviene", "A tener en cuenta"],
        rows: [
          { label: "De GitHub (estándar)", values: ["Casi siempre", "Máquina limpia en cada job, sin mantenimiento"] },
          { label: "Más grandes (larger runners)", values: ["Builds pesados, GPU, IPs fijas", "Se pagan por minuto, también en repos públicos"] },
          { label: "Propios (self-hosted)", values: ["Hardware especial o redes internas", "Tú los actualizas, aíslas y limpias"] },
        ],
      },
      {
        type: "p",
        text: "Los estándar se piden por nombre: `ubuntu-latest`, `windows-latest`, `macos-latest`, o con versión fija, como `ubuntu-24.04`. También hay Linux con procesadores ARM, como `ubuntu-24.04-arm`, útiles para probar o compilar para esa arquitectura.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las etiquetas `-latest` cambian de versión con el tiempo. Si tu build depende de detalles del sistema, fija la versión (`ubuntu-24.04`) y actualízala cuando tú decidas. Así sabes por qué cambió algo.",
      },
      {
        type: "check",
        question: "Tu pipeline compila con una librería del sistema que cambió entre Ubuntu 22.04 y 24.04. ¿Qué `runs-on` te protege de sorpresas?",
        options: ["`ubuntu-latest`", "`ubuntu-24.04`", "`self-hosted`"],
        answer: 1,
        explanation: "Una versión fija no cambia sola. Con `-latest`, GitHub puede moverte a la siguiente versión y tu build fallaría sin cambios de tu parte.",
      },
      { type: "h2", text: "Una base de datos para los tests" },
      {
        type: "term",
        term: "Service container",
        definition: "un contenedor que GitHub levanta al lado de tu job, como una base de datos o un Redis, y apaga al terminar.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `jobs:
  integracion:
    runs-on: ubuntu-24.04
    timeout-minutes: 15
    services:
      db:
        image: postgres:17
        env:
          POSTGRES_PASSWORD: test       # solo para el CI, no es un secreto real
        ports: ["5432:5432"]
        options: --health-cmd "pg_isready" --health-interval 5s --health-retries 10
    steps:
      - uses: actions/checkout@v7
      - run: npm ci && npm run test:integracion
        env:
          DATABASE_URL: postgres://postgres:test@localhost:5432/postgres`,
        caption: "Postgres corre como servicio; el job espera a que esté listo gracias al healthcheck.",
      },
      {
        type: "list",
        items: [
          "`image`: la imagen de Docker (la plantilla del contenedor) del servicio, con versión fija.",
          "`ports`: publica el puerto en el runner, así tus tests usan `localhost:5432`.",
          "`options` con `--health-cmd`: GitHub espera a que la base responda antes de seguir.",
          "La contraseña es de prueba: esta base se destruye al terminar el job.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un set de filmación que se arma para una escena y se desarma después. El job es la escena; el servicio es la escenografía. Nadie vive ahí: al terminar, todo vuelve a cero.",
      },
      {
        type: "p",
        text: "También puedes correr el job entero dentro de un contenedor con `container: node:24`. Útil si necesitas herramientas exactas. En ese caso los servicios se alcanzan por su nombre (`db:5432`) y no por `localhost`, porque todos comparten una red de Docker.",
      },
      { type: "h2", text: "Runners propios: con mucho cuidado" },
      {
        type: "term",
        term: "Runner self-hosted",
        definition: "una máquina tuya (física, virtual o en tu nube) con el agente de GitHub instalado, que ejecuta jobs de tus workflows.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca uses runners propios persistentes en un repositorio público: el PR de un desconocido podría ejecutar código en tu máquina. Si los necesitas, que sean efímeros (una máquina nueva por job) y aislados de tu red interna.",
      },
      {
        type: "try",
        prompt: "Tu API usa Postgres y Redis. Escribe, en palabras, qué agregarías al job de tests para que ambos estén disponibles en `localhost`.",
        answer: "Una sección `services` con dos entradas: `db` con `image: postgres:17` y `cache` con `image: redis:7`, cada una con su `ports` (5432 y 6379) y un healthcheck en `options`. Los tests se conectan a `localhost` en esos puertos.",
      },
      {
        type: "check",
        question: "Tu job usa `container: node:24` y un servicio llamado `db`. Los tests intentan conectarse a `localhost:5432` y fallan. ¿Qué cambias?",
        options: [
          "Nada: hay que esperar más tiempo a que Postgres termine de arrancar dentro del servicio.",
          "Usar el nombre del servicio, `db:5432`: el job y el servicio comparten una red de Docker.",
          "Quitar el healthcheck, porque mientras se ejecuta bloquea el puerto 5432 del servicio.",
        ],
        answer: 1,
        explanation: "Dentro de un contenedor, `localhost` es el propio contenedor del job. Los servicios se alcanzan por su nombre en la red que GitHub crea.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes elegir la máquina. ¿Y si necesitas probar en tres sistemas y tres versiones de Node? En el próximo módulo vas a generar todas esas combinaciones con una matriz, sin copiar jobs.",
      },
    ],
    keyTakeaways: [
      "Los runners de GitHub sirven para casi todo; los grandes y los propios, para casos especiales.",
      "Fija la versión del sistema (`ubuntu-24.04`) si tu build depende de él.",
      "`services` levanta bases de datos o caches junto al job; usa un healthcheck para esperar.",
      "Runners propios: solo efímeros y aislados, y nunca persistentes en repos públicos.",
    ],
  },
  {
    slug: "github-actions-matrices",
    title: "Matrices: muchas combinaciones, un solo job",
    summary: "Prueba en varias versiones y sistemas con strategy.matrix, quita o agrega combinaciones con exclude e include y controla fail-fast.",
    skillId: "github-actions",
    level: "intermedio",
    minutes: 8,
    module: "Más rápido y más amplio",
    objective: "probar en varias versiones y sistemas con una matriz, quitando y agregando combinaciones.",
    blocks: [
      {
        type: "p",
        text: "Publicas una librería que debe funcionar con Node 22 y 24, en Linux y en Windows. Son cuatro combinaciones. Copiar el job cuatro veces funciona hasta que tienes que cambiar algo y te olvidas de una copia.",
      },
      {
        type: "term",
        term: "Matriz",
        definition: "una lista de valores por cada dimensión (sistema, versión…) a partir de la cual GitHub crea un job por cada combinación posible.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una heladería. Si hay dos tamaños de vaso y tres sabores, hay seis combinaciones posibles. No escribes seis recetas: escribes «tamaño × sabor» y sale la lista completa. Una matriz hace eso con tus jobs.",
      },
      { type: "h2", text: "Una matriz básica" },
      {
        type: "code",
        lang: "yaml",
        code: `jobs:
  test:
    name: test (\${{ matrix.os }}, node \${{ matrix.node }})
    runs-on: \${{ matrix.os }}
    strategy:
      fail-fast: false
      matrix:
        os: [ubuntu-latest, windows-latest]
        node: [22, 24]
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: "\${{ matrix.node }}", cache: npm }
      - run: npm ci && npm test`,
        caption: "2 sistemas × 2 versiones = 4 jobs que corren en paralelo.",
      },
      {
        type: "p",
        text: "Cada clave dentro de `matrix` es una dimensión. GitHub multiplica todas y crea un job por combinación. Dentro del job lees el valor de cada una con `matrix.os` o `matrix.node`. El `name` con los valores hace que en el PR veas claramente qué combinación falló.",
      },
      {
        type: "diagram",
        caption: "La matriz se expande en un job por combinación; todos corren a la vez.",
        layout: "nested",
        root: {
          label: "Job test",
          sub: "os × node",
          children: [
            { label: "ubuntu · 22" },
            { label: "ubuntu · 24" },
            { label: "windows · 22", highlight: true },
            { label: "windows · 24" },
          ],
        },
      },
      {
        type: "check",
        question: "Una matriz tiene `os` con 3 valores y `node` con 3 valores. ¿Cuántos jobs crea?",
        options: ["3", "6", "9"],
        answer: 2,
        explanation: "Es una multiplicación: 3 × 3 = 9. Por eso conviene pensar bien cada dimensión: las combinaciones crecen rápido.",
      },
      { type: "h2", text: "fail-fast, exclude e include" },
      {
        type: "list",
        items: [
          "`fail-fast` vale `true` por defecto: si un job falla, GitHub cancela el resto. Con `false` ves todas las combinaciones que fallan.",
          "`max-parallel` limita cuántos jobs corren a la vez, por ejemplo si los tests usan un servicio externo con límites.",
          "`exclude` quita combinaciones que no te interesan.",
          "`include` agrega combinaciones nuevas o variables extra a una existente.",
        ],
      },
      {
        type: "code",
        lang: "yaml",
        code: `strategy:
  fail-fast: false
  matrix:
    os: [ubuntu-latest, windows-latest]
    node: [20, 22, 24]
    exclude:
      - os: windows-latest
        node: 20            # quita esa combinación
    include:
      - os: ubuntu-latest
        node: 24
        cobertura: true     # agrega una variable solo a esta combinación`,
      },
      {
        type: "p",
        text: "Con `include`, si los valores coinciden con una combinación existente, se le agrega la clave extra; si no coincide con ninguna, se crea un job nuevo. En el ejemplo, solo el job de Ubuntu con Node 24 tendrá `matrix.cobertura`, y podrás subir la cobertura con `if: matrix.cobertura`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si exiges los checks de una matriz como obligatorios, recuerda que su nombre incluye los valores. Cambiar la matriz cambia los nombres y el PR queda esperando checks que ya no existen. Un job final de resumen, con `needs: test`, es más estable como check obligatorio.",
      },
      {
        type: "try",
        prompt: "Tu app soporta Node 20, 22 y 24 en Ubuntu y macOS. macOS es caro, así que solo quieres probarlo con Node 24. ¿Cómo escribirías la matriz?",
        answer: "Una opción: `os: [ubuntu-latest]` y `node: [20, 22, 24]`, más un `include` con `os: macos-latest` y `node: 24`. Otra: las dos `os` y un `exclude` para macOS con 20 y con 22. Las dos dan cuatro jobs.",
      },
      {
        type: "check",
        question: "Activaste `fail-fast: false`. El job de Windows con Node 22 falla. ¿Qué pasa con los otros?",
        options: [
          "Se cancelan todos, porque cualquier fallo en la matriz detiene al resto de los jobs.",
          "Siguen corriendo, así ves si el fallo es solo de esa combinación o de todas.",
          "Se relanzan automáticamente con la misma combinación que falló.",
        ],
        answer: 1,
        explanation: "Con `fail-fast: false` cada combinación termina por su cuenta. Es lo mejor para diagnosticar problemas de compatibilidad.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Las matrices también pueden armarse en tiempo de ejecución: un job calcula una lista (por ejemplo, los paquetes que cambiaron en un monorepo) y otro la usa con `fromJSON`. Es un paso más avanzado que combina outputs y expresiones.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Cuatro jobs significan cuatro instalaciones de dependencias desde cero. En la próxima lección vas a usar la caché para que cada instalación tarde segundos en lugar de minutos.",
      },
    ],
    keyTakeaways: [
      "`strategy.matrix` crea un job por cada combinación de valores.",
      "`fail-fast: false` muestra todas las combinaciones que fallan.",
      "`exclude` quita combinaciones e `include` agrega combinaciones o variables extra.",
      "Usa un job de resumen como check obligatorio en lugar de cada combinación.",
    ],
  },
  {
    slug: "github-actions-cache-de-dependencias",
    title: "Caché de dependencias: instalar en segundos",
    summary: "Acelera tus workflows con la caché de setup-node y actions/cache: claves con hashFiles, restore-keys y qué ramas comparten la caché.",
    skillId: "github-actions",
    level: "intermedio",
    minutes: 7,
    module: "Más rápido y más amplio",
    objective: "acelerar instalaciones con la caché de `setup-*` y diseñar una clave de `actions/cache` que se invalide cuando debe.",
    blocks: [
      {
        type: "p",
        text: "Cada job arranca en una máquina vacía, así que `npm ci` descarga cientos de paquetes cada vez. Con una matriz de cuatro jobs, son cuatro descargas idénticas en cada push. La caché guarda esas descargas para el próximo run.",
      },
      {
        type: "term",
        term: "Caché",
        definition: "una copia guardada de archivos que tardan en conseguirse, para reutilizarlos en ejecuciones futuras. Si no está, el trabajo se hace igual, solo que más lento.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la despensa de tu casa. Si ya tienes arroz, no vas al supermercado. Si se acabó, vas y compras. La comida sale igual en los dos casos; con despensa, más rápido. Y si cambias de receta, necesitas otros ingredientes: la despensa vieja ya no sirve.",
      },
      { type: "h2", text: "La forma simple: cache en setup-*" },
      {
        type: "code",
        lang: "yaml",
        code: `- uses: actions/setup-node@v7
  with:
    node-version: 24
    cache: npm               # también pnpm o yarn
- run: npm ci`,
        caption: "Las acciones setup-node, setup-python, setup-java y setup-go traen la caché incluida.",
      },
      {
        type: "p",
        text: "Con `cache: npm`, la acción guarda la carpeta donde npm deja sus descargas y usa el lockfile (`package-lock.json`) para armar la clave. Si el lockfile cambia, la clave cambia y se crea una caché nueva. `npm ci` sigue instalando, pero sin descargar de internet.",
      },
      {
        type: "check",
        question: "Agregas una dependencia nueva y se actualiza el `package-lock.json`. ¿Qué pasa con la caché en el siguiente run?",
        options: [
          "Se usa la caché vieja y falta la dependencia nueva hasta que la caché expire.",
          "La clave cambia porque depende del lockfile, así que se crea una caché nueva.",
          "El job falla hasta que borres la caché a mano desde la pestaña Actions.",
        ],
        answer: 1,
        explanation: "La clave se calcula a partir del lockfile. Si cambia el lockfile, cambia la clave: la caché nunca queda desactualizada respecto de tus dependencias.",
      },
      { type: "h2", text: "actions/cache: tú eliges qué y con qué clave" },
      {
        type: "term",
        term: "Clave de caché",
        definition: "el nombre con el que se guarda y se busca una caché. Si la clave coincide exactamente, se restaura esa caché.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `- uses: actions/cache@v6
  with:
    path: ~/.cache/ms-playwright        # navegadores de Playwright
    key: \${{ runner.os }}-pw-\${{ hashFiles('package-lock.json') }}
    restore-keys: |
      \${{ runner.os }}-pw-`,
        caption: "Una caché propia para los navegadores de Playwright, que tardan en descargarse.",
      },
      {
        type: "list",
        items: [
          "`path`: qué carpeta guardar.",
          "`key`: el sistema operativo más un resumen del lockfile. `hashFiles()` cambia si el archivo cambia.",
          "`restore-keys`: prefijos de respaldo. Si no hay coincidencia exacta, restaura la caché más reciente que empiece así.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: una clave sin `runner.os`. Una caché creada en Linux se restaura en Windows y los paquetes con partes compiladas fallan de formas rarísimas. Incluye siempre el sistema, y la arquitectura si usas runners ARM.",
      },
      {
        type: "p",
        text: "Las cachés tienen **alcance por rama**: un run puede leer las de su propia rama y las de la rama por defecto, pero no las de otras ramas. Por eso conviene que `main` corra el CI y genere cachés que los PRs puedan aprovechar. Las cachés que no se usan durante una semana se borran solas.",
      },
      {
        type: "try",
        prompt: "Tu proyecto Python guarda paquetes en `~/.cache/pip` y las dependencias están en `requirements.txt`. Escribe la `key` para `actions/cache`.",
        answer: "Algo como `${{ runner.os }}-pip-${{ hashFiles('requirements.txt') }}`, con `restore-keys` igual a `${{ runner.os }}-pip-`. Aunque lo más simple sería usar `actions/setup-python` con `cache: pip`.",
      },
      {
        type: "check",
        question: "Abres un PR desde la rama `feature/a`. La rama `feature/b` ya tiene una caché con la misma clave. ¿Puede usarla tu PR?",
        options: [
          "Sí, las cachés son globales del repositorio y cualquier rama puede usarlas.",
          "No: puede usar las cachés de su rama y de la rama por defecto, no las de ramas hermanas.",
          "Solo si las dos ramas tienen el mismo autor y salieron del mismo commit.",
        ],
        answer: 1,
        explanation: "El alcance por rama evita que una rama contamine a otras. La rama por defecto es la fuente compartida.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La caché es para ir más rápido y puede faltar. Pero a veces un job necesita sí o sí un archivo generado por otro, como el build que se va a desplegar. Para eso están los artefactos, el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "La caché reutiliza descargas entre runs; si no está, el job debe funcionar igual.",
      "Lo más simple es `cache: npm` (o pip, gradle…) en la acción `setup-*`.",
      "Con `actions/cache`, arma la clave con `runner.os` y `hashFiles()` del lockfile.",
      "Un run lee cachés de su rama y de la rama por defecto, no de ramas hermanas.",
    ],
  },
  {
    slug: "github-actions-artefactos",
    title: "Artefactos: pasar resultados entre jobs",
    summary: "Sube y descarga artefactos para pasar el build entre jobs o guardar reportes, con nombres únicos en una matriz y retención acotada.",
    skillId: "github-actions",
    level: "intermedio",
    minutes: 7,
    module: "Más rápido y más amplio",
    objective: "subir y descargar artefactos, ponerles nombres únicos en una matriz y decidir entre caché y artefacto.",
    blocks: [
      {
        type: "p",
        text: "Tu job `build` genera la carpeta `dist/` y el job `deploy` debe publicar exactamente esa carpeta. Como cada job tiene su propio runner, `deploy` no la ve. Podrías volver a construir, pero entonces no despliegas lo mismo que probaste.",
      },
      {
        type: "term",
        term: "Artefacto",
        definition: "un conjunto de archivos que un job sube al run para que otros jobs lo descarguen o para que una persona lo baje desde la página del run.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un casillero de estación con llave. Un job deja un paquete con un nombre; otro job, más tarde, lo retira por ese nombre. El casillero se vacía solo después de un tiempo. Y si el paquete no está, el que lo busca no puede seguir.",
      },
      { type: "h2", text: "Subir y bajar" },
      {
        type: "code",
        lang: "yaml",
        code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: npm ci && npm run build
      - uses: actions/upload-artifact@v4
        with: { name: web, path: dist/, retention-days: 7 }
  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with: { name: web, path: dist/ }
      - run: ls dist/   # el mismo build, listo para publicar`,
        caption: "Construye una vez y despliega exactamente esos archivos.",
      },
      {
        type: "list",
        items: [
          "`name`: el nombre del artefacto dentro del run.",
          "`path`: qué archivos o carpetas subir (o dónde dejarlos al bajar).",
          "`retention-days`: cuántos días se guarda. Menos días, menos almacenamiento que pagar.",
          "`needs: build` asegura que el artefacto ya existe cuando `deploy` lo busca.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Los ejemplos usan la versión `v4` de las acciones de artefactos, que es la que pide el ejercicio de esta lección. Ya hay versiones mayores más nuevas (revisa el README y sus notas de versión); para estos ejemplos se usan igual. Desde la v4, los nombres de artefacto no pueden repetirse dentro de un run.",
      },
      {
        type: "check",
        question: "¿Por qué conviene subir `dist/` como artefacto en lugar de volver a ejecutar `npm run build` dentro del job `deploy`?",
        options: [
          "Porque construir dos veces en un mismo workflow está prohibido por GitHub Actions.",
          "Porque así despliegas exactamente los archivos que probaste, no un build nuevo que podría ser distinto.",
          "Porque los artefactos se descargan más rápido que el código, así el job de deploy termina antes.",
        ],
        answer: 1,
        explanation: "«Construye una vez, despliega lo mismo» evita sorpresas: una dependencia que cambió entre medio o una variable distinta darían otro resultado.",
      },
      { type: "h2", text: "Artefactos en una matriz" },
      {
        type: "p",
        text: "Si cada combinación de una matriz sube su reporte de cobertura con el mismo nombre, el segundo job falla: los nombres son únicos dentro de un run. La solución es incluir los valores de la matriz en el nombre.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `- uses: actions/upload-artifact@v4
  with:
    name: cobertura-\${{ matrix.os }}-\${{ matrix.node }}
    path: coverage/`,
      },
      {
        type: "try",
        prompt: "Tus tests E2E generan capturas en `test-results/` solo cuando fallan. Quieres subirlas solo en ese caso. ¿Qué agregarías al step de upload?",
        answer: "Una condición: `if: failure()` en el step de `actions/upload-artifact`, con `path: test-results/`. Así, cuando todo pasa, no ocupas almacenamiento, y cuando falla tienes las capturas para investigar.",
      },
      { type: "h2", text: "¿Caché o artefacto?" },
      {
        type: "compare",
        caption: "Dos mecanismos para problemas distintos",
        columns: ["Caché", "Artefacto"],
        rows: [
          { label: "Para qué", values: ["Ir más rápido entre runs", "Pasar resultados o guardarlos"] },
          { label: "Si no está", values: ["El job funciona igual, más lento", "Es un error: el job no puede seguir"] },
          { label: "Ejemplo", values: ["Descargas de npm", "El build, un reporte, capturas"] },
          { label: "Quién lo ve", values: ["Otros runs", "Otros jobs del run y las personas"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "No guardes secretos en artefactos ni en cachés: cualquiera con acceso de lectura al repositorio puede descargar los artefactos. Y para versiones que se publican de verdad, usa un registro de paquetes o un release, no un artefacto que caduca.",
      },
      {
        type: "check",
        question: "Quieres que el reporte HTML de los tests quede disponible para que el equipo lo revise desde la página del run. ¿Qué usas?",
        options: ["Una caché con `actions/cache` y la ruta del reporte.", "Un artefacto con `actions/upload-artifact`.", "Un output del job con el contenido del reporte."],
        answer: 1,
        explanation: "Los artefactos se pueden descargar desde la página del run. La caché no se muestra a las personas, y un output es solo un texto corto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Para desplegar ese build vas a necesitar credenciales: un token, una clave, una URL. En el próximo módulo vas a ver dónde guardarlas y cómo usarlas sin que terminen en un log.",
      },
    ],
    keyTakeaways: [
      "Un artefacto pasa archivos entre jobs de un run o los guarda para que las personas los bajen.",
      "Sube con `upload-artifact` y baja con `download-artifact`, usando `needs` para el orden.",
      "En una matriz, incluye los valores en el nombre del artefacto: deben ser únicos.",
      "Caché para ir más rápido (puede faltar); artefacto para resultados que se necesitan.",
    ],
    practice: ["github-actions-matriz-y-artefactos"],
  },
  {
    slug: "github-actions-secretos-y-variables",
    title: "Secretos y variables: configuración sin filtraciones",
    summary: "Guarda configuración y credenciales en el nivel correcto (organización, repositorio o entorno) y úsalas en un step sin filtrarlas en los logs.",
    skillId: "github-actions",
    level: "intermedio",
    minutes: 8,
    module: "Secretos, permisos y despliegues",
    objective: "guardar configuración y credenciales en el nivel correcto y usarlas en un step sin filtrarlas.",
    blocks: [
      {
        type: "p",
        text: "Para publicar tu paquete necesitas un token de npm. La tentación es pegarlo en el workflow. Pero el workflow está en el repositorio, y cualquiera con acceso al código vería el token. Si el repositorio es público, el mundo entero.",
      },
      {
        type: "term",
        term: "Secreto",
        definition: "un valor sensible, como una contraseña o un token, que GitHub guarda cifrado y oculta en los logs. Se lee con `secrets.NOMBRE`.",
      },
      {
        type: "term",
        term: "Variable",
        definition: "un valor de configuración que no es sensible, como una región o una URL, visible en los logs. Se lee con `vars.NOMBRE`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio. La dirección y el número de piso pueden estar en la puerta: son variables. La llave no se pega en la puerta: se guarda en un llavero que solo tienen algunos. Ese llavero son los secretos.",
      },
      { type: "h2", text: "Tres niveles" },
      {
        type: "compare",
        caption: "Dónde puede vivir un secreto o una variable",
        columns: ["Quién lo ve", "Úsalo para"],
        rows: [
          { label: "Organización", values: ["Los repositorios que elijas", "Valores compartidos por varios proyectos"] },
          { label: "Repositorio", values: ["Todos los workflows del repo", "Lo que usa todo el proyecto"] },
          { label: "Entorno", values: ["Solo jobs con ese environment", "Credenciales de producción"] },
        ],
      },
      {
        type: "p",
        text: "Si el mismo nombre existe en varios niveles, gana el más específico: entorno, después repositorio, después organización. Los creas en **Settings → Secrets and variables → Actions**, o con la CLI: `gh secret set NPM_TOKEN` y `gh variable set REGION --body sa-east-1`.",
      },
      {
        type: "check",
        question: "Tienes un token que puede desplegar en producción. ¿En qué nivel conviene guardarlo?",
        options: [
          "En la organización, así todos los repositorios lo tienen y nadie tiene que copiarlo a mano.",
          "En un entorno `produccion`, para que solo lo reciban los jobs que despliegan ahí.",
          "Como variable, para poder verlo en los logs si el despliegue falla.",
        ],
        answer: 1,
        explanation: "Un secreto de entorno solo llega a los jobs que declaran ese entorno y, como verás pronto, puede exigir una aprobación. Es el lugar natural para lo más sensible.",
      },
      { type: "h2", text: "Cómo usarlos sin filtrarlos" },
      {
        type: "code",
        lang: "yaml",
        code: `jobs:
  publicar:
    runs-on: ubuntu-latest
    env:
      REGION: \${{ vars.REGION }}              # variable: no sensible
    steps:
      - uses: actions/checkout@v7
      - name: Publicar en npm
        env:
          NODE_AUTH_TOKEN: \${{ secrets.NPM_TOKEN }}   # solo en este step
        run: npm publish`,
        caption: "El secreto entra como variable de entorno del step que lo necesita, no escrito dentro del comando.",
      },
      {
        type: "p",
        text: "Pasa el secreto con `env` solo en el step que lo usa. Así ningún otro paso, ni ninguna acción de terceros que uses en el job, lo recibe sin necesidad. GitHub oculta el valor exacto en los logs y lo reemplaza por `***`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El ocultamiento es un parche, no una garantía. Si el secreto se transforma (en base64, partido en pedazos) ya no se reconoce. Nunca lo imprimas, ni uses modos de depuración como `set -x` en pasos con secretos. Si generas un valor sensible durante el run, ocúltalo con `echo \"::add-mask::$VALOR\"`.",
      },
      {
        type: "try",
        prompt: "Revisas un workflow y encuentras `run: curl -H \"Authorization: Bearer ${{ secrets.API_TOKEN }}\" https://api.ejemplo.com`. ¿Qué cambiarías?",
        answer: "Pasar el secreto por `env` en ese step (`env: API_TOKEN: ${{ secrets.API_TOKEN }}`) y usar `$API_TOKEN` dentro del comando. Así el valor no queda escrito en el script que GitHub genera, y es más fácil auditar qué steps reciben el secreto.",
      },
      { type: "h2", text: "Secretos y forks" },
      {
        type: "p",
        text: "Cuando alguien abre un PR desde un **fork**, una copia del repositorio en su propia cuenta, el workflow de `pull_request` no recibe tus secretos. Es a propósito: el código del PR lo escribió alguien que no conoces. Diseña el CI para que los tests corran sin secretos.",
      },
      {
        type: "check",
        question: "En tu proyecto de código abierto, los PRs de colaboradores externos fallan porque el test intenta leer `secrets.API_KEY` y llega vacío. ¿Qué haces?",
        options: [
          "Escribir la clave directamente en el workflow para que funcione en todos los PRs, también en los externos.",
          "Que esos tests no dependan del secreto, por ejemplo con un servicio simulado, y dejar lo que usa credenciales para después.",
          "Pedirles a los colaboradores que agreguen el secreto en su fork, así sus PRs lo reciben como los tuyos.",
        ],
        answer: 1,
        explanation: "No recibir secretos en PRs de forks es una protección. Lo correcto es que el CI de PRs funcione sin ellos; los pasos con credenciales corren en `main`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hay un secreto que nunca creas: GitHub le da a cada job un token para hablar con tu propio repositorio. En la próxima lección vas a ver qué puede hacer y cómo limitarlo.",
      },
    ],
    keyTakeaways: [
      "Secretos para credenciales (cifrados y ocultos en logs); variables para configuración no sensible.",
      "Gana el nivel más específico: entorno, repositorio y organización; producción va en entornos.",
      "Pasa cada secreto por `env` solo al step que lo usa y nunca lo imprimas.",
      "Los PRs desde forks no reciben secretos: el CI de PRs debe funcionar sin ellos.",
    ],
  },
  {
    slug: "github-actions-github-token-y-permisos",
    title: "El GITHUB_TOKEN y sus permisos",
    summary: "Qué es el GITHUB_TOKEN, qué puede hacer y cómo darle a cada job solo los permisos que necesita con la clave permissions.",
    skillId: "github-actions",
    level: "intermedio",
    minutes: 7,
    module: "Secretos, permisos y despliegues",
    objective: "dar al token de cada job solo los permisos que necesita.",
    blocks: [
      {
        type: "p",
        text: "Tu workflow comenta en el PR con el resultado de los tests. Funciona sin que hayas creado ningún token. ¿Cómo se autentica? GitHub le entrega a cada job un token. La pregunta importante es qué más puede hacer ese token.",
      },
      {
        type: "term",
        term: "GITHUB_TOKEN",
        definition: "un token que GitHub crea para cada job, con acceso solo al repositorio actual y que deja de servir cuando el job termina.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la tarjeta de un hotel. Abre solo tu habitación y vence al hacer el check-out. La clave `permissions` decide si esa tarjeta abre solo la puerta o también el minibar y la caja fuerte. Cuantas menos puertas abra, menos daño hace si alguien la roba.",
      },
      { type: "h2", text: "Declarar permisos" },
      {
        type: "code",
        lang: "yaml",
        code: `permissions:
  contents: read              # todo el workflow: solo leer el código

jobs:
  test:
    runs-on: ubuntu-latest    # hereda contents: read
    steps:
      - uses: actions/checkout@v7
      - run: npm ci && npm test
  comentar:
    needs: test
    runs-on: ubuntu-latest
    permissions:
      pull-requests: write    # solo este job puede comentar
    steps:
      - run: gh pr comment "$PR" --repo "$GITHUB_REPOSITORY" --body "Tests OK"
        env:
          GH_TOKEN: \${{ github.token }}
          PR: \${{ github.event.pull_request.number }}`,
        caption: "Permiso mínimo para todo el workflow y un permiso extra solo donde hace falta.",
      },
      {
        type: "list",
        items: [
          "`permissions` arriba de todo aplica a todos los jobs.",
          "`permissions` dentro de un job reemplaza al del workflow para ese job.",
          "Lo que no listes queda en `none`: sin acceso.",
          "El token se lee con `github.token` o `secrets.GITHUB_TOKEN`; son el mismo.",
        ],
      },
      {
        type: "term",
        term: "Mínimo privilegio",
        definition: "dar a cada pieza solo los permisos que necesita para su tarea, y nada más.",
      },
      {
        type: "check",
        question: "El workflow tiene `permissions: contents: read` arriba, y el job `comentar` declara solo `pull-requests: write`. ¿Qué permisos tiene ese job?",
        options: [
          "`contents: read` y `pull-requests: write`, sumados: el job hereda lo de arriba y agrega lo suyo.",
          "Solo `pull-requests: write`: el bloque del job reemplaza al del workflow y lo demás queda en `none`.",
          "Todos los permisos, porque declaró uno de escritura y eso activa el modo de escritura completo.",
        ],
        answer: 1,
        explanation: "Los permisos del job no se suman a los del workflow: los reemplazan. Si ese job también hiciera checkout, tendrías que agregar `contents: read`.",
      },
      { type: "h2", text: "Permisos comunes" },
      {
        type: "compare",
        caption: "Qué permiso pide cada tarea típica",
        columns: ["Permiso"],
        rows: [
          { label: "Hacer checkout del código", values: ["contents: read"] },
          { label: "Comentar o etiquetar un PR", values: ["pull-requests: write"] },
          { label: "Crear un release o hacer push", values: ["contents: write"] },
          { label: "Publicar en GitHub Packages", values: ["packages: write"] },
          { label: "Pedir un token OIDC para la nube", values: ["id-token: write"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "`actions/checkout` guarda el token en la configuración de Git del runner para que puedas hacer push. Si ningún paso lo necesita, usa `persist-credentials: false` en el `with` del checkout: así otras herramientas del job no lo encuentran.",
      },
      {
        type: "p",
        text: "Dos detalles más. Primero, en la configuración del repositorio o de la organización puedes poner el permiso por defecto del token en solo lectura: así los workflows que no declaran `permissions` no reciben escritura. Segundo, lo que hace el `GITHUB_TOKEN`, como un push, no dispara otros workflows. Eso evita bucles infinitos.",
      },
      {
        type: "try",
        prompt: "Un workflow tiene `permissions: write-all`. Solo hace checkout, corre tests y, en un job aparte, crea un release al etiquetar. Reescribe sus permisos con mínimo privilegio.",
        answer: "Arriba: `permissions: contents: read`. En el job del release: `permissions: contents: write`, porque crear un release escribe en el repositorio. El job de tests se queda con `contents: read` heredado.",
      },
      {
        type: "check",
        question: "Un atacante logra ejecutar código en el job de tests, que solo tiene `contents: read`. ¿Qué puede hacer con el `GITHUB_TOKEN`?",
        options: [
          "Hacer push de código malicioso a `main`, porque el token tiene acceso al repositorio.",
          "Leer el código del repositorio, pero no modificarlo, y solo mientras dure el job.",
          "Acceder a todos los repositorios de la organización mientras el token siga activo.",
        ],
        answer: 1,
        explanation: "El token solo vale para este repositorio, vence al terminar el job y, con `contents: read`, no puede escribir. Por eso los permisos mínimos limitan el daño.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Otro problema común en los PRs: subes tres commits seguidos y quedan tres runs corriendo, aunque solo importa el último. En la próxima lección vas a resolverlo con `concurrency`.",
      },
    ],
    keyTakeaways: [
      "Cada job recibe un `GITHUB_TOKEN` para el repositorio actual que vence al terminar el job.",
      "Declara `permissions: contents: read` arriba y amplía por job solo donde haga falta.",
      "Los permisos de un job reemplazan a los del workflow; lo no listado queda en `none`.",
      "Usa `persist-credentials: false` en checkout si ningún paso necesita hacer push.",
    ],
  },
  {
    slug: "github-actions-concurrency",
    title: "Concurrency: un run a la vez",
    summary: "Cancela runs viejos de un pull request para ahorrar minutos y evita que dos despliegues se pisen con concurrency y cancel-in-progress.",
    skillId: "github-actions",
    level: "intermedio",
    minutes: 6,
    module: "Secretos, permisos y despliegues",
    objective: "cancelar runs viejos de un PR y evitar que dos despliegues se pisen.",
    blocks: [
      {
        type: "p",
        text: "Subes un commit al PR, notas un error y subes otro a los dos minutos. Ahora hay dos runs: el primero prueba código que ya no existe. En los despliegues es peor: si dos runs despliegan a la vez, el más lento puede pisar al más nuevo.",
      },
      {
        type: "term",
        term: "Grupo de concurrencia",
        definition: "un nombre que eliges para agrupar runs o jobs. Dentro de un grupo, solo uno corre a la vez.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un probador de ropa con una sola puerta. Solo entra una persona a la vez, y en la fila espera como mucho una más. Si llega alguien nuevo, toma el lugar del que esperaba. Con `cancel-in-progress`, además, el nuevo hace salir al que estaba adentro.",
      },
      { type: "h2", text: "En el CI de PRs: cancelar lo viejo" },
      {
        type: "code",
        lang: "yaml",
        code: `concurrency:
  group: ci-\${{ github.workflow }}-\${{ github.event.pull_request.number || github.ref }}
  cancel-in-progress: true`,
        caption: "Un grupo por workflow y por PR: cada push nuevo cancela el run anterior del mismo PR.",
      },
      {
        type: "list",
        items: [
          "`github.workflow` separa este workflow de otros, para que no se cancelen entre sí.",
          "`github.event.pull_request.number || github.ref` usa el número del PR, y si no hay PR, la rama.",
          "`cancel-in-progress: true` cancela el run en curso cuando llega uno nuevo.",
        ],
      },
      {
        type: "check",
        question: "Usas `group: ${{ github.ref }}` en el workflow de tests y en el de lint. ¿Qué problema aparece?",
        options: [
          "Ninguno, cada workflow tiene su propio grupo aunque los dos usen la misma expresión.",
          "Los dos workflows comparten grupo en la misma rama y se cancelan entre sí.",
          "El grupo no puede usar expresiones y el workflow falla al validarse.",
        ],
        answer: 1,
        explanation: "El grupo es solo un nombre. Si dos workflows generan el mismo, compiten. Incluye `github.workflow` para separarlos.",
      },
      { type: "h2", text: "En despliegues: esperar, nunca cancelar" },
      {
        type: "code",
        lang: "yaml",
        code: `jobs:
  deploy:
    runs-on: ubuntu-latest
    concurrency:
      group: deploy-produccion
      cancel-in-progress: false   # el nuevo espera; no corta al que está desplegando
    steps:
      - run: ./scripts/desplegar.sh`,
      },
      {
        type: "p",
        text: "Un despliegue cortado a la mitad puede dejar el sistema en un estado raro: la mitad de los servidores con la versión nueva y la otra mitad con la vieja. Por eso en despliegues se usa un grupo fijo por entorno y `cancel-in-progress: false`. El nuevo run espera su turno.",
      },
      {
        type: "compare",
        caption: "La misma herramienta, dos configuraciones",
        columns: ["CI de PRs", "Despliegue"],
        rows: [
          { label: "Grupo", values: ["Por workflow y por PR", "Fijo por entorno"] },
          { label: "cancel-in-progress", values: ["true: lo viejo ya no sirve", "false: no cortar a la mitad"] },
          { label: "Dónde", values: ["Nivel de workflow", "Nivel de job o de workflow"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "`concurrency` funciona a nivel de workflow o de job. Si un mismo workflow prueba y despliega, pon la cancelación en los jobs de tests y un grupo propio, sin cancelar, en el job de despliegue.",
      },
      {
        type: "try",
        prompt: "Combina lo de las dos últimas lecciones. Para un workflow de PRs con jobs `test` y `comentar`, escribe la configuración de `permissions` y `concurrency` a nivel de workflow, y lo que agregarías a cada job.",
        answer: "Arriba: `permissions: contents: read` y `concurrency` con `group: ci-${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}` y `cancel-in-progress: true`. En `comentar`: `permissions` con `pull-requests: write` (y `contents: read` si hace checkout). En ambos: `timeout-minutes` y `persist-credentials: false` en cada checkout.",
      },
      {
        type: "check",
        question: "Hay un despliegue a producción en curso y alguien integra otro cambio a `main`. El job usa `group: deploy-produccion` con `cancel-in-progress: false`. ¿Qué pasa?",
        options: [
          "El despliegue en curso se cancela y empieza el nuevo con el último commit.",
          "El nuevo despliegue espera a que termine el actual y después corre.",
          "Los dos despliegan a la vez, cada uno en su propio runner.",
        ],
        answer: 1,
        explanation: "Sin cancelación, el nuevo queda pendiente. Si llegara un tercero, reemplazaría al pendiente: solo importa desplegar la versión más nueva.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes las piezas para desplegar con orden. En la próxima lección vas a sumar los entornos: staging y producción con sus propios secretos, ramas permitidas y una persona que aprueba.",
      },
    ],
    keyTakeaways: [
      "`concurrency` agrupa runs o jobs por nombre; dentro de un grupo corre uno a la vez.",
      "En PRs, un grupo por workflow y PR con `cancel-in-progress: true` ahorra minutos.",
      "En despliegues, un grupo fijo por entorno con `cancel-in-progress: false`.",
      "Incluye `github.workflow` en el grupo para que distintos workflows no se cancelen.",
    ],
    practice: ["github-actions-permisos-y-concurrencia"],
  },
];

export default lessons;
