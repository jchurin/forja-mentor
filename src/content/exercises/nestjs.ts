import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  // ── 1) Guard de roles con metadata de método y clase ──
  {
    id: "nestjs-guard-de-roles",
    skillId: "nestjs",
    kind: "function",
    language: "typescript",
    title: "Un RolesGuard con prioridad de metadatos",
    difficulty: 1,
    minutes: 10,
    prompt: [
      {
        type: "p",
        text: "En NestJS, un `RolesGuard` lee los roles requeridos con `reflector.getAllAndOverride(ROLES_KEY, [handler, clase])`: si el **método** tiene metadata `@Roles(...)`, esa gana; si no, se usa la de la **clase**. Implementa `canActivate(handlerRoles, classRoles, user)` que modele esa lógica sin decoradores.",
      },
      {
        type: "list",
        items: [
          "`handlerRoles` y `classRoles` son arrays de strings o `undefined` (sin metadata).",
          "Los roles requeridos son `handlerRoles` si no es `undefined`; si lo es, `classRoles`.",
          "Si no hay roles requeridos (`undefined` o array vacío), la ruta es libre: devuelve `true`.",
          "Si hay roles requeridos y `user` es `null`/`undefined` o no tiene un array `roles`, devuelve `false`.",
          "En otro caso devuelve `true` si el usuario tiene **al menos uno** de los roles requeridos (comparación exacta, sensible a mayúsculas).",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `canActivate(["admin"], ["user"], { roles: ["user"] })   // false: el método manda
canActivate(undefined, ["user"], { roles: ["user"] })   // true: hereda de la clase
canActivate(undefined, undefined, null)                  // true: ruta sin roles`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Devolver `false` en un guard real hace que Nest responda 403 Forbidden. Fíjate que un array vacío en el método (`[]`) sí sobrescribe a la clase, igual que `getAllAndOverride`.",
      },
    ],
    hints: [
      "Usa `??` para elegir entre handlerRoles y classRoles: solo cae al segundo si el primero es undefined.",
      "`Array.isArray(user?.roles)` te protege de usuarios sin roles.",
    ],
    starterCode: `function canActivate(
  handlerRoles: string[] | undefined,
  classRoles: string[] | undefined,
  user: { roles?: string[] } | null | undefined,
): boolean {
  // tu código aquí
  return false;
}
`,
    solution: `function canActivate(
  handlerRoles: string[] | undefined,
  classRoles: string[] | undefined,
  user: { roles?: string[] } | null | undefined,
): boolean {
  const required = handlerRoles ?? classRoles;
  if (!required || required.length === 0) return true;
  if (!user || !Array.isArray(user.roles)) return false;
  return required.some((role) => user.roles!.includes(role));
}
`,
    tests: [
      { name: "el método sobrescribe a la clase", call: `canActivate(["admin"], ["user"], { roles: ["user"] })`, expected: false },
      { name: "hereda los roles de la clase", call: `canActivate(undefined, ["user"], { roles: ["user"] })`, expected: true },
      { name: "ruta sin roles", call: `canActivate(undefined, undefined, null)`, expected: true },
    ],
    hiddenTests: [
      { name: "array vacío en el método libera la ruta", call: `canActivate([], ["admin"], { roles: [] })`, expected: true },
      { name: "sin usuario con roles requeridos", call: `canActivate(["admin"], undefined, null)`, expected: false },
      { name: "usuario sin campo roles", call: `canActivate(["admin"], undefined, {})`, expected: false },
      { name: "basta con uno de varios roles", call: `canActivate(["editor", "admin"], undefined, { roles: ["viewer", "admin"] })`, expected: true },
      { name: "sensible a mayúsculas", call: `canActivate(["Admin"], undefined, { roles: ["admin"] })`, expected: false },
    ],
  },

  // ── 2) Filtro de excepciones ──
  {
    id: "nestjs-filtro-de-excepciones",
    skillId: "nestjs",
    kind: "function",
    language: "typescript",
    title: "Un filtro que traduce errores a respuestas HTTP",
    difficulty: 2,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "Los filtros de excepciones (`@Catch()`) convierten errores en respuestas HTTP. El código inicial incluye versiones simplificadas de `HttpException`, `NotFoundException` y `BadRequestException`. Implementa `catchException(err)` que devuelva `{ status, body }` siguiendo estas reglas, en orden:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Si `err` es instancia de `HttpException`: `status = err.getStatus()`. Si `err.getResponse()` es un string, `body = { statusCode: status, message: <ese string> }`; si es un objeto, `body` es una copia de ese objeto con `statusCode: status` (si el objeto ya trae `statusCode`, se sobrescribe con `status`).",
          "Si `err` es un objeto con `code === \"P2002\"` (violación de unicidad de Prisma): `status 409`, `body = { statusCode: 409, message: \"El recurso ya existe\", error: \"Conflict\" }`.",
          "Si `code === \"P2025\"` (registro no encontrado en Prisma): `status 404`, `body = { statusCode: 404, message: \"Recurso no encontrado\", error: \"Not Found\" }`.",
          "Cualquier otra cosa (incluidos strings, `null` o errores normales): `status 500`, `body = { statusCode: 500, message: \"Internal server error\" }`. Nunca expongas `err.message`.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `catchException(new NotFoundException("Pedido 7 no existe"))
// → { status: 404, body: { statusCode: 404, message: "Pedido 7 no existe", error: "Not Found" } }
catchException(new Error("password_hash inválido"))
// → { status: 500, body: { statusCode: 500, message: "Internal server error" } }`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Filtrar mensajes internos (nombres de columnas, rutas, stacks) da pistas a un atacante. El filtro por defecto de Nest hace exactamente lo de la regla 4.",
      },
    ],
    hints: [
      "Comprueba `instanceof HttpException` antes que nada: las subclases también cuentan.",
      "Para la copia usa spread: `{ ...response, statusCode: status }`. Ojo con `null` antes de leer `err.code`.",
    ],
    starterCode: `class HttpException extends Error {
  constructor(private readonly response: string | Record<string, unknown>, private readonly status: number) {
    super(typeof response === "string" ? response : "Http Exception");
  }
  getStatus() { return this.status; }
  getResponse() { return this.response; }
}
class NotFoundException extends HttpException {
  constructor(message = "Not Found") { super({ statusCode: 404, message, error: "Not Found" }, 404); }
}
class BadRequestException extends HttpException {
  constructor(message: string | string[] = "Bad Request") { super({ statusCode: 400, message, error: "Bad Request" }, 400); }
}

function catchException(err: unknown): { status: number; body: Record<string, unknown> } {
  // tu código aquí
  return { status: 500, body: {} };
}
`,
    solution: `class HttpException extends Error {
  constructor(private readonly response: string | Record<string, unknown>, private readonly status: number) {
    super(typeof response === "string" ? response : "Http Exception");
  }
  getStatus() { return this.status; }
  getResponse() { return this.response; }
}
class NotFoundException extends HttpException {
  constructor(message = "Not Found") { super({ statusCode: 404, message, error: "Not Found" }, 404); }
}
class BadRequestException extends HttpException {
  constructor(message: string | string[] = "Bad Request") { super({ statusCode: 400, message, error: "Bad Request" }, 400); }
}

function catchException(err: unknown): { status: number; body: Record<string, unknown> } {
  if (err instanceof HttpException) {
    const status = err.getStatus();
    const response = err.getResponse();
    const body = typeof response === "string"
      ? { statusCode: status, message: response }
      : { ...response, statusCode: status };
    return { status, body };
  }
  const code = typeof err === "object" && err !== null ? (err as { code?: unknown }).code : undefined;
  if (code === "P2002") {
    return { status: 409, body: { statusCode: 409, message: "El recurso ya existe", error: "Conflict" } };
  }
  if (code === "P2025") {
    return { status: 404, body: { statusCode: 404, message: "Recurso no encontrado", error: "Not Found" } };
  }
  return { status: 500, body: { statusCode: 500, message: "Internal server error" } };
}
`,
    tests: [
      {
        name: "NotFoundException",
        call: `catchException(new NotFoundException("Pedido 7 no existe"))`,
        expected: { status: 404, body: { statusCode: 404, message: "Pedido 7 no existe", error: "Not Found" } },
      },
      {
        name: "error genérico no filtra el mensaje",
        call: `catchException(new Error("password_hash inválido"))`,
        expected: { status: 500, body: { statusCode: 500, message: "Internal server error" } },
      },
      {
        name: "unicidad de Prisma",
        call: `catchException(Object.assign(new Error("Unique constraint failed"), { code: "P2002" }))`,
        expected: { status: 409, body: { statusCode: 409, message: "El recurso ya existe", error: "Conflict" } },
      },
    ],
    hiddenTests: [
      {
        name: "HttpException con string",
        call: `catchException(new HttpException("Pago requerido", 402))`,
        expected: { status: 402, body: { statusCode: 402, message: "Pago requerido" } },
      },
      {
        name: "objeto con statusCode distinto se corrige",
        call: `catchException(new HttpException({ statusCode: 200, message: "x", extra: [1, 2] }, 422))`,
        expected: { status: 422, body: { statusCode: 422, message: "x", extra: [1, 2] } },
      },
      {
        name: "BadRequest con lista de mensajes",
        call: `catchException(new BadRequestException(["name es obligatorio", "price debe ser positivo"]))`,
        expected: { status: 400, body: { statusCode: 400, message: ["name es obligatorio", "price debe ser positivo"], error: "Bad Request" } },
      },
      {
        name: "registro no encontrado de Prisma (objeto plano)",
        call: `catchException({ code: "P2025", meta: { cause: "Record to update not found." } })`,
        expected: { status: 404, body: { statusCode: 404, message: "Recurso no encontrado", error: "Not Found" } },
      },
      {
        name: "null y strings lanzados",
        call: `[catchException(null).status, catchException("boom").status, catchException({ code: "P9999" }).body.message]`,
        expected: [500, 500, "Internal server error"],
      },
    ],
  },

  // ── 3) ValidationPipe ──
  {
    id: "nestjs-validation-pipe",
    skillId: "nestjs",
    kind: "function",
    language: "typescript",
    title: "Tu propio ValidationPipe con whitelist y transform",
    difficulty: 2,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Vas a modelar el `ValidationPipe` de Nest con class-validator. En lugar de decoradores, el DTO se describe con un esquema. Implementa `validate(schema, body, options)` que devuelva `{ ok: true, value }` o `{ ok: false, statusCode: 400, message: string[] }`.",
      },
      {
        type: "list",
        items: [
          "`schema`: objeto `{ campo: { type: \"string\" | \"number\" | \"boolean\", optional?: boolean, min?: number, max?: number } }`.",
          "`options`: `{ whitelist?: boolean, forbidNonWhitelisted?: boolean, transform?: boolean }` (todas `false` por defecto).",
          "Recorre los campos **en el orden del esquema**. Cada campo produce como mucho **un** error, el primero que aplique de esta lista:",
          "1) ausente (`undefined`) y no opcional → `\"<campo> es obligatorio\"`. Si es opcional y está ausente, no se valida ni aparece en `value`.",
          "2) con `transform`: si el tipo es `number` y el valor es un string que cumple `/^-?\\d+(\\.\\d+)?$/`, conviértelo con `Number`; si el tipo es `boolean` y el valor es `\"true\"` o `\"false\"`, conviértelo a booleano.",
          "3) tipo incorrecto (`typeof` distinto; para `number`, también `NaN`) → `\"<campo> debe ser de tipo <type>\"`.",
          "4) `min`: para números, valor menor que `min` → `\"<campo> debe ser >= <min>\"`; para strings, longitud menor → `\"<campo> debe tener al menos <min> caracteres\"`.",
          "5) `max`: análogo → `\"<campo> debe ser <= <max>\"` o `\"<campo> debe tener como máximo <max> caracteres\"`.",
          "Propiedades del body que no están en el esquema: con `forbidNonWhitelisted` cada una agrega `\"la propiedad <clave> no debería existir\"` **después** de los errores de campos (en el orden del body); con solo `whitelist` se eliminan; sin ninguna de las dos se conservan en `value`.",
          "`value` contiene los campos (transformados si aplica) más las extras conservadas.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `const schema = { name: { type: "string", min: 2 }, age: { type: "number", min: 18 } };
validate(schema, { name: "Ana", age: "30" }, { transform: true })
// → { ok: true, value: { name: "Ana", age: 30 } }
validate(schema, { name: "A", role: "admin" }, { forbidNonWhitelisted: true })
// → { ok: false, statusCode: 400, message: [
//      "name debe tener al menos 2 caracteres", "age es obligatorio",
//      "la propiedad role no debería existir" ] }`,
      },
      {
        type: "callout",
        tone: "info",
        text: "`whitelist` es la defensa de Nest contra la asignación masiva: un cliente no puede colar `role: \"admin\"` en un DTO que no lo declara.",
      },
    ],
    hints: [
      "Separa el bucle de campos del bucle de propiedades extra; acumula los mensajes en un array.",
      "Para la longitud de strings usa `[...valor].length` si quieres contar caracteres unicode correctamente.",
    ],
    starterCode: `type FieldRule = { type: "string" | "number" | "boolean"; optional?: boolean; min?: number; max?: number };
type Options = { whitelist?: boolean; forbidNonWhitelisted?: boolean; transform?: boolean };

function validate(schema: Record<string, FieldRule>, body: Record<string, unknown>, options: Options = {}) {
  // tu código aquí
  return { ok: true, value: body };
}
`,
    solution: `type FieldRule = { type: "string" | "number" | "boolean"; optional?: boolean; min?: number; max?: number };
type Options = { whitelist?: boolean; forbidNonWhitelisted?: boolean; transform?: boolean };

function validate(schema: Record<string, FieldRule>, body: Record<string, unknown>, options: Options = {}) {
  const errors: string[] = [];
  const value: Record<string, unknown> = {};

  for (const [field, rule] of Object.entries(schema)) {
    let v = body[field];
    if (v === undefined) {
      if (!rule.optional) errors.push(field + " es obligatorio");
      continue;
    }
    if (options.transform) {
      if (rule.type === "number" && typeof v === "string" && /^-?\\d+(\\.\\d+)?$/.test(v)) v = Number(v);
      else if (rule.type === "boolean" && (v === "true" || v === "false")) v = v === "true";
    }
    if (typeof v !== rule.type || (rule.type === "number" && Number.isNaN(v))) {
      errors.push(field + " debe ser de tipo " + rule.type);
      continue;
    }
    if (rule.type === "number") {
      const n = v as number;
      if (rule.min !== undefined && n < rule.min) { errors.push(field + " debe ser >= " + rule.min); continue; }
      if (rule.max !== undefined && n > rule.max) { errors.push(field + " debe ser <= " + rule.max); continue; }
    } else if (rule.type === "string") {
      const len = [...(v as string)].length;
      if (rule.min !== undefined && len < rule.min) { errors.push(field + " debe tener al menos " + rule.min + " caracteres"); continue; }
      if (rule.max !== undefined && len > rule.max) { errors.push(field + " debe tener como máximo " + rule.max + " caracteres"); continue; }
    }
    value[field] = v;
  }

  for (const [key, v] of Object.entries(body)) {
    if (key in schema) continue;
    if (options.forbidNonWhitelisted) errors.push("la propiedad " + key + " no debería existir");
    else if (!options.whitelist) value[key] = v;
  }

  if (errors.length) return { ok: false, statusCode: 400, message: errors };
  return { ok: true, value };
}
`,
    tests: [
      {
        name: "transform convierte strings numéricos",
        call: `validate({ name: { type: "string", min: 2 }, age: { type: "number", min: 18 } }, { name: "Ana", age: "30" }, { transform: true })`,
        expected: { ok: true, value: { name: "Ana", age: 30 } },
      },
      {
        name: "errores en orden y propiedad prohibida",
        call: `validate({ name: { type: "string", min: 2 }, age: { type: "number", min: 18 } }, { name: "A", role: "admin" }, { forbidNonWhitelisted: true })`,
        expected: { ok: false, statusCode: 400, message: ["name debe tener al menos 2 caracteres", "age es obligatorio", "la propiedad role no debería existir"] },
      },
      {
        name: "whitelist elimina extras",
        call: `validate({ email: { type: "string" } }, { email: "a@b.co", isAdmin: true }, { whitelist: true })`,
        expected: { ok: true, value: { email: "a@b.co" } },
      },
    ],
    hiddenTests: [
      {
        name: "sin transform el string numérico es un error de tipo",
        call: `validate({ age: { type: "number" } }, { age: "30" })`,
        expected: { ok: false, statusCode: 400, message: ["age debe ser de tipo number"] },
      },
      {
        name: "sin whitelist las extras se conservan",
        call: `validate({ a: { type: "boolean" } }, { a: false, b: 1 })`,
        expected: { ok: true, value: { a: false, b: 1 } },
      },
      {
        name: "opcional ausente, booleano transformado y máximo",
        call: `validate({ nick: { type: "string", optional: true }, active: { type: "boolean" }, qty: { type: "number", max: 10 } }, { active: "true", qty: "-3.5" }, { transform: true })`,
        expected: { ok: true, value: { active: true, qty: -3.5 } },
      },
      {
        name: "un solo error por campo y máximos",
        call: `validate({ title: { type: "string", min: 1, max: 3 }, qty: { type: "number", min: 1, max: 5 } }, { title: "ñandú", qty: 9 })`,
        expected: { ok: false, statusCode: 400, message: ["title debe tener como máximo 3 caracteres", "qty debe ser <= 5"] },
      },
      {
        name: "unicode cuenta caracteres y NaN no es número",
        call: `[validate({ s: { type: "string", max: 2 } }, { s: "😀😀" }).ok, validate({ n: { type: "number" } }, { n: NaN }).message, validate({ n: { type: "number" } }, { n: "1e3" }, { transform: true }).message]`,
        expected: [true, ["n debe ser de tipo number"], ["n debe ser de tipo number"]],
      },
      {
        name: "null no es ausente",
        call: `validate({ x: { type: "string", optional: true } }, { x: null, y: 1, z: 2 }, { forbidNonWhitelisted: true }).message`,
        expected: ["x debe ser de tipo string", "la propiedad y no debería existir", "la propiedad z no debería existir"],
      },
    ],
  },

  // ── 4) Guards + interceptores en cadena ──
  {
    id: "nestjs-cadena-de-interceptores",
    skillId: "nestjs",
    kind: "function",
    language: "typescript",
    title: "Guards e interceptores como capas de cebolla",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "En Nest, primero se ejecutan los **guards** y después los **interceptores**, que envuelven al handler: el primero registrado es la capa más externa, y cada uno decide cuándo (y si) llamar a `next()`. Implementa `execute(guards, interceptors, handler, ctx)` en versión síncrona:",
      },
      {
        type: "list",
        items: [
          "`guards`: array de funciones `(ctx) => boolean`. Se evalúan en orden; si alguna devuelve `false`, se detiene y el resultado es `{ statusCode: 403, message: \"Forbidden resource\" }`, sin ejecutar ni interceptores ni handler (ni los guards siguientes).",
          "`interceptors`: array de funciones `(ctx, next) => any`. `next()` ejecuta el siguiente interceptor o, si no hay más, el handler, y devuelve su resultado.",
          "`handler`: función `(ctx) => any`.",
          "Si no hay interceptores, el resultado es `handler(ctx)`. Un interceptor puede no llamar a `next()` (caché) o transformar su resultado.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `const log: string[] = [];
const ctx = { log };
execute(
  [() => true],
  [
    (c, next) => { c.log.push("A:in"); const r = next(); c.log.push("A:out"); return { data: r }; },
    (c, next) => { c.log.push("B:in"); const r = next(); c.log.push("B:out"); return r * 2; },
  ],
  (c) => { c.log.push("handler"); return 21; },
  ctx,
);
// → { data: 42 }   y   log = ["A:in", "B:in", "handler", "B:out", "A:out"]`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "En Nest real `next.handle()` devuelve un Observable y transformas con `map`; la composición es idéntica a la que vas a construir con funciones.",
      },
    ],
    hints: [
      "Define una función recursiva `run(i)` que, si `i` llega al final, llama al handler; si no, llama al interceptor `i` con `() => run(i + 1)`.",
      "`Array.prototype.every` se detiene en el primer `false`.",
    ],
    starterCode: `type Ctx = Record<string, any>;
type Guard = (ctx: Ctx) => boolean;
type Interceptor = (ctx: Ctx, next: () => any) => any;

function execute(guards: Guard[], interceptors: Interceptor[], handler: (ctx: Ctx) => any, ctx: Ctx): any {
  // tu código aquí
  return handler(ctx);
}
`,
    solution: `type Ctx = Record<string, any>;
type Guard = (ctx: Ctx) => boolean;
type Interceptor = (ctx: Ctx, next: () => any) => any;

function execute(guards: Guard[], interceptors: Interceptor[], handler: (ctx: Ctx) => any, ctx: Ctx): any {
  for (const guard of guards) {
    if (!guard(ctx)) return { statusCode: 403, message: "Forbidden resource" };
  }
  const run = (i: number): any =>
    i === interceptors.length ? handler(ctx) : interceptors[i](ctx, () => run(i + 1));
  return run(0);
}
`,
    tests: [
      {
        name: "orden de cebolla y transformación",
        call: `(() => { const log = []; const r = execute([() => true], [(c, n) => { c.log.push("A:in"); const r = n(); c.log.push("A:out"); return { data: r }; }, (c, n) => { c.log.push("B:in"); const r = n(); c.log.push("B:out"); return r * 2; }], (c) => { c.log.push("handler"); return 21; }, { log }); return { r, log }; })()`,
        expected: { r: { data: 42 }, log: ["A:in", "B:in", "handler", "B:out", "A:out"] },
      },
      {
        name: "guard que rechaza",
        call: `(() => { let ran = false; const r = execute([() => true, () => false], [], () => { ran = true; return 1; }, {}); return { r, ran }; })()`,
        expected: { r: { statusCode: 403, message: "Forbidden resource" }, ran: false },
      },
    ],
    hiddenTests: [
      {
        name: "sin guards ni interceptores",
        call: `execute([], [], (c) => c.x + 1, { x: 41 })`,
        expected: 42,
      },
      {
        name: "interceptor de caché que no llama a next",
        call: `(() => { let calls = 0; const cache = (c, n) => c.cached ?? n(); const h = () => { calls++; return "fresh"; }; return [execute([], [cache], h, { cached: "hit" }), execute([], [cache], h, {}), calls]; })()`,
        expected: ["hit", "fresh", 1],
      },
      {
        name: "un guard que rechaza detiene los siguientes",
        call: `(() => { const seen = []; execute([() => { seen.push(1); return false; }, () => { seen.push(2); return true; }], [(c, n) => { seen.push("i"); return n(); }], () => seen.push("h"), {}); return seen; })()`,
        expected: [1],
      },
      {
        name: "los guards leen el contexto",
        call: `[execute([(c) => c.user?.roles.includes("admin")], [], () => "ok", { user: { roles: ["admin"] } }), execute([(c) => !!c.user], [], () => "ok", {}).statusCode]`,
        expected: ["ok", 403],
      },
      {
        name: "diez interceptores anidados",
        call: `execute([], Array.from({ length: 10 }, (_, i) => (c, n) => n() + "-" + i), () => "h", {})`,
        expected: "h-9-8-7-6-5-4-3-2-1-0",
      },
    ],
  },

  // ── 5) Contenedor de DI con scopes ──
  {
    id: "nestjs-contenedor-di-con-scopes",
    skillId: "nestjs",
    kind: "function",
    language: "typescript",
    title: "Un contenedor de inyección de dependencias con scopes",
    difficulty: 3,
    minutes: 35,
    prompt: [
      {
        type: "p",
        text: "Vas a construir el corazón de NestJS: un contenedor que resuelve providers por **token**, respetando scopes y detectando ciclos. Implementa `createContainer(providers)` que devuelva un objeto con `resolve(token, contextId?)`.",
      },
      {
        type: "list",
        items: [
          "Cada provider es `{ provide: string, useValue?: any, useFactory?: (...deps) => any, inject?: string[], scope?: \"DEFAULT\" | \"REQUEST\" | \"TRANSIENT\" }`. Si tiene `useValue`, siempre devuelve ese valor (sin dependencias).",
          "Con `useFactory`, primero se resuelven los tokens de `inject` (en orden, con el mismo `contextId`) y se pasan como argumentos.",
          "**DEFAULT**: la factoría se ejecuta una vez y la instancia se reutiliza siempre.",
          "**REQUEST**: una instancia por `contextId` (resolver con el mismo `contextId` devuelve la misma; con otro, una nueva).",
          "**TRANSIENT**: una instancia nueva en cada resolución.",
          "**Propagación de scope** (como en Nest): un provider DEFAULT que depende, directa o indirectamente, de uno REQUEST se comporta como REQUEST. Una dependencia TRANSIENT que no depende de nada REQUEST no cambia el scope del consumidor.",
          "Token desconocido → lanza `Error` con mensaje `\"No se puede resolver <token>\"`.",
          "Ciclo → lanza `Error` con mensaje `\"Dependencia circular: A -> B -> A\"` (la ruta desde el primer token del ciclo hasta que se repite).",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `let n = 0;
const c = createContainer([
  { provide: "Config", useValue: { env: "prod" } },
  { provide: "Repo", useFactory: (cfg) => ({ id: ++n, env: cfg.env }), inject: ["Config"] },
]);
c.resolve("Repo") === c.resolve("Repo")   // true (singleton)
c.resolve("Repo").env                      // "prod"`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "La propagación de scope es la razón por la que en Nest una sola dependencia REQUEST puede hacer que media aplicación se instancie en cada petición. Calcula el scope efectivo recorriendo el grafo de dependencias.",
      },
    ],
    hints: [
      "Calcula el scope efectivo de un token con una función recursiva: es REQUEST si el propio provider lo es o si alguna dependencia no TRANSIENT tiene scope efectivo REQUEST (las TRANSIENT también propagan si ellas dependen de REQUEST).",
      "Para detectar ciclos lleva una pila con los tokens en resolución; si el token ya está en la pila, corta desde su primera aparición.",
      "Guarda singletons en un Map por token y las instancias REQUEST en un Map por `contextId + token`.",
    ],
    starterCode: `type Provider = {
  provide: string;
  useValue?: any;
  useFactory?: (...deps: any[]) => any;
  inject?: string[];
  scope?: "DEFAULT" | "REQUEST" | "TRANSIENT";
};

function createContainer(providers: Provider[]) {
  return {
    resolve(token: string, contextId?: string): any {
      // tu código aquí
      return undefined;
    },
  };
}
`,
    solution: `type Provider = {
  provide: string;
  useValue?: any;
  useFactory?: (...deps: any[]) => any;
  inject?: string[];
  scope?: "DEFAULT" | "REQUEST" | "TRANSIENT";
};

function createContainer(providers: Provider[]) {
  const byToken = new Map<string, Provider>();
  for (const p of providers) byToken.set(p.provide, p);
  const singletons = new Map<string, any>();
  const perRequest = new Map<string, any>();
  const scopeCache = new Map<string, "DEFAULT" | "REQUEST" | "TRANSIENT">();

  const get = (token: string): Provider => {
    const p = byToken.get(token);
    if (!p) throw new Error("No se puede resolver " + token);
    return p;
  };

  const cycleError = (stack: string[], token: string) => {
    const path = stack.slice(stack.indexOf(token)).concat(token);
    return new Error("Dependencia circular: " + path.join(" -> "));
  };

  // ¿Depende (directa o indirectamente) de algo con scope REQUEST?
  const dependsOnRequest = (token: string, stack: string[]): boolean => {
    if (stack.includes(token)) throw cycleError(stack, token);
    const p = get(token);
    if (p.useValue !== undefined && !p.useFactory) return false;
    if (p.scope === "REQUEST") return true;
    const next = [...stack, token];
    return (p.inject ?? []).some((dep) => dependsOnRequest(dep, next));
  };

  const effectiveScope = (token: string) => {
    const cached = scopeCache.get(token);
    if (cached) return cached;
    const p = get(token);
    const scope = p.scope === "TRANSIENT" ? "TRANSIENT" : dependsOnRequest(token, []) ? "REQUEST" : "DEFAULT";
    scopeCache.set(token, scope);
    return scope;
  };

  const resolveInternal = (token: string, contextId: string | undefined, stack: string[]): any => {
    if (stack.includes(token)) throw cycleError(stack, token);
    const p = get(token);
    if (p.useValue !== undefined && !p.useFactory) return p.useValue;
    const scope = effectiveScope(token);
    const key = String(contextId) + "::" + token;
    if (scope === "DEFAULT" && singletons.has(token)) return singletons.get(token);
    if (scope === "REQUEST" && perRequest.has(key)) return perRequest.get(key);
    const next = [...stack, token];
    const deps = (p.inject ?? []).map((dep) => resolveInternal(dep, contextId, next));
    const instance = p.useFactory!(...deps);
    if (scope === "DEFAULT") singletons.set(token, instance);
    else if (scope === "REQUEST") perRequest.set(key, instance);
    return instance;
  };

  return {
    resolve(token: string, contextId?: string): any {
      return resolveInternal(token, contextId, []);
    },
  };
}
`,
    tests: [
      {
        name: "singleton con dependencia de valor",
        call: `(() => { let n = 0; const c = createContainer([{ provide: "Config", useValue: { env: "prod" } }, { provide: "Repo", useFactory: (cfg) => ({ id: ++n, env: cfg.env }), inject: ["Config"] }]); const a = c.resolve("Repo"); const b = c.resolve("Repo"); return [a === b, a.env, n]; })()`,
        expected: [true, "prod", 1],
      },
      {
        name: "TRANSIENT crea instancias nuevas",
        call: `(() => { let n = 0; const c = createContainer([{ provide: "Id", useFactory: () => ++n, scope: "TRANSIENT" }]); return [c.resolve("Id"), c.resolve("Id"), c.resolve("Id")]; })()`,
        expected: [1, 2, 3],
      },
      {
        name: "token desconocido",
        call: `(() => { try { createContainer([]).resolve("Mailer"); return "sin error"; } catch (e) { return e.message; } })()`,
        expected: "No se puede resolver Mailer",
      },
    ],
    hiddenTests: [
      {
        name: "REQUEST: una instancia por contextId",
        call: `(() => { let n = 0; const c = createContainer([{ provide: "Ctx", useFactory: () => ++n, scope: "REQUEST" }]); return [c.resolve("Ctx", "r1"), c.resolve("Ctx", "r1"), c.resolve("Ctx", "r2"), c.resolve("Ctx", "r2"), c.resolve("Ctx", "r1")]; })()`,
        expected: [1, 1, 2, 2, 1],
      },
      {
        name: "el scope REQUEST se propaga a consumidores DEFAULT",
        call: `(() => { let s = 0; const c = createContainer([{ provide: "Tenant", useFactory: () => "t", scope: "REQUEST" }, { provide: "Repo", useFactory: (t) => t, inject: ["Tenant"] }, { provide: "Service", useFactory: (r) => ({ n: ++s, r }), inject: ["Repo"] }]); const a = c.resolve("Service", "r1"); const b = c.resolve("Service", "r1"); const d = c.resolve("Service", "r2"); return [a === b, a === d, s]; })()`,
        expected: [true, false, 2],
      },
      {
        name: "dependencia TRANSIENT no cambia el scope del consumidor",
        call: `(() => { let s = 0; const c = createContainer([{ provide: "Logger", useFactory: () => ({}), scope: "TRANSIENT" }, { provide: "Svc", useFactory: (l) => ++s, inject: ["Logger"] }]); return [c.resolve("Svc", "a"), c.resolve("Svc", "b"), s]; })()`,
        expected: [1, 1, 1],
      },
      {
        name: "ciclo detectado con la ruta",
        call: `(() => { const c = createContainer([{ provide: "Root", useFactory: (a) => a, inject: ["A"] }, { provide: "A", useFactory: (b) => b, inject: ["B"] }, { provide: "B", useFactory: (a) => a, inject: ["A"] }]); try { c.resolve("Root"); return "sin error"; } catch (e) { return e.message; } })()`,
        expected: "Dependencia circular: A -> B -> A",
      },
      {
        name: "dependencia ausente en profundidad y orden de argumentos",
        call: `(() => { const c = createContainer([{ provide: "X", useValue: 2 }, { provide: "Y", useValue: 5 }, { provide: "Pow", useFactory: (b, e) => b ** e, inject: ["X", "Y"] }, { provide: "Bad", useFactory: (m) => m, inject: ["Missing"] }]); let msg = ""; try { c.resolve("Bad"); } catch (e) { msg = e.message; } return [c.resolve("Pow"), msg]; })()`,
        expected: [32, "No se puede resolver Missing"],
      },
    ],
  },
];

export default exercises;
