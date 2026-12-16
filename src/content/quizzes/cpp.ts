import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "cpp-01",
    skillId: "cpp",
    difficulty: 1,
    prompt: "Al compilar un proyecto aparece `undefined reference to 'util::saludo(...)'`. ¿Qué etapa falló y por qué?",
    options: [
      "El preprocesador, porque falta un `#include`",
      "El enlazador, porque la función se declaró pero su definición no se compiló ni enlazó",
      "El compilador, porque hay un error de sintaxis en la función",
      "La ejecución, porque la función lanzó una excepción",
    ],
    answer: 1,
    explanation:
      "`undefined reference` es un error del linker: existe la declaración, pero ningún archivo objeto aporta la definición (por ejemplo, olvidaste compilar `util.cpp`).",
  },
  {
    id: "cpp-02",
    skillId: "cpp",
    difficulty: 1,
    prompt: "¿Qué ocurre con `int x{3.7};` en C++?",
    options: [
      "`x` vale 3",
      "`x` vale 4",
      "Es un error de compilación por conversión con estrechamiento",
      "Es comportamiento indefinido",
    ],
    answer: 2,
    explanation:
      "La inicialización con llaves prohíbe las conversiones con pérdida (narrowing); `int x = 3.7;` sí compilaría truncando a 3.",
  },
  {
    id: "cpp-03",
    skillId: "cpp",
    difficulty: 1,
    prompt: "¿Cuál es la idea central de RAII?",
    options: [
      "Atar la vida de un recurso a la de un objeto: se adquiere en el constructor y se libera en el destructor",
      "Usar recolección de basura para liberar memoria automáticamente",
      "Reservar toda la memoria al inicio del programa",
      "Evitar el uso de excepciones en todo el código",
    ],
    answer: 0,
    explanation:
      "Con RAII el destructor libera el recurso siempre que el objeto sale de alcance, incluso con excepciones o retornos anticipados.",
  },
  {
    id: "cpp-04",
    skillId: "cpp",
    difficulty: 1,
    prompt: "¿Cuál debería ser tu puntero inteligente por defecto para un objeto con un único dueño?",
    options: ["`std::shared_ptr`", "`std::weak_ptr`", "Un puntero crudo con `new`", "`std::unique_ptr` creado con `std::make_unique`"],
    answer: 3,
    explanation:
      "`std::unique_ptr` expresa propiedad exclusiva sin costo adicional respecto a un puntero crudo; `shared_ptr` añade un contador atómico.",
  },
  {
    id: "cpp-05",
    skillId: "cpp",
    difficulty: 1,
    prompt: "¿Qué diferencia principal hay entre una referencia (`int&`) y un puntero (`int*`)?",
    options: [
      "La referencia siempre es más lenta",
      "El puntero no puede modificar el objeto apuntado",
      "La referencia debe enlazarse a un objeto al crearse y no puede reasignarse ni ser nula",
      "No hay diferencia; son sinónimos",
    ],
    answer: 2,
    explanation:
      "Una referencia es un alias permanente de un objeto existente; un puntero es un valor que puede ser `nullptr` y apuntar a otra cosa.",
  },
  {
    id: "cpp-06",
    skillId: "cpp",
    difficulty: 1,
    prompt: "¿Qué contenedor de la STL conviene usar por defecto para una secuencia de elementos?",
    options: ["`std::list`", "`std::vector`", "`std::deque`", "`std::map`"],
    answer: 1,
    explanation:
      "`std::vector` guarda los elementos contiguos, lo que da acceso O(1) y excelente uso de caché; los demás se eligen con una razón concreta.",
  },
  {
    id: "cpp-07",
    skillId: "cpp",
    difficulty: 1,
    prompt: "¿Qué significa un método declarado como `int saldo() const;`?",
    options: [
      "Que el método no modifica el estado observable del objeto y puede llamarse sobre objetos constantes",
      "Que devuelve un valor que no puede cambiarse",
      "Que se evalúa en tiempo de compilación",
      "Que el método es estático",
    ],
    answer: 0,
    explanation:
      "El `const` al final aplica al objeto implícito (`this`): promete no modificarlo y habilita su uso sobre `const` objetos.",
  },
  {
    id: "cpp-08",
    skillId: "cpp",
    difficulty: 2,
    prompt: "¿Qué hace realmente `std::move(x)`?",
    options: [
      "Copia `x` a una nueva ubicación de memoria",
      "Libera la memoria de `x`",
      "Mueve `x` a otro hilo",
      "Convierte `x` en una referencia a rvalue; el movimiento ocurre solo si hay un constructor o asignación de movimiento que lo use",
    ],
    answer: 3,
    explanation:
      "`std::move` es un cast a `T&&`. Si el tipo no tiene movimiento (o `x` es `const`), se termina copiando.",
  },
  {
    id: "cpp-09",
    skillId: "cpp",
    difficulty: 2,
    prompt: "Escribiste a mano el constructor de movimiento de tu clase sin `noexcept`. ¿Qué efecto puede tener en un `std::vector` de esa clase?",
    options: [
      "Ninguno, `noexcept` es solo documentación",
      "No compila",
      "Al crecer, el vector copiará los elementos en lugar de moverlos para conservar la garantía fuerte de excepciones",
      "El vector dejará de poder crecer",
    ],
    answer: 2,
    explanation:
      "`std::vector` usa `std::move_if_noexcept` al reasignar: si el movimiento puede lanzar y hay copia disponible, copia, lo que puede ser mucho más lento.",
  },
  {
    id: "cpp-10",
    skillId: "cpp",
    difficulty: 2,
    prompt: "Tu clase declara solo un destructor propio. Según la regla de cinco, ¿qué problema aparece?",
    options: [
      "El compilador deja de generar el movimiento, y la copia generada puede duplicar el recurso y provocar doble liberación",
      "La clase deja de poder instanciarse",
      "El destructor no se llamará nunca",
      "El compilador genera automáticamente una copia profunda correcta",
    ],
    answer: 0,
    explanation:
      "Declarar un destructor suprime el movimiento implícito y la copia generada copia miembro a miembro (punteros incluidos). Hay que definir o borrar copia y movimiento, o volver a la regla de cero.",
  },
  {
    id: "cpp-11",
    skillId: "cpp",
    difficulty: 2,
    prompt: "¿Qué imprime este código? `std::vector<int> v(3, 7); std::vector<int> w{3, 7}; std::cout << v.size() << w.size();`",
    options: ["`33`", "`22`", "`32`", "`23`"],
    answer: 2,
    explanation:
      "Con paréntesis se llama al constructor (cantidad, valor) → 3 elementos; con llaves se prefiere el constructor de `initializer_list` → 2 elementos.",
  },
  {
    id: "cpp-12",
    skillId: "cpp",
    difficulty: 2,
    prompt: "¿Cuál es la ventaja principal de restringir un template con un concept como `template <std::integral T>`?",
    options: [
      "El código generado es más rápido",
      "Los tipos que no cumplen el requisito producen un error claro en el punto de llamada y la intención queda documentada",
      "Permite usar el template sin incluir su definición en el header",
      "Evita que el template se instancie más de una vez",
    ],
    answer: 1,
    explanation:
      "Los concepts verifican requisitos antes de instanciar el cuerpo, lo que da mensajes de error precisos y también participa en la resolución de sobrecargas.",
  },
  {
    id: "cpp-13",
    skillId: "cpp",
    difficulty: 2,
    prompt: "En un `std::unordered_map<std::string, int> m`, ¿qué hace la expresión `if (m[\"x\"] > 0)` si la clave no existe?",
    options: [
      "Lanza `std::out_of_range`",
      "Es comportamiento indefinido",
      "Devuelve falso sin modificar el mapa",
      "Inserta la clave `\"x\"` con valor 0 y luego compara",
    ],
    answer: 3,
    explanation:
      "`operator[]` inserta un valor inicializado por defecto si la clave falta. Para consultar sin insertar usa `find`, `contains` o `at`.",
  },
  {
    id: "cpp-14",
    skillId: "cpp",
    difficulty: 2,
    prompt: "Una lambda captura `[&]` y se guarda como callback que se ejecutará después de que la función actual termine. ¿Qué riesgo hay?",
    options: [
      "Referencias colgantes a variables locales ya destruidas",
      "Ninguno, la captura por referencia extiende la vida de las variables",
      "La lambda no compila",
      "Se copian todas las variables y aumenta el uso de memoria",
    ],
    answer: 0,
    explanation:
      "Capturar por referencia no extiende la vida de los objetos: al ejecutarse más tarde la lambda accede a memoria inválida (comportamiento indefinido).",
  },
  {
    id: "cpp-15",
    skillId: "cpp",
    difficulty: 2,
    prompt: "¿Qué ocurre si un objeto `std::thread` se destruye mientras todavía es joinable (sin `join()` ni `detach()`)?",
    options: [
      "Se hace `join` automáticamente",
      "El hilo se cancela de forma segura",
      "Se llama a `std::terminate` y el programa aborta",
      "El hilo se convierte en detached",
    ],
    answer: 2,
    explanation:
      "El destructor de `std::thread` llama a `std::terminate` si es joinable. `std::jthread` (C++20) en cambio hace `join` en su destructor.",
  },
  {
    id: "cpp-16",
    skillId: "cpp",
    difficulty: 2,
    prompt: "En CMake moderno, ¿qué significa `target_include_directories(core PUBLIC include)`?",
    options: [
      "Que el directorio se agrega a todos los targets del proyecto",
      "Que `core` usa el directorio y también los targets que enlacen `core` lo heredan",
      "Que el directorio solo lo usa `core`",
      "Que el directorio se instala como público en el sistema",
    ],
    answer: 1,
    explanation:
      "`PUBLIC` aplica la propiedad al target y la propaga a sus consumidores; `PRIVATE` solo al target e `INTERFACE` solo a los consumidores.",
  },
  {
    id: "cpp-17",
    skillId: "cpp",
    difficulty: 3,
    prompt: "Con `-O2`, ¿por qué el compilador puede reducir `bool f(int x) { return x + 1 > x; }` a `return true;`?",
    options: [
      "Porque `int` se promociona a `long` antes de comparar",
      "Por un bug conocido de los optimizadores",
      "Porque la comparación se evalúa en tiempo de compilación con `x = 0`",
      "Porque el desbordamiento de enteros con signo es UB, así que el compilador asume que `x + 1` nunca desborda",
    ],
    answer: 3,
    explanation:
      "El optimizador razona asumiendo que el programa no tiene comportamiento indefinido; bajo esa premisa `x + 1 > x` siempre es verdadero.",
  },
  {
    id: "cpp-18",
    skillId: "cpp",
    difficulty: 3,
    prompt: "Un hilo escribe `dato = 42;` y luego `listo.store(true, std::memory_order_release);`. Otro hace `while (!listo.load(std::memory_order_acquire)) {}` y lee `dato`. ¿Qué se garantiza?",
    options: [
      "Nada; `dato` no es atómico, así que puede leerse cualquier valor",
      "El segundo hilo ve `dato == 42`, porque release/acquire establece happens-before",
      "Solo se garantiza en x86",
      "Hay que declarar `dato` como `volatile` para que funcione",
    ],
    answer: 1,
    explanation:
      "El store-release sincroniza con el load-acquire que lee su valor, así que todas las escrituras previas al release son visibles tras el acquire.",
  },
  {
    id: "cpp-19",
    skillId: "cpp",
    difficulty: 3,
    prompt: "Dos objetos se apuntan mutuamente con `std::shared_ptr`. ¿Qué pasa cuando el resto del programa suelta sus referencias y cómo se corrige?",
    options: [
      "Se liberan normalmente; el contador detecta ciclos",
      "Se produce una doble liberación; se corrige con `unique_ptr` en ambos lados",
      "Nunca se liberan (fuga); se corrige haciendo que uno de los lados sea `std::weak_ptr`",
      "El programa aborta; se corrige con `std::enable_shared_from_this`",
    ],
    answer: 2,
    explanation:
      "El conteo de referencias no detecta ciclos: cada uno mantiene al otro con contador mayor que cero. Un `weak_ptr` observa sin aumentar el contador.",
  },
  {
    id: "cpp-20",
    skillId: "cpp",
    difficulty: 3,
    prompt: "¿Cuál de estas funciones tiene un problema de vida de objetos?",
    options: [
      "`std::string_view nombre() { std::string s = \"Ana\"; return s; }`",
      "`std::string nombre() { std::string s = \"Ana\"; return s; }`",
      "`std::string_view nombre() { return \"Ana\"; }`",
      "`const std::string& nombre() { static const std::string s = \"Ana\"; return s; }`",
    ],
    answer: 0,
    explanation:
      "La primera devuelve una vista a un `std::string` local que se destruye al retornar: referencia colgante. Los literales y las variables `static` viven todo el programa.",
  },
  {
    id: "cpp-21",
    skillId: "cpp",
    difficulty: 3,
    prompt: "¿Qué herramienta detecta mejor una data race entre dos hilos que acceden a un `int` compartido sin sincronización?",
    options: [
      "AddressSanitizer (`-fsanitize=address`)",
      "`_FORTIFY_SOURCE=3`",
      "Compilar con `-Wall -Wextra`",
      "ThreadSanitizer (`-fsanitize=thread`)",
    ],
    answer: 3,
    explanation:
      "ThreadSanitizer instrumenta los accesos a memoria y la sincronización para reportar data races con las pilas de ambos accesos; ASan busca errores de memoria espacial y temporal.",
  },
  {
    id: "cpp-22",
    skillId: "cpp",
    difficulty: 3,
    prompt: "¿Por qué se desaconseja escribir `return std::move(resultado);` cuando `resultado` es una variable local?",
    options: [
      "Porque provoca una copia profunda",
      "Porque puede impedir la elisión de copia (NRVO); retornar la variable por nombre ya la mueve si no hay elisión",
      "Porque deja `resultado` en estado indefinido antes de retornar",
      "Porque no compila con tipos que tienen constructor de movimiento",
    ],
    answer: 1,
    explanation:
      "Con `std::move` la expresión deja de ser el nombre de la variable y el compilador no puede aplicar NRVO; `-Wpessimizing-move` lo advierte.",
  },
  {
    id: "cpp-23",
    skillId: "cpp",
    difficulty: 2,
    prompt: "Quieres representar el resultado de parsear un número que puede fallar con un error tipado y sin excepciones. ¿Qué tipo de C++23 encaja mejor?",
    options: ["`std::expected<int, ErrorParseo>`", "`std::optional<int>`", "`std::variant<int>`", "`std::any`"],
    answer: 0,
    explanation:
      "`std::expected` contiene el valor o un error de tipo `E`; `std::optional` solo indica ausencia sin explicar la causa.",
  },
];

export default questions;
