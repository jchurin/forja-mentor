import type { Track } from "../types";

const track: Track = {
  slug: "git-colaboracion",
  title: "Git de cero a producción: historia, ramas y colaboración",
  description:
    "Domina Git con un modelo mental sólido: objetos, ramas, rebase, recuperación de errores, flujos de equipo, monorepos y seguridad del historial.",
  kind: "tecnologia",
  icon: "🌿",
  skillIds: ["git"],
  lessons: [
    // ───────────────────────────── FUNDAMENTOS ─────────────────────────────
    {
      slug: "modelo-mental-de-git-y-commits",
      title: "El modelo mental de Git: objetos, commits y referencias",
      summary:
        "Entiende cómo funciona Git por dentro: blobs, trees, commits y referencias, HEAD y las tres zonas, y aprende a escribir commits claros y atómicos.",
      skillId: "git",
      level: "principiante",
      module: "Fundamentos",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "Mucha gente usa Git memorizando comandos y cruzando los dedos para que nada se rompa. El problema es que, cuando algo sale mal, sin un modelo mental no sabes qué pasó ni cómo arreglarlo. La buena noticia es que el modelo de Git es más sencillo de lo que parece: es una **base de datos de objetos inmutables** direccionados por su contenido, más unas pocas **etiquetas móviles** que apuntan a esos objetos. Cuando lo entiendes, los comandos dejan de ser magia.",
        },
        { type: "h2", text: "Los cuatro tipos de objeto" },
        {
          type: "p",
          text: "Dentro de `.git/objects` Git guarda todo como objetos identificados por un hash de su contenido (SHA-1 por defecto; los repositorios nuevos pueden usar SHA-256 con `git init --object-format=sha256`). Si el contenido cambia, cambia el hash; por eso la historia es a prueba de manipulaciones silenciosas.",
        },
        {
          type: "list",
          items: [
            "**blob**: el contenido de un archivo, sin nombre ni permisos. Dos archivos idénticos en carpetas distintas comparten el mismo blob.",
            "**tree**: un directorio. Lista entradas con modo, nombre y el hash de un blob o de otro tree.",
            "**commit**: apunta a un tree raíz (la instantánea completa del proyecto), a cero o más commits padre, y guarda autor, committer, fechas y mensaje.",
            "**tag anotado**: un objeto que apunta a otro objeto (normalmente un commit) con mensaje, autor y, opcionalmente, firma.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `git cat-file -t HEAD            # commit
git cat-file -p HEAD            # tree 4b82..., parent 9f1c..., author, mensaje
git cat-file -p 'HEAD^{tree}'   # 100644 blob a1b2... README.md / 040000 tree c3d4... src
git rev-parse HEAD              # hash completo del commit actual
echo 'hola' | git hash-object --stdin   # el hash que tendría ese contenido como blob`,
          caption: "Comandos de «fontanería» para inspeccionar los objetos directamente.",
        },
        {
          type: "p",
          text: "Fíjate en la consecuencia: un commit **no guarda diferencias**, guarda una instantánea completa mediante su tree. Git es eficiente porque reutiliza los blobs y trees que no cambian y, además, comprime los objetos en **packfiles** con deltas. Los diffs que ves en `git diff` o `git show` se calculan al vuelo comparando instantáneas.",
        },
        { type: "h2", text: "Referencias: ramas, tags y HEAD" },
        {
          type: "p",
          text: "Los objetos son inmutables, pero necesitas nombres que cambien. Una **rama** es un archivo diminuto (por ejemplo `.git/refs/heads/main`, o una línea en `.git/packed-refs`) que contiene el hash de un commit. Un **tag** es una referencia que, por convención, no se mueve. **HEAD** es la referencia especial que indica dónde estás: normalmente apunta a una rama (`ref: refs/heads/main`), y esa rama apunta a un commit. Al hacer un commit nuevo, Git crea el objeto y mueve la rama a la que apunta HEAD. Eso es todo lo que significa «trabajar en una rama».",
        },
        {
          type: "callout",
          tone: "info",
          text: "Si Git dice que estás en «detached HEAD», HEAD apunta directamente a un commit, no a una rama. Puedes mirar y experimentar sin problema, pero si haces commits ahí, crea una rama con `git switch -c nombre` para no perderlos de vista.",
        },
        { type: "h2", text: "Las tres zonas" },
        {
          type: "list",
          items: [
            "**Working tree** (directorio de trabajo): los archivos tal como los ves y editas.",
            "**Índice** o staging area: la propuesta del próximo tree; `git add` escribe blobs y los registra ahí.",
            "**Repositorio**: los objetos y referencias dentro de `.git`.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `git status                 # ¿qué cambió y qué está preparado?
git diff                   # working tree vs índice
git add src/carrito.ts     # preparar un archivo concreto
git diff --staged          # índice vs último commit: lo que vas a confirmar
git commit -m "fix: corrige el cálculo del IVA en el carrito"
git log --oneline --graph  # la historia como grafo`,
          caption: "Revisa siempre lo que vas a confirmar antes de hacer el commit.",
        },
        { type: "h2", text: "Qué hace bueno a un commit" },
        {
          type: "list",
          items: [
            "**Atómico**: contiene un único cambio lógico. Corregir un bug y renombrar variables en otro módulo son dos commits.",
            "**Completo**: el proyecto compila y los tests pasan después de él. Esto hace posible usar `git bisect` para encontrar qué commit introdujo un error.",
            "**Bien descrito**: el mensaje explica el **qué** y, sobre todo, el **por qué**. El diff ya muestra el cómo.",
          ],
        },
        {
          type: "p",
          text: "Una convención extendida es una primera línea corta (unos 50 caracteres) en modo imperativo, una línea en blanco y un cuerpo opcional con el contexto. Muchos equipos usan prefijos como `feat:`, `fix:` o `refactor:` siguiendo **Conventional Commits**, lo que permite generar changelogs y versiones semánticas de forma automática.",
        },
        {
          type: "code",
          lang: "text",
          code: `fix: evita pedidos duplicados al pulsar dos veces «Pagar»

El botón no se deshabilitaba mientras la petición estaba en curso,
así que un doble clic creaba dos pedidos. Ahora se bloquea hasta
recibir respuesta del servidor.

Refs: #482`,
          caption: "Asunto en imperativo, línea en blanco y cuerpo que explica el porqué.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Casi nada se pierde en Git una vez confirmado: los objetos siguen ahí aunque ninguna rama los apunte, hasta que el recolector de basura los elimina (por defecto, semanas después). `git reflog` muestra por dónde ha pasado HEAD y te permite recuperarlos.",
        },
      ],
      keyTakeaways: [
        "Git es una base de datos de objetos inmutables (blob, tree, commit, tag) direccionados por hash.",
        "Cada commit apunta a una instantánea completa (un tree) y a sus padres; juntos forman un grafo.",
        "Ramas, tags y HEAD son referencias: nombres móviles que apuntan a commits.",
        "Working tree, índice y repositorio son las tres zonas; git add prepara el próximo commit.",
        "Los buenos commits son atómicos, dejan el proyecto funcionando y explican el porqué.",
      ],
    },
    {
      slug: "git-staging-area-configuracion-y-gitignore",
      title: "Configuración, staging area y .gitignore como un profesional",
      summary:
        "Configura Git correctamente, domina el índice con add -p y restore, e ignora archivos con .gitignore sin filtrar secretos ni artefactos.",
      skillId: "git",
      level: "principiante",
      module: "Fundamentos",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "Antes de colaborar con nadie, conviene dejar Git bien configurado y entender a fondo la **staging area**. Es la pieza que más confunde al principio y, a la vez, la que te permite construir commits limpios aunque hayas trabajado de forma desordenada.",
        },
        { type: "h2", text: "Configuración inicial que sí importa" },
        {
          type: "p",
          text: "Git lee la configuración en tres niveles: sistema (`--system`), usuario (`--global`, en `~/.gitconfig`) y repositorio (`--local`, en `.git/config`). El nivel más específico gana. `git config --list --show-origin` te dice de dónde sale cada valor.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git config --global user.name "Lucía Pérez"
git config --global user.email "lucia@empresa.dev"
git config --global init.defaultBranch main
git config --global pull.rebase true          # pull = fetch + rebase
git config --global rebase.autoStash true
git config --global fetch.prune true          # borra ramas remotas eliminadas
git config --global merge.conflictStyle zdiff3
git config --global core.autocrlf input       # en Linux/macOS; en Windows: true
git config --global alias.lg "log --oneline --graph --decorate --all"`,
          caption: "Una configuración base razonable para 2026.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si usas un correo distinto para el trabajo, crea un `includeIf` en `~/.gitconfig` (por ejemplo `[includeIf \"gitdir:~/trabajo/\"]` con `path = ~/.gitconfig-trabajo`) para que los repositorios de esa carpeta usen automáticamente tu identidad laboral.",
        },
        { type: "h2", text: "El índice, paso a paso" },
        {
          type: "p",
          text: "Piensa en el índice como un **borrador del próximo commit**. Cuando ejecutas `git add archivo`, Git guarda el contenido actual de ese archivo como blob y lo anota en el índice. Si después vuelves a editar el archivo, el índice conserva la versión anterior: por eso `git status` puede mostrar el mismo archivo como preparado y como modificado a la vez.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git add -p                     # elige fragmento a fragmento (y/n/s para dividir/e para editar)
git add -N nuevo.ts            # «intención de añadir»: aparece en git diff
git restore --staged config.ts # saca del índice, conserva los cambios en disco
git restore config.ts          # DESCARTA los cambios no preparados (¡irreversible!)
git rm --cached .env           # deja de versionar un archivo sin borrarlo del disco
git mv viejo.ts nuevo.ts       # renombra y prepara el cambio
git commit --amend --no-edit   # agrega lo preparado al último commit (aún no publicado)`,
        },
        {
          type: "p",
          text: "`git add -p` es la herramienta clave para commits atómicos: si en una sesión corregiste un bug y de paso reformateaste un archivo, puedes preparar solo los fragmentos del bug, confirmar, y luego preparar el resto en otro commit. Tus revisores te lo agradecerán.",
        },
        { type: "h2", text: "Ignorar archivos con .gitignore" },
        {
          type: "p",
          text: "`.gitignore` indica qué archivos **no rastreados** debe ignorar Git. Se versiona con el proyecto para que todo el equipo comparta las mismas reglas. Para preferencias personales (archivos de tu editor, por ejemplo) usa `.git/info/exclude` o un ignore global con `core.excludesFile`.",
        },
        {
          type: "code",
          lang: "text",
          code: `# Dependencias y artefactos
node_modules/
dist/
coverage/
*.log

# Secretos y configuración local
.env
.env.*
!.env.example

# Solo en la raíz del repositorio
/tmp/`,
          caption: "Un `/` final indica directorio, `!` reincluye y un `/` inicial ancla a la raíz.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`.gitignore` no afecta a archivos que ya están versionados. Si subiste `.env` por error, agregarlo al ignore no basta: debes dejar de rastrearlo con `git rm --cached .env` y, sobre todo, **rotar las credenciales**, porque siguen en el historial.",
        },
        { type: "h2", text: "Depurar reglas de ignore" },
        {
          type: "p",
          text: "Cuando no entiendes por qué un archivo no aparece en `git status`, pregunta a Git directamente con `git check-ignore -v ruta/al/archivo`: te dirá qué archivo y qué línea lo están ignorando. Y para ver lo que está ignorado en el proyecto, `git status --ignored`.",
        },
        {
          type: "list",
          items: [
            "Versiona archivos de ejemplo (`.env.example`) con claves vacías para documentar la configuración necesaria.",
            "No ignores lockfiles (`package-lock.json`, `poetry.lock`, `Cargo.lock` en aplicaciones): garantizan instalaciones reproducibles.",
            "Usa `.gitattributes` para normalizar finales de línea (`* text=auto`) y marcar binarios (`*.png binary`), así no dependes de la configuración de cada persona.",
          ],
        },
        {
          type: "p",
          text: "Un último consejo: acostúmbrate a ejecutar `git status` y `git diff --staged` antes de cada commit. Es el momento más barato para detectar un `console.log` olvidado, un archivo de configuración local o un cambio que pertenece a otro commit. Muchos errores que luego exigen reescribir historia se habrían evitado con diez segundos de revisión aquí.",
        },
      ],
      keyTakeaways: [
        "La configuración tiene niveles sistema, global y local; el más específico gana.",
        "El índice es el borrador del próximo commit y guarda una copia del contenido en el momento del add.",
        "git add -p y git restore --staged te permiten construir commits atómicos.",
        ".gitignore solo afecta a archivos no rastreados; para dejar de versionar usa git rm --cached.",
        "Un secreto subido sigue en el historial: además de ignorarlo, hay que rotarlo.",
      ],
    },
    {
      slug: "ramas-merge-y-rebase-en-git",
      title: "Ramas, estrategias de merge y resolución de conflictos",
      summary:
        "Trabaja con ramas, integra con fast-forward, merge de tres vías, squash o rebase, y resuelve conflictos con método y sin miedo.",
      skillId: "git",
      level: "principiante",
      module: "Fundamentos",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "Las ramas permiten trabajar en paralelo sin pisarse: tú desarrollas una funcionalidad, una compañera corrige un bug y la rama principal sigue estable. Como en Git una rama es solo un puntero a un commit, crearla es instantáneo. Lo interesante llega a la hora de **integrar** el trabajo de vuelta.",
        },
        { type: "h2", text: "Crear ramas y moverse entre ellas" },
        {
          type: "code",
          lang: "bash",
          code: `git switch main
git pull                          # trae lo último del remoto
git switch -c feat/filtro-precio  # crea la rama y se cambia a ella
# ... trabajas y haces commits ...
git push -u origin feat/filtro-precio
git branch -vv                    # ramas locales con su upstream
git branch -d feat/filtro-precio  # borra una rama ya integrada`,
          caption: "Parte siempre de una rama principal actualizada.",
        },
        {
          type: "p",
          text: "Usa nombres descriptivos y consistentes (`feat/...`, `fix/...`, `chore/...`) y mantén las ramas **cortas**: cuanto más vive una rama separada, más diverge de la principal y más dolorosa es su integración. `git switch` y `git restore` (desde Git 2.23) separan las dos funciones que antes mezclaba `git checkout`.",
        },
        { type: "h2", text: "Las formas de integrar" },
        {
          type: "list",
          items: [
            "**Fast-forward**: si la rama destino no avanzó desde que se creó la otra, Git solo mueve el puntero. No hay commit nuevo.",
            "**Merge de tres vías**: si ambas avanzaron, Git toma el ancestro común (la merge base), combina los dos lados y crea un **commit de merge** con dos padres. Desde Git 2.34 la estrategia por defecto es `ort`.",
            "**`--no-ff`**: fuerza un commit de merge aunque fuese posible el fast-forward, para dejar constancia de que esos commits llegaron juntos como una funcionalidad.",
            "**`--squash`**: aplica todos los cambios de la rama como un único cambio preparado; tú haces un commit normal con un solo padre. Historia limpia, pero se pierde el detalle de los commits individuales.",
            "**Rebase**: reaplica tus commits sobre la punta de la otra rama, creando commits nuevos y una historia lineal.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `git switch main
git merge --ff-only feat/a      # falla si no es posible un fast-forward
git merge --no-ff feat/b        # siempre crea commit de merge
git merge --squash feat/c && git commit -m "feat: búsqueda por precio"
git merge-base main feat/d      # el ancestro común que usa el merge`,
        },
        { type: "h2", text: "Rebase: reescribir sobre una nueva base" },
        {
          type: "p",
          text: "`git rebase main` toma los commits de tu rama que no están en `main` y los **vuelve a aplicar uno a uno** encima del último commit de `main`. El resultado es lineal, pero los commits reaplicados son **objetos nuevos**, con hashes distintos, porque cambió su padre.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Regla de oro: no hagas rebase de commits que otras personas ya descargaron y sobre los que trabajan, como `main`. Reescribir esa historia les obliga a reconciliar commits duplicados. Rebasear tu propia rama de trabajo, en cambio, es una práctica habitual; si luego debes subirla, usa `git push --force-with-lease`.",
        },
        { type: "h2", text: "Resolver conflictos con método" },
        {
          type: "p",
          text: "Un **conflicto** ocurre cuando ambos lados modificaron las mismas líneas y Git no puede decidir solo. No es un error, es una pregunta: «¿qué versión es la correcta?». Con `merge.conflictStyle zdiff3` Git muestra también la versión del ancestro común, lo que ayuda mucho a entender qué cambió cada lado:",
        },
        {
          type: "code",
          lang: "text",
          code: `<<<<<<< HEAD
const IVA = 0.21;
||||||| base
const IVA = 0.16;
=======
const IVA = obtenerIvaPorPais(pais);
>>>>>>> feat/iva-por-pais`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Lee las tres versiones y entiende la intención de cada lado; a menudo la respuesta correcta combina ambas.",
            "Edita el archivo dejando el resultado final y elimina los marcadores.",
            "Ejecuta los tests: un conflicto bien resuelto a nivel de texto puede romper la lógica.",
            "Marca el archivo como resuelto con `git add` y continúa con `git merge --continue` o `git rebase --continue`; si te pierdes, `--abort` te devuelve al punto de partida.",
          ],
        },
        {
          type: "p",
          text: "Para archivos generados o lockfiles a veces quieres quedarte con un lado entero: `git checkout --ours archivo` o `--theirs`. Cuidado: durante un rebase los papeles se invierten (`ours` es la rama sobre la que rebasas). Si resuelves el mismo conflicto una y otra vez, activa `git config rerere.enabled true` y Git recordará tus resoluciones.",
        },
        { type: "h2", text: "¿Merge, squash o rebase?" },
        {
          type: "p",
          text: "Un enfoque muy común: **rebase** para mantener tu rama al día con `main` y limpiar commits antes de pedir revisión, y **squash merge** o **merge commit** para integrar la rama terminada. Lo importante es que el equipo acuerde una estrategia y la aplique de forma consistente (las plataformas permiten restringir los métodos de merge permitidos).",
        },
      ],
      keyTakeaways: [
        "Crear ramas es barato; mantenlas cortas e intégralas con frecuencia.",
        "Fast-forward mueve el puntero; el merge de tres vías crea un commit con dos padres a partir de la merge base.",
        "--squash une todo en un commit y --no-ff fuerza un commit de merge.",
        "Rebase crea commits nuevos: no rebasees historia compartida.",
        "Resuelve conflictos entendiendo ambas intenciones, con zdiff3, y ejecuta los tests después.",
      ],
    },
    {
      slug: "git-remotos-fetch-pull-y-push",
      title: "Remotos en Git: clone, fetch, pull y push sin sorpresas",
      summary:
        "Entiende remotos, ramas de seguimiento y upstream; usa fetch, pull con rebase y push con seguridad, incluido --force-with-lease.",
      skillId: "git",
      level: "principiante",
      module: "Fundamentos",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "Git es distribuido: cada clon tiene la historia completa y no existe un servidor «especial» a nivel técnico. GitHub, GitLab o un servidor propio son simplemente **remotos** con los que sincronizas objetos y referencias. Entender qué se sincroniza y cuándo evita la mayoría de los sustos al colaborar.",
        },
        { type: "h2", text: "Remotos y ramas de seguimiento" },
        {
          type: "p",
          text: "Un remoto es un nombre (normalmente `origin`) asociado a una URL. Cuando haces `fetch`, Git descarga los objetos nuevos y actualiza las **ramas de seguimiento remoto**, como `origin/main`. Estas son referencias locales de solo lectura que recuerdan dónde estaba cada rama del remoto la última vez que hablaste con él. Tu rama `main` y `origin/main` son cosas distintas.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git clone git@github.com:acme/tienda.git
git remote -v                          # origin  git@github.com:acme/tienda.git
git remote add upstream https://github.com/original/tienda.git   # en un fork
git fetch --all --prune                # actualiza origin/* y upstream/*
git log --oneline main..origin/main    # commits del remoto que aún no tienes
git log --oneline origin/main..main    # commits tuyos que aún no subiste
git status -sb                         # ## main...origin/main [ahead 2, behind 3]`,
        },
        { type: "h2", text: "fetch, pull y la rama upstream" },
        {
          type: "p",
          text: "`git fetch` **nunca toca tu trabajo**: solo actualiza `origin/*`. `git pull` es `fetch` seguido de una integración en tu rama actual: merge por defecto, o rebase si configuras `pull.rebase true`. Cada rama local puede tener una **upstream** (su rama remota asociada), que es lo que usan `pull`, `push` y `status` cuando no indicas nada más; la estableces con `git push -u origin rama` o `git branch --set-upstream-to=origin/rama`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si tienes dudas, haz `git fetch` y mira antes de integrar: `git log --oneline --graph HEAD origin/main` te muestra cómo divergieron. En las versiones actuales de Git, si las ramas divergieron y no configuraste `pull.rebase` ni `pull.ff`, `git pull` se niega a adivinar y te pide que elijas.",
        },
        { type: "h2", text: "push y cuándo se rechaza" },
        {
          type: "p",
          text: "`git push` envía tus commits y pide al remoto que mueva su rama. El remoto solo acepta si el movimiento es un **fast-forward**: si alguien subió commits que no tienes, tu push se rechaza con «non-fast-forward». La solución correcta es integrar primero (`git pull --rebase` o `fetch` + `rebase`) y volver a subir, no forzar.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git push -u origin feat/carrito        # primera vez: crea la rama remota y fija upstream
git push                               # siguientes veces
git pull --rebase                      # si te rechazan por non-fast-forward
git push --force-with-lease            # tras rebasear TU rama ya publicada
git push origin --delete feat/carrito  # borra la rama remota
git push origin v2.3.0                 # sube un tag concreto`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`git push --force` sobrescribe la rama remota con la tuya sin mirar, y puede borrar commits de otras personas. `--force-with-lease` solo fuerza si la rama remota sigue donde la viste en tu último fetch. Ojo: un `git fetch` en segundo plano (por ejemplo, de tu editor) actualiza esa referencia y anula la protección; `--force-if-includes` lo cubre. Y nunca fuerces sobre `main`: protégela en la plataforma.",
        },
        { type: "h2", text: "Forks y la configuración triangular" },
        {
          type: "p",
          text: "En código abierto sueles trabajar con un **fork**: `origin` es tu copia y `upstream` el proyecto original. Traes cambios de `upstream`, subes tus ramas a `origin` y abres el pull request desde ahí. Mantener tu `main` sincronizada es tan simple como `git fetch upstream` y `git rebase upstream/main` (o `git merge --ff-only upstream/main`).",
        },
        { type: "h2", text: "Protocolos y autenticación" },
        {
          type: "list",
          items: [
            "**SSH** (`git@github.com:...`): usa claves; prefiere `ed25519` y protégelas con passphrase y un agente.",
            "**HTTPS**: usa tokens de acceso de alcance mínimo o un credential helper (Git Credential Manager), nunca tu contraseña.",
            "Revisa `git remote -v` si un push va «a otro sitio»: es frecuente tener remotos mal configurados tras copiar un proyecto.",
          ],
        },
        {
          type: "p",
          text: "Los tags no se suben por defecto con `git push`; usa `git push origin <tag>` o `git push --follow-tags` para subir los tags anotados alcanzables desde los commits que envías. Y recuerda que borrar una rama en el remoto no la borra en los clones de los demás: `fetch.prune` limpia las ramas de seguimiento obsoletas.",
        },
      ],
      keyTakeaways: [
        "origin/main es una referencia local que recuerda el estado del remoto en tu último fetch.",
        "fetch nunca modifica tu trabajo; pull es fetch más merge o rebase.",
        "El remoto solo acepta push que sean fast-forward; si te rechazan, integra primero.",
        "Usa --force-with-lease (y --force-if-includes) en tus ramas; nunca fuerces sobre main.",
        "En forks, origin es tu copia y upstream el proyecto original.",
      ],
    },
    // ───────────────────────────── INTERMEDIO ─────────────────────────────
    {
      slug: "git-rebase-interactivo-e-historia-limpia",
      title: "Rebase interactivo: presenta una historia limpia",
      summary:
        "Usa git rebase -i para reordenar, unir, dividir y corregir commits, con fixup y autosquash, antes de pedir revisión.",
      skillId: "git",
      level: "intermedio",
      module: "Intermedio",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "Mientras desarrollas, tu historia real es caótica: «wip», «arreglo typo», «ahora sí». Eso está bien en tu máquina, pero antes de pedir revisión conviene presentar una secuencia de commits que cuente una historia coherente. El **rebase interactivo** es la herramienta para editar esa historia **local** antes de compartirla.",
        },
        { type: "h2", text: "Cómo funciona" },
        {
          type: "p",
          text: "`git rebase -i <base>` abre en tu editor la lista de commits que hay entre `<base>` y `HEAD`, del más antiguo al más reciente. Cada línea empieza con una acción. Al guardar y cerrar, Git aplica las acciones en orden, creando commits nuevos.",
        },
        {
          type: "code",
          lang: "text",
          code: `pick 3a1f2c0 feat: modelo de cupones
pick 9be41d7 wip
pick 51c09aa feat: aplica cupones en el carrito
pick e72d813 corrige typo en modelo de cupones

# Comandos:
# p, pick   = usar el commit
# r, reword = usar el commit, pero editar el mensaje
# e, edit   = usar el commit, pero detenerse para modificarlo
# s, squash = fusionar con el anterior y combinar mensajes
# f, fixup  = fusionar con el anterior y descartar este mensaje
# d, drop   = eliminar el commit
# x, exec   = ejecutar un comando de shell`,
          caption: "Lo que ves al ejecutar git rebase -i origin/main.",
        },
        {
          type: "p",
          text: "Para dejar esta historia en dos commits limpios, moverías la línea del typo justo debajo del primer commit y cambiarías `pick` por `fixup`, y harías lo mismo con «wip» respecto al tercero. Reordenar es tan simple como mover líneas; eliminar, borrar la línea o usar `drop`.",
        },
        { type: "h2", text: "fixup y autosquash: el flujo eficiente" },
        {
          type: "p",
          text: "En lugar de reordenar a mano, crea los commits de corrección ya marcados. `git commit --fixup=<hash>` genera un commit con el mensaje `fixup! ...`, y `git rebase -i --autosquash` los coloca y marca automáticamente. Con `rebase.autoSquash true` en tu configuración, es el comportamiento por defecto.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git add src/cupones/modelo.ts
git commit --fixup=3a1f2c0              # corrige un commit anterior concreto
git rebase -i --autosquash origin/main  # el fixup queda colocado y marcado
# Comprobar que cada commit compila y pasa tests:
git rebase -i --exec "npm test" origin/main`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "`--exec` ejecuta un comando después de cada commit reaplicado y se detiene si falla. Es la forma más barata de garantizar que **cada** commit deja el proyecto en verde, algo que agradecerás el día que uses `git bisect`.",
        },
        { type: "h2", text: "Dividir un commit" },
        {
          type: "p",
          text: "Si un commit mezcla dos cambios, márcalo como `edit`. Cuando Git se detenga en él, deshaz el commit conservando los cambios y vuelve a confirmarlos por partes:",
        },
        {
          type: "code",
          lang: "bash",
          code: `# en la lista: edit 51c09aa feat: aplica cupones en el carrito
git reset HEAD~                 # deshace el commit, deja los cambios sin preparar
git add -p src/carrito.ts
git commit -m "refactor: extrae el cálculo de totales"
git add .
git commit -m "feat: aplica cupones en el carrito"
git rebase --continue`,
        },
        { type: "h2", text: "Ramas apiladas y --update-refs" },
        {
          type: "p",
          text: "Si trabajas con **ramas apiladas** (una rama sobre otra para PRs encadenados), rebasear la de abajo deja a la de arriba apuntando a commits viejos. Desde Git 2.38, `git rebase --update-refs` mueve también las demás ramas que apuntan a commits reescritos, y puedes activarlo por defecto con `rebase.updateRefs true`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "El rebase interactivo reescribe historia. Úsalo en tu rama antes de compartirla o en una rama de PR donde solo trabajas tú. Si ya está publicada, avisa a tu equipo y sube con `--force-with-lease`. Y si algo sale mal a mitad, `git rebase --abort` deja todo como estaba; si ya terminó, `git reflog` te muestra el estado anterior (`ORIG_HEAD` también apunta a él).",
        },
        { type: "h2", text: "Cuándo no vale la pena" },
        {
          type: "list",
          items: [
            "Si el equipo integra con **squash merge**, los commits individuales del PR desaparecen en `main`; limpia lo justo para facilitar la revisión.",
            "No reescribas una rama mientras alguien la está revisando sin avisar: los comentarios en commits concretos pueden perder contexto.",
            "Prefiere commits pequeños desde el principio; el rebase interactivo es para pulir, no para rehacer días de trabajo.",
          ],
        },
      ],
      keyTakeaways: [
        "git rebase -i permite reordenar, unir (squash/fixup), editar, dividir y eliminar commits locales.",
        "commit --fixup y rebase --autosquash automatizan la limpieza.",
        "--exec garantiza que cada commit pase los tests.",
        "--update-refs mantiene coherentes las ramas apiladas al rebasear.",
        "Reescribe solo historia no compartida; rebase --abort y reflog son tu red de seguridad.",
      ],
    },
    {
      slug: "git-inspeccionar-historia-log-blame-bisect",
      title: "Inspeccionar la historia: log, diff, blame y bisect",
      summary:
        "Encuentra qué cambió, quién y por qué con git log, diff, show, blame y pickaxe, y localiza el commit que rompió algo con bisect.",
      skillId: "git",
      level: "intermedio",
      module: "Intermedio",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "La historia de Git es documentación viva: explica por qué el código es como es. Saber consultarla convierte horas de arqueología en minutos. En esta lección verás cómo filtrar `git log`, leer diffs con precisión, atribuir líneas con `blame` y encontrar regresiones con `bisect`.",
        },
        { type: "h2", text: "Revisiones y rangos" },
        {
          type: "list",
          items: [
            "`HEAD~3`: tres commits atrás siguiendo el primer padre. `HEAD^2`: el segundo padre de un merge.",
            "`main..feat`: commits alcanzables desde `feat` que no están en `main` (lo que aporta la rama).",
            "`main...feat`: diferencia simétrica en `log`; en `git diff main...feat` significa «cambios de `feat` desde la merge base».",
            "`@{u}`: la upstream de la rama actual; `main@{2.days.ago}`: dónde estaba `main` hace dos días según el reflog.",
          ],
        },
        { type: "h2", text: "git log a fondo" },
        {
          type: "code",
          lang: "bash",
          code: `git log --oneline --graph --decorate main..feat/pagos
git log --author="lucia" --since="2 weeks ago" --no-merges
git log --grep="^fix" -i                  # por mensaje (regex)
git log -S "calcularIva" --oneline         # pickaxe: commits que añaden/quitan ese texto
git log -G "timeout\\s*=" --oneline         # commits cuyo diff coincide con la regex
git log --follow -p -- src/pagos/iva.ts    # historia de un archivo aunque se renombre
git log -L '/function calcularIva/,+20:src/pagos/iva.ts'   # historia de un rango de líneas
git log --first-parent main                # solo la línea principal (merges de PR)
git log --format='%h %an %ad %s' --date=short`,
          caption: "Filtros de log que más se usan en el día a día.",
        },
        {
          type: "p",
          text: "`-S` (pickaxe) es oro cuando buscas «¿cuándo desapareció esta función?»: encuentra los commits donde cambió el número de apariciones de ese texto. `--first-parent` en `main` te da una vista limpia de qué PRs se integraron y cuándo, ignorando los commits internos de cada rama.",
        },
        { type: "h2", text: "diff y show con precisión" },
        {
          type: "code",
          lang: "bash",
          code: `git show 4e1a9c2 --stat            # qué archivos tocó un commit
git show 4e1a9c2:src/config.ts     # el archivo tal como estaba en ese commit
git diff main...feat --stat        # lo que aporta feat desde que divergió
git diff --word-diff               # diferencias por palabra (útil en textos)
git diff -w                        # ignora cambios de espacios en blanco
git range-diff main@{1} main feat  # compara dos versiones de una serie rebaseada`,
        },
        { type: "h2", text: "blame sin culpables" },
        {
          type: "p",
          text: "`git blame` muestra, para cada línea, el último commit que la modificó. Su propósito real no es buscar culpables sino llegar al **commit y al PR** que explican el porqué. Un problema típico: un commit masivo de formateo «se adueña» de todas las líneas. Para eso existe `--ignore-revs-file`.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git blame -L 40,60 src/pagos/iva.ts
git blame -w -C -C src/pagos/iva.ts     # ignora espacios y detecta código movido o copiado
git rev-parse 9c1e7f2 >> .git-blame-ignore-revs   # el commit de "chore: aplica prettier"
git config blame.ignoreRevsFile .git-blame-ignore-revs`,
        },
        {
          type: "callout",
          tone: "info",
          text: "GitHub también respeta un archivo `.git-blame-ignore-revs` en la raíz del repositorio en su vista de blame. Versiónalo y agrega ahí los commits de formateo masivo.",
        },
        { type: "h2", text: "bisect: búsqueda binaria de regresiones" },
        {
          type: "p",
          text: "Sabes que la versión de hace un mes funcionaba y la actual no, pero hay 300 commits en medio. `git bisect` hace una búsqueda binaria: en unos 8 pasos (log₂ 300) encuentra el primer commit malo. Si además tienes un script que detecta el fallo, lo automatiza por completo.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git bisect start
git bisect bad HEAD
git bisect good v3.4.0
# Git hace checkout de un commit intermedio; pruebas y marcas:
git bisect good    # o: git bisect bad / git bisect skip (si no compila)
# ...hasta que imprime «<hash> is the first bad commit»
git bisect reset   # vuelve a donde estabas

# Automatizado: el script devuelve 0 si está bien, 1-124 si está mal, 125 para saltar
git bisect run npm test -- --run tests/iva.test.ts`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "bisect funciona mejor cuando cada commit compila y pasa los tests: es otra razón para hacer commits atómicos y completos. Si tu historia tiene muchos merges, `git bisect start --first-parent` evalúa solo los commits de la línea principal.",
        },
      ],
      keyTakeaways: [
        "Domina la sintaxis de revisiones: HEAD~n, ^2, A..B, A...B y @{u}.",
        "git log -S y -G encuentran cuándo apareció o desapareció un texto.",
        "--first-parent da una vista limpia de lo integrado en main.",
        "blame sirve para llegar al porqué; ignora commits de formateo con .git-blame-ignore-revs.",
        "bisect run encuentra el commit que introdujo una regresión en pocos pasos.",
      ],
    },
    {
      slug: "git-deshacer-cambios-reset-revert-restore-reflog",
      title: "Deshacer en Git: restore, reset, revert y reflog",
      summary:
        "Aprende qué comando usar para deshacer cada situación: restore, reset soft/mixed/hard, revert, amend y la red de seguridad del reflog.",
      skillId: "git",
      level: "intermedio",
      module: "Intermedio",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "Saber deshacer te da confianza para experimentar. El truco es identificar **qué** quieres deshacer (cambios en disco, cambios preparados, commits locales o commits publicados) y elegir la herramienta que afecta solo a esa zona. Usar `reset --hard` para todo es como apagar la luz con un martillo.",
        },
        { type: "h2", text: "Mapa de decisiones" },
        {
          type: "list",
          items: [
            "Descartar cambios **no preparados** de un archivo: `git restore archivo`.",
            "Sacar algo del índice sin perderlo: `git restore --staged archivo`.",
            "Recuperar un archivo tal como estaba en otro commit: `git restore --source=HEAD~2 archivo`.",
            "Corregir el **último commit local** (mensaje o archivos olvidados): `git commit --amend`.",
            "Deshacer **commits locales** no publicados: `git reset` con el modo adecuado.",
            "Deshacer un commit **ya publicado**: `git revert <hash>`, que crea un commit inverso sin reescribir historia.",
          ],
        },
        { type: "h2", text: "reset: mover la rama" },
        {
          type: "p",
          text: "`git reset <commit>` mueve la rama actual (y HEAD) a otro commit. Lo que cambia entre modos es qué hace con el índice y el working tree:",
        },
        {
          type: "list",
          items: [
            "`--soft`: solo mueve la rama. Los cambios de los commits «deshechos» quedan **preparados**. Ideal para rehacer varios commits como uno.",
            "`--mixed` (por defecto): mueve la rama y reinicia el índice. Los cambios quedan en disco, **sin preparar**.",
            "`--hard`: mueve la rama y sobrescribe índice y working tree. Los cambios no confirmados **se pierden** sin posibilidad de recuperación.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `git reset --soft HEAD~3      # junta los 3 últimos commits en cambios preparados
git commit -m "feat: checkout con cupones"
git reset HEAD~1             # deshace el último commit; los cambios siguen en disco
git reset --hard origin/main # descarta TODO lo local y deja la rama como el remoto
git reset --keep HEAD~1      # como --hard, pero aborta si tocaría cambios sin confirmar`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`git reset --hard` y `git restore` destruyen cambios **no confirmados**, y esos no están en el reflog. Antes de usarlos, haz `git stash` o un commit temporal si tienes dudas. Y `git clean -fd` borra archivos no rastreados: ejecútalo primero con `-n` para ver qué haría.",
        },
        { type: "h2", text: "revert: deshacer en público" },
        {
          type: "p",
          text: "Si el commit ya está en `main` y otras personas lo tienen, no reescribas: revierte. `git revert` calcula el cambio inverso y lo confirma como un commit nuevo, que se integra como cualquier otro. Para revertir un commit de merge debes indicar qué padre es la línea principal, normalmente `-m 1`.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git revert 4e1a9c2                  # crea "Revert ..." con el cambio inverso
git revert --no-edit 4e1a9c2 7b20d11 # varios commits
git revert -m 1 9f0c3ab              # revierte un merge de PR respecto a main
git push                             # sin forzar: es historia nueva`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Revertir un merge tiene una trampa: si luego vuelves a integrar la misma rama, Git considera que esos commits ya están en la historia y no los trae otra vez. La solución es «revertir el revert» antes de volver a integrar.",
        },
        { type: "h2", text: "reflog: la red de seguridad" },
        {
          type: "p",
          text: "Cada vez que HEAD o una rama se mueve (commit, reset, rebase, checkout), Git lo anota en el **reflog** local. Así, un commit que «perdiste» con un reset o un rebase sigue siendo recuperable mientras el reflog lo referencie (por defecto 90 días para entradas alcanzables y 30 para las inalcanzables).",
        },
        {
          type: "code",
          lang: "bash",
          code: `git reflog
# 1c9d2e4 HEAD@{0}: reset: moving to HEAD~2
# 8af31b0 HEAD@{1}: commit: feat: valida cupones caducados
# 52e7a19 HEAD@{2}: commit: feat: modelo de cupones
git branch rescate 8af31b0     # crea una rama en el commit perdido
git reset --hard HEAD@{1}      # o devuelve la rama a donde estaba
git reflog show feat/cupones   # reflog de una rama concreta`,
        },
        {
          type: "p",
          text: "Tras un rebase o un merge, Git deja además `ORIG_HEAD` apuntando a donde estabas: `git reset --hard ORIG_HEAD` deshace la operación completa. El reflog es **local**: no se comparte al hacer push ni existe en un clon nuevo.",
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "Hacer `reset` sobre commits ya publicados y luego `push --force` a una rama compartida: rompe el trabajo de los demás.",
            "Usar `commit --amend` en un commit ya subido y sorprenderse de que el push sea rechazado.",
            "Confundir `git revert` (commit inverso) con «volver a una versión anterior»; para inspeccionar el pasado basta `git switch --detach <hash>`.",
          ],
        },
      ],
      keyTakeaways: [
        "Elige la herramienta según la zona: restore para disco e índice, reset para commits locales, revert para publicados.",
        "reset --soft conserva cambios preparados, --mixed sin preparar y --hard los descarta.",
        "Los cambios nunca confirmados no están en el reflog: guárdalos antes de un reset --hard.",
        "revert -m 1 revierte un merge; volver a integrarlo exige revertir el revert.",
        "reflog y ORIG_HEAD permiten recuperar commits tras resets o rebases desafortunados.",
      ],
    },
    {
      slug: "git-stash-cherry-pick-y-worktrees",
      title: "Stash, cherry-pick y worktrees para el trabajo en paralelo",
      summary:
        "Aparca trabajo con stash, porta commits con cherry-pick y trabaja en varias ramas a la vez con git worktree, sin clonar de nuevo.",
      skillId: "git",
      level: "intermedio",
      module: "Intermedio",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "En un trabajo real te interrumpen constantemente: un bug urgente en producción, una revisión que necesita que pruebes otra rama, un arreglo que hay que llevar a una versión de mantenimiento. Tres herramientas resuelven estas situaciones sin desorden: **stash**, **cherry-pick** y **worktree**.",
        },
        { type: "h2", text: "stash: aparcar cambios" },
        {
          type: "p",
          text: "`git stash` guarda tus cambios sin confirmar (índice y working tree) en una pila y deja el directorio limpio. Internamente cada entrada es un commit especial referenciado desde `refs/stash`.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git stash push -m "wip: filtros de búsqueda"   # guarda con un mensaje
git stash push -u                               # incluye archivos no rastreados
git stash push -p                               # elige fragmentos concretos
git stash list                                  # stash@{0}: On feat/filtros: wip...
git stash show -p stash@{1}                     # qué contiene
git stash pop                                   # aplica y elimina la entrada
git stash apply stash@{1}                       # aplica sin eliminar
git stash branch feat/filtros-v2 stash@{0}      # crea rama desde el stash`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los stashes son locales, no tienen contexto y se olvidan con facilidad. Úsalos para interrupciones de minutos u horas. Si el trabajo va a quedar aparcado días, haz un commit «wip» en una rama y súbelo: es más visible y está respaldado en el remoto.",
        },
        { type: "h2", text: "cherry-pick: portar commits concretos" },
        {
          type: "p",
          text: "`git cherry-pick <hash>` aplica el cambio introducido por un commit sobre tu rama actual, creando un commit nuevo con el mismo mensaje. El caso de uso típico es llevar un hotfix de `main` a una rama de release, o rescatar un commit hecho en la rama equivocada.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git switch release/3.4
git cherry-pick -x 4e1a9c2          # -x añade "(cherry picked from commit ...)"
git cherry-pick 7b20d11^..a91f3e0   # un rango, ambos incluidos
git cherry-pick --continue          # tras resolver un conflicto
git cherry-pick --abort`,
        },
        {
          type: "p",
          text: "Usa `-x` en ramas públicas: deja trazabilidad del commit original, muy útil para auditar qué arreglos llegaron a qué versión. Evita convertir cherry-pick en tu estrategia principal de integración: duplica commits con hashes distintos y complica saber qué está dónde. Lo ideal es arreglar en `main` y portar solo lo imprescindible. Si quieres saber qué commits de una rama ya tienen equivalente en otra, `git cherry -v release/3.4 main` los marca con `-` (ya portados) o `+` (pendientes).",
        },
        { type: "h2", text: "worktree: varias ramas a la vez" },
        {
          type: "p",
          text: "Un **worktree** es un directorio de trabajo adicional enlazado al mismo repositorio. Comparte objetos y configuración con el principal, así que crearlo es casi instantáneo y no duplica la historia. Puedes tener tu funcionalidad a medias en un directorio y el hotfix en otro, sin stash ni recompilaciones constantes.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git worktree add ../tienda-hotfix -b hotfix/pago-doble origin/main
cd ../tienda-hotfix && npm ci && npm test
# ...arreglas, haces commit y push desde aquí...
git worktree list
git worktree remove ../tienda-hotfix
git worktree prune                   # limpia worktrees borrados a mano`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Una misma rama no puede estar en dos worktrees a la vez: Git lo impide para que no se pisen. Los worktrees también son muy útiles para revisar un PR localmente o para que herramientas y agentes trabajen en paralelo en ramas distintas sin interferir.",
        },
        { type: "h2", text: "Qué usar en cada caso" },
        {
          type: "list",
          items: [
            "Interrupción corta en la misma rama o para cambiar de rama un momento: `stash`.",
            "Trabajo largo en paralelo, revisar otra rama o ejecutar tests mientras sigues programando: `worktree`.",
            "Llevar un commit concreto a otra rama (hotfix a release, commit en rama equivocada): `cherry-pick -x`.",
            "Integrar una rama completa: `merge` o `rebase`, nunca una cadena de cherry-picks.",
          ],
        },
        {
          type: "p",
          text: "Un ejemplo completo: estás a mitad de una funcionalidad y llega un bug crítico. Creas un worktree desde `origin/main`, arreglas y subes el hotfix sin tocar tu directorio actual. Una vez integrado en `main`, haces `cherry-pick -x` del arreglo a `release/3.4` para la versión de mantenimiento, borras el worktree y vuelves a tu trabajo exactamente donde lo dejaste, con el servidor de desarrollo aún corriendo.",
        },
      ],
      keyTakeaways: [
        "stash guarda cambios sin confirmar en una pila local; usa -u para no rastreados y -m para describirlos.",
        "Para trabajo aparcado varios días, mejor un commit wip en una rama subida.",
        "cherry-pick -x porta commits concretos dejando trazabilidad del original.",
        "git worktree da varios directorios de trabajo sobre un mismo repositorio sin reclonar.",
        "No uses cherry-pick como estrategia de integración: duplica commits.",
      ],
    },
    // ───────────────────────────── AVANZADO ─────────────────────────────
    {
      slug: "git-flujos-de-trabajo-trunk-based-y-gitflow",
      title: "Flujos de trabajo: trunk-based, GitHub Flow y GitFlow",
      summary:
        "Compara trunk-based development, GitHub Flow y GitFlow, con feature flags, ramas de release y versionado, para elegir el flujo de tu equipo.",
      skillId: "git",
      level: "avanzado",
      module: "Avanzado",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "Git no impone ningún flujo: es el equipo quien decide cómo se crean, integran y publican las ramas. La elección afecta a la frecuencia de despliegue, a la cantidad de conflictos y a lo fácil que es saber qué hay en producción. Veamos los tres modelos más usados y sus trade-offs.",
        },
        { type: "h2", text: "Trunk-based development" },
        {
          type: "p",
          text: "Todo el mundo integra en una única rama principal (`main`, el «tronco») al menos una vez al día, mediante ramas muy cortas (horas o uno o dos días) y PRs pequeños. `main` está siempre desplegable y se despliega con frecuencia, a menudo de forma continua. Es el flujo asociado a los equipos de alto rendimiento en los estudios DORA.",
        },
        {
          type: "list",
          items: [
            "Requiere una **CI rápida y fiable** y una buena cultura de tests: si `main` se rompe, arreglarla es prioridad.",
            "El trabajo incompleto se integra oculto tras **feature flags**, desacoplando desplegar de publicar.",
            "Los cambios grandes se hacen con técnicas como **branch by abstraction**: introducir una interfaz, migrar poco a poco y borrar lo viejo.",
          ],
        },
        {
          type: "p",
          text: "Las feature flags tienen su propio coste: cada flag es una rama condicional en el código que hay que probar en ambos estados y, sobre todo, **eliminar** cuando la funcionalidad está publicada al 100 %. Trata las flags caducadas como deuda técnica con fecha de vencimiento.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// El código nuevo llega a main desactivado y se enciende por porcentaje o por cliente
if (flags.isEnabled("checkout-v2", { userId: usuario.id })) {
  return renderCheckoutV2(carrito);
}
return renderCheckout(carrito);`,
          caption: "Una feature flag permite integrar a diario sin exponer funcionalidad a medias.",
        },
        { type: "h2", text: "GitHub Flow" },
        {
          type: "p",
          text: "Una simplificación muy popular: `main` siempre desplegable, una rama por cambio, PR con revisión y CI, merge y despliegue. Es prácticamente trunk-based con ramas algo más largas. Funciona muy bien para aplicaciones web y servicios con una sola versión en producción.",
        },
        { type: "h2", text: "GitFlow" },
        {
          type: "p",
          text: "Propuesto en 2010, usa dos ramas permanentes: `main` (lo publicado, con tags de versión) y `develop` (integración). Las funcionalidades salen de `develop` en ramas `feature/*`; para publicar se crea `release/x.y`, se estabiliza y se integra en `main` y en `develop`; los arreglos urgentes van en `hotfix/*` desde `main`.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git switch -c release/2.5 develop
# ...solo correcciones, bump de versión, changelog...
git switch main && git merge --no-ff release/2.5
git tag -a v2.5.0 -m "Versión 2.5.0"
git switch develop && git merge --no-ff release/2.5
git push origin main develop --follow-tags`,
          caption: "El ciclo de release de GitFlow: dos merges y un tag anotado.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "GitFlow añade ceremonia y ramas de larga vida que divergen. Su propio autor recomendó en 2020 no usarlo para software que se entrega de forma continua. Tiene sentido cuando mantienes **varias versiones publicadas a la vez** (librerías, apps de escritorio o móviles, firmware) y necesitas ramas de release estables.",
        },
        { type: "h2", text: "Ramas de release sin GitFlow" },
        {
          type: "p",
          text: "Un término medio frecuente es **trunk-based con ramas de release**: se desarrolla en `main` y, al publicar, se corta `release/3.4` desde `main`. Los arreglos se hacen primero en `main` y se portan con `cherry-pick -x` a las releases que lo necesiten. Así evitas que una corrección se quede solo en una versión antigua y reaparezca el bug en la siguiente.",
        },
        { type: "h2", text: "Versionado y tags" },
        {
          type: "list",
          items: [
            "Usa **tags anotados** (`git tag -a`) para versiones: guardan autor, fecha y mensaje, y se pueden firmar.",
            "Sigue **SemVer** (`MAJOR.MINOR.PATCH`) en librerías; en servicios basta un identificador trazable al commit.",
            "Con Conventional Commits, herramientas como semantic-release o release-please calculan la versión y generan el changelog desde la historia.",
            "`git describe --tags` produce identificadores como `v2.5.0-14-g3a1f2c0` (14 commits después del tag), ideales para builds.",
          ],
        },
        { type: "h2", text: "Cómo elegir" },
        {
          type: "p",
          text: "Pregúntate cuántas versiones mantienes en producción, con qué frecuencia despliegas y cuánta confianza tienes en tu CI. Una sola versión y despliegue frecuente: trunk-based o GitHub Flow. Varias versiones soportadas: ramas de release, quizá GitFlow. Sea cual sea, documéntalo en el `CONTRIBUTING.md` y hazlo cumplir con protección de ramas.",
        },
      ],
      keyTakeaways: [
        "Trunk-based integra en main a diario con ramas cortas y feature flags; exige CI fiable.",
        "GitHub Flow: main siempre desplegable, una rama y un PR por cambio.",
        "GitFlow añade develop, release y hotfix; útil solo con varias versiones soportadas.",
        "Arregla primero en main y porta a releases con cherry-pick -x.",
        "Versiona con tags anotados y SemVer; automatiza el changelog con Conventional Commits.",
      ],
    },
    {
      slug: "git-repositorios-grandes-y-monorepos",
      title: "Repositorios grandes y monorepos: rendimiento en Git",
      summary:
        "Escala Git en monorepos y repos enormes con clones parciales y superficiales, sparse-checkout, Git LFS, mantenimiento y fsmonitor.",
      skillId: "git",
      level: "avanzado",
      module: "Avanzado",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "Git funciona de maravilla con repositorios medianos, pero cuando la historia tiene millones de objetos, el árbol cientos de miles de archivos o hay binarios pesados, todo se ralentiza: clonar tarda minutos, `git status` segundos y la CI desperdicia tiempo descargando historia que no usa. Por suerte, Git moderno incluye herramientas específicas para escalar.",
        },
        { type: "h2", text: "Monorepo o polirepo" },
        {
          type: "p",
          text: "Un **monorepo** aloja muchos proyectos en un solo repositorio. Ventajas: cambios atómicos entre paquetes, una sola versión de dependencias, refactors globales y herramientas compartidas. Costes: necesitas tooling de build que solo construya lo afectado (Nx, Turborepo, Bazel, Pants), CODEOWNERS por carpeta y una CI que filtre por rutas. Un **polirepo** da independencia y permisos sencillos, a cambio de coordinar versiones entre repositorios.",
        },
        { type: "h2", text: "Descargar menos: clones superficiales y parciales" },
        {
          type: "code",
          lang: "bash",
          code: `# Superficial: solo el último commit (típico en CI)
git clone --depth 1 https://github.com/acme/mono.git
# Parcial: toda la historia de commits, pero los blobs se piden bajo demanda
git clone --filter=blob:none https://github.com/acme/mono.git
# Treeless: aún más ligero, también los trees bajo demanda (bueno para CI efímera)
git clone --filter=tree:0 https://github.com/acme/mono.git
# Profundizar después si hace falta
git fetch --deepen=50`,
        },
        {
          type: "p",
          text: "Los **clones superficiales** (`--depth`) rompen operaciones que necesitan historia, como `git describe`, `merge-base` o `blame`. Para desarrollo diario, el **clon parcial blobless** (`--filter=blob:none`) suele ser el mejor equilibrio: tienes toda la historia de commits y solo descargas el contenido de los archivos que realmente miras. Requiere que el servidor lo soporte, como GitHub y GitLab.",
        },
        { type: "h2", text: "Ver menos: sparse-checkout" },
        {
          type: "p",
          text: "`git sparse-checkout` limita qué directorios se materializan en tu working tree. En modo **cone** (el recomendado) indicas carpetas y Git incluye además los archivos de la raíz. Combinado con un clon parcial, solo descargas y ves lo que te importa.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git clone --filter=blob:none --sparse https://github.com/acme/mono.git
cd mono
git sparse-checkout set apps/tienda packages/ui packages/config
git sparse-checkout add packages/pagos
git sparse-checkout list
git sparse-checkout disable   # vuelve al árbol completo`,
        },
        { type: "h2", text: "Binarios: Git LFS" },
        {
          type: "p",
          text: "Git guarda cada versión de un binario completa y no la puede diferenciar bien, así que un diseño de 200 MB modificado diez veces engorda el repositorio para siempre. **Git LFS** sustituye esos archivos por pequeños punteros y guarda el contenido en un almacenamiento aparte, descargando solo las versiones que necesitas.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git lfs install
git lfs track "*.psd" "assets/video/**"
git add .gitattributes
git lfs ls-files
git lfs migrate import --include="*.psd" --everything   # reescribe historia existente`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Migrar binarios existentes a LFS **reescribe toda la historia**: cambian los hashes y todo el equipo debe volver a clonar. Planifícalo como una migración coordinada y configura LFS desde el principio en proyectos con assets.",
        },
        { type: "h2", text: "Que todo vaya rápido en local" },
        {
          type: "code",
          lang: "bash",
          code: `git maintenance start              # tareas periódicas: prefetch, commit-graph, repack incremental
git config core.fsmonitor true     # monitor de archivos integrado (macOS y Windows)
git config core.untrackedCache true
git config feature.manyFiles true  # índice v4 y otras optimizaciones
git commit-graph write --reachable # acelera log, merge-base y el grafo
scalar clone https://github.com/acme/mono.git   # aplica todo lo anterior de una vez`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "`scalar`, incluido con Git desde la 2.38, configura un clon con filtro de blobs, sparse-checkout, fsmonitor y mantenimiento en segundo plano. Es la forma más rápida de tener un monorepo grande usable en tu máquina.",
        },
        {
          type: "p",
          text: "Mide antes de optimizar: `GIT_TRACE2_PERF=1 git status` muestra en qué fases se va el tiempo, y `git count-objects -vH` el tamaño de tus objetos y packfiles. Si `git status` es lento, suele ser por el número de archivos (fsmonitor y untracked cache ayudan); si lo lento es clonar o hacer fetch, por el volumen de historia y binarios (filtros y LFS).",
        },
        { type: "h2", text: "Monorepos en CI" },
        {
          type: "list",
          items: [
            "Usa clones superficiales o treeless y descarga solo lo necesario; si tu herramienta calcula «lo afectado», necesita la merge base: haz fetch de `main` con la profundidad suficiente.",
            "Filtra jobs por rutas (`paths`) y construye solo los paquetes afectados.",
            "Cachea dependencias y artefactos de build por hash de lockfile y de entradas.",
            "Evita submódulos salvo que necesites versionar un repositorio externo de forma independiente: añaden pasos y errores (`git submodule update --init --recursive`).",
          ],
        },
      ],
      keyTakeaways: [
        "Los monorepos facilitan cambios atómicos, pero exigen tooling que construya solo lo afectado.",
        "--filter=blob:none descarga contenido bajo demanda; --depth 1 es ideal para CI pero limita la historia.",
        "sparse-checkout en modo cone materializa solo las carpetas que necesitas.",
        "Usa Git LFS desde el principio para binarios; migrar después reescribe la historia.",
        "git maintenance, fsmonitor, commit-graph y scalar mantienen rápido un repo grande.",
      ],
    },
    // ───────────────────────────── EN PRODUCCIÓN ─────────────────────────────
    {
      slug: "pull-requests-y-code-review",
      title: "Pull requests, code review y protección de ramas",
      summary:
        "Abre pull requests fáciles de revisar, da y recibe code review útil, y protege main con reglas, CODEOWNERS, checks y merge queues.",
      skillId: "git",
      level: "avanzado",
      module: "En producción",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "Un **pull request** (merge request en GitLab) es una propuesta para integrar los cambios de una rama en otra. Más allá de la mecánica, es el principal espacio de colaboración técnica de un equipo: ahí se detectan errores, se comparte conocimiento y se acuerdan decisiones de diseño. Hacerlo bien, y blindarlo con reglas automáticas, es lo que separa un repositorio de juguete de uno de producción.",
        },
        { type: "h2", text: "Cómo abrir un buen pull request" },
        {
          type: "list",
          items: [
            "**Pequeño y enfocado.** Un PR de 150 líneas recibe una revisión cuidadosa; uno de 2.000 recibe un «LGTM» resignado. Si el cambio es grande, divídelo en pasos integrables (ramas apiladas, feature flags).",
            "**Título claro** que resuma el cambio, igual que un buen mensaje de commit.",
            "**Descripción con contexto**: qué problema resuelve, por qué este enfoque, qué alternativas descartaste y cómo probarlo.",
            "**Evidencia**: capturas para cambios visuales, resultados de tests o pasos de reproducción.",
            "**Autorrevisión previa**: lee tu propio diff antes de pedir revisión; abre el PR como borrador si aún no está listo.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `git push -u origin fix/doble-pedido
gh pr create --draft --title "fix: evita pedidos duplicados al pagar" \\
  --body "Deshabilita el botón mientras la petición está en curso. Cómo probar: pulsa Pagar dos veces rápido."
gh pr checks --watch     # estado de la CI
gh pr ready              # sale de borrador y pide revisión
gh pr checkout 482       # revisar localmente el PR de otra persona`,
          caption: "La CLI de GitHub agiliza el ciclo de abrir, seguir y revisar PRs.",
        },
        { type: "h2", text: "Qué buscar al revisar" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Corrección**: ¿hace lo que dice? ¿Qué pasa con entradas vacías, errores de red o datos inesperados?",
            "**Diseño**: ¿encaja en la arquitectura existente? ¿Hay una forma más simple?",
            "**Legibilidad**: ¿lo entenderá otra persona dentro de seis meses? ¿Los nombres son claros?",
            "**Tests**: ¿cubren el comportamiento nuevo y los casos límite? ¿Fallarían si el código estuviera mal?",
            "**Seguridad y rendimiento**: validación de entradas, permisos, consultas dentro de bucles, datos sensibles en logs.",
          ],
        },
        {
          type: "p",
          text: "El estilo lo vigilan linters y formateadores. El tono importa tanto como el contenido: comenta sobre el código, no sobre la persona, explica el porqué y formula preguntas («¿qué pasa si `usuario` es nulo aquí?»). Distingue lo bloqueante de lo opcional con prefijos como `nit:` o `sugerencia:`. Al recibir revisión, responde a cada comentario: aplica, explica o pide aclaración.",
        },
        {
          type: "callout",
          tone: "info",
          text: "La velocidad de revisión es una de las mayores palancas de productividad de un equipo. Un PR que espera días acumula conflictos y bloquea a otras personas: acuerden un tiempo objetivo de primera respuesta (por ejemplo, el mismo día laboral).",
        },
        {
          type: "p",
          text: "Las herramientas de revisión asistida por IA pueden señalar errores evidentes o resumir un PR grande, pero no sustituyen el criterio humano sobre diseño, contexto de negocio y riesgo. Úsalas como un primer filtro, igual que un linter, y mantén la aprobación final en manos de alguien que entienda el sistema.",
        },
        { type: "h2", text: "Proteger main" },
        {
          type: "p",
          text: "Configura **rulesets** o reglas de protección de rama en la plataforma para que las buenas prácticas no dependan de la memoria de nadie:",
        },
        {
          type: "list",
          items: [
            "Exigir PR con al menos una aprobación y descartar aprobaciones si llegan commits nuevos.",
            "Exigir que pasen los **status checks** de CI y que la rama esté al día.",
            "Bloquear force pushes y borrado de la rama; exigir historia lineal si integran con squash o rebase.",
            "Exigir **commits firmados** si tu organización lo requiere.",
            "Usar una **merge queue** en repos con mucho tráfico: prueba cada PR combinado con los que van delante antes de integrarlo, evitando que dos PRs verdes por separado rompan `main` juntos.",
          ],
        },
        {
          type: "code",
          lang: "text",
          code: `# .github/CODEOWNERS — la última regla que coincide gana
*                    @acme/plataforma
/apps/tienda/        @acme/equipo-tienda
/packages/pagos/     @acme/equipo-pagos @acme/seguridad
*.tf                 @acme/infra`,
          caption: "Con «Require review from Code Owners», cada área necesita la aprobación de su equipo.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Agrega una plantilla en `.github/pull_request_template.md` con secciones como «Problema», «Solución», «Cómo probar» y «Riesgos». Estructura las descripciones sin esfuerzo y recuerda revisar migraciones, flags y rollback.",
        },
      ],
      keyTakeaways: [
        "Un PR pequeño, con contexto y autorrevisado recibe revisiones mejores y más rápidas.",
        "Revisa corrección, diseño, legibilidad, tests y seguridad; deja el estilo a las herramientas.",
        "Comenta sobre el código, explica el porqué y distingue lo bloqueante de lo opcional.",
        "Protege main: PR obligatorio, checks, sin force push y CODEOWNERS.",
        "Las merge queues evitan que PRs compatibles por separado rompan main juntos.",
      ],
    },
    {
      slug: "git-seguridad-hooks-firmas-y-secretos",
      title: "Seguridad en Git: hooks, commits firmados y secretos en el historial",
      summary:
        "Automatiza controles con hooks, firma commits con SSH o GPG y aprende a prevenir y limpiar secretos filtrados en el historial de Git.",
      skillId: "git",
      level: "avanzado",
      module: "En producción",
      minutes: 20,
      blocks: [
        {
          type: "p",
          text: "Un repositorio es un activo de seguridad: contiene el código que llegará a producción y, con demasiada frecuencia, credenciales que nunca debieron estar ahí. En esta lección verás tres defensas complementarias: **hooks** para detectar problemas antes de que salgan de tu máquina, **firmas** para probar la autoría y un procedimiento claro para cuando un **secreto** se filtra.",
        },
        { type: "h2", text: "Hooks: automatizar controles" },
        {
          type: "p",
          text: "Los hooks son scripts que Git ejecuta en ciertos eventos. Los del cliente viven en `.git/hooks` (no se versionan), así que los equipos los comparten apuntando `core.hooksPath` a una carpeta versionada o usando herramientas como pre-commit, Husky o Lefthook. Los más útiles: `pre-commit` (lint, formato, escaneo de secretos), `commit-msg` (validar Conventional Commits) y `pre-push` (tests rápidos).",
        },
        {
          type: "code",
          lang: "bash",
          code: `#!/usr/bin/env bash
# .githooks/pre-commit — git config core.hooksPath .githooks
set -euo pipefail
# Bloquea claves privadas y tokens obvios en lo que se va a confirmar
if git diff --cached -U0 | grep -E '^\\+.*(BEGIN (RSA|OPENSSH) PRIVATE KEY|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{36})'; then
  echo "✋ Posible secreto en el commit. Revísalo o usa un gestor de secretos." >&2
  exit 1
fi
# Escaneo completo con gitleaks si está instalado
command -v gitleaks >/dev/null && gitleaks protect --staged --redact`,
          caption: "Un hook pre-commit que bloquea secretos evidentes antes de confirmarlos.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los hooks del cliente se pueden saltar con `--no-verify` y no se instalan solos al clonar. Son una ayuda para la persona desarrolladora, no un control de seguridad: repite las comprobaciones críticas en CI y activa el **push protection** de la plataforma, que rechaza en el servidor los pushes con secretos conocidos.",
        },
        { type: "h2", text: "Firmar commits y tags" },
        {
          type: "p",
          text: "Cualquiera puede poner tu nombre y correo en `user.name` y `user.email`: el autor de un commit no está verificado. Firmar commits con una clave prueba que los creó quien controla esa clave. Hoy lo más sencillo es firmar con la **misma clave SSH** que ya usas, registrándola en la plataforma como clave de firma.",
        },
        {
          type: "code",
          lang: "bash",
          code: `git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519.pub
git config --global commit.gpgsign true
git config --global tag.gpgsign true
# Verificación local: archivo con «correo clave-pública» de confianza
git config --global gpg.ssh.allowedSignersFile ~/.config/git/allowed_signers
git log --show-signature -1
git verify-tag v2.5.0`,
        },
        {
          type: "p",
          text: "Con commits firmados y la regla «Require signed commits» en la rama protegida, nadie puede colar commits a tu nombre. Ten en cuenta que reescribir historia (rebase, amend) requiere volver a firmar, cosa que Git hace automáticamente si `commit.gpgsign` está activo.",
        },
        { type: "h2", text: "Si se filtró un secreto" },
        {
          type: "p",
          text: "Un secreto confirmado está en el historial, en cada clon, en los forks, en las cachés de la plataforma y quizá ya en manos de bots que escanean repositorios públicos en segundos. Por eso el orden de los pasos importa:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Revoca y rota la credencial inmediatamente.** Es el único paso que de verdad neutraliza la filtración.",
            "Revisa los logs del proveedor para detectar usos indebidos durante la ventana de exposición.",
            "Sustituye el secreto en el código por una variable de entorno o un gestor de secretos.",
            "Si además necesitas eliminarlo del historial (por cumplimiento o higiene), reescríbelo con `git filter-repo` y coordina un reclonado.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `# Herramienta recomendada (reemplaza a filter-branch); trabaja sobre un clon espejo
git clone --mirror git@github.com:acme/tienda.git && cd tienda.git
git filter-repo --invert-paths --path config/credenciales.json
printf 'sk_live_abc123==>***REMOVED***\\n' > reemplazos.txt
git filter-repo --replace-text reemplazos.txt
git push --force --mirror   # excepción coordinada: rama protegida desactivada temporalmente`,
          caption: "Reescritura completa del historial: todos deben volver a clonar después.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Reescribir no borra las copias existentes: los forks, los clones locales y las referencias de pull requests antiguos pueden conservar el secreto, y en GitHub puede hacer falta pedir a soporte que purgue vistas en caché. Por eso rotar va siempre primero.",
        },
        { type: "h2", text: "Prevención en capas" },
        {
          type: "list",
          items: [
            "`.gitignore` para `.env` y archivos de credenciales, con un `.env.example` versionado.",
            "Escaneo en pre-commit (gitleaks, detect-secrets) y en CI sobre cada PR.",
            "Secret scanning y push protection activados en la organización.",
            "Credenciales de corta duración (OIDC en CI, tokens con caducidad) para que una filtración valga poco.",
          ],
        },
      ],
      keyTakeaways: [
        "Los hooks automatizan controles locales, pero se pueden saltar: repítelos en CI y en el servidor.",
        "Firma commits y tags (SSH es lo más simple) y exige firmas en ramas protegidas.",
        "Ante un secreto filtrado, primero revoca y rota; limpiar el historial es secundario.",
        "git filter-repo reescribe historia para eliminar archivos o textos, y obliga a reclonar.",
        "Previene en capas: ignore, escaneo local y en CI, push protection y credenciales efímeras.",
      ],
    },
  ],
};

export default track;
