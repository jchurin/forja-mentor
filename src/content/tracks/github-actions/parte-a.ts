import type { Lesson } from "../../types";

/** GitHub Actions, formato guiado. Lecciones 1–8. Plan: docs/curriculum/github-actions.md */
const lessons: Lesson[] = [
  {
    slug: "github-actions-que-es-integracion-continua",
    title: "Qué es la integración continua (y por qué automatizarla)",
    summary: "Entiende qué problema resuelve un CI con un caso real: un equipo, un pull request roto y una máquina que prueba cada cambio por ti.",
    skillId: "github-actions",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar qué problema resuelve la integración continua y qué hace GitHub Actions cuando subes un cambio a tu repositorio.",
    blocks: [
      {
        type: "p",
        text: "Imagina un equipo de cuatro personas que mantiene la app de una tienda online. Ana termina una mejora en el carrito, la prueba en su computadora y la integra. Al día siguiente, el pago no funciona. Ana olvidó correr los tests, y los tests que sí corrió usaban una versión de Node distinta a la del servidor.",
      },
      {
        type: "p",
        text: "Nadie hizo nada raro. El problema es que «correr los tests antes de integrar» dependía de la memoria de cada persona y de cómo estaba configurada cada computadora. Cuantas más personas y más cambios, más seguro es que algún día alguien se lo salte.",
      },
      {
        type: "term",
        term: "Integración continua (CI)",
        definition: "la práctica de probar automáticamente cada cambio que alguien quiere sumar al proyecto, en una máquina limpia, antes de integrarlo con el resto del código.",
      },
      { type: "h2", text: "Una máquina que no se olvida" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control de calidad de una fábrica de galletas. No se confía en que cada operario «mire bien»: cada paquete pasa por la misma balanza y el mismo detector, siempre. El CI es esa balanza para tu código. La analogía se rompe en un punto: el CI solo detecta lo que tus tests revisan.",
      },
      {
        type: "p",
        text: "Con CI, cada vez que alguien sube un cambio, una computadora prestada arranca desde cero, descarga el código, instala las dependencias y corre los tests. Si algo falla, el cambio queda marcado en rojo y todo el equipo lo ve antes de integrarlo.",
      },
      {
        type: "diagram",
        caption: "El recorrido de un cambio con CI: la máquina prueba antes de que el cambio llegue a la rama principal.",
        layout: "flow",
        nodes: [
          { label: "Subes un cambio", sub: "push o pull request" },
          { label: "GitHub lo detecta", sub: "evento" },
          { label: "Máquina limpia", sub: "instala y prueba", highlight: true },
          { label: "Verde o rojo", sub: "visible en el PR" },
          { label: "Se integra", sub: "solo si está verde" },
        ],
      },
      {
        type: "check",
        question: "En el equipo de Ana, todos corren los tests en su computadora antes de integrar. ¿Qué agrega un CI que eso no da?",
        options: [
          "Que los tests sean más rápidos que en una computadora personal, porque los runners son más potentes.",
          "Que los tests corran siempre, para cada cambio, en un entorno idéntico y limpio.",
          "Que ya no haga falta escribir tests, porque el CI revisa el código solo.",
        ],
        answer: 1,
        explanation: "El valor del CI no es la velocidad: es que no depende de la memoria ni de la configuración de nadie. Y sin tests no hay nada que el CI pueda revisar.",
      },
      { type: "h2", text: "Dónde entra GitHub Actions" },
      {
        type: "p",
        text: "Hay muchas herramientas de CI: GitLab CI, Jenkins, CircleCI. **GitHub Actions** es la que viene integrada en GitHub. Su ventaja es que vive donde ya está tu código: los resultados aparecen dentro del pull request y no necesitas otra cuenta ni otro servidor.",
      },
      {
        type: "term",
        term: "Workflow",
        definition: "un archivo de texto en tu repositorio que le dice a GitHub qué hacer y cuándo: por ejemplo, «cuando alguien abra un pull request, corre los tests».",
      },
      {
        type: "p",
        text: "Los workflows se escriben en archivos dentro de la carpeta `.github/workflows/`. Como son parte del repositorio, se revisan en pull requests igual que el código: si alguien cambia el CI, el equipo lo ve.",
      },
      {
        type: "term",
        term: "Despliegue continuo (CD)",
        definition: "dar un paso más que el CI: si las pruebas pasan, publicar automáticamente el cambio en un servidor donde lo usan las personas.",
      },
      {
        type: "compare",
        caption: "Lo que cambia en el día a día con un CI",
        columns: ["Sin CI", "Con CI"],
        rows: [
          { label: "¿Quién corre los tests?", values: ["Quien se acuerde", "Una máquina, en cada cambio"] },
          { label: "¿En qué entorno?", values: ["El de cada computadora", "Siempre el mismo, limpio"] },
          { label: "¿Cuándo te enteras de un error?", values: ["Cuando ya está en producción", "Antes de integrar"] },
        ],
      },
      {
        type: "try",
        prompt: "Piensa en un proyecto tuyo o de tu trabajo. Escribe tres cosas que haces a mano antes de dar un cambio por terminado (correr tests, revisar formato, compilar…). ¿Cuáles podría hacer una máquina?",
        answer: "Casi todo lo repetible: correr tests, revisar el formato con un linter, verificar que compila, construir la versión final. Lo que sigue necesitando a una persona es revisar si el cambio tiene sentido: eso queda para la revisión del pull request.",
      },
      {
        type: "callout",
        tone: "info",
        text: "GitHub Actions es gratis en repositorios públicos con las máquinas estándar. En repositorios privados, cada plan incluye una cantidad de minutos por mes y el excedente se paga. Lo verás en detalle en la lección de rendimiento y costo.",
      },
      {
        type: "check",
        question: "Una startup quiere que, cada vez que se aprueba un cambio en la rama principal, la web nueva se publique sola. ¿Qué está pidiendo?",
        options: [
          "Integración continua: probar cada cambio automáticamente antes de integrarlo.",
          "Despliegue continuo: publicar automáticamente lo que pasó las pruebas.",
          "Un servidor más potente para publicar la web en menos tiempo.",
        ],
        answer: 1,
        explanation: "Publicar automáticamente es despliegue continuo. Se apoya en el CI: solo tiene sentido publicar solo lo que antes fue probado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué problema resuelve un CI. En la próxima lección vas a escribir tu primer workflow, línea por línea, y vas a conocer las cuatro piezas que tiene cualquier workflow: evento, job, step y runner.",
      },
    ],
    keyTakeaways: [
      "La integración continua prueba cada cambio automáticamente, en una máquina limpia, antes de integrarlo.",
      "Su valor es que no depende de la memoria ni de la computadora de nadie.",
      "GitHub Actions es el CI integrado en GitHub; sus workflows son archivos en `.github/workflows/`.",
      "El despliegue continuo publica solo lo que pasó las pruebas.",
    ],
  },
  {
    slug: "github-actions-tu-primer-workflow",
    title: "Tu primer workflow: evento, job, step y runner",
    summary: "Escribe un workflow que corre los tests en cada push y entiende sus cuatro piezas: el evento, el job, los steps y el runner.",
    skillId: "github-actions",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "crear un workflow que corre los tests en cada push y nombrar sus partes: evento, job, step y runner.",
    blocks: [
      {
        type: "p",
        text: "Tienes un proyecto en GitHub con tests y quieres que se corran solos cada vez que alguien sube un cambio. Para eso basta un archivo de unas quince líneas. Vamos a escribirlo y a entender cada parte.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `# .github/workflows/ci.yml
name: CI                      # nombre visible en GitHub
on: push                      # evento: cuándo se ejecuta
jobs:
  test:                       # un job llamado "test"
    runs-on: ubuntu-latest    # runner: en qué máquina
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7   # step: descarga tu código
      - run: npm ci                 # step: instala dependencias
      - run: npm test               # step: corre los tests`,
        caption: "Un workflow mínimo. El archivo va en la carpeta .github/workflows/ de tu repositorio.",
      },
      {
        type: "p",
        text: "Guarda el archivo en `.github/workflows/ci.yml`, haz commit y push. A partir de ese momento, cada push dispara una ejecución que puedes ver en la pestaña **Actions** de tu repositorio.",
      },
      { type: "h2", text: "Las cuatro piezas" },
      {
        type: "term",
        term: "Evento",
        definition: "lo que pasa en tu repositorio y dispara el workflow, como un push o la apertura de un pull request. Se declara en la clave `on`.",
      },
      {
        type: "term",
        term: "Runner",
        definition: "la máquina virtual que GitHub te presta para ejecutar el trabajo. Arranca limpia y se destruye al terminar.",
      },
      {
        type: "term",
        term: "Job",
        definition: "un grupo de pasos que se ejecuta de principio a fin en un mismo runner.",
      },
      {
        type: "term",
        term: "Step",
        definition: "cada paso de un job. Puede ser un comando de terminal (`run`) o una acción ya hecha por otra persona (`uses`).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como una receta de cocina. El evento es «cuando lleguen los invitados». El runner es una cocina alquilada, vacía y limpia. El job es preparar un plato, y los steps son los pasos de la receta, en orden. Al terminar, la cocina se devuelve: nada queda guardado para la próxima vez.",
      },
      {
        type: "diagram",
        caption: "Un workflow contiene jobs, y cada job contiene steps que corren en orden dentro de un runner.",
        layout: "nested",
        root: {
          label: "Workflow «CI»",
          sub: "on: push",
          children: [
            {
              label: "Job «test»",
              sub: "runner: ubuntu-latest",
              highlight: true,
              children: [{ label: "checkout" }, { label: "npm ci" }, { label: "npm test" }],
            },
          ],
        },
      },
      {
        type: "check",
        question: "Tu workflow tiene dos steps: `npm ci` y luego `npm test`. ¿Por qué hace falta un step de checkout antes que ellos?",
        options: [
          "Porque el runner arranca vacío: sin checkout, tu código no está en la máquina.",
          "Porque checkout instala Node y las herramientas que usan `npm ci` y `npm test`.",
          "No hace falta: GitHub copia el código del repositorio solo al iniciar el job.",
        ],
        answer: 0,
        explanation: "El runner es una máquina limpia. `actions/checkout` descarga tu repositorio en ella; sin ese paso, `npm ci` no encuentra el `package.json`.",
      },
      { type: "h2", text: "Cómo se lee el archivo" },
      {
        type: "list",
        items: [
          "`name`: el nombre que verás en la pestaña Actions y en los pull requests.",
          "`on`: el evento. Aquí, cualquier push a cualquier rama.",
          "`jobs`: los trabajos. Cada uno tiene un nombre que eliges (`test`).",
          "`runs-on`: el tipo de runner. `ubuntu-latest` es Linux, el más usado y el más barato.",
        ],
      },
      {
        type: "p",
        text: "Dentro del job, `steps` es una lista. Los pasos corren en orden y comparten el disco del runner: lo que instala `npm ci` lo encuentra `npm test`. Si un paso falla, los siguientes no se ejecutan y el job queda en rojo.",
      },
      {
        type: "p",
        text: "¿Cuándo «falla» un paso? Cuando el comando termina con un código de salida distinto de cero. Así funcionan los programas en la terminal: cero significa «todo bien» y cualquier otro número, «algo salió mal». Los frameworks de tests ya devuelven un código distinto de cero si algún test falla.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Agrega siempre `timeout-minutes` a tus jobs. Si un test se cuelga, sin ese límite el job puede quedar horas corriendo y gastando minutos.",
      },
      {
        type: "try",
        prompt: "Mira el workflow de arriba. ¿Qué tendrías que cambiar para que se ejecute también cuando alguien abre un pull request? Piensa en qué clave tocarías.",
        answer: "La clave `on`. En lugar de `on: push` puedes escribir una lista: `on: [push, pull_request]`. En la lección de eventos vas a ver cómo filtrar por rama para no correr el CI dos veces por el mismo cambio.",
      },
      {
        type: "check",
        question: "Un workflow tiene `on: push` y un job con los steps checkout, `npm ci`, `npm run lint` y `npm test`. El lint encuentra un error. ¿Qué pasa?",
        options: [
          "Se ejecutan todos los pasos igual y al final se muestran juntos todos los errores.",
          "El job se detiene en el lint, `npm test` no corre y el job queda en rojo.",
          "GitHub ignora el error del lint porque no es un test.",
        ],
        answer: 1,
        explanation: "Por defecto, un paso que falla detiene el job. Es lo que quieres casi siempre: no tiene sentido seguir si algo anterior ya falló.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El archivo que escribiste está en YAML, un formato donde los espacios importan. Antes de agregar más cosas, en la próxima lección vas a ver sus reglas y las trampas que hacen fallar a quien empieza.",
      },
    ],
    keyTakeaways: [
      "Un workflow es un archivo en `.github/workflows/` que define evento, jobs y steps.",
      "El evento (`on`) dice cuándo corre; el runner (`runs-on`) dice en qué máquina.",
      "Los steps de un job corren en orden y comparten el disco; si uno falla, el job se detiene.",
      "El runner arranca vacío: el primer paso casi siempre es `actions/checkout`.",
    ],
  },
  {
    slug: "github-actions-yaml-sin-sorpresas",
    title: "YAML sin sorpresas",
    summary: "Las reglas de YAML que necesitas para escribir workflows: indentación, listas, mapas, comillas y textos de varias líneas, y cómo validarlo.",
    skillId: "github-actions",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "leer y escribir el YAML de un workflow sin errores de indentación, listas o comillas, y validarlo antes de subirlo.",
    blocks: [
      {
        type: "p",
        text: "Subes tu workflow, entras a la pestaña Actions y ves un error: «Invalid workflow file». El problema era un espacio de más. Con YAML pasa seguido al empezar, pero sus reglas son pocas y se aprenden rápido.",
      },
      {
        type: "term",
        term: "YAML",
        definition: "un formato de texto para escribir datos ordenados con sangría, pensado para que lo lean personas. Los workflows de GitHub Actions se escriben en YAML.",
      },
      { type: "h2", text: "Tres piezas: mapas, listas y textos" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el índice de un libro. Los capítulos están a la izquierda y las secciones de cada capítulo, un poco más adentro. La sangría te dice qué pertenece a qué. En YAML pasa lo mismo, con una diferencia: la sangría es obligatoria y debe ser exacta.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `name: CI                 # mapa: clave: valor
on: [push, pull_request] # lista en una línea
jobs:
  test:                  # 2 espacios: "test" está dentro de "jobs"
    runs-on: ubuntu-latest
    steps:               # lista: cada ítem empieza con "- "
      - run: npm ci
      - name: Tests
        run: |           # texto de varias líneas
          npm test
          npm run lint`,
        caption: "Las tres estructuras de YAML que aparecen en cualquier workflow.",
      },
      {
        type: "list",
        items: [
          "**Mapa:** pares `clave: valor`. Lleva un espacio después de los dos puntos.",
          "**Lista:** cada elemento empieza con un guion y un espacio (`- `), o va entre corchetes en una línea.",
          "**Sangría:** siempre con espacios, nunca con tabulaciones. Lo habitual son dos espacios por nivel.",
          "**Texto de varias líneas:** `|` conserva los saltos de línea; ideal para varios comandos en un `run`.",
        ],
      },
      {
        type: "check",
        question: "En el ejemplo, el step `- name: Tests` tiene debajo `run: |` alineado con `name`. ¿Qué significa esa alineación?",
        options: [
          "Que `run` es otro step distinto, el siguiente de la lista.",
          "Que `name` y `run` son claves del mismo step.",
          "Que `run` está dentro de `name`, como un valor anidado.",
        ],
        answer: 1,
        explanation: "Lo que está a la misma altura pertenece al mismo nivel. Como `run` está alineado con `name` y no empieza con guion, ambos describen el mismo step.",
      },
      { type: "h2", text: "Las trampas más comunes" },
      {
        type: "p",
        text: "YAML intenta adivinar el tipo de cada valor, y a veces adivina mal. La trampa clásica son las versiones: `3.10` se lee como el número 3,1, porque el cero final de un decimal no cuenta. Tu workflow terminaría instalando Python 3.1.",
      },
      {
        type: "compare",
        caption: "Valores que YAML interpreta distinto a lo que esperas",
        columns: ["Escribes", "YAML entiende", "Solución"],
        rows: [
          { label: "Versión", values: ["python-version: 3.10", "el número 3.1", "\"3.10\" entre comillas"] },
          { label: "Cron", values: ["cron: */5 * * * *", "error: * tiene otro significado", "\"*/5 * * * *\""] },
          { label: "Texto con dos puntos", values: ["run: echo hora: 10", "puede romper el mapa", "usa | o comillas"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: mezclar tabulaciones y espacios, o copiar un ejemplo de internet que trae otra sangría. Configura tu editor para insertar espacios al presionar Tab en archivos `.yml`.",
      },
      {
        type: "try",
        prompt: "Este fragmento falla. Encuentra los dos errores: tienes `steps:` y, en la línea de abajo, sin ninguna sangría, `- run: npm ci`. En la siguiente, con tres espacios, `-run: npm test`.",
        answer: "Primero, los ítems de `steps` deben ir más adentro que `steps` (por ejemplo, dos espacios). Segundo, falta el espacio después del guion: `-run` no es un ítem de lista; debe ser `- run`. Además, ambos ítems deben tener exactamente la misma sangría.",
      },
      { type: "h2", text: "Valida antes de subir" },
      {
        type: "term",
        term: "Linter",
        definition: "un programa que lee tu archivo y te avisa de errores y malas prácticas antes de ejecutarlo.",
      },
      {
        type: "p",
        text: "No esperes a que GitHub te diga que el archivo es inválido. Dos herramientas te ahorran viajes: la extensión oficial de GitHub Actions para VS Code, que subraya errores mientras escribes, y `actionlint`, un linter de workflows que revisa sintaxis, expresiones y errores comunes desde la terminal.",
      },
      {
        type: "check",
        question: "Tu workflow instala Python con `python-version: 3.10`, pero el log muestra que se instaló otra versión. ¿Cuál es la causa más probable?",
        options: [
          "GitHub no tiene Python 3.10 disponible e instala la más cercana.",
          "YAML leyó `3.10` como el número 3,1; hay que escribir `\"3.10\"` entre comillas.",
          "Falta un step de checkout, y sin él setup-python usa la versión por defecto.",
        ],
        answer: 1,
        explanation: "Es la trampa más famosa de YAML en CI. Poner las versiones entre comillas evita que se interpreten como números.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes escribir YAML válido. En la próxima lección vas a usar acciones, los bloques reutilizables que instalan lenguajes y preparan el runner, y vas a armar un CI completo para un proyecto Node.",
      },
    ],
    keyTakeaways: [
      "YAML usa sangría con espacios para indicar qué pertenece a qué; nunca uses tabulaciones.",
      "Los mapas son `clave: valor`, las listas empiezan con `- ` y `|` permite textos de varias líneas.",
      "Pon entre comillas las versiones y los crons para que YAML no los interprete mal.",
      "Valida con la extensión del editor o con `actionlint` antes de hacer push.",
    ],
  },
  {
    slug: "github-actions-usar-acciones",
    title: "Usar acciones: checkout, setup y with",
    summary: "Usa acciones con uses y with, fija su versión y arma el CI de un proyecto Node con setup-node y caché de npm.",
    skillId: "github-actions",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "usar una acción con `uses` y `with`, elegir una versión fija y armar el CI de un proyecto Node con caché de npm.",
    blocks: [
      {
        type: "p",
        text: "Tu primer workflow corrió `npm ci`, pero ¿qué versión de Node usó? La que traía el runner, que puede no ser la de tu proyecto y que cambia con el tiempo. Instalar Node a mano con comandos sería largo. Para eso existen las acciones.",
      },
      {
        type: "term",
        term: "Acción",
        definition: "un paso reutilizable que alguien ya programó, como «descargar el código» o «instalar Node». La usas con `uses` en lugar de escribir los comandos tú.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como usar un electrodoméstico en lugar de cocinar todo a mano. No necesitas saber cómo funciona la licuadora por dentro: la enchufas y eliges la velocidad. En una acción, la velocidad son los parámetros que le pasas con `with`.",
      },
      { type: "h2", text: "Anatomía de un uses" },
      {
        type: "code",
        lang: "yaml",
        code: `steps:
  - uses: actions/checkout@v7      # dueño/repositorio@versión
  - uses: actions/setup-node@v7
    with:                          # parámetros (inputs) de la acción
      node-version: 24
      cache: npm                   # guarda las descargas de npm entre runs
  - run: npm ci
  - run: npm test`,
        caption: "Checkout descarga el código; setup-node instala la versión de Node que pides.",
      },
      {
        type: "list",
        items: [
          "`actions/checkout`: la acción `checkout` del usuario `actions`, que es GitHub.",
          "`@v7`: la versión de la acción que quieres usar.",
          "`with`: los parámetros. Cada acción documenta los suyos en su página de GitHub.",
          "`cache: npm`: guarda los paquetes descargados para que el próximo run instale más rápido.",
        ],
      },
      {
        type: "term",
        term: "Input",
        definition: "un parámetro que una acción acepta para ajustar lo que hace, como la versión de Node que debe instalar.",
      },
      {
        type: "check",
        question: "Tu proyecto usa Node 22 y el workflow tiene `uses: actions/setup-node@v7` sin `with`. ¿Qué problema puede aparecer?",
        options: [
          "Ninguno: setup-node lee el `package.json` y siempre adivina la versión correcta.",
          "Que no quede claro qué versión de Node se usa; hay que indicarla con `node-version`.",
          "Que el checkout deje de funcionar, porque setup-node necesita que le pases la ruta del código.",
        ],
        answer: 1,
        explanation: "Sin `node-version` (o un archivo como `.nvmrc` que la acción lea), no controlas qué versión usa el CI. Declararla hace que el CI pruebe con la misma que producción.",
      },
      { type: "h2", text: "Siempre con una versión fija" },
      {
        type: "p",
        text: "Lo que va después de la `@` dice qué versión del código de la acción se ejecuta. Puedes poner una etiqueta de versión, como `@v7`, o el identificador exacto de un commit, llamado SHA. Lo que nunca debes poner es el nombre de una rama, como `@main`.",
      },
      {
        type: "compare",
        caption: "Qué poner después de la @",
        columns: ["Qué pasa"],
        rows: [
          { label: "@main", values: ["Cada run puede traer código distinto, sin revisión. Evítalo."] },
          { label: "@v7", values: ["Usa la última versión compatible de la v7. Cómodo para acciones oficiales."] },
          { label: "@ y el SHA de 40 caracteres", values: ["Siempre el mismo código exacto. Lo recomendado para acciones de terceros."] },
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Las acciones oficiales publican versiones mayores nuevas cada tanto (`v5`, `v6`, `v7`…). La forma de usarlas casi no cambia. Revisa el README de cada acción para ver su versión actual. Si un ejercicio te pide una versión concreta, como `@v4`, úsala: lo que aprendes es igual.",
      },
      {
        type: "try",
        prompt: "Escribe los steps de un CI para un proyecto Node que use Node 22, active la caché de npm, instale con `npm ci` y corra `npm test`. Usa versiones fijas en las acciones.",
        answer: "`- uses: actions/checkout@v7`, luego `- uses: actions/setup-node@v7` con `with:` `node-version: 22` y `cache: npm`, después `- run: npm ci` y `- run: npm test`. Usa `npm ci` y no `npm install`: instala exactamente lo del lockfile y falla si no coincide.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar `npm install` en CI. Puede actualizar versiones y modificar el lockfile, así que el CI no prueba lo mismo que tienes en el repositorio. En CI usa `npm ci`.",
      },
      {
        type: "check",
        question: "Encuentras `uses: un-usuario/deploy-tool@main` en el workflow de tu equipo. ¿Cuál es el riesgo principal?",
        options: [
          "Que la acción sea más lenta, porque hay que descargar la rama entera en cada run.",
          "Que cada ejecución use el código que haya en `main` ese día, sin que nadie lo revise.",
          "Ninguno, `main` es la rama más estable y la que el autor prueba antes de cada publicación.",
        ],
        answer: 1,
        explanation: "Una rama cambia todo el tiempo. Si el autor sube un error, o alguien compromete su cuenta, tu pipeline lo ejecuta sin aviso. Fija una versión, y para terceros, un SHA.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes un CI de verdad. Pero ¿qué haces cuando se pone en rojo? En la próxima lección vas a aprender a leer una ejecución, encontrar el paso que falló y relanzarla.",
      },
    ],
    keyTakeaways: [
      "Una acción es un paso reutilizable; se usa con `uses: dueño/repo@versión`.",
      "Los parámetros de una acción se pasan con `with`; cada acción documenta sus inputs.",
      "Fija siempre una versión (`@v7` o un SHA); nunca uses una rama como `@main`.",
      "En CI instala con `npm ci` y activa la caché de npm con `cache: npm` en setup-node.",
    ],
    practice: ["github-actions-primer-ci"],
  },
  {
    slug: "github-actions-leer-una-ejecucion",
    title: "Leer una ejecución y sus logs",
    summary: "Encuentra por qué falló un workflow: la pestaña Actions, los logs de cada paso, los checks del pull request y cómo relanzar un run.",
    skillId: "github-actions",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "encontrar por qué falló un workflow, relanzarlo y entender cómo se ve el resultado en el pull request.",
    blocks: [
      {
        type: "p",
        text: "Abres tu pull request y ves una cruz roja junto a «CI». Tu primera reacción puede ser volver a subir el mismo cambio y cruzar los dedos. Hay una forma mejor: el run te dice exactamente qué paso falló y por qué.",
      },
      {
        type: "term",
        term: "Run (ejecución)",
        definition: "cada vez que un workflow se dispara y se ejecuta. Tiene su número, sus jobs, sus logs y un resultado: éxito, fallo o cancelado.",
      },
      {
        type: "term",
        term: "Check",
        definition: "el resultado de un job que GitHub muestra en un pull request o un commit, con una marca verde, roja o amarilla (en curso).",
      },
      { type: "h2", text: "Del check rojo al paso culpable" },
      {
        type: "diagram",
        caption: "El camino para encontrar un error: del PR al run, del run al job y del job al paso.",
        layout: "flow",
        nodes: [
          { label: "Check rojo", sub: "en el pull request" },
          { label: "Details", sub: "abre el run" },
          { label: "Job fallido", sub: "marcado con una cruz" },
          { label: "Paso fallido", sub: "se abre solo", highlight: true },
          { label: "Últimas líneas", sub: "ahí está el error" },
        ],
      },
      {
        type: "p",
        text: "Desde el PR, haz clic en **Details** junto al check. Llegas al job, con la lista de pasos. El que falló aparece con una cruz y abierto. Baja hasta las últimas líneas antes del error: casi siempre ahí está el mensaje útil, como un test que falló o un archivo que no existe.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el ticket de una compra que salió mal. No lees el ticket entero: buscas la línea con el problema. En un log largo pasa igual. La línea que importa suele estar justo antes de «Process completed with exit code 1».",
      },
      {
        type: "check",
        question: "El log termina con «Error: Cannot find module 'express'» en el paso `npm test`. ¿Qué revisarías primero?",
        options: [
          "Si GitHub Actions está caído o tiene problemas para descargar paquetes de npm ese día.",
          "Si `express` está en el `package.json` y si el paso `npm ci` corrió antes.",
          "Si el runner tiene suficiente memoria para cargar todos los módulos.",
        ],
        answer: 1,
        explanation: "El mensaje dice que falta un módulo. Lo más probable es que no esté declarado como dependencia o que no se instalaron las dependencias. Los fallos de GitHub son raros; los de configuración, comunes.",
      },
      { type: "h2", text: "Relanzar sin subir nada" },
      {
        type: "p",
        text: "En la página del run hay un botón **Re-run jobs**. Puedes relanzar todos los jobs o solo los que fallaron. Sirve cuando el fallo fue algo externo y pasajero, como una descarga que se cortó. Si el error está en tu código, relanzar no lo arregla: corrige y sube el cambio.",
      },
      {
        type: "compare",
        caption: "¿Relanzar o corregir?",
        columns: ["Qué hacer"],
        rows: [
          { label: "Timeout de red o error 503 al descargar", values: ["Relanzar los jobs fallidos"] },
          { label: "Un test falla con un valor inesperado", values: ["Corregir el código o el test"] },
          { label: "«Invalid workflow file»", values: ["Corregir el YAML"] },
          { label: "Un test falla a veces sí y a veces no", values: ["Investigarlo: es un test inestable"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: relanzar una y otra vez hasta que se pone verde. Si un test pasa o falla al azar, el equipo deja de confiar en el CI. Anótalo y arréglalo; lo verás en la última lección.",
      },
      { type: "h2", text: "Checks obligatorios" },
      {
        type: "p",
        text: "En la configuración del repositorio puedes proteger la rama `main` y exigir que ciertos checks estén en verde antes de integrar un PR. Así el CI pasa de ser un aviso a ser una regla. Para elegir un check obligatorio necesitas que el job haya corrido al menos una vez.",
      },
      {
        type: "term",
        term: "Rama protegida",
        definition: "una rama, como `main`, con reglas configuradas: por ejemplo, que no se pueda integrar un PR sin revisión ni con checks en rojo.",
      },
      {
        type: "try",
        prompt: "Tu equipo tiene CI, pero a veces alguien integra un PR con el check en rojo «porque era urgente». ¿Qué configurarías para evitarlo?",
        answer: "Una regla de protección en `main` que exija el check del CI en verde antes de integrar (en GitHub: reglas de rama o rulesets). Así el botón de merge queda bloqueado mientras el CI falle.",
      },
      {
        type: "check",
        question: "Un run falló porque se cortó la descarga de un paquete. El código no cambió. ¿Qué es lo más razonable?",
        options: [
          "Relanzar solo los jobs fallidos desde la página del run.",
          "Hacer un commit vacío para disparar otro run completo del workflow.",
          "Desactivar el CI hasta que vuelva a funcionar.",
        ],
        answer: 0,
        explanation: "Para un fallo externo y pasajero, «Re-run failed jobs» es lo más rápido y no ensucia el historial con commits vacíos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora tu workflow corre en cada push. En el próximo módulo vas a decidir con precisión cuándo corre: en qué ramas, para qué archivos y con qué eventos.",
      },
    ],
    keyTakeaways: [
      "Un run es una ejecución de un workflow; sus jobs aparecen como checks en el PR.",
      "Para encontrar un error: Details, el job fallido, el paso abierto y sus últimas líneas.",
      "Relanza los jobs fallidos solo si el fallo fue externo; si es tu código, corrígelo.",
      "Una rama protegida puede exigir checks en verde para integrar.",
    ],
  },
  {
    slug: "github-actions-eventos-y-filtros",
    title: "Eventos y filtros: cuándo corre tu workflow",
    summary: "Elige qué eventos disparan un workflow y fíltralos por rama, carpeta y tipo de actividad sin dejar pull requests bloqueados.",
    skillId: "github-actions",
    level: "principiante",
    minutes: 7,
    module: "Cuándo y dónde se ejecuta",
    objective: "elegir qué eventos disparan un workflow y filtrarlos por rama, ruta y tipo de actividad sin bloquear pull requests.",
    blocks: [
      {
        type: "p",
        text: "Tu CI corre en cada push a cualquier rama. Cuando abres un PR, corre dos veces por el mismo cambio: una por el push y otra por el PR. Y cuando alguien corrige una coma en la documentación, se ejecutan diez minutos de tests. Los filtros de eventos resuelven las dos cosas.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `on:
  push:
    branches: [main]            # solo pushes a main
  pull_request:                 # todos los PRs
    paths-ignore:
      - "docs/**"               # no corras si solo cambió docs/
      - "**.md"`,
        caption: "La combinación más común: CI en cada PR y en main, sin correr por cambios de documentación.",
      },
      {
        type: "p",
        text: "Con esta configuración, el trabajo en una rama no dispara nada hasta que abres un PR. El PR se prueba. Y al integrarlo, el push a `main` se prueba otra vez, ya con el código combinado.",
      },
      { type: "h2", text: "Filtros por rama y por archivos" },
      {
        type: "term",
        term: "Patrón glob",
        definition: "una forma corta de describir nombres de archivos o ramas con comodines: `*` es «cualquier cosa sin barras» y `**` es «cualquier cosa, incluidas carpetas».",
      },
      {
        type: "list",
        items: [
          "`branches` y `branches-ignore`: en qué ramas sí (o no) corre. Ejemplo: `[main, \"release/**\"]`.",
          "`paths` y `paths-ignore`: corre solo si el cambio toca (o no toca) ciertos archivos.",
          "`tags`: para pushes de etiquetas, como `[\"v*\"]` al publicar una versión.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un portero de edificio con una lista. «Solo deja pasar a quien venga al piso 3» es un filtro de rama. «Solo avísame si traen paquetes grandes» es un filtro de archivos. El portero no revisa nada más: solo decide si suena el timbre.",
      },
      {
        type: "check",
        question: "Tu repositorio tiene `apps/web` y `apps/api`. Quieres que el workflow de la API corra solo cuando cambia su código. ¿Qué usas?",
        options: [
          "`branches: [apps/api]`",
          "`paths: [\"apps/api/**\"]`",
          "`paths-ignore: [\"apps/api/**\"]`",
        ],
        answer: 1,
        explanation: "`paths` filtra por los archivos que cambiaron. `branches` filtra por el nombre de la rama, no por carpetas, y `paths-ignore` haría justo lo contrario.",
      },
      { type: "h2", text: "Tipos de actividad" },
      {
        type: "term",
        term: "Tipo de actividad",
        definition: "la variante concreta de un evento. Un pull request puede abrirse, recibir commits nuevos, cerrarse o marcarse como listo para revisar.",
      },
      {
        type: "p",
        text: "Por defecto, `pull_request` reacciona cuando el PR se abre, cuando recibe commits nuevos y cuando se reabre. Con `types` eliges otros. Por ejemplo, `ready_for_review` sirve para correr los tests lentos cuando un borrador pasa a estar listo.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `on:
  pull_request:
    types: [opened, synchronize, reopened, ready_for_review]
  push:
    tags: ["v*"]     # al crear una etiqueta como v1.4.0`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado con `paths` en un workflow cuyo check es obligatorio. Si un PR no toca esas rutas, el workflow no corre, el check nunca aparece y el PR queda bloqueado esperándolo. Una salida habitual es un job que siempre corre y decide adentro qué probar.",
      },
      {
        type: "try",
        prompt: "Escribe el bloque `on` para un workflow que publica tu librería: debe correr solo al crear una etiqueta que empiece con `v`, y nunca en pushes normales.",
        answer: "`on:` con `push:` y debajo `tags: [\"v*\"]`. Al declarar solo `tags`, los pushes de ramas no lo disparan. Si además quisieras ramas, tendrías que agregar `branches`.",
      },
      {
        type: "check",
        question: "Un workflow tiene `on: [push, pull_request]` sin filtros. Abres un PR desde una rama de tu repositorio y subes un commit. ¿Cuántas veces corre?",
        options: [
          "Una vez, porque GitHub detecta que es el mismo cambio.",
          "Dos veces: una por el push a la rama y otra por el PR.",
          "Ninguna, porque falta `branches`.",
        ],
        answer: 1,
        explanation: "Son dos eventos distintos y cada uno dispara el workflow. Por eso es común limitar `push` a `main` y dejar `pull_request` para el resto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hay workflows que no responden a cambios en el código: un reporte cada mañana o un despliegue que alguien lanza con un botón. En la próxima lección vas a ver los eventos manuales y programados.",
      },
    ],
    keyTakeaways: [
      "`on` define los eventos; `push` a `main` más `pull_request` es la combinación más común.",
      "`branches`, `paths` y `tags` filtran por rama, por archivos cambiados y por etiquetas.",
      "`types` elige qué actividades de un evento lo disparan, como `ready_for_review`.",
      "Un filtro `paths` en un check obligatorio puede dejar PRs bloqueados para siempre.",
    ],
  },
  {
    slug: "github-actions-ejecucion-manual-y-programada",
    title: "Ejecución manual y programada",
    summary: "Agrega un botón para lanzar un workflow con opciones (workflow_dispatch) y programa tareas periódicas con cron (schedule).",
    skillId: "github-actions",
    level: "principiante",
    minutes: 6,
    module: "Cuándo y dónde se ejecuta",
    objective: "agregar un botón de ejecución manual con opciones y programar una tarea periódica con cron.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo quiere dos cosas. Primero, un botón para desplegar a staging cuando alguien lo decida, sin subir commits. Segundo, que cada noche se revisen las dependencias en busca de vulnerabilidades. Ninguna de las dos responde a un push.",
      },
      { type: "h2", text: "Un botón con opciones" },
      {
        type: "code",
        lang: "yaml",
        code: `on:
  workflow_dispatch:
    inputs:
      entorno:
        description: "Dónde desplegar"
        type: choice
        options: [staging, produccion]
        default: staging
      limpiar-cache:
        type: boolean
        default: false`,
        caption: "Con workflow_dispatch aparece un botón «Run workflow» en la pestaña Actions.",
      },
      {
        type: "p",
        text: "Al agregar `workflow_dispatch`, la pestaña Actions muestra un botón **Run workflow** con un pequeño formulario. Los `inputs` son los campos de ese formulario: pueden ser texto, un número, una casilla (`boolean`) o una lista de opciones (`choice`).",
      },
      {
        type: "p",
        text: "Dentro de los steps lees los valores con `inputs.entorno` o `inputs.limpiar-cache`. Lo verás en la lección de expresiones. También puedes lanzarlo desde la terminal con la CLI de GitHub: `gh workflow run deploy.yml -f entorno=staging`.",
      },
      {
        type: "check",
        question: "Quieres que quien lance el despliegue elija entre `staging` y `produccion`, sin poder escribir otra cosa. ¿Qué tipo de input usas?",
        options: ["`type: string` con `default: staging`", "`type: choice` con `options`", "`type: boolean`, con `true` para producción"],
        answer: 1,
        explanation: "`choice` muestra una lista cerrada. Con `string` alguien podría escribir «prod» o «Produccion» y romper el despliegue.",
      },
      { type: "h2", text: "Tareas programadas con cron" },
      {
        type: "term",
        term: "Cron",
        definition: "una forma de escribir horarios con cinco campos: minuto, hora, día del mes, mes y día de la semana. Viene de una herramienta clásica de Linux.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `on:
  schedule:
    - cron: "17 6 * * 1-5"   # 06:17 UTC, de lunes a viernes`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una alarma recurrente del celular: «a las 6:17, de lunes a viernes». La diferencia es que esta alarma siempre usa la hora UTC (la hora de referencia mundial), no la de tu ciudad, y puede sonar unos minutos tarde si hay mucha gente usando el servicio.",
      },
      {
        type: "compare",
        caption: "Cómo se leen algunos crons",
        columns: ["Significa"],
        rows: [
          { label: "\"0 3 * * *\"", values: ["Todos los días a las 03:00 UTC"] },
          { label: "\"17 6 * * 1-5\"", values: ["A las 06:17 UTC de lunes a viernes"] },
          { label: "\"30 12 1 * *\"", values: ["El día 1 de cada mes a las 12:30 UTC"] },
        ],
      },
      {
        type: "list",
        items: [
          "**Siempre UTC.** Si estás en UTC-3, las 06:17 UTC son las 03:17 en tu reloj.",
          "**Corre sobre la rama por defecto,** con la versión del workflow que haya en ella.",
          "**Puede atrasarse.** A la hora en punto hay mucha demanda; usa minutos «raros», como 17 o 43.",
          "**Se desactiva solo** en repositorios públicos tras 60 días sin actividad en el repositorio.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: programar algo «a las 9 de la mañana» con `0 9 * * *` y ver que corre de madrugada. El cron de GitHub Actions usa UTC: haz la conversión a tu zona horaria.",
      },
      {
        type: "try",
        prompt: "Estás en Buenos Aires (UTC-3). Quieres un reporte que corra todos los lunes a las 8:00 de tu hora. Escribe el cron, evitando el minuto cero.",
        answer: "Las 8:00 en UTC-3 son las 11:00 UTC. Para evitar el pico de la hora en punto, puedes usar un minuto cercano: `\"7 11 * * 1\"` (lunes a las 11:07 UTC, 8:07 en Buenos Aires).",
      },
      {
        type: "check",
        question: "Un workflow con `schedule` corre todas las noches, pero no ves el cambio que hiciste en el archivo dentro de tu rama `feature/reporte`. ¿Por qué?",
        options: [
          "Porque los crons solo leen el workflow de la rama por defecto.",
          "Porque el cron está mal escrito y GitHub usa el horario anterior.",
          "Porque falta `workflow_dispatch` para que el cron tome los cambios.",
        ],
        answer: 0,
        explanation: "Los eventos programados usan el archivo que está en la rama por defecto (normalmente `main`). Tu cambio se aplicará cuando lo integres.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya controlas cuándo corre un workflow. Ahora toca organizarlo por dentro: en la próxima lección vas a dividir un pipeline en varios jobs, algunos en paralelo y otros que esperan a los anteriores.",
      },
    ],
    keyTakeaways: [
      "`workflow_dispatch` agrega un botón «Run workflow», con `inputs` tipados como formulario.",
      "`schedule` ejecuta el workflow con un cron de cinco campos, siempre en UTC.",
      "Los crons corren sobre la rama por defecto y pueden atrasarse: evita la hora en punto.",
      "En repositorios públicos, los crons se desactivan tras 60 días sin actividad.",
    ],
  },
  {
    slug: "github-actions-varios-jobs-con-needs",
    title: "Varios jobs: en paralelo, con needs y con outputs",
    summary: "Divide un pipeline en jobs paralelos y dependientes con needs, y pasa un dato de un job a otro con outputs y GITHUB_OUTPUT.",
    skillId: "github-actions",
    level: "principiante",
    minutes: 8,
    module: "Cuándo y dónde se ejecuta",
    objective: "dividir un pipeline en jobs paralelos y dependientes, y pasar un dato de un job a otro.",
    blocks: [
      {
        type: "p",
        text: "Tu CI hace todo en un solo job: lint, tests y build, uno detrás del otro. Tarda doce minutos. Pero el lint y los tests no dependen entre sí: podrían correr a la vez. Y el build solo tiene sentido si los dos pasaron.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: npm ci && npm run lint
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: npm ci && npm test
  build:
    needs: [lint, test]          # espera a que ambos terminen bien
    runs-on: ubuntu-latest
    steps:
      - run: echo "lint y test pasaron"`,
        caption: "lint y test corren en paralelo; build espera a los dos.",
      },
      {
        type: "p",
        text: "Los jobs de un workflow corren **en paralelo** por defecto, cada uno en su propio runner. La clave `needs` crea dependencias: `build` no arranca hasta que `lint` y `test` terminen bien. Si alguno falla, `build` se salta.",
      },
      { type: "h2", text: "Cada job, su propia máquina" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cocina de restaurante con varias estaciones. Una persona hace la salsa y otra corta la verdura, al mismo tiempo, cada una en su mesada. El emplatado espera a que las dos terminen. Y nadie comparte mesada: si quieres la salsa en otra estación, tienes que llevarla.",
      },
      {
        type: "p",
        text: "Esa última parte es clave. Cada job corre en un runner distinto y limpio: no comparte archivos ni variables con los otros. Por eso cada job del ejemplo hace su propio checkout. Si `build` necesita algo de `test`, hay que pasarlo explícitamente.",
      },
      {
        type: "diagram",
        caption: "Un grafo de jobs: los que no dependen entre sí corren a la vez; needs marca las flechas.",
        layout: "flow",
        nodes: [
          { label: "lint + test", sub: "en paralelo" },
          { label: "build", sub: "needs: [lint, test]", highlight: true },
          { label: "deploy", sub: "needs: build" },
        ],
      },
      {
        type: "check",
        question: "El job `test` genera la carpeta `coverage/`. El job `informe`, con `needs: test`, intenta leerla y no la encuentra. ¿Por qué?",
        options: [
          "Porque `needs` no funciona con carpetas, solo con archivos sueltos del job anterior.",
          "Porque cada job corre en su propio runner limpio y no comparte el disco con los demás.",
          "Porque faltó un checkout en `test`, y sin él la carpeta se genera fuera del repositorio.",
        ],
        answer: 1,
        explanation: "`needs` ordena los jobs, pero no comparte archivos. Para pasar archivos entre jobs se usan artefactos, que verás más adelante.",
      },
      { type: "h2", text: "Pasar un dato pequeño: outputs" },
      {
        type: "term",
        term: "Output",
        definition: "un valor de texto que un step o un job publica para que otros pasos o jobs lo lean, como el número de versión que se va a publicar.",
      },
      {
        type: "p",
        text: "Para pasar un dato corto, como una versión o un sí/no, se usan outputs. Un step lo escribe en un archivo especial, `$GITHUB_OUTPUT`, con el formato `clave=valor`. El job lo publica en `outputs`, y otro job lo lee con `needs`.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `jobs:
  version:
    runs-on: ubuntu-latest
    outputs:
      numero: \${{ steps.leer.outputs.numero }}  # publica el output del step
    steps:
      - uses: actions/checkout@v7
      - id: leer                                 # id para referirse al step
        run: echo "numero=$(jq -r .version package.json)" >> "$GITHUB_OUTPUT"
  anunciar:
    needs: version
    runs-on: ubuntu-latest
    steps:
      - run: echo "Vamos a publicar la \${{ needs.version.outputs.numero }}"`,
      },
      {
        type: "list",
        items: [
          "El step necesita un `id` para que puedas nombrarlo: `steps.leer`.",
          "`echo \"numero=...\" >> \"$GITHUB_OUTPUT\"` agrega la línea al archivo de outputs.",
          "El job declara qué outputs expone en `outputs`.",
          "El otro job los lee con `needs.<job>.outputs.<nombre>`, y solo si lo lista en `needs`.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Hay otros archivos especiales. `$GITHUB_ENV` define variables de entorno para los steps siguientes del mismo job, y `$GITHUB_STEP_SUMMARY` acepta Markdown que aparece en la página del run: ideal para un resumen de resultados.",
      },
      {
        type: "try",
        prompt: "Tienes cuatro tareas: lint (2 min), tests unitarios (5 min), tests E2E (8 min) y deploy. El deploy necesita que todo pase. Dibuja mentalmente el grafo de `needs`. ¿Cuánto tarda, como mínimo, hasta que empieza el deploy?",
        answer: "Lint, unitarios y E2E pueden correr en paralelo, y deploy lleva `needs: [lint, unit, e2e]`. El deploy empieza cuando termina el más lento: unos 8 minutos, en lugar de 15 si fueran uno detrás del otro.",
      },
      {
        type: "check",
        question: "El job `deploy` usa `needs.version.outputs.numero`, pero su `needs` solo lista `test`. ¿Qué pasa?",
        options: [
          "Funciona, porque los outputs de los jobs son globales para todo el workflow.",
          "El valor llega vacío: un job solo puede leer outputs de los jobs que lista en `needs`.",
          "GitHub agrega `version` a `needs` automáticamente al detectar la referencia.",
        ],
        answer: 1,
        explanation: "El contexto `needs` solo contiene los jobs declarados en `needs`. Agrega `version` a la lista: `needs: [test, version]`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya usaste `${{ }}` para leer outputs. Esa sintaxis da para mucho más: decidir si un paso corre o no según la rama, el evento o el resultado de un paso anterior. Es el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Los jobs corren en paralelo por defecto; `needs` los ordena y salta los siguientes si uno falla.",
      "Cada job usa su propio runner limpio: no comparte archivos ni variables con otros.",
      "Para pasar un dato corto, escríbelo en `$GITHUB_OUTPUT` y publícalo en `outputs` del job.",
      "Un job lee outputs con `needs.<job>.outputs.<nombre>`, solo de jobs listados en `needs`.",
    ],
  },
];

export default lessons;
