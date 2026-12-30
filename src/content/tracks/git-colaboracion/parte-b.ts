import type { Lesson } from "../../types";

/** Git: Trabajar en equipo y Cuando algo sale mal (lecciones 9–16). Plan: docs/curriculum/git-colaboracion.md */
const lessons: Lesson[] = [
  // ───────────── 9 ─────────────
  {
    slug: "git-remotos-clone-y-fetch",
    title: "Remotos: clone, fetch y origin/main",
    summary: "Clona el repositorio de tu equipo, entiende qué es origin/main y trae las novedades con git fetch sin tocar tu trabajo.",
    skillId: "git",
    level: "principiante",
    minutes: 8,
    module: "Trabajar en equipo",
    objective: "clonar un repositorio, traer novedades con `fetch` sin tocar tu trabajo y saber cuántos commits vas adelante o atrás.",
    blocks: [
      {
        type: "p",
        text: "Es tu primer día en el equipo de una app de delivery. Te pasan un enlace de GitHub y te dicen «clona el repo y mira el código». Hasta ahora tu historia vivía solo en tu computadora. ¿Cómo se conecta con la del resto del equipo?",
      },
      {
        type: "term",
        term: "Remoto",
        definition: "otra copia del mismo repositorio, normalmente en GitHub o GitLab, con la que tu repositorio intercambia commits. Tiene un nombre corto y una dirección (URL).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una carpeta compartida en la nube, pero donde cada persona trabaja sobre su propia copia completa y sincroniza cuando quiere. Nadie edita «en vivo» la copia de otro: se mandan y se traen commits. Por eso puedes trabajar sin internet y sincronizar después.",
      },
      { type: "h2", text: "Clonar: tu copia completa" },
      {
        type: "code",
        lang: "bash",
        code: `git clone git@github.com:acme/delivery.git
cd delivery
git remote -v         # origin  git@github.com:acme/delivery.git (fetch y push)
git log --oneline     # toda la historia del proyecto ya está en tu máquina`,
      },
      {
        type: "p",
        text: "`git clone` descarga **toda** la historia, no solo la última versión, y deja configurado un remoto llamado `origin` que apunta a la dirección desde donde clonaste. `origin` no es una palabra mágica: es solo el nombre por defecto.",
      },
      {
        type: "term",
        term: "Rama de seguimiento remoto",
        definition: "una etiqueta local, como `origin/main`, que recuerda dónde estaba la rama `main` del remoto la última vez que hablaste con él. No la editas tú: la actualiza Git.",
      },
      {
        type: "diagram",
        caption: "Tu repositorio tiene tu main y una «foto» de la main del remoto. Son etiquetas distintas que pueden apuntar a commits distintos.",
        layout: "nested",
        root: {
          label: "Tu repositorio local",
          children: [
            { label: "main", sub: "tu rama: la mueves tú" },
            { label: "origin/main", sub: "lo último que viste del remoto", highlight: true },
          ],
        },
      },
      {
        type: "check",
        question: "Ayer clonaste el proyecto. Hoy tu compañera subió 3 commits a `main` en GitHub. Sin ejecutar ningún comando, ¿qué tiene tu `origin/main`?",
        options: [
          "Los 3 commits nuevos: `origin/main` se actualiza sola en tiempo real cuando alguien sube algo.",
          "Lo que había ayer: solo se actualiza cuando hablas con el remoto, por ejemplo con `git fetch`.",
          "Nada: `origin/main` solo existe en GitHub y tu copia no tiene ninguna referencia a ella.",
        ],
        answer: 1,
        explanation: "`origin/main` es una foto local. Git no consulta el remoto por su cuenta: tienes que pedírselo con `fetch` (o `pull`, que lo incluye).",
      },
      { type: "h2", text: "fetch: mirar sin tocar" },
      {
        type: "p",
        text: "`git fetch` descarga los commits nuevos del remoto y actualiza `origin/main` y las demás ramas de seguimiento. **Nunca** toca tus ramas ni tus archivos. Es el comando más seguro de Git: puedes ejecutarlo siempre que quieras saber qué hay de nuevo.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git fetch                            # trae novedades de origin
git status -sb                       # ## main...origin/main [ahead 1, behind 3]
git log --oneline main..origin/main  # los 3 commits del remoto que aún no integraste
git log --oneline origin/main..main  # tu commit que todavía no subiste`,
        caption: "`A..B` significa «los commits que están en B y no en A».",
      },
      {
        type: "p",
        text: "«Ahead 1» quiere decir que tienes un commit que el remoto no tiene. «Behind 3», que el remoto tiene tres que tú no integraste. Saber leer esa línea te evita la mayoría de los sustos al subir cambios.",
      },
      {
        type: "try",
        prompt: "`git status -sb` muestra `## main...origin/main [behind 2]`. ¿Tienes algo para subir? ¿Qué te falta hacer para tener los cambios de tus compañeros en tu `main`?",
        answer: "No tienes nada para subir (no dice «ahead»). El remoto tiene 2 commits que tu `main` todavía no integró: ya los descargaste con fetch, pero falta integrarlos en tu rama, por ejemplo con `git pull` o `git merge origin/main`. Lo verás en la próxima lección.",
      },
      { type: "h2", text: "SSH o HTTPS: cómo te identificas" },
      {
        type: "compare",
        caption: "Las dos formas de conectarte a GitHub o GitLab",
        columns: ["SSH", "HTTPS"],
        rows: [
          { label: "Dirección", values: ["`git@github.com:acme/delivery.git`", "`https://github.com/acme/delivery.git`"] },
          { label: "Cómo te identificas", values: ["Una clave en tu máquina (`ed25519`)", "Un token o un gestor de credenciales"] },
          { label: "Lo que nunca debes hacer", values: ["Compartir tu clave privada", "Usar tu contraseña o un token con permisos de más"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "GitHub y la mayoría de las plataformas ya no aceptan tu contraseña para Git por HTTPS: piden un token de acceso o un gestor de credenciales. Si Git te pide usuario y contraseña y falla, ese es el motivo, no un problema de tu cuenta.",
      },
      {
        type: "check",
        question: "Estás a mitad de una funcionalidad, con cambios sin guardar, y quieres saber si tus compañeros subieron algo. ¿Qué comando es seguro ejecutar ahora mismo?",
        options: ["`git fetch`", "`git reset --hard origin/main`", "`git clone` otra vez en la misma carpeta"],
        answer: 0,
        explanation: "`fetch` solo descarga y actualiza las ramas de seguimiento; no toca tus archivos. `reset --hard` borraría tus cambios sin guardar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya ves lo que hay en el remoto. Ahora toca el ida y vuelta completo: integrar lo de los demás con `pull` y publicar lo tuyo con `push`.",
      },
    ],
    keyTakeaways: [
      "Un remoto es otra copia del repositorio; `origin` es el nombre por defecto al clonar.",
      "`origin/main` es una foto local del remoto que se actualiza con `fetch`.",
      "`git fetch` nunca toca tus ramas ni tus archivos.",
      "«Ahead» son commits tuyos sin subir; «behind», commits del remoto sin integrar.",
    ],
  },
  // ───────────── 10 ─────────────
  {
    slug: "git-pull-push-y-upstream",
    title: "Pull, push y la rama upstream",
    summary: "Publica una rama con git push -u, integra lo de tus compañeros con git pull y resuelve un push rechazado sin forzar ni perder trabajo.",
    skillId: "git",
    level: "principiante",
    minutes: 8,
    module: "Trabajar en equipo",
    objective: "publicar una rama nueva con upstream, actualizarla con `pull` y resolver un push rechazado sin forzar.",
    blocks: [
      {
        type: "p",
        text: "Terminaste el botón de «repetir pedido» en tu rama y quieres que el equipo lo vea. Haces `git push` y Git responde que la rama no tiene upstream. Otro día, en `main`, el push se rechaza con un mensaje que asusta. Vamos por partes.",
      },
      {
        type: "term",
        term: "Upstream",
        definition: "la rama del remoto asociada a tu rama local. Es la que usan `git pull`, `git push` y `git status` cuando no les dices nada más.",
      },
      { type: "h2", text: "push: publicar tu rama" },
      {
        type: "code",
        lang: "bash",
        code: `git switch main
git pull                                # parte de main actualizada
git switch -c feat/repetir-pedido
git add src/pedidos/repetir.js
git commit -m "feat: botón para repetir un pedido"
git push -u origin feat/repetir-pedido  # crea la rama remota y fija su upstream
git push                                # las siguientes veces, así de corto`,
        caption: "La `-u` (de upstream) se usa solo la primera vez.",
      },
      {
        type: "p",
        text: "Con `-u`, Git recuerda que tu `feat/repetir-pedido` se corresponde con `origin/feat/repetir-pedido`. Desde ahí, `git push` y `git pull` sin más argumentos saben adónde ir, y `git status` te dice si vas adelante o atrás.",
      },
      { type: "h2", text: "pull: fetch más integrar" },
      {
        type: "p",
        text: "`git pull` hace dos cosas seguidas: un `fetch` y luego integra la rama upstream en la tuya. Si solo el remoto avanzó, es un fast-forward y listo. Si los dos avanzaron, hay que elegir cómo combinarlos: con merge (crea un commit de merge) o con rebase (pone tus commits encima, lo verás en la próxima lección).",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si las ramas se separaron y no configuraste nada, Git moderno se niega a adivinar y te pide que elijas. Muchos equipos configuran una vez `git config --global pull.rebase true` para que `pull` use rebase y la historia quede lineal.",
      },
      {
        type: "check",
        question: "¿Cuál es la diferencia entre `git fetch` y `git pull`?",
        options: [
          "Ninguna: son sinónimos, y `pull` quedó solo por compatibilidad con versiones viejas.",
          "`fetch` solo descarga y actualiza `origin/*`; `pull` además integra esos cambios en tu rama actual.",
          "`fetch` sube tus commits al remoto y `pull` baja los de los demás e integra todo.",
        ],
        answer: 1,
        explanation: "`pull` = `fetch` + merge o rebase. Si quieres mirar antes de integrar, haz `fetch` y revisa con `git log`.",
      },
      { type: "h2", text: "Cuando el push se rechaza" },
      {
        type: "p",
        text: "El remoto solo acepta tu push si es un **fast-forward**: si su rama puede avanzar hasta tus commits sin perder ninguno. Si alguien subió commits que tú no tienes, el push se rechaza con «rejected (non-fast-forward)» o «fetch first». Git te está protegiendo de borrar el trabajo de otra persona.",
      },
      {
        type: "diagram",
        caption: "La forma correcta de salir de un push rechazado: integrar primero y volver a subir.",
        layout: "flow",
        nodes: [
          { label: "git push", sub: "rechazado" },
          { label: "git pull", sub: "trae e integra lo nuevo", highlight: true },
          { label: "Resuelves conflictos", sub: "si los hay" },
          { label: "git push", sub: "ahora sí" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: ver el rechazo y ejecutar `git push --force`. Eso reemplaza la rama remota por la tuya y **borra** los commits de tus compañeros. Nunca fuerces sobre `main`. Cuando de verdad necesites forzar en tu propia rama, hay una forma segura que verás en la próxima lección.",
      },
      {
        type: "try",
        prompt: "Tu `git push` en `main` fue rechazado porque tu compañero subió un arreglo hace cinco minutos. Escribe los comandos para publicar tu commit sin perder el suyo.",
        answer: "`git pull` (o `git pull --rebase`) para traer e integrar su commit; si hay conflictos, resolverlos; ejecutar los tests y luego `git push`. Nada de `--force`.",
      },
      { type: "h2", text: "Limpieza y tags" },
      {
        type: "list",
        items: [
          "`git push origin --delete feat/repetir-pedido` borra la rama en el remoto cuando ya se integró.",
          "Con `git config --global fetch.prune true`, cada `fetch` borra las `origin/*` de ramas que ya no existen en el remoto.",
          "Los tags no se suben con un `push` normal: usa `git push origin v1.2.0` o `git push --follow-tags`.",
        ],
      },
      {
        type: "check",
        question: "Creaste la rama `fix/horarios` y ejecutas `git push`. Git dice «The current branch fix/horarios has no upstream branch». ¿Qué haces?",
        options: [
          "`git push --force`",
          "`git push -u origin fix/horarios`",
          "Borrar la rama y crearla de nuevo desde GitHub.",
        ],
        answer: 1,
        explanation: "La rama todavía no existe en el remoto. `-u origin fix/horarios` la crea y deja configurada la upstream para los siguientes push y pull.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Mientras trabajas en tu rama, `main` sigue avanzando. Para que tu rama no quede vieja hay una herramienta muy usada en equipos: rebase. Y con ella aparece el único push forzado que sí está permitido.",
      },
    ],
    keyTakeaways: [
      "`git push -u origin rama` publica una rama nueva y fija su upstream.",
      "`git pull` es `fetch` más integrar (merge o rebase).",
      "Un push rechazado se resuelve integrando primero, nunca con `--force` a ciegas.",
      "Los tags se suben aparte; `fetch.prune` limpia ramas remotas borradas.",
    ],
    practice: ["git-crear-rama-y-publicar"],
  },
  // ───────────── 11 ─────────────
  {
    slug: "git-rebase-y-force-with-lease",
    title: "Rebase y el push forzado seguro",
    summary: "Actualiza tu rama con git rebase para una historia lineal, conoce la regla de oro de no reescribir historia compartida y publica con --force-with-lease.",
    skillId: "git",
    level: "intermedio",
    minutes: 8,
    module: "Trabajar en equipo",
    objective: "actualizar tu rama con rebase y publicarla con `--force-with-lease` sin romper el trabajo de nadie.",
    blocks: [
      {
        type: "p",
        text: "Hace tres días creaste `feat/cupones` desde `main`. Desde entonces el equipo integró diez cambios. Tu rama quedó vieja: no tiene esos arreglos y, cuando la integres, habrá más conflictos. Podrías hacer un merge de `main` en tu rama, pero tu equipo prefiere otra opción.",
      },
      {
        type: "term",
        term: "Rebase",
        definition: "tomar los commits de tu rama y volver a aplicarlos, uno por uno, encima de otro commit (por ejemplo, la última versión de `main`), como si hubieras empezado tu rama desde ahí.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina que escribiste tres capítulos sobre el borrador de un libro, y mientras tanto la editorial actualizó el borrador. Rebase es copiar tus tres capítulos encima del borrador nuevo. El contenido es el mismo, pero son hojas nuevas: las originales quedan aparte.",
      },
      { type: "h2", text: "Qué hace rebase" },
      {
        type: "code",
        lang: "bash",
        code: `git fetch origin                  # actualiza origin/main sin tocar nada
git switch feat/cupones
git rebase origin/main            # reaplica tus commits encima de origin/main
# si hay conflicto: lo resuelves, git add archivo, git rebase --continue
# si te pierdes: git rebase --abort  (vuelve a como estaba)
git log --oneline --graph         # historia lineal: tus commits al final`,
      },
      {
        type: "p",
        text: "El resultado se ve como si hubieras creado tu rama hoy. Pero recuerda la lección de hashes: tus commits ahora tienen otro padre, así que son **commits nuevos con hashes distintos**. Los viejos siguen existiendo un tiempo, pero tu rama ya no apunta a ellos.",
      },
      {
        type: "compare",
        caption: "Dos formas de poner tu rama al día con main",
        columns: ["Merge de main en tu rama", "Rebase sobre main"],
        rows: [
          { label: "Historia", values: ["Con commits de merge en el medio", "Lineal, como si empezaras hoy"] },
          { label: "Hashes de tus commits", values: ["No cambian", "Cambian: son commits nuevos"] },
          { label: "Si ya publicaste la rama", values: ["`git push` normal", "Necesitas un push forzado"] },
        ],
      },
      {
        type: "check",
        question: "Hiciste rebase de `feat/cupones` sobre `origin/main`. ¿Qué pasa con los hashes de tus 4 commits?",
        options: [
          "Son los mismos: rebase solo mueve la etiqueta de la rama.",
          "Cambian los 4, porque cada uno tiene ahora un padre distinto.",
          "Solo cambia el hash del primero, que es el que tiene padre nuevo.",
        ],
        answer: 1,
        explanation: "El primero tiene un padre nuevo, así que cambia su hash; el segundo apunta al primero nuevo, y así en cadena. Rebase crea commits nuevos.",
      },
      { type: "h2", text: "La regla de oro" },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca hagas rebase de commits que otras personas ya tienen y sobre los que trabajan, como `main` o una rama compartida. Si reemplazas esos commits por otros nuevos, sus copias quedan con commits «fantasma» duplicados. Rebasear **tu** rama, donde solo trabajas tú, es práctica habitual.",
      },
      {
        type: "p",
        text: "Detalle que confunde: durante un rebase, en los conflictos los papeles se invierten. «Ours» (`--ours`) es la rama sobre la que estás rebasando, como `main`, y «theirs» (`--theirs`) son tus commits. Si usas esos atajos, piénsalo dos veces.",
      },
      { type: "h2", text: "Publicar una rama reescrita" },
      {
        type: "p",
        text: "Si `feat/cupones` ya estaba en el remoto, después del rebase un `git push` normal se rechaza: tus commits nuevos no son un fast-forward de los viejos. Aquí sí hay que forzar, pero con cuidado.",
      },
      {
        type: "term",
        term: "--force-with-lease",
        definition: "un push forzado con seguro: solo reemplaza la rama remota si sigue exactamente donde la viste en tu último fetch. Si alguien subió algo mientras tanto, se niega.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git push --force-with-lease                     # seguro: falla si el remoto cambió
git push --force-with-lease --force-if-includes # aún más seguro (ver abajo)
git config --global alias.pushf "push --force-with-lease --force-if-includes"`,
      },
      {
        type: "p",
        text: "Si tu editor hace `fetch` automático en segundo plano, Git cree que ya viste lo último del remoto aunque tú no lo hayas mirado, y el seguro de `--force-with-lease` deja de proteger. `--force-if-includes` cubre ese caso: solo deja forzar si los commits del remoto que vas a reemplazar ya pasaron por tu rama local, es decir, si de verdad los integraste y no solo los descargaste.",
      },
      {
        type: "try",
        prompt: "Tu compañero te ayudó y subió un commit a tu rama `feat/cupones`. Tú, sin hacer fetch, hiciste rebase y ejecutas `git push --force-with-lease`. ¿Qué pasa y qué haces?",
        answer: "El push se rechaza: la rama remota ya no está donde la viste, porque tiene el commit de tu compañero. Haces `git fetch`, rebasas incluyendo su commit (`git rebase origin/feat/cupones` o `git pull --rebase`) y vuelves a publicar con `--force-with-lease`.",
      },
      {
        type: "check",
        question: "¿En cuál de estos casos es razonable usar `git push --force-with-lease`?",
        options: [
          "Tu push a `main` fue rechazado porque alguien subió commits que tú todavía no tienes.",
          "Rebasaste tu rama personal `feat/cupones`, que ya estaba publicada y en la que solo trabajas tú.",
          "Quieres borrar de `main` un commit que rompió producción, para que no quede rastro del error.",
        ],
        answer: 1,
        explanation: "Forzar es aceptable solo en ramas tuyas, tras reescribirlas. En `main` nunca: para deshacer algo publicado existe `git revert`, que verás más adelante.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu rama está al día y publicada. El paso siguiente en cualquier equipo es pedir que la revisen antes de integrarla: el pull request.",
      },
    ],
    keyTakeaways: [
      "Rebase reaplica tus commits encima de otro, creando commits nuevos con otros hashes.",
      "Regla de oro: no rebasees historia que otras personas ya tienen, como `main`.",
      "Tras rebasear una rama publicada, súbela con `--force-with-lease` (y `--force-if-includes`).",
      "Nunca fuerces sobre `main`; si te pierdes en un rebase, `git rebase --abort`.",
    ],
    practice: ["git-rebase-rama-publicada-seguro"],
  },
  // ───────────── 12 ─────────────
  {
    slug: "git-pull-requests-y-code-review",
    title: "Pull requests y code review",
    summary: "Abre pull requests pequeños y fáciles de revisar, revisa el código de otros con criterio y buen tono, y contribuye a proyectos ajenos desde un fork.",
    skillId: "git",
    level: "intermedio",
    minutes: 9,
    module: "Trabajar en equipo",
    objective: "abrir un pull request fácil de revisar, revisar el de otra persona con criterio y contribuir desde un fork.",
    blocks: [
      {
        type: "p",
        text: "Tu rama está publicada. En un equipo serio, nadie integra directamente en `main`: otra persona mira el cambio antes. Así se detectan errores, se comparte conocimiento y nadie queda como la única persona que entiende una parte del código.",
      },
      {
        type: "term",
        term: "Pull request (PR)",
        definition: "una propuesta, en GitHub o similar, para integrar una rama en otra. Muestra los cambios, corre los controles automáticos y permite comentar antes de aceptar. En GitLab se llama merge request.",
      },
      {
        type: "term",
        term: "Code review",
        definition: "la revisión del código de un PR por otra persona del equipo, que comenta, pregunta y finalmente aprueba o pide cambios.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como pedirle a alguien que lea tu correo importante antes de enviarlo. No duda de ti: dos pares de ojos ven más que uno, y quien revisa aprende de paso lo que hiciste.",
      },
      { type: "h2", text: "Un PR que da gusto revisar" },
      {
        type: "list",
        items: [
          "**Pequeño y enfocado**: un PR de 150 líneas recibe una revisión cuidadosa; uno de 2.000, un «aprobado» resignado.",
          "**Título claro**, como un buen mensaje de commit.",
          "**Descripción con contexto**: qué problema resuelve, por qué así y cómo probarlo.",
          "**Autorrevisión**: lee tu propio diff antes de pedir revisión; si no está listo, ábrelo como borrador.",
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: `git push -u origin fix/doble-pedido
gh pr create --draft --title "fix: evita pedidos duplicados al pagar" --body "Deshabilita Pagar mientras se procesa. Cómo probar: pulsa dos veces rápido."
gh pr checks --watch     # sigue los controles automáticos
gh pr ready              # sale de borrador: ya se puede revisar
gh pr checkout 482       # baja el PR de otra persona para probarlo`,
        caption: "`gh` es la herramienta de línea de comandos de GitHub; todo esto también se hace desde la web.",
      },
      {
        type: "check",
        question: "Tu funcionalidad de cupones toca 40 archivos y 1.800 líneas. ¿Qué haces para que la revisión sea útil?",
        options: [
          "Abrir un único PR y pedir que lo revisen con calma, con una descripción detallada de cada archivo.",
          "Dividirlo en PR pequeños que se integren por separado, por ejemplo modelo, cálculo y pantalla.",
          "Integrarlo sin revisión porque es demasiado grande para revisar, y corregir lo que aparezca en producción.",
        ],
        answer: 1,
        explanation: "Los PR grandes se revisan mal. Partirlo en pasos integrables, aunque la funcionalidad todavía no esté visible para usuarios, da revisiones mejores y más rápidas.",
      },
      { type: "h2", text: "Revisar con criterio" },
      {
        type: "list",
        ordered: true,
        items: [
          "**¿Hace lo que dice?** ¿Qué pasa con datos vacíos, errores de red o valores inesperados?",
          "**¿Es simple?** ¿Encaja con el resto del código? ¿Hay una forma más directa?",
          "**¿Se entiende?** ¿Lo entenderá otra persona en seis meses?",
          "**¿Tiene tests** que fallarían si el código estuviera mal?",
          "**¿Es seguro?** Datos sensibles en logs, permisos, entradas sin validar.",
        ],
      },
      {
        type: "p",
        text: "El estilo (espacios, comillas) lo vigilan herramientas automáticas como los linters, programas que revisan el código en busca de descuidos comunes, no las personas. Comenta sobre el código y no sobre quien lo escribió, explica el porqué y pregunta en lugar de ordenar: «¿qué pasa si `usuario` es nulo aquí?». Marca lo opcional con `nit:` para que se distinga de lo que bloquea.",
      },
      {
        type: "try",
        prompt: "Reescribe este comentario de revisión para que sea útil y amable: «esto está mal, no se hace así».",
        answer: "Por ejemplo: «Si el carrito llega vacío, `total[0]` lanza un error. ¿Qué te parece validar antes y devolver 0? Así evitamos el fallo que vimos en producción la semana pasada». Señala el problema concreto, propone una salida y explica el porqué.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Las herramientas de revisión con IA pueden detectar errores evidentes o resumir un PR grande. Úsalas como un primer filtro, igual que un linter, pero la aprobación final la da alguien que entiende el sistema y el negocio.",
      },
      { type: "h2", text: "Contribuir desde un fork" },
      {
        type: "p",
        text: "En proyectos de código abierto no tienes permiso para crear ramas en el repositorio original. Entonces haces un **fork**: tu propia copia del proyecto en la plataforma. Clonas tu fork (que queda como `origin`) y agregas el original como otro remoto, llamado por convención `upstream`.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git remote add upstream https://github.com/original/proyecto.git
git fetch upstream
git switch -c fix/typo-readme upstream/main   # parte de lo último del original
git push -u origin fix/typo-readme            # sube a TU fork
# y abres el PR desde tu fork hacia el repositorio original`,
      },
      {
        type: "check",
        question: "Trabajas desde un fork. ¿Qué remoto usas para traer lo último del proyecto original y a cuál subes tus ramas?",
        options: [
          "Traes de `origin` y subes tus ramas a `upstream`.",
          "Traes de `upstream` y subes a `origin` (tu fork).",
          "Todo con `origin`: el fork se sincroniza solo.",
        ],
        answer: 1,
        explanation: "`upstream` es el original, donde no puedes escribir; `origin` es tu fork. El PR va desde tu fork hacia el original.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las revisiones funcionan mientras todos se acuerden de pedirlas. Para que no dependa de la memoria de nadie, se configuran controles automáticos que protegen `main`.",
      },
    ],
    keyTakeaways: [
      "Un PR propone integrar una rama y es el espacio de revisión del equipo.",
      "PR pequeños, con contexto y autorrevisados reciben mejores revisiones.",
      "Revisa corrección, simplicidad, claridad, tests y seguridad; comenta el código, no a la persona.",
      "En un fork, traes de `upstream` y subes a `origin`.",
    ],
  },
  // ───────────── 13 ─────────────
  {
    slug: "git-proteger-main-y-hooks",
    title: "Controles automáticos: hooks y ramas protegidas",
    summary: "Protege main con reglas de la plataforma, checks de CI, CODEOWNERS y merge queue, y usa hooks locales para atrapar errores antes del commit.",
    skillId: "git",
    level: "intermedio",
    minutes: 8,
    module: "Trabajar en equipo",
    objective: "configurar reglas para `main` (PR, checks, CODEOWNERS) y un hook local, sabiendo qué protege cada uno.",
    blocks: [
      {
        type: "p",
        text: "Un viernes a la tarde, alguien con apuro sube directo a `main` un cambio sin revisar, los tests no corren y la app de pagos deja de funcionar. Nadie hizo nada «prohibido»: simplemente nada lo impedía. La solución es que las buenas prácticas las haga cumplir la herramienta, no la memoria.",
      },
      {
        type: "term",
        term: "Rama protegida",
        definition: "una rama con reglas configuradas en la plataforma (GitHub, GitLab) que bloquean ciertos cambios, por ejemplo subir sin PR o forzar un push.",
      },
      {
        type: "term",
        term: "Check de CI",
        definition: "un control automático de la integración continua (CI): se ejecuta en un servidor en cada PR, como los tests o el linter, y queda en verde o en rojo.",
      },
      { type: "h2", text: "Las reglas que más protegen" },
      {
        type: "list",
        items: [
          "Exigir un PR con al menos una aprobación, y descartarla si llegan commits nuevos.",
          "Exigir que los checks de CI estén en verde antes de integrar.",
          "Bloquear el push forzado y el borrado de la rama.",
          "Exigir la aprobación del equipo dueño de cada parte del código (CODEOWNERS).",
        ],
      },
      {
        type: "code",
        lang: "text",
        code: `# .github/CODEOWNERS: la última regla que coincide gana
*                    @acme/plataforma
/apps/tienda/        @acme/equipo-tienda
/packages/pagos/     @acme/equipo-pagos @acme/seguridad`,
        caption: "Si alguien toca `packages/pagos`, la plataforma pide revisión a pagos y seguridad.",
      },
      {
        type: "p",
        text: "En GitHub estas reglas se configuran como **rulesets** o reglas de protección de rama, desde la configuración del repositorio. GitLab tiene opciones equivalentes. Son un momento de configuración que evita años de sustos.",
      },
      {
        type: "check",
        question: "Tu equipo exige 1 aprobación. Tu PR fue aprobado y después agregaste un commit que cambia la lógica de pago. ¿Qué regla evita que se integre sin que nadie vea ese commit?",
        options: [
          "Bloquear el push forzado en la rama del PR.",
          "Descartar aprobaciones cuando llegan commits nuevos.",
          "Un archivo CODEOWNERS en la raíz del repositorio.",
        ],
        answer: 1,
        explanation: "Con esa regla, el commit nuevo anula la aprobación y hace falta otra revisión. Si no, una aprobación vieja cubriría código que nadie miró.",
      },
      { type: "h2", text: "Merge queue: cuando dos verdes dan rojo" },
      {
        type: "p",
        text: "Dos PR pueden pasar los tests por separado y romper `main` juntos: uno renombra una función y el otro la usa con el nombre viejo. En repositorios con mucho movimiento se usa una **merge queue**: la plataforma prueba cada PR combinado con los que van delante en la fila y solo integra si todo sigue en verde.",
      },
      { type: "h2", text: "Hooks: controles en tu máquina" },
      {
        type: "term",
        term: "Hook",
        definition: "un script que Git ejecuta solo en ciertos momentos, por ejemplo justo antes de crear un commit (`pre-commit`) o antes de un push (`pre-push`). Si el script falla, Git cancela la operación.",
      },
      {
        type: "code",
        lang: "bash",
        code: `#!/usr/bin/env bash
# .githooks/pre-commit  (actívalo con: git config core.hooksPath .githooks)
set -euo pipefail
npm run lint --silent                # el linter del proyecto
if git diff --cached | grep -q "console.log"; then
  echo "¿Quedó un console.log? Revisa lo preparado." >&2
  exit 1
fi`,
        caption: "Corre el linter del proyecto y frena commits con un console.log en lo preparado.",
      },
      {
        type: "p",
        text: "Los hooks viven en `.git/hooks`, que no se comparte al clonar. Por eso los equipos guardan los scripts en una carpeta versionada y la activan con `core.hooksPath`, o usan herramientas como Husky, Lefthook o pre-commit, que los instalan por ti.",
      },
      {
        type: "compare",
        caption: "Hooks locales frente a reglas en la plataforma",
        columns: ["Hook local", "Regla y CI en la plataforma"],
        rows: [
          { label: "Cuándo actúa", values: ["Antes del commit o del push, en tu máquina", "En el PR, en el servidor"] },
          { label: "Se puede saltar", values: ["Sí, con `--no-verify`", "No, salvo que un administrador la desactive"] },
          { label: "Para qué sirve", values: ["Avisarte rápido, ahorrar idas y vueltas", "Garantizar que nada llegue a main sin control"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un hook local es una ayuda, no un control de seguridad: cualquiera lo salta con `git commit --no-verify` o simplemente no lo instala. Todo lo que sea crítico (tests, escaneo de secretos) se repite en la CI y se exige con reglas de la rama.",
      },
      {
        type: "check",
        question: "Tu equipo quiere asegurarse de que **ningún** cambio sin tests en verde llegue a `main`. ¿Qué es lo que realmente lo garantiza?",
        options: [
          "Un hook `pre-push` que ejecuta los tests en la computadora de cada persona antes de subir.",
          "Exigir en la rama protegida que el check de tests esté en verde antes de integrar.",
          "Pedirle a cada persona que corra los tests y lo confirme en la descripción del PR.",
        ],
        answer: 1,
        explanation: "El hook se puede saltar y la memoria falla. La regla de la plataforma corre en el servidor y bloquea la integración sin excepciones.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con estas defensas, los errores graves son raros, pero los pequeños pasan todos los días: un commit con el archivo equivocado, un cambio que querías descartar. En el próximo módulo aprendes a deshacer casi cualquier cosa.",
      },
    ],
    keyTakeaways: [
      "Protege `main`: PR con aprobación, checks en verde, sin push forzado y CODEOWNERS.",
      "Una merge queue evita que dos PR verdes por separado rompan `main` juntos.",
      "Los hooks ejecutan controles en tu máquina; compártelos con `core.hooksPath` o una herramienta.",
      "Los hooks se pueden saltar: lo crítico se repite en CI y se exige en la plataforma.",
    ],
  },
  // ───────────── 14 ─────────────
  {
    slug: "git-deshacer-restore-y-reset",
    title: "Deshacer en local: restore y reset",
    summary: "Elige la herramienta justa para deshacer en tu máquina: restore para archivos, amend para el último commit y los tres modos de reset para commits locales.",
    skillId: "git",
    level: "intermedio",
    minutes: 8,
    module: "Cuando algo sale mal",
    objective: "elegir entre `restore`, `commit --amend` y los tres modos de `reset` según qué quieras deshacer.",
    blocks: [
      {
        type: "p",
        text: "Hiciste tres commits que no te convencen, preparaste un archivo que no tocaba y además quieres tirar los cambios de otro. Si buscas en internet, todas las respuestas dicen `git reset --hard`. Usarlo para todo es como apagar la luz con un martillo: funciona, pero rompe cosas.",
      },
      {
        type: "p",
        text: "El truco es preguntarte **qué** quieres deshacer: ¿cambios en tu carpeta, cambios preparados, commits que solo tienes tú o commits que ya publicaste? Cada caso tiene su herramienta, que solo toca esa parte.",
      },
      {
        type: "compare",
        caption: "Qué usar según lo que quieras deshacer",
        columns: ["Qué tocas", "Comando"],
        rows: [
          { label: "Descartar cambios no preparados de un archivo", values: ["Tu carpeta", "`git restore archivo`"] },
          { label: "Sacar algo de la staging area", values: ["Lo preparado", "`git restore --staged archivo`"] },
          { label: "Corregir el último commit (no publicado)", values: ["Un commit local", "`git commit --amend`"] },
          { label: "Deshacer varios commits no publicados", values: ["Commits locales", "`git reset` con el modo justo"] },
          { label: "Deshacer un commit ya publicado", values: ["Historia compartida", "`git revert` (próxima lección)"] },
        ],
      },
      { type: "h2", text: "reset: mover la etiqueta de la rama hacia atrás" },
      {
        type: "p",
        text: "`git reset` mueve tu rama actual a otro commit, por ejemplo `HEAD~2` (dos commits antes de donde estás). Los commits que quedan «adelante» ya no están en la rama. La diferencia entre sus tres modos es qué pasa con los cambios de esos commits.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Volvamos a las cajas de envío. Con `--soft`, deshaces el envío pero las cosas quedan dentro de la caja. Con `--mixed`, las sacas de la caja y quedan sobre la mesa. Con `--hard`, las tiras a la basura.",
      },
      {
        type: "list",
        items: [
          "`--soft`: mueve la rama; los cambios quedan **preparados**. Ideal para rehacer varios commits como uno.",
          "`--mixed` (el modo por defecto): mueve la rama; los cambios quedan en tus archivos **sin preparar**.",
          "`--hard`: mueve la rama y **descarta** los cambios de tus archivos. Lo no guardado se pierde.",
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: `git reset --soft HEAD~3        # junta los 3 últimos commits en cambios preparados…
git commit -m "feat: checkout con cupones"   # …y los guardas como uno solo
git reset HEAD~1               # deshace el último commit; cambios en tus archivos
git reset --hard origin/main   # deja tu rama EXACTAMENTE como el remoto (pierdes lo local)
git reset --keep HEAD~1        # como --hard, pero se niega si pisaría cambios sin guardar`,
      },
      {
        type: "check",
        question: "Hiciste 2 commits locales y te das cuenta de que deberían ser uno solo con otro mensaje. No quieres perder nada. ¿Qué haces?",
        options: [
          "`git reset --hard HEAD~2` y vuelves a escribir el código.",
          "`git reset --soft HEAD~2` y luego `git commit` con el mensaje nuevo.",
          "`git revert HEAD~2` y luego `git commit --amend` con el mensaje nuevo.",
        ],
        answer: 1,
        explanation: "`--soft` deja los cambios de los dos commits preparados: un solo `git commit` los guarda juntos. `--hard` los tiraría y `revert` crea commits inversos.",
      },
      { type: "h2", text: "Los comandos que no perdonan" },
      {
        type: "callout",
        tone: "warning",
        text: "`git reset --hard` y `git restore archivo` descartan cambios que **nunca** guardaste en un commit, y esos no se pueden recuperar. Si tienes dudas, guarda antes: un commit temporal o `git stash` (lo verás pronto). Y `git clean -fd` borra archivos que Git no sigue: ejecútalo primero con `-n` para ver qué borraría.",
      },
      {
        type: "p",
        text: "Hay otra regla importante: `reset` y `--amend` reescriben historia. Úsalos solo en commits que todavía no subiste. Si ya están en el remoto, al subir te pedirá forzar, y en una rama compartida eso rompe el trabajo de los demás.",
      },
      {
        type: "try",
        prompt: "Hiciste `git commit` y te olvidaste de agregar `estilos.css`. Todavía no subiste nada. ¿Cuál es la forma más corta de arreglarlo sin crear un commit extra?",
        answer: "`git add estilos.css` y luego `git commit --amend --no-edit`. El último commit se reemplaza por uno que incluye el archivo, con el mismo mensaje. Como no estaba publicado, no afecta a nadie.",
      },
      {
        type: "check",
        question: "Probaste una idea, no funcionó y quieres tirar **todos** los cambios sin guardar de tu carpeta para volver al último commit. ¿Qué comando lo hace?",
        options: ["`git reset --soft HEAD`", "`git restore .`", "`git fetch`"],
        answer: 1,
        explanation: "`git restore .` descarta los cambios no preparados de todos los archivos (si también preparaste algo, `git reset --hard` limpia todo). Úsalo sabiendo que no hay vuelta atrás para esos cambios.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Todo esto vale para lo que solo está en tu máquina. ¿Y si el commit malo ya está en `main` y lo tiene todo el equipo? Ahí se deshace de otra forma, y además vas a conocer la red de seguridad que rescata commits «perdidos».",
      },
    ],
    keyTakeaways: [
      "Antes de deshacer, pregúntate qué zona quieres tocar: archivos, preparado, commits locales o publicados.",
      "`git restore` actúa sobre archivos; `--staged` solo saca de la staging area.",
      "`reset --soft` deja los cambios preparados, `--mixed` sin preparar y `--hard` los descarta.",
      "`reset` y `--amend` reescriben historia: úsalos solo en commits no publicados.",
    ],
  },
  // ───────────── 15 ─────────────
  {
    slug: "git-revert-y-reflog",
    title: "Deshacer en público y recuperar lo perdido: revert y reflog",
    summary: "Deshaz un commit ya publicado con git revert sin reescribir historia, y recupera commits que creías perdidos con el reflog.",
    skillId: "git",
    level: "intermedio",
    minutes: 8,
    module: "Cuando algo sale mal",
    objective: "revertir un commit publicado sin reescribir historia y recuperar commits «perdidos» con el reflog.",
    blocks: [
      {
        type: "p",
        text: "El commit `4e1a9c2`, que ya está en `main`, rompió el cálculo de envíos en producción. Todo el equipo ya lo descargó. Borrarlo con `reset` y forzar el push dejaría a tus compañeros con una historia que no coincide. Necesitas deshacerlo **hacia adelante**.",
      },
      {
        type: "term",
        term: "Revert",
        definition: "un commit nuevo que aplica el cambio inverso de otro commit: lo que aquel agregó, este lo quita, y viceversa. La historia no se reescribe: crece.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "En contabilidad no se borra un asiento equivocado del libro: se agrega uno nuevo que lo compensa. Así queda registro de qué pasó y de cómo se corrigió. `git revert` funciona igual.",
      },
      { type: "h2", text: "Revertir paso a paso" },
      {
        type: "code",
        lang: "bash",
        code: `git switch main
git pull                          # parte de lo último
git revert --no-edit 4e1a9c2      # crea «Revert "…"» con el cambio inverso
git push                          # push normal: es historia nueva, nada que forzar`,
        caption: "Sin `--no-edit`, Git abre el editor para que expliques por qué revertiste.",
      },
      {
        type: "check",
        question: "Un commit publicado en `main` rompió producción y tus compañeros ya lo tienen. ¿Cuál es la forma correcta de deshacerlo?",
        options: [
          "`git reset --hard HEAD~1` y `git push --force`.",
          "`git revert <hash>` y `git push`.",
          "`git commit --amend` para cambiar el commit.",
        ],
        answer: 1,
        explanation: "`revert` deshace con un commit nuevo, así que nadie pierde nada y el push es normal. `reset` con push forzado y `--amend` reescriben historia compartida.",
      },
      {
        type: "p",
        text: "Si lo que quieres deshacer es un **commit de merge** (por ejemplo, todo un PR integrado), Git necesita saber cuál de sus dos padres es la línea principal. Casi siempre es el primero: `git revert -m 1 <hash-del-merge>`.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Trampa de revertir un merge: si luego arreglas la rama y la vuelves a integrar, Git cree que esos commits ya están en la historia y no los trae de nuevo. La salida es revertir el revert (`git revert <hash-del-revert>`) antes de integrar los arreglos.",
      },
      { type: "h2", text: "reflog: la caja negra de tu repositorio" },
      {
        type: "p",
        text: "Ahora el caso contrario: hiciste un `git reset --hard HEAD~2` en tu rama y te das cuenta de que esos dos commits sí servían. No están en `git log`. ¿Se perdieron? Casi seguro que no.",
      },
      {
        type: "term",
        term: "Reflog",
        definition: "el registro local de cada vez que HEAD o una rama se movió: commits, resets, rebases, cambios de rama. Permite volver a cualquiera de esos puntos.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git reflog
# 1c9d2e4 HEAD@{0}: reset: moving to HEAD~2
# 8af31b0 HEAD@{1}: commit: feat: valida cupones vencidos
# 52e7a19 HEAD@{2}: commit: feat: modelo de cupones
git branch rescate 8af31b0     # opción 1: una rama nueva en el commit «perdido»
git reset --hard HEAD@{1}      # opción 2: devolver tu rama a donde estaba`,
      },
      {
        type: "p",
        text: "Cada línea es un lugar donde estuvo HEAD. Encuentras el último punto bueno y vuelves ahí. Después de un merge o un rebase, Git además deja `ORIG_HEAD` apuntando a donde estabas antes: `git reset --hard ORIG_HEAD` deshace la operación entera.",
      },
      {
        type: "diagram",
        caption: "El rescate típico: el reflog te dice dónde estabas y una rama nueva vuelve a señalar ese commit.",
        layout: "flow",
        nodes: [
          { label: "reset --hard", sub: "«perdiste» 2 commits" },
          { label: "git reflog", sub: "buscas el punto anterior", highlight: true },
          { label: "git branch rescate", sub: "lo vuelves a señalar" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "El reflog tiene límites. Es **local**: no se sube con push ni existe en un clon nuevo. Caduca: por defecto Git borra las entradas inalcanzables tras unos 30 días. Y solo registra commits: los cambios que nunca guardaste no aparecen.",
      },
      {
        type: "try",
        prompt: "Hiciste un rebase que salió mal: tus commits quedaron mezclados y ya terminó, así que `git rebase --abort` no funciona. ¿Cómo vuelves a como estabas antes del rebase?",
        answer: "`git reset --hard ORIG_HEAD`, porque el rebase dejó `ORIG_HEAD` apuntando a tu punta anterior. Si después hiciste otras operaciones, busca en `git reflog` la línea anterior a «rebase (start)» y haz `git reset --hard HEAD@{n}` con ese número.",
      },
      {
        type: "check",
        question: "Clonaste el repositorio en una computadora nueva y buscas en `git reflog` un commit que perdiste la semana pasada en tu laptop. ¿Lo encontrarás?",
        options: [
          "Sí: el reflog viaja con el repositorio y se descarga al clonarlo.",
          "No: el reflog es local de cada copia; tienes que buscarlo en la laptop.",
          "Sí, pero solo si hiciste push desde la laptop antes de perderlo.",
        ],
        answer: 1,
        explanation: "El reflog vive solo en la copia donde ocurrieron los movimientos. El clon nuevo arranca con un reflog vacío.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes deshacer y rescatar. Queda un problema muy cotidiano: estás a mitad de algo y te piden atender una urgencia en otra rama. Git tiene dos herramientas para no mezclar nada.",
      },
    ],
    keyTakeaways: [
      "`git revert` deshace un commit publicado con un commit nuevo, sin reescribir historia.",
      "Para revertir un merge se indica el padre principal con `-m 1`.",
      "El reflog registra cada movimiento de HEAD y permite rescatar commits «perdidos».",
      "El reflog es local, caduca y no guarda cambios que nunca estuvieron en un commit.",
    ],
    practice: ["git-revertir-commit-publicado"],
  },
  // ───────────── 16 ─────────────
  {
    slug: "git-stash-y-worktree",
    title: "Interrupciones: stash y worktree",
    summary: "Aparca trabajo a medias con git stash y atiende un hotfix en otro directorio con git worktree, sin perder ni mezclar nada.",
    skillId: "git",
    level: "intermedio",
    minutes: 7,
    module: "Cuando algo sale mal",
    objective: "aparcar trabajo a medias con `stash` y atender un hotfix en otro directorio con `worktree`.",
    blocks: [
      {
        type: "p",
        text: "Estás a mitad del filtro de búsqueda, con cambios por todos lados que todavía no funcionan. Te escriben: «se cae el pago en producción, ¿lo ves ya?». No quieres hacer un commit con código roto, pero tampoco perder lo que hiciste. Y para cambiar de rama, Git te pide tener la carpeta limpia.",
      },
      {
        type: "term",
        term: "Stash",
        definition: "una pila donde Git guarda tus cambios sin confirmar y deja la carpeta limpia, para que puedas recuperarlos más tarde.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como guardar lo que tenías sobre el escritorio en un cajón para hacer lugar a una urgencia. Cuando terminas, sacas todo del cajón y sigues donde estabas.",
      },
      { type: "h2", text: "stash: aparcar por un rato" },
      {
        type: "code",
        lang: "bash",
        code: `git stash push -u -m "wip: filtros de búsqueda"  # -u incluye archivos nuevos
git switch main                                   # carpeta limpia: ya puedes cambiar
# … atiendes la urgencia …
git switch feat/filtros
git stash list               # stash@{0}: On feat/filtros: wip: filtros de búsqueda
git stash pop                # aplica el último stash y lo saca de la pila`,
      },
      {
        type: "p",
        text: "Sin `-u`, el stash solo guarda los archivos que Git ya seguía y deja afuera los nuevos. `git stash apply` hace lo mismo que `pop`, pero deja una copia en la pila. Y `git stash show -p stash@{1}` te muestra qué hay dentro de una entrada antes de aplicarla.",
      },
      {
        type: "check",
        question: "Creaste el archivo nuevo `filtros.js` y modificaste `buscar.js`. Ejecutas `git stash` sin opciones y cambias de rama. ¿Qué pasa con `filtros.js`?",
        options: [
          "Queda guardado en el stash junto con `buscar.js`, porque stash guarda todo lo que cambió.",
          "Se queda en la carpeta: el stash sin `-u` no incluye archivos que Git no seguía.",
          "Git lo borra de la carpeta al cambiar de rama.",
        ],
        answer: 1,
        explanation: "Un archivo nuevo no está seguido por Git, así que `stash` sin `-u` no lo toma. Te acompaña a la otra rama, lo que puede confundirte. Usa `-u`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los stash son locales, no tienen contexto y se olvidan fácil: en un mes nadie recuerda qué era `stash@{4}`. Úsalos para interrupciones de minutos u horas. Si el trabajo va a quedar parado días, mejor un commit «wip» en tu rama y súbelo.",
      },
      { type: "h2", text: "worktree: otra carpeta, la misma historia" },
      {
        type: "term",
        term: "Worktree",
        definition: "una carpeta de trabajo adicional conectada al mismo repositorio. Cada una puede estar en una rama distinta y comparten toda la historia, sin volver a clonar.",
      },
      {
        type: "p",
        text: "Con un worktree no tocas tu carpeta actual: el filtro a medio hacer, el servidor de desarrollo corriendo y el editor abierto quedan como estaban. Abres el hotfix en otra carpeta, lo arreglas allí y vuelves.",
      },
      {
        type: "code",
        lang: "bash",
        code: `git fetch
git worktree add -b hotfix/pago-doble ../tienda-hotfix origin/main
cd ../tienda-hotfix && npm ci && npm test
# … arreglas, haces commit y push desde esta carpeta …
cd ../tienda
git worktree list
git worktree remove ../tienda-hotfix`,
      },
      {
        type: "compare",
        caption: "¿Stash o worktree?",
        columns: ["stash", "worktree"],
        rows: [
          { label: "Interrupción", values: ["Corta, de minutos", "Larga o en paralelo"] },
          { label: "Tu carpeta actual", values: ["Se limpia y luego restauras", "No se toca"] },
          { label: "Ideal para", values: ["Cambiar de rama un momento", "Hotfix, revisar un PR, correr tests mientras sigues"] },
        ],
      },
      {
        type: "try",
        prompt: "Tu compañera te pide probar su PR en tu máquina, pero tú tienes el servidor de desarrollo corriendo con tus cambios a medias. ¿Qué harías para probar su rama sin cortar tu trabajo?",
        answer: "Un worktree: `git fetch` y `git worktree add ../revision origin/su-rama` (o con `gh pr checkout` dentro de esa carpeta). Pruebas allí, le dejas comentarios y luego `git worktree remove ../revision`. Tu carpeta y tu servidor siguen igual.",
      },
      {
        type: "check",
        question: "Intentas crear un worktree con la rama `feat/filtros`, pero esa rama ya está abierta en tu carpeta principal. Git se niega. ¿Por qué?",
        options: [
          "Porque los worktrees solo aceptan ramas nuevas que todavía no tengan commits.",
          "Porque una misma rama no puede estar en dos worktrees a la vez: se pisarían.",
          "Porque hay que hacer push de la rama antes de abrirla en otro worktree.",
        ],
        answer: 1,
        explanation: "Si dos carpetas tuvieran la misma rama, un commit en una movería la rama debajo de la otra. Git lo impide. Crea otra rama o usa otra existente.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes moverte cuando algo sale mal. En el próximo módulo vas a investigar: leer la historia para entender por qué el código es como es, y encontrar el commit exacto que rompió algo.",
      },
    ],
    keyTakeaways: [
      "`git stash push -u -m` guarda cambios sin confirmar (incluidos archivos nuevos) y limpia la carpeta.",
      "`pop` aplica y saca de la pila; `apply` aplica y conserva la copia.",
      "Para trabajo parado varios días, mejor un commit «wip» en tu rama que un stash.",
      "`git worktree` abre otra rama en otra carpeta sin tocar tu trabajo ni volver a clonar.",
    ],
  },
];

export default lessons;
