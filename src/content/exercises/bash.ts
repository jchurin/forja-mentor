import type { Exercise } from "../exercise-types";

/**
 * Template literal "crudo" para scripts de shell: conserva las barras invertidas tal cual
 * (`\n`, `\t`, `\.`), así el código se lee igual que en la terminal. Solo hay que escribir
 * `\${` para obtener `${` y `` \` `` para obtener un backtick.
 */
const sh = (s: TemplateStringsArray): string => s.raw.join("").replace(/\\(?=\$\{|`)/g, "");

const exercises: Exercise[] = [
  // ── 1) Lectura segura de líneas y comillas ──
  {
    id: "bash-saludar-cada-linea",
    skillId: "bash",
    kind: "io",
    language: "bash",
    title: "Saludar a cada línea sin romper nada",
    difficulty: 1,
    minutes: 10,
    prompt: [
      {
        type: "p",
        text: "Recibes por stdin una lista de nombres, uno por línea. Por cada línea **no vacía** imprime `Hola, <nombre>!` respetando el nombre exactamente como llegó: espacios al inicio, espacios múltiples, barras invertidas y caracteres como `*` incluidos. Las líneas vacías se ignoran.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
Ana
Luis  Pérez

Carmen
Salida:
Hola, Ana!
Hola, Luis  Pérez!
Hola, Carmen!`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "La última línea puede no terminar en salto de línea y aun así debe procesarse. Piensa en qué hacen `IFS=`, `read -r` y las comillas dobles alrededor de la variable.",
      },
    ],
    hints: [
      "El patrón idiomático es `while IFS= read -r linea || [[ -n $linea ]]; do ...; done`.",
      "Usa `printf 'Hola, %s!\\n' \"$linea\"` en lugar de `echo` sin comillas: así no hay globbing ni división en palabras.",
    ],
    starterCode: sh`#!/usr/bin/env bash
# Lee nombres de stdin (uno por línea) y saluda a cada uno.
while read nombre; do
  # tu código aquí
  :
done
`,
    solution: sh`#!/usr/bin/env bash
set -euo pipefail

while IFS= read -r nombre || [[ -n $nombre ]]; do
  if [[ -z $nombre ]]; then
    continue
  fi
  printf 'Hola, %s!\n' "$nombre"
done
`,
    tests: [
      { name: "ejemplo", input: "Ana\nLuis  Pérez\n\nCarmen\n", expected: "Hola, Ana!\nHola, Luis  Pérez!\nHola, Carmen!\n" },
      { name: "un solo nombre", input: "Grace\n", expected: "Hola, Grace!\n" },
    ],
    hiddenTests: [
      { name: "sin salto de línea final", input: "Ada\nLinus", expected: "Hola, Ada!\nHola, Linus!\n" },
      { name: "barras invertidas y espacios iniciales", input: "  Jo\\nse\nC:\\temp\n", expected: "Hola,   Jo\\nse!\nHola, C:\\temp!\n" },
      { name: "caracteres de glob", input: "*\n?\n[ab]\n", expected: "Hola, *!\nHola, ?!\nHola, [ab]!\n" },
      { name: "entrada vacía", input: "", expected: "" },
      { name: "solo líneas vacías", input: "\n\n\n", expected: "" },
    ],
  },

  // ── 2) Pipes y text processing ──
  {
    id: "bash-palabras-mas-frecuentes",
    skillId: "bash",
    kind: "io",
    language: "bash",
    title: "Las palabras más frecuentes con un pipeline",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae un entero `N`. El resto de la entrada es texto libre. Pasa el texto a minúsculas y considera **palabra** cualquier secuencia de letras ASCII `a-z`; todo lo demás (dígitos, signos, espacios, saltos de línea) separa palabras. Imprime las `N` palabras más frecuentes con el formato `<cantidad> <palabra>`, ordenadas por cantidad descendente y, en caso de empate, alfabéticamente. Si hay menos de `N` palabras distintas, imprime todas; si no hay ninguna, no imprimas nada.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
2
El gato y el perro. EL GATO duerme.
Salida:
3 el
2 gato`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Es el clásico pipeline `tr | sort | uniq -c | sort`. Cuidado con `head` y `set -o pipefail`: si quien lee termina antes, los procesos anteriores pueden morir con SIGPIPE.",
      },
    ],
    hints: [
      "`tr -cs 'a-z' '\\n'` convierte cada racha de caracteres que no son letras en un solo salto de línea.",
      "`sort -k1,1nr -k2,2` ordena por la primera columna numérica descendente y desempata por la segunda.",
    ],
    starterCode: sh`#!/usr/bin/env bash
set -euo pipefail

IFS= read -r n || true
# El resto de stdin es el texto. Tu pipeline aquí:
cat > /dev/null
`,
    solution: sh`#!/usr/bin/env bash
set -euo pipefail

IFS= read -r n || true
n=\${n:-0}

tr '[:upper:]' '[:lower:]' \
  | tr -cs 'a-z' '\n' \
  | awk 'NF' \
  | LC_ALL=C sort \
  | uniq -c \
  | LC_ALL=C sort -k1,1nr -k2,2 \
  | awk -v n="$n" 'NR <= n { print $1, $2 }'
`,
    tests: [
      { name: "ejemplo", input: "2\nEl gato y el perro. EL GATO duerme.\n", expected: "3 el\n2 gato\n" },
      { name: "empates alfabéticos", input: "3\nc b a c b a\n", expected: "2 a\n2 b\n2 c\n" },
    ],
    hiddenTests: [
      { name: "N mayor que las palabras", input: "10\nuno dos dos\n", expected: "2 dos\n1 uno\n" },
      { name: "dígitos y apóstrofos separan", input: "4\nit's abc123def ABC, def; it\n", expected: "2 abc\n2 def\n2 it\n1 s\n" },
      { name: "texto vacío", input: "5\n", expected: "" },
      { name: "N igual a cero", input: "0\nhola hola\n", expected: "" },
      { name: "varias líneas", input: "1\nlog error\nerror warn\nERROR\n", expected: "3 error\n" },
    ],
  },

  // ── 3) Condicionales, regex y aritmética ──
  {
    id: "bash-validar-ipv4",
    skillId: "bash",
    kind: "io",
    language: "bash",
    title: "Validar direcciones IPv4 con [[ =~ ]]",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "Cada línea de la entrada es un candidato a dirección IPv4. Imprime `válida` o `inválida` por cada línea (incluidas las vacías). Una IPv4 válida tiene exactamente cuatro octetos decimales separados por puntos, cada uno entre 0 y 255, **sin ceros a la izquierda** (`0` sí vale, `01` no) y sin espacios ni otros caracteres.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
192.168.1.10
256.1.1.1
10.0.0
Salida:
válida
inválida
inválida`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "En aritmética de Bash un número con cero inicial se interpreta como **octal**: `(( 08 ))` es un error. Si conviertes octetos, usa `10#$octeto` o descarta los ceros iniciales antes.",
      },
    ],
    hints: [
      "Guarda la regex en una variable y úsala sin comillas: `[[ $ip =~ $re ]]`. Los grupos quedan en `BASH_REMATCH`.",
      "Escribe una función `es_ipv4` que devuelva 0 o 1 y úsala en un `if`.",
    ],
    starterCode: sh`#!/usr/bin/env bash
set -euo pipefail

es_ipv4() {
  local ip=$1
  # tu código aquí: return 0 si es válida, 1 si no
  return 0
}

while IFS= read -r linea || [[ -n $linea ]]; do
  if es_ipv4 "$linea"; then echo "válida"; else echo "inválida"; fi
done
`,
    solution: sh`#!/usr/bin/env bash
set -euo pipefail

es_ipv4() {
  local ip=$1 i oct
  local re='^([0-9]{1,3})\.([0-9]{1,3})\.([0-9]{1,3})\.([0-9]{1,3})$'
  [[ $ip =~ $re ]] || return 1
  for i in 1 2 3 4; do
    oct=\${BASH_REMATCH[i]}
    # sin ceros a la izquierda, salvo el propio "0"
    if [[ $oct == 0?* ]]; then
      return 1
    fi
    if (( 10#$oct > 255 )); then
      return 1
    fi
  done
  return 0
}

while IFS= read -r linea || [[ -n $linea ]]; do
  if es_ipv4 "$linea"; then echo "válida"; else echo "inválida"; fi
done
`,
    tests: [
      { name: "ejemplo", input: "192.168.1.10\n256.1.1.1\n10.0.0\n", expected: "válida\ninválida\ninválida\n" },
      { name: "límites", input: "0.0.0.0\n255.255.255.255\n", expected: "válida\nválida\n" },
    ],
    hiddenTests: [
      { name: "ceros a la izquierda", input: "01.2.3.4\n10.0.0.08\n10.00.0.1\n", expected: "inválida\ninválida\ninválida\n" },
      { name: "demasiados octetos o vacíos", input: "1.2.3.4.5\n1..2.3\n\n", expected: "inválida\ninválida\ninválida\n" },
      { name: "caracteres extraños", input: " 1.2.3.4\n1.2.3.4 \na.b.c.d\n1.2.3.-4\n", expected: "inválida\ninválida\ninválida\ninválida\n" },
      { name: "octetos grandes", input: "999.1.1.1\n1.2.3.1000\n200.249.250.255\n", expected: "inválida\ninválida\nválida\n" },
      { name: "sin salto final", input: "8.8.8.8", expected: "válida\n" },
    ],
  },

  // ── 4) awk: agregaciones sobre CSV ──
  {
    id: "bash-resumen-latencias-awk",
    skillId: "bash",
    kind: "io",
    language: "bash",
    title: "Resumen de latencias por servicio con awk",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Recibes un CSV con cabecera `servicio,latencia_ms,estado`. Por cada servicio imprime una línea `<servicio> <peticiones> <promedio_ms> <errores>`, donde el promedio lleva **un decimal** y los errores son las filas con estado HTTP `>= 500`. Ordena la salida alfabéticamente por servicio. Ignora las filas mal formadas: las que no tienen exactamente 3 campos, servicio vacío, latencia que no sea un entero no negativo o estado que no sea un número de 3 dígitos. Si no queda ninguna fila válida, imprime `sin datos`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
servicio,latencia_ms,estado
api,120,200
api,80,503
auth,40,200
Salida:
api 2 100.0 1
auth 1 40.0 0`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Usa `LC_ALL=C` al ordenar para que el resultado no dependa del locale de la máquina.",
      },
    ],
    hints: [
      "En awk, `-F','` define el separador y los arrays asociativos (`n[$1]++`) acumulan por clave.",
      "Valida con expresiones regulares: `$2 ~ /^[0-9]+$/`. Usa un contador propio para saber si hubo filas válidas.",
    ],
    starterCode: sh`#!/usr/bin/env bash
set -euo pipefail

awk -F',' '
  NR == 1 { next }
  # tu código aquí
'
`,
    solution: sh`#!/usr/bin/env bash
set -euo pipefail

awk -F',' '
  NR == 1 { next }
  NF != 3 || $1 == "" || $2 !~ /^[0-9]+$/ || $3 !~ /^[0-9][0-9][0-9]$/ { next }
  {
    validas++
    n[$1]++
    suma[$1] += $2
    if ($3 + 0 >= 500) err[$1]++
  }
  END {
    if (!validas) { print "sin datos"; exit }
    for (s in n) printf "%s %d %.1f %d\n", s, n[s], suma[s] / n[s], err[s] + 0
  }
' | LC_ALL=C sort
`,
    tests: [
      { name: "ejemplo", input: "servicio,latencia_ms,estado\napi,120,200\napi,80,503\nauth,40,200\n", expected: "api 2 100.0 1\nauth 1 40.0 0\n" },
      { name: "promedio con decimales", input: "servicio,latencia_ms,estado\nweb,10,200\nweb,11,200\nweb,13,500\n", expected: "web 3 11.3 1\n" },
    ],
    hiddenTests: [
      { name: "solo cabecera", input: "servicio,latencia_ms,estado\n", expected: "sin datos\n" },
      { name: "entrada vacía", input: "", expected: "sin datos\n" },
      { name: "filas mal formadas", input: "servicio,latencia_ms,estado\napi,abc,200\napi,10,20\n,5,200\napi,1,200,extra\napi,-3,200\ndb,7,404\n", expected: "db 1 7.0 0\n" },
      { name: "orden y errores", input: "servicio,latencia_ms,estado\nzeta,1,500\nalfa,3,502\nzeta,2,599\nalfa,1,200\nbeta,1000000,201\n", expected: "alfa 2 2.0 1\nbeta 1 1000000.0 0\nzeta 2 1.5 2\n" },
    ],
  },

  // ── 5) Seguridad: plantillas sin eval ──
  {
    id: "bash-plantilla-sin-inyeccion",
    skillId: "bash",
    kind: "io",
    language: "bash",
    title: "Rellenar plantillas sin inyección de comandos",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "La entrada tiene dos partes separadas por una línea que es exactamente `---`. La primera parte define variables con el formato `CLAVE=valor`, donde la clave cumple `[A-Z_][A-Z0-9_]*` y el valor es **todo** lo que va después del primer `=` (puede estar vacío y contener espacios, `=`, `&`, `/`, barras invertidas o cosas como `$(rm -rf /)`). Las líneas que no cumplan el formato se ignoran y, si una clave se repite, gana la última. La segunda parte es una plantilla: imprímela reemplazando cada `{{CLAVE}}` definida por su valor **literal**.",
      },
      {
        type: "list",
        items: [
          "Los marcadores de claves no definidas (o con otro formato, como `{{ clave }}`) se dejan intactos.",
          "Los valores insertados **no** se vuelven a procesar: si un valor contiene `{{OTRA}}`, aparece tal cual.",
          "Nada de la entrada puede ejecutarse jamás.",
        ],
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
APP=forja
PUERTO=8080
---
Servicio {{APP}} en el puerto {{PUERTO}}
Usuario: {{USUARIO}}
Salida:
Servicio forja en el puerto 8080
Usuario: {{USUARIO}}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Ni `eval`, ni `envsubst`, ni `sed \"s/{{X}}/$valor/\"`: los dos primeros ejecutan o expanden la entrada y el tercero se rompe con `/`, `&` o `\\` en el valor. Además, desde Bash 5.2 un `&` en el reemplazo de `${var//patrón/reemplazo}` sin comillas inserta el texto encontrado.",
      },
    ],
    hints: [
      "Guarda las variables en un array asociativo (`declare -A vars`) y comprueba si existe una clave con `[[ -v vars[$clave] ]]`.",
      "Recorre cada línea de izquierda a derecha: busca el primer marcador con `[[ $resto =~ $re ]]`, copia el prefijo, añade el valor y continúa con lo que queda después del marcador.",
    ],
    starterCode: sh`#!/usr/bin/env bash
set -euo pipefail

declare -A vars=()

# 1) Leer definiciones hasta la línea ---
while IFS= read -r linea; do
  [[ $linea == --- ]] && break
  # tu código aquí
done

# 2) Imprimir la plantilla con los reemplazos
while IFS= read -r linea || [[ -n $linea ]]; do
  printf '%s\n' "$linea"
done
`,
    solution: sh`#!/usr/bin/env bash
set -euo pipefail

declare -A vars=()
def_re='^([A-Z_][A-Z0-9_]*)=(.*)$'
marca_re='\{\{([A-Z_][A-Z0-9_]*)\}\}'

while IFS= read -r linea; do
  [[ $linea == --- ]] && break
  if [[ $linea =~ $def_re ]]; then
    vars[\${BASH_REMATCH[1]}]=\${BASH_REMATCH[2]}
  fi
done

while IFS= read -r linea || [[ -n $linea ]]; do
  salida=''
  resto=$linea
  while [[ $resto =~ $marca_re ]]; do
    marca=\${BASH_REMATCH[0]}
    clave=\${BASH_REMATCH[1]}
    prefijo=\${resto%%"$marca"*}
    resto=\${resto#*"$marca"}
    if [[ -v vars[$clave] ]]; then
      salida+=$prefijo\${vars[$clave]}
    else
      salida+=$prefijo$marca
    fi
  done
  printf '%s\n' "$salida$resto"
done
`,
    tests: [
      {
        name: "ejemplo",
        input: "APP=forja\nPUERTO=8080\n---\nServicio {{APP}} en el puerto {{PUERTO}}\nUsuario: {{USUARIO}}\n",
        expected: "Servicio forja en el puerto 8080\nUsuario: {{USUARIO}}\n",
      },
      {
        name: "valor con espacios y signos",
        input: "MSG=hola, mundo = 42\n---\n[{{MSG}}]\n",
        expected: "[hola, mundo = 42]\n",
      },
    ],
    hiddenTests: [
      {
        name: "intento de inyección",
        input: "X=$(echo PWNED)\nY=`id`\n---\n{{X}} {{Y}} $HOME\n",
        expected: "$(echo PWNED) `id` $HOME\n",
      },
      {
        name: "caracteres especiales de sed y patsub",
        input: "RUTA=/a/b&c\\d\n---\nruta={{RUTA}};{{RUTA}}\n",
        expected: "ruta=/a/b&c\\d;/a/b&c\\d\n",
      },
      {
        name: "sin re-procesar valores",
        input: "A={{B}}\nB=final\n---\n{{A}}-{{B}}\n",
        expected: "{{B}}-final\n",
      },
      {
        name: "claves repetidas, vacías e inválidas",
        input: "N=uno\nN=dos\nVACIO=\nminus=no\n1X=no\n---\n{{N}}|{{VACIO}}|{{minus}}|{{ N }}|{{1X}}\n",
        expected: "dos||{{minus}}|{{ N }}|{{1X}}\n",
      },
      {
        name: "plantilla sin salto final y llaves sueltas",
        input: "K=v\n---\n{{{K}}}} {K} {{K}\n{{K}}",
        expected: "{v}} {K} {{K}\nv\n",
      },
    ],
  },
];

export default exercises;
