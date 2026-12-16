import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  // ── 1) Colecciones: frecuencia de palabras ──
  {
    id: "java-frecuencia-de-palabras",
    skillId: "java",
    kind: "io",
    language: "java",
    title: "Las k palabras más frecuentes",
    difficulty: 1,
    minutes: 15,
    prompt: [
      { type: "p", text: "La primera línea trae un entero `k`. El resto de la entrada (una o varias líneas) es texto libre. Imprime las `k` palabras más frecuentes, una por línea, con el formato `palabra cantidad`." },
      { type: "list", items: [
        "Una **palabra** es una secuencia máxima de letras o dígitos Unicode (`\\p{L}` y `\\p{N}`); todo lo demás separa palabras.",
        "Compara sin distinguir mayúsculas: convierte a minúsculas con `toLowerCase(Locale.ROOT)`.",
        "Ordena por cantidad descendente y, en empate, por la palabra en orden de `String.compareTo`.",
        "Si hay menos de `k` palabras distintas, imprime todas. Si no hay ninguna, imprime `(sin palabras)`.",
      ] },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
2
El perro y el gato. ¡El perro!
Salida:
el 3
perro 2` },
      { type: "callout", tone: "info", text: "Lee y escribe en UTF-8 de forma explícita (el código inicial ya lo hace) para que las tildes y la ñ no se rompan según el locale de la máquina." },
    ],
    hints: [
      "`Map.merge(palabra, 1, Integer::sum)` cuenta en una sola línea.",
      "`Map.Entry.<String, Integer>comparingByValue().reversed().thenComparing(Map.Entry.comparingByKey())` resuelve el orden.",
    ],
    starterCode: String.raw`import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
        PrintWriter out = new PrintWriter(new OutputStreamWriter(System.out, StandardCharsets.UTF_8));
        int k = Integer.parseInt(in.readLine().trim());
        // tu código aquí: cuenta las palabras del resto de líneas
        out.flush();
    }
}
`,
    solution: String.raw`import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
        PrintWriter out = new PrintWriter(new OutputStreamWriter(System.out, StandardCharsets.UTF_8));
        int k = Integer.parseInt(in.readLine().trim());
        Map<String, Integer> freq = new HashMap<>();
        String line;
        while ((line = in.readLine()) != null) {
            for (String w : line.toLowerCase(Locale.ROOT).split("[^\\p{L}\\p{N}]+")) {
                if (!w.isEmpty()) freq.merge(w, 1, Integer::sum);
            }
        }
        if (freq.isEmpty()) {
            out.println("(sin palabras)");
        } else {
            freq.entrySet().stream()
                .sorted(Map.Entry.<String, Integer>comparingByValue().reversed()
                    .thenComparing(Map.Entry.comparingByKey()))
                .limit(k)
                .forEach(e -> out.println(e.getKey() + " " + e.getValue()));
        }
        out.flush();
    }
}
`,
    tests: [
      { name: "ejemplo", input: "2\nEl perro y el gato. ¡El perro!\n", expected: "el 3\nperro 2\n" },
      { name: "empates alfabéticos", input: "3\nc b a c b a\n", expected: "a 2\nb 2\nc 2\n" },
    ],
    hiddenTests: [
      { name: "sin palabras", input: "5\n... ¡¿?! ---\n", expected: "(sin palabras)\n" },
      { name: "unicode y mayúsculas", input: "2\nÑandú ñandú ÑANDÚ árbol\nÁrbol\n", expected: "ñandú 3\nárbol 2\n" },
      { name: "k mayor que palabras distintas", input: "10\nuno dos dos\n", expected: "dos 2\nuno 1\n" },
      { name: "dígitos y varias líneas", input: "2\njava21 es java21\n\nes java21\n", expected: "java21 3\nes 2\n" },
    ],
  },

  // ── 2) Records, sealed interfaces y pattern matching ──
  {
    id: "java-figuras-sealed-records",
    skillId: "java",
    kind: "io",
    language: "java",
    title: "Áreas con records y sealed interfaces",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "Modela figuras con una `sealed interface Figura` y tres `record`: `Circulo(r)`, `Rectangulo(ancho, alto)` y `Triangulo(base, altura)`. Calcula el área con un `switch` con pattern matching (sin `default`: el compilador verifica que cubriste todos los casos)." },
      { type: "p", text: "La primera línea trae `n`. Siguen `n` líneas con una letra y sus medidas: `C r`, `R ancho alto` o `T base altura` (números decimales con punto). Por cada figura imprime `circulo A`, `rectangulo A` o `triangulo A` con el área en **dos decimales**. Si la letra es desconocida o alguna medida es negativa, imprime `invalida` y no la sumes. Al final imprime `total T` con la suma de las áreas válidas en dos decimales." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
3
C 1
R 2 3.5
T 4 3
Salida:
circulo 3.14
rectangulo 7.00
triangulo 6.00
total 16.14` },
      { type: "callout", tone: "warning", text: "Formatea con `String.format(Locale.ROOT, \"%.2f\", x)`: con el locale por defecto podrías obtener una coma decimal en algunas máquinas." },
    ],
    hints: [
      "`case Circulo c -> Math.PI * c.r() * c.r();` dentro de un `switch` de expresión.",
      "Los records anidados son implícitamente `static`; puedes declararlos dentro de `Main`.",
    ],
    starterCode: String.raw`import java.io.*;
import java.util.*;

public class Main {
    sealed interface Figura permits Circulo, Rectangulo, Triangulo {}
    record Circulo(double r) implements Figura {}
    record Rectangulo(double ancho, double alto) implements Figura {}
    record Triangulo(double base, double altura) implements Figura {}

    static double area(Figura f) {
        // tu código aquí: usa switch con pattern matching
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(in.readLine().trim());
        // lee cada figura, imprime su área y el total
    }
}
`,
    solution: String.raw`import java.io.*;
import java.util.*;

public class Main {
    sealed interface Figura permits Circulo, Rectangulo, Triangulo {}
    record Circulo(double r) implements Figura {}
    record Rectangulo(double ancho, double alto) implements Figura {}
    record Triangulo(double base, double altura) implements Figura {}

    static double area(Figura f) {
        return switch (f) {
            case Circulo c -> Math.PI * c.r() * c.r();
            case Rectangulo r -> r.ancho() * r.alto();
            case Triangulo t -> t.base() * t.altura() / 2.0;
        };
    }

    static String nombre(Figura f) {
        return switch (f) {
            case Circulo c -> "circulo";
            case Rectangulo r -> "rectangulo";
            case Triangulo t -> "triangulo";
        };
    }

    static String fmt(double x) {
        return String.format(Locale.ROOT, "%.2f", x);
    }

    static Optional<Figura> parse(String[] p) {
        double[] m = new double[p.length - 1];
        for (int i = 1; i < p.length; i++) {
            m[i - 1] = Double.parseDouble(p[i]);
            if (m[i - 1] < 0) return Optional.empty();
        }
        return switch (p[0]) {
            case "C" -> m.length == 1 ? Optional.of(new Circulo(m[0])) : Optional.empty();
            case "R" -> m.length == 2 ? Optional.of(new Rectangulo(m[0], m[1])) : Optional.empty();
            case "T" -> m.length == 2 ? Optional.of(new Triangulo(m[0], m[1])) : Optional.empty();
            default -> Optional.empty();
        };
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(in.readLine().trim());
        double total = 0;
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String[] p = in.readLine().trim().split("\\s+");
            Optional<Figura> f = parse(p);
            if (f.isEmpty()) {
                sb.append("invalida\n");
                continue;
            }
            double a = area(f.get());
            total += a;
            sb.append(nombre(f.get())).append(' ').append(fmt(a)).append('\n');
        }
        sb.append("total ").append(fmt(total)).append('\n');
        System.out.print(sb);
    }
}
`,
    tests: [
      { name: "ejemplo", input: "3\nC 1\nR 2 3.5\nT 4 3\n", expected: "circulo 3.14\nrectangulo 7.00\ntriangulo 6.00\ntotal 16.14\n" },
      { name: "una figura inválida", input: "2\nX 3\nR 1 1\n", expected: "invalida\nrectangulo 1.00\ntotal 1.00\n" },
    ],
    hiddenTests: [
      { name: "medida negativa", input: "2\nC -2\nT 3 -1\n", expected: "invalida\ninvalida\ntotal 0.00\n" },
      { name: "medidas cero", input: "2\nC 0\nR 0 5\n", expected: "circulo 0.00\nrectangulo 0.00\ntotal 0.00\n" },
      { name: "valores grandes", input: "2\nR 100000 30000\nC 1000\n", expected: "rectangulo 3000000000.00\ncirculo 3141592.65\ntotal 3003141592.65\n" },
      { name: "decimales", input: "1\nT 2.5 1.5\n", expected: "triangulo 1.88\ntotal 1.88\n" },
    ],
  },

  // ── 3) Streams: agrupar ventas ──
  {
    id: "java-streams-resumen-de-ventas",
    skillId: "java",
    kind: "io",
    language: "java",
    title: "Resumen de ventas con streams",
    difficulty: 2,
    minutes: 20,
    prompt: [
      { type: "p", text: "La primera línea trae `n`. Siguen `n` líneas `categoria monto`, donde `monto` es un entero en centavos (puede ser muy grande). Agrupa por categoría y, por cada una, imprime `categoria total=T n=C prom=P`, donde `T` es la suma, `C` la cantidad de ventas y `P` el promedio con **dos decimales**." },
      { type: "p", text: "Ordena por `total` descendente y, en empate, por categoría ascendente. Si `n` es 0, imprime `sin ventas`." },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
4
libros 1500
juegos 6000
libros 2500
musica 999
Salida:
juegos total=6000 n=1 prom=6000.00
libros total=4000 n=2 prom=2000.00
musica total=999 n=1 prom=999.00` },
      { type: "callout", tone: "warning", text: "Cuidado con el desbordamiento: tres ventas de 2000000000 no caben en un `int`. Usa `long` y `Collectors.summingLong`." },
    ],
    hints: [
      "`Collectors.groupingBy(Venta::categoria, Collectors.toList())` y luego calcula total y cantidad por grupo.",
      "Un `record Venta(String categoria, long monto)` hace el código más legible que trabajar con arrays.",
    ],
    starterCode: String.raw`import java.io.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    record Venta(String categoria, long monto) {}

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(in.readLine().trim());
        List<Venta> ventas = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String[] p = in.readLine().trim().split("\\s+");
            ventas.add(new Venta(p[0], Long.parseLong(p[1])));
        }
        // tu código aquí
    }
}
`,
    solution: String.raw`import java.io.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    record Venta(String categoria, long monto) {}
    record Resumen(String categoria, long total, long cantidad) {
        double promedio() { return (double) total / cantidad; }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(in.readLine().trim());
        List<Venta> ventas = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String[] p = in.readLine().trim().split("\\s+");
            ventas.add(new Venta(p[0], Long.parseLong(p[1])));
        }
        if (ventas.isEmpty()) {
            System.out.println("sin ventas");
            return;
        }
        Map<String, List<Venta>> grupos = ventas.stream()
            .collect(Collectors.groupingBy(Venta::categoria));
        String salida = grupos.entrySet().stream()
            .map(e -> new Resumen(
                e.getKey(),
                e.getValue().stream().mapToLong(Venta::monto).sum(),
                e.getValue().size()))
            .sorted(Comparator.comparingLong(Resumen::total).reversed()
                .thenComparing(Resumen::categoria))
            .map(r -> r.categoria() + " total=" + r.total() + " n=" + r.cantidad()
                + " prom=" + String.format(Locale.ROOT, "%.2f", r.promedio()))
            .collect(Collectors.joining("\n"));
        System.out.println(salida);
    }
}
`,
    tests: [
      { name: "ejemplo", input: "4\nlibros 1500\njuegos 6000\nlibros 2500\nmusica 999\n", expected: "juegos total=6000 n=1 prom=6000.00\nlibros total=4000 n=2 prom=2000.00\nmusica total=999 n=1 prom=999.00\n" },
      { name: "sin ventas", input: "0\n", expected: "sin ventas\n" },
    ],
    hiddenTests: [
      { name: "desbordamiento de int", input: "3\nautos 2000000000\nautos 2000000000\nautos 2000000000\n", expected: "autos total=6000000000 n=3 prom=2000000000.00\n" },
      { name: "empate por total", input: "3\nzeta 100\nalfa 50\nalfa 50\n", expected: "alfa total=100 n=2 prom=50.00\nzeta total=100 n=1 prom=100.00\n" },
      { name: "promedio no entero", input: "3\nx 1\nx 2\nx 2\n", expected: "x total=5 n=3 prom=1.67\n" },
      { name: "montos negativos (devoluciones)", input: "3\nropa 500\nropa -700\ncomida 10\n", expected: "comida total=10 n=1 prom=10.00\nropa total=-200 n=2 prom=-100.00\n" },
    ],
  },

  // ── 4) Caché LRU con LinkedHashMap ──
  {
    id: "java-cache-lru",
    skillId: "java",
    kind: "io",
    language: "java",
    title: "Caché LRU con LinkedHashMap",
    difficulty: 3,
    minutes: 25,
    prompt: [
      { type: "p", text: "Implementa una caché **LRU** (Least Recently Used) de capacidad fija. La primera línea trae la capacidad `c` (≥ 1). Cada línea siguiente es una operación:" },
      { type: "list", items: [
        "`PUT clave valor`: guarda o actualiza el valor (entero). La clave pasa a ser la más reciente. Si se supera la capacidad, se expulsa la menos usada recientemente.",
        "`GET clave`: imprime el valor o `-1` si no está. Un acierto convierte la clave en la más reciente.",
        "`DUMP`: imprime las claves de la menos a la más reciente separadas por espacios, o `(vacia)`.",
      ] },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
2
PUT a 1
PUT b 2
GET a
PUT c 3
GET b
DUMP
Salida:
1
-1
a c` },
      { type: "callout", tone: "tip", text: "`new LinkedHashMap<>(16, 0.75f, true)` mantiene el **orden de acceso**, y sobrescribir `removeEldestEntry` te da la expulsión automática. Es exactamente cómo se construyen muchas cachés simples en producción." },
    ],
    hints: [
      "Crea una subclase anónima o una clase `Lru<K, V> extends LinkedHashMap<K, V>`.",
      "Ojo: `containsKey` no actualiza el orden de acceso, pero `get` y `put` sí.",
    ],
    starterCode: String.raw`import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int capacidad = Integer.parseInt(in.readLine().trim());
        String line;
        while ((line = in.readLine()) != null) {
            if (line.isBlank()) continue;
            String[] p = line.trim().split("\\s+");
            // tu código aquí: PUT, GET y DUMP
        }
    }
}
`,
    solution: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static final class Lru<K, V> extends LinkedHashMap<K, V> {
        private final int capacidad;

        Lru(int capacidad) {
            super(16, 0.75f, true);
            this.capacidad = capacidad;
        }

        @Override
        protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
            return size() > capacidad;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int capacidad = Integer.parseInt(in.readLine().trim());
        Lru<String, Integer> cache = new Lru<>(capacidad);
        StringBuilder out = new StringBuilder();
        String line;
        while ((line = in.readLine()) != null) {
            if (line.isBlank()) continue;
            String[] p = line.trim().split("\\s+");
            switch (p[0]) {
                case "PUT" -> cache.put(p[1], Integer.parseInt(p[2]));
                case "GET" -> {
                    Integer v = cache.get(p[1]);
                    out.append(v == null ? -1 : v).append('\n');
                }
                case "DUMP" -> out.append(cache.isEmpty() ? "(vacia)" : String.join(" ", cache.keySet())).append('\n');
                default -> throw new IllegalArgumentException("operación desconocida: " + p[0]);
            }
        }
        System.out.print(out);
    }
}
`,
    tests: [
      { name: "ejemplo", input: "2\nPUT a 1\nPUT b 2\nGET a\nPUT c 3\nGET b\nDUMP\n", expected: "1\n-1\na c\n" },
      { name: "actualizar valor", input: "2\nPUT x 1\nPUT x 5\nGET x\nDUMP\n", expected: "5\nx\n" },
    ],
    hiddenTests: [
      { name: "capacidad 1", input: "1\nPUT a 1\nPUT b 2\nGET a\nGET b\nDUMP\n", expected: "-1\n2\nb\n" },
      { name: "caché vacía", input: "3\nGET z\nDUMP\n", expected: "-1\n(vacia)\n" },
      { name: "PUT existente refresca el orden", input: "2\nPUT a 1\nPUT b 2\nPUT a 3\nPUT c 4\nDUMP\nGET b\nGET a\n", expected: "a c\n-1\n3\n" },
      { name: "GET fallido no altera el orden", input: "3\nPUT a 1\nPUT b 2\nPUT c 3\nGET q\nGET a\nPUT d 4\nDUMP\n", expected: "-1\n1\nc a d\n" },
      { name: "valores negativos", input: "2\nPUT t -7\nGET t\nPUT u 0\nGET u\n", expected: "-7\n0\n" },
    ],
  },

  // ── 5) Orden de build de módulos (grafo dirigido) ──
  {
    id: "java-orden-de-build-de-modulos",
    skillId: "java",
    kind: "io",
    language: "java",
    title: "Orden de build de un proyecto multimódulo",
    difficulty: 3,
    minutes: 30,
    prompt: [
      { type: "p", text: "En un proyecto Maven o Gradle multimódulo, cada módulo debe compilarse después de sus dependencias (así trabaja el **reactor** de Maven). Calcula un orden de build válido." },
      { type: "p", text: "La primera línea trae `n` (≥ 1). Siguen `n` líneas `modulo: dep1 dep2 ...` (la lista puede estar vacía y puede repetir dependencias). Reglas:" },
      { type: "list", ordered: true, items: [
        "Recorre las líneas en orden y, dentro de cada una, sus dependencias en orden: si alguna no está declarada como módulo, imprime solo `ERROR: dependencia desconocida X en M` (la primera que encuentres) y termina.",
        "Si hay un ciclo (incluida una dependencia de un módulo consigo mismo), imprime solo `ERROR: ciclo detectado`.",
        "Si no, imprime los módulos uno por línea. Cuando varios estén listos a la vez, elige siempre el menor alfabéticamente (`String.compareTo`).",
      ] },
      { type: "h2", text: "Ejemplo" },
      { type: "code", lang: "text", code: `Entrada:
