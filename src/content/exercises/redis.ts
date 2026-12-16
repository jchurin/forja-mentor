import type { Exercise } from "../exercise-types";

/** Busca la primera línea cuyo comando (primer token) coincide, sin distinguir mayúsculas. */
const cmdLines = (lines: string[], cmd: string) =>
  lines.filter((l) => l.split(/\s+/)[0]?.toUpperCase() === cmd.toUpperCase());
const tokens = (l: string) => l.replace(/["']/g, "").split(/\s+/);

const exercises: Exercise[] = [
  // ── 1) Comandos: sesión de usuario ──
  {
    id: "redis-comandos-sesion-de-usuario",
    skillId: "redis",
    kind: "config",
    language: "text",
    title: "Guardar una sesión de usuario con expiración",
    difficulty: 1,
    minutes: 10,
    prompt: [
      {
        type: "p",
        text: "Escribe los comandos de Redis (uno por línea, como en `redis-cli`) para registrar el inicio de sesión de un usuario:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Guarda la sesión en el **hash** `session:9f2c` con los campos `user_id` = `42` y `role` = `admin`.",
          "Haz que la sesión expire en **1800 segundos**.",
          "Añade el usuario `42` al **set** `online:users`.",
          "Incrementa de forma atómica el contador `stats:logins`.",
        ],
      },
      {
        type: "code",
        lang: "text",
        code: `# Ejemplo de formato (no es la solución):
SET clave valor
GET clave`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Las líneas que empiezan por `#` se ignoran. Usa `HSET` (acepta varios pares campo-valor); `HMSET` está obsoleto.",
      },
    ],
    hints: [
      "`HSET session:9f2c user_id 42 role admin` crea el hash en un solo comando.",
      "La expiración se pone después de crear la clave: `EXPIRE` sobre una clave inexistente no hace nada.",
    ],
    starterCode: `# Escribe aquí tus comandos
SET session:9f2c "user_id=42"
`,
    solution: `HSET session:9f2c user_id 42 role admin
EXPIRE session:9f2c 1800
SADD online:users 42
INCR stats:logins
`,
    checks: [
      {
        name: "crea el hash de sesión con ambos campos",
        test: ({ lines }) => {
          const hs = cmdLines(lines, "HSET").map(tokens).filter((t) => t[1] === "session:9f2c");
          const pairs: Record<string, string> = {};
          for (const t of hs) for (let i = 2; i + 1 < t.length; i += 2) pairs[t[i]!] = t[i + 1]!;
          if (!hs.length) return "Usa `HSET session:9f2c ...` para crear la sesión como hash";
          return pairs.user_id === "42" && pairs.role === "admin"
            ? true
            : "El hash debe tener `user_id` = 42 y `role` = admin";
        },
      },
      {
        name: "la sesión expira en 1800 segundos",
        test: ({ lines }) =>
          lines.some((l) => /^EXPIRE\s+session:9f2c\s+1800\b/i.test(l) || /^PEXPIRE\s+session:9f2c\s+1800000\b/i.test(l))
            ? true
            : "Añade `EXPIRE session:9f2c 1800`",
      },
    ],
    hiddenChecks: [
      {
        name: "agrega el usuario al set de conectados",
        test: ({ lines }) =>
          lines.some((l) => /^SADD\s+online:users\s+(.+\s)?["']?42["']?(\s|$)/i.test(l)) || "Usa `SADD online:users 42`",
      },
      {
        name: "incrementa el contador de logins de forma atómica",
        test: ({ lines }) =>
          lines.some((l) => /^(INCR\s+stats:logins\s*$|INCRBY\s+stats:logins\s+1\s*$)/i.test(l)) ||
          "Usa `INCR stats:logins`, no `GET` + `SET`",
      },
      {
        name: "la expiración se aplica después de crear el hash",
        test: ({ lines }) => {
          const h = lines.findIndex((l) => /^HSET\s+session:9f2c\b/i.test(l));
          const e = lines.findIndex((l) => /^P?EXPIRE\s+session:9f2c\b/i.test(l));
          return h >= 0 && e > h ? true : "Ejecuta `EXPIRE` después de `HSET`: sobre una clave inexistente no tiene efecto";
        },
      },
      {
        name: "no usa comandos obsoletos ni lecturas no atómicas",
        test: ({ lines }) => {
          if (cmdLines(lines, "HMSET").length) return "`HMSET` está obsoleto: usa `HSET` con varios pares";
          if (lines.some((l) => /^SET\s+stats:logins\b/i.test(l))) return "No sobrescribas el contador con `SET`; usa `INCR`";
          if (cmdLines(lines, "KEYS").length) return "No uses `KEYS` en producción";
          return true;
        },
      },
    ],
  },

  // ── 2) Rate limiter de ventana deslizante ──
  {
    id: "redis-rate-limiter-ventana-deslizante",
    skillId: "redis",
    kind: "function",
    language: "javascript",
    title: "Rate limiter de ventana deslizante",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Implementa en JavaScript la lógica del rate limiter de ventana deslizante que en Redis harías con un sorted set (`ZREMRANGEBYSCORE` + `ZCARD` + `ZADD` dentro de un script Lua).",
      },
      {
        type: "p",
        text: "`createLimiter(limit, windowMs)` devuelve un objeto con el método `allow(clientId, now)`, donde `now` es un timestamp en milisegundos (nunca decreciente). Para cada cliente, por separado:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Descarta las peticiones registradas con timestamp `<= now - windowMs` (equivale a `ZREMRANGEBYSCORE clave -inf now-window`).",
          "Si quedan `limit` o más peticiones, devuelve `false` **sin registrar** la petición rechazada.",
          "Si no, registra `now` y devuelve `true`. Puede haber varias peticiones con el mismo `now`.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `const rl = createLimiter(2, 1000);
rl.allow("a", 0);     // true
rl.allow("a", 500);   // true
rl.allow("a", 900);   // false (2 en la ventana)
rl.allow("a", 1000);  // true  (la de t=0 ya salió: 0 <= 1000-1000)
rl.allow("b", 900);   // true  (otro cliente)`,
      },
      {
        type: "callout",
        tone: "info",
        text: "No registrar las peticiones rechazadas evita que un cliente que reintenta en bucle quede bloqueado indefinidamente, que es lo que hace el script Lua de la lección.",
      },
    ],
    hints: [
      "Un `Map` de clientId a array de timestamps funciona; como `now` no decrece, el array queda ordenado.",
      "Para descartar, avanza desde el principio mientras `ts[0] <= now - windowMs`.",
    ],
    starterCode: `function createLimiter(limit, windowMs) {
  return {
    allow(clientId, now) {
      // tu código aquí
      return true;
    },
  };
}
`,
    solution: `function createLimiter(limit, windowMs) {
  const logs = new Map();
  return {
    allow(clientId, now) {
      let log = logs.get(clientId);
      if (!log) { log = []; logs.set(clientId, log); }
      const cutoff = now - windowMs;
      let i = 0;
      while (i < log.length && log[i] <= cutoff) i++;
      if (i > 0) log.splice(0, i);
      if (log.length >= limit) return false;
      log.push(now);
      return true;
    },
  };
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `(() => { const rl = createLimiter(2, 1000); return [rl.allow("a",0), rl.allow("a",500), rl.allow("a",900), rl.allow("a",1000), rl.allow("b",900)]; })()`,
        expected: [true, true, false, true, true],
      },
      {
        name: "límite de 3 en ráfaga",
        call: `(() => { const rl = createLimiter(3, 100); return [0,1,2,3,4].map((t) => rl.allow("x", t)); })()`,
        expected: [true, true, true, false, false],
      },
    ],
    hiddenTests: [
      {
        name: "las rechazadas no cuentan",
        call: `(() => { const rl = createLimiter(1, 1000); const r = [rl.allow("a",0)]; for (let t = 100; t < 1000; t += 100) r.push(rl.allow("a", t)); r.push(rl.allow("a", 1000)); return r; })()`,
        expected: [true, false, false, false, false, false, false, false, false, false, true],
      },
      {
        name: "mismo timestamp repetido",
        call: `(() => { const rl = createLimiter(2, 50); return [rl.allow("k",10), rl.allow("k",10), rl.allow("k",10), rl.allow("k",59), rl.allow("k",60)]; })()`,
        expected: [true, true, false, false, true],
      },
      {
        name: "clientes independientes",
        call: `(() => { const rl = createLimiter(1, 1000); return ["a","b","c","a","b"].map((c, i) => rl.allow(c, i)); })()`,
        expected: [true, true, true, false, false],
      },
      {
        name: "límite cero rechaza todo",
        call: `(() => { const rl = createLimiter(0, 1000); return [rl.allow("a",0), rl.allow("a",5000)]; })()`,
        expected: [false, false],
      },
      {
        name: "ventana deslizante, no fija",
        call: `(() => { const rl = createLimiter(2, 1000); return [rl.allow("u",900), rl.allow("u",950), rl.allow("u",1000), rl.allow("u",1899), rl.allow("u",1900), rl.allow("u",1950)]; })()`,
        expected: [true, true, false, false, true, true],
      },
    ],
  },

  // ── 3) Leaderboard con semántica de sorted set ──
  {
    id: "redis-leaderboard-sorted-set",
    skillId: "redis",
    kind: "function",
    language: "javascript",
    title: "Leaderboard con semántica de sorted set",
    difficulty: 2,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Implementa la clase `Leaderboard`, que imita un sorted set de Redis. Debe ordenar por **score ascendente** y, ante empates, por **miembro en orden lexicográfico** (comparación de strings de JavaScript), exactamente como Redis.",
      },
      {
        type: "list",
        items: [
          "`zadd(member, score)` → `1` si el miembro es nuevo, `0` si ya existía (en ese caso actualiza su score). Igual que `ZADD`.",
          "`zincrby(member, delta)` → nuevo score (si no existía, parte de 0). Igual que `ZINCRBY`.",
          "`zscore(member)` → score o `null`.",
          "`zrevrank(member)` → posición 0-based en orden **descendente** o `null`. En orden descendente, los empates van en orden lexicográfico **inverso** (como `ZREVRANK`).",
          "`top(n)` → los `n` primeros en orden descendente como `[[member, score], ...]` (como `ZRANGE key 0 n-1 REV WITHSCORES`).",
          "`rangeByScore(min, max)` → miembros con `min <= score <= max` en orden ascendente (como `ZRANGE key min max BYSCORE`).",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `const lb = new Leaderboard();
lb.zadd("ana", 100); lb.zadd("beto", 80); lb.zadd("caro", 100);
lb.top(2);            // [["caro",100],["ana",100]]
lb.zrevrank("beto");  // 2
lb.zincrby("beto", 30); // 110
lb.rangeByScore(90, 105); // ["ana","caro"]`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para este ejercicio basta ordenar al consultar. Redis usa una skiplist para que inserciones y rangos sean O(log N); si quieres un reto extra, mantén un array ordenado con búsqueda binaria.",
      },
    ],
    hints: [
      "Guarda los scores en un `Map` y construye el orden con un comparador: primero por score, luego `a < b ? -1 : a > b ? 1 : 0`.",
      "El orden descendente es exactamente el ascendente invertido.",
    ],
    starterCode: `class Leaderboard {
  constructor() {
    this.scores = new Map();
  }
  zadd(member, score) {
    this.scores.set(member, score);
    return 1;
  }
  zincrby(member, delta) {}
  zscore(member) {}
  zrevrank(member) {}
  top(n) { return []; }
  rangeByScore(min, max) { return []; }
}
`,
    solution: `class Leaderboard {
  constructor() {
    this.scores = new Map();
  }
  zadd(member, score) {
    const isNew = !this.scores.has(member);
    this.scores.set(member, score);
    return isNew ? 1 : 0;
  }
  zincrby(member, delta) {
    const next = (this.scores.get(member) ?? 0) + delta;
    this.scores.set(member, next);
    return next;
  }
  zscore(member) {
    return this.scores.has(member) ? this.scores.get(member) : null;
  }
  #ascending() {
    return [...this.scores.entries()].sort(([ma, sa], [mb, sb]) =>
      sa !== sb ? sa - sb : ma < mb ? -1 : ma > mb ? 1 : 0
    );
  }
  zrevrank(member) {
    if (!this.scores.has(member)) return null;
    const desc = this.#ascending().reverse();
    return desc.findIndex(([m]) => m === member);
  }
  top(n) {
    if (n <= 0) return [];
    return this.#ascending().reverse().slice(0, n);
  }
  rangeByScore(min, max) {
    return this.#ascending()
      .filter(([, s]) => s >= min && s <= max)
      .map(([m]) => m);
  }
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `(() => { const lb = new Leaderboard(); lb.zadd("ana",100); lb.zadd("beto",80); lb.zadd("caro",100); const a = lb.top(2); const b = lb.zrevrank("beto"); const c = lb.zincrby("beto",30); return [a, b, c, lb.rangeByScore(90,105)]; })()`,
        expected: [[["caro", 100], ["ana", 100]], 2, 110, ["ana", "caro"]],
      },
      {
        name: "zadd devuelve 1 o 0",
        call: `(() => { const lb = new Leaderboard(); return [lb.zadd("x",1), lb.zadd("x",5), lb.zscore("x"), lb.zscore("nadie")]; })()`,
        expected: [1, 0, 5, null],
      },
    ],
    hiddenTests: [
      {
        name: "zincrby sobre miembro inexistente",
        call: `(() => { const lb = new Leaderboard(); return [lb.zincrby("n", 7), lb.zincrby("n", -10), lb.zrevrank("n")]; })()`,
        expected: [7, -3, 0],
      },
      {
        name: "empates con orden lexicográfico",
        call: `(() => { const lb = new Leaderboard(); for (const m of ["d","b","a","c"]) lb.zadd(m, 1); return [lb.top(10), lb.rangeByScore(1,1), lb.zrevrank("a")]; })()`,
        expected: [[["d", 1], ["c", 1], ["b", 1], ["a", 1]], ["a", "b", "c", "d"], 3],
      },
      {
        name: "leaderboard vacío y n no positivo",
        call: `(() => { const lb = new Leaderboard(); const r = [lb.top(3), lb.zrevrank("x"), lb.rangeByScore(-Infinity, Infinity)]; lb.zadd("a", 1); r.push(lb.top(0)); return r; })()`,
        expected: [[], null, [], []],
      },
      {
        name: "scores negativos y decimales",
        call: `(() => { const lb = new Leaderboard(); lb.zadd("a",-1.5); lb.zadd("b",2.25); lb.zadd("c",0); return [lb.rangeByScore(-2, 0), lb.top(1)]; })()`,
        expected: [["a", "c"], [["b", 2.25]]],
      },
      {
        name: "muchos jugadores",
        call: `(() => { const lb = new Leaderboard(); for (let i = 0; i < 500; i++) lb.zadd("p" + i, i % 50); return [lb.top(3), lb.zrevrank("p49"), lb.rangeByScore(10, 10).length]; })()`,
        expected: [[["p99", 49], ["p499", 49], ["p49", 49]], 2, 10],
      },
    ],
  },

  // ── 4) Comandos: cola con streams y consumer groups ──
  {
    id: "redis-comandos-streams-consumer-group",
    skillId: "redis",
    kind: "config",
    language: "text",
    title: "Cola de trabajos con streams y consumer groups",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "Escribe, en orden y uno por línea, los comandos que montan una cola fiable de envío de emails sobre el stream `jobs:email`:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Crea el consumer group `mailers` sobre `jobs:email`, empezando por los mensajes **nuevos** y creando el stream si no existe.",
          "Añade un trabajo con id autogenerado y los campos `to` = `ana@example.com` y `template` = `welcome`, manteniendo el stream acotado a **aproximadamente 10000** entradas.",
          "Como consumidor `worker-1`, lee hasta **10** mensajes nunca entregados al grupo, bloqueando hasta **5000** ms.",
          "Confirma el mensaje `1765800000000-0` como procesado.",
          "Reclama para `worker-2` hasta 10 mensajes pendientes desde hace más de **60000** ms, empezando por `0-0`.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Sin `MAXLEN ~` el stream crece sin límite; sin `XACK` los mensajes se acumulan en la lista de pendientes.",
      },
    ],
    hints: [
      "`XGROUP CREATE <stream> <grupo> $ MKSTREAM`",
      "`XREADGROUP GROUP <grupo> <consumidor> COUNT n BLOCK ms STREAMS <stream> >`",
    ],
    starterCode: `# Escribe aquí tus comandos
XADD jobs:email * to ana@example.com template welcome
`,
    solution: `XGROUP CREATE jobs:email mailers $ MKSTREAM
XADD jobs:email MAXLEN ~ 10000 * to ana@example.com template welcome
XREADGROUP GROUP mailers worker-1 COUNT 10 BLOCK 5000 STREAMS jobs:email >
XACK jobs:email mailers 1765800000000-0
XAUTOCLAIM jobs:email mailers worker-2 60000 0-0 COUNT 10
`,
    checks: [
      {
        name: "crea el consumer group",
        test: ({ lines }) =>
          lines.some((l) => /^XGROUP\s+CREATE\s+jobs:email\s+mailers\s+\$\s+MKSTREAM\s*$/i.test(l)) ||
          "Usa `XGROUP CREATE jobs:email mailers $ MKSTREAM`",
      },
      {
        name: "añade el trabajo con id autogenerado",
        test: ({ lines }) => {
          const l = lines.find((x) => /^XADD\s+jobs:email\b/i.test(x));
          if (!l) return "Añade el trabajo con `XADD jobs:email ...`";
          if (!/\s\*\s/.test(l)) return "Usa `*` para que Redis genere el id";
          return /\sto\s+["']?ana@example\.com["']?(\s|$)/i.test(l) && /\stemplate\s+["']?welcome["']?(\s|$)/i.test(l)
            ? true
            : "Incluye los campos `to ana@example.com` y `template welcome`";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "acota el stream con MAXLEN aproximado",
        test: ({ lines }) =>
          lines.some((l) => /^XADD\s+jobs:email\s+MAXLEN\s+~\s+10000\s+\*/i.test(l)) ||
          "Acota el stream: `XADD jobs:email MAXLEN ~ 10000 * ...`",
      },
      {
        name: "lee como worker-1 solo mensajes nuevos",
        test: ({ lines }) => {
          const l = lines.find((x) => /^XREADGROUP\b/i.test(x));
          if (!l) return "Lee con `XREADGROUP GROUP mailers worker-1 ...`";
          if (!/^XREADGROUP\s+GROUP\s+mailers\s+worker-1\b/i.test(l)) return "Indica el grupo y el consumidor: `GROUP mailers worker-1`";
          if (!/\sCOUNT\s+10\b/i.test(l)) return "Limita la lectura con `COUNT 10`";
          if (!/\sBLOCK\s+5000\b/i.test(l)) return "Bloquea hasta 5 s con `BLOCK 5000`";
          return /\sSTREAMS\s+jobs:email\s+>\s*$/i.test(l) ? true : "Termina con `STREAMS jobs:email >` para pedir mensajes nuevos";
        },
      },
      {
        name: "confirma el mensaje procesado",
        test: ({ lines }) =>
          lines.some((l) => /^XACK\s+jobs:email\s+mailers\s+1765800000000-0\s*$/i.test(l)) ||
          "Confirma con `XACK jobs:email mailers 1765800000000-0`",
      },
      {
        name: "reclama pendientes antiguos",
        test: ({ lines }) =>
          lines.some((l) => /^XAUTOCLAIM\s+jobs:email\s+mailers\s+worker-2\s+60000\s+0-0(\s+COUNT\s+10)?\s*$/i.test(l)) ||
          "Usa `XAUTOCLAIM jobs:email mailers worker-2 60000 0-0 COUNT 10`",
      },
      {
        name: "el grupo se crea antes de leer",
        test: ({ lines }) => {
          const g = lines.findIndex((l) => /^XGROUP\s+CREATE/i.test(l));
          const r = lines.findIndex((l) => /^XREADGROUP/i.test(l));
          return g >= 0 && r > g ? true : "Crea el grupo antes de leer con `XREADGROUP`";
        },
      },
    ],
  },

  // ── 5) Caché LRU con TTL ──
  {
    id: "redis-cache-lru-con-ttl",
    skillId: "redis",
    kind: "function",
    language: "javascript",
    title: "Caché LRU con expiración (TTL)",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Implementa `LRUCache`, una caché en memoria que combina la política `allkeys-lru` de Redis con expiración por clave. El tiempo se pasa explícitamente (`now`, en ms) para que sea determinista.",
      },
      {
        type: "list",
        items: [
          "`new LRUCache(capacity)`: número máximo de entradas.",
          "`set(key, value, ttlMs, now)`: guarda o reemplaza. Si `ttlMs` es `null` o `undefined`, la entrada no expira. Una entrada con TTL expira cuando `now >= insertadoEn + ttlMs`. Reemplazar cuenta como uso reciente y reinicia el TTL. Si al insertar una clave **nueva** se supera la capacidad: primero elimina **todas** las entradas expiradas y, si aún no cabe, expulsa la **menos usada recientemente**.",
          "`get(key, now)`: devuelve el valor o `null`. Si la entrada expiró, la borra y devuelve `null`. Un acierto la marca como usada recientemente.",
          "`keys(now)`: claves no expiradas, de la **más** a la **menos** reciente (no cambia el orden de uso).",
          "Si `capacity <= 0`, `set` no guarda nada.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `const c = new LRUCache(2);
c.set("a", 1, null, 0);
c.set("b", 2, null, 0);
c.get("a", 1);          // 1 → "a" pasa a ser la más reciente
c.set("c", 3, null, 2); // expulsa "b"
c.keys(3);              // ["c", "a"]`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Un `Map` de JavaScript conserva el orden de inserción: borrar y volver a insertar una clave la mueve al final. Así obtienes un LRU en O(1) por operación sin escribir una lista doblemente enlazada.",
      },
    ],
    hints: [
      "Guarda en el `Map` objetos `{ value, expiresAt }` con `expiresAt = Infinity` si no hay TTL.",
      "La clave más antigua de un `Map` es `map.keys().next().value`.",
    ],
    starterCode: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }
  set(key, value, ttlMs, now) {
    this.map.set(key, value);
  }
  get(key, now) {
    return this.map.has(key) ? this.map.get(key) : null;
  }
  keys(now) {
    return [...this.map.keys()];
  }
}
`,
    solution: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }
  #expired(entry, now) {
    return now >= entry.expiresAt;
  }
  set(key, value, ttlMs, now) {
    if (this.capacity <= 0) return;
    const expiresAt = ttlMs == null ? Infinity : now + ttlMs;
    if (this.map.has(key)) {
      this.map.delete(key);
    } else if (this.map.size >= this.capacity) {
      for (const [k, e] of this.map) if (this.#expired(e, now)) this.map.delete(k);
      if (this.map.size >= this.capacity) this.map.delete(this.map.keys().next().value);
    }
    this.map.set(key, { value, expiresAt });
  }
  get(key, now) {
    const entry = this.map.get(key);
    if (!entry) return null;
    if (this.#expired(entry, now)) {
      this.map.delete(key);
      return null;
    }
    this.map.delete(key);
    this.map.set(key, entry);
    return entry.value;
  }
  keys(now) {
    return [...this.map.entries()]
      .filter(([, e]) => !this.#expired(e, now))
      .map(([k]) => k)
      .reverse();
  }
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `(() => { const c = new LRUCache(2); c.set("a",1,null,0); c.set("b",2,null,0); const g = c.get("a",1); c.set("c",3,null,2); return [g, c.get("b",3), c.keys(3)]; })()`,
        expected: [1, null, ["c", "a"]],
      },
      {
        name: "expiración por TTL",
        call: `(() => { const c = new LRUCache(5); c.set("s", "x", 100, 0); return [c.get("s", 99), c.get("s", 100), c.keys(100)]; })()`,
        expected: ["x", null, []],
      },
    ],
    hiddenTests: [
      {
        name: "purga expiradas antes de expulsar por LRU",
        call: `(() => { const c = new LRUCache(2); c.set("viejo","v",null,0); c.set("temp","t",10,1); c.set("nuevo","n",null,50); return c.keys(50); })()`,
        expected: ["nuevo", "viejo"],
      },
      {
        name: "reemplazar reinicia TTL y no expulsa",
        call: `(() => { const c = new LRUCache(2); c.set("a",1,100,0); c.set("b",2,null,0); c.set("a",9,100,90); return [c.get("a",150), c.keys(150), c.get("a",190)]; })()`,
        expected: [9, ["a", "b"], null],
      },
      {
        name: "capacidad cero",
        call: `(() => { const c = new LRUCache(0); c.set("a",1,null,0); return [c.get("a",0), c.keys(0)]; })()`,
        expected: [null, []],
      },
      {
        name: "valores falsy se devuelven tal cual",
        call: `(() => { const c = new LRUCache(3); c.set("z",0,null,0); c.set("f",false,null,0); c.set("e","",null,0); return [c.get("z",1), c.get("f",1), c.get("e",1)]; })()`,
        expected: [0, false, ""],
      },
      {
        name: "muchas inserciones conservan las más recientes",
        call: `(() => { const c = new LRUCache(3); for (let i = 0; i < 100; i++) c.set("k"+i, i, null, i); c.get("k97", 100); return c.keys(100); })()`,
        expected: ["k97", "k99", "k98"],
      },
    ],
  },

  // ── 6) Mini intérprete de comandos ──
  {
    id: "redis-mini-interprete-de-comandos",
    skillId: "redis",
    kind: "function",
    language: "javascript",
    title: "Un mini intérprete de comandos Redis",
    difficulty: 3,
    minutes: 40,
    prompt: [
      {
        type: "p",
        text: "Implementa `runCommands(cmds)`, que recibe un array de comandos (strings con tokens separados por espacios, sin comillas) y devuelve un array con la respuesta de cada uno, imitando Redis. Los nombres de comando no distinguen mayúsculas; las claves y valores sí. El reloj empieza en 0 segundos.",
      },
      {
        type: "list",
        items: [
          "`SET k v` → `\"OK\"` (borra cualquier TTL previo). `SET k v EX s` → `\"OK\"` con expiración en `s` segundos.",
          "`GET k` → el string o `null`.",
          "`DEL k1 k2 ...` → número de claves existentes borradas.",
          "`INCR k` → el nuevo entero (clave inexistente = 0). Si el valor no es un entero, `\"ERR value is not an integer or out of range\"`. Conserva el TTL.",
          "`EXPIRE k s` → `1` si la clave existe, `0` si no. `TTL k` → `-2` si no existe, `-1` sin TTL, o los segundos restantes.",
          "`RPUSH k v1 v2 ...` y `LPUSH k v1 v2 ...` → longitud resultante (`LPUSH a x y` deja `[y, x]`). `LRANGE k start stop` → array (índices inclusivos, negativos desde el final; clave inexistente → `[]`).",
          "`TICK n` → avanza el reloj `n` segundos y responde `\"OK\"`. Una clave expira cuando el reloj llega a su instante de expiración.",
          "Tipo incorrecto (`GET`/`INCR` sobre lista, `RPUSH`/`LPUSH`/`LRANGE` sobre string) → `\"WRONGTYPE Operation against a key holding the wrong kind of value\"`.",
          "Comando desconocido → `\"ERR unknown command\"`.",
        ],
      },
      {
        type: "code",
        lang: "javascript",
        code: `runCommands(["SET a 1 EX 10", "INCR a", "TICK 4", "TTL a", "RPUSH l x y z", "LRANGE l 0 -1", "GET l"]);
// ["OK", 2, "OK", 6, 3, ["x","y","z"], "WRONGTYPE Operation against a key holding the wrong kind of value"]`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Así funciona Redis por dentro a grandes rasgos: un diccionario de claves a objetos con tipo, un diccionario aparte de expiraciones y expiración pasiva al acceder a cada clave.",
      },
    ],
    hints: [
      "Guarda `{ type: \"string\" | \"list\", value }` por clave y un `Map` separado con el instante de expiración.",
      "Escribe una función `lookup(key)` que borre la clave si `now >= expiresAt` antes de devolverla; úsala en todos los comandos.",
      "Para `LRANGE`, normaliza: si el índice es negativo súmale la longitud; recorta `start` a 0 y `stop` a `len-1`.",
    ],
    starterCode: `function runCommands(cmds) {
  const out = [];
  for (const cmd of cmds) {
    const [name, ...args] = cmd.trim().split(/\\s+/);
    // tu código aquí
    out.push("ERR unknown command");
  }
  return out;
}
`,
    solution: `function runCommands(cmds) {
  const WRONGTYPE = "WRONGTYPE Operation against a key holding the wrong kind of value";
  const data = new Map();
  const expires = new Map();
  let now = 0;

  const lookup = (key) => {
    if (expires.has(key) && now >= expires.get(key)) {
      data.delete(key);
      expires.delete(key);
    }
    return data.get(key);
  };
  const remove = (key) => {
    const existed = lookup(key) !== undefined;
    data.delete(key);
    expires.delete(key);
    return existed;
  };

  const handlers = {
    SET([k, v, opt, secs]) {
      data.set(k, { type: "string", value: v });
      expires.delete(k);
      if (opt && opt.toUpperCase() === "EX") expires.set(k, now + Number(secs));
      return "OK";
    },
    GET([k]) {
      const o = lookup(k);
      if (!o) return null;
      return o.type === "string" ? o.value : WRONGTYPE;
    },
    DEL(keys) {
      return keys.filter((k) => remove(k)).length;
    },
    INCR([k]) {
      const o = lookup(k);
      if (o && o.type !== "string") return WRONGTYPE;
      const raw = o ? o.value : "0";
      if (!/^-?\\d+$/.test(raw)) return "ERR value is not an integer or out of range";
      const n = Number(raw) + 1;
      if (o) o.value = String(n);
      else data.set(k, { type: "string", value: String(n) });
      return n;
    },
    EXPIRE([k, secs]) {
      if (!lookup(k)) return 0;
      expires.set(k, now + Number(secs));
      return 1;
    },
    TTL([k]) {
      if (!lookup(k)) return -2;
      return expires.has(k) ? expires.get(k) - now : -1;
    },
    RPUSH([k, ...vals]) { return push(k, vals, false); },
    LPUSH([k, ...vals]) { return push(k, vals, true); },
    LRANGE([k, a, b]) {
      const o = lookup(k);
      if (!o) return [];
      if (o.type !== "list") return WRONGTYPE;
      const len = o.value.length;
      let start = Number(a), stop = Number(b);
      if (start < 0) start += len;
      if (stop < 0) stop += len;
      start = Math.max(start, 0);
      stop = Math.min(stop, len - 1);
      return start > stop ? [] : o.value.slice(start, stop + 1);
    },
    TICK([n]) {
      now += Number(n);
      return "OK";
    },
  };

  function push(k, vals, left) {
    let o = lookup(k);
    if (o && o.type !== "list") return WRONGTYPE;
    if (!o) { o = { type: "list", value: [] }; data.set(k, o); }
    for (const v of vals) left ? o.value.unshift(v) : o.value.push(v);
    return o.value.length;
  }

  return cmds.map((cmd) => {
    const [name = "", ...args] = cmd.trim().split(/\\s+/);
    const h = handlers[name.toUpperCase()];
    return h ? h(args) : "ERR unknown command";
  });
}
`,
    tests: [
      {
        name: "ejemplo del enunciado",
        call: `runCommands(["SET a 1 EX 10", "INCR a", "TICK 4", "TTL a", "RPUSH l x y z", "LRANGE l 0 -1", "GET l"])`,
        expected: ["OK", 2, "OK", 6, 3, ["x", "y", "z"], "WRONGTYPE Operation against a key holding the wrong kind of value"],
      },
      {
        name: "GET, DEL y claves inexistentes",
        call: `runCommands(["GET nada", "SET k v", "GET k", "DEL k nada", "GET k", "TTL k"])`,
        expected: [null, "OK", "v", 1, null, -2],
      },
    ],
    hiddenTests: [
      {
        name: "expiración exacta y SET borra el TTL",
        call: `runCommands(["SET s x EX 5", "TICK 5", "GET s", "SET t y EX 3", "SET t z", "TICK 10", "GET t", "TTL t"])`,
        expected: ["OK", "OK", null, "OK", "OK", "OK", "z", -1],
      },
      {
        name: "INCR con errores y conservando TTL",
        call: `runCommands(["INCR c", "INCR c", "SET n hola", "INCR n", "EXPIRE c 10", "INCR c", "TICK 3", "TTL c", "SET neg -5", "INCR neg", "EXPIRE nada 5"])`,
        expected: [1, 2, "OK", "ERR value is not an integer or out of range", 1, 3, "OK", 7, "OK", -4, 0],
      },
      {
        name: "LPUSH, índices negativos y rangos fuera de límites",
        call: `runCommands(["LPUSH q a b c", "RPUSH q d", "LRANGE q 0 1", "LRANGE q -2 -1", "LRANGE q 2 100", "LRANGE q 5 10", "LRANGE vacia 0 -1", "LRANGE q -100 0"])`,
        expected: [3, 4, ["c", "b"], ["a", "d"], ["a", "d"], [], [], ["c"]],
      },
      {
        name: "WRONGTYPE en listas y strings, comando desconocido",
        call: `runCommands(["SET s v", "RPUSH s x", "LRANGE s 0 -1", "LPUSH l x", "INCR l", "FLY me", "get s"])`,
        expected: ["OK", "WRONGTYPE Operation against a key holding the wrong kind of value", "WRONGTYPE Operation against a key holding the wrong kind of value", 1, "WRONGTYPE Operation against a key holding the wrong kind of value", "ERR unknown command", "v"],
      },
      {
        name: "lista expirada se recrea y DEL de varias claves",
        call: `runCommands(["RPUSH l a", "EXPIRE l 2", "TICK 2", "RPUSH l b", "LRANGE l 0 -1", "TTL l", "SET x 1", "SET y 2", "DEL x y l z"])`,
        expected: [1, 1, "OK", 1, ["b"], -1, "OK", "OK", 3],
      },
    ],
  },
];

export default exercises;
