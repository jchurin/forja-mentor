import type { ConfigContext, Exercise } from "../exercise-types";

// ── Utilidades para los chequeos de application.yml (defensivas: nunca lanzan) ──
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const docs = (ctx: ConfigContext): Obj[] => {
  const d = ctx.data;
  const arr = Array.isArray(d) ? d : [d];
  return arr.filter(isObj);
};
// Admite claves anidadas y también claves "planas" con puntos (p.ej. `spring.config.activate.on-profile: prod`).
const getParts = (o: unknown, parts: string[]): unknown => {
  if (parts.length === 0) return o;
  if (!isObj(o)) return undefined;
  for (let i = parts.length; i >= 1; i--) {
    const key = parts.slice(0, i).join(".");
    if (key in o) {
      const r = getParts(o[key], parts.slice(i));
      if (r !== undefined) return r;
    }
  }
  return undefined;
};
const get = (o: unknown, path: string): unknown => getParts(o, path.split("."));
const profileOf = (d: Obj): unknown => get(d, "spring.config.activate.on-profile");
const baseDoc = (ctx: ConfigContext): Obj | undefined => docs(ctx).find((d) => profileOf(d) === undefined);
const prodDoc = (ctx: ConfigContext): Obj | undefined =>
  docs(ctx).find((d) => {
    const p = profileOf(d);
    return p === "prod" || (Array.isArray(p) && p.includes("prod"));
  });
const exposure = (d: Obj | undefined): string[] => {
  const inc = get(d, "management.endpoints.web.exposure.include");
  if (typeof inc === "string") return inc.split(",").map((s) => s.trim()).filter(Boolean);
  if (Array.isArray(inc)) return inc.map((s) => String(s).trim());
  return [];
};
const isPlaceholder = (v: unknown) => typeof v === "string" && /^\$\{[^}]+\}$/.test(v.trim());

