import type { Exercise } from "../exercise-types";

const exercises: Exercise[] = [
  // ── 1 ──
  {
    id: "cpp-minimo-maximo-suma",
    skillId: "cpp",
    kind: "io",
    language: "cpp",
    title: "Mínimo, máximo y suma sin desbordar",
    difficulty: 1,
    minutes: 10,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae un entero `n` (1 ≤ n ≤ 200000). La segunda trae `n` enteros que pueden ser negativos y llegar hasta ±10^12. Imprime en una sola línea el mínimo, el máximo y la suma, separados por un espacio.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
5
3 -1 4 1 5
Salida:
-1 5 12`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un `int` de 32 bits no alcanza: la suma puede llegar a 2·10^17. Usa `long long` (o `std::int64_t`); el desbordamiento con signo es comportamiento indefinido.",
      },
    ],
    hints: [
      "`std::ranges::minmax` sobre un `std::vector<long long>` te da ambos extremos de una vez.",
      "`std::accumulate` necesita un valor inicial `0LL` para acumular en `long long`.",
    ],
    starterCode: String.raw`#include <iostream>
#include <vector>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> v(n);
    for (auto& x : v) std::cin >> x;
    // tu código aquí: imprime "min max suma"
    return 0;
}
`,
    solution: String.raw`#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<long long> v(n);
    for (auto& x : v) std::cin >> x;
    const auto [mn, mx] = std::ranges::minmax(v);
    const long long suma = std::accumulate(v.begin(), v.end(), 0LL);
    std::cout << mn << ' ' << mx << ' ' << suma << '\n';
    return 0;
}
`,
    tests: [
      { name: "ejemplo", input: "5\n3 -1 4 1 5\n", expected: "-1 5 12\n" },
      { name: "un elemento", input: "1\n7\n", expected: "7 7 7\n" },
    ],
    hiddenTests: [
      { name: "todos negativos", input: "4\n-5 -2 -9 -1\n", expected: "-9 -1 -17\n" },
      { name: "valores grandes (necesita 64 bits)", input: "3\n1000000000000 1000000000000 -1000000000000\n", expected: "-1000000000000 1000000000000 1000000000000\n" },
      { name: "suma que desborda int", input: "3\n2000000000 2000000000 2000000000\n", expected: "2000000000 2000000000 6000000000\n" },
      { name: "repetidos", input: "6\n0 0 0 0 0 0\n", expected: "0 0 0\n" },
    ],
  },

  // ── 2 ──
  {
    id: "cpp-parentesis-balanceados",
    skillId: "cpp",
    kind: "io",
    language: "cpp",
    title: "Paréntesis balanceados con std::stack",
    difficulty: 1,
    minutes: 12,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae `n`. Siguen `n` líneas, cada una con una expresión (puede estar vacía o contener espacios y otros caracteres). Para cada línea imprime `SI` si los delimitadores `()`, `[]` y `{}` están balanceados y bien anidados, o `NO` en caso contrario. Los demás caracteres se ignoran.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3
a[i] = (b + c) * {d}
(]
((x)
Salida:
SI
NO
NO`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Lee cada línea con `std::getline`. Después de leer `n` con `>>`, descarta el salto de línea pendiente con `std::getline` o `std::cin.ignore`.",
      },
    ],
    hints: [
      "Apila cada apertura; ante un cierre, la cima debe ser su pareja.",
      "Al final de la línea la pila tiene que estar vacía.",
    ],
    starterCode: String.raw`#include <iostream>
#include <stack>
#include <string>

bool balanceado(const std::string& s) {
    // tu código aquí
    return true;
}

int main() {
    int n;
    std::cin >> n;
    std::string linea;
    std::getline(std::cin, linea);   // descarta el resto de la primera línea
    for (int i = 0; i < n; ++i) {
        std::getline(std::cin, linea);
        std::cout << (balanceado(linea) ? "SI" : "NO") << '\n';
    }
}
`,
    solution: String.raw`#include <iostream>
#include <stack>
#include <string>

bool balanceado(const std::string& s) {
    std::stack<char> pila;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') {
            pila.push(c);
        } else if (c == ')' || c == ']' || c == '}') {
            const char esperado = c == ')' ? '(' : c == ']' ? '[' : '{';
            if (pila.empty() || pila.top() != esperado) return false;
            pila.pop();
        }
    }
    return pila.empty();
}

int main() {
    int n;
    std::cin >> n;
    std::string linea;
    std::getline(std::cin, linea);
    for (int i = 0; i < n; ++i) {
        if (!std::getline(std::cin, linea)) linea.clear();
        std::cout << (balanceado(linea) ? "SI" : "NO") << '\n';
    }
}
`,
    tests: [
      { name: "ejemplo", input: "3\na[i] = (b + c) * {d}\n(]\n((x)\n", expected: "SI\nNO\nNO\n" },
      { name: "anidado profundo", input: "2\n{[()()]}\n([)]\n", expected: "SI\nNO\n" },
    ],
    hiddenTests: [
      { name: "línea vacía", input: "2\n\nsin delimitadores\n", expected: "SI\nSI\n" },
      { name: "cierre sin apertura", input: "2\n)(\n}\n", expected: "NO\nNO\n" },
      { name: "solo aperturas", input: "1\n(((\n", expected: "NO\n" },
      { name: "con unicode", input: "2\nfunción(ñ[á]) {é}\n«(»\n", expected: "SI\nNO\n" },
    ],
  },

  // ── 3 ──
  {
    id: "cpp-frecuencia-de-palabras",
    skillId: "cpp",
    kind: "io",
    language: "cpp",
    title: "Las k palabras más frecuentes",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "La primera línea trae un entero `k` (k ≥ 1). El resto de la entrada es texto: las palabras son secuencias separadas por espacios en blanco (espacios, tabulaciones o saltos de línea) y se comparan tal cual, distinguiendo mayúsculas. Imprime las `k` palabras más frecuentes, una por línea, con el formato `palabra cantidad`.",
      },
      {
        type: "p",
        text: "Ordena por cantidad descendente y, en caso de empate, por orden lexicográfico ascendente de `std::string` (comparación por bytes). Si hay menos de `k` palabras distintas, imprime todas. Si no hay palabras, no imprimas nada.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
2
el perro y el gato y el loro
Salida:
el 3
y 2`,
      },
      {
        type: "callout",
        tone: "info",
        text: "Combina `std::unordered_map<std::string, int>` para contar con un `std::vector` de pares para ordenar una sola vez al final.",
      },
    ],
    hints: [
      "`while (std::cin >> palabra)` lee palabra por palabra ignorando todo el espacio en blanco.",
      "Con `std::ranges::sort` y una lambda que compare `(-cantidad, palabra)` resuelves el desempate.",
    ],
    starterCode: String.raw`#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>

int main() {
    std::size_t k;
    std::cin >> k;
    std::unordered_map<std::string, int> conteo;
    std::string palabra;
    while (std::cin >> palabra) {
        // tu código aquí
    }
    // ordena y muestra las k más frecuentes
}
`,
    solution: String.raw`#include <algorithm>
#include <iostream>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

int main() {
    std::size_t k;
    std::cin >> k;
    std::unordered_map<std::string, int> conteo;
    std::string palabra;
    while (std::cin >> palabra) ++conteo[palabra];

    std::vector<std::pair<std::string, int>> pares(conteo.begin(), conteo.end());
    std::ranges::sort(pares, [](const auto& a, const auto& b) {
        if (a.second != b.second) return a.second > b.second;
        return a.first < b.first;
    });
    const std::size_t limite = std::min(k, pares.size());
    for (std::size_t i = 0; i < limite; ++i)
        std::cout << pares[i].first << ' ' << pares[i].second << '\n';
}
`,
    tests: [
      { name: "ejemplo", input: "2\nel perro y el gato y el loro\n", expected: "el 3\ny 2\n" },
      { name: "empates alfabéticos", input: "3\nc b a c b a d\n", expected: "a 2\nb 2\nc 2\n" },
    ],
    hiddenTests: [
      { name: "k mayor que distintas", input: "10\nhola hola mundo\n", expected: "hola 2\nmundo 1\n" },
      { name: "sin palabras", input: "3\n", expected: "" },
      { name: "mayúsculas distintas y varias líneas", input: "2\nSol sol\n\tsol   Sol\nsol\n", expected: "sol 3\nSol 2\n" },
      { name: "unicode por bytes", input: "3\nñandú árbol zorro árbol ñandú zorro\n", expected: "zorro 2\nárbol 2\nñandú 2\n" },
    ],
  },

  // ── 4 ──
  {
    id: "cpp-fusionar-intervalos",
    skillId: "cpp",
    kind: "io",
    language: "cpp",
    title: "Fusionar intervalos de reservas",
    difficulty: 2,
    minutes: 18,
    prompt: [
      {
        type: "p",
        text: "Un sistema de reservas guarda intervalos cerrados `[a, b]` con a ≤ b (pueden ser negativos y caben en `long long`). La primera línea trae `n` (0 ≤ n ≤ 100000) y siguen `n` líneas con `a b`, en cualquier orden. Fusiona los intervalos que se solapan **o se tocan** (por ejemplo `[1,3]` y `[3,5]` forman `[1,5]`, pero `[1,3]` y `[4,5]` no) e imprime los resultantes ordenados por inicio, uno por línea como `a b`. Si n es 0, no imprimas nada.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
4
8 10
1 3
2 6
15 18
Salida:
1 6
8 10
15 18`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Guarda los intervalos en un `std::vector<std::pair<long long, long long>>`: los pares se ordenan lexicográficamente sin escribir comparador.",
      },
    ],
    hints: [
      "Tras ordenar, recorre una vez: si el inicio actual es ≤ al fin del último fusionado, extiende ese fin con `std::max`.",
      "Cuidado con intervalos contenidos en otro: `[1,10]` y `[2,3]` deben dar `[1,10]`.",
    ],
    starterCode: String.raw`#include <iostream>
#include <utility>
#include <vector>

int main() {
    int n;
    std::cin >> n;
    std::vector<std::pair<long long, long long>> v(n);
    for (auto& [a, b] : v) std::cin >> a >> b;
    // tu código aquí
    for (const auto& [a, b] : v) std::cout << a << ' ' << b << '\n';
}
`,
    solution: String.raw`#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>

int main() {
    int n;
    if (!(std::cin >> n)) return 0;
    std::vector<std::pair<long long, long long>> v(n);
    for (auto& [a, b] : v) std::cin >> a >> b;
    std::ranges::sort(v);

    std::vector<std::pair<long long, long long>> res;
    res.reserve(v.size());
    for (const auto& [a, b] : v) {
        if (!res.empty() && a <= res.back().second)
            res.back().second = std::max(res.back().second, b);
        else
            res.emplace_back(a, b);
    }
    for (const auto& [a, b] : res) std::cout << a << ' ' << b << '\n';
}
`,
    tests: [
      { name: "ejemplo", input: "4\n8 10\n1 3\n2 6\n15 18\n", expected: "1 6\n8 10\n15 18\n" },
      { name: "se tocan", input: "2\n3 5\n1 3\n", expected: "1 5\n" },
    ],
    hiddenTests: [
      { name: "vacío", input: "0\n", expected: "" },
      { name: "contenido dentro de otro", input: "3\n2 3\n1 10\n4 4\n", expected: "1 10\n" },
      { name: "no se tocan", input: "2\n4 5\n1 3\n", expected: "1 3\n4 5\n" },
      { name: "negativos y grandes", input: "3\n-5000000000 -10\n-10 0\n9000000000000 9000000000001\n", expected: "-5000000000 0\n9000000000000 9000000000001\n" },
      { name: "repetidos y puntuales", input: "4\n7 7\n7 7\n7 7\n6 6\n", expected: "6 6\n7 7\n" },
    ],
  },

  // ── 5 ──
  {
    id: "cpp-cache-lru",
    skillId: "cpp",
    kind: "io",
    language: "cpp",
    title: "Caché LRU con lista e índice hash",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Implementa una caché **LRU** (Least Recently Used) de capacidad fija con operaciones O(1). La primera línea trae `capacidad q` (capacidad ≥ 1). Siguen `q` comandos, uno por línea:",
      },
      {
        type: "list",
        items: [
          "`PUT clave valor`: inserta o actualiza. Si la clave es nueva y la caché está llena, primero expulsa la entrada usada hace más tiempo. Actualizar una clave existente también la marca como usada recientemente. No imprime nada.",
          "`GET clave`: imprime el valor, o `-1` si no está. Una lectura exitosa marca la clave como usada recientemente.",
          "`SIZE`: imprime cuántas entradas hay en la caché.",
        ],
      },
      {
        type: "p",
        text: "Las claves son palabras sin espacios (pueden incluir unicode) y los valores enteros que caben en `long long`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
2 6
PUT a 1
PUT b 2
GET a
PUT c 3
GET b
GET c
Salida:
1
-1
3`,
      },
      {
        type: "callout",
        tone: "info",
        text: "El diseño clásico combina `std::list<std::pair<std::string, long long>>` (orden de uso, el frente es el más reciente) con `std::unordered_map<std::string, std::list<...>::iterator>`. `std::list::splice` mueve un nodo al frente en O(1) **sin invalidar iteradores**, por eso los del mapa siguen siendo válidos.",
      },
    ],
    hints: [
      "En `GET` exitoso y en `PUT` de una clave existente, haz `lista.splice(lista.begin(), lista, it)`.",
      "Para expulsar: toma `lista.back()`, bórralo del mapa y luego haz `pop_back()`.",
    ],
    starterCode: String.raw`#include <iostream>
#include <list>
#include <string>
#include <unordered_map>
#include <utility>

class CacheLRU {
public:
    explicit CacheLRU(std::size_t capacidad) : capacidad_{capacidad} {}

    long long get(const std::string& clave) {
        // tu código aquí
        return -1;
    }

    void put(const std::string& clave, long long valor) {
        // tu código aquí
    }

    std::size_t size() const { return 0; }

private:
    std::size_t capacidad_;
};

int main() {
    std::size_t capacidad, q;
    std::cin >> capacidad >> q;
    CacheLRU cache{capacidad};
    std::string cmd, clave;
    long long valor;
    for (std::size_t i = 0; i < q && std::cin >> cmd; ++i) {
        if (cmd == "PUT") { std::cin >> clave >> valor; cache.put(clave, valor); }
        else if (cmd == "GET") { std::cin >> clave; std::cout << cache.get(clave) << '\n'; }
        else if (cmd == "SIZE") { std::cout << cache.size() << '\n'; }
    }
}
`,
    solution: String.raw`#include <iostream>
#include <list>
#include <string>
#include <unordered_map>
#include <utility>

class CacheLRU {
public:
    explicit CacheLRU(std::size_t capacidad) : capacidad_{capacidad} {}

    long long get(const std::string& clave) {
        auto it = indice_.find(clave);
        if (it == indice_.end()) return -1;
        orden_.splice(orden_.begin(), orden_, it->second);   // marcar como reciente
        return it->second->second;
    }

    void put(const std::string& clave, long long valor) {
        if (auto it = indice_.find(clave); it != indice_.end()) {
            it->second->second = valor;
            orden_.splice(orden_.begin(), orden_, it->second);
            return;
        }
        if (orden_.size() == capacidad_) {
            indice_.erase(orden_.back().first);
            orden_.pop_back();
        }
        orden_.emplace_front(clave, valor);
        indice_[clave] = orden_.begin();
    }

    std::size_t size() const { return orden_.size(); }

private:
    using Lista = std::list<std::pair<std::string, long long>>;
    std::size_t capacidad_;
    Lista orden_;
    std::unordered_map<std::string, Lista::iterator> indice_;
};

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    std::size_t capacidad, q;
    std::cin >> capacidad >> q;
    CacheLRU cache{capacidad};
    std::string cmd, clave;
    long long valor;
    for (std::size_t i = 0; i < q && std::cin >> cmd; ++i) {
        if (cmd == "PUT") { std::cin >> clave >> valor; cache.put(clave, valor); }
        else if (cmd == "GET") { std::cin >> clave; std::cout << cache.get(clave) << '\n'; }
        else if (cmd == "SIZE") { std::cout << cache.size() << '\n'; }
    }
}
`,
    tests: [
      { name: "ejemplo", input: "2 6\nPUT a 1\nPUT b 2\nGET a\nPUT c 3\nGET b\nGET c\n", expected: "1\n-1\n3\n" },
      { name: "actualizar no expulsa", input: "2 6\nPUT x 1\nPUT y 2\nPUT x 10\nSIZE\nGET x\nGET y\n", expected: "2\n10\n2\n" },
    ],
    hiddenTests: [
      {
        name: "actualizar marca como reciente",
        input: "2 6\nPUT a 1\nPUT b 2\nPUT a 5\nPUT c 3\nGET b\nGET a\n",
        expected: "-1\n5\n",
      },
      { name: "capacidad 1", input: "1 5\nPUT a 1\nPUT b 2\nGET a\nGET b\nSIZE\n", expected: "-1\n2\n1\n" },
      { name: "get fallido no altera", input: "2 6\nPUT a 1\nGET z\nPUT b 2\nPUT c 3\nGET a\nSIZE\n", expected: "-1\n-1\n2\n" },
      {
        name: "valores negativos, grandes y unicode",
        input: "3 7\nPUT ñu -7\nPUT café 9000000000000\nGET ñu\nPUT té 0\nPUT agua 1\nGET café\nGET ñu\n",
        expected: "-7\n-1\n-7\n",
      },
      {
        name: "secuencia larga de orden de uso",
        input: "3 10\nPUT a 1\nPUT b 2\nPUT c 3\nGET a\nGET b\nPUT d 4\nGET c\nGET a\nGET b\nGET d\n",
        expected: "1\n2\n-1\n1\n2\n4\n",
      },
    ],
  },
];

export default exercises;
