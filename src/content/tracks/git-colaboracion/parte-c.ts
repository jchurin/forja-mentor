import type { Lesson } from "../../types";

/** Git: Investigar y pulir la historia y En producción (lecciones 17–24). Plan: docs/curriculum/git-colaboracion.md */
const lessons: Lesson[] = [
  // ───────────── 17 ─────────────
  {
    slug: "git-leer-la-historia",
    title: "Leer la historia: log, diff y blame",
    summary: "Encuentra cuándo, quién y por qué cambió algo con filtros de git log, git show, git diff y git blame, sin perder horas buscando a mano.",
    skillId: "git",
    level: "intermedio",
    minutes: 9,
    module: "Investigar y pulir la historia",
    objective: "encontrar cuándo, quién y por qué cambió algo con filtros de `log`, `show`, `diff` y `blame`.",
    blocks: [
      {
        type: "p",
        text: "Te asignan un bug: el descuento para jubilados dejó de aplicarse. El código tiene cinco años y nadie del equipo original sigue en la empresa. La buena noticia es que la historia de Git es documentación viva: con las preguntas correctas, te cuenta qué cambió, cuándo y por qué.",
      },
      { type: "h2", text: "Nombrar commits sin copiar hashes" },
      {
        type: "list",
        items: [
          "`HEAD~3`: tres commits antes de donde estás.",
          "`main..feat`: los commits de `feat` que no están en `main` (lo que aporta la rama).",
          "`main...feat` en `git diff`: los cambios de `feat` desde que se separó de `main`.",
          "`@{u}`: la rama upstream de la rama actual, por ejemplo `origin/feat/cupones`.",
        ],
      },
      {
        type: "check",
        question: "Quieres ver qué commits tiene tu rama `feat/pagos` que todavía no están en `main`. ¿Qué escribes?",
        options: ["`git log feat/pagos..main`", "`git log main..feat/pagos`", "`git log HEAD~1`"],
        answer: 1,
        explanation: "`A..B` muestra lo que está en B y no en A. Al revés verías los commits de `main` que tu rama todavía no tiene.",
      },
      { type: "h2", text: "git log con preguntas concretas" },
      {
        type: "code",
        lang: "bash",
        code: `git log --oneline --author="lucia" --since="2 weeks ago"
git log --oneline --grep="descuento" -i       # por texto en el mensaje
git log --oneline -S "descuentoJubilados"     # commits que agregan o quitan ese texto
git log --oneline --follow -- src/precios.js  # historia de un archivo, aunque se renombre
git log --oneline --first-parent main         # solo lo integrado en main, un PR por línea`,
      },
      {
        type: "term",
        term: "Pickaxe (`-S`)",
        definition: "la búsqueda de `git log -S texto`: encuentra los commits donde ese texto apareció o desapareció del código, no del mensaje.",
      },
      {
        type: "p",
        text: "`-S` es oro para preguntas como «¿cuándo desapareció esta función?». Busca en el contenido de los cambios, así que encuentra el commit aunque su mensaje no diga nada útil. `--first-parent` te da la vista de `main` como una lista de PR integrados, sin los commits internos de cada rama.",
      },
      { type: "h2", text: "Mirar un commit y comparar" },
      {
        type: "code",
        lang: "bash",
        code: `git show 4e1a9c2                    # el commit con su diff
git show 4e1a9c2:src/precios.js     # el archivo tal como estaba en ese commit
git diff main...feat/pagos --stat   # qué archivos toca la rama y cuánto
git diff --numstat                  # 10  2  src/app.js  (agregadas, borradas, ruta)
git diff -w                         # ignora cambios que son solo espacios`,
      },
      {
        type: "p",
        text: "`--stat` es para leer; `--numstat` es para scripts. Cada línea trae líneas agregadas, borradas y la ruta, separadas por tabuladores, y en archivos binarios muestra `-` en lugar de números. Con eso puedes armar reportes automáticos, como cuántas líneas cambió un PR.",
      },
      {
        type: "try",
        prompt: "Sabes que hace un mes el descuento funcionaba y que el código usa la función `aplicarDescuento`. Escribe un comando para listar los commits que tocaron esa función.",
        answer: "`git log --oneline -S \"aplicarDescuento\"` muestra los commits que agregaron o quitaron ese texto. Puedes sumarle `--since=\"5 weeks ago\"` para acotar, y `git show <hash>` para ver cada uno.",
      },
      { type: "h2", text: "blame: llegar al porqué, no al culpable" },
      {
        type: "term",
        term: "Blame",
        definition: "un comando que muestra, para cada línea de un archivo, el último commit que la cambió, con su autor y fecha.",
      },
      {
        type: "p",
        text: "Pese al nombre («culpar»), `git blame` no sirve para señalar a nadie: sirve para llegar al commit y al PR que explican **por qué** una línea es como es. Un problema típico es que un commit de formateo masivo «se adueña» de todas las líneas. Para eso existe un archivo de commits a ignorar.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git blame -L 40,60 src/precios.js       # solo las líneas 40 a 60
git blame -w -C src/precios.js          # ignora espacios y detecta código movido
echo 9c1e7f2 >> .git-blame-ignore-revs  # el commit de «aplica prettier a todo»
git config blame.ignoreRevsFile .git-blame-ignore-revs`,
        caption: "GitHub también respeta `.git-blame-ignore-revs` en su vista de blame si lo versionas en la raíz.",
      },
      {
        type: "check",
        question: "`git blame` muestra que todas las líneas de `precios.js` son de un commit llamado «chore: formatea con prettier». ¿Qué haces para ver quién escribió de verdad la lógica?",
        options: [
          "Concluir que la persona del formateo escribió todo, porque blame siempre muestra al autor original.",
          "Agregar ese commit a `.git-blame-ignore-revs` (o usar `--ignore-rev`) y volver a correr blame.",
          "Borrar el commit de formateo de la historia con un rebase interactivo y volver a ejecutar blame.",
        ],
        answer: 1,
        explanation: "Ignorar ese commit hace que blame salte por encima de él y muestre el commit anterior que cambió cada línea. Reescribir historia para esto sería desproporcionado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "A veces no sabes qué buscar: solo sabes que antes funcionaba y ahora no, con 300 commits en medio. Para eso Git tiene una herramienta que encuentra el culpable en pocos pasos.",
      },
    ],
    keyTakeaways: [
      "`A..B` muestra lo que está en B y no en A; `HEAD~n` cuenta commits hacia atrás.",
      "`git log -S` encuentra cuándo apareció o desapareció un texto en el código.",
      "`git show hash:ruta` muestra un archivo como era; `--numstat` da cambios listos para scripts.",
      "`blame` lleva al porqué; ignora commits de formateo con `.git-blame-ignore-revs`.",
    ],
    practice: ["git-contar-tipos-de-commit", "git-resumen-diff-numstat"],
  },
  // ───────────── 18 ─────────────
  {
    slug: "git-bisect-encontrar-el-error",
    title: "Bisect: encontrar el commit que rompió todo",
    summary: "Usa git bisect para encontrar en pocos pasos el commit que introdujo un error, probando a mano o con un test automático.",
    skillId: "git",
    level: "intermedio",
    minutes: 7,
    module: "Investigar y pulir la historia",
    objective: "encontrar con `git bisect` (manual o con un test automático) el commit que introdujo un error.",
    blocks: [
      {
        type: "p",
        text: "La versión `v3.4.0`, de hace un mes, calculaba bien los envíos. La actual no. Entre medio hay unos 300 commits. Revisarlos uno por uno te llevaría días, y buscar con `log -S` no sirve porque no sabes qué texto buscar.",
      },
      {
        type: "term",
        term: "Búsqueda binaria",
        definition: "encontrar algo partiendo el espacio por la mitad una y otra vez: miras el medio, descartas la mitad donde seguro no está y repites.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es el juego de adivinar un número del 1 al 1000 con pistas de «más alto» o «más bajo». Si siempre dices el del medio, en unos 10 intentos lo encuentras. Con 300 commits, a Git le alcanza con unos 8 pasos.",
      },
      { type: "h2", text: "Bisect a mano" },
      {
        type: "code",
        lang: "bash",
        code: `git bisect start
git bisect bad HEAD          # la versión actual tiene el error
git bisect good v3.4.0       # esta funcionaba
# Git te lleva a un commit del medio. Pruebas la app y le dices:
git bisect good              # o: git bisect bad
# … repites hasta que Git dice «4e1a9c2 is the first bad commit» …
git bisect reset             # vuelves a donde estabas`,
      },
      {
        type: "diagram",
        caption: "Cada respuesta descarta la mitad de los commits que quedan.",
        layout: "flow",
        nodes: [
          { label: "300 commits", sub: "good … bad" },
          { label: "150", sub: "probaste el del medio" },
          { label: "75", sub: "otra mitad" },
          { label: "… 8 pasos", sub: "siempre a la mitad" },
          { label: "El primer commit malo", highlight: true },
        ],
      },
      {
        type: "check",
        question: "Ejecutaste `git bisect good v3.4.0` y `git bisect bad HEAD`. Git te deja en un commit y pruebas: el cálculo de envíos **funciona bien**. ¿Qué le dices?",
        options: ["`git bisect bad`", "`git bisect good`", "`git bisect reset`"],
        answer: 1,
        explanation: "Si en ese commit funciona, el error llegó después: dices `good` y Git descarta la mitad anterior. `reset` terminaría la búsqueda sin resultado.",
      },
      {
        type: "p",
        text: "Si un commit del medio no compila o no se puede probar por otro motivo, no adivines: `git bisect skip` le dice a Git que lo saltee y elija otro cercano.",
      },
      { type: "h2", text: "Bisect automático con un test" },
      {
        type: "p",
        text: "Si tienes un test o un script que detecta el error, Git puede hacer todo solo. Lo ejecuta en cada paso y mira cómo termina: código de salida `0` significa bueno, entre `1` y `127` significa malo (salvo `125`, que significa «sáltalo»).",
      },
      {
        type: "code",
        lang: "bash",
        code: `git bisect start HEAD v3.4.0         # primero el malo, después el bueno
git bisect run npm test -- tests/envios.test.js
# Git prueba solo y al final imprime el primer commit malo
git bisect reset`,
        caption: "Si el test todavía no existe en los commits viejos, ponlo en un archivo fuera del repositorio y ejecuta ese.",
      },
      {
        type: "try",
        prompt: "Escribiste un test nuevo que falla con el bug, pero el archivo solo existe en tu rama actual. Si ejecutas `git bisect run` con ese test, los commits viejos no lo tienen. ¿Cómo lo resuelves?",
        answer: "Copia el test a una ruta fuera del repositorio (por ejemplo `/tmp/envios.test.js`) o a un script propio, y pásale esa ruta a `git bisect run`. Así cada commit se prueba con el mismo test, aunque no lo tenga en su historia.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Bisect funciona mucho mejor si cada commit compila y pasa los tests: otra razón para los commits atómicos. Si `main` tiene muchos merges, `git bisect start --first-parent` prueba solo los commits de la línea principal y te dice qué PR rompió todo.",
      },
      {
        type: "check",
        question: "¿Qué hace que bisect dé resultados confusos o te obligue a usar `skip` muchas veces?",
        options: [
          "Tener muchos commits pequeños, porque bisect tiene que probar cada uno.",
          "Tener commits que dejan el proyecto sin compilar o con tests rotos a mitad de camino.",
          "Usar tags para las versiones, porque bisect no sabe saltar por encima de ellos.",
        ],
        answer: 1,
        explanation: "Si un commit intermedio no compila, bisect no puede saber si tiene el bug. Los commits pequeños que dejan todo funcionando hacen que bisect sea preciso.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Para que bisect y las revisiones funcionen, conviene que la historia de tu rama cuente algo claro antes de integrarla. En la próxima lección aprendes a pulirla con rebase interactivo.",
      },
    ],
    keyTakeaways: [
      "`git bisect` encuentra el primer commit malo con búsqueda binaria.",
      "Marcas cada paso con `good`, `bad` o `skip`; `reset` termina la búsqueda.",
      "`git bisect run` automatiza todo con un script: 0 bueno, 125 saltar, otro valor malo.",
      "Commits atómicos que compilan hacen que bisect sea rápido y preciso.",
    ],
  },
  // ───────────── 19 ─────────────
  {
    slug: "git-rebase-interactivo",
    title: "Rebase interactivo: una historia que se entiende",
    summary: "Usa git rebase -i para unir, reordenar, corregir y dividir commits de tu rama, con fixup y autosquash, antes de pedir revisión.",
    skillId: "git",
    level: "intermedio",
    minutes: 9,
    module: "Investigar y pulir la historia",
    objective: "unir, reordenar, corregir y dividir commits de tu rama antes de pedir revisión.",
    blocks: [
      {
        type: "p",
        text: "Tu rama de cupones tiene estos commits: «modelo de cupones», «wip», «aplica cupones en el carrito», «corrige typo en el modelo». Es normal: así se trabaja. Pero quien revise tendría que reconstruir la historia en la cabeza. Antes de pedir revisión, puedes contarla mejor.",
      },
      {
        type: "term",
        term: "Rebase interactivo",
        definition: "un rebase (`git rebase -i`) en el que primero ves la lista de tus commits y decides qué hacer con cada uno: dejarlo, unirlo con otro, cambiar su mensaje, editarlo o borrarlo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como editar un borrador antes de entregarlo: juntas párrafos que decían lo mismo, corriges faltas y reordenas para que se entienda. El contenido final es tuyo; solo cambias cómo se presenta.",
      },
      { type: "h2", text: "La lista de tareas" },
      {
        type: "code",
        lang: "text",
        code: `pick 3a1f2c0 feat: modelo de cupones
fixup e72d813 corrige typo en el modelo
pick 51c09aa feat: aplica cupones en el carrito
fixup 9be41d7 wip
# p pick = dejarlo   r reword = cambiar mensaje   e edit = parar para editarlo
# s squash = unir al anterior combinando mensajes   f fixup = unir y descartar el mensaje
# d drop = borrarlo   x exec = ejecutar un comando`,
        caption: "Así queda la lista de `git rebase -i origin/main` después de mover dos líneas y cambiar `pick` por `fixup`.",
      },
      {
        type: "p",
        text: "Git abre esa lista en tu editor, del commit más viejo al más nuevo. Moviste el typo debajo del modelo y el «wip» debajo del carrito, y los marcaste como `fixup`. Al guardar y cerrar, Git aplica las acciones en orden y te quedan dos commits limpios.",
      },
      {
        type: "check",
        question: "Quieres unir el commit «wip» con el anterior y que el mensaje «wip» desaparezca. ¿Qué acción usas?",
        options: ["`squash`", "`fixup`", "`drop`"],
        answer: 1,
        explanation: "`fixup` une el commit con el anterior y descarta su mensaje. `squash` también une, pero te pide combinar los mensajes. `drop` borraría los cambios del «wip».",
      },
      { type: "h2", text: "fixup y autosquash: sin mover líneas a mano" },
      {
        type: "p",
        text: "En lugar de reordenar después, puedes crear la corrección ya marcada. `git commit --fixup=<hash>` crea un commit llamado `fixup! …` y `git rebase -i --autosquash` lo coloca y marca solo. Con `git config --global rebase.autoSquash true` no hace falta escribir la opción.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git add src/cupones/modelo.js
git commit --fixup=3a1f2c0              # «fixup! feat: modelo de cupones»
git rebase -i --autosquash origin/main  # la lista ya viene ordenada y marcada
git rebase -i --exec "npm test" origin/main   # corre los tests después de cada commit`,
      },
      {
        type: "p",
        text: "`--exec` ejecuta un comando después de cada commit reaplicado y se detiene si falla. Es la forma más barata de asegurar que **cada** commit deja el proyecto en verde, justo lo que necesita bisect.",
      },
      { type: "h2", text: "Dividir un commit que mezcla dos cosas" },
      {
        type: "code",
        lang: "bash",
        code: `# en la lista: edit 51c09aa feat: aplica cupones en el carrito
git reset HEAD~                 # deshace ese commit; los cambios quedan en tus archivos
git add -p src/carrito.js
git commit -m "refactor: extrae el cálculo de totales"
git add src/carrito.js
git commit -m "feat: aplica cupones en el carrito"
git rebase --continue`,
      },
      {
        type: "try",
        prompt: "Tienes una rama `feat/b` que nace de otra rama tuya, `feat/a`, para dos PR encadenados. Rebasas `feat/a` y `feat/b` queda apuntando a los commits viejos. ¿Qué opción de rebase existe para que `feat/b` se actualice también?",
        answer: "`git rebase --update-refs`: mueve también las otras ramas que apuntaban a commits que se reescribieron. Puedes activarla siempre con `git config --global rebase.updateRefs true`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El rebase interactivo reescribe historia: úsalo en tu rama antes de compartirla, o en una rama de PR donde solo trabajas tú, y publícala con `--force-with-lease`. Si a mitad algo sale mal, `git rebase --abort`; si ya terminó, `git reset --hard ORIG_HEAD`.",
      },
      {
        type: "check",
        question: "Tu equipo integra los PR con squash merge. ¿Vale la pena pasar una hora puliendo cada commit de tu rama?",
        options: [
          "Sí, siempre: cada commit de tu rama quedará tal cual en `main` y en la historia del proyecto.",
          "No tanto: con squash, en `main` queda un solo commit; limpia lo justo para la revisión.",
          "Nunca hay que limpiar commits: lo que importa es el código, no cómo se llegó a él.",
        ],
        answer: 1,
        explanation: "Con squash merge, los commits del PR se unen en uno. Pulir sigue ayudando a quien revisa, pero no hace falta perfección.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya dominas tu historia. En el último módulo pasamos al nivel del equipo: cómo organizan las ramas las empresas, cómo se publican versiones y cómo se mantiene todo seguro y rápido.",
      },
    ],
    keyTakeaways: [
      "`git rebase -i` deja unir, reordenar, renombrar, editar y borrar commits locales.",
      "`commit --fixup` y `rebase --autosquash` automatizan las correcciones.",
      "`--exec \"npm test\"` garantiza que cada commit pase los tests.",
      "Reescribe solo tu rama; `--abort` y `ORIG_HEAD` te devuelven al punto de partida.",
    ],
  },
  // ───────────── 20 ─────────────
  {
    slug: "git-flujos-de-trabajo",
    title: "Flujos de trabajo de equipo",
    summary: "Compara trunk-based, GitHub Flow y GitFlow, usa feature flags para integrar a diario y elige el flujo que encaja con cómo despliega tu equipo.",
    skillId: "git",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "elegir entre trunk-based, GitHub Flow y GitFlow según cómo despliega tu equipo, y usar feature flags.",
    blocks: [
      {
        type: "p",
        text: "Git no dice cómo organizar las ramas: lo decide el equipo. En una empresa todas las ramas duran semanas y cada integración es una pesadilla; en otra se integra a `main` varias veces al día sin dramas. La diferencia suele estar en el flujo de trabajo que eligieron.",
      },
      {
        type: "term",
        term: "Flujo de trabajo (workflow)",
        definition: "el acuerdo del equipo sobre qué ramas existen, cuánto duran, cómo se integran y desde dónde se despliega a producción.",
      },
      { type: "h2", text: "Trunk-based: todos al tronco, seguido" },
      {
        type: "p",
        text: "Todo el mundo integra en `main` (el «tronco») al menos una vez al día, con ramas de horas o pocos días y PR pequeños. `main` está siempre lista para desplegar. Los estudios DORA sobre rendimiento de equipos asocian este estilo con despliegues más frecuentes y menos fallos.",
      },
      {
        type: "p",
        text: "Exige dos cosas: una CI rápida y confiable, y una forma de integrar código sin mostrarlo todavía a los usuarios. Para lo segundo están las feature flags.",
      },
      {
        type: "term",
        term: "Feature flag",
        definition: "un interruptor en el código que activa o desactiva una funcionalidad sin desplegar de nuevo, por ejemplo solo para el equipo o para el 5 % de los usuarios.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// El checkout nuevo ya está en main, pero apagado para casi todos
if (flags.isEnabled("checkout-v2", { userId: usuario.id })) {
  return renderCheckoutV2(carrito);
}
return renderCheckout(carrito);`,
        caption: "Desplegar (el código está en producción) deja de ser lo mismo que publicar (la gente lo ve).",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cada flag es un `if` más que hay que probar encendido y apagado. Cuando la funcionalidad llega al 100 % de los usuarios, borra la flag y el código viejo. Las flags olvidadas son deuda técnica con fecha de vencimiento.",
      },
      {
        type: "check",
        question: "Tu equipo usa trunk-based y el rediseño del checkout lleva tres semanas de trabajo. ¿Cómo se integra sin una rama de tres semanas?",
        options: [
          "Se espera a terminarlo y se integra todo junto en un solo PR, después de una revisión larga.",
          "Se integra en pasos pequeños a `main`, con el checkout nuevo detrás de una feature flag apagada.",
          "Se trabaja directo en producción y se prueban los cambios con usuarios reales.",
        ],
        answer: 1,
        explanation: "La flag permite que el código nuevo llegue a `main` y a producción todos los días sin que los usuarios lo vean, hasta que se enciende.",
      },
      { type: "h2", text: "GitHub Flow y GitFlow" },
      {
        type: "p",
        text: "**GitHub Flow** es la versión simple: `main` siempre desplegable, una rama y un PR por cambio, revisión, CI, merge y despliegue. **GitFlow**, propuesto en 2010, agrega una rama permanente `develop`, ramas `release/*` para estabilizar versiones y `hotfix/*` para urgencias.",
      },
      {
        type: "compare",
        caption: "Los tres flujos más comunes",
        columns: ["Trunk-based / GitHub Flow", "GitFlow"],
        rows: [
          { label: "Ramas permanentes", values: ["Solo `main`", "`main` y `develop`"] },
          { label: "Duración de las ramas", values: ["Horas o pocos días", "Días o semanas"] },
          { label: "Encaja con", values: ["Apps web y servicios con una sola versión en producción", "Varias versiones publicadas a la vez: apps móviles, librerías"] },
          { label: "Costo", values: ["Necesita buena CI y feature flags", "Más ceremonia y más conflictos"] },
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "El propio autor de GitFlow agregó en 2020 una nota recomendando no usarlo en software que se entrega de forma continua, como las apps web. Sigue teniendo sentido cuando mantienes varias versiones a la vez.",
      },
      {
        type: "try",
        prompt: "Trabajas en una fintech con una app web que despliega varias veces por día y una app móvil que publica cada dos semanas y mantiene las dos últimas versiones. ¿Qué flujo propones para cada una?",
        answer: "Para la web, trunk-based o GitHub Flow: una sola versión en producción y despliegue continuo. Para la app móvil, trunk-based con ramas de release (cortas desde `main` al publicar) o GitFlow si el equipo necesita más control. Lo importante es justificarlo por cuántas versiones mantienes.",
      },
      {
        type: "check",
        question: "¿Qué pregunta decide mejor qué flujo te conviene?",
        options: [
          "¿Qué flujo usa la empresa más famosa del sector, que ya resolvió estos problemas?",
          "¿Cuántas versiones mantienes en producción a la vez y con qué frecuencia despliegas?",
          "¿Cuántas personas hay en el equipo y cuántas de ellas trabajan en el mismo repositorio?",
        ],
        answer: 1,
        explanation: "Una sola versión y despliegue frecuente piden ramas cortas. Varias versiones soportadas piden ramas de release. El tamaño del equipo influye menos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Elijas el flujo que elijas, en algún momento publicas una versión y aparece un bug urgente en ella. En la próxima lección ves cómo se marcan versiones y cómo se lleva un arreglo a una versión ya publicada.",
      },
    ],
    keyTakeaways: [
      "Trunk-based integra en `main` a diario con ramas cortas; exige CI confiable.",
      "Las feature flags separan desplegar de publicar; bórralas al terminar.",
      "GitHub Flow: `main` desplegable, una rama y un PR por cambio.",
      "GitFlow agrega `develop`, `release` y `hotfix`: útil solo con varias versiones soportadas.",
    ],
  },
  // ───────────── 21 ─────────────
  {
    slug: "git-releases-tags-y-hotfixes",
    title: "Releases, tags y hotfixes",
    summary: "Marca versiones con tags anotados y SemVer, corta ramas de release y lleva un hotfix de main a una versión publicada con cherry-pick -x.",
    skillId: "git",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "marcar versiones con tags anotados y SemVer y llevar un hotfix a una rama de release con `cherry-pick -x`.",
    blocks: [
      {
        type: "p",
        text: "Tu app móvil publicó la versión 2.5.0 la semana pasada. Hoy aparece un bug grave en el pago, pero `main` ya tiene funcionalidades nuevas que no están listas para salir. Necesitas publicar la 2.5.1 solo con el arreglo. ¿Cómo sabes qué código era exactamente la 2.5.0 y cómo le agregas solo ese arreglo?",
      },
      {
        type: "term",
        term: "Tag",
        definition: "una etiqueta con nombre, como `v2.5.0`, que marca un commit concreto y, a diferencia de una rama, no se mueve.",
      },
      { type: "h2", text: "Marcar versiones" },
      {
        type: "code",
        lang: "bash",
        code: `git tag -a v2.5.0 -m "Versión 2.5.0"   # tag anotado: guarda autor, fecha y mensaje
git push origin v2.5.0                  # los tags se suben aparte
git tag --list "v2.*"                   # lista versiones
git describe --tags                     # v2.5.0-14-g3a1f2c0: 14 commits después de v2.5.0`,
      },
      {
        type: "p",
        text: "Usa tags **anotados** (`-a`) para versiones: guardan quién y cuándo, y se pueden firmar. Los tags «livianos» (sin `-a`) son solo un nombre y sirven para marcas personales. `git describe` arma identificadores útiles para builds: dicen de qué versión parte el código y cuántos commits tiene encima.",
      },
      {
        type: "term",
        term: "SemVer",
        definition: "versionado semántico: números `MAYOR.MENOR.PARCHE`. Subes PARCHE en arreglos, MENOR en funcionalidades compatibles y MAYOR cuando rompes algo para quien te usa.",
      },
      {
        type: "check",
        question: "Tu librería está en `v1.4.2`. Agregas una función nueva sin romper nada de lo que ya existía. ¿Qué versión publicas según SemVer?",
        options: ["`v1.4.3`", "`v1.5.0`", "`v2.0.0`"],
        answer: 1,
        explanation: "Funcionalidad nueva compatible sube MENOR y reinicia PARCHE. `v1.4.3` sería solo para arreglos y `v2.0.0` para cambios que rompen compatibilidad.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si el equipo usa Conventional Commits (`feat:`, `fix:`, `feat!:` para cambios que rompen), herramientas como release-please o semantic-release calculan la versión siguiente y escriben el changelog a partir de la historia.",
      },
      { type: "h2", text: "Ramas de release y hotfixes" },
      {
        type: "p",
        text: "Cuando mantienes versiones publicadas, al lanzar cortas una rama desde `main`, por ejemplo `release/2.5`, y etiquetas ahí. Los arreglos se hacen **primero en `main`** y después se copian a las releases que los necesiten. Si arreglas solo en la release, el bug reaparece en la siguiente versión.",
      },
      {
        type: "term",
        term: "Cherry-pick",
        definition: "copiar el cambio de un commit concreto a tu rama actual, creando un commit nuevo con el mismo contenido y mensaje.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git switch release/2.5
git cherry-pick -x 4e1a9c2      # copia el arreglo; -x anota «(cherry picked from commit …)»
git tag -a v2.5.1 -m "Versión 2.5.1: arreglo de pagos"
git push origin release/2.5 v2.5.1
git cherry -v release/2.5 main  # + pendientes de copiar, - ya copiados`,
      },
      {
        type: "diagram",
        caption: "El hotfix nace en main y se copia a la release publicada; así ninguna versión futura pierde el arreglo.",
        layout: "flow",
        nodes: [
          { label: "Arreglo en main", sub: "PR revisado, commit 4e1a9c2" },
          { label: "cherry-pick -x", sub: "a release/2.5", highlight: true },
          { label: "tag v2.5.1", sub: "publicas el parche" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cherry-pick es para casos puntuales, no para integrar ramas enteras: duplica commits con hashes distintos y después nadie sabe qué está dónde. Para traer una rama completa, usa merge o rebase.",
      },
      {
        type: "try",
        prompt: "Un compañero arregló el bug de pagos directamente en `release/2.5` y publicó la 2.5.1. Un mes después sale la 2.6.0 desde `main` y el bug vuelve. ¿Qué falló y cómo lo evitas la próxima vez?",
        answer: "El arreglo nunca llegó a `main`, así que la 2.6.0 salió sin él. La regla es arreglar primero en `main` y copiar a la release con `cherry-pick -x`. Para revisar qué falta, `git cherry -v main release/2.5` muestra con `+` los commits de la release que no tienen equivalente en `main`.",
      },
      {
        type: "check",
        question: "¿Por qué conviene usar `-x` al hacer cherry-pick a una rama de release?",
        options: [
          "Porque sin `-x` el cherry-pick falla cuando el commit original está en otra rama.",
          "Porque anota en el mensaje de qué commit viene, para saber qué arreglos llegaron a cada versión.",
          "Porque evita conflictos al copiar el arreglo, ya que Git aplica el commit original tal cual.",
        ],
        answer: 1,
        explanation: "La anotación permite auditar después qué arreglo de `main` llegó a qué versión. No cambia ni evita conflictos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las versiones publicadas viven en muchas copias del repositorio. Por eso, si alguna vez se cuela una contraseña, el problema es serio. La próxima lección es sobre seguridad: qué hacer ante un secreto filtrado y cómo probar que tus commits son tuyos.",
      },
    ],
    keyTakeaways: [
      "Marca versiones con tags anotados (`git tag -a`) y súbelos aparte.",
      "SemVer: PARCHE para arreglos, MENOR para funcionalidades compatibles, MAYOR para cambios que rompen.",
      "Los hotfixes se hacen primero en `main` y se copian a las releases con `cherry-pick -x`.",
      "Cherry-pick es para commits puntuales, no para integrar ramas completas.",
    ],
  },
  // ───────────── 22 ─────────────
  {
    slug: "git-secretos-y-firmas",
    title: "Seguridad: secretos filtrados y commits firmados",
    summary: "Actúa en el orden correcto ante un secreto filtrado en Git, limpia el historial con git filter-repo y firma tus commits con tu clave SSH.",
    skillId: "git",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "actuar en el orden correcto ante un secreto filtrado y firmar tus commits con tu clave SSH.",
    blocks: [
      {
        type: "p",
        text: "Lunes, 9 de la mañana: la plataforma te avisa que en un commit del viernes hay una clave de la API de pagos. El repositorio es privado, pero lo clonaron doce personas y la CI. Si fuera público, hay bots que revisan los repositorios abiertos buscando claves y pueden encontrarla en minutos. ¿Qué haces primero?",
      },
      {
        type: "term",
        term: "Secreto",
        definition: "cualquier dato que da acceso a algo: contraseñas, claves de API, tokens, claves privadas. Si alguien lo copia, puede actuar como si fuera tu sistema.",
      },
      { type: "h2", text: "El orden importa" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Revoca y rota la clave ya mismo** en el servicio. Es lo único que la neutraliza de verdad.",
          "Revisa los registros del servicio: ¿alguien la usó mientras estuvo expuesta?",
          "Saca el secreto del código: que se lea de una variable de entorno o de un gestor de secretos.",
          "Si además necesitas borrarlo del historial, reescríbelo y coordina con el equipo.",
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Si perdiste las llaves de tu casa, lo primero es cambiar la cerradura, no buscar las llaves. Limpiar el historial es buscar las llaves: está bien hacerlo, pero alguien ya pudo haber hecho una copia.",
      },
      {
        type: "check",
        question: "Encuentras la clave de la API de mapas en un commit de hace dos semanas. ¿Cuál es el primer paso?",
        options: [
          "Reescribir el historial para borrar el commit que tiene la clave.",
          "Generar una clave nueva en el servicio y desactivar la vieja.",
          "Hacer un commit nuevo que borre la clave del archivo.",
        ],
        answer: 1,
        explanation: "Mientras la clave vieja funcione, cualquier copia del repositorio la sigue exponiendo. Rotarla la vuelve inútil; lo demás viene después.",
      },
      { type: "h2", text: "Limpiar el historial (cuando hace falta)" },
      {
        type: "p",
        text: "Para eliminar archivos o textos de toda la historia se usa `git filter-repo`, una herramienta aparte que reemplazó al viejo `filter-branch`. Reescribe todos los commits afectados, así que cambian los hashes y todo el equipo tiene que volver a clonar.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git clone --mirror git@github.com:acme/tienda.git && cd tienda.git
git filter-repo --invert-paths --path config/credenciales.json   # borra ese archivo de toda la historia
echo 'sk_live_abc123==>***REMOVED***' > reemplazos.txt
git filter-repo --replace-text reemplazos.txt                    # reemplaza un texto en toda la historia
git push --force --mirror   # excepción coordinada: protección de main desactivada un momento`,
        caption: "Una operación excepcional: se avisa al equipo antes y todos vuelven a clonar después.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Reescribir no borra las copias que ya existen: clones de compañeros, forks y referencias de PR viejos pueden conservar el secreto, y en GitHub a veces hay que pedir a soporte que purgue vistas en caché. Por eso rotar siempre va primero.",
      },
      { type: "h2", text: "Prevenir en capas" },
      {
        type: "list",
        items: [
          "`.gitignore` para `.env` y credenciales, con un `.env.example` versionado.",
          "Un escáner como gitleaks en un hook `pre-commit` y otra vez en la CI de cada PR.",
          "Secret scanning y push protection de la plataforma, que rechazan en el servidor pushes con claves conocidas.",
          "Credenciales de corta duración (por ejemplo, OIDC en la CI) para que una filtración valga poco.",
        ],
      },
      { type: "h2", text: "Firmar commits: probar que eres tú" },
      {
        type: "p",
        text: "Cualquiera puede configurar `user.name` y `user.email` con tu nombre y correo: el autor de un commit **no** está verificado. Firmar un commit con una clave prueba que lo creó quien tiene esa clave. Hoy lo más simple es usar la misma clave SSH con la que ya te conectas, registrándola en la plataforma como clave de firma.",
      },
      {
        type: "term",
        term: "Commit firmado",
        definition: "un commit con una firma digital hecha con tu clave privada. La plataforma lo marca como «Verified» si la clave pública está registrada en tu cuenta.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519.pub
git config --global commit.gpgsign true    # firma todos los commits
git config --global tag.gpgsign true       # y los tags anotados
git log --show-signature -1                # verificación local (necesita allowedSignersFile)`,
        caption: "Aunque la opción se llame `gpg.format`, con `ssh` se usa tu clave SSH.",
      },
      {
        type: "try",
        prompt: "Tu equipo activó «exigir commits firmados» en `main`. Una compañera hace rebase de su rama y se pregunta si pierde las firmas. ¿Qué le dices?",
        answer: "El rebase crea commits nuevos, así que las firmas viejas no sirven. Pero si tiene `commit.gpgsign true`, Git firma automáticamente cada commit nuevo al reaplicarlo. Si no lo tiene activado, sus commits quedarán sin firmar y la regla los rechazará.",
      },
      {
        type: "check",
        question: "¿Por qué no alcanza con mirar el autor de un commit para saber quién lo hizo?",
        options: [
          "Porque Git borra el autor al hacer push y lo reemplaza por el dueño del remoto.",
          "Porque `user.name` y `user.email` los configura cualquiera; la firma prueba quién tiene la clave.",
          "Porque el autor solo se ve en la terminal de quien hizo el commit, no en la de los demás.",
        ],
        answer: 1,
        explanation: "Nada impide escribir el nombre de otra persona en la configuración. La firma depende de una clave privada que solo tiene su dueño.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Seguridad lista. Queda un problema que aparece cuando el proyecto crece: repositorios enormes donde clonar tarda media hora y `git status` se arrastra.",
      },
    ],
    keyTakeaways: [
      "Ante un secreto filtrado, primero revoca y rota; limpiar el historial es secundario.",
      "`git filter-repo` borra archivos o textos de toda la historia y obliga a reclonar.",
      "Previene en capas: ignore, escaneo local y en CI, push protection y credenciales cortas.",
      "Firma commits y tags con tu clave SSH; el autor sin firma no prueba nada.",
    ],
  },
  // ───────────── 23 ─────────────
  {
    slug: "git-repos-grandes-y-rendimiento",
    title: "Repositorios grandes y rendimiento",
    summary: "Acelera repositorios enormes y monorepos con clones superficiales y parciales, sparse-checkout, Git LFS para binarios y mantenimiento automático.",
    skillId: "git",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "acelerar un repositorio enorme con clones parciales, sparse-checkout, Git LFS y mantenimiento.",
    blocks: [
      {
        type: "p",
        text: "Entras a una empresa con un monorepo: la tienda, la app de repartidores, el panel interno y veinte librerías, todo en un repositorio. Clonarlo tarda 25 minutos, `git status` tarda segundos y la CI pierde tiempo bajando historia que nunca usa. Git moderno trae herramientas pensadas justamente para esto.",
      },
      {
        type: "term",
        term: "Monorepo",
        definition: "un solo repositorio que contiene muchos proyectos o paquetes, en lugar de un repositorio por proyecto (polirepo).",
      },
      {
        type: "p",
        text: "El monorepo permite cambiar una librería y todas las apps que la usan en un solo PR. A cambio, necesita herramientas de build que construyan solo lo afectado (Nx, Turborepo, Bazel), CODEOWNERS por carpeta y una CI que filtre por rutas. Y necesita que Git siga siendo rápido.",
      },
      { type: "h2", text: "Descargar menos" },
      {
        type: "code",
        lang: "bash",
        code: `git clone --depth 1 https://github.com/acme/mono.git           # superficial: solo el último commit
git clone --filter=blob:none https://github.com/acme/mono.git  # parcial: archivos bajo demanda
git clone --filter=tree:0 https://github.com/acme/mono.git     # aún más liviano, para CI efímera
git fetch --deepen=50                                           # profundiza un clon superficial`,
      },
      {
        type: "compare",
        caption: "Qué tipo de clon usar",
        columns: ["Superficial (`--depth 1`)", "Parcial (`--filter=blob:none`)"],
        rows: [
          { label: "Qué baja", values: ["Solo el último commit", "Toda la lista de commits; el contenido, cuando lo pides"] },
          { label: "Qué se rompe", values: ["`log`, `blame`, `merge-base`, `describe`", "Casi nada: baja lo que falte al usarlo"] },
          { label: "Ideal para", values: ["CI que solo compila", "Tu día a día en un repo grande"] },
        ],
      },
      {
        type: "check",
        question: "Tu CI clona con `--depth 1` y una herramienta que calcula «qué paquetes cambiaron respecto de main» empieza a fallar. ¿Por qué?",
        options: [
          "Porque el clon superficial no tiene la historia para encontrar la merge base con `main`.",
          "Porque `--depth 1` trae solo los archivos de la raíz y deja afuera las carpetas de cada paquete.",
          "Porque la CI no tiene internet después de clonar y no puede consultar `main` en GitHub.",
        ],
        answer: 0,
        explanation: "Sin historia no hay ancestro común que comparar. La solución es traer `main` con más profundidad o usar un clon parcial.",
      },
      { type: "h2", text: "Ver menos: sparse-checkout" },
      {
        type: "p",
        text: "`git sparse-checkout` hace que en tu carpeta aparezcan solo las carpetas que te importan, aunque el repositorio tenga cientos. Combinado con un clon parcial, solo bajas y ves lo que usas.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git clone --filter=blob:none --sparse https://github.com/acme/mono.git && cd mono
git sparse-checkout set apps/tienda packages/ui   # solo estas carpetas (y la raíz)
git sparse-checkout add packages/pagos
git sparse-checkout disable                       # vuelve al árbol completo`,
      },
      { type: "h2", text: "Binarios: Git LFS" },
      {
        type: "term",
        term: "Git LFS",
        definition: "una extensión de Git que guarda los archivos pesados (diseños, videos, modelos) en un almacenamiento aparte y deja en el repositorio solo un puntero chiquito.",
      },
      {
        type: "p",
        text: "Git guarda cada versión completa de un binario. Un diseño de 200 MB modificado diez veces engorda la historia para siempre, y todos lo bajan al clonar. Con LFS solo bajas las versiones que necesitas.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git lfs install
git lfs track "*.psd" "assets/video/**"   # escribe las reglas en .gitattributes
git add .gitattributes
git lfs ls-files                          # qué archivos maneja LFS`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Pasar a LFS binarios que ya están en la historia (`git lfs migrate import`) reescribe todos los commits: cambian los hashes y todos deben volver a clonar. Configura LFS desde el principio en proyectos con archivos pesados.",
      },
      { type: "h2", text: "Que todo vaya rápido en tu máquina" },
      {
        type: "code",
        lang: "bash",
        code: `git maintenance start             # tareas periódicas en segundo plano
git config core.fsmonitor true    # vigila cambios en vez de revisar todo (macOS y Windows)
git config core.untrackedCache true
GIT_TRACE2_PERF=1 git status      # mide en qué se va el tiempo
scalar clone https://github.com/acme/mono.git   # aplica lo anterior de una vez`,
      },
      {
        type: "try",
        prompt: "En tu repo, `git clone` tarda mucho pero después todo es rápido. En el de un compañero, clonar es rápido pero `git status` tarda 4 segundos. ¿Qué herramienta ayuda a cada uno?",
        answer: "Clonar lento es volumen de historia o binarios: clon parcial (`--filter=blob:none`) y Git LFS. `status` lento es la cantidad de archivos en la carpeta: `core.fsmonitor`, `core.untrackedCache` y sparse-checkout. Antes de tocar nada, mide con `GIT_TRACE2_PERF=1`.",
      },
      {
        type: "check",
        question: "Un equipo propone usar submódulos para separar cada app del monorepo. ¿Qué advertencia es razonable?",
        options: [
          "Que los submódulos no existen en Git: son una función exclusiva de GitHub y de sus repositorios.",
          "Que suman pasos y errores (como olvidar `git submodule update --init`): resérvalos para repositorios externos.",
          "Que los submódulos hacen que el repositorio pese el doble, porque copian cada app dentro del principal.",
        ],
        answer: 1,
        explanation: "Los submódulos funcionan, pero cada clon y cada cambio de rama necesita pasos extra. Para repositorios grandes suelen rendir más el clon parcial y sparse-checkout.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Llegaste a la última lección: un repaso práctico de los errores más comunes con Git y cómo salir de cada uno sin empeorar las cosas.",
      },
    ],
    keyTakeaways: [
      "`--depth 1` es ideal para CI que solo compila; `--filter=blob:none` para el día a día.",
      "`sparse-checkout` muestra solo las carpetas que necesitas.",
      "Usa Git LFS desde el principio para binarios; migrar después reescribe la historia.",
      "`git maintenance`, `fsmonitor` y `scalar` mantienen rápido un repo grande; mide antes de optimizar.",
    ],
  },
  // ───────────── 24 ─────────────
  {
    slug: "git-errores-comunes-y-como-salir",
    title: "Errores comunes y cómo salir de ellos",
    summary: "Un repaso práctico de los tropiezos más comunes con Git y el comando que arregla cada uno sin empeorarlo, con un hábito de respaldo antes de actuar.",
    skillId: "git",
    level: "intermedio",
    minutes: 8,
    module: "En producción",
    objective: "diagnosticar los tropiezos más comunes con Git y elegir el comando que los arregla sin empeorarlos.",
    blocks: [
      {
        type: "p",
        text: "Todo el mundo comete errores con Git: personas que recién empiezan y quienes llevan quince años. La diferencia es que la gente con experiencia **diagnostica antes de actuar** y sabe qué comando arregla cada situación. Esta lección es tu botiquín.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un botiquín de primeros auxilios: no hace falta ser médico para usarlo, pero sí saber qué remedio va para cada herida. Ponerle una venda a una quemadura puede empeorarla; usar `reset --hard` para todo, también.",
      },
      { type: "h2", text: "Antes de cualquier arreglo: dos hábitos" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Mira antes de tocar**: `git status` y `git log --oneline --graph -10` te dicen dónde estás y qué pasó.",
          "**Haz un respaldo gratis**: `git branch respaldo` antes de un reset o un rebase. Si algo sale mal, tu punto anterior sigue señalado.",
        ],
      },
      {
        type: "check",
        question: "Estás por hacer un `git reset --hard` en tu rama y no estás del todo seguro. ¿Qué paso de un segundo te protege?",
        options: [
          "`git branch respaldo` para señalar el commit actual.",
          "`git fetch`, para tener una copia actualizada del remoto.",
          "Cerrar el editor, para que no tenga archivos abiertos.",
        ],
        answer: 0,
        explanation: "Una rama de respaldo cuesta nada y deja tu punto actual señalado. Si el reset sale mal, `git reset --hard respaldo` te devuelve. Ojo: no protege cambios sin commit.",
      },
      { type: "h2", text: "El botiquín" },
      {
        type: "compare",
        caption: "Situación, diagnóstico y remedio",
        columns: ["Qué pasó", "Remedio"],
        rows: [
          { label: "Hice commit en `main` en vez de en mi rama (sin push)", values: ["El commit está en la rama equivocada", "`git branch feat/x`, `git reset --keep HEAD~1`, `git switch feat/x`"] },
          { label: "El último commit tiene un error de mensaje o le falta un archivo (sin push)", values: ["Commit local mejorable", "`git add archivo` y `git commit --amend`"] },
          { label: "«rejected: fetch first» al hacer push", values: ["El remoto tiene commits que no tienes", "`git pull --rebase` y `git push`, nunca `--force`"] },
          { label: "«Your local changes would be overwritten» al cambiar de rama", values: ["Cambios sin guardar chocan con la otra rama", "`git stash push -u` o un commit «wip»"] },
          { label: "Un merge o rebase a medias y me perdí", values: ["Operación en curso", "`git merge --abort` o `git rebase --abort`"] },
          { label: "Borré una rama o hice reset y perdí commits", values: ["Los commits siguen ahí sin etiqueta", "`git reflog` y `git branch rescate <hash>`"] },
          { label: "Un commit publicado en `main` rompió producción", values: ["Historia compartida", "`git revert <hash>` y `git push`"] },
          { label: "Subí una contraseña", values: ["Secreto expuesto en la historia", "Rotar la clave ya; después limpiar"] },
        ],
      },
      {
        type: "p",
        text: "Fíjate en el primer caso: `git branch feat/x` pone una etiqueta nueva en tu commit, `reset --keep HEAD~1` lleva `main` un paso atrás (y se niega si pisaría cambios sin guardar), y el commit queda solo en la rama nueva. Nada se perdió; solo moviste etiquetas.",
      },
      {
        type: "check",
        question: "Hiciste dos commits en `main` que eran para `feat/horarios`. No hiciste push. ¿Qué secuencia es correcta?",
        options: [
          "`git revert HEAD~2..HEAD` en `main` y luego crear la rama con esos commits.",
          "`git branch feat/horarios`, `git reset --keep HEAD~2` y `git switch feat/horarios`.",
          "`git push --force` a `main` y borrar la rama `feat/horarios` después.",
        ],
        answer: 1,
        explanation: "Como no publicaste, puedes mover etiquetas: la rama nueva conserva los commits y `main` vuelve dos pasos atrás. `revert` sería para historia ya publicada.",
      },
      { type: "h2", text: "Tres tropiezos más" },
      {
        type: "list",
        items: [
          "**Mis commits salen con otro correo**: corrige `git config user.email`; para el último commit, `git commit --amend --reset-author --no-edit`.",
          "**Un archivo ignorado sigue apareciendo**: ya estaba versionado; `git rm --cached archivo` y commit.",
          "**Estoy en «detached HEAD» con commits**: `git switch -c nombre` antes de irte.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "La regla que resume casi todo: lo que **no** publicaste lo puedes reescribir (amend, reset, rebase). Lo que **ya** publicaste en una rama compartida se corrige hacia adelante (revert, commits nuevos). Y lo que nunca guardaste en un commit, Git no lo puede rescatar.",
      },
      {
        type: "try",
        prompt: "Diagnostica: ejecutaste `git rebase origin/main`, apareció un conflicto, abriste el archivo, te asustaste, lo cerraste y ahora `git status` dice «interactive rebase in progress». No quieres seguir. ¿Qué haces?",
        answer: "`git rebase --abort`: cancela el rebase y deja tu rama exactamente como estaba antes. Después, con calma, puedes volver a intentarlo o pedir ayuda. Ningún commit se perdió.",
      },
      {
        type: "check",
        question: "Ya publicaste tu commit en `main`, que comparten todos, y notas un error de tipeo en el mensaje. ¿Qué haces?",
        options: [
          "`git commit --amend` para corregir el mensaje y `git push --force` a `main`.",
          "Lo dejas así, o si el contenido también está mal, haces un commit nuevo con el arreglo.",
          "`git reset --hard HEAD~1`, vuelves a hacer el commit con el mensaje bien y haces push.",
        ],
        answer: 1,
        explanation: "Reescribir `main` para corregir un mensaje rompería las copias de todo el equipo. Un mensaje imperfecto es mucho menos grave que una historia compartida reescrita.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta. Ya puedes trabajar con Git en un equipo real: guardar con criterio, integrar, revisar, deshacer, investigar y publicar. Para afianzarlo, resuelve los ejercicios de la habilidad y, en tu próximo proyecto, propone al equipo proteger `main` y acordar un flujo.",
      },
    ],
    keyTakeaways: [
      "Diagnostica antes de actuar: `git status` y `git log --oneline --graph`.",
      "Antes de un reset o rebase, `git branch respaldo` te da un punto de regreso gratis.",
      "Lo no publicado se reescribe; lo publicado se corrige hacia adelante con revert.",
      "Casi todo es recuperable con `--abort` o el reflog, salvo lo que nunca estuvo en un commit.",
    ],
  },
];

export default lessons;