4
app: web core
web: core
core:
cli: core
Salida:
core
cli
web
app` },
      { type: "callout", tone: "info", text: "Es el algoritmo de Kahn para ordenamiento topológico con una `PriorityQueue` como cola de módulos listos." },
    ],
    hints: [
      "Calcula el grado de entrada (número de dependencias distintas) y un mapa inverso dependencia → dependientes.",
      "Si al terminar procesaste menos de `n` módulos, quedó un ciclo.",
    ],
    starterCode: String.raw`import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(in.readLine().trim());
        Map<String, Set<String>> deps = new LinkedHashMap<>();
        for (int i = 0; i < n; i++) {
            String[] partes = in.readLine().split(":", 2);
            // tu código aquí: registra el módulo y sus dependencias
        }
        // calcula e imprime el orden de build
    }
}
`,
    solution: String.raw`import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(in.readLine().trim());
        Map<String, Set<String>> deps = new LinkedHashMap<>();
        for (int i = 0; i < n; i++) {
            String[] partes = in.readLine().split(":", 2);
            String modulo = partes[0].trim();
            Set<String> ds = new LinkedHashSet<>();
            if (partes.length > 1 && !partes[1].isBlank()) {
                ds.addAll(Arrays.asList(partes[1].trim().split("\\s+")));
            }
            deps.put(modulo, ds);
        }
        for (var e : deps.entrySet()) {
            for (String d : e.getValue()) {
                if (!deps.containsKey(d)) {
                    System.out.println("ERROR: dependencia desconocida " + d + " en " + e.getKey());
                    return;
                }
            }
        }
        Map<String, Integer> pendientes = new HashMap<>();
        Map<String, List<String>> dependientes = new HashMap<>();
        for (var e : deps.entrySet()) {
            pendientes.put(e.getKey(), e.getValue().size());
            for (String d : e.getValue()) {
                dependientes.computeIfAbsent(d, k -> new ArrayList<>()).add(e.getKey());
            }
        }
        PriorityQueue<String> listos = new PriorityQueue<>();
        pendientes.forEach((m, c) -> { if (c == 0) listos.add(m); });
        List<String> orden = new ArrayList<>();
        while (!listos.isEmpty()) {
            String m = listos.poll();
            orden.add(m);
            for (String dep : dependientes.getOrDefault(m, List.of())) {
                if (pendientes.merge(dep, -1, Integer::sum) == 0) listos.add(dep);
            }
        }
        if (orden.size() < deps.size()) {
            System.out.println("ERROR: ciclo detectado");
        } else {
            System.out.println(String.join("\n", orden));
        }
    }
}
`,
    tests: [
      { name: "ejemplo", input: "4\napp: web core\nweb: core\ncore:\ncli: core\n", expected: "core\ncli\nweb\napp\n" },
      { name: "ciclo", input: "2\na: b\nb: a\n", expected: "ERROR: ciclo detectado\n" },
    ],
    hiddenTests: [
      { name: "dependencia desconocida", input: "3\napi: dominio\ndominio: utils\nweb: api\n", expected: "ERROR: dependencia desconocida utils en dominio\n" },
      { name: "autodependencia", input: "2\nx:\ny: y\n", expected: "ERROR: ciclo detectado\n" },
      { name: "sin dependencias, orden alfabético", input: "3\nzeta:\nalfa:\nmedio:\n", expected: "alfa\nmedio\nzeta\n" },
      { name: "dependencias repetidas", input: "2\napp: lib lib\nlib:\n", expected: "lib\napp\n" },
      { name: "ciclo parcial en grafo mayor", input: "5\na:\nb: a\nc: b e\nd: c\ne: d\n", expected: "ERROR: ciclo detectado\n" },
    ],
  },
];

export default exercises;
