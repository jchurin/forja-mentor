import type { Exercise, ConfigContext } from "../exercise-types";

/**
 * Template literal "crudo" para scripts de shell: conserva las barras invertidas tal cual.
 * Solo hay que escribir `\${` para obtener `${` y `` \` `` para obtener un backtick.
 */
const sh = (s: TemplateStringsArray): string => s.raw.join("").replace(/\\(?=\$\{|`)/g, "");

/** Parsea un archivo tipo INI (unidades de systemd) a secciones con pares clave/valor. */
function ini(lines: string[]): Record<string, [string, string][]> {
  const out: Record<string, [string, string][]> = {};
  let section = "";
  for (const raw of lines) {
    const l = raw.trim();
    if (l.startsWith(";")) continue;
    const m = /^\[([^\]]+)\]$/.exec(l);
    if (m) {
      section = m[1] ?? "";
      out[section] ??= [];
      continue;
    }
    const eq = l.indexOf("=");
    if (eq <= 0) continue;
    (out[section] ??= []).push([l.slice(0, eq).trim(), l.slice(eq + 1).trim()]);
  }
  return out;
}

/** Último valor de una clave dentro de una sección (systemd: la última asignación gana). */
function val(ctx: ConfigContext, section: string, key: string): string | undefined {
  const pairs = ini(ctx.lines)[section] ?? [];
  let v: string | undefined;
  for (const [k, x] of pairs) if (k === key) v = x;
  return v;
}

/** Todos los valores de una clave (para listas como After= o Wants=). */
function vals(ctx: ConfigContext, section: string, key: string): string[] {
  const pairs = ini(ctx.lines)[section] ?? [];
  return pairs.filter(([k]) => k === key).flatMap(([, x]) => x.split(/\s+/).filter(Boolean));
}

const yes = (v: string | undefined) => typeof v === "string" && /^(yes|true|on|1)$/i.test(v);

/** Normaliza un comando: quita `sudo`, `$ ` inicial y espacios repetidos. */
function cmds(ctx: ConfigContext): string[][] {
  return ctx.lines.map((l) =>
    l
      .replace(/^\$\s+/, "")
      .replace(/^sudo\s+/, "")
      .split(/\s+/)
      .filter(Boolean),
  );
}

/** ¿El comando `c` (ya tokenizado) es `chmod` sobre la ruta exacta `path` con un modo que cumple `ok`? */
function chmodOn(c: string[], path: string, ok: (mode: string) => boolean): boolean {
  if (c[0] !== "chmod") return false;
  const args = c.slice(1).filter((a) => !a.startsWith("-"));
  const mode = args[0];
  return typeof mode === "string" && args.slice(1).some((p) => p.replace(/\/+$/, "") === path) && ok(mode);
}

/** ¿El comando añade a `user` al grupo `group` de forma suplementaria (sin quitarle otros)? */
function addsToGroup(c: string[], user: string, group: string): boolean {
  const s = c.join(" ");
  if (c[0] === "usermod") {
    const appends = /\s-(\w*a\w*G|aG)\b/.test(" " + s) || (c.includes("-a") && c.includes("-G")) || c.includes("--append");
    const gi = c.findIndex((t) => t === "-G" || t === "-aG" || /^-\w*G$/.test(t) || t === "--groups");
    const groups = gi >= 0 ? (c[gi + 1] ?? "").split(",") : [];
    return appends && groups.includes(group) && c[c.length - 1] === user;
  }
  if (c[0] === "gpasswd") return c[1] === "-a" && c[2] === user && c[3] === group;
  if (c[0] === "adduser" && c.length === 3) return c[1] === user && c[2] === group;
  return false;
}

const exercises: Exercise[] = [
  // ── 1) /etc/passwd con awk ──
  {
    id: "linux-usuarios-humanos-passwd",
    skillId: "linux",
    kind: "io",
    language: "bash",
    title: "Encontrar las cuentas humanas en /etc/passwd",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "Recibes por stdin el contenido de un archivo con el formato de `/etc/passwd`: siete campos separados por `:` (`usuario:x:UID:GID:GECOS:home:shell`). Imprime las cuentas **humanas**: UID entre 1000 y 65533 (ambos incluidos) y cuya shell **no** termine en `nologin` ni en `false`. Formato `usuario:UID`, ordenadas por UID ascendente. Ignora líneas vacías, comentarios (`#`) y líneas con menos de 7 campos. Si no hay ninguna, imprime `ninguno`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
root:x:0:0:root:/root:/bin/bash
www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin
luis:x:1001:1001:Luis,,,:/home/luis:/bin/zsh
ana:x:1000:1000:Ana López,,,:/home/ana:/bin/bash
Salida:
ana:1000
luis:1001`,
      },
      {
        type: "callout",
        tone: "info",
        text: "El UID 65534 suele ser `nobody` y los UID por debajo de 1000 son cuentas de sistema en Debian, Ubuntu, Fedora y RHEL (lo define `UID_MIN` en `/etc/login.defs`).",
      },
    ],
    hints: ["`awk -F:` separa por dos puntos; `$3` es el UID y `$7` la shell.", "Ordena con `sort -t: -k2,2n`."],
    starterCode: sh`#!/usr/bin/env bash
set -euo pipefail

awk -F: '{ print $1 }'
`,
    solution: sh`#!/usr/bin/env bash
set -euo pipefail

res=$(awk -F: '
  /^[[:space:]]*#/ || NF < 7 { next }
  $3 ~ /^[0-9]+$/ && $3 >= 1000 && $3 <= 65533 && $7 !~ /(nologin|false)$/ { print $1 ":" $3 }
' | sort -t: -k2,2n)

if [[ -z $res ]]; then
  echo "ninguno"
else
  printf '%s\n' "$res"
fi
`,
    tests: [
      {
        name: "ejemplo",
        input:
          "root:x:0:0:root:/root:/bin/bash\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\nluis:x:1001:1001:Luis,,,:/home/luis:/bin/zsh\nana:x:1000:1000:Ana López,,,:/home/ana:/bin/bash\n",
        expected: "ana:1000\nluis:1001\n",
      },
      { name: "solo cuentas de sistema", input: "root:x:0:0:root:/root:/bin/bash\nsshd:x:110:65534::/run/sshd:/usr/sbin/nologin\n", expected: "ninguno\n" },
    ],
    hiddenTests: [
      {
        name: "nobody, false y límites",
        input:
          "nobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin\nsvc:x:1002:1002::/home/svc:/bin/false\nbot:x:999:999::/home/bot:/bin/bash\nmax:x:65533:65533::/home/max:/bin/bash\nmin:x:1000:1000::/home/min:/bin/sh\n",
        expected: "min:1000\nmax:65533\n",
      },
      {
        name: "comentarios, vacías y mal formadas",
        input: "# comentario\n\nroto:x:1500\nzoe:x:2000:2000:Zoe:/home/zoe:/usr/bin/fish\n",
        expected: "zoe:2000\n",
      },
      {
        name: "orden numérico, no alfabético",
        input: "c:x:10000:10000::/home/c:/bin/bash\nb:x:9000:9000::/home/b:/bin/bash\na:x:1200:1200::/home/a:/bin/bash\n",
        expected: "a:1200\nb:9000\nc:10000\n",
      },
      { name: "entrada vacía", input: "", expected: "ninguno\n" },
    ],
  },

  // ── 2) Logs de sshd: fuerza bruta ──
  {
    id: "linux-intentos-ssh-fallidos",
    skillId: "linux",
    kind: "io",
    language: "bash",
    title: "Detectar fuerza bruta en los logs de SSH",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae un umbral `U`. El resto son líneas de log de `sshd` como las que verías con `journalctl -u ssh` o en `/var/log/auth.log`. Cuenta los intentos `Failed password` por dirección IP y muestra las que tengan **al menos** `U` intentos, con el formato `<ip> <intentos>`, ordenadas por intentos descendente y, a igualdad, por IP en orden de bytes (`LC_ALL=C`). Si ninguna llega al umbral, imprime `sin ataques`.",
      },
      {
        type: "code",
        lang: "text",
        code: `Dec 15 10:01:02 web1 sshd[811]: Failed password for root from 203.0.113.7 port 50122 ssh2
Dec 15 10:01:05 web1 sshd[811]: Failed password for invalid user admin from 203.0.113.7 port 50130 ssh2
Dec 15 10:02:00 web1 sshd[901]: Accepted publickey for ana from 198.51.100.4 port 40022 ssh2`,
        caption: "Formato de las líneas (IPv4 o IPv6).",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
2
Dec 15 10:01:02 web1 sshd[811]: Failed password for root from 203.0.113.7 port 50122 ssh2
Dec 15 10:01:05 web1 sshd[811]: Failed password for invalid user admin from 203.0.113.7 port 50130 ssh2
Dec 15 10:01:09 web1 sshd[812]: Failed password for root from 192.0.2.50 port 3311 ssh2
Salida:
203.0.113.7 2`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "El nombre de usuario lo elige el atacante y puede ser cualquier cosa, incluso `from`. No confíes en la posición de los campos desde el inicio: la IP es el campo que va justo antes de `port`, contando desde el final.",
      },
    ],
    hints: [
      "En awk, recorre los campos desde `NF` hacia atrás y quédate con `$(i-1)` cuando `$i == \"port\"`.",
      "Ordena con `LC_ALL=C sort -k2,2nr -k1,1` después de imprimir `ip intentos`.",
    ],
    starterCode: sh`#!/usr/bin/env bash
set -euo pipefail

IFS= read -r umbral || true
grep 'Failed password' | awk '{ print $11 }'
`,
    solution: sh`#!/usr/bin/env bash
set -euo pipefail

IFS= read -r umbral || true

awk -v u="\${umbral:-1}" '
  / sshd\[[0-9]+\]: Failed password for / {
    for (i = NF; i > 1; i--) if ($i == "port") { c[$(i - 1)]++; break }
  }
  END { for (ip in c) if (c[ip] >= u + 0) print ip, c[ip] }
' | LC_ALL=C sort -k2,2nr -k1,1 | awk '{ print; n++ } END { if (!n) print "sin ataques" }'
`,
    tests: [
      {
        name: "ejemplo",
        input:
          "2\nDec 15 10:01:02 web1 sshd[811]: Failed password for root from 203.0.113.7 port 50122 ssh2\nDec 15 10:01:05 web1 sshd[811]: Failed password for invalid user admin from 203.0.113.7 port 50130 ssh2\nDec 15 10:01:09 web1 sshd[812]: Failed password for root from 192.0.2.50 port 3311 ssh2\n",
        expected: "203.0.113.7 2\n",
      },
      {
        name: "nadie llega al umbral",
        input: "5\nDec 15 10:01:02 web1 sshd[811]: Failed password for root from 203.0.113.7 port 50122 ssh2\n",
        expected: "sin ataques\n",
      },
    ],
    hiddenTests: [
      {
        name: "usuario llamado from",
        input:
          "1\nDec 15 11:00:00 web1 sshd[9]: Failed password for invalid user from from 198.51.100.23 port 2222 ssh2\nDec 15 11:00:01 web1 sshd[9]: Failed password for invalid user port from 198.51.100.23 port 2223 ssh2\n",
        expected: "198.51.100.23 2\n",
      },
      {
        name: "ignora logins correctos y otros servicios",
        input:
          "1\nDec 15 12:00:00 web1 sshd[5]: Accepted password for ana from 10.0.0.5 port 1 ssh2\nDec 15 12:00:01 web1 sudo[7]: Failed password for ana from 10.0.0.6 port 1 ssh2\nDec 15 12:00:02 web1 sshd[5]: Failed password for ana from 10.0.0.7 port 1 ssh2\n",
        expected: "10.0.0.7 1\n",
      },
      {
        name: "empates en orden C e IPv6",
        input:
          "1\nDec 15 1:00:00 h sshd[1]: Failed password for a from 9.9.9.9 port 1 ssh2\nDec 15 1:00:00 h sshd[1]: Failed password for a from 10.0.0.1 port 1 ssh2\nDec 15 1:00:00 h sshd[1]: Failed password for a from 2001:db8::1 port 1 ssh2\nDec 15 1:00:00 h sshd[1]: Failed password for a from 2001:db8::1 port 2 ssh2\n",
        expected: "2001:db8::1 2\n10.0.0.1 1\n9.9.9.9 1\n",
      },
      {
        name: "conteos de varias cifras",
        input:
          "3\n" +
          Array.from({ length: 12 }, (_, i) => `Dec 15 2:00:${String(i).padStart(2, "0")} h sshd[2]: Failed password for root from 192.0.2.1 port ${1000 + i} ssh2\n`).join("") +
          Array.from({ length: 3 }, () => "Dec 15 2:01:00 h sshd[3]: Failed password for root from 192.0.2.2 port 5 ssh2\n").join(""),
        expected: "192.0.2.1 12\n192.0.2.2 3\n",
      },
      { name: "sin logs", input: "1\n", expected: "sin ataques\n" },
    ],
  },

  // ── 3) Reporte de disco a partir de du ──
  {
    id: "linux-reporte-uso-disco",
    skillId: "linux",
    kind: "io",
    language: "bash",
    title: "Reporte legible de uso de disco a partir de du",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae un entero `N`. Las siguientes tienen el formato de `du -k`: tamaño en KiB, un **tabulador** y la ruta (que puede contener espacios). Imprime las `N` entradas más grandes como `<tamaño> <ruta>`, de mayor a menor y, a igualdad de tamaño, por ruta en orden `LC_ALL=C`. El tamaño se muestra en base 1024: menos de 1024 KiB como entero con sufijo `K` (`512K`); menos de 1024 MiB con un decimal y sufijo `M` (`1.5M`); el resto con un decimal y sufijo `G` (`2.0G`).",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
2
512	/var/log
1536	/var/lib/docker
2097152	/home
Salida:
2.0G /home
1.5M /var/lib/docker`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "En la vida real obtendrías esta entrada con `du -k --max-depth=1 /var | sort -rn`. Ordenar con `-h` también existe, pero ordenar los KiB crudos con `-n` es más predecible.",
      },
    ],
    hints: [
      "Usa `awk -F'\\t'` para que las rutas con espacios queden enteras en `$2`.",
      "No cortes con `head` dentro de un pipeline con `pipefail`: filtra con `NR <= n` en awk.",
    ],
    starterCode: sh`#!/usr/bin/env bash
set -euo pipefail

IFS= read -r n || true
# tu código aquí
cat
`,
    solution: sh`#!/usr/bin/env bash
set -euo pipefail

IFS= read -r n || true

LC_ALL=C sort -t $'\t' -k1,1nr -k2,2 | awk -F'\t' -v n="\${n:-0}" '
  NF >= 2 && NR <= n {
    kb = $1 + 0
    if (kb < 1024) s = sprintf("%dK", kb)
    else if (kb < 1048576) s = sprintf("%.1fM", kb / 1024)
    else s = sprintf("%.1fG", kb / 1048576)
    print s, $2
  }
'
`,
    tests: [
      { name: "ejemplo", input: "2\n512\t/var/log\n1536\t/var/lib/docker\n2097152\t/home\n", expected: "2.0G /home\n1.5M /var/lib/docker\n" },
      { name: "todas en K", input: "5\n4\t/etc/ssh\n1023\t/etc\n", expected: "1023K /etc\n4K /etc/ssh\n" },
    ],
    hiddenTests: [
      { name: "rutas con espacios", input: "1\n3072\t/srv/mis fotos\n10\t/srv/x\n", expected: "3.0M /srv/mis fotos\n" },
      { name: "límites de unidad", input: "3\n1024\t/a\n1048576\t/b\n1048575\t/c\n", expected: "1.0G /b\n1024.0M /c\n1.0M /a\n" },
      { name: "empates por ruta", input: "3\n100\t/z\n100\t/a\n100\t/m\n", expected: "100K /a\n100K /m\n100K /z\n" },
      { name: "N cero", input: "0\n100\t/z\n", expected: "" },
      { name: "teras", input: "1\n5368709120\t/datos\n", expected: "5120.0G /datos\n" },
    ],
  },

  // ── 4) ps aux por usuario ──
  {
    id: "linux-procesos-por-usuario",
    skillId: "linux",
    kind: "io",
    language: "bash",
    title: "Resumir ps aux por usuario y detectar zombis",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Recibes la salida de `ps aux`: una cabecera y luego columnas `USER PID %CPU %MEM VSZ RSS TTY STAT START TIME COMMAND` (el comando puede tener espacios). Por cada usuario imprime `<usuario> <procesos> <cpu> <rss_mib> <zombis>`: número de procesos, suma de `%CPU` con un decimal, suma de `RSS` (que viene en KiB) convertida a MiB con un decimal y cantidad de procesos cuyo `STAT` empieza por `Z`. Ordena por CPU descendente y, a igualdad, por usuario (`LC_ALL=C`). Si no hay procesos, imprime `sin procesos`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
root           1  0.1  0.3 167000 12288 ?        Ss   09:00   0:02 /sbin/init
postgres     900  2.5  4.0 400000 81920 ?        Ss   09:01   1:10 postgres: writer
root         950  0.4  0.1  20000  4096 ?        S    09:01   0:00 sshd: ana [priv]
Salida:
postgres 1 2.5 80.0 0
root 2 0.5 16.0 0`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Un zombi (`Z`) ya terminó pero su padre no ha recogido su estado con `wait()`. No consume CPU ni memoria; lo que se agota es la tabla de PIDs. Se resuelve arreglando o reiniciando al padre, no con `kill -9` al zombi.",
      },
    ],
    hints: [
      "Salta la cabecera con `NR == 1 { next }` y usa solo los campos 1 a 8: el comando no importa.",
      "Ordena con `LC_ALL=C sort -k3,3nr -k1,1`. En un locale como `es_ES`, `sort -n` espera coma decimal.",
    ],
    starterCode: sh`#!/usr/bin/env bash
set -euo pipefail

awk 'NR > 1 { print $1 }' | sort | uniq -c
`,
    solution: sh`#!/usr/bin/env bash
set -euo pipefail

awk '
  NR == 1 && $1 == "USER" { next }
  NF >= 11 {
    u = $1
    n[u]++
    cpu[u] += $3
    rss[u] += $6
    if ($8 ~ /^Z/) z[u]++
    total++
  }
  END {
    if (!total) { print "sin procesos"; exit }
    for (u in n) printf "%s %d %.1f %.1f %d\n", u, n[u], cpu[u], rss[u] / 1024, z[u] + 0
  }
' | LC_ALL=C sort -k3,3nr -k1,1
`,
    tests: [
      {
        name: "ejemplo",
        input:
          "USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND\nroot           1  0.1  0.3 167000 12288 ?        Ss   09:00   0:02 /sbin/init\npostgres     900  2.5  4.0 400000 81920 ?        Ss   09:01   1:10 postgres: writer\nroot         950  0.4  0.1  20000  4096 ?        S    09:01   0:00 sshd: ana [priv]\n",
        expected: "postgres 1 2.5 80.0 0\nroot 2 0.5 16.0 0\n",
      },
      {
        name: "zombis",
        input:
          "USER PID %CPU %MEM VSZ RSS TTY STAT START TIME COMMAND\napp 10 0.0 0.0 0 0 ? Z 10:00 0:00 [worker] <defunct>\napp 11 1.0 1.0 5000 2048 ? Sl 10:00 0:01 node server.js\n",
        expected: "app 2 1.0 2.0 1\n",
      },
    ],
    hiddenTests: [
      { name: "solo cabecera", input: "USER PID %CPU %MEM VSZ RSS TTY STAT START TIME COMMAND\n", expected: "sin procesos\n" },
      {
        name: "empate de CPU y orden por usuario",
        input:
          "USER PID %CPU %MEM VSZ RSS TTY STAT START TIME COMMAND\nzoe 1 3.0 0.0 0 1024 pts/0 R+ 10:00 0:00 yes\nana 2 3.0 0.0 0 1024 pts/1 R+ 10:00 0:00 yes\nbob 3 12.3 0.0 0 0 ? S 10:00 0:00 make -j8\n",
        expected: "bob 1 12.3 0.0 0\nana 1 3.0 1.0 0\nzoe 1 3.0 1.0 0\n",
      },
      {
        name: "CPU por encima de 100 (multinúcleo)",
        input:
          "USER PID %CPU %MEM VSZ RSS TTY STAT START TIME COMMAND\njava 7 250.0 30.0 9000000 4194304 ? Sl 08:00 99:00 java -Xmx8g -jar app.jar\njava 8 99.9 1.0 100 512 ? Rl 08:00 1:00 java -jar otra.jar\nroot 1 0.0 0.1 100 3000 ? Ss 08:00 0:00 /sbin/init\n",
        expected: "java 2 349.9 4096.5 0\nroot 1 0.0 2.9 0\n",
      },
      {
        name: "nombres truncados y varios zombis",
        input:
          "USER PID %CPU %MEM VSZ RSS TTY STAT START TIME COMMAND\nsystemd+ 500 0.2 0.1 1 2048 ? Ssl 07:00 0:00 /lib/systemd/systemd-resolved\nsystemd+ 501 0.0 0.0 0 0 ? Z 07:00 0:00 [x] <defunct>\nsystemd+ 502 0.0 0.0 0 0 ? Z 07:00 0:00 [y] <defunct>\n",
        expected: "systemd+ 3 0.2 2.0 2\n",
      },
    ],
  },

  // ── 5) Unidad de systemd ──
  {
    id: "linux-unidad-systemd-endurecida",
    skillId: "linux",
    kind: "config",
    language: "text",
    title: "Escribir una unidad de systemd para un servicio",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Escribe el archivo `/etc/systemd/system/inventario.service` para un servicio HTTP cuyo binario está en `/opt/inventario/bin/inventario` y que se lanza con `--port 8080`. Requisitos:",
      },
      {
        type: "list",
        items: [
          "Sección `[Unit]` con `Description=` y que arranque **después de que la red esté lista** (`After=` y `Wants=` sobre `network-online.target`).",
          "Sección `[Service]` con `ExecStart=` usando la **ruta absoluta**, que corra como el usuario sin privilegios `inventario` y que se reinicie solo si falla (`Restart=on-failure`).",
          "Endurecimiento mínimo: `NoNewPrivileges=yes` y `PrivateTmp=yes`.",
          "Sección `[Install]` para que `systemctl enable` lo arranque en el arranque normal multiusuario.",
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "Tras guardarlo: `sudo systemctl daemon-reload && sudo systemctl enable --now inventario` y revisa con `systemctl status inventario` y `journalctl -u inventario -f`.",
      },
    ],
    hints: [
      "`After=` solo ordena; `Wants=` es lo que hace que la unidad objetivo se active.",
      "El destino habitual de `WantedBy=` para servicios de servidor es `multi-user.target`.",
    ],
    starterCode: `[Unit]
Description=Servicio de inventario

[Service]
ExecStart=inventario --port 8080
User=root
`,
    solution: `[Unit]
Description=Servicio de inventario (API HTTP)
Wants=network-online.target
After=network-online.target

[Service]
Type=simple
User=inventario
Group=inventario
ExecStart=/opt/inventario/bin/inventario --port 8080
Restart=on-failure
RestartSec=5
NoNewPrivileges=yes
PrivateTmp=yes
ProtectSystem=full

[Install]
WantedBy=multi-user.target
`,
    checks: [
      {
        name: "ExecStart con ruta absoluta en [Service]",
        test: (ctx) => {
          const v = val(ctx, "Service", "ExecStart");
          if (!v) return "Falta `ExecStart=` dentro de la sección `[Service]`.";
          const bin = v.replace(/^[-@:+!]+/, "").split(/\s+/)[0] ?? "";
          if (bin !== "/opt/inventario/bin/inventario") return "`ExecStart=` debe empezar con la ruta absoluta `/opt/inventario/bin/inventario`.";
          return /--port[ =]8080\b/.test(v) ? true : "Pasa el argumento `--port 8080` en `ExecStart=`.";
        },
      },
      {
        name: "usuario sin privilegios y reinicio ante fallos",
        test: (ctx) => {
          const u = val(ctx, "Service", "User");
          if (u !== "inventario") return "Agrega `User=inventario` en `[Service]` (nunca `root`).";
          return val(ctx, "Service", "Restart") === "on-failure" ? true : "Agrega `Restart=on-failure` en `[Service]`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "Description en [Unit]",
        test: (ctx) => ((val(ctx, "Unit", "Description") ?? "").length > 0 ? true : "Agrega `Description=` en la sección `[Unit]`."),
      },
      {
        name: "espera a la red (After + Wants)",
        test: (ctx) => {
          const after = vals(ctx, "Unit", "After").includes("network-online.target");
          const wants = vals(ctx, "Unit", "Wants").includes("network-online.target") || vals(ctx, "Unit", "Requires").includes("network-online.target");
          if (!after) return "Agrega `After=network-online.target` en `[Unit]` para ordenar el arranque.";
          return wants ? true : "`After=` solo ordena: agrega también `Wants=network-online.target` en `[Unit]`.";
        },
      },
      {
        name: "endurecimiento básico",
        test: (ctx) => {
          if (!yes(val(ctx, "Service", "NoNewPrivileges"))) return "Agrega `NoNewPrivileges=yes` en `[Service]`.";
          return yes(val(ctx, "Service", "PrivateTmp")) ? true : "Agrega `PrivateTmp=yes` en `[Service]`.";
        },
      },
      {
        name: "instalable con systemctl enable",
        test: (ctx) =>
          vals(ctx, "Install", "WantedBy").includes("multi-user.target")
            ? true
            : "Agrega una sección `[Install]` con `WantedBy=multi-user.target`.",
      },
    ],
  },

  // ── 6) Permisos de un directorio compartido ──
  {
    id: "linux-directorio-compartido-permisos",
    skillId: "linux",
    kind: "config",
    language: "text",
    title: "Permisos correctos para un directorio de despliegue compartido",
    difficulty: 3,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Escribe, uno por línea y en el orden en que los ejecutarías, los comandos para preparar `/srv/app` (ya existe) para que los desarrolladores `ana` y `luis` desplieguen juntos. Puedes anteponer `sudo`. Requisitos:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Crear el grupo `deploy`.",
          "Añadir `ana` y `luis` a `deploy` **sin quitarles sus otros grupos**.",
          "Hacer que todo `/srv/app` pertenezca al usuario `root` y al grupo `deploy`, de forma recursiva.",
          "Dar a `/srv/app` el modo octal que permita todo al dueño y al grupo, nada a los demás, y que los archivos nuevos **hereden el grupo** del directorio.",
          "Dejar `/srv/app/.env` legible y escribible por el dueño, solo legible por el grupo y sin acceso para los demás (modo octal).",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "`usermod -G deploy ana` sin `-a` **reemplaza** todos los grupos suplementarios de `ana` (puede quitarle `sudo`). Y `chmod 777` nunca es la respuesta.",
      },
    ],
    hints: [
      "El bit setgid en un directorio se expresa con un 2 delante del modo octal: `2xxx`.",
      "Para añadir a un grupo sin reemplazar: `usermod -aG grupo usuario` o `gpasswd -a usuario grupo`.",
    ],
    starterCode: `# Escribe un comando por línea
groupadd deploy
chmod -R 777 /srv/app
`,
    solution: `sudo groupadd deploy
sudo usermod -aG deploy ana
sudo usermod -aG deploy luis
sudo chown -R root:deploy /srv/app
sudo chmod 2770 /srv/app
sudo chmod 640 /srv/app/.env
`,
    checks: [
      {
        name: "crea el grupo deploy",
        test: (ctx) =>
          cmds(ctx).some((c) => (c[0] === "groupadd" || c[0] === "addgroup") && c[c.length - 1] === "deploy")
            ? true
            : "Crea el grupo con `groupadd deploy`.",
      },
      {
        name: ".env con modo 640",
        test: (ctx) =>
          cmds(ctx).some((c) => chmodOn(c, "/srv/app/.env", (m) => /^0?640$/.test(m)))
            ? true
            : "Usa `chmod 640 /srv/app/.env`: lectura/escritura para el dueño, lectura para el grupo, nada para otros.",
      },
    ],
    hiddenChecks: [
      {
        name: "añade a ana y luis sin quitar grupos",
        test: (ctx) => {
          const cs = cmds(ctx);
          if (cs.some((c) => c[0] === "usermod" && c.some((t) => /^-\w*G$/.test(t) || t === "--groups") && !c.some((t) => /^-\w*a/.test(t) || t === "--append")))
            return "`usermod -G` sin `-a` reemplaza los grupos del usuario: usa `usermod -aG deploy <usuario>`.";
          for (const u of ["ana", "luis"]) if (!cs.some((c) => addsToGroup(c, u, "deploy"))) return `Añade a \`${u}\` con \`usermod -aG deploy ${u}\`.`;
          return true;
        },
      },
      {
        name: "dueño root y grupo deploy recursivo",
        test: (ctx) =>
          cmds(ctx).some((c) => c[0] === "chown" && (c.includes("-R") || c.includes("--recursive")) && c.includes("root:deploy") && c.some((t) => t.replace(/\/+$/, "") === "/srv/app"))
            ? true
            : "Usa `chown -R root:deploy /srv/app`.",
      },
      {
        name: "setgid y 770 en el directorio",
        test: (ctx) =>
          cmds(ctx).some((c) => !c.includes("-R") && chmodOn(c, "/srv/app", (m) => /^0?2770$/.test(m)))
            ? true
            : "Aplica `chmod 2770 /srv/app` (sin -R): rwx para dueño y grupo, nada para otros y setgid para heredar el grupo.",
      },
      {
        name: "sin permisos peligrosos",
        test: (ctx) =>
          cmds(ctx).some((c) => c[0] === "chmod" && c.some((t) => /^0?[0-7]?[0-7][0-7][2367]$/.test(t) || /(^|,)(o|a)?\+[rwx]*w/.test(t) || /^[0-7]*777$/.test(t)))
            ? "Hay un `chmod` que da escritura a todos (p.ej. 777 u o+w): elimínalo."
            : true,
      },
      {
        name: "orden lógico",
        test: (ctx) => {
          const cs = cmds(ctx);
          const g = cs.findIndex((c) => c[0] === "groupadd" || c[0] === "addgroup");
          const ch = cs.findIndex((c) => c[0] === "chown");
          const add = cs.findIndex((c) => addsToGroup(c, "ana", "deploy") || addsToGroup(c, "luis", "deploy"));
          if (g < 0) return "Falta crear el grupo.";
          return (ch < 0 || g < ch) && (add < 0 || g < add) ? true : "Crea el grupo antes de usarlo en `usermod` o `chown`.";
        },
      },
    ],
  },
];

export default exercises;
