import type { Lesson } from "../../types";

/** C++ (formato guiado), lecciones 17–24: concurrencia y producción. Plan: docs/curriculum/cpp.md */
const lessons: Lesson[] = [
  {
    slug: "cpp-hilos-y-mutex",
    title: "Hilos y mutex: varios trabajos a la vez",
    summary: "Lanza hilos con std::jthread, entiende por qué una data race es indefinida y protégela con mutex, scoped_lock y lock_guard.",
    skillId: "cpp",
    level: "avanzado",
    minutes: 9,
    module: "Concurrencia",
    objective: "lanzar hilos con `std::jthread`, reconocer una data race y protegerla con `std::mutex` y `std::scoped_lock`.",
    blocks: [
      {
        type: "p",
        text: "Un programa procesa las fotos que suben los usuarios de una inmobiliaria: las achica y les pone una marca de agua. Tu computadora tiene 8 núcleos, pero el programa usa uno solo y tarda una hora. Si reparte el trabajo en 8 hilos, podría tardar mucho menos. Si lo hace mal, puede dar resultados distintos en cada ejecución.",
      },
      {
        type: "term",
        term: "Hilo (thread)",
        definition: "una secuencia de instrucciones que se ejecuta al mismo tiempo que otras dentro del mismo programa. Todos los hilos comparten la misma memoria.",
      },
      { type: "h2", text: "Lanzar hilos con std::jthread" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <thread>
#include <vector>

void procesar_lote(int desde, int hasta) { /* achicar fotos [desde, hasta) */ }

int main() {
    std::vector<std::jthread> hilos;
    for (int i = 0; i < 8; ++i)
        hilos.emplace_back(procesar_lote, i * 100, (i + 1) * 100);
}   // cada jthread espera a que su hilo termine (join) al destruirse`,
        caption: "`std::jthread` (C++20) es RAII para hilos: al destruirse, espera a que el hilo termine.",
      },
      {
        type: "p",
        text: "El `std::thread` clásico tiene una trampa: si se destruye sin que llames a `join()` (esperar) o `detach()` (soltarlo), el programa se cierra de golpe. `std::jthread` hace el `join` solo y además permite pedirle al hilo que se detenga con `request_stop()`. Úsalo por defecto.",
      },
      { type: "h2", text: "El problema: dos hilos, un mismo dato" },
      {
        type: "code",
        lang: "cpp",
        code: `int procesadas = 0;   // compartida entre hilos

void trabajar() {
    for (int i = 0; i < 100'000; ++i)
        ++procesadas;   // MAL: data race
}
// Con 8 hilos esperas 800.000. Puedes obtener 312.457, otro número cada vez,
// o algo peor: es comportamiento indefinido.`,
      },
      {
        type: "term",
        term: "Data race",
        definition: "cuando dos hilos acceden al mismo dato al mismo tiempo, al menos uno escribe y no hay sincronización. En C++ no es «un resultado raro»: es comportamiento indefinido.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "`++procesadas` parece un solo paso, pero son tres: leer el número, sumarle uno, escribirlo. Es como dos cajeros que comparten una planilla: los dos leen «41», los dos escriben «42», y una venta se perdió. Hace falta un turno para usar la planilla.",
      },
      {
        type: "check",
        question: "Ejecutaste el programa con la data race diez veces y siempre dio 800.000. ¿Está bien?",
        options: [
          "Sí: si da bien diez veces seguidas, el código es correcto y la data race no importa.",
          "No: la data race sigue ahí. Puede fallar con más carga, otro procesador u otra optimización.",
          "Sí, porque `int` es atómico en las computadoras modernas y una suma nunca se puede cortar a la mitad.",
        ],
        answer: 1,
        explanation: "Los errores de concurrencia dependen del momento exacto en que corre cada hilo. Que un test pase no prueba nada. Por eso existe ThreadSanitizer, que detecta la race aunque el resultado salga bien.",
      },
      { type: "h2", text: "Mutex: un turno para el dato" },
      {
        type: "term",
        term: "Mutex",
        definition: "un candado que solo un hilo puede tener a la vez (*mutual exclusion*). Mientras un hilo lo tiene, los demás que lo pidan esperan.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `#include <mutex>
class Contador {
public:
    void sumar() {
        std::scoped_lock lock{m_};   // toma el mutex; lo suelta al salir del bloque
        ++valor_;
    }
    int valor() const {
        std::scoped_lock lock{m_};
        return valor_;
    }
private:
    mutable std::mutex m_;   // mutable: se puede tomar incluso en métodos const
    int valor_{0};
};`,
        caption: "El mutex vive junto a los datos que protege: no hay forma de tocar `valor_` sin el candado.",
      },
      {
        type: "p",
        text: "Nunca llames a `m.lock()` y `m.unlock()` a mano: si en el medio hay una excepción o un `return`, el mutex queda tomado para siempre. `std::scoped_lock` (o `std::lock_guard`) es RAII: toma el candado al crearse y lo suelta al destruirse. `std::unique_lock` hace lo mismo, pero permite soltarlo antes.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "**Deadlock**: el hilo A toma el mutex 1 y espera el 2; el hilo B tomó el 2 y espera el 1. Se quedan esperando para siempre. Para evitarlo, toma varios mutex juntos con `std::scoped_lock lock{m1, m2};`, mantén cortas las secciones con candado y nunca llames a código ajeno mientras lo tienes.",
      },
      {
        type: "try",
        prompt: "Una función guarda en un hilo aparte una lambda `[&] { enviar(pedido); }`, donde `pedido` es una variable local, y retorna enseguida. ¿Qué puede salir mal?",
        answer: "`[&]` captura `pedido` por referencia. La función retorna y `pedido` se destruye mientras el otro hilo todavía puede estar usándolo: referencia colgante. En código que corre después o en otro hilo, captura por valor o mueve lo necesario: `[p = std::move(pedido)] { enviar(p); }`.",
      },
      {
        type: "check",
        question: "Una caché compartida se lee miles de veces por segundo y se actualiza una vez por minuto. Con un `std::mutex` normal, los lectores se esperan entre sí. ¿Qué alternativa existe?",
        options: [
          "Quitar el mutex, porque casi siempre se lee y una lectura no puede romper la caché.",
          "`std::shared_mutex`: muchos lectores a la vez con `std::shared_lock`, y exclusividad al escribir.",
          "Crear un mutex por cada lector, así ninguno espera a otro y el escritor los toma todos.",
        ],
        answer: 1,
        explanation: "Leer mientras alguien escribe sigue siendo una data race, así que no se puede quitar la protección. `shared_mutex` permite lecturas simultáneas y bloquea a todos solo durante la escritura.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un mutex resuelve casi todo, pero a veces es demasiado para un simple contador, y a veces un hilo necesita esperar a que otro le avise algo. En la próxima lección vas a ver atomics, condition variables y cómo C++ ordena lo que ve cada hilo.",
      },
    ],
    keyTakeaways: [
      "`std::jthread` lanza un hilo y espera a que termine al destruirse.",
      "Una data race es comportamiento indefinido, aunque el resultado parezca correcto.",
      "Protege los datos compartidos con un mutex y `std::scoped_lock`; nunca `lock()` a mano.",
      "Evita deadlocks tomando varios mutex juntos y con secciones críticas cortas.",
    ],
  },
  {
    slug: "cpp-atomics-y-condition-variables",
    title: "Atomics, condition variables y el modelo de memoria",
    summary: "Contadores y banderas con std::atomic, esperar eventos con condition_variable y qué garantizan acquire y release.",
    skillId: "cpp",
    level: "avanzado",
    minutes: 10,
    module: "Concurrencia",
    objective: "usar `std::atomic` para contadores y banderas, esperar eventos con `condition_variable` y explicar qué garantiza el par acquire/release.",
    blocks: [
      {
        type: "p",
        text: "Un servidor cuenta cuántas peticiones atendió para mostrarlo en un panel. Poner un mutex alrededor de un `++` funciona, pero es pesado para algo tan chico. Y otro hilo del mismo servidor tiene que dormir hasta que llegue un pedido a la cola, sin revisar la cola un millón de veces por segundo.",
      },
      {
        type: "term",
        term: "Operación atómica",
        definition: "una operación que ocurre «de una sola vez» para los demás hilos: nadie puede ver un estado a medias. `std::atomic<T>` hace atómicas las operaciones sobre tipos chicos como enteros, booleanos o punteros.",
      },
      { type: "h2", text: "std::atomic para contadores y banderas" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <atomic>
std::atomic<long> peticiones{0};
std::atomic<bool> apagando{false};

void atender() {
    peticiones.fetch_add(1);          // atómico: sin data race, sin mutex
    if (apagando.load()) return;
}

void apagar() {
    bool esperado = false;
    if (apagando.compare_exchange_strong(esperado, true)) {
        // solo el primer hilo que llega entra aquí
    }
}`,
        caption: "`compare_exchange_strong`: «si vale lo que espero, cámbialo», todo en un solo paso.",
      },
      {
        type: "p",
        text: "Cuidado: que cada operación sea atómica no hace atómica una secuencia. `if (x.load() == 0) x.store(1);` tiene una carrera lógica: entre la lectura y la escritura, otro hilo puede meterse. Para «compara y cambia» existe `compare_exchange_strong`; para algo más complejo, usa un mutex.",
      },
      {
        type: "check",
        question: "Ocho hilos hacen `peticiones.fetch_add(1)` cien mil veces cada uno, con `peticiones` de tipo `std::atomic<long>`. ¿Cuánto vale al final?",
        options: [
          "Un número variable, menor a 800.000, por las carreras.",
          "Exactamente 800.000: cada suma es indivisible.",
          "Depende del procesador y de cuántos núcleos tiene.",
        ],
        answer: 1,
        explanation: "Con `std::atomic`, el «leer, sumar, escribir» ocurre de una sola vez para todos los hilos. No se pierden sumas y no hay comportamiento indefinido.",
      },
      { type: "h2", text: "Esperar sin desperdiciar: condition_variable" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <condition_variable>
#include <mutex>
#include <queue>
std::mutex m;
std::condition_variable hay_trabajo;
std::queue<int> pedidos;
void productor(int id) {
    { std::scoped_lock lock{m}; pedidos.push(id); }
    hay_trabajo.notify_one();   // despierta a un consumidor
}
int consumidor() {
    std::unique_lock lock{m};
    hay_trabajo.wait(lock, [] { return !pedidos.empty(); });   // duerme hasta que haya
    int id = pedidos.front(); pedidos.pop(); return id;
}`,
      },
      {
        type: "term",
        term: "Condition variable",
        definition: "un mecanismo para que un hilo duerma hasta que otro le avise que algo cambió. Siempre se usa junto con un mutex y una condición que se vuelve a comprobar al despertar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el sistema de turnos con pantalla de un banco. En vez de preguntar cada diez segundos «¿ya me toca?», te sientas y esperas el aviso. Al sonar, igual miras la pantalla para confirmar que es tu número: a veces suena por otro.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Usa siempre `wait` con el predicado (la lambda). Un hilo puede despertarse sin que nadie haya avisado (se llama despertar espurio), u otro consumidor pudo llevarse el pedido antes. El predicado vuelve a comprobar la condición y, si no se cumple, vuelve a dormir.",
      },
      { type: "h2", text: "Qué ve cada hilo: el modelo de memoria" },
      {
        type: "p",
        text: "El compilador y el procesador reordenan lecturas y escrituras para ir más rápido. En un solo hilo nunca lo notas; entre hilos, sí. El **modelo de memoria** de C++ define cuándo lo que escribe un hilo es visible para otro: la relación *happens-before* («ocurre antes»). La establecen los mutex, el `join` de un hilo y los atomics.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `int dato = 0;                       // no atómico
std::atomic<bool> listo{false};

void productor() {
    dato = 42;                                       // (1)
    listo.store(true, std::memory_order_release);    // (2) publica lo anterior
}
void consumidor() {
    while (!listo.load(std::memory_order_acquire)) {}  // (3) se sincroniza con (2)
    // aquí dato == 42 está garantizado               // (4)
}`,
        caption: "release en (2) y acquire en (3): todo lo escrito antes de publicar es visible después de leer.",
      },
      {
        type: "compare",
        caption: "Órdenes de memoria más usados",
        columns: ["Qué garantiza", "Cuándo"],
        rows: [
          { label: "`seq_cst` (por defecto)", values: ["Un orden único que todos los hilos ven igual", "Siempre, salvo que midas que hace falta otro."] },
          { label: "`acquire` / `release`", values: ["Lo escrito antes de publicar se ve después de leer", "Publicar datos de un hilo a otro."] },
          { label: "`relaxed`", values: ["Solo atomicidad, ningún orden", "Contadores para estadísticas."] },
        ],
      },
      {
        type: "try",
        prompt: "Un compañero usa `volatile bool listo` para avisar entre hilos, «porque así el compilador no lo optimiza». ¿Qué le dices?",
        answer: "Que `volatile` no sirve para sincronizar hilos en C++: no da atomicidad ni orden entre hilos, así que sigue siendo una data race. Existe para memoria de hardware (registros de dispositivos). Lo correcto es `std::atomic<bool>`.",
      },
      {
        type: "check",
        question: "En la integración continua (CI: los servidores que compilan y prueban cada cambio), con procesadores x86, un código que se sincroniza solo con atomics `relaxed` siempre funciona, pero en producción (servidores ARM) a veces lee datos viejos. ¿Qué es lo más probable?",
        options: [
          "Un bug del procesador ARM, que no respeta las operaciones atómicas como x86.",
          "Un orden de memoria demasiado débil: x86 reordena poco y escondía el error; ARM lo muestra.",
          "Que falta `volatile` en las variables compartidas, para que ARM no las guarde en la caché del núcleo.",
        ],
        answer: 1,
        explanation: "x86 da garantías de orden más fuertes que ARM, así que muchos errores de orden de memoria solo aparecen en ARM. Empieza con `seq_cst` o con mutex y relaja solo con mediciones y una revisión cuidadosa.",
      },
      {
        type: "p",
        text: "Para trabajo de más alto nivel, C++ ofrece `std::async` y `std::future` para tareas que devuelven un valor, `std::latch` y `std::barrier` para coordinar grupos de hilos, y algoritmos paralelos como `std::sort(std::execution::par, …)`. En servidores reales se usan pools de hilos o bibliotecas como Asio en lugar de un hilo por tarea.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las data races son solo un tipo de comportamiento indefinido. En la próxima lección vas a ver la lista completa de los más comunes y por qué el optimizador puede convertirlos en errores muy difíciles de entender.",
      },
    ],
    keyTakeaways: [
      "`std::atomic` hace indivisibles operaciones sobre tipos chicos; una secuencia de operaciones no lo es.",
      "`condition_variable::wait` siempre con predicado, junto a un mutex.",
      "Happens-before lo establecen los mutex, el `join` y los atomics; release/acquire publica datos entre hilos.",
      "`volatile` no sincroniza hilos; empieza con `seq_cst` y relaja solo con mediciones.",
    ],
  },
  {
    slug: "cpp-comportamiento-indefinido",
    title: "Comportamiento indefinido: cuando el compilador deja de protegerte",
    summary: "Qué es el comportamiento indefinido, los casos más comunes y por qué un programa con UB puede romperse solo al optimizar.",
    skillId: "cpp",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "reconocer los comportamientos indefinidos más comunes y explicar por qué un programa con UB puede funcionar en debug y romperse con `-O2`.",
    blocks: [
      {
        type: "p",
        text: "Un programa pasa todos los tests en la compilación de desarrollo. El equipo lo compila con optimizaciones para producción y, de pronto, un chequeo de seguridad desaparece: el código que lo hacía ya no está en el ejecutable. El compilador no tiene un bug. El programa tenía comportamiento indefinido y el compilador lo aprovechó.",
      },
      {
        type: "term",
        term: "Comportamiento indefinido (UB)",
        definition: "una operación para la que el estándar de C++ no impone ningún resultado: puede funcionar, dar basura, cerrar el programa o hacer algo distinto con otro compilador. En inglés, *undefined behavior*.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el contrato de alquiler de un auto que dice: «el conductor nunca superará los 200 km/h». La empresa diseñó todo suponiendo que cumples: no revisa qué pasa por encima. El optimizador hace lo mismo: supone que tu programa nunca tiene UB y razona a partir de ahí. Si rompes el contrato, nada de lo que el compilador hizo tiene por qué tener sentido.",
      },
      { type: "h2", text: "Por qué el optimizador puede borrar tu código" },
      {
        type: "term",
        term: "Optimizador",
        definition: "la parte del compilador que reescribe tu programa para que corra más rápido sin cambiar lo que hace. Con `-O0` casi no actúa (se usa al desarrollar); con `-O2` trabaja a fondo (se usa en producción).",
      },
      {
        type: "code",
        lang: "cpp",
        code: `// Desbordar un int con signo es UB, así que el compilador
// supone que no pasa y puede convertir esto en «return true;»:
bool siempre_mayor(int x) { return x + 1 > x; }

int leer(int* p) {
    int v = *p;            // si p fuera nulo, esto ya sería UB...
    if (p == nullptr)      // ...así que «p no puede ser nulo»
        return -1;         // y el optimizador puede borrar este chequeo
    return v;
}`,
      },
      {
        type: "check",
        question: "Un programa con UB funciona perfecto en tu laptop con `-O0`. ¿Qué puedes esperar al compilarlo con `-O2` u otro compilador?",
        options: [
          "Lo mismo: si funciona una vez, funciona siempre, porque el código fuente no cambió.",
          "Cualquier cosa: el UB puede pasar desapercibido en una configuración y romperse en otra.",
          "Un error de compilación que señala el UB, porque `-O2` analiza el código con más detalle.",
        ],
        answer: 1,
        explanation: "El compilador no está obligado a detectar UB, y cada nivel de optimización hace suposiciones distintas. Por eso el UB es tan peligroso: puede vivir meses escondido.",
      },
      { type: "h2", text: "Los UB más comunes" },
      {
        type: "list",
        items: [
          "Desbordar un entero **con signo** (los sin signo dan la vuelta de forma definida).",
          "Leer o escribir fuera de un arreglo o vector, aunque sea solo leer.",
          "Usar memoria liberada, liberarla dos veces o acceder a lo apuntado (`*p`) por un puntero nulo.",
          "Leer una variable sin inicializar.",
          "Una data race entre hilos.",
          "Usar referencias, punteros o iteradores invalidados, o una función que no devuelve valor cuando debía.",
        ],
      },
      {
        type: "term",
        term: "Strict aliasing",
        definition: "la regla que prohíbe leer un objeto a través de un puntero de un tipo incompatible, como ver los bytes de un `float` con un `int*`. El compilador asume que no lo haces.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `#include <bit>
#include <cstdint>

float f = 1.5f;
// std::uint32_t mal = *reinterpret_cast<std::uint32_t*>(&f);  // UB: aliasing
std::uint32_t bien = std::bit_cast<std::uint32_t>(f);          // C++20, definido`,
        caption: "`std::bit_cast` copia los bits de un tipo a otro del mismo tamaño de forma segura.",
      },
      {
        type: "compare",
        caption: "No todo lo «raro» es indefinido",
        columns: ["Qué significa", "Ejemplo"],
        rows: [
          { label: "Definido por la implementación", values: ["Cada compilador elige y lo documenta", "El tamaño de `int`"] },
          { label: "No especificado", values: ["Una de varias opciones válidas", "El orden en que se evalúan los argumentos de una función"] },
          { label: "Indefinido", values: ["Ningún requisito: el programa entero pierde sentido", "`v[10]` en un vector de 3"] },
        ],
      },
      { type: "h2", text: "Cómo defenderte" },
      {
        type: "list",
        items: [
          "Advertencias al máximo (`-Wall -Wextra -Wconversion`) y tratarlas como errores en CI.",
          "Sanitizers en todos los tests: detectan UB al ejecutar (lo verás en detalle en la lección 22).",
          "Tipos que hacen imposible el error: `std::span`, `std::optional`, `.at()` en zonas sensibles.",
          "Lógica pura en funciones `constexpr` con `static_assert`: el compilador rechaza el UB al evaluarlas.",
        ],
      },
      {
        type: "p",
        text: "El lenguaje también avanza. C++26 convierte la lectura de variables sin inicializar en «comportamiento erróneo», con consecuencias acotadas en lugar de UB, suma funciones de aritmética saturada como `std::add_sat` (si el resultado no entra, se queda en el máximo en vez de desbordar) y define una biblioteca estándar «endurecida» que verifica límites. Los *contracts* (`pre`, `post`) llegan para expresar precondiciones, aunque el soporte en compiladores todavía está madurando.",
      },
      {
        type: "try",
        prompt: "Busca el UB: `std::vector<int> v; int ultimo = v[v.size() - 1];` con `v` vacío.",
        answer: "Hay dos problemas encadenados. `v.size()` es 0 y es sin signo, así que `0 - 1` da un número enorme (eso está definido, da la vuelta). Después, `v[ese número]` lee fuera del vector: eso sí es UB. Solución: comprobar `if (!v.empty())` y usar `v.back()`.",
      },
      {
        type: "check",
        question: "Para validar una suma que no debe desbordar, alguien escribe `if (a + b < a) error();` con `int a, b` positivos. ¿Por qué no sirve?",
        options: [
          "Sí sirve: si la suma se desborda, el resultado da la vuelta y queda menor que `a`.",
          "El desborde con signo es UB: el compilador puede suponer que `a + b < a` es falso y borrar el chequeo.",
          "Porque `<` no funciona con el resultado de una suma de `int`, y hay que guardarla antes en otra variable.",
        ],
        answer: 1,
        explanation: "El chequeo usa justamente el UB que intenta detectar. Hay que comprobar antes de sumar (`if (a > INT_MAX - b)`), usar `__builtin_add_overflow` de GCC/Clang o `std::add_sat` de C++26.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué buscar. Ahora toca armar el proyecto como lo hace un equipo: con CMake, que describe cómo se construye todo y suma advertencias, dependencias y tests en un solo lugar.",
      },
    ],
    keyTakeaways: [
      "El UB no tiene resultado definido; el optimizador supone que nunca ocurre y razona desde ahí.",
      "Los más comunes: desborde con signo, fuera de límites, use-after-free, variables sin inicializar y data races.",
      "Que funcione en debug no prueba nada: el UB puede aparecer con `-O2` u otro compilador.",
      "Defensa: advertencias, sanitizers, tipos seguros y `constexpr` con `static_assert`.",
    ],
  },
  {
    slug: "cpp-cmake-y-dependencias",
    title: "CMake y dependencias",
    summary: "Describe tu proyecto con targets de CMake, separa biblioteca y ejecutable, usa presets y suma dependencias con vcpkg o FetchContent.",
    skillId: "cpp",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "describir un proyecto con targets de CMake, compilarlo con presets y sumar una dependencia con vcpkg o FetchContent.",
    blocks: [
      {
        type: "p",
        text: "Tu proyecto ya tiene 40 archivos, usa una biblioteca externa para leer JSON y el equipo trabaja en Linux, Windows y macOS. Escribir a mano el comando de `g++` con todos los archivos, opciones y rutas es imposible de mantener. Y cada persona terminaría compilando con opciones distintas.",
      },
      {
        type: "term",
        term: "Sistema de build",
        definition: "una herramienta que sabe qué archivos compilar, con qué opciones y en qué orden, y que recompila solo lo que cambió. En C++ el estándar de hecho es **CMake**.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "CMake es como un arquitecto que dibuja los planos, no el albañil. Tú describes qué quieres construir (bibliotecas, ejecutables, de qué dependen) y CMake genera los planos para la herramienta que construye de verdad: Ninja, Make o Visual Studio, según la máquina.",
      },
      { type: "h2", text: "Un proyecto basado en targets" },
      {
        type: "code",
        lang: "cmake",
        code: `cmake_minimum_required(VERSION 3.28)
project(inventario VERSION 1.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_EXPORT_COMPILE_COMMANDS ON)   # para clangd y clang-tidy

add_library(inventario_core src/inventario.cpp)
target_include_directories(inventario_core PUBLIC include)
target_compile_options(inventario_core PRIVATE
  $<$<CXX_COMPILER_ID:GNU,Clang>:-Wall -Wextra -Wpedantic> $<$<CXX_COMPILER_ID:MSVC>:/W4>)

add_executable(inventario src/main.cpp)
target_link_libraries(inventario PRIVATE inventario_core)`,
        caption: "La lógica vive en una biblioteca; el ejecutable solo tiene `main` y la enlaza.",
      },
      {
        type: "term",
        term: "Target",
        definition: "algo que CMake construye: una biblioteca (`add_library`) o un ejecutable (`add_executable`). Cada target tiene sus propias opciones, rutas y dependencias.",
      },
      {
        type: "p",
        text: "`PUBLIC` significa «esto lo necesito yo y también quien me use»: la carpeta `include` se propaga al ejecutable. `PRIVATE` queda solo dentro del target: las advertencias se aplican a tu código, no a quien lo enlace. Separar la lógica en `inventario_core` permite que el ejecutable y los tests usen el mismo código.",
      },
      {
        type: "check",
        question: "Un compañero agrega `set(CMAKE_CXX_FLAGS \"-Werror\")` al principio del proyecto, y deja de compilar una dependencia externa. ¿Qué pasó?",
        options: [
          "La dependencia está rota y hay que reemplazarla por otra que compile sin advertencias.",
          "Esa opción global afecta también al código de terceros; con `target_compile_options(... PRIVATE -Werror)` no.",
          "CMake no soporta `-Werror` en `CMAKE_CXX_FLAGS` y corta la configuración de todos los targets.",
        ],
        answer: 1,
        explanation: "El CMake antiguo (`include_directories`, `add_definitions`, modificar `CMAKE_CXX_FLAGS`) cambia todo el proyecto. El CMake moderno trabaja por target, así cada uno controla sus requisitos.",
      },
      { type: "h2", text: "Presets: todos compilan igual" },
      {
        type: "code",
        lang: "bash",
        code: `cmake --preset debug                    # configura en build/debug
cmake --build --preset debug             # compila (en paralelo)
cmake --preset release && cmake --build --preset release`,
        caption: "Las configuraciones se definen una vez en CMakePresets.json, que se sube al repositorio.",
      },
      {
        type: "p",
        text: "`CMakePresets.json` guarda configuraciones con nombre: `debug` (sin optimizar, con información para el depurador), `release` (optimizado) y, como verás después, `asan` (con sanitizers). El equipo y la CI usan exactamente las mismas opciones. Y siempre se compila en una carpeta aparte (`build/`), nunca mezclado con el código.",
      },
      { type: "h2", text: "Dependencias externas" },
      {
        type: "code",
        lang: "cmake",
        code: `# Opción 1: vcpkg en modo manifiesto (vcpkg.json lista "nlohmann-json")
find_package(nlohmann_json CONFIG REQUIRED)
target_link_libraries(inventario_core PUBLIC nlohmann_json::nlohmann_json)

# Opción 2: FetchContent descarga la dependencia al configurar
include(FetchContent)
FetchContent_Declare(fmt
  GIT_REPOSITORY https://github.com/fmtlib/fmt.git GIT_TAG 11.1.4)
FetchContent_MakeAvailable(fmt)
target_link_libraries(inventario_core PRIVATE fmt::fmt)`,
      },
      {
        type: "p",
        text: "C++ no tiene un gestor de paquetes oficial como npm o pip. Los dos más usados son **vcpkg** y **Conan**: declaras las dependencias con su versión en un archivo y la herramienta las descarga y compila. `FetchContent` es cómodo para una o dos dependencias chicas, porque no necesita nada instalado aparte de CMake.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Fija siempre la versión de cada dependencia (un tag o un commit, nunca «la última»). Si no, dos personas compilando el mismo commit pueden obtener programas distintos, y un cambio ajeno puede romper tu build un lunes cualquiera.",
      },
      {
        type: "try",
        prompt: "Un equipo tiene un único `add_executable` con los 40 `.cpp` adentro, incluido `main.cpp`. Quieren agregar tests. ¿Qué cambio de estructura propones y por qué?",
        answer: "Mover todo menos `main.cpp` a un `add_library(app_core ...)` y hacer que el ejecutable lo enlace con `target_link_libraries`. Después, el ejecutable de tests enlaza la misma biblioteca. Así el código se compila una vez y los tests prueban exactamente lo que se usa en producción, sin un segundo `main`.",
      },
      {
        type: "check",
        question: "Agregas una biblioteca `red` que tu biblioteca `inventario_core` usa solo en sus `.cpp` (no en sus headers públicos). ¿Cómo la enlazas?",
        options: [
          "`target_link_libraries(inventario_core PUBLIC red)`, para que quien la use también tenga `red`.",
          "`target_link_libraries(inventario_core PRIVATE red)`: quien la use no necesita conocer `red`.",
          "Copiando los archivos de `red` dentro de `src/`, para que se compilen junto con `inventario_core`.",
        ],
        answer: 1,
        explanation: "`PRIVATE` es para lo que solo usa la implementación. Si los headers públicos de `inventario_core` incluyeran headers de `red`, ahí sí haría falta `PUBLIC`, porque quien los incluye también los necesita.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con la biblioteca separada del ejecutable, testear se vuelve fácil. En la próxima lección vas a escribir tests con GoogleTest y a correrlos con CTest en cada cambio.",
      },
    ],
    keyTakeaways: [
      "CMake describe el proyecto en targets; cada target tiene sus opciones y dependencias.",
      "`PUBLIC` se propaga a quien te usa; `PRIVATE` queda adentro.",
      "Pon la lógica en una biblioteca que enlazan el ejecutable y los tests.",
      "Presets para compilar todos igual; vcpkg, Conan o FetchContent con versiones fijas para dependencias.",
    ],
  },
  {
    slug: "cpp-testing-con-googletest",
    title: "Tests con GoogleTest y CTest",
    summary: "Escribe tests con GoogleTest, intégralos en CMake con CTest y diseña código C++ fácil de testear con dependencias inyectadas.",
    skillId: "cpp",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "escribir tests con GoogleTest, correrlos con CTest y diseñar código que se pueda testear sin depender del reloj, la red o el disco.",
    blocks: [
      {
        type: "p",
        text: "Corriges un error en el cálculo de descuentos de una tienda. El arreglo funciona, pero sin darte cuenta rompiste los envíos gratis. Te enteras una semana después, por las quejas. Un test automático lo habría detectado en segundos, antes de que el cambio llegara a producción.",
      },
      {
        type: "term",
        term: "Test unitario",
        definition: "un pequeño programa que ejecuta una parte de tu código con datos conocidos y comprueba que el resultado sea el esperado. Si algo cambia sin querer, el test falla.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Los tests son como la lista de chequeo de un piloto antes de despegar: no confía en la memoria, repasa cada punto siempre. Si alguien tocó algo en el avión, la lista lo descubre antes de estar en el aire.",
      },
      { type: "h2", text: "Tu primer test con GoogleTest" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <gtest/gtest.h>
#include "inventario/inventario.hpp"
TEST(Inventario, AgregarSumaStock) {
    Inventario inv;
    inv.agregar("tornillo", 10);
    inv.agregar("tornillo", 5);
    EXPECT_EQ(inv.stock("tornillo"), 15);
}

TEST(Inventario, RetirarDeMasLanzaYNoCambiaNada) {
    Inventario inv;
    inv.agregar("tuerca", 2);
    EXPECT_THROW(inv.retirar("tuerca", 3), std::invalid_argument);
    EXPECT_EQ(inv.stock("tuerca"), 2);   // garantía fuerte
}`,
      },
      {
        type: "p",
        text: "Cada `TEST` tiene un grupo y un nombre que describe el comportamiento. `EXPECT_EQ` compara y, si falla, lo informa y sigue con el resto del test. `ASSERT_EQ` en cambio corta ese test: úsalo cuando seguir no tiene sentido, por ejemplo si un puntero que vas a usar es nulo.",
      },
      {
        type: "code",
        lang: "cmake",
        code: `# tests/CMakeLists.txt
include(FetchContent)
FetchContent_Declare(googletest
  URL https://github.com/google/googletest/archive/refs/tags/v1.17.0.tar.gz)
FetchContent_MakeAvailable(googletest)

add_executable(inventario_test inventario_test.cpp)
target_link_libraries(inventario_test PRIVATE inventario_core GTest::gtest_main)
include(GoogleTest)
gtest_discover_tests(inventario_test)   # registra cada TEST en CTest`,
        caption: "En el CMakeLists.txt principal: `include(CTest)` y `add_subdirectory(tests)`.",
      },
      {
        type: "check",
        question: "Un test verifica que `buscar` devuelva un puntero y después lee `resultado->nombre`. ¿Qué macro usas para comprobar que el puntero no sea nulo?",
        options: [
          "`EXPECT_NE(resultado, nullptr)`, porque así el test sigue y verifica también el nombre.",
          "`ASSERT_NE(resultado, nullptr)`: si es nulo, leer `->nombre` sería comportamiento indefinido.",
          "Ninguna: si es nulo, el programa avisará solo con una excepción clara al intentar leer `->nombre`.",
        ],
        answer: 1,
        explanation: "`ASSERT_*` corta el test en cuanto falla. Es lo correcto cuando lo siguiente depende de esa condición. Con `EXPECT_*` el test seguiría y usaría un puntero nulo.",
      },
      { type: "h2", text: "Correr los tests" },
      {
        type: "code",
        lang: "bash",
        code: `cmake --preset debug && cmake --build --preset debug
ctest --preset debug --output-on-failure   # corre todos los tests
ctest --preset debug -R Inventario          # solo los que coinciden`,
      },
      { type: "h2", text: "Diseñar para poder testear" },
      {
        type: "p",
        text: "Un buen test es **rápido, repetible y aislado**: no depende del reloj, de la red ni del orden en que corren los tests. Si tu lógica llama directo a `std::chrono::system_clock::now()` o abre un archivo, no puedes probar qué pasa «el 31 de diciembre» sin esperar al 31 de diciembre.",
      },
      {
        type: "term",
        term: "Inyección de dependencias",
        definition: "pasarle a una clase, desde afuera, las piezas que usa (un reloj, un repositorio, un cliente HTTP), en lugar de que las cree ella. En los tests le pasas versiones falsas y controladas.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `struct Reloj {
    virtual ~Reloj() = default;
    virtual std::chrono::sys_days hoy() const = 0;
};

class Promos {
public:
    explicit Promos(const Reloj& reloj) : reloj_{reloj} {}
    bool es_fin_de_anio() const;   // usa reloj_.hoy(), no el reloj del sistema
private:
    const Reloj& reloj_;
};
// En el test: un RelojFalso que siempre devuelve el 31 de diciembre.`,
      },
      {
        type: "list",
        items: [
          "Prueba el comportamiento visible, no los detalles internos: si refactorizas sin cambiar la API, los tests no deberían romperse.",
          "Cubre los bordes peligrosos en C++: contenedores vacíos, valores máximos, negativos convertidos a sin signo.",
          "Usa tests parametrizados (`TEST_P`) para recorrer una tabla de entradas y salidas sin duplicar código.",
        ],
      },
      {
        type: "try",
        prompt: "Tienes 300 tests y pasan todos. Al correrlos en otro orden, fallan dos. ¿Qué indica y qué buscarías?",
        answer: "Que los tests no están aislados: comparten estado. Lo típico es una variable global o `static`, un archivo temporal con el mismo nombre o un singleton que un test deja modificado. Cada test debería crear todo lo que usa. GoogleTest tiene `--gtest_shuffle` para mezclar el orden y descubrir estos problemas.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Catch2 y doctest son alternativas populares con una sintaxis más liviana. Elijas el que elijas, lo importante es lo mismo: la lógica en una biblioteca, tests que corren en segundos y CTest ejecutándolos en cada pull request.",
      },
      {
        type: "check",
        question: "La clase `Factura` llama internamente a una API de impuestos real. Los tests tardan 40 segundos y a veces fallan porque la API no responde. ¿Qué haces?",
        options: [
          "Aumentar el tiempo de espera de la API para que los tests no fallen cuando tarda en responder.",
          "Inyectar la API como una interfaz y, en los tests, usar una versión falsa con datos conocidos.",
          "Borrar esos tests y probar la integración con la API a mano antes de cada versión.",
        ],
        answer: 1,
        explanation: "Con inyección de dependencias, los tests unitarios dejan de depender de la red: son rápidos y deterministas. La integración con la API real se prueba aparte, en pocos tests de integración.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los tests encuentran errores de lógica, pero un test puede pasar aunque el programa lea fuera de un vector. Para cazar los errores de memoria se usan los sanitizers: es el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "GoogleTest: `TEST`, `EXPECT_*` para seguir y `ASSERT_*` para cortar el test.",
      "`gtest_discover_tests` registra cada test en CTest; `ctest --output-on-failure` los corre.",
      "Un buen test es rápido, repetible y aislado: inyecta reloj, red y disco.",
      "Prueba el comportamiento visible y los bordes: vacíos, máximos y conversiones de signo.",
    ],
  },
  {
    slug: "cpp-sanitizers-y-seguridad",
    title: "Sanitizers y seguridad de memoria",
    summary: "Detecta errores de memoria con ASan, UBSan y TSan, prueba entradas hostiles con fuzzing y escribe C++ seguro por construcción.",
    skillId: "cpp",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "cazar errores de memoria con ASan, UBSan y TSan, y escribir código que no los permite por construcción.",
    blocks: [
      {
        type: "p",
        text: "Un servicio procesa archivos que suben los clientes. Un atacante sube uno con un tamaño falso en la cabecera, el código copia más bytes de los que reservó y escribe sobre otra memoria. Con suerte, el servicio se cae. Sin suerte, el atacante ejecuta su propio código en tu servidor.",
      },
      {
        type: "p",
        text: "La mayoría de las vulnerabilidades graves del software en C y C++ son errores de **seguridad de memoria**: desbordamientos de buffer, use-after-free, lecturas fuera de límites. Hoy agencias de ciberseguridad y grandes empresas exigen planes para reducirlos. Escribir C++ profesional implica usar todas las defensas disponibles.",
      },
      {
        type: "term",
        term: "Sanitizer",
        definition: "una opción del compilador que agrega controles al programa para detectar errores mientras corre (memoria inválida, UB, data races) y te dice el archivo y la línea exactos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un sanitizer es como entrenar con un instructor al lado que frena cada vez que pisas la línea. Manejas más lento, pero cada error queda marcado en el momento. No lo llevas en la ruta (producción): lo usas en la práctica (desarrollo y CI).",
      },
      { type: "h2", text: "Los tres sanitizers que vas a usar" },
      {
        type: "compare",
        caption: "Qué detecta cada uno",
        columns: ["Detecta", "Opción"],
        rows: [
          { label: "AddressSanitizer (ASan)", values: ["Fuera de límites, use-after-free, doble liberación, fugas", "`-fsanitize=address`"] },
          { label: "UndefinedBehaviorSanitizer (UBSan)", values: ["Desborde con signo, desplazamientos inválidos, nulos, conversiones", "`-fsanitize=undefined`"] },
          { label: "ThreadSanitizer (TSan)", values: ["Data races (no se combina con ASan)", "`-fsanitize=thread`"] },
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: `g++ -std=c++20 -g -O1 -fno-omit-frame-pointer \\
    -fsanitize=address,undefined -fno-sanitize-recover=undefined \\
    main.cpp -o app_asan
./app_asan
# ==12345==ERROR: AddressSanitizer: heap-use-after-free on address 0x6020...
# READ of size 4 at 0x6020... thread T0
#     #0 0x4011a6 in procesar(std::vector<int>&) main.cpp:14`,
        caption: "`-g` da archivo y línea; `-fno-sanitize-recover` hace que UBSan corte el programa y falle la CI.",
      },
      {
        type: "check",
        question: "Corres los tests con ASan y todos pasan. ¿Qué puedes concluir?",
        options: [
          "Que el programa no tiene ningún error de memoria en ninguna parte del código.",
          "Que el código **que ejecutaron los tests** no tuvo errores que ASan detecte; el resto no se revisó.",
          "Que ya no hacen falta los tests normales, porque ASan revisa todo el programa al compilarlo.",
        ],
        answer: 1,
        explanation: "Los sanitizers solo ven lo que se ejecuta. Por eso se combinan con buenos tests y con fuzzing, que explora entradas que no se te ocurrieron.",
      },
      { type: "h2", text: "Fuzzing: entradas que nunca imaginaste" },
      {
        type: "term",
        term: "Fuzzing",
        definition: "probar un programa con millones de entradas generadas automáticamente y guiadas por qué partes del código alcanzan, buscando las que lo hacen fallar.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `#include <cstddef>
#include <cstdint>
#include <span>

void parsear_imagen(std::span<const std::uint8_t> datos);   // tu código

extern "C" int LLVMFuzzerTestOneInput(const std::uint8_t* data, std::size_t size) {
    parsear_imagen({data, size});
    return 0;
}
// clang++ -std=c++20 -g -fsanitize=fuzzer,address fuzz.cpp parser.cpp -o fuzz`,
        caption: "La función de entrada para libFuzzer: el fuzzer la llama con bytes nuevos una y otra vez.",
      },
      {
        type: "p",
        text: "Los candidatos obvios son los parsers de archivos, de protocolos de red y los deserializadores: el código que recibe datos de desconocidos. Proyectos de código abierto importantes corren fuzzers de forma continua en servicios como OSS-Fuzz.",
      },
      { type: "h2", text: "Seguro por construcción" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <cstdint>
#include <span>
#include <string>

// Antes: void copiar(char* dst, const char* src, int n);   ¿quién verifica n?
void procesar(std::span<const std::uint8_t> datos);         // puntero + tamaño juntos

std::string nombre(std::span<const char> buf) {
    return std::string(buf.begin(), buf.end());   // sin strcpy, sin terminador supuesto
}`,
      },
      {
        type: "list",
        items: [
          "En código nuevo, prohíbe `strcpy`, `sprintf`, `gets` y la aritmética de punteros cruda; usa `std::string`, `std::format` y `std::span`.",
          "Valida tamaños, índices y longitudes que vienen de afuera **antes** de usarlos.",
          "Convierte texto con `std::from_chars` y revisa el error; nunca `atoi`.",
          "Corre `clang-tidy` con los grupos `bugprone-*`, `cppcoreguidelines-*` y `cert-*` en la CI.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si un tamaño llega de la red o de un archivo, trátalo como mentira hasta comprobarlo: un `uint32_t` con un largo «de 4 GB» o un `size - 1` con `size == 0` son el origen de muchísimos ataques. Fija tamaños máximos y rechaza todo lo que los supere.",
      },
      {
        type: "try",
        prompt: "Tu equipo tiene tests, pero nunca los corrió con sanitizers. ¿Qué agregarías a la CI con el menor esfuerzo?",
        answer: "Un preset `asan` en `CMakePresets.json` con `-fsanitize=address,undefined -fno-sanitize-recover=undefined -g`, y un trabajo de CI que compile con ese preset y corra `ctest`. Si hay código concurrente, otro trabajo con `-fsanitize=thread`. Cualquier error del sanitizer falla el pull request.",
      },
      {
        type: "check",
        question: "Un componente nuevo va a parsear archivos subidos por usuarios anónimos y no tiene requisitos de velocidad extremos. ¿Qué es razonable evaluar, además de sanitizers y fuzzing?",
        options: [
          "Desactivar las advertencias del compilador para ganar tiempo y salir antes con el componente.",
          "Aislar el parseo en un proceso con pocos permisos y, si conviene, escribirlo en un lenguaje con seguridad de memoria.",
          "Confiar en que los usuarios suben archivos válidos y rechazar los que tengan una extensión rara.",
        ],
        answer: 1,
        explanation: "La seguridad también es arquitectura: si el parser falla, que el daño quede encerrado. Para código nuevo que recibe entradas hostiles, muchos equipos ya evalúan lenguajes como Rust para esa pieza.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código ya es correcto y seguro. Muchas veces la razón para usar C++ es la velocidad: en la próxima lección vas a aprender a medir antes de optimizar y cuáles son los cambios que de verdad rinden.",
      },
    ],
    keyTakeaways: [
      "ASan y UBSan en todos los tests de CI; TSan para el código concurrente.",
      "Los sanitizers solo ven lo que se ejecuta: combínalos con buenos tests y fuzzing.",
      "`std::span`, `std::string` y `std::from_chars` reemplazan las funciones de C inseguras.",
      "Trata todo tamaño externo como no confiable: valida y fija máximos.",
    ],
  },
  {
    slug: "cpp-rendimiento-medir-y-optimizar",
    title: "Rendimiento: medir antes de optimizar",
    summary: "Mide con un profiler y Google Benchmark, compila optimizado y aplica lo que más rinde: memoria contigua, menos copias y asignaciones.",
    skillId: "cpp",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "medir con un profiler y un benchmark, y aplicar las optimizaciones que más rinden en C++: memoria contigua, menos copias y menos asignaciones.",
    blocks: [
      {
        type: "p",
        text: "Un servicio de cotizaciones tarda 300 ms por pedido. Alguien pasa una semana reescribiendo una función a mano «para que sea más rápida»: ahora tarda 298 ms. El 90 % del tiempo se iba en otra parte, que nadie había mirado. En rendimiento, la intuición casi siempre se equivoca: hay que medir.",
      },
      {
        type: "term",
        term: "Profiler",
        definition: "una herramienta que observa tu programa mientras corre y te dice en qué funciones se va el tiempo. En Linux, `perf`; en Windows, el de Visual Studio.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Optimizar sin medir es como querer bajar la cuenta del supermercado empezando por los chicles. Primero miras el ticket y ves qué cuesta más. El profiler es el ticket: te muestra dónde está el gasto grande.",
      },
      { type: "h2", text: "Medir bien" },
      {
        type: "code",
        lang: "bash",
        code: `# Siempre medir con optimizaciones (y -g para ver nombres de funciones)
g++ -std=c++20 -O2 -g main.cpp -o app
perf record -g ./app datos.txt     # graba dónde se va el tiempo
perf report                        # muestra las funciones más costosas`,
        caption: "Medir con `-O0` no sirve: el código sin optimizar se comporta muy distinto.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `#include <benchmark/benchmark.h>
#include <vector>

static void BM_SumaVector(benchmark::State& state) {
    std::vector<int> v(state.range(0), 1);
    for (auto _ : state) {
        long long s = 0;
        for (int x : v) s += x;
        benchmark::DoNotOptimize(s);   // evita que el compilador borre el cálculo
    }
}
BENCHMARK(BM_SumaVector)->Range(1 << 10, 1 << 20);
BENCHMARK_MAIN();`,
        caption: "Google Benchmark repite la medición hasta que el resultado es estable.",
      },
      {
        type: "check",
        question: "Comparas dos versiones de una función compiladas con `-O0` y la nueva es 3 veces más rápida. ¿Qué tan confiable es el resultado?",
        options: [
          "Totalmente: 3 veces es mucho, y con `-O2` la diferencia sería todavía mayor.",
          "Poco: sin optimizaciones el código generado es muy distinto. Hay que medir de nuevo con `-O2`.",
          "Confiable siempre que lo midas una vez más con `-O0` y te dé el mismo resultado en ambas corridas.",
        ],
        answer: 1,
        explanation: "En `-O0` muchas abstracciones de C++ (iteradores, funciones chicas) cuestan mucho más que en el programa real. Con `-O2` la diferencia puede desaparecer o invertirse.",
      },
      { type: "h2", text: "Lo que suele rendir en C++" },
      {
        type: "p",
        text: "El procesador es muchísimo más rápido que la memoria. Para no esperar, trae los datos en bloques a una memoria chica y muy rápida, la **caché**. Si tus datos están pegados en memoria, como en un `std::vector`, cada bloque trae varios elementos útiles. Si están desperdigados, como en una lista enlazada, cada acceso puede ser una espera.",
      },
      {
        type: "term",
        term: "Caché del procesador",
        definition: "una memoria pequeña y muy rápida dentro del procesador donde se copian los datos usados recientemente. Leer de la caché es muchísimo más rápido que leer de la memoria principal.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Mejor algoritmo**: pasar de comparar todos con todos a ordenar o usar un mapa gana más que cualquier truco.",
          "**Memoria contigua**: `std::vector` antes que `std::list` o mapas de punteros.",
          "**Menos asignaciones**: `reserve`, reutilizar buffers, evitar crear objetos en el heap dentro de bucles.",
          "**Menos copias**: `const&`, movimiento, `std::string_view` en parámetros.",
        ],
      },
      {
        type: "code",
        lang: "cpp",
        code: `// Antes: crea un string nuevo en cada vuelta (asignación + copia)
for (const auto& linea : lineas) {
    std::string limpia = quitar_espacios(linea);
    procesar(limpia);
}
// Después: reutiliza el mismo buffer; su memoria ya está reservada
std::string limpia;
for (const auto& linea : lineas) {
    quitar_espacios_en(linea, limpia);   // escribe sobre limpia
    procesar(limpia);
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "**False sharing**: dos hilos actualizan variables distintas que caen en el mismo bloque de caché (típicamente 64 bytes) y se pelean por él. El programa escala mal al sumar núcleos sin ningún error visible. La solución habitual: que cada hilo acumule en una variable local y combinar al final.",
      },
      {
        type: "try",
        prompt: "Un benchmark de una función que solo suma números da «0 nanosegundos». ¿Qué crees que pasó?",
        answer: "El compilador vio que el resultado no se usaba y borró todo el cálculo: estás midiendo nada. Por eso Google Benchmark ofrece `benchmark::DoNotOptimize`, que obliga a conservar el resultado. Cuando un número parece demasiado bueno, sospecha del benchmark.",
      },
      {
        type: "check",
        question: "El profiler muestra que el 60 % del tiempo se va en `std::unordered_map::find` dentro de un bucle que busca la misma clave en cada vuelta. ¿Qué haces primero?",
        options: [
          "Escribir tu propia tabla hash, más rápida que la de la biblioteca estándar para ese caso.",
          "Buscar la clave una sola vez antes del bucle y guardar el resultado: es lo más barato.",
          "Cambiar a `std::map`, que busca más rápido cuando la misma clave se repite mucho.",
        ],
        answer: 1,
        explanation: "Antes de cambiar estructuras de datos, elimina el trabajo innecesario. Después vuelve a medir: puede que el problema haya desaparecido. Una tabla hash propia es el último recurso.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu programa es correcto, seguro y rápido. Falta el último paso: generar el binario que corre en producción, decidir cómo se distribuye y conocer los errores que más se repiten en equipos de C++.",
      },
    ],
    keyTakeaways: [
      "Mide antes de optimizar: profiler para encontrar el gasto, benchmark para comparar versiones.",
      "Mide siempre con optimizaciones (`-O2`) y desconfía de resultados demasiado buenos.",
      "Lo que más rinde: mejor algoritmo, memoria contigua, menos asignaciones y menos copias.",
      "Cuidado con el false sharing en código con varios hilos.",
    ],
  },
  {
    slug: "cpp-despliegue-y-errores-comunes",
    title: "Del código a producción y errores comunes",
    summary: "Genera un binario de release endurecido, decide entre enlazado estático y dinámico, empaqueta en contenedores y evita errores típicos.",
    skillId: "cpp",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "generar un binario de release endurecido, decidir entre enlazado estático y dinámico y reconocer los errores más comunes en equipos de C++.",
    blocks: [
      {
        type: "p",
        text: "Tu servicio funciona en tu máquina. Lo copias al servidor y aparece `error while loading shared libraries: libfmt.so.11: cannot open shared object file`. Arreglado eso, corre, pero un par de veces por semana se cae sin dejar pistas. Llevar C++ a producción tiene sus propios problemas, y casi todos tienen solución conocida.",
      },
      { type: "h2", text: "El binario de release" },
      {
        type: "code",
        lang: "bash",
        code: `g++ -std=c++20 -O2 -g \\
    -D_FORTIFY_SOURCE=3 -D_GLIBCXX_ASSERTIONS \\
    -fstack-protector-strong -fstack-clash-protection -fcf-protection=full \\
    -fPIE -pie -Wl,-z,relro,-z,now -Wl,-z,noexecstack \\
    main.cpp -o app`,
        caption: "Un punto de partida basado en la guía de opciones de la OpenSSF para GCC y Clang.",
      },
      {
        type: "term",
        term: "Hardening (endurecimiento)",
        definition: "opciones del compilador y del enlazador que agregan controles baratos al programa final, para que muchos errores de memoria terminen en una caída controlada en lugar de en un ataque exitoso.",
      },
      {
        type: "list",
        items: [
          "`_GLIBCXX_ASSERTIONS` (o el modo endurecido de libc++) verifica límites en `operator[]` de `vector`, `string` y `span`, con un costo bajo.",
          "`_FORTIFY_SOURCE` agrega controles a funciones de C como `memcpy` cuando se conoce el tamaño del destino.",
          "PIE, RELRO y pila no ejecutable dificultan aprovechar una corrupción de memoria.",
          "`-g` no frena el programa: guarda la información de depuración aparte (o la separas del binario) para entender los crashes.",
        ],
      },
      {
        type: "check",
        question: "Un compañero propone desplegar el binario compilado con `-fsanitize=address` «para estar más seguros». ¿Qué le respondes?",
        options: [
          "Buena idea: ASan es la mejor protección para producción y casi no cuesta nada.",
          "Los sanitizers son para desarrollo y CI: hacen el programa más lento y usan más memoria. En producción, hardening.",
          "Que da igual, porque todas las opciones de compilación hacen lo mismo una vez desplegado el binario.",
        ],
        answer: 1,
        explanation: "ASan está pensado para encontrar errores, no para proteger en producción: su costo es alto y no está diseñado como mitigación de seguridad. El hardening, en cambio, se diseñó para correr siempre.",
      },
      { type: "h2", text: "Estático o dinámico" },
      {
        type: "term",
        term: "Biblioteca dinámica",
        definition: "un archivo aparte (`.so` en Linux, `.dll` en Windows) que tu programa carga al arrancar. Si no está en el servidor, o está en otra versión, el programa no arranca.",
      },
      {
        type: "compare",
        caption: "Dos formas de llevar las dependencias",
        columns: ["Enlazado estático", "Enlazado dinámico"],
        rows: [
          { label: "Qué se despliega", values: ["Un solo ejecutable con todo adentro", "El ejecutable más sus `.so` / `.dll`"] },
          { label: "Si falta algo en el servidor", values: ["No pasa: viene todo incluido", "No arranca"] },
          { label: "Actualizar una dependencia", values: ["Hay que recompilar y redesplegar", "Se puede actualizar la biblioteca sola"] },
          { label: "Tamaño", values: ["Ejecutable más grande", "Ejecutable más chico"] },
        ],
      },
      {
        type: "p",
        text: "Hoy lo más común es empaquetar el servicio en un **contenedor**: compilas en una imagen con todas las herramientas y copias solo el ejecutable (y sus bibliotecas) a una imagen final mínima. Así el entorno de producción es idéntico en todas las máquinas y el «en mi compu funciona» desaparece.",
      },
      {
        type: "code",
        lang: "dockerfile",
        code: `FROM debian:trixie AS build
RUN apt-get update && apt-get install -y g++ cmake ninja-build
WORKDIR /src
COPY . .
RUN cmake --preset release && cmake --build --preset release

FROM debian:trixie-slim
COPY --from=build /src/build/release/inventario /usr/local/bin/
USER nobody
ENTRYPOINT ["/usr/local/bin/inventario"]`,
        caption: "Construcción en dos etapas: la imagen final no lleva el compilador, pero sí el mismo sistema base.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Compila y ejecuta con la misma familia de sistema y de biblioteca estándar. Un binario compilado en una distribución muy nueva puede no arrancar en una más vieja, porque espera una versión más reciente de la biblioteca de C del sistema. Fijar la imagen de compilación evita la sorpresa.",
      },
      { type: "h2", text: "Los errores que más se repiten" },
      {
        type: "list",
        items: [
          "Referencias o `string_view` que sobreviven a lo que miran, e iteradores usados después de modificar el contenedor.",
          "`new`/`delete` a mano en lugar de RAII y punteros inteligentes.",
          "Mezclar `int` con `size_t` sin cuidado: restas que dan números enormes.",
          "Lambdas con `[&]` que se ejecutan después, en otro hilo o como callback.",
          "Advertencias ignoradas y tests que nunca corren con sanitizers.",
        ],
      },
      {
        type: "try",
        prompt: "El servicio se cae en producción una vez por semana y no deja pistas. ¿Qué preparas para que la próxima caída sí te diga algo?",
        answer: "Guardar la información de depuración (`-g`, separada del binario si quieres), habilitar los volcados de memoria (core dumps) o un reporte de crashes, y registrar logs con suficiente contexto. Con eso puedes abrir el volcado con `gdb` y ver la pila exacta. En paralelo, reproducir con tests bajo ASan y UBSan suele encontrar la causa.",
      },
      {
        type: "check",
        question: "Después de subir a un servidor nuevo, el programa no arranca con «cannot open shared object file: libfmt.so.11». ¿Qué opciones tienes?",
        options: [
          "Recompilar con `-O3`, para que el binario incluya las bibliotecas que usa.",
          "Instalar esa biblioteca, enlazarla estáticamente o desplegar en un contenedor que la incluya.",
          "Ejecutarlo con permisos de administrador, para que pueda leer las bibliotecas protegidas del sistema.",
        ],
        answer: 1,
        explanation: "El ejecutable se enlazó de forma dinámica y espera encontrar la biblioteca al arrancar. O la llevas tú (estático o contenedor) o te aseguras de que el servidor la tenga en la versión correcta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes escribir, organizar, testear, asegurar, medir y desplegar C++ moderno. Desde acá, el mejor siguiente paso es practicar con los ejercicios y leer código de un proyecto real de código abierto con estas mismas herramientas.",
      },
    ],
    keyTakeaways: [
      "En producción: `-O2` con opciones de hardening; los sanitizers quedan para desarrollo y CI.",
      "Estático lleva todo en un ejecutable; dinámico necesita las bibliotecas correctas en el servidor.",
      "Los contenedores con build en dos etapas dan un entorno idéntico en todas las máquinas.",
      "Guarda información de depuración para poder entender un crash en producción.",
    ],
  },
];

export default lessons;
