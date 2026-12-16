import type { Track } from "../types";

const track: Track = {
  slug: "cpp",
  title: "C++ moderno de cero a producción",
  description:
    "Aprende C++20 como se escribe hoy: RAII, punteros inteligentes, move semantics, templates con concepts, STL y rangos, concurrencia, comportamiento indefinido, CMake y sanitizers.",
  kind: "tecnologia",
  icon: "⚙️",
  skillIds: ["cpp"],
  lessons: [
    // ───────────────────────────── FUNDAMENTOS ─────────────────────────────
    {
      slug: "cpp-modelo-de-compilacion",
      title: "El modelo de compilación de C++: del archivo fuente al ejecutable",
      summary:
        "Entiende el preprocesador, las unidades de traducción, el enlazador y la regla de una definición para dejar de pelear con errores de compilación.",
      skillId: "cpp",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Antes de escribir clases o templates conviene entender qué hace el compilador con tu código. C++ no tiene una máquina virtual ni un intérprete: cada archivo `.cpp` se traduce a código máquina por separado y al final un **enlazador** (linker) une los pedazos. Muchos errores que parecen misteriosos, como `undefined reference` o `multiple definition`, se explican con este modelo.",
        },
        { type: "h2", text: "Las cuatro etapas" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Preprocesado**: se expanden `#include`, `#define` y las directivas `#if`. El resultado es una **unidad de traducción**: un único texto enorme con tu `.cpp` y todos los headers que incluye.",
            "**Compilación**: el compilador analiza la unidad de traducción, verifica tipos, instancia templates y optimiza. Produce ensamblador.",
            "**Ensamblado**: el ensamblador genera un archivo objeto (`.o`) con código máquina y una tabla de símbolos: lo que define y lo que necesita de afuera.",
            "**Enlazado**: el linker combina los `.o` y las bibliotecas, resuelve cada símbolo pendiente y produce el ejecutable.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `# Cada etapa por separado (útil para entender y depurar)
g++ -std=c++20 -E main.cpp -o main.ii     # solo preprocesar
g++ -std=c++20 -S main.cpp -o main.s      # hasta ensamblador
g++ -std=c++20 -c main.cpp -o main.o      # objeto
g++ -std=c++20 -c util.cpp -o util.o
g++ main.o util.o -o app                  # enlazar

# Lo habitual: todo junto, con advertencias y depuración
g++ -std=c++20 -Wall -Wextra -Wpedantic -g main.cpp util.cpp -o app`,
          caption: "La separación en etapas explica por qué cambiar un header obliga a recompilar todo lo que lo incluye.",
        },
        { type: "h2", text: "Declaraciones, definiciones y headers" },
        {
          type: "p",
          text: "Una **declaración** le dice al compilador que algo existe y cuál es su tipo; una **definición** además le da cuerpo o reserva memoria. Cada unidad de traducción se compila sin ver a las demás, así que para llamar a una función de `util.cpp` desde `main.cpp` necesitas su declaración. Para no repetirla a mano se pone en un header que ambos incluyen.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `// util.hpp
#pragma once
#include <string>

namespace util {
std::string saludo(const std::string& nombre);   // declaración

inline int doble(int x) { return 2 * x; }        // definición inline: puede ir en el header
}

// util.cpp
#include "util.hpp"

std::string util::saludo(const std::string& nombre) {   // definición
    return "Hola, " + nombre;
}

// main.cpp
#include <iostream>
#include "util.hpp"

int main() {
    std::cout << util::saludo("Ada") << ' ' << util::doble(21) << '\\n';
}`,
        },
        {
          type: "p",
          text: "`#pragma once` (o los clásicos include guards con `#ifndef`) evita que un header se pegue dos veces en la misma unidad de traducción. No protege entre unidades distintas: eso es tarea de la regla de una definición.",
        },
        { type: "h2", text: "La regla de una definición (ODR)" },
        {
          type: "p",
          text: "La **ODR** dice que cada función o variable no inline debe definirse exactamente una vez en todo el programa, y que las entidades que sí pueden repetirse (clases, templates, funciones `inline`, variables `inline` de C++17) deben ser idénticas token por token en cada unidad. Si defines una función normal en un header incluido por dos `.cpp`, el linker se queja de `multiple definition`. Si declaras pero nunca defines, verás `undefined reference`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Las violaciones de ODR más peligrosas no producen error: dos definiciones distintas de la misma clase en dos bibliotecas (por ejemplo, compiladas con macros diferentes) generan **comportamiento indefinido** silencioso. Compila todo tu proyecto con las mismas opciones y define las macros de configuración en un solo lugar.",
        },
        { type: "h2", text: "Templates, módulos y tiempos de compilación" },
        {
          type: "p",
          text: "Los templates se instancian donde se usan, así que su definición completa suele vivir en el header. Eso multiplica el trabajo del compilador: cada unidad de traducción vuelve a procesar `<vector>`, `<string>` y compañía. C++20 introdujo **módulos** (`export module`, `import`), que se compilan una vez y no filtran macros. En 2026 GCC, Clang y MSVC los soportan razonablemente y CMake 3.28+ sabe escanear dependencias de módulos, pero muchas bases de código siguen con headers; conviene conocer ambos mundos.",
        },
        {
          type: "list",
          items: [
            "Incluye solo lo que usas y prefiere declaraciones adelantadas (`class Foo;`) en headers cuando basta un puntero o referencia.",
            "Activa siempre `-Wall -Wextra`: muchos errores lógicos se detectan en compilación gratis.",
            "Usa `-g` para depurar y `-O2` para medir rendimiento; nunca saques conclusiones de velocidad con `-O0`.",
          ],
        },
      ],
      keyTakeaways: [
        "Cada `.cpp` se compila por separado como unidad de traducción; el linker une los objetos.",
        "Los headers contienen declaraciones; las definiciones no inline van en un único `.cpp`.",
        "`undefined reference` es falta de definición; `multiple definition` es una ODR rota.",
        "Los módulos de C++20 reducen tiempos y aíslan macros, aunque los headers siguen siendo comunes.",
      ],
    },
    {
      slug: "cpp-tipos-referencias-y-const",
      title: "Tipos, referencias y const en C++",
      summary:
        "Tipos fundamentales, inicialización con llaves, referencias, punteros, auto, const y constexpr: la base para escribir C++ claro y seguro.",
      skillId: "cpp",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "C++ es un lenguaje de tipado estático con control fino sobre cómo se representan y pasan los datos. Elegir bien entre valor, referencia y puntero, y marcar con `const` lo que no cambia, es lo que separa el código legible y eficiente del código que copia de más o modifica cosas por accidente.",
        },
        { type: "h2", text: "Tipos fundamentales e inicialización" },
        {
          type: "p",
          text: "El estándar solo garantiza tamaños mínimos: `int` tiene al menos 16 bits y `long` al menos 32. Cuando el tamaño importa (protocolos, archivos binarios, hashing) usa los tipos de `<cstdint>` como `std::int32_t` o `std::uint64_t`. Para tamaños e índices de contenedores, `std::size_t`.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <cstdint>
#include <string>
#include <vector>

int a = 3.7;          // compila: se trunca a 3 (con advertencia, si tienes suerte)
// int b{3.7};        // error: la inicialización con llaves prohíbe el estrechamiento
std::uint8_t c{200};
auto n = 42;          // int
auto s = std::string{"hola"};   // std::string (sin llaves sería const char*)
std::vector<int> v1(3, 7);      // {7, 7, 7}
std::vector<int> v2{3, 7};      // {3, 7}: ¡las llaves eligen el constructor de lista!`,
          caption: "La inicialización con llaves evita conversiones con pérdida, pero ojo con `std::initializer_list`.",
        },
        {
          type: "p",
          text: "Las variables locales de tipos fundamentales **no se inicializan solas**: leer un `int x;` sin asignarle valor es comportamiento indefinido. Inicializa siempre al declarar; `auto` ayuda porque obliga a dar un valor.",
        },
        { type: "h2", text: "Referencias y punteros" },
        {
          type: "p",
          text: "Una **referencia** es un alias de un objeto existente: no puede ser nula ni volver a apuntar a otra cosa. Un **puntero** es un valor que guarda una dirección: puede ser `nullptr`, reasignarse y hacer aritmética. En C++ moderno, usa referencias para parámetros que deben existir y punteros (crudos, no dueños) solo cuando “no hay objeto” es un estado válido.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <iostream>
#include <string>

void incrementar(int& x) { ++x; }                  // modifica al llamador
std::size_t largo(const std::string& s) { return s.size(); } // lectura sin copia
void tal_vez(const int* p) { if (p) std::cout << *p << '\\n'; }

int main() {
    int v = 1;
    incrementar(v);          // v == 2
    tal_vez(&v);
    tal_vez(nullptr);
    int& r = v;              // r es v
    r = 10;                  // v == 10
    std::cout << v << ' ' << largo("texto") << '\\n';
}`,
        },
        {
          type: "list",
          items: [
            "Tipos baratos (`int`, `double`, punteros, `std::string_view`, `std::span`): pásalos **por valor**.",
            "Tipos caros que solo lees: `const T&`.",
            "Parámetros de salida o que vas a modificar: `T&` (aunque devolver un valor suele ser más claro).",
            "Si vas a guardar una copia dentro del objeto: recibe por valor y haz `std::move` (lo verás en la lección de move semantics).",
          ],
        },
        { type: "h2", text: "const, constexpr y consteval" },
        {
          type: "p",
          text: "`const` promete que no modificarás algo a través de ese nombre. En métodos, `void f() const` indica que no altera el estado observable del objeto, y permite llamarlo sobre objetos constantes. `constexpr` va más allá: el valor o la función **pueden** evaluarse en tiempo de compilación. `consteval` (C++20) exige que se evalúe en compilación, y `constinit` garantiza inicialización estática sin el famoso “static initialization order fiasco”.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `constexpr int cuadrado(int x) { return x * x; }
static_assert(cuadrado(12) == 144);   // verificado al compilar

const int* p1 = nullptr;   // puntero a int constante: no puedes cambiar *p1
int* const p2 = nullptr;   // puntero constante: no puedes cambiar p2
// Truco: lee de derecha a izquierda.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`std::string_view` y `std::span` no son dueños de los datos. Devolver un `string_view` a un `std::string` local, o guardarlo apuntando a un temporal, produce una **referencia colgante** y comportamiento indefinido. Úsalos para parámetros, casi nunca como miembros ni como retorno de datos locales.",
        },
        { type: "h2", text: "auto con criterio" },
        {
          type: "p",
          text: "`auto` deduce el tipo descartando referencias y `const` de nivel superior: `auto x = ref;` copia. Escribe `const auto&` cuando quieras una referencia de solo lectura, por ejemplo al recorrer un contenedor con `for (const auto& item : items)`. Usa `auto` cuando el tipo es obvio o verboso (iteradores, lambdas) y escribe el tipo cuando aporta información al lector.",
        },
      ],
      keyTakeaways: [
        "Usa tipos de `<cstdint>` cuando el tamaño importa e inicializa siempre tus variables.",
        "La inicialización con llaves impide conversiones con pérdida.",
        "Referencias para objetos que deben existir; punteros crudos solo como observadores opcionales.",
        "`const` documenta y protege; `constexpr` mueve trabajo al tiempo de compilación.",
        "`string_view` y `span` no son dueños: cuidado con las referencias colgantes.",
      ],
    },
    {
      slug: "cpp-clases-raii-regla-de-cero",
      title: "Clases, RAII y las reglas de 0, 3 y 5",
      summary:
        "Aprende a modelar recursos con RAII, qué funciones especiales genera el compilador y cuándo aplicar la regla de cero, tres o cinco en C++.",
      skillId: "cpp",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "La idea más importante de C++ no es la herencia ni los templates: es **RAII** (Resource Acquisition Is Initialization). Un objeto adquiere un recurso en su constructor y lo libera en su destructor. Como el destructor se ejecuta siempre que el objeto sale de alcance, incluso si hay una excepción o un `return` anticipado, el recurso nunca se fuga.",
        },
        { type: "h2", text: "Clases en lo esencial" },
        {
          type: "code",
          lang: "cpp",
          code: `#include <stdexcept>
#include <string>

class Cuenta {
public:
    explicit Cuenta(std::string titular, long saldo = 0)
        : titular_{std::move(titular)}, saldo_{saldo} {
        if (saldo_ < 0) throw std::invalid_argument{"saldo negativo"};
    }

    void depositar(long monto) { saldo_ += monto; }
    long saldo() const { return saldo_; }            // no modifica el objeto
    const std::string& titular() const { return titular_; }

private:
    std::string titular_;
    long saldo_;
};`,
          caption: "Lista de inicialización, `explicit` y métodos `const`: tres hábitos que conviene tener desde el día uno.",
        },
        {
          type: "list",
          items: [
            "Inicializa los miembros en la **lista de inicialización**, no asignándolos en el cuerpo: es más eficiente y obligatorio para referencias y `const`.",
            "Los miembros se inicializan en el **orden de declaración**, no en el de la lista; `-Wall` avisa si no coinciden.",
            "Marca `explicit` los constructores de un argumento para evitar conversiones implícitas sorpresivas.",
            "Las invariantes (por ejemplo, saldo no negativo) se establecen en el constructor y se protegen con miembros `private`.",
          ],
        },
        { type: "h2", text: "RAII en acción" },
        {
          type: "code",
          lang: "cpp",
          code: `#include <cstdio>
#include <stdexcept>

class Archivo {
public:
    explicit Archivo(const char* ruta) : f_{std::fopen(ruta, "r")} {
        if (!f_) throw std::runtime_error{"no se pudo abrir"};
    }
    ~Archivo() { std::fclose(f_); }

    Archivo(const Archivo&) = delete;             // no copiable
    Archivo& operator=(const Archivo&) = delete;

    std::FILE* get() const { return f_; }
private:
    std::FILE* f_;
};

void procesar() {
    Archivo a{"datos.txt"};
    // ... si algo lanza una excepción aquí, ~Archivo cierra el archivo igual
}`,
        },
        {
          type: "p",
          text: "La biblioteca estándar está llena de tipos RAII: `std::vector` y `std::string` (memoria), `std::unique_ptr` (objetos en el heap), `std::lock_guard` (mutex), `std::fstream` (archivos), `std::jthread` (hilos que se unen al destruirse). Si en tu código aparece `delete`, `fclose` o `unlock` a mano fuera de un destructor, probablemente falta un tipo RAII.",
        },
        { type: "h2", text: "Las funciones especiales" },
        {
          type: "p",
          text: "El compilador puede generar seis miembros: constructor por defecto, destructor, constructor de copia, asignación de copia, constructor de movimiento y asignación de movimiento. Los genera copiando o moviendo miembro a miembro, lo cual es correcto si cada miembro sabe gestionarse solo.",
        },
        {
          type: "list",
          items: [
            "**Regla de cero**: si tus miembros son tipos RAII (`std::string`, `std::vector`, `std::unique_ptr`), no declares ninguna función especial. Es el objetivo en el 95 % de las clases.",
            "**Regla de tres** (C++98): si necesitas un destructor propio, casi seguro necesitas también copia y asignación de copia (o prohibirlas).",
            "**Regla de cinco** (C++11): agrega constructor y asignación de movimiento. Declarar un destructor o una copia suprime la generación automática del movimiento, y tu clase pasaría a copiar en silencio.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "La mejor manera de cumplir la regla de cinco es no tener que cumplirla: encapsula cada recurso crudo en una clase pequeña dedicada (como `Archivo`) o usa `std::unique_ptr` con un deleter propio, y deja que el resto de tus clases sigan la regla de cero.",
        },
        {
          type: "p",
          text: "Un ejemplo típico de regla de cinco es un buffer que gestiona un arreglo con `new[]`: el destructor hace `delete[]`, la copia reserva un arreglo nuevo y copia los elementos, y el movimiento simplemente roba el puntero y deja el origen en `nullptr`. Escribirlo bien a mano es tedioso y fácil de equivocar (autoasignación, excepciones a mitad de la copia); por eso en código real se usa `std::vector` o `std::unique_ptr<T[]>` y la clase vuelve a la regla de cero.",
        },
        { type: "h2", text: "= default, = delete y herencia" },
        {
          type: "p",
          text: "`= default` pide explícitamente la versión generada, y `= delete` prohíbe una operación con un error de compilación claro. Si diseñas una jerarquía polimórfica, la clase base necesita un destructor `virtual` (o protegido y no virtual); de lo contrario, borrar un derivado a través de un puntero a la base es comportamiento indefinido. Usa `override` en cada método redefinido y `final` cuando no quieras más derivación.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `struct Figura {
    virtual ~Figura() = default;
    virtual double area() const = 0;
};

struct Circulo final : Figura {
    explicit Circulo(double r) : r_{r} {}
    double area() const override { return 3.14159265358979 * r_ * r_; }
private:
    double r_;
};`,
        },
      ],
      keyTakeaways: [
        "RAII ata la vida de un recurso a la de un objeto: el destructor libera siempre.",
        "Aspira a la regla de cero componiendo tipos que ya gestionan sus recursos.",
        "Si escribes un destructor, revisa copia y movimiento: regla de tres y de cinco.",
        "Bases polimórficas con destructor virtual, y `override` en cada redefinición.",
      ],
    },
    {
      slug: "cpp-punteros-inteligentes",
      title: "Punteros inteligentes: unique_ptr, shared_ptr y weak_ptr",
      summary:
        "Gestiona memoria dinámica sin new ni delete: propiedad única, compartida y referencias débiles con los punteros inteligentes de C++.",
      skillId: "cpp",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "En C++ moderno casi nunca escribes `new` ni `delete`. Cuando necesitas un objeto en el heap (tamaño desconocido en compilación, polimorfismo, vida que excede un alcance) usas un **puntero inteligente**: un objeto RAII que expresa quién es el dueño y libera la memoria automáticamente.",
        },
        { type: "h2", text: "std::unique_ptr: un solo dueño" },
        {
          type: "p",
          text: "`std::unique_ptr<T>` es dueño exclusivo de un objeto. No se puede copiar, solo mover, y su costo es cero respecto a un puntero crudo (mismo tamaño con el deleter por defecto). Debe ser tu opción por defecto.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <memory>
#include <vector>
#include <iostream>

struct Nodo {
    int valor;
    std::unique_ptr<Nodo> siguiente;
};

std::unique_ptr<Nodo> crear(int v) {
    return std::make_unique<Nodo>(Nodo{v, nullptr});   // sin new
}

int main() {
    auto cabeza = crear(1);
    cabeza->siguiente = crear(2);
    auto otra = std::move(cabeza);    // transferir propiedad; cabeza queda nullptr
    std::cout << otra->siguiente->valor << '\\n';

    std::vector<std::unique_ptr<Nodo>> nodos;
    nodos.push_back(crear(3));        // contenedores de unique_ptr: perfectamente válidos
}   // todo se libera aquí, en orden`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Una lista enlazada de `unique_ptr` muy larga se destruye recursivamente: cada nodo destruye al siguiente. Con millones de nodos puedes desbordar la pila. En estructuras así, escribe un destructor iterativo que vaya soltando nodos en un bucle.",
        },
        { type: "h2", text: "std::shared_ptr: propiedad compartida" },
        {
          type: "p",
          text: "`std::shared_ptr<T>` mantiene un **contador de referencias** atómico en un bloque de control. El objeto se destruye cuando el último `shared_ptr` desaparece. Es útil cuando varios componentes necesitan mantener vivo un recurso y no hay un dueño claro, por ejemplo una caché compartida entre hilos.",
        },
        {
          type: "list",
          items: [
            "Crea con `std::make_shared<T>(args...)`: una sola asignación para objeto y bloque de control.",
            "Copiar un `shared_ptr` cuesta un incremento atómico; pásalo por `const&` o, mejor, pasa `T&` si la función no necesita compartir la propiedad.",
            "El contador es thread-safe, pero el objeto apuntado **no**: sincronizar su acceso sigue siendo tu responsabilidad.",
            "No abuses: “todo es `shared_ptr`” suele ocultar un diseño sin propiedad clara y hace difícil razonar sobre la vida de los objetos.",
          ],
        },
        {
          type: "p",
          text: "Un detalle útil: `std::shared_ptr` guarda el deleter correcto en el bloque de control, así que puede destruir bien un objeto derivado aunque lo tengas como `shared_ptr<Base>` y la base no tenga destructor virtual. `std::unique_ptr<Base>` no tiene ese truco: con él, el destructor virtual en la base es obligatorio. Y si una clase necesita obtener un `shared_ptr` a sí misma, hereda de `std::enable_shared_from_this` en lugar de construir un `shared_ptr` nuevo desde `this`, que crearía un segundo contador y una doble liberación.",
        },
        { type: "h2", text: "std::weak_ptr y los ciclos" },
        {
          type: "p",
          text: "Si A tiene un `shared_ptr` a B y B uno a A, ninguno llega a contador cero: fuga de memoria. `std::weak_ptr` observa un objeto gestionado por `shared_ptr` sin aumentar el contador. Para usarlo llamas a `lock()`, que devuelve un `shared_ptr` vacío si el objeto ya murió.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <cstdio>
#include <memory>
#include <string>
#include <vector>

struct Empleado;
struct Equipo {
    std::string nombre;
    std::vector<std::shared_ptr<Empleado>> miembros;   // el equipo es dueño
};
struct Empleado {
    std::string nombre;
    std::weak_ptr<Equipo> equipo;                      // solo observa: sin ciclo
};

void imprimir_equipo(const Empleado& e) {
    if (auto eq = e.equipo.lock()) {   // ¿sigue vivo?
        std::puts(eq->nombre.c_str());
    }
}`,
        },
        {
          type: "p",
          text: "Los ciclos no siempre son tan evidentes: un objeto que guarda una lambda que capturó un `shared_ptr` a sí mismo, o un sistema de eventos donde los suscriptores y el publicador se tienen mutuamente, producen el mismo problema. Herramientas como LeakSanitizer o Valgrind los detectan al terminar el programa, pero es mejor diseñar desde el principio qué relación es de propiedad y cuál es solo de observación.",
        },
        { type: "h2", text: "Propiedad en las firmas" },
        {
          type: "p",
          text: "Las C++ Core Guidelines recomiendan que la firma de una función diga qué hace con la propiedad:",
        },
        {
          type: "list",
          items: [
            "`void usar(const Widget& w)` o `void usar(Widget* w)`: solo usa el objeto, no le importa cómo se gestiona.",
            "`void tomar(std::unique_ptr<Widget> w)`: se queda con la propiedad; el llamador debe hacer `std::move`.",
            "`void compartir(std::shared_ptr<Widget> w)`: va a guardar una copia y compartir la propiedad.",
            "`std::unique_ptr<Widget> fabricar()`: devuelve la propiedad al llamador.",
          ],
        },
        {
          type: "p",
          text: "Los punteros crudos siguen existiendo en C++ moderno, pero con un significado preciso: **observan, no poseen**. Para interoperar con APIs de C usa un deleter: `std::unique_ptr<FILE, decltype(&std::fclose)> f{std::fopen(ruta, \"r\"), &std::fclose};`.",
        },
      ],
      keyTakeaways: [
        "`unique_ptr` con `make_unique` es la opción por defecto: cero costo y propiedad clara.",
        "`shared_ptr` solo cuando la propiedad es realmente compartida; su contador es atómico.",
        "`weak_ptr` rompe ciclos y observa sin mantener vivo el objeto.",
        "La firma comunica la propiedad: referencia para usar, `unique_ptr` por valor para tomar.",
      ],
    },
    // ───────────────────────────── INTERMEDIO ─────────────────────────────
    {
      slug: "cpp-move-semantics",
      title: "Move semantics, rvalues y perfect forwarding",
      summary:
        "Qué son los rvalues, cómo funciona std::move, por qué el constructor de movimiento debe ser noexcept y cuándo el compilador elide copias.",
      skillId: "cpp",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Antes de C++11, devolver un `std::vector` grande o insertarlo en otro contenedor implicaba copiar todos sus elementos. La **semántica de movimiento** permite “robar” los recursos de un objeto que ya no se va a usar: en vez de copiar un millón de enteros, se copian tres punteros y se deja el origen vacío.",
        },
        { type: "h2", text: "lvalues, rvalues y referencias &&" },
        {
          type: "p",
          text: "Simplificando: un **lvalue** tiene identidad y nombre (puedes tomar su dirección), como una variable. Un **rvalue** es un temporal o un valor a punto de expirar, como el resultado de `crear()` o `a + b`. Una referencia `T&&` se enlaza a rvalues, y una sobrecarga que recibe `T&&` sabe que puede saquear su argumento.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <string>
#include <utility>
#include <vector>

class Buffer {
public:
    explicit Buffer(std::size_t n) : datos_(n) {}

    Buffer(const Buffer& otro) = default;                  // copia: duplica
    Buffer(Buffer&& otro) noexcept = default;              // movimiento: roba
    Buffer& operator=(const Buffer&) = default;
    Buffer& operator=(Buffer&&) noexcept = default;

    std::size_t size() const { return datos_.size(); }
private:
    std::vector<char> datos_;
};

int main() {
    Buffer a{1'000'000};
    Buffer b = a;              // copia (a es lvalue)
    Buffer c = std::move(a);   // movimiento: a queda válido pero sin especificar
    std::vector<Buffer> v;
    v.push_back(Buffer{10});   // temporal: se mueve automáticamente
}`,
          caption: "Con la regla de cero, todo esto se genera solo; aquí se escribe explícito para ilustrar.",
        },
        {
          type: "callout",
          tone: "info",
          text: "`std::move` no mueve nada. Es solo un cast a `T&&` que dice “puedes tratar esto como temporal”. El movimiento real ocurre si existe un constructor o asignación de movimiento que lo aproveche. Aplicar `std::move` a un objeto `const` produce una copia en silencio.",
        },
        { type: "h2", text: "El estado de un objeto movido" },
        {
          type: "p",
          text: "Tras moverse, un objeto de la biblioteca estándar queda en un estado **válido pero no especificado**: puedes destruirlo o asignarle un valor nuevo, pero no deberías suponer su contenido. En tus propias clases, deja el origen en un estado coherente (por ejemplo, puntero a `nullptr`) para que su destructor funcione.",
        },
        { type: "h2", text: "Por qué noexcept importa" },
        {
          type: "p",
          text: "Cuando un `std::vector` crece, debe trasladar sus elementos a un bloque nuevo. Para mantener la **garantía fuerte de excepciones** solo mueve si el constructor de movimiento es `noexcept`; si no, copia. Olvidar `noexcept` en un movimiento escrito a mano puede volver tu código varias veces más lento sin ningún error visible. Los movimientos generados por el compilador son `noexcept` cuando los de los miembros lo son.",
        },
        { type: "h2", text: "Elisión de copias y retorno por valor" },
        {
          type: "p",
          text: "Desde C++17 la **elisión de copias está garantizada** al devolver un prvalue (`return Buffer{10};`): el objeto se construye directamente en el destino. Para variables locales con nombre (NRVO) la mayoría de compiladores la aplican, y si no, se mueve automáticamente. Por eso no escribas `return std::move(local);`: puede impedir la NRVO y `-Wpessimizing-move` te lo advierte.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `std::vector<int> primos_hasta(int n) {
    std::vector<int> r;
    for (int i = 2; i <= n; ++i) {
        bool es = true;
        for (int d : r) { if (d * d > i) break; if (i % d == 0) { es = false; break; } }
        if (es) r.push_back(i);
    }
    return r;            // NRVO o movimiento: nunca copia
}

class Persona {
public:
    // "recibir por valor y mover": una sola función sirve para lvalues y rvalues
    explicit Persona(std::string nombre) : nombre_{std::move(nombre)} {}
private:
    std::string nombre_;
};`,
        },
        { type: "h2", text: "Referencias de reenvío y std::forward" },
        {
          type: "p",
          text: "En un template, `T&&` con `T` deducido no es una referencia a rvalue sino una **referencia de reenvío** (forwarding reference): se enlaza a lo que sea y recuerda si era lvalue o rvalue. `std::forward<T>(x)` reenvía el argumento conservando esa categoría. Así funcionan `std::make_unique` y `emplace_back`.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `template <typename T, typename... Args>
std::unique_ptr<T> crear(Args&&... args) {
    return std::unique_ptr<T>(new T(std::forward<Args>(args)...));
}`,
        },
        {
          type: "list",
          items: [
            "Usa `std::move` sobre lo que ya no vas a usar; `std::forward` solo en referencias de reenvío.",
            "No uses un objeto después de moverlo salvo para asignarle o destruirlo.",
            "Prefiere `emplace_back(args...)` cuando construyes el elemento en el lugar, y `push_back(std::move(x))` cuando ya lo tienes.",
          ],
        },
      ],
      keyTakeaways: [
        "Mover transfiere recursos en vez de duplicarlos; `std::move` es solo un cast.",
        "Los movimientos deben ser `noexcept` para que los contenedores los aprovechen.",
        "Devuelve por valor: la elisión de copias y la NRVO hacen el resto; evita `return std::move(x)`.",
        "`T&&` deducido es referencia de reenvío: úsala con `std::forward`.",
      ],
    },
    {
      slug: "cpp-templates-y-concepts",
      title: "Templates y concepts en C++20",
      summary:
        "Programación genérica con templates de funciones y clases, if constexpr, variadic templates y concepts para errores claros y APIs expresivas.",
      skillId: "cpp",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Los **templates** permiten escribir código genérico que el compilador especializa para cada tipo concreto, sin costo en tiempo de ejecución. Son la base de la STL. Durante décadas su punto débil fueron los mensajes de error interminables; C++20 lo resolvió en gran medida con **concepts**, que declaran qué requisitos debe cumplir un tipo.",
        },
        { type: "h2", text: "Templates de función y de clase" },
        {
          type: "code",
          lang: "cpp",
          code: `#include <vector>
#include <stdexcept>

template <typename T>
T maximo(const T& a, const T& b) { return (a < b) ? b : a; }

template <typename T, std::size_t Capacidad>
class Pila {
public:
    void push(const T& v) {
        if (n_ == Capacidad) throw std::length_error{"pila llena"};
        datos_[n_++] = v;
    }
    T pop() { return datos_[--n_]; }
    bool vacia() const { return n_ == 0; }
private:
    T datos_[Capacidad]{};
    std::size_t n_ = 0;
};

int main() {
    auto m = maximo(3, 7);          // T deducido como int
    // maximo(3, 7.5);              // error: T ambiguo (int vs double)
    Pila<int, 16> p;                // parámetros de tipo y de valor
    p.push(m);
}`,
        },
        {
          type: "p",
          text: "El compilador genera una instancia por cada combinación de argumentos usada. Eso da rendimiento óptimo, pero también puede inflar el binario y los tiempos de compilación. C++17 añadió deducción de argumentos para plantillas de clase (CTAD): `std::vector v{1, 2, 3};` deduce `std::vector<int>`.",
        },
        { type: "h2", text: "Concepts: requisitos con nombre" },
        {
          type: "p",
          text: "Un **concept** es un predicado en tiempo de compilación sobre tipos. Si un argumento no lo cumple, el error dice exactamente qué requisito falló, en lugar de cien líneas sobre el interior de la implementación.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <concepts>
#include <iostream>
#include <ranges>
#include <vector>

template <typename T>
concept Numerico = std::integral<T> || std::floating_point<T>;

template <typename T>
concept Imprimible = requires(std::ostream& os, const T& v) {
    { os << v } -> std::same_as<std::ostream&>;
};

template <Numerico T>
T suma_cuadrados(const std::vector<T>& v) {
    T total{};
    for (const auto& x : v) total += x * x;
    return total;
}

// Sintaxis abreviada: auto con restricción
void mostrar(const Imprimible auto& v) { std::cout << v << '\\n'; }

// Restricción sobre rangos de la STL
auto promedio(const std::ranges::range auto& r) { /* ... */ }`,
          caption: "La biblioteca `<concepts>` trae muchos listos: `std::integral`, `std::copyable`, `std::invocable`, `std::totally_ordered`…",
        },
        { type: "h2", text: "if constexpr y variadic templates" },
        {
          type: "p",
          text: "`if constexpr` descarta en compilación la rama que no aplica, lo que permite código genérico con casos especiales sin sobrecargas ni SFINAE. Los **variadic templates** aceptan cualquier cantidad de argumentos y, con las *fold expressions* de C++17, se procesan en una línea.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <string>
#include <type_traits>

template <typename T>
std::string describir(const T& v) {
    if constexpr (std::is_arithmetic_v<T>) return std::to_string(v);
    else if constexpr (std::is_convertible_v<T, std::string>) return std::string{v};
    else return "<objeto>";
}

template <typename... Ts>
auto sumar(Ts... xs) { return (xs + ... + 0); }   // fold expression

static_assert(sumar(1, 2, 3, 4) == 10);`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Antes de escribir un template, pregúntate si lo necesitas. Si solo hay dos o tres tipos, una sobrecarga puede ser más clara. Cuando sí lo escribas, restríngelo con un concept desde el principio: documenta la intención y produce errores legibles.",
        },
        {
          type: "p",
          text: "Las fold expressions también funcionan con operadores lógicos y la coma: `(std::cout << ... << xs)` imprime todos los argumentos y `(std::is_integral_v<Ts> && ...)` comprueba una condición para todos los tipos del paquete. Combinadas con concepts sobre el paquete (`template <std::integral... Ts>`), permiten APIs variádicas tan seguras como las normales.",
        },
        { type: "h2", text: "Especialización y casos borde" },
        {
          type: "list",
          items: [
            "Puedes especializar plantillas de clase completa o parcialmente (`template <typename T> struct Hash<T*>`); las funciones solo admiten especialización completa, así que prefiere sobrecargar.",
            "Las definiciones de templates deben ser visibles donde se instancian: por eso viven en headers (o en módulos).",
            "`typename` es necesario para nombres dependientes: `typename T::value_type`.",
            "`std::is_same_v`, `std::remove_cvref_t` y el resto de `<type_traits>` son tus herramientas de metaprogramación básica.",
          ],
        },
        {
          type: "p",
          text: "En proyectos reales, los templates aparecen sobre todo en bibliotecas internas: contenedores especializados, wrappers de tipos fuertes (`Id<Usuario>` vs `Id<Pedido>` para que no se confundan) y utilidades de serialización. En código de aplicación, consumirlos bien importa más que escribirlos.",
        },
      ],
      keyTakeaways: [
        "Los templates generan código especializado por tipo, sin costo en ejecución.",
        "Los concepts expresan requisitos y producen errores comprensibles.",
        "`if constexpr` y las fold expressions reemplazan gran parte de la metaprogramación antigua.",
        "Las definiciones de templates deben estar visibles en el punto de uso.",
      ],
    },
    {
      slug: "cpp-stl-contenedores-algoritmos-rangos",
      title: "STL: contenedores, iteradores, algoritmos y rangos",
      summary:
        "Elige el contenedor correcto, evita la invalidación de iteradores y combina algoritmos y views de C++20 para código declarativo y rápido.",
      skillId: "cpp",
      level: "intermedio",
      minutes: 22,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "La biblioteca estándar separa tres ideas: **contenedores** que guardan datos, **iteradores** que los recorren y **algoritmos** que operan sobre rangos de iteradores. Esa separación permite que `std::sort` funcione igual con un `vector` que con un `array` o un `deque`. C++20 añadió los **rangos**, que hacen todo más componible.",
        },
        { type: "h2", text: "Qué contenedor elegir" },
        {
          type: "list",
          items: [
            "`std::vector`: la opción por defecto. Memoria contigua, acceso O(1), excelente uso de caché. Inserta al final en O(1) amortizado.",
            "`std::array<T, N>`: tamaño fijo en compilación, sin asignación dinámica.",
            "`std::deque`: inserción eficiente por ambos extremos; útil para colas.",
            "`std::unordered_map` / `std::unordered_set`: tablas hash, búsqueda O(1) promedio, sin orden.",
            "`std::map` / `std::set`: árboles ordenados, O(log n), permiten recorrer en orden y buscar rangos.",
            "`std::list`: casi nunca. Su mala localidad de memoria la hace más lenta que `vector` incluso para inserciones intermedias en tamaños moderados.",
          ],
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <map>
#include <string>
#include <unordered_map>
#include <vector>

std::unordered_map<std::string, int> visitas;
visitas["inicio"]++;                       // operator[] inserta 0 si no existe
if (auto it = visitas.find("perfil"); it != visitas.end()) {
    // usar it->second sin insertar
}
if (visitas.contains("inicio")) { /* C++20 */ }

std::map<int, std::string> por_edad{{30, "Ana"}, {25, "Luis"}};
for (const auto& [edad, nombre] : por_edad) {   // structured bindings, en orden
    // 25 Luis, 30 Ana
}`,
          caption: "Cuidado: `operator[]` en un mapa inserta. Para consultar usa `find`, `contains` o `at`.",
        },
        { type: "h2", text: "Iteradores e invalidación" },
        {
          type: "p",
          text: "Un iterador es una generalización de un puntero. Su gran trampa es la **invalidación**: si un `vector` crece y reasigna memoria, todos sus iteradores, punteros y referencias quedan colgando. Borrar de un `vector` invalida desde el punto de borrado en adelante. Los contenedores basados en nodos (`map`, `list`) solo invalidan lo que se borra.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `std::vector<int> v{1, 2, 3, 4, 5, 6};

// MAL: comportamiento indefinido si push_back reasigna
// for (int x : v) if (x % 2 == 0) v.push_back(x);

// Borrar pares: idioma moderno (C++20)
std::erase_if(v, [](int x) { return x % 2 == 0; });   // v == {1, 3, 5}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca modifiques el tamaño de un contenedor mientras lo recorres con un range-for. Si necesitas borrar, usa `std::erase_if`; si necesitas agregar, acumula en otro contenedor y fusiona después.",
        },
        { type: "h2", text: "Algoritmos" },
        {
          type: "p",
          text: "Antes de escribir un bucle, busca el algoritmo: `std::sort`, `std::find_if`, `std::count_if`, `std::accumulate`, `std::transform`, `std::unique`, `std::lower_bound`, `std::partition`, `std::max_element`. Comunican intención, están probados y suelen ser más rápidos que el bucle a mano. Las versiones de `std::ranges::` aceptan el contenedor directamente y **proyecciones**.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <algorithm>
#include <numeric>
#include <ranges>
#include <string>
#include <vector>

struct Producto { std::string nombre; double precio; int stock; };

void ejemplo(std::vector<Producto>& ps) {
    std::ranges::sort(ps, {}, &Producto::precio);          // ordenar por precio (proyección)
    auto caro = std::ranges::max_element(ps, {}, &Producto::precio);
    double inventario = std::accumulate(ps.begin(), ps.end(), 0.0,
        [](double acc, const Producto& p) { return acc + p.precio * p.stock; });

    // Views: perezosas, sin copias intermedias
    for (const auto& nombre : ps
             | std::views::filter([](const Producto& p) { return p.stock > 0; })
             | std::views::transform(&Producto::nombre)
             | std::views::take(5)) {
        // primeros 5 nombres con stock
    }
}`,
        },
        {
          type: "p",
          text: "Las proyecciones (`&Producto::precio`) evitan escribir comparadores a mano y reducen errores: en lugar de `[](const auto& a, const auto& b) { return a.precio < b.precio; }` pasas qué campo comparar. Los algoritmos de `std::ranges` además devuelven información útil, como el iterador final en `std::ranges::copy`, y se niegan a compilar si intentas usar un iterador de un temporal ya destruido (`std::ranges::dangling`).",
        },
        { type: "h2", text: "Rangos y views" },
        {
          type: "p",
          text: "Las **views** de C++20 (`filter`, `transform`, `take`, `drop`, `reverse`, `iota`, `split`, `keys`, `values`) son adaptadores perezosos: no copian datos y solo calculan cuando se recorren. C++23 suma `std::ranges::to` para materializar en un contenedor, `views::enumerate`, `views::zip` y `views::chunk`. Una view guarda referencias al rango original, así que no debe sobrevivirle.",
        },
        {
          type: "list",
          items: [
            "Usa `reserve` cuando conoces el tamaño final de un `vector`: evita reasignaciones.",
            "`std::sort` no es estable; usa `std::stable_sort` si el orden de elementos iguales importa.",
            "La búsqueda binaria (`lower_bound`) solo es válida sobre rangos ordenados con el mismo criterio.",
          ],
        },
        {
          type: "p",
          text: "Un ejemplo frecuente en entrevistas y en producción es contar frecuencias: un `std::unordered_map<std::string, int>` para contar y luego copiar los pares a un `std::vector` para ordenarlos por frecuencia descendente y desempatar alfabéticamente. Esa combinación de contenedor hash más ordenamiento final es más rápida que mantener un `std::map` ordenado durante todo el proceso, porque ordenas una sola vez al final.",
        },
      ],
      keyTakeaways: [
        "`std::vector` es el contenedor por defecto; cambia solo con una razón medida.",
        "Conoce las reglas de invalidación: reasignar un `vector` invalida todo.",
        "Prefiere algoritmos de `std::ranges` con proyecciones antes que bucles manuales.",
        "Las views son perezosas y no son dueñas: no deben sobrevivir al contenedor.",
      ],
    },
    {
      slug: "cpp-lambdas-y-manejo-de-errores",
      title: "Lambdas y manejo de errores: excepciones, optional y expected",
      summary:
        "Domina las capturas de lambdas, las garantías de excepciones, noexcept, std::optional y std::expected para errores explícitos en C++.",
      skillId: "cpp",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Las lambdas convirtieron a C++ en un lenguaje cómodo para el estilo funcional, y el manejo de errores moderno ofrece varias herramientas complementarias. Esta lección cubre ambas cosas porque se usan juntas todo el tiempo: callbacks que pueden fallar, transformaciones que devuelven resultados opcionales.",
        },
        { type: "h2", text: "Anatomía de una lambda" },
        {
          type: "p",
          text: "Una lambda es un objeto función anónimo que el compilador genera: `[capturas](parámetros) -> retorno { cuerpo }`. Las capturas determinan qué variables del entorno guarda el objeto y cómo.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <algorithm>
#include <functional>
#include <memory>
#include <vector>

int main() {
    int umbral = 10;
    std::vector<int> v{4, 15, 8, 23};

    auto mayores = std::count_if(v.begin(), v.end(),
                                 [umbral](int x) { return x > umbral; });   // por copia

    int total = 0;
    std::for_each(v.begin(), v.end(), [&total](int x) { total += x; });   // por referencia

    auto contador = [n = 0]() mutable { return ++n; };   // captura con inicializador
    contador(); contador();                               // 1, 2

    auto p = std::make_unique<int>(5);
    auto tarea = [p = std::move(p)] { return *p; };      // mover a la lambda

    auto generica = [](const auto& a, const auto& b) { return a < b; };   // lambda genérica
    std::function<int(int)> f = [](int x) { return x * 2; };   // borrado de tipo
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Capturar por referencia (`[&]`) en una lambda que se ejecuta después, por ejemplo en otro hilo o guardada como callback, produce referencias colgantes cuando la función original termina. Lo mismo pasa con `[this]` si el objeto se destruye antes. En código asíncrono, captura por valor o mueve lo necesario.",
        },
        {
          type: "p",
          text: "`std::function` puede guardar cualquier invocable con la firma indicada, pero cuesta: posible asignación dinámica y una llamada indirecta. En parámetros de funciones genéricas prefiere un template con `std::invocable` o `auto`; reserva `std::function` para guardar callbacks heterogéneos. C++23 añade `std::move_only_function` para invocables no copiables.",
        },
        { type: "h2", text: "Excepciones y garantías" },
        {
          type: "p",
          text: "Las excepciones separan el camino feliz del manejo de errores y, gracias a RAII, liberan recursos automáticamente al propagarse. Úsalas para errores excepcionales que el llamador inmediato no puede resolver: fallo de configuración, invariantes rotas, falta de memoria. Lanza por valor y captura por referencia constante.",
        },
        {
          type: "list",
          items: [
            "**Garantía básica**: si algo lanza, no hay fugas y los objetos quedan válidos.",
            "**Garantía fuerte**: si algo lanza, el estado queda como antes (todo o nada). Idioma: preparar en una copia y luego intercambiar con `swap`.",
            "**noexcept**: la operación nunca lanza. Si lanza de todos modos, el programa llama a `std::terminate`. Destructores, movimientos y `swap` deberían serlo.",
          ],
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <stdexcept>
#include <string>

int parsear_puerto(const std::string& s) {
    std::size_t usados = 0;
    int p = std::stoi(s, &usados);           // lanza invalid_argument / out_of_range
    if (usados != s.size() || p < 1 || p > 65535)
        throw std::invalid_argument{"puerto inválido: " + s};
    return p;
}

int main() {
    try {
        parsear_puerto("80x");
    } catch (const std::invalid_argument& e) {
        // registrar e.what() y usar un valor por defecto
    }
}`,
        },
        { type: "h2", text: "std::optional y std::expected" },
        {
          type: "p",
          text: "Cuando “no hay resultado” es normal, una excepción es demasiado. `std::optional<T>` (C++17) representa un valor que puede faltar. `std::expected<T, E>` (C++23, disponible en GCC 12+ con `-std=c++23`) lleva el valor o un error tipado, al estilo `Result` de Rust, y admite encadenar con `and_then`, `transform` y `or_else`.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <charconv>
#include <expected>
#include <optional>
#include <string_view>

std::optional<int> buscar_indice(std::string_view s, char c) {
    auto pos = s.find(c);
    if (pos == std::string_view::npos) return std::nullopt;
    return static_cast<int>(pos);
}

enum class ErrorParseo { vacio, no_numerico };

std::expected<int, ErrorParseo> a_entero(std::string_view s) {
    if (s.empty()) return std::unexpected{ErrorParseo::vacio};
    int v{};
    auto [ptr, ec] = std::from_chars(s.data(), s.data() + s.size(), v);
    if (ec != std::errc{} || ptr != s.data() + s.size())
        return std::unexpected{ErrorParseo::no_numerico};
    return v;
}`,
          caption: "`std::from_chars` no lanza, no usa locale y es la forma más rápida de convertir texto a número.",
        },
        {
          type: "p",
          text: "Muchos equipos (juegos, embebidos, algunas grandes empresas) compilan con `-fno-exceptions`; ahí `expected` y los códigos de error son la norma. En el resto, una regla práctica: excepciones para fallos que deben atravesar varias capas, `optional`/`expected` para resultados esperables que el llamador directo maneja.",
        },
      ],
      keyTakeaways: [
        "Las capturas definen la vida de los datos de una lambda: cuidado con `[&]` en código diferido.",
        "Prefiere templates o `auto` a `std::function` cuando no necesitas guardar el invocable.",
        "Destructores, movimientos y `swap` deben ser `noexcept`.",
        "`optional` para ausencia normal, `expected` para errores tipados, excepciones para fallos excepcionales.",
      ],
    },
    // ───────────────────────────── AVANZADO ─────────────────────────────
    {
      slug: "cpp-concurrencia-threads-atomics-mutex",
      title: "Concurrencia en C++: threads, mutex, atomics y condition variables",
      summary:
        "Crea hilos con std::jthread, protege datos con mutex y scoped_lock, usa atomics y condition_variable, y evita data races y deadlocks.",
      skillId: "cpp",
      level: "avanzado",
      minutes: 24,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Desde C++11 el estándar define hilos, primitivas de sincronización y un modelo de memoria. Programar concurrencia en C++ exige disciplina porque el lenguaje no te protege: una **data race** (dos hilos acceden a la misma memoria, al menos uno escribe, sin sincronización) es comportamiento indefinido, no un simple resultado incorrecto.",
        },
        { type: "h2", text: "Crear hilos: std::thread y std::jthread" },
        {
          type: "p",
          text: "`std::thread` arranca un hilo que ejecuta un invocable. Si un `std::thread` se destruye sin `join()` ni `detach()`, el programa termina con `std::terminate`. C++20 introdujo `std::jthread`, que hace `join` en su destructor (RAII) y soporta cancelación cooperativa con `std::stop_token`. Úsalo por defecto.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <chrono>
#include <iostream>
#include <thread>
#include <vector>

int main() {
    std::jthread trabajador([](std::stop_token st) {
        while (!st.stop_requested()) {
            // hacer trabajo periódico
            std::this_thread::sleep_for(std::chrono::milliseconds(50));
        }
    });

    std::vector<std::jthread> hilos;
    for (int i = 0; i < 4; ++i)
        hilos.emplace_back([i] { /* procesar el bloque i */ });

    trabajador.request_stop();
}   // todos los jthread hacen join aquí`,
        },
        { type: "h2", text: "Mutex y locks" },
        {
          type: "p",
          text: "Un `std::mutex` garantiza exclusión mutua. Nunca llames a `lock()`/`unlock()` a mano: usa `std::lock_guard` o `std::scoped_lock` (que además bloquea varios mutex a la vez sin deadlock) y `std::unique_lock` cuando necesitas desbloquear antes o usar una condition variable. Para lecturas frecuentes y escrituras raras existe `std::shared_mutex` con `std::shared_lock`.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <condition_variable>
#include <mutex>
#include <optional>
#include <queue>

template <typename T>
class ColaSegura {
public:
    void push(T v) {
        {
            std::scoped_lock lock{m_};
            q_.push(std::move(v));
        }
        cv_.notify_one();          // notificar fuera del lock evita despertar para bloquear
    }

    T pop() {                      // bloquea hasta que haya un elemento
        std::unique_lock lock{m_};
        cv_.wait(lock, [this] { return !q_.empty(); });   // el predicado maneja despertares espurios
        T v = std::move(q_.front());
        q_.pop();
        return v;
    }

private:
    std::mutex m_;
    std::condition_variable cv_;
    std::queue<T> q_;
};`,
          caption: "El patrón productor–consumidor clásico. Siempre usa `wait` con predicado.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los **deadlocks** aparecen cuando dos hilos toman dos mutex en orden distinto. Reglas: toma varios mutex juntos con `std::scoped_lock`, define un orden global, mantén las secciones críticas cortas y nunca llames código desconocido (callbacks) mientras sostienes un lock.",
        },
        { type: "h2", text: "Atomics" },
        {
          type: "p",
          text: "`std::atomic<T>` ofrece operaciones indivisibles sobre tipos pequeños sin mutex: contadores, banderas, punteros. Por defecto usan orden secuencialmente consistente, el más fácil de razonar. Que cada operación sea atómica no hace atómica una secuencia: `if (x.load() == 0) x.store(1);` sigue teniendo una carrera lógica; para eso existe `compare_exchange_strong`.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <atomic>
#include <thread>
#include <vector>

std::atomic<long> contador{0};
std::atomic<bool> listo{false};

void incrementar(int veces) {
    for (int i = 0; i < veces; ++i)
        contador.fetch_add(1, std::memory_order_relaxed);   // solo importa el total
}

int main() {
    {
        std::vector<std::jthread> hs;
        for (int i = 0; i < 8; ++i) hs.emplace_back(incrementar, 100'000);
    }
    // contador == 800000 garantizado
    bool esperado = false;
    if (listo.compare_exchange_strong(esperado, true)) { /* solo un hilo entra */ }
}`,
        },
        {
          type: "p",
          text: "Un problema de rendimiento sutil es el **false sharing**: dos atomics o contadores usados por hilos distintos que caen en la misma línea de caché (normalmente 64 bytes) se pelean por ella aunque no compartan datos. Se nota como escalado pésimo al agregar núcleos. La solución es separar esos datos con `alignas(std::hardware_destructive_interference_size)` o, mejor, que cada hilo acumule en una variable local y combine al final.",
        },
        { type: "h2", text: "Tareas de alto nivel" },
        {
          type: "list",
          items: [
            "`std::async` con `std::launch::async` y `std::future` sirven para tareas puntuales que devuelven un valor o propagan una excepción.",
            "Los algoritmos paralelos (`std::sort(std::execution::par, ...)`) aprovechan varios núcleos; en GCC dependen de TBB.",
            "`std::latch`, `std::barrier` y `std::counting_semaphore` (C++20) cubren patrones de coordinación comunes.",
            "Para servidores reales se usan pools de hilos o bibliotecas (Asio, coroutines con `co_await`) en lugar de un hilo por tarea.",
          ],
        },
        {
          type: "p",
          text: "Compila siempre tus pruebas concurrentes con **ThreadSanitizer** (`-fsanitize=thread`): detecta data races en ejecución con alta precisión. Un test que “pasa” no prueba nada en concurrencia; TSan sí te muestra los accesos conflictivos y sus pilas.",
        },
        {
          type: "p",
          text: "Como regla de diseño, minimiza el estado compartido: pasa datos entre hilos por colas (mensajes) en vez de compartir estructuras grandes, haz inmutables los datos de configuración después de cargarlos y, cuando debas compartir, encapsula el mutex junto a los datos que protege en una sola clase para que sea imposible acceder a ellos sin el lock.",
        },
      ],
      keyTakeaways: [
        "Una data race es comportamiento indefinido: todo dato compartido mutable necesita sincronización.",
        "Usa `std::jthread`, `std::scoped_lock` y `std::unique_lock`; nunca `lock()` manual.",
        "`condition_variable::wait` siempre con predicado.",
        "Los atomics resuelven operaciones individuales, no secuencias; para eso hay CAS o mutex.",
        "Ejecuta los tests concurrentes con ThreadSanitizer.",
      ],
    },
    {
      slug: "cpp-modelo-de-memoria-y-comportamiento-indefinido",
      title: "Modelo de memoria y comportamiento indefinido en C++",
      summary:
        "Qué significa happens-before, cuándo usar acquire/release y por qué el comportamiento indefinido permite al optimizador romper tu programa.",
      skillId: "cpp",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "C++ se define respecto a una **máquina abstracta**. El compilador puede transformar tu programa como quiera mientras el comportamiento observable sea el mismo que tendría en esa máquina, siempre que el programa no tenga comportamiento indefinido (UB). Entender esto explica tanto el rendimiento de C++ como sus fallos más desconcertantes.",
        },
        { type: "h2", text: "El modelo de memoria" },
        {
          type: "p",
          text: "Los procesadores y compiladores reordenan lecturas y escrituras. En un solo hilo no lo notas, pero entre hilos sí. El modelo de memoria de C++11 define la relación **happens-before**: si una escritura ocurre-antes que una lectura, la lectura la ve. Se establece con mutex (un `unlock` sincroniza con el siguiente `lock`), con creación y `join` de hilos, y con atomics.",
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <atomic>
#include <cassert>
#include <thread>

int dato = 0;                         // no atómico
std::atomic<bool> publicado{false};

void productor() {
    dato = 42;                                            // (1)
    publicado.store(true, std::memory_order_release);    // (2) publica todo lo anterior
}

void consumidor() {
    while (!publicado.load(std::memory_order_acquire)) {} // (3) sincroniza con (2)
    assert(dato == 42);                                   // (4) garantizado
}

int main() {
    std::jthread a{productor}, b{consumidor};
}`,
          caption: "El par release/acquire crea happens-before entre (1) y (4).",
        },
        {
          type: "list",
          items: [
            "`memory_order_seq_cst` (por defecto): un orden total global; lo más seguro.",
            "`acquire`/`release`: publicar datos de un hilo a otro; suficiente para la mayoría de estructuras lock-free.",
            "`relaxed`: solo atomicidad, sin orden; válido para contadores estadísticos.",
            "`volatile` **no** sirve para sincronizar hilos en C++: es para registros de hardware mapeados en memoria.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Empieza siempre con `seq_cst` o con mutex. Relaja el orden solo cuando un profiler demuestre que importa y alguien del equipo pueda revisar el razonamiento. Los bugs de orden de memoria pueden no reproducirse en x86 y aparecer en ARM.",
        },
        { type: "h2", text: "Comportamiento indefinido: el contrato roto" },
        {
          type: "p",
          text: "El estándar distingue comportamiento **definido por la implementación** (documentado, como el tamaño de `int`), **no especificado** (una de varias opciones, como el orden de evaluación de argumentos) e **indefinido**: el estándar no impone ningún requisito. El optimizador asume que el UB nunca ocurre y razona a partir de esa suposición.",
        },
        {
          type: "list",
          items: [
            "Desbordamiento de enteros **con signo** (los sin signo dan la vuelta de forma definida).",
            "Acceso fuera de límites de un arreglo, incluso solo leer.",
            "Usar memoria liberada (use-after-free), doble liberación, desreferenciar `nullptr`.",
            "Leer variables no inicializadas.",
            "Violar el **strict aliasing**: acceder a un objeto mediante un puntero de tipo incompatible.",
            "Data races, desplazamientos mayores o iguales al ancho del tipo, retornar sin valor de una función que debía devolverlo.",
          ],
        },
        {
          type: "code",
          lang: "cpp",
          code: `// El compilador puede convertir esto en "return true;":
// si x + 1 desbordara sería UB, así que asume que nunca ocurre.
bool siempre_mayor(int x) { return x + 1 > x; }

// Chequeo de nulo eliminado: como ya desreferenciaste p, "no puede" ser nulo.
int leer(int* p) {
    int v = *p;
    if (!p) return -1;   // el optimizador puede borrar esta línea
    return v;
}

// Reinterpretar bits correctamente (C++20), sin violar aliasing:
#include <bit>
#include <cstdint>
std::uint32_t bits_de(float f) { return std::bit_cast<std::uint32_t>(f); }`,
        },
        { type: "h2", text: "Cómo defenderte" },
        {
          type: "p",
          text: "El UB no siempre falla: puede funcionar en debug y romperse con `-O2`, o romperse al actualizar el compilador. La defensa es sistemática: advertencias al máximo, sanitizers (`-fsanitize=address,undefined`) en CI, tipos y APIs que hagan imposible el error (`std::span` con `.at()` en zonas críticas, `std::optional` en vez de punteros nulos) y, para aritmética sensible, funciones como `__builtin_add_overflow` o `std::add_sat` (C++26). C++26 además define las lecturas de variables no inicializadas como **comportamiento erróneo** en lugar de UB, reduciendo su impacto.",
        },
        {
          type: "p",
          text: "También existe `constexpr` como detector: el compilador está obligado a rechazar UB durante la evaluación en tiempo de compilación, así que llevar lógica pura a funciones `constexpr` con `static_assert` en tests convierte errores sutiles en errores de compilación.",
        },
      ],
      keyTakeaways: [
        "Happens-before se establece con mutex, joins y atomics acquire/release.",
        "`volatile` no sincroniza hilos; usa `std::atomic`.",
        "El optimizador asume que el UB no ocurre y puede borrar tus chequeos.",
        "Desbordamiento con signo, fuera de límites, use-after-free y aliasing son los UB más comunes.",
        "Sanitizers y `constexpr` convierten UB silencioso en errores detectables.",
      ],
    },
    // ───────────────────────────── EN PRODUCCIÓN ─────────────────────────────
    {
      slug: "cpp-cmake-y-testing",
      title: "Construir y probar C++: CMake moderno, GoogleTest y CTest",
      summary:
        "Organiza un proyecto C++ con CMake basado en targets, presets, dependencias con FetchContent y tests automatizados con GoogleTest y CTest.",
      skillId: "cpp",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Compilar a mano con `g++` funciona para un archivo, no para un proyecto. **CMake** es el estándar de facto para describir cómo se construye C++: genera proyectos para Ninja, Make, Visual Studio o Xcode, y lo entienden todos los IDE y gestores de paquetes (vcpkg, Conan). La clave es usar CMake **moderno**, basado en targets.",
        },
        { type: "h2", text: "Estructura de proyecto" },
        {
          type: "code",
          lang: "text",
          code: `inventario/
├── CMakeLists.txt
├── CMakePresets.json
├── src/
│   ├── CMakeLists.txt
│   ├── inventario.cpp
│   └── main.cpp
├── include/inventario/inventario.hpp
└── tests/
    ├── CMakeLists.txt
    └── inventario_test.cpp`,
        },
        {
          type: "code",
          lang: "cmake",
          code: `cmake_minimum_required(VERSION 3.28)
project(inventario VERSION 1.2.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)
set(CMAKE_EXPORT_COMPILE_COMMANDS ON)   # para clangd y clang-tidy

add_library(inventario_core src/inventario.cpp)
target_include_directories(inventario_core PUBLIC include)
target_compile_options(inventario_core PRIVATE
  $<$<CXX_COMPILER_ID:GNU,Clang>:-Wall -Wextra -Wpedantic -Wconversion>
  $<$<CXX_COMPILER_ID:MSVC>:/W4>)

add_executable(inventario src/main.cpp)
target_link_libraries(inventario PRIVATE inventario_core)

include(CTest)
if(BUILD_TESTING)
  add_subdirectory(tests)
endif()`,
          caption: "Cada target declara sus propias opciones; `PUBLIC` se propaga a quien lo enlaza, `PRIVATE` no.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Evita el CMake antiguo: `include_directories()`, `add_definitions()` o modificar `CMAKE_CXX_FLAGS` globalmente afectan a todo, incluidas dependencias de terceros. Con `target_*` cada biblioteca encapsula sus requisitos y los consumidores los heredan de forma controlada.",
        },
        { type: "h2", text: "Dependencias y tests con GoogleTest" },
        {
          type: "code",
          lang: "cmake",
          code: `# tests/CMakeLists.txt
include(FetchContent)
FetchContent_Declare(googletest
  URL https://github.com/google/googletest/archive/refs/tags/v1.15.2.tar.gz)
FetchContent_MakeAvailable(googletest)

add_executable(inventario_test inventario_test.cpp)
target_link_libraries(inventario_test PRIVATE inventario_core GTest::gtest_main)

include(GoogleTest)
gtest_discover_tests(inventario_test)`,
        },
        {
          type: "code",
          lang: "cpp",
          code: `#include <gtest/gtest.h>
#include "inventario/inventario.hpp"

TEST(Inventario, AgregarIncrementaStock) {
    Inventario inv;
    inv.agregar("tornillo", 10);
    inv.agregar("tornillo", 5);
    EXPECT_EQ(inv.stock("tornillo"), 15);
}

TEST(Inventario, RetirarMasDeLoDisponibleLanza) {
    Inventario inv;
    inv.agregar("tuerca", 2);
    EXPECT_THROW(inv.retirar("tuerca", 3), std::invalid_argument);
    EXPECT_EQ(inv.stock("tuerca"), 2);   // garantía fuerte: no cambió
}`,
        },
        {
          type: "p",
          text: "`EXPECT_*` registra el fallo y sigue; `ASSERT_*` aborta el test actual. Catch2 v3 y doctest son alternativas populares con sintaxis más ligera. Sea cual sea el framework, estructura el código para que la lógica viva en una biblioteca (`inventario_core`) que tanto el ejecutable como los tests enlazan.",
        },
        { type: "h2", text: "Qué hace un buen test en C++" },
        {
          type: "p",
          text: "Un test unitario útil es **rápido, determinista y aislado**: no depende del reloj, de la red ni del orden de ejecución. En C++ eso suele exigir diseñar para la testeabilidad: inyectar dependencias por interfaz o por template (un `Reloj` falso, un repositorio en memoria) en lugar de llamar directamente a `std::chrono::system_clock::now()` o abrir archivos dentro de la lógica de negocio.",
        },
        {
          type: "list",
          items: [
            "Prueba el comportamiento observable, no los detalles internos: si refactorizas sin cambiar la API, los tests no deberían romperse.",
            "Cubre los casos borde que en C++ son peligrosos: contenedores vacíos, tamaños máximos, entradas con bytes nulos o UTF-8 multibyte, valores negativos convertidos a sin signo.",
            "Usa tests parametrizados (`TEST_P` en GoogleTest, `GENERATE` en Catch2) para recorrer tablas de entradas y salidas sin duplicar código.",
            "Verifica también las garantías de excepciones: después de una operación que lanza, el objeto debe seguir en un estado válido.",
            "Para lógica `constexpr`, agrega `static_assert` en los propios tests: si falla, ni siquiera compila.",
          ],
        },
        {
          type: "p",
          text: "Además de los tests unitarios conviene tener tests de integración que ejecuten el binario real con entradas de ejemplo, y benchmarks con Google Benchmark o nanobench para detectar regresiones de rendimiento. Los benchmarks se compilan en `Release`, se ejecutan varias veces y se comparan contra una línea base guardada; un cambio de diez por ciento en un microbenchmark puede ser ruido, así que mira tendencias.",
        },
        { type: "h2", text: "Presets y el flujo diario" },
        {
          type: "code",
          lang: "bash",
          code: `cmake --preset debug                 # configura en build/debug con Ninja
cmake --build --preset debug          # compila en paralelo
ctest --preset debug --output-on-failure
cmake --build build/debug --target inventario_test`,
        },
        {
          type: "list",
          items: [
            "Define en `CMakePresets.json` configuraciones `debug`, `release` y `asan` para que todo el equipo y la CI usen las mismas opciones.",
            "Compila fuera del árbol de fuentes (`build/`), nunca dentro.",
            "Gestiona dependencias con vcpkg (modo manifiesto con `vcpkg.json`) o Conan para versiones reproducibles; `FetchContent` es cómodo para pocas dependencias.",
            "En la CI ejecuta la matriz GCC/Clang/MSVC, tests con sanitizers y `clang-tidy` sobre `compile_commands.json`.",
            "Mide cobertura con `--coverage` y `gcovr` o `llvm-cov`, pero no la conviertas en el único objetivo.",
          ],
        },
      ],
      keyTakeaways: [
        "CMake moderno se basa en targets con propiedades `PUBLIC`/`PRIVATE`.",
        "Separa la lógica en una biblioteca que enlazan el ejecutable y los tests.",
        "GoogleTest + `gtest_discover_tests` + CTest integran los tests en la CI.",
        "Los presets hacen reproducible la configuración para todo el equipo.",
      ],
    },
    {
      slug: "cpp-sanitizers-y-seguridad",
      title: "Sanitizers, hardening y seguridad de memoria en C++",
      summary:
        "Detecta errores de memoria con ASan, UBSan y TSan, endurece binarios con flags del compilador y aplica prácticas de C++ seguro en 2026.",
      skillId: "cpp",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "La mayoría de las vulnerabilidades graves en software escrito en C y C++ son errores de **seguridad de memoria**: desbordamientos de buffer, use-after-free, lecturas fuera de límites. Agencias de ciberseguridad y grandes empresas presionan para reducirlos, y la comunidad de C++ respondió con perfiles de seguridad, hardening de la biblioteca estándar y mejores herramientas. Escribir C++ profesional en 2026 implica usar todas estas defensas.",
        },
        { type: "h2", text: "Sanitizers: detección en ejecución" },
        {
          type: "list",
          items: [
            "**AddressSanitizer** (`-fsanitize=address`): fuera de límites en heap, pila y globales, use-after-free, doble liberación, fugas (con LeakSanitizer). Ralentiza unas 2 veces.",
            "**UndefinedBehaviorSanitizer** (`-fsanitize=undefined`): desbordamiento con signo, desplazamientos inválidos, desreferencia nula, conversiones fuera de rango, accesos desalineados.",
            "**ThreadSanitizer** (`-fsanitize=thread`): data races. No se combina con ASan.",
            "**MemorySanitizer** (Clang, `-fsanitize=memory`): lecturas de memoria no inicializada.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `g++ -std=c++20 -g -O1 -fno-omit-frame-pointer \\
    -fsanitize=address,undefined -fno-sanitize-recover=undefined \\
    main.cpp -o app_asan
./app_asan

# Salida típica:
# ==12345==ERROR: AddressSanitizer: heap-use-after-free on address 0x6020...
# READ of size 4 at 0x6020... thread T0
#     #0 0x4011a6 in procesar(std::vector<int>&) main.cpp:14`,
          caption: "Con `-g` obtienes archivo y línea exactos. `-fno-sanitize-recover` hace que UBSan aborte y falle la CI.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Crea un preset `asan` en CMake y ejecuta toda la suite de tests con él en cada pull request. Los sanitizers solo encuentran errores en el código que se ejecuta, así que se combinan muy bien con **fuzzing** (libFuzzer, AFL++), que genera entradas aleatorias guiadas por cobertura.",
        },
        {
          type: "p",
          text: "Un harness de libFuzzer es una función `extern \"C\" int LLVMFuzzerTestOneInput(const uint8_t* data, size_t size)` que pasa los bytes a tu parser. Se compila con Clang usando `-fsanitize=fuzzer,address` y se deja correr horas en CI o en servicios como OSS-Fuzz. Los parsers de formatos de archivo, protocolos de red y deserializadores son los candidatos obvios: es exactamente el código que recibe datos de atacantes.",
        },
        { type: "h2", text: "Hardening del binario de producción" },
        {
          type: "p",
          text: "Los sanitizers son para desarrollo y CI. En producción se activan mitigaciones baratas que convierten muchos errores explotables en caídas controladas. La OpenSSF publica una guía de opciones recomendadas para GCC y Clang; un punto de partida razonable:",
        },
        {
          type: "code",
          lang: "bash",
          code: `g++ -std=c++20 -O2 \\
    -D_FORTIFY_SOURCE=3 \\
    -D_GLIBCXX_ASSERTIONS \\
    -fstack-protector-strong -fstack-clash-protection \\
    -fcf-protection=full \\
    -fPIE -pie -Wl,-z,relro,-z,now -Wl,-z,noexecstack \\
    -Wall -Wextra -Wformat=2 -Werror=format-security \\
    main.cpp -o app`,
        },
        {
          type: "list",
          items: [
            "`_GLIBCXX_ASSERTIONS` (libstdc++) o el modo de hardening de libc++ verifican límites en `operator[]` de `vector`, `string`, `span` y otros, con costo bajo.",
            "`_FORTIFY_SOURCE` añade chequeos a funciones de C como `memcpy` cuando se conoce el tamaño del destino.",
            "PIE + RELRO + pila no ejecutable dificultan la explotación de corrupciones de memoria.",
          ],
        },
        { type: "h2", text: "Código seguro por construcción" },
        {
          type: "code",
          lang: "cpp",
          code: `#include <array>
#include <span>
#include <string>
#include <cstdint>

// Antes: void copiar(char* dst, const char* src, int n);  // ¿quién verifica n?
void procesar(std::span<const std::uint8_t> datos);       // puntero + tamaño juntos

std::string nombre_de_usuario(std::span<const char> buf) {
    return std::string(buf.begin(), buf.end());   // sin strcpy, sin terminador asumido
}

int leer_indice(const std::array<int, 8>& tabla, std::size_t i) {
    return tabla.at(i);    // lanza std::out_of_range en vez de leer basura
}`,
        },
        {
          type: "list",
          items: [
            "Prohíbe en revisión `strcpy`, `sprintf`, `gets` y aritmética de punteros cruda en código nuevo; usa `std::string`, `std::format` (C++20) y `std::span`.",
            "Valida todo dato externo (tamaños, índices, longitudes) **antes** de usarlo, y usa tipos sin signo con cuidado: `size - 1` con `size == 0` da un número enorme.",
            "Convierte con `std::from_chars` y comprueba errores; nunca uses `atoi`.",
            "Ejecuta `clang-tidy` con los checks `bugprone-*`, `cppcoreguidelines-*` y `cert-*`, y trata las advertencias como errores en CI.",
            "Mantén al día el compilador y las dependencias: cada versión trae diagnósticos y mitigaciones nuevas.",
          ],
        },
        {
          type: "p",
          text: "Por último, la seguridad también es arquitectura: aísla el parseo de entradas no confiables en procesos con pocos privilegios, limita tamaños máximos de mensajes y registra los fallos de validación. Si un componente nuevo procesa entradas hostiles y no tiene requisitos de rendimiento extremos, evalúa escribirlo en un lenguaje con seguridad de memoria e integrarlo con C++.",
        },
      ],
      keyTakeaways: [
        "ASan + UBSan en todos los tests de CI; TSan para código concurrente.",
        "Combina sanitizers con fuzzing para cubrir entradas que no imaginaste.",
        "En producción activa `_FORTIFY_SOURCE`, assertions de la STL, stack protector, PIE y RELRO.",
        "Reemplaza punteros más tamaño por `std::span` y funciones de C inseguras por equivalentes de C++.",
      ],
    },
  ],
};

export default track;
