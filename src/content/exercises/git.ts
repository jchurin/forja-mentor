import type { ConfigContext, Exercise } from "../exercise-types";

/** Normaliza las líneas: quita un prompt `$ ` opcional y colapsa espacios. */
const cmds = (ctx: ConfigContext): string[] =>
  ctx.lines.map((l) => l.replace(/^\$\s*/, "").replace(/\s+/g, " ").trim()).filter((l) => l.startsWith("git"));

const idx = (list: string[], re: RegExp) => list.findIndex((l) => re.test(l));
const lastIdx = (list: string[], re: RegExp) => {
  for (let i = list.length - 1; i >= 0; i--) if (re.test(list[i]!)) return i;
  return -1;
};
/** push forzado "a ciegas": --force o -f, pero no --force-with-lease / --force-if-includes */
const blindForce = (l: string) => /^git push\b/.test(l) && (/(^|\s)(--force|-f)(\s|$)/.test(l) || /(^|\s)\+\S/.test(l));

const exercises: Exercise[] = [
  // ── 1) Crear una rama y publicarla ──
  {
    id: "git-crear-rama-y-publicar",
    skillId: "git",
    kind: "config",
    language: "text",
    title: "De main actualizada a una rama publicada",
    difficulty: 1,
    minutes: 10,
    prompt: [
      { type: "p", text: "Estás en `main`, con el directorio de trabajo limpio. Escribe, **un comando por línea** y en orden, la secuencia de Git para:" },
      {
        type: "list",
        ordered: true,
        items: [
          "Traer lo último del remoto a tu `main`.",
          "Crear la rama `feat/login` a partir de ella y cambiarte a ella.",
          "(Aquí editas el código: no escribas nada para este paso.) Preparar **solo** el archivo `src/login.ts`.",
          "Confirmar con un mensaje que siga Conventional Commits y empiece con `feat:`.",
          "Subir la rama a `origin` dejando configurada su upstream.",
        ],
      },
      { type: "code", lang: "text", code: `# Las líneas que empiezan con # se ignoran.
git <comando> ...` },
      { type: "callout", tone: "tip", text: "Prepara archivos concretos: `git add .` puede colar archivos que no pertenecen a este cambio." },
    ],
    hints: ["`git switch -c` crea la rama y se cambia a ella.", "`git push -u origin <rama>` crea la rama remota y fija la upstream."],
    starterCode: `# Escribe un comando de git por línea
git add .
git commit -m "cambios"
git push
`,
    solution: `git pull
git switch -c feat/login
git add src/login.ts
git commit -m "feat: formulario de inicio de sesión"
git push -u origin feat/login
`,
    checks: [
      {
        name: "actualiza main antes de crear la rama",
        test: (ctx) => {
          const c = cmds(ctx);
          const br = idx(c, /^git (switch (-c|--create)|checkout -b) feat\/login\b/);
          const up = idx(c, /^git (pull|fetch)\b/);
          if (up < 0) return "Empieza trayendo lo último del remoto con `git pull`.";
          return br < 0 || up < br ? true : "Actualiza `main` (git pull) ANTES de crear la rama.";
        },
      },
      {
        name: "crea y cambia a feat/login",
        test: (ctx) =>
          idx(cmds(ctx), /^git (switch (-c|--create)|checkout -b) feat\/login$/) >= 0 ||
          "Crea la rama y cámbiate a ella con `git switch -c feat/login`.",
      },
    ],
    hiddenChecks: [
      {
        name: "prepara solo src/login.ts",
        test: (ctx) => {
          const c = cmds(ctx);
          const adds = c.filter((l) => /^git add\b/.test(l));
          if (adds.some((l) => /(^|\s)(\.|-A|--all|-u|\*)(\s|$)/.test(l))) return "No prepares todo: usa `git add src/login.ts`.";
          return adds.length === 1 && adds[0] === "git add src/login.ts" ? true : "Prepara exactamente `src/login.ts` con un único `git add`.";
        },
      },
      {
        name: "commit con mensaje feat:",
        test: (ctx) => {
          const c = cmds(ctx);
          const add = idx(c, /^git add\b/);
          const com = idx(c, /^git commit\b.*-m ["']feat(\([^)]*\))?!?: \S/);
          if (com < 0) return "Haz `git commit -m \"feat: ...\"` con un mensaje descriptivo.";
          return add >= 0 && add < com ? true : "Prepara el archivo antes de hacer el commit.";
        },
      },
      {
        name: "push con upstream después del commit",
        test: (ctx) => {
          const c = cmds(ctx);
          const com = idx(c, /^git commit\b/);
          const push = idx(c, /^git push (-u|--set-upstream) origin feat\/login$/);
          if (push < 0) return "Sube con `git push -u origin feat/login`.";
          return com >= 0 && com < push ? true : "Haz el push después del commit.";
        },
      },
      {
        name: "nada de push forzado",
        test: (ctx) => (cmds(ctx).some((l) => /^git push\b.*(--force|\s-f\b)/.test(l)) ? "No necesitas forzar nada en una rama nueva." : true),
      },
    ],
  },

  // ── 2) Revertir un commit publicado ──
  {
    id: "git-revertir-commit-publicado",
    skillId: "git",
    kind: "config",
    language: "text",
    title: "Deshacer un commit publicado sin reescribir historia",
    difficulty: 2,
    minutes: 12,
    prompt: [
      { type: "p", text: "El commit `4e1a9c2`, ya integrado y publicado en `main`, rompió producción. Tus compañeros ya lo descargaron. Estás en otra rama, `feat/pagos`, sin cambios pendientes. Escribe la secuencia de comandos (uno por línea) para:" },
      {
        type: "list",
        ordered: true,
        items: [
          "Cambiarte a `main` y actualizarla desde el remoto.",
          "Deshacer los cambios de `4e1a9c2` **sin reescribir la historia** (puedes aceptar el mensaje por defecto con `--no-edit`).",
          "Publicar el resultado.",
        ],
      },
      { type: "callout", tone: "warning", text: "Está prohibido reescribir `main`: nada de `reset`, `rebase`, `commit --amend` ni push forzado." },
    ],
    hints: ["`git revert <hash>` crea un commit nuevo con el cambio inverso.", "Un commit nuevo se publica con un `git push` normal."],
    starterCode: `git switch main
git reset --hard 4e1a9c2~1
git push --force
`,
    solution: `git switch main
git pull
git revert --no-edit 4e1a9c2
git push
`,
    checks: [
      {
        name: "usa git revert sobre 4e1a9c2",
        test: (ctx) => idx(cmds(ctx), /^git revert\b.*\b4e1a9c2\b/) >= 0 || "Usa `git revert 4e1a9c2` para crear el commit inverso.",
      },
      {
        name: "no reescribe la historia de main",
        test: (ctx) => {
          const bad = cmds(ctx).find((l) => /^git (reset|rebase|filter-repo|filter-branch)\b/.test(l) || /^git commit\b.*--amend/.test(l));
          return bad ? `Este comando reescribe historia compartida: \`${bad}\`.` : true;
        },
      },
    ],
    hiddenChecks: [
      {
        name: "se cambia a main antes de revertir",
        test: (ctx) => {
          const c = cmds(ctx);
          const sw = lastIdx(c.slice(0, Math.max(0, idx(c, /^git revert\b/))), /^git (switch|checkout) /);
          return sw >= 0 && /^git (switch|checkout) main$/.test(c[sw]!) ? true : "Antes de revertir, cámbiate a `main` con `git switch main`.";
        },
      },
      {
        name: "actualiza main antes de revertir",
        test: (ctx) => {
          const c = cmds(ctx);
          const sw = idx(c, /^git (switch|checkout) main$/);
          const pull = idx(c, /^git pull\b/);
          const rv = idx(c, /^git revert\b/);
          return pull > sw && pull < rv ? true : "Después de cambiarte a main, actualízala con `git pull` antes del revert.";
        },
      },
      {
        name: "publica con push normal después del revert",
        test: (ctx) => {
          const c = cmds(ctx);
          const rv = idx(c, /^git revert\b/);
          const push = lastIdx(c, /^git push\b/);
          if (push < 0 || push < rv) return "Publica el commit de revert con `git push`.";
          return c.some((l) => /^git push\b.*(--force|\s-f\b|\s\+)/.test(l)) ? "No fuerces el push: el revert es historia nueva." : true;
        },
      },
    ],
  },

  // ── 3) Rebase de una rama publicada con push seguro ──
  {
    id: "git-rebase-rama-publicada-seguro",
    skillId: "git",
    kind: "config",
    language: "text",
    title: "Actualiza tu rama con rebase y publícala de forma segura",
    difficulty: 3,
    minutes: 15,
    prompt: [
      { type: "p", text: "Tu rama `feat/cupones` ya está publicada en `origin` y es solo tuya. Mientras tanto, `main` avanzó en el remoto. Estás en `main` local (desactualizada). Escribe la secuencia para:" },
      {
        type: "list",
        ordered: true,
        items: [
          "Descargar lo último del remoto **sin integrar nada** todavía.",
          "Cambiarte a `feat/cupones`.",
          "Reaplicar tus commits encima de la última versión remota de main, `origin/main`, para obtener una historia lineal.",
          "Publicar la rama reescrita de la forma **segura**.",
        ],
      },
      { type: "callout", tone: "warning", text: "Un `push --force` a ciegas puede borrar commits ajenos. Y nunca, bajo ningún concepto, se reescribe `main`." },
    ],
    hints: ["`git fetch origin` actualiza `origin/main` sin tocar tus ramas.", "`--force-with-lease` solo sobrescribe si el remoto sigue donde lo viste."],
    starterCode: `git switch feat/cupones
git pull origin main
git push --force
`,
    solution: `git fetch origin
git switch feat/cupones
git rebase origin/main
git push --force-with-lease origin feat/cupones
`,
    checks: [
      {
        name: "fetch y luego rebase sobre origin/main",
        test: (ctx) => {
          const c = cmds(ctx);
          const f = idx(c, /^git fetch\b/);
          const r = idx(c, /^git rebase (origin\/main)$/);
          if (r < 0) return "Rebasea con `git rebase origin/main`.";
          return f >= 0 && f < r ? true : "Haz `git fetch origin` antes del rebase para que origin/main esté al día.";
        },
      },
      {
        name: "publica con --force-with-lease",
        test: (ctx) => {
          const c = cmds(ctx);
          const p = lastIdx(c, /^git push\b/);
          if (p < 0) return "Publica la rama reescrita.";
          if (blindForce(c[p]!)) return "No uses `--force`/`-f`: usa `--force-with-lease`.";
          return /--force-with-lease\b/.test(c[p]!) ? true : "Tras un rebase el push debe forzarse con `--force-with-lease`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "nunca un push forzado a ciegas",
        test: (ctx) => (cmds(ctx).some(blindForce) ? "Elimina cualquier `git push --force`, `-f` o refspec con `+`." : true),
      },
      {
        name: "el rebase ocurre en feat/cupones",
        test: (ctx) => {
          const c = cmds(ctx);
          const r = idx(c, /^git rebase\b/);
          const sw = lastIdx(c.slice(0, Math.max(0, r)), /^git (switch|checkout) /);
          return r >= 0 && sw >= 0 && /^git (switch|checkout) feat\/cupones$/.test(c[sw]!) ? true : "Cámbiate a `feat/cupones` antes de rebasear (estabas en main).";
        },
      },
      {
        name: "no toca main en el remoto",
        test: (ctx) =>
          cmds(ctx).some((l) => /^git push\b/.test(l) && /(\s|:)main(\s|$)/.test(l))
            ? "No hagas push a main: solo publicas tu rama."
            : true,
      },
      {
        name: "no mezcla merge ni pull",
        test: (ctx) => {
          const bad = cmds(ctx).find((l) => /^git (pull|merge)\b/.test(l));
          return bad ? `Para historia lineal usa fetch + rebase, no \`${bad}\`.` : true;
        },
      },
    ],
  },

  // ── 4) Contar tipos de Conventional Commits ──
  {
    id: "git-contar-tipos-de-commit",
    skillId: "git",
    kind: "io",
    language: "bash",
    title: "Cuenta los tipos de commit de un git log --oneline",
    difficulty: 2,
    minutes: 15,
    prompt: [
      { type: "p", text: "Recibes por stdin la salida de `git log --oneline`: cada línea es un hash corto, un espacio y el asunto del commit. Clasifica cada commit según **Conventional Commits**: el asunto empieza con un tipo en minúsculas (`[a-z]+`), opcionalmente un ámbito entre paréntesis, opcionalmente `!`, y luego `: ` (dos puntos y espacio). Si no cumple ese formato, su tipo es `otros`." },
      { type: "p", text: "Imprime primero `total N` (número de commits; ignora líneas vacías) y luego una línea `tipo cantidad` por tipo, ordenadas por cantidad descendente y, en empate, por tipo alfabéticamente." },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
a1b2c3d feat(api): agrega filtro por precio
9f8e7d6 fix: corrige redondeo
1234abc feat!: elimina endpoint v1
77aa001 Actualiza README
Salida:
total 4
feat 2
fix 1
otros 1`,
      },
      { type: "callout", tone: "info", text: "Puedes usar las utilidades estándar `sort`, `cut`, etc. `Feat:` (mayúscula) o `fix:sin-espacio` cuentan como `otros`." },
    ],
    hints: ["En bash, guarda la regex en una variable: `re='^([a-z]+)(\\([^)]*\\))?!?: '` y usa `[[ $msg =~ $re ]]`.", "`sort -k2,2nr -k1,1` ordena por cantidad descendente y luego por nombre."],
    starterCode: `#!/usr/bin/env bash
total=0
while IFS= read -r line || [[ -n "$line" ]]; do
  [[ -z "$line" ]] && continue
  # tu código aquí
done
echo "total $total"
`,
    solution: `#!/usr/bin/env bash
declare -A cuenta=()
total=0
re='^([a-z]+)(\\([^)]*\\))?!?: '
while IFS= read -r line || [[ -n "$line" ]]; do
  line="\${line%$'\\r'}"
  [[ -z "\${line// /}" ]] && continue
  msg="\${line#* }"
  [[ "$msg" == "$line" ]] && msg=""
  if [[ "$msg" =~ $re ]]; then
    tipo="\${BASH_REMATCH[1]}"
  else
    tipo="otros"
  fi
  cuenta[$tipo]=$(( \${cuenta[$tipo]:-0} + 1 ))
  total=$(( total + 1 ))
done
echo "total $total"
for t in "\${!cuenta[@]}"; do
  echo "$t \${cuenta[$t]}"
done | sort -k2,2nr -k1,1
`,
    tests: [
      {
        name: "ejemplo",
        input: "a1b2c3d feat(api): agrega filtro por precio\n9f8e7d6 fix: corrige redondeo\n1234abc feat!: elimina endpoint v1\n77aa001 Actualiza README\n",
        expected: "total 4\nfeat 2\nfix 1\notros 1\n",
      },
      {
        name: "empate ordenado alfabéticamente",
        input: "0000001 fix: a\n0000002 docs: b\n0000003 chore: c\n",
        expected: "total 3\nchore 1\ndocs 1\nfix 1\n",
      },
    ],
    hiddenTests: [
      { name: "entrada vacía", input: "", expected: "total 0\n" },
      {
        name: "formatos inválidos van a otros",
        input: "aaa1111 Feat: mayúscula\nbbb2222 fix:sin espacio\nccc3333 feat(ui) sin dos puntos\nddd4444 refactor(core)!: cambia API\neee5555 Merge branch 'main'\n",
        expected: "total 5\notros 4\nrefactor 1\n",
      },
      {
        name: "muchos commits y ámbitos",
        input: Array.from({ length: 30 }, (_, i) => `${(1000000 + i).toString(16)} ${["feat(api)", "fix", "test", "feat"][i % 4]}: cambio ${i}`).join("\n") + "\n\n",
        expected: "total 30\nfeat 15\nfix 8\ntest 7\n",
      },
      {
        name: "unicode y sin salto final",
        input: "a1 docs(guía): añade sección de ñandúes\nb2 perf: más rápido 🚀",
        expected: "total 2\ndocs 1\nperf 1\n",
      },
    ],
  },

  // ── 5) Resumen de git diff --numstat ──
  {
    id: "git-resumen-diff-numstat",
    skillId: "git",
    kind: "io",
    language: "bash",
    title: "Resume la salida de git diff --numstat",
    difficulty: 3,
    minutes: 20,
    prompt: [
      { type: "p", text: "Recibes la salida de `git diff --numstat`: cada línea tiene `inserciones`, un **tabulador**, `eliminaciones`, otro **tabulador** y la ruta (que puede contener espacios). Los archivos binarios aparecen con `-` en lugar de números. Imprime exactamente cinco líneas:" },
      {
        type: "code",
        lang: "text",
        code: `archivos <total de archivos>
binarios <archivos binarios>
inserciones <suma de inserciones de archivos de texto>
eliminaciones <suma de eliminaciones de archivos de texto>
mayor <ruta> (<inserciones+eliminaciones>)`,
      },
      { type: "p", text: "`mayor` es el archivo de texto con más líneas cambiadas (inserciones + eliminaciones); en empate gana el primero que aparece. Si no hay archivos de texto, imprime `mayor ninguno`. Ignora líneas vacías." },
      {
        type: "code",
        lang: "text",
        code: `Entrada (\\t = tabulador):
10\\t2\\tsrc/app.ts
-\\t-\\tlogo.png
3\\t15\\tREADME.md
Salida:
archivos 3
binarios 1
inserciones 13
eliminaciones 17
mayor README.md (18)`,
      },
      { type: "callout", tone: "tip", text: "`IFS=$'\\t' read -r ins del ruta` separa por tabuladores y deja el resto de la línea (con sus espacios) en `ruta`." },
    ],
    hints: ["Compara con `-gt` (estrictamente mayor) para que en empate se quede el primero.", "Cuida la última línea sin salto final: `|| [[ -n $ins ]]`."],
    starterCode: `#!/usr/bin/env bash
archivos=0
while IFS=$'\\t' read -r ins del ruta || [[ -n "$ins" ]]; do
  [[ -z "$ins" ]] && continue
  archivos=$(( archivos + 1 ))
  # tu código aquí
done
echo "archivos $archivos"
`,
    solution: `#!/usr/bin/env bash
archivos=0; binarios=0; inserciones=0; eliminaciones=0
mayor=""; mayor_n=-1
while IFS=$'\\t' read -r ins del ruta || [[ -n "$ins" ]]; do
  ruta="\${ruta%$'\\r'}"
  [[ -z "$ins" ]] && continue
  archivos=$(( archivos + 1 ))
  if [[ "$ins" == "-" || "$del" == "-" ]]; then
    binarios=$(( binarios + 1 ))
    continue
  fi
  inserciones=$(( inserciones + ins ))
  eliminaciones=$(( eliminaciones + del ))
  n=$(( ins + del ))
  if (( n > mayor_n )); then
    mayor_n=$n
    mayor="$ruta"
  fi
done
echo "archivos $archivos"
echo "binarios $binarios"
echo "inserciones $inserciones"
echo "eliminaciones $eliminaciones"
if (( mayor_n < 0 )); then
  echo "mayor ninguno"
else
  echo "mayor $mayor ($mayor_n)"
fi
`,
    tests: [
      {
        name: "ejemplo",
        input: "10\t2\tsrc/app.ts\n-\t-\tlogo.png\n3\t15\tREADME.md\n",
        expected: "archivos 3\nbinarios 1\ninserciones 13\neliminaciones 17\nmayor README.md (18)\n",
      },
      {
        name: "un solo archivo",
        input: "1\t0\tpackage.json\n",
        expected: "archivos 1\nbinarios 0\ninserciones 1\neliminaciones 0\nmayor package.json (1)\n",
      },
    ],
    hiddenTests: [
      { name: "vacío", input: "", expected: "archivos 0\nbinarios 0\ninserciones 0\neliminaciones 0\nmayor ninguno\n" },
      {
        name: "solo binarios",
        input: "-\t-\tassets/a.png\n-\t-\tassets/b.psd\n",
        expected: "archivos 2\nbinarios 2\ninserciones 0\neliminaciones 0\nmayor ninguno\n",
      },
      {
        name: "empate: gana el primero, rutas con espacios",
        input: "5\t5\tdocs/guía de estilo.md\n0\t10\tsrc/{viejo => nuevo}.ts\n2\t1\tsrc/a.ts\n",
        expected: "archivos 3\nbinarios 0\ninserciones 7\neliminaciones 16\nmayor docs/guía de estilo.md (10)\n",
      },
      {
        name: "números grandes y sin salto final",
        input: "120000\t3\tdata/seed.sql\n0\t0\t.gitkeep\n7\t99999\tvendor/lib.js",
        expected: "archivos 3\nbinarios 0\ninserciones 120007\neliminaciones 100002\nmayor data/seed.sql (120003)\n",
      },
      {
        name: "líneas vacías intercaladas",
        input: "\n4\t4\tx.go\n\n-\t-\ty.bin\n9\t0\tz.go\n\n",
        expected: "archivos 3\nbinarios 1\ninserciones 13\neliminaciones 4\nmayor z.go (9)\n",
      },
    ],
  },
];

export default exercises;