const exercises: Exercise[] = [
  // ── 1) Bean Validation ──
  {
    id: "spring-validacion-de-dto",
    skillId: "spring",
    kind: "io",
    language: "java",
    title: "Validar un DTO como lo hace Bean Validation",
    difficulty: 1,
    minutes: 20,
    prompt: [
      { type: "p", text: "En Spring Boot, un `@PostMapping` con `@Valid @RequestBody CrearUsuario dto` rechaza la petición con **400** si el DTO incumple sus anotaciones. Aquí vas a simular esa validación en Java puro para este record:" },
      { type: "code", lang: "java", code: `public record CrearUsuario(
    @NotBlank @Size(max = 50) String nombre,
    @NotBlank @Email String email,
    @NotNull @Min(18) @Max(120) Integer edad) {}` },
      { type: "p", text: "La primera línea trae `n`. Cada una de las `n` líneas es un cuerpo con pares `campo=valor` separados por `;` (un campo puede faltar; su valor es entonces `null`). Reglas, evaluadas en este orden y reportando **solo la primera** que falla por campo:" },
      { type: "list", items: [
        "`nombre`: nulo o en blanco tras `trim()` → `no debe estar en blanco`; más de 50 caracteres → `tamaño máximo 50`.",
        "`email`: nulo o en blanco → `no debe estar en blanco`; si no tiene exactamente un `@`, la parte local está vacía, contiene espacios o el dominio no tiene un `.` interior (ni al inicio ni al final) → `formato inválido`.",
        "`edad`: nula → `es obligatorio`; si no es un entero de 32 bits → `debe ser un número`; menor que 18 → `debe ser mayor o igual a 18`; mayor que 120 → `debe ser menor o igual a 120`.",
      ] },
      { type: "p", text: "Si todo es válido imprime `201 Created`. Si no, imprime `400 Bad Request: ` seguido de los errores `campo: mensaje` separados por `, ` y ordenados por nombre de campo." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
2
nombre=Ana;email=ana@correo.com;edad=30
nombre= ;email=ana.correo.com
Salida:
201 Created
400 Bad Request: edad: es obligatorio, email: formato inválido, nombre: no debe estar en blanco` },
      { type: "callout", tone: "info", text: "Ordenar los errores por campo hace que la respuesta sea determinista; en una API real lo devolverías como `ProblemDetail` con una lista de errores por campo." },
    ],
    hints: [
      "Parsea cada cuerpo a un `Map<String, String>` y usa un `TreeMap<String, String>` para acumular errores ya ordenados.",
      "`Integer.parseInt` lanza `NumberFormatException` tanto para letras como para números fuera de rango.",
    ],
    starterCode: String.raw`import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

public class Main {
    static Map<String, String> parse(String linea) {
        Map<String, String> m = new HashMap<>();
        for (String par : linea.split(";")) {
            int i = par.indexOf('=');
            if (i > 0) m.put(par.substring(0, i).trim(), par.substring(i + 1));
        }
        return m;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
        PrintWriter out = new PrintWriter(new OutputStreamWriter(System.out, StandardCharsets.UTF_8));
        int n = Integer.parseInt(in.readLine().trim());
        for (int i = 0; i < n; i++) {
            Map<String, String> body = parse(in.readLine());
            // tu código aquí: valida y imprime 201 o 400
        }
        out.flush();
    }
}
`,
    solution: String.raw`import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

public class Main {
    static Map<String, String> parse(String linea) {
        Map<String, String> m = new HashMap<>();
        for (String par : linea.split(";")) {
            int i = par.indexOf('=');
            if (i > 0) m.put(par.substring(0, i).trim(), par.substring(i + 1));
        }
        return m;
    }

    static boolean blank(String s) {
        return s == null || s.trim().isEmpty();
    }

    static boolean emailValido(String e) {
        int at = e.indexOf('@');
        if (at <= 0 || at != e.lastIndexOf('@') || e.contains(" ")) return false;
        String dominio = e.substring(at + 1);
        int punto = dominio.indexOf('.');
        return punto > 0 && !dominio.endsWith(".");
    }

    static Map<String, String> validar(Map<String, String> b) {
        Map<String, String> errores = new TreeMap<>();
        String nombre = b.get("nombre");
        if (blank(nombre)) errores.put("nombre", "no debe estar en blanco");
        else if (nombre.codePointCount(0, nombre.length()) > 50) errores.put("nombre", "tamaño máximo 50");

        String email = b.get("email");
        if (blank(email)) errores.put("email", "no debe estar en blanco");
        else if (!emailValido(email)) errores.put("email", "formato inválido");

        String edad = b.get("edad");
        if (edad == null) {
            errores.put("edad", "es obligatorio");
        } else {
            try {
                int v = Integer.parseInt(edad);
                if (v < 18) errores.put("edad", "debe ser mayor o igual a 18");
                else if (v > 120) errores.put("edad", "debe ser menor o igual a 120");
            } catch (NumberFormatException ex) {
                errores.put("edad", "debe ser un número");
            }
        }
        return errores;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
        PrintWriter out = new PrintWriter(new OutputStreamWriter(System.out, StandardCharsets.UTF_8));
        int n = Integer.parseInt(in.readLine().trim());
        for (int i = 0; i < n; i++) {
            Map<String, String> errores = validar(parse(in.readLine()));
            if (errores.isEmpty()) {
                out.println("201 Created");
            } else {
                StringJoiner sj = new StringJoiner(", ", "400 Bad Request: ", "");
                errores.forEach((campo, msg) -> sj.add(campo + ": " + msg));
                out.println(sj);
            }
        }
        out.flush();
    }
}
`,
    tests: [
      { name: "ejemplo", input: "2\nnombre=Ana;email=ana@correo.com;edad=30\nnombre= ;email=ana.correo.com\n", expected: "201 Created\n400 Bad Request: edad: es obligatorio, email: formato inválido, nombre: no debe estar en blanco\n" },
      { name: "edad fuera de rango", input: "2\nnombre=Luis;email=l@x.io;edad=17\nnombre=Eva;email=e@x.io;edad=121\n", expected: "400 Bad Request: edad: debe ser mayor o igual a 18\n400 Bad Request: edad: debe ser menor o igual a 120\n" },
    ],
    hiddenTests: [
      { name: "límites exactos válidos", input: "2\nnombre=Bo;email=b@d.co;edad=18\nnombre=Al;email=a@d.co;edad=120\n", expected: "201 Created\n201 Created\n" },
      { name: "edad no numérica y desbordada", input: "2\nnombre=Ana;email=a@b.cl;edad=veinte\nnombre=Ana;email=a@b.cl;edad=99999999999\n", expected: "400 Bad Request: edad: debe ser un número\n400 Bad Request: edad: debe ser un número\n" },
      { name: "nombre largo con tildes", input: "2\nnombre=" + "á".repeat(51) + ";email=a@b.cl;edad=40\nnombre=" + "ñ".repeat(50) + ";email=a@b.cl;edad=40\n", expected: "400 Bad Request: nombre: tamaño máximo 50\n201 Created\n" },
      { name: "emails inválidos", input: "4\nnombre=A;email=@b.cl;edad=30\nnombre=A;email=a@@b.cl;edad=30\nnombre=A;email=a@b.;edad=30\nnombre=A;email=a b@c.cl;edad=30\n", expected: "400 Bad Request: email: formato inválido\n400 Bad Request: email: formato inválido\n400 Bad Request: email: formato inválido\n400 Bad Request: email: formato inválido\n" },
      { name: "cuerpo vacío", input: "1\n\n", expected: "400 Bad Request: edad: es obligatorio, email: no debe estar en blanco, nombre: no debe estar en blanco\n" },
    ],
  },

  // ── 2) Enrutamiento con path variables ──
  {
    id: "spring-router-path-variables",
    skillId: "spring",
    kind: "io",
    language: "java",
    title: "Enrutar peticiones con @PathVariable",
    difficulty: 2,
    minutes: 25,
    prompt: [
      { type: "p", text: "El `DispatcherServlet` de Spring MVC elige qué método de `@RestController` atiende cada petición. Vas a implementar una versión simplificada de ese matching." },
      { type: "p", text: "La primera línea trae `r` rutas `METODO patron handler` (p.ej. `GET /users/{id} UserController.get`). Luego una línea con `q` y `q` peticiones `METODO ruta`. Reglas:" },
      { type: "list", items: [
        "Se ignora la query string (todo desde `?`). Patrón y ruta se dividen por `/`; deben tener el mismo número de segmentos. `/` es la ruta sin segmentos.",
        "Un segmento literal debe ser idéntico; un segmento `{nombre}` captura cualquier valor **no vacío**. `/users/` no coincide con `/users` (como en Spring Boot 3, que ya no ignora la barra final).",
        "Entre las rutas cuyo patrón coincide y cuyo método también, gana la que tiene **más segmentos literales**; en empate, la declarada primero.",
        "Imprime el handler seguido de ` nombre=valor` por cada variable, en el orden del patrón. Si el patrón coincide pero ningún método, imprime `405 Method Not Allowed`. Si nada coincide, `404 Not Found`.",
      ] },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
3
GET /users/{id} UserController.get
GET /users/me UserController.me
POST /users UserController.create
3
GET /users/42?verbose=true
GET /users/me
DELETE /users/42
Salida:
UserController.get id=42
UserController.me
405 Method Not Allowed` },
      { type: "callout", tone: "tip", text: "Spring usa `PathPattern` y también prefiere el patrón más específico: por eso `/users/me` gana sobre `/users/{id}` aunque esté declarado después." },
    ],
    hints: [
      "Representa cada ruta con un `record Ruta(String metodo, String[] segmentos, String handler)`.",
      "Para dividir sin perder segmentos vacíos usa `ruta.substring(1).split(\"/\", -1)`.",
    ],
    starterCode: String.raw`import java.io.*;
import java.util.*;

public class Main {
    record Ruta(String metodo, String[] segmentos, String handler) {}

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int r = Integer.parseInt(in.readLine().trim());
        List<Ruta> rutas = new ArrayList<>();
        for (int i = 0; i < r; i++) {
            String[] p = in.readLine().trim().split("\\s+");
            // tu código aquí: construye la ruta
        }
        int q = Integer.parseInt(in.readLine().trim());
        for (int i = 0; i < q; i++) {
            String[] p = in.readLine().trim().split("\\s+");
            // tu código aquí: resuelve la petición
        }
    }
}
`,
    solution: String.raw`import java.io.*;
import java.util.*;

public class Main {
    record Ruta(String metodo, String[] segmentos, String handler) {
        int literales() {
            int c = 0;
            for (String s : segmentos) if (!esVariable(s)) c++;
            return c;
        }
    }

    static boolean esVariable(String s) {
        return s.length() > 2 && s.startsWith("{") && s.endsWith("}");
    }

    static String[] segmentos(String ruta) {
        int q = ruta.indexOf('?');
        if (q >= 0) ruta = ruta.substring(0, q);
        if (ruta.equals("/")) return new String[0];
        return ruta.substring(1).split("/", -1);
    }

    /** Devuelve las variables capturadas o null si no coincide. */
    static List<String> coincide(Ruta r, String[] segs) {
        if (r.segmentos().length != segs.length) return null;
        List<String> vars = new ArrayList<>();
        for (int i = 0; i < segs.length; i++) {
            String p = r.segmentos()[i];
            if (esVariable(p)) {
                if (segs[i].isEmpty()) return null;
                vars.add(p.substring(1, p.length() - 1) + "=" + segs[i]);
            } else if (!p.equals(segs[i])) {
                return null;
            }
        }
        return vars;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int r = Integer.parseInt(in.readLine().trim());
        List<Ruta> rutas = new ArrayList<>();
        for (int i = 0; i < r; i++) {
            String[] p = in.readLine().trim().split("\\s+");
            rutas.add(new Ruta(p[0], segmentos(p[1]), p[2]));
        }
        int q = Integer.parseInt(in.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String[] p = in.readLine().trim().split("\\s+");
            String[] segs = segmentos(p[1]);
            boolean algunPatron = false;
            Ruta mejor = null;
            List<String> mejoresVars = null;
            for (Ruta ruta : rutas) {
                List<String> vars = coincide(ruta, segs);
                if (vars == null) continue;
                algunPatron = true;
                if (!ruta.metodo().equals(p[0])) continue;
                if (mejor == null || ruta.literales() > mejor.literales()) {
                    mejor = ruta;
                    mejoresVars = vars;
                }
            }
            if (mejor != null) {
                out.append(mejor.handler());
                for (String v : mejoresVars) out.append(' ').append(v);
                out.append('\n');
            } else {
                out.append(algunPatron ? "405 Method Not Allowed" : "404 Not Found").append('\n');
            }
        }
        System.out.print(out);
    }
}
`,
    tests: [
      { name: "ejemplo", input: "3\nGET /users/{id} UserController.get\nGET /users/me UserController.me\nPOST /users UserController.create\n3\nGET /users/42?verbose=true\nGET /users/me\nDELETE /users/42\n", expected: "UserController.get id=42\nUserController.me\n405 Method Not Allowed\n" },
      { name: "varias variables y 404", input: "1\nGET /orgs/{org}/repos/{repo} RepoController.get\n2\nGET /orgs/forja/repos/web\nGET /orgs/forja\n", expected: "RepoController.get org=forja repo=web\n404 Not Found\n" },
    ],
    hiddenTests: [
      { name: "barra final no coincide", input: "1\nGET /users UserController.list\n2\nGET /users/\nGET /users\n", expected: "404 Not Found\nUserController.list\n" },
      { name: "raíz", input: "2\nGET / Home.index\nGET /{slug} Page.show\n3\nGET /\nGET /about\nPOST /\n", expected: "Home.index\nPage.show slug=about\n405 Method Not Allowed\n" },
      { name: "empate: gana la primera declarada", input: "2\nGET /a/{x} Primero.h\nGET /{y}/b Segundo.h\n1\nGET /a/b\n", expected: "Primero.h x=b\n" },
      { name: "segmento vacío no captura variable", input: "1\nGET /items/{id}/detalle Item.detalle\n2\nGET /items//detalle\nGET /items/7/detalle?x=1&y=2\n", expected: "404 Not Found\nItem.detalle id=7\n" },
      { name: "mismo patrón con métodos distintos", input: "3\nGET /tasks/{id} Task.get\nPUT /tasks/{id} Task.update\nDELETE /tasks/{id} Task.delete\n3\nPUT /tasks/9\nPATCH /tasks/9\nDELETE /tasks/abc\n", expected: "Task.update id=9\n405 Method Not Allowed\nTask.delete id=abc\n" },
    ],
  },

  // ── 3) application.yml con perfiles y Actuator ──
  {
    id: "spring-application-yml-perfiles",
    skillId: "spring",
    kind: "config",
    language: "yaml",
    title: "application.yml con perfil prod y Actuator seguro",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "Escribe un `application.yml` **multidocumento** (separado por `---`) para un servicio Spring Boot 3:" },
      { type: "list", ordered: true, items: [
        "Documento base (sin perfil): define `spring.application.name`, expone por Actuator solo endpoints seguros que incluyan `health` (p.ej. `health,info,prometheus`, nunca `*`, `env` ni `heapdump`) y activa las probes de Kubernetes con `management.endpoint.health.probes.enabled: true`.",
        "Documento del perfil `prod` (activado con `spring.config.activate.on-profile: prod`): configura `spring.datasource.url`, `username` y `password` usando **placeholders** de variables de entorno como `\${DB_URL}`, y `management.endpoint.health.show-details` en `never` o `when-authorized`.",
      ] },
      { type: "callout", tone: "warning", text: "Nunca escribas contraseñas reales en `application.yml`: el archivo termina en el repositorio y en la imagen del contenedor. Los placeholders se resuelven con variables de entorno o un gestor de secretos al arrancar." },
    ],
    hints: [
      "Desde Spring Boot 2.4 la clave correcta es `spring.config.activate.on-profile`; `spring.profiles` en un documento está obsoleta.",
      "`include` acepta una lista separada por comas: `include: health,info,prometheus`.",
    ],
    starterCode: `spring:
  application:
    name:
management:
  endpoints:
    web:
      exposure:
        include: "*"
`,
    solution: `spring:
  application:
    name: pedidos-api
management:
  endpoints:
    web:
      exposure:
        include: health,info,prometheus
  endpoint:
    health:
      probes:
        enabled: true
---
spring:
  config:
    activate:
      on-profile: prod
  datasource:
    url: \${DB_URL}
    username: \${DB_USER}
    password: \${DB_PASSWORD}
management:
  endpoint:
    health:
      show-details: never
`,
    checks: [
      {
        name: "el documento base define spring.application.name",
        test: (ctx) => {
          const n = get(baseDoc(ctx), "spring.application.name");
          return typeof n === "string" && n.trim().length > 0 ? true : "Define `spring.application.name` con un nombre en el documento base (sin perfil).";
        },
      },
      {
        name: "Actuator expone health y ningún endpoint peligroso",
        test: (ctx) => {
          for (const d of docs(ctx)) {
            const ex = exposure(d);
            if (ex.some((e) => e === "*" || e === "env" || e === "heapdump" || e === "shutdown")) {
              return "No expongas `*`, `env`, `heapdump` ni `shutdown`: lista solo endpoints seguros como `health,info,prometheus`.";
            }
          }
          return exposure(baseDoc(ctx)).includes("health") ? true : "En el documento base, incluye `health` en `management.endpoints.web.exposure.include`.";
        },
      },
    ],
    hiddenChecks: [
      {
        name: "existe un documento para el perfil prod",
        test: (ctx) => (prodDoc(ctx) ? true : "Agrega un segundo documento (`---`) con `spring.config.activate.on-profile: prod`."),
      },
      {
        name: "el datasource de prod usa placeholders",
        test: (ctx) => {
          const p = prodDoc(ctx);
          if (!p) return "Falta el documento del perfil prod.";
          const ds = get(p, "spring.datasource");
          if (!isObj(ds)) return "Configura `spring.datasource` dentro del perfil prod.";
          for (const k of ["url", "username", "password"]) {
            if (!isPlaceholder(ds[k])) return `\`spring.datasource.${k}\` debe ser un placeholder como \`\${DB_${k === "url" ? "URL" : k.toUpperCase()}}\`, no un valor fijo.`;
          }
          return true;
        },
      },
      {
        name: "prod no muestra detalles de health a anónimos",
        test: (ctx) => {
          const v = get(prodDoc(ctx), "management.endpoint.health.show-details");
          return v === "never" || v === "when-authorized" ? true : "En prod, usa `management.endpoint.health.show-details: never` o `when-authorized`.";
        },
      },
      {
        name: "probes de liveness/readiness activadas",
        test: (ctx) =>
          get(baseDoc(ctx), "management.endpoint.health.probes.enabled") === true || get(prodDoc(ctx), "management.endpoint.health.probes.enabled") === true
            ? true
            : "Activa `management.endpoint.health.probes.enabled: true` para exponer `/actuator/health/liveness` y `/readiness`.",
      },
    ],
  },

  // ── 4) Contenedor de inyección de dependencias ──
  {
    id: "spring-contenedor-di",
    skillId: "spring",
    kind: "io",
    language: "java",
    title: "Un mini contenedor de inyección de dependencias",
    difficulty: 3,
    minutes: 30,
    prompt: [
      { type: "p", text: "Cuando arranca el `ApplicationContext`, Spring instancia los beans singleton y, antes de crear cada uno, resuelve recursivamente sus dependencias de constructor. Vas a simular ese proceso." },
      { type: "p", text: "La primera línea trae `n`. Siguen `n` definiciones `bean: dep1 dep2 ...` (las dependencias del constructor, en orden; la lista puede estar vacía). Algoritmo:" },
      { type: "list", ordered: true, items: [
        "Recorre los beans en orden de declaración y pide cada uno con `getBean`.",
        "`getBean(x)`: si ya existe, reutilízalo (singleton). Si no, resuelve sus dependencias en orden con `getBean` y luego créalo (anótalo en la lista de creados).",
        "Si una dependencia no está definida, el contexto falla con `NoSuchBeanDefinitionException: dep (requerido por bean)`.",
        "Si al pedir un bean ya está en creación, hay una dependencia circular: `BeanCurrentlyInCreationException: a -> b -> a` (el camino desde la primera aparición del bean en la pila hasta repetirlo).",
      ] },
      { type: "p", text: "Si el contexto arranca, imprime los beans en orden de creación, uno por línea. Si falla, imprime **solo** la línea del primer error encontrado." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
4
orderController: orderService
orderService: orderRepository paymentClient
orderRepository:
paymentClient:
Salida:
orderRepository
paymentClient
orderService
orderController` },
      { type: "callout", tone: "info", text: "Spring Boot prohíbe las referencias circulares por defecto desde la versión 2.6 (`spring.main.allow-circular-references=false`). Con inyección por constructor no hay forma de resolverlas: es una señal de diseño que conviene corregir." },
    ],
    hints: [
      "Usa una `ArrayList` como pila de beans en creación: si `x` ya está en ella, `subList(indexOf(x), size())` te da el camino del ciclo.",
      "Lanza una excepción propia para abortar desde cualquier profundidad de la recursión y atrápala en `main`.",
    ],
    starterCode: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static Map<String, List<String>> definiciones = new LinkedHashMap<>();
    static List<String> creados = new ArrayList<>();

    static void getBean(String nombre) {
        // tu código aquí
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(in.readLine().trim());
        for (int i = 0; i < n; i++) {
            String[] partes = in.readLine().split(":", 2);
            List<String> deps = new ArrayList<>();
            if (partes.length > 1 && !partes[1].isBlank()) deps.addAll(Arrays.asList(partes[1].trim().split("\\s+")));
            definiciones.put(partes[0].trim(), deps);
        }
        // arranca el contexto e imprime el resultado
    }
}
`,
    solution: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static final class ContextException extends RuntimeException {
        ContextException(String msg) { super(msg); }
    }

    static Map<String, List<String>> definiciones = new LinkedHashMap<>();
    static List<String> creados = new ArrayList<>();
    static Set<String> singletons = new HashSet<>();
    static List<String> enCreacion = new ArrayList<>();

    static void getBean(String nombre) {
        if (singletons.contains(nombre)) return;
        int idx = enCreacion.indexOf(nombre);
        if (idx >= 0) {
            List<String> camino = new ArrayList<>(enCreacion.subList(idx, enCreacion.size()));
            camino.add(nombre);
            throw new ContextException("BeanCurrentlyInCreationException: " + String.join(" -> ", camino));
        }
        enCreacion.add(nombre);
        for (String dep : definiciones.get(nombre)) {
            if (!definiciones.containsKey(dep)) {
                throw new ContextException("NoSuchBeanDefinitionException: " + dep + " (requerido por " + nombre + ")");
            }
            getBean(dep);
        }
        enCreacion.remove(enCreacion.size() - 1);
        singletons.add(nombre);
        creados.add(nombre);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(in.readLine().trim());
        for (int i = 0; i < n; i++) {
            String[] partes = in.readLine().split(":", 2);
            List<String> deps = new ArrayList<>();
            if (partes.length > 1 && !partes[1].isBlank()) deps.addAll(Arrays.asList(partes[1].trim().split("\\s+")));
            definiciones.put(partes[0].trim(), deps);
        }
        try {
            for (String nombre : definiciones.keySet()) getBean(nombre);
            System.out.println(String.join("\n", creados));
        } catch (ContextException e) {
            System.out.println(e.getMessage());
        }
    }
}
`,
    tests: [
      { name: "ejemplo", input: "4\norderController: orderService\norderService: orderRepository paymentClient\norderRepository:\npaymentClient:\n", expected: "orderRepository\npaymentClient\norderService\norderController\n" },
      { name: "ciclo", input: "3\na: b\nb: c\nc: a\n", expected: "BeanCurrentlyInCreationException: a -> b -> c -> a\n" },
    ],
    hiddenTests: [
      { name: "bean faltante", input: "2\nuserService: userRepository mailSender\nuserRepository:\n", expected: "NoSuchBeanDefinitionException: mailSender (requerido por userService)\n" },
      { name: "singleton compartido", input: "4\nreportService: clock dataSource\nauditService: clock\nclock:\ndataSource: clock\n", expected: "clock\ndataSource\nreportService\nauditService\n" },
      { name: "autorreferencia", input: "2\nok:\nyo: yo\n", expected: "BeanCurrentlyInCreationException: yo -> yo\n" },
      { name: "ciclo profundo que no empieza en la raíz", input: "4\nweb: service\nservice: repo\nrepo: cache\ncache: repo\n", expected: "BeanCurrentlyInCreationException: repo -> cache -> repo\n" },
      { name: "el primer error gana", input: "3\na: x\nb: b\nc:\n", expected: "NoSuchBeanDefinitionException: x (requerido por a)\n" },
    ],
  },

  // ── 5) Reglas de rollback de @Transactional ──
  {
    id: "spring-rollback-transaccional",
    skillId: "spring",
    kind: "io",
    language: "java",
    title: "Simular las reglas de rollback de @Transactional",
    difficulty: 3,
    minutes: 30,
    prompt: [
      { type: "p", text: "Por defecto, `@Transactional` hace **rollback** ante excepciones no verificadas (`RuntimeException` y `Error`) pero hace **commit** ante excepciones verificadas, salvo que declares `rollbackFor = Exception.class`. Es una de las sorpresas más comunes en Spring. Simula un servicio de transferencias que respete esas reglas." },
      { type: "p", text: "La primera línea trae las cuentas iniciales `A=100 B=50 ...`. La segunda, `t`. Siguen `t` transacciones, una por línea: opcionalmente la palabra `rollbackFor` y luego operaciones `ORIGEN->DESTINO:monto` (monto entero positivo) separadas por espacios. Cada operación se ejecuta en orden y la transacción se detiene en la primera excepción:" },
      { type: "list", items: [
        "Si el origen o el destino no existen: `CuentaNoEncontradaException` (**verificada**, `extends Exception`).",
        "Si el saldo del origen es menor que el monto: `SaldoInsuficienteException` (**no verificada**, `extends RuntimeException`).",
      ] },
      { type: "p", text: "Imprime por transacción `txN COMMIT` si no hubo excepción, `txN ROLLBACK (NombreExcepcion)` si se deshace todo y `txN COMMIT (NombreExcepcion)` si la excepción no provoca rollback y quedan aplicadas las operaciones previas. Al final imprime las cuentas como `NOMBRE=saldo` en orden alfabético, una por línea." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
A=100 B=50
3
A->B:30 B->A:10
A->B:50 B->A:500
A->B:10 A->Z:5
Salida:
tx1 COMMIT
tx2 ROLLBACK (SaldoInsuficienteException)
tx3 COMMIT (CuentaNoEncontradaException)
A=70
B=80` },
      { type: "callout", tone: "warning", text: "La tx3 muestra el peligro real: se aplicó la mitad de la operación de negocio. En código de producción, declara `rollbackFor = Exception.class` o usa excepciones no verificadas para los errores de dominio." },
    ],
    hints: [
      "Antes de cada transacción, copia el mapa de saldos (`new TreeMap<>(saldos)`); si toca rollback, restaura la copia.",
      "Declara las dos excepciones de verdad y usa `catch (RuntimeException e)` y `catch (Exception e)` para aplicar las reglas.",
    ],
    starterCode: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static class CuentaNoEncontradaException extends Exception {
        CuentaNoEncontradaException(String c) { super(c); }
    }
    static class SaldoInsuficienteException extends RuntimeException {
        SaldoInsuficienteException(String c) { super(c); }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        TreeMap<String, Long> saldos = new TreeMap<>();
        for (String par : in.readLine().trim().split("\\s+")) {
            String[] kv = par.split("=");
            saldos.put(kv[0], Long.parseLong(kv[1]));
        }
        int t = Integer.parseInt(in.readLine().trim());
        for (int i = 1; i <= t; i++) {
            String[] tokens = in.readLine().trim().split("\\s+");
            // tu código aquí: ejecuta la transacción y aplica las reglas de rollback
        }
    }
}
`,
    solution: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static class CuentaNoEncontradaException extends Exception {
        CuentaNoEncontradaException(String c) { super(c); }
    }
    static class SaldoInsuficienteException extends RuntimeException {
        SaldoInsuficienteException(String c) { super(c); }
    }

    static void transferir(Map<String, Long> saldos, String op) throws CuentaNoEncontradaException {
        String[] partes = op.split("->|:");
        String origen = partes[0], destino = partes[1];
        long monto = Long.parseLong(partes[2]);
        if (!saldos.containsKey(origen)) throw new CuentaNoEncontradaException(origen);
        if (!saldos.containsKey(destino)) throw new CuentaNoEncontradaException(destino);
        if (saldos.get(origen) < monto) throw new SaldoInsuficienteException(origen);
        saldos.merge(origen, -monto, Long::sum);
        saldos.merge(destino, monto, Long::sum);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        TreeMap<String, Long> saldos = new TreeMap<>();
        for (String par : in.readLine().trim().split("\\s+")) {
            String[] kv = par.split("=");
            saldos.put(kv[0], Long.parseLong(kv[1]));
        }
        int t = Integer.parseInt(in.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= t; i++) {
            List<String> tokens = new ArrayList<>(Arrays.asList(in.readLine().trim().split("\\s+")));
            boolean rollbackFor = !tokens.isEmpty() && tokens.get(0).equals("rollbackFor");
            if (rollbackFor) tokens.remove(0);
            TreeMap<String, Long> snapshot = new TreeMap<>(saldos);
            String resultado;
            try {
                for (String op : tokens) {
                    if (!op.isEmpty()) transferir(saldos, op);
                }
                resultado = "COMMIT";
            } catch (RuntimeException e) {
                saldos = snapshot;
                resultado = "ROLLBACK (" + e.getClass().getSimpleName() + ")";
            } catch (Exception e) {
                if (rollbackFor) {
                    saldos = snapshot;
                    resultado = "ROLLBACK (" + e.getClass().getSimpleName() + ")";
                } else {
                    resultado = "COMMIT (" + e.getClass().getSimpleName() + ")";
                }
            }
            out.append("tx").append(i).append(' ').append(resultado).append('\n');
        }
        saldos.forEach((c, s) -> out.append(c).append('=').append(s).append('\n'));
        System.out.print(out);
    }
}
`,
    tests: [
      { name: "ejemplo", input: "A=100 B=50\n3\nA->B:30 B->A:10\nA->B:50 B->A:500\nA->B:10 A->Z:5\n", expected: "tx1 COMMIT\ntx2 ROLLBACK (SaldoInsuficienteException)\ntx3 COMMIT (CuentaNoEncontradaException)\nA=70\nB=80\n" },
      { name: "rollbackFor con excepción verificada", input: "A=10 B=0\n1\nrollbackFor A->B:5 B->X:1\n", expected: "tx1 ROLLBACK (CuentaNoEncontradaException)\nA=10\nB=0\n" },
    ],
    hiddenTests: [
      { name: "rollbackFor sin errores hace commit", input: "A=10 B=0\n1\nrollbackFor A->B:10\n", expected: "tx1 COMMIT\nA=0\nB=10\n" },
      { name: "saldo exacto permitido y luego insuficiente", input: "A=5 B=0 C=0\n2\nA->B:5\nB->C:3 B->C:3\n", expected: "tx1 COMMIT\ntx2 ROLLBACK (SaldoInsuficienteException)\nA=0\nB=5\nC=0\n" },
      { name: "origen desconocido primero", input: "M=1 N=1\n1\nQ->M:1 M->N:1\n", expected: "tx1 COMMIT (CuentaNoEncontradaException)\nM=1\nN=1\n" },
      { name: "montos grandes y orden alfabético", input: "zeta=5000000000 alfa=0\n2\nzeta->alfa:4000000000\nalfa->zeta:1 alfa->zeta:4000000000\n", expected: "tx1 COMMIT\ntx2 ROLLBACK (SaldoInsuficienteException)\nalfa=4000000000\nzeta=1000000000\n" },
      { name: "la excepción detiene las operaciones siguientes", input: "A=10 B=10\n1\nA->B:1 A->Y:1 A->B:5\n", expected: "tx1 COMMIT (CuentaNoEncontradaException)\nA=9\nB=11\n" },
    ],
  },
];

export default exercises;
