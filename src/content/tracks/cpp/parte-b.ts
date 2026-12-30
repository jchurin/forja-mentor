import type { Lesson } from "../../types";

/** C++ (formato guiado), lecciones 9–16: objetos y recursos, código genérico y errores. Plan: docs/curriculum/cpp.md */
const lessons: Lesson[] = [
  {
    slug: "cpp-clases-y-encapsulamiento",
    title: "Clases: datos que cuidan sus reglas",
    summary: "Crea tus propios tipos con class: constructores que validan, lista de inicialización, explicit, private y métodos const.",
    skillId: "cpp",
    level: "intermedio",
    minutes: 9,
    module: "Objetos y recursos",
    objective: "escribir una clase con un constructor que valida, lista de inicialización, constructor `explicit` y métodos `const`.",
    blocks: [
      {
        type: "p",
        text: "En tu app de billetera virtual, el saldo de una cuenta vive en un `long long` suelto. Cualquier parte del código puede escribir `saldo = -500;` y nadie se entera hasta que un cliente reclama. Lo que necesitas es que el saldo y sus reglas viajen juntos, y que la única forma de cambiarlo sea respetándolas.",
      },
      {
        type: "term",
        term: "Clase",
        definition: "un tipo que defines tú, que junta datos (miembros) y las funciones que operan sobre ellos (métodos). Cada variable de ese tipo es un **objeto**.",
      },
      {
        type: "term",
        term: "Invariante",
        definition: "una regla que un objeto cumple siempre, desde que se crea hasta que se destruye. Por ejemplo: «el saldo nunca es negativo».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un cajero automático. Tú no abres la caja fuerte para sacar billetes: usas los botones, y el cajero comprueba que tengas saldo antes de darte nada. La parte `private` de una clase es la caja fuerte; los métodos `public`, los botones. La analogía se rompe en algo: en C++ la protección es contra errores del programador, no contra ladrones.",
      },
      { type: "h2", text: "Una clase completa" },
      {
        type: "code",
        lang: "cpp",
        code: `class Cuenta {
public:
    explicit Cuenta(std::string titular, long long saldo = 0)
        : titular_{std::move(titular)}, saldo_{saldo} {      // lista de inicialización
        if (saldo_ < 0) throw std::invalid_argument{"saldo negativo"};
    }
    void retirar(long long monto) {
        if (monto <= 0 || monto > saldo_) throw std::invalid_argument{"monto inválido"};
        saldo_ -= monto;
    }
    long long saldo() const { return saldo_; }   // const: no modifica la cuenta
private:
    std::string titular_;
    long long saldo_;
};`,
        caption: "Necesita `<stdexcept>`, `<string>` y `<utility>`. El guion bajo final (`saldo_`) es una convención para distinguir miembros.",
      },
      {
        type: "list",
        items: [
          "El **constructor** tiene el nombre de la clase y se ejecuta al crear el objeto: es donde se establece la invariante.",
          "Los miembros `private` solo se tocan desde los métodos de la clase.",
          "`const` después de un método promete que no cambia el objeto. Solo esos métodos se pueden llamar sobre una `const Cuenta&`.",
          "`throw` lanza una excepción: si los datos son inválidos, el objeto directamente no se crea.",
        ],
      },
      {
        type: "check",
        question: "Otra parte del programa escribe `cuenta.saldo_ = -500;`. ¿Qué pasa?",
        options: [
          "Funciona, pero el saldo queda negativo hasta que alguien llame a `retirar`.",
          "No compila: `saldo_` es privado y solo se modifica desde los métodos de `Cuenta`.",
          "Compila, pero lanza la excepción `invalid_argument` al asignar un valor negativo.",
        ],
        answer: 1,
        explanation: "Esa es la gracia de `private`: el compilador obliga a pasar por `retirar` (o por otros métodos), que comprueban la regla. El error aparece al compilar, no en producción.",
      },
      { type: "h2", text: "Tres hábitos del constructor" },
      {
        type: "p",
        text: "La parte que empieza con `:` es la **lista de inicialización**: construye cada miembro directamente con su valor. Asignarlos dentro de las llaves también funciona, pero primero los crea vacíos y después los reemplaza. Además, los miembros `const` y las referencias solo se pueden inicializar en la lista.",
      },
      {
        type: "p",
        text: "Los miembros se inicializan en el **orden en que están declarados** en la clase, no en el orden de la lista. Si un miembro depende de otro, declara primero el que se usa. `-Wall` te avisa cuando el orden no coincide.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `void cobrar(const Cuenta& c);

Cuenta ana{"Ana", 1000};
// cobrar("Luis");   // con explicit: error. Sin explicit, compilaría
                     // creando en silencio una Cuenta temporal para «Luis»
cobrar(Cuenta{"Luis"});   // explícito: queda claro qué se crea`,
      },
      {
        type: "p",
        text: "`explicit` evita conversiones automáticas sorpresivas. Sin él, un constructor que puede recibir un solo argumento sirve para convertir en silencio un texto en una `Cuenta`. Márcalos `explicit` salvo que de verdad quieras esa conversión.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "En C++ `struct` y `class` son casi lo mismo: la única diferencia es que en `struct` todo es público por defecto. La costumbre es usar `struct` para datos simples sin reglas (`struct Punto { double x, y; };`) y `class` cuando hay invariantes que proteger.",
      },
      {
        type: "try",
        prompt: "Diseña (solo la parte pública) una clase `Carrito` para una tienda online: se pueden agregar productos con una cantidad mayor a cero, quitar productos y consultar el total. ¿Qué métodos serían `const`?",
        answer: "Por ejemplo: `void agregar(const std::string& codigo, int cantidad);` (lanza si `cantidad <= 0`), `void quitar(const std::string& codigo);` y `long long total() const;`. Solo `total` es `const`, porque consulta sin modificar. Por dentro, un `std::unordered_map<std::string, int>` privado guardaría las cantidades.",
      },
      {
        type: "check",
        question: "Una función recibe `const Cuenta& c` y llama `c.saldo()` y `c.retirar(100)`. ¿Qué compila?",
        options: [
          "Las dos llamadas, porque `const` solo impide reasignar la referencia `c` a otra cuenta.",
          "Solo `c.saldo()`, que es `const`; `retirar` modifica la cuenta y no se permite sobre un `const`.",
          "Ninguna: sobre una referencia constante no se puede llamar a ningún método, ni siquiera de lectura.",
        ],
        answer: 1,
        explanation: "Un `const Cuenta&` solo permite métodos que prometen no modificar. Por eso es importante marcar `const` todos los métodos de consulta: si te olvidas, nadie podrá llamarlos sobre objetos constantes.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las clases no solo protegen reglas: también pueden encargarse de limpiar lo que usan. En la próxima lección vas a ver RAII, la idea más importante de C++, que hace que archivos, memoria y conexiones se liberen solos.",
      },
    ],
    keyTakeaways: [
      "Una clase junta datos y reglas; `private` obliga a pasar por los métodos que las cuidan.",
      "El constructor establece la invariante; si los datos son inválidos, lanza y el objeto no se crea.",
      "Inicializa miembros en la lista de inicialización y en el orden en que están declarados.",
      "Marca `explicit` los constructores de un argumento y `const` los métodos que solo consultan.",
    ],
    practice: ["cpp-cache-lru"],
  },
  {
    slug: "cpp-raii-y-destructores",
    title: "RAII: el destructor que nunca se olvida",
    summary: "La idea central de C++: atar un recurso a la vida de un objeto para que se libere siempre, aunque haya errores o returns.",
    skillId: "cpp",
    level: "intermedio",
    minutes: 8,
    module: "Objetos y recursos",
    objective: "envolver un recurso en una clase RAII y explicar por qué no se fuga aunque una función termine por un error.",
    blocks: [
      {
        type: "p",
        text: "Un servidor abre un archivo de registro, procesa un pedido y lo cierra. Pero el procesamiento tiene cinco `return` anticipados y puede lanzar excepciones. Alguien agrega un `return` nuevo y se olvida de cerrar el archivo. Tras unas horas de tráfico, el sistema operativo ya no deja abrir más archivos y el servidor se cae.",
      },
      {
        type: "term",
        term: "Recurso",
        definition: "algo que tu programa pide y tiene que devolver: memoria, un archivo abierto, una conexión de red, un candado (mutex) tomado. Si no lo devuelves, se «fuga».",
      },
      {
        type: "term",
        term: "Destructor",
        definition: "un método especial, `~NombreDeLaClase()`, que C++ llama automáticamente cuando un objeto deja de existir: al salir del bloque donde se creó, por la vía que sea.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la puerta de un hotel que se cierra sola. No importa si sales tranquilo, corriendo o porque sonó la alarma de incendio: la puerta se cierra detrás de ti. RAII hace lo mismo con los recursos: el destructor «cierra la puerta» siempre que el objeto sale de alcance.",
      },
      { type: "h2", text: "La idea: pedir en el constructor, devolver en el destructor" },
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
    ~Archivo() { std::fclose(f_); }           // se ejecuta siempre
    Archivo(const Archivo&) = delete;         // prohibido copiar
    Archivo& operator=(const Archivo&) = delete;
    std::FILE* get() const { return f_; }
private:
    std::FILE* f_;
};`,
        caption: "`std::fopen` es la función de C para abrir archivos: devuelve un recurso que hay que cerrar a mano.",
      },
      {
        type: "p",
        text: "El nombre RAII viene del inglés *Resource Acquisition Is Initialization*: «adquirir un recurso es inicializar un objeto». El constructor pide el recurso; el destructor lo devuelve. Como C++ garantiza que el destructor se ejecuta al salir del bloque, el recurso no se puede olvidar.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `void procesar_pedido() {
    Archivo log{"pedidos.log"};
    if (pedido_vacio()) return;   // ~Archivo cierra el archivo
    validar();                    // si lanza una excepción, también lo cierra
}                                 // y aquí, al final normal, también`,
      },
      {
        type: "check",
        question: "Dentro de `procesar_pedido`, `validar()` lanza una excepción. ¿Qué pasa con el archivo?",
        options: [
          "Queda abierto, porque la función no llegó a su última línea, que es donde se cierra el archivo.",
          "Se cierra: al salir del bloque por la excepción, C++ ejecuta el destructor de `log`.",
          "Se cierra recién cuando termina el programa y el sistema libera los recursos.",
        ],
        answer: 1,
        explanation: "Cuando una excepción sale de una función, C++ destruye todos los objetos locales que ya se habían creado (eso se llama «desenrollar la pila»). Por eso RAII protege también contra errores.",
      },
      { type: "h2", text: "¿Por qué prohibir la copia?" },
      {
        type: "p",
        text: "Si se pudiera copiar un `Archivo`, habría dos objetos con el mismo `FILE*`. Al destruirse, los dos llamarían a `fclose` sobre el mismo archivo: una **doble liberación**, que es un error grave. `= delete` prohíbe la copia y el compilador rechaza cualquier intento con un error claro.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca dejes que un destructor lance excepciones: si se ejecuta mientras ya se está propagando otra, el programa termina de golpe. Los destructores son `noexcept` por defecto; si algo puede fallar al liberar, regístralo y sigue.",
      },
      { type: "h2", text: "La biblioteca estándar ya es RAII" },
      {
        type: "compare",
        caption: "Tipos de la biblioteca estándar que liberan solos",
        columns: ["Recurso que maneja", "Qué libera el destructor"],
        rows: [
          { label: "`std::vector`, `std::string`", values: ["Memoria", "Devuelve la memoria de los elementos."] },
          { label: "`std::ifstream`, `std::ofstream`", values: ["Archivos", "Cierra el archivo."] },
          { label: "`std::unique_ptr`", values: ["Un objeto en memoria dinámica", "Destruye el objeto."] },
          { label: "`std::lock_guard`", values: ["Un candado (mutex)", "Lo suelta."] },
        ],
      },
      {
        type: "p",
        text: "En código moderno casi nunca escribes una clase como `Archivo`: usas `std::ifstream`, que ya lo hace. La regla práctica: si en tu código aparece `fclose`, `delete` o `unlock` escrito a mano fuera de un destructor, probablemente falta un tipo RAII.",
      },
      {
        type: "try",
        prompt: "Una función abre una conexión a la base de datos con `conectar()` y la cierra con `desconectar(c)` al final. Tiene tres `return` y puede lanzar. ¿Cómo la harías a prueba de olvidos?",
        answer: "Crear una clase pequeña, por ejemplo `Conexion`, cuyo constructor llame a `conectar()` y cuyo destructor llame a `desconectar`. Prohibir la copia con `= delete`. Dentro de la función se crea un objeto `Conexion` local y ya no hay que acordarse de cerrar en ningún camino.",
      },
      {
        type: "check",
        question: "Revisas un pull request con `std::FILE* f = std::fopen(...); procesar(f); std::fclose(f);`. ¿Cuál es el riesgo?",
        options: [
          "Ninguno: el archivo se cierra en la última línea, pase lo que pase dentro de la función `procesar`.",
          "Si `procesar` lanza una excepción o se retorna antes, `fclose` no corre y el archivo se fuga.",
          "Que `fopen` es lento y conviene abrir el archivo una sola vez al iniciar el programa.",
        ],
        answer: 1,
        explanation: "La liberación manual depende de que el código llegue a esa línea. Con un tipo RAII (`std::ifstream` o una clase propia), el cierre está garantizado por cualquier camino.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El recurso más común de todos es la memoria. Para entender cómo la maneja C++, en la próxima lección vas a ver qué es un puntero y la diferencia entre el stack y el heap.",
      },
    ],
    keyTakeaways: [
      "RAII: el constructor pide el recurso y el destructor lo devuelve.",
      "El destructor se ejecuta siempre al salir del bloque: por `return`, por excepción o al final normal.",
      "Prohíbe la copia (`= delete`) de clases que manejan un recurso único, para evitar dobles liberaciones.",
      "Si ves `delete`, `fclose` o `unlock` a mano fuera de un destructor, falta un tipo RAII.",
    ],
  },
  {
    slug: "cpp-punteros-y-memoria-dinamica",
    title: "Punteros, el stack y el heap",
    summary: "Qué es un puntero, dónde viven tus variables (stack y heap) y por qué new y delete a mano provocan fugas y crashes.",
    skillId: "cpp",
    level: "intermedio",
    minutes: 9,
    module: "Objetos y recursos",
    objective: "leer código con punteros, distinguir el stack del heap y explicar por qué `new` y `delete` a mano son peligrosos.",
    blocks: [
      {
        type: "p",
        text: "Vas a trabajar en un proyecto con código de hace 15 años. Ves `Cliente* c = new Cliente();`, flechas `->` y asteriscos por todos lados. Aunque en código nuevo casi no los escribas, necesitas entender los punteros para leer código real, usar bibliotecas de C y entender qué hacen por ti los punteros inteligentes.",
      },
      {
        type: "term",
        term: "Puntero",
        definition: "una variable que guarda la **dirección** de memoria de otra cosa, en lugar de guardar el valor en sí. Puede no apuntar a nada: entonces vale `nullptr`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una variable es una casa con cosas adentro. Un puntero es un papel con la dirección de la casa anotada. Con el papel puedes ir a la casa (`*p`), pero el papel no es la casa: si la demuelen, el papel sigue teniendo la dirección anotada y te manda a un terreno vacío.",
      },
      { type: "h2", text: "Leer punteros" },
      {
        type: "code",
        lang: "cpp",
        code: `int edad = 30;
int* p = &edad;       // & delante de una variable: «dirección de»
*p = 31;              // * delante del puntero: «lo apuntado» → edad == 31

struct Cliente { std::string nombre; };
Cliente ana{"Ana"};
Cliente* pc = &ana;
pc->nombre = "Ana María";   // -> es atajo de (*pc).nombre

int* nadie = nullptr;       // no apunta a nada
if (nadie) { /* solo entra si apunta a algo */ }`,
        caption: "`&` y `*` cambian de significado según dónde estén: en el tipo (`int*`, `int&`) o delante de una variable.",
      },
      {
        type: "check",
        question: "Después de `int a = 5; int* p = &a; *p = *p + 1;`, ¿cuánto vale `a`?",
        options: [
          "5, porque se modificó el puntero, no `a`.",
          "6, porque `*p` es `a`.",
          "Una dirección de memoria.",
        ],
        answer: 1,
        explanation: "`p` guarda la dirección de `a`, y `*p` significa «lo que hay en esa dirección». Modificar `*p` es modificar `a`.",
      },
      { type: "h2", text: "Stack y heap: dos lugares para guardar" },
      {
        type: "compare",
        caption: "Dónde viven tus datos",
        columns: ["Stack (pila)", "Heap (memoria dinámica)"],
        rows: [
          { label: "Cómo se usa", values: ["Variables locales normales: `int x{5};`", "Lo que pides con `new` (o lo que piden por ti `vector`, `make_unique`)"] },
          { label: "Cuándo se libera", values: ["Sola, al salir del bloque", "Cuando alguien la devuelve"] },
          { label: "Tamaño", values: ["Chico (unos pocos megabytes)", "Grande: casi toda la memoria libre"] },
          { label: "Velocidad", values: ["Muy rápida", "Pedir y devolver cuesta más"] },
        ],
      },
      {
        type: "term",
        term: "Heap",
        definition: "la zona de memoria para datos cuyo tamaño o duración no se conoce al compilar. Lo que pides ahí no se libera solo al salir de una función: alguien tiene que devolverlo.",
      },
      {
        type: "p",
        text: "El heap hace falta cuando un objeto tiene que vivir más que la función que lo creó, cuando es muy grande o cuando su tamaño se conoce recién al ejecutar. `std::vector` y `std::string` guardan sus elementos en el heap, pero se encargan solos de devolverlos: por eso no lo notabas.",
      },
      { type: "h2", text: "Por qué new y delete a mano son un problema" },
      {
        type: "code",
        lang: "cpp",
        code: `void viejo_estilo() {
    Cliente* c = new Cliente{"Luis"};   // pide memoria en el heap
    if (error()) return;                // fuga: nadie hace delete
    usar(c);                            // si lanza: fuga
    delete c;                           // devuelve la memoria
    // c->nombre;                       // usar después de liberar: indefinido
}`,
      },
      {
        type: "list",
        items: [
          "**Fuga de memoria**: olvidar `delete`. El programa ocupa cada vez más memoria hasta que el sistema lo mata.",
          "**Uso después de liberar** (use-after-free): usar el puntero tras el `delete`. Es la base de muchísimos ataques.",
          "**Doble liberación**: hacer `delete` dos veces del mismo puntero. Corrompe la memoria del programa.",
          "**Puntero colgante**: un puntero a algo que ya no existe, como una variable local de otra función.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Estos errores no siempre fallan enseguida. Un use-after-free puede funcionar durante meses y romperse con otra versión del compilador o con más tráfico. Son, por lejos, la causa más común de vulnerabilidades graves en software escrito en C y C++.",
      },
      {
        type: "try",
        prompt: "¿Qué tiene de malo esta función? `int* crear_contador() { int c = 0; return &c; }`",
        answer: "`c` es una variable local: vive en el stack y se destruye al terminar la función. El puntero devuelto apunta a memoria que ya no le pertenece a nadie (puntero colgante). Usarlo es comportamiento indefinido. La solución más simple es devolver el valor: `int crear_contador() { return 0; }`.",
      },
      {
        type: "p",
        text: "En C++ moderno, los punteros crudos (`T*`) tienen un significado preciso: **observan, no son dueños**. Sirven para señalar algo que otro se encarga de liberar, o para decir «puede no haber objeto» con `nullptr`. Quien es dueño de memoria dinámica es un puntero inteligente, que verás en la próxima lección.",
      },
      {
        type: "check",
        question: "En una revisión de código ves `void imprimir(const Cliente* c)`. ¿Qué te dice esa firma?",
        options: [
          "Que la función se queda con el cliente y lo va a liberar con `delete` al terminar.",
          "Que solo mira el cliente, sin modificarlo, y que puede recibir `nullptr`: debe comprobarlo.",
          "Que el cliente se copia entero al llamar, y la función trabaja sobre esa copia constante.",
        ],
        answer: 1,
        explanation: "Un puntero crudo en una firma moderna significa «observo, no soy dueño». El `const` dice que no modifica. Que sea puntero (y no referencia) suele indicar que «no hay cliente» es un caso válido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya viste el problema: el heap es necesario, pero liberarlo a mano es frágil. La solución es aplicar RAII a la memoria. Eso son `std::unique_ptr` y `std::shared_ptr`, los punteros inteligentes.",
      },
    ],
    keyTakeaways: [
      "Un puntero guarda una dirección: `&x` la obtiene y `*p` accede a lo apuntado.",
      "El stack se libera solo al salir del bloque; el heap, solo cuando alguien lo devuelve.",
      "`new`/`delete` a mano provocan fugas, usos después de liberar y dobles liberaciones.",
      "En C++ moderno un puntero crudo observa, no es dueño.",
    ],
  },
  {
    slug: "cpp-punteros-inteligentes",
    title: "Punteros inteligentes: unique_ptr, shared_ptr y weak_ptr",
    summary: "Memoria dinámica sin new ni delete: propiedad única con unique_ptr, compartida con shared_ptr y sin ciclos con weak_ptr.",
    skillId: "cpp",
    level: "intermedio",
    minutes: 9,
    module: "Objetos y recursos",
    objective: "elegir entre `unique_ptr`, `shared_ptr` y `weak_ptr` y leer qué pasa con la propiedad en la firma de una función.",
    blocks: [
      {
        type: "p",
        text: "Un editor de diagramas guarda figuras de distintos tipos: círculos, rectángulos, flechas. Cada figura se crea en el heap y vive hasta que el usuario la borra. En la lección anterior viste cuánto puede salir mal con `new` y `delete`. ¿Cómo tener objetos en el heap sin tener que acordarte nunca de liberarlos?",
      },
      {
        type: "term",
        term: "Puntero inteligente",
        definition: "un objeto que envuelve un puntero y aplica RAII a la memoria: cuando deja de existir, libera solo lo que apunta. Se usa con `*` y `->` como un puntero normal.",
      },
      {
        type: "term",
        term: "Propiedad",
        definition: "quién es responsable de liberar un objeto. En C++ moderno la propiedad se expresa en los tipos: mirando el tipo sabes quién libera.",
      },
      { type: "h2", text: "unique_ptr: un solo dueño" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <memory>
#include <vector>

struct Figura { double x{0}, y{0}; };
std::unique_ptr<Figura> crear() {
    return std::make_unique<Figura>();   // sin new
}

int main() {
    auto f = crear();
    f->x = 10;
    auto g = std::move(f);   // transfiere la propiedad; f queda vacío
    std::vector<std::unique_ptr<Figura>> lienzo;
    lienzo.push_back(std::move(g));
}   // el vector se destruye y con él cada figura`,
        caption: "`std::make_unique` crea el objeto en el heap y devuelve su único dueño.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un `unique_ptr` es como la llave de un auto que solo tiene una copia. Puedes **entregarla** a otra persona (`std::move`), pero no fotocopiarla. Quien tiene la llave es responsable del auto; cuando la llave desaparece, el auto va al desarmadero.",
      },
      {
        type: "p",
        text: "`unique_ptr` no se puede copiar, solo mover: así es imposible tener dos dueños por error. Ocupa lo mismo que un puntero crudo y no agrega costo. Es la opción por defecto cada vez que necesitas un objeto en el heap.",
      },
      {
        type: "check",
        question: "Escribes `auto a = std::make_unique<Figura>(); auto b = a;`. ¿Qué pasa?",
        options: [
          "`b` y `a` apuntan a la misma figura, y se libera cuando se destruyen las dos.",
          "No compila: un `unique_ptr` no se copia. Para transferirlo, `auto b = std::move(a);`.",
          "Se crea una figura nueva, copia de la primera, y cada puntero queda como dueño de la suya.",
        ],
        answer: 1,
        explanation: "La copia está prohibida justamente para que no haya dos dueños que liberen el mismo objeto. `std::move` transfiere la propiedad y deja `a` vacío (vale `nullptr`).",
      },
      { type: "h2", text: "shared_ptr y weak_ptr: propiedad compartida" },
      {
        type: "p",
        text: "A veces no hay un dueño claro: varias partes del programa usan el mismo objeto y debe vivir mientras alguna lo necesite. `std::shared_ptr` lleva un **contador** de cuántos dueños hay; cuando el último desaparece, libera el objeto. Se crea con `std::make_shared<T>(...)`.",
      },
      {
        type: "list",
        items: [
          "Copiar un `shared_ptr` suma uno al contador, con una operación segura entre hilos que tiene un pequeño costo.",
          "El contador es seguro entre hilos; el objeto apuntado **no**: protegerlo sigue siendo tu trabajo.",
          "«Todo es `shared_ptr`» suele esconder un diseño sin propiedad clara: úsalo solo cuando la propiedad es realmente compartida.",
        ],
      },
      {
        type: "code",
        lang: "cpp",
        code: `#include <memory>
#include <vector>

struct Empleado;
struct Equipo {
    std::vector<std::shared_ptr<Empleado>> miembros;   // el equipo es dueño
};
struct Empleado {
    std::weak_ptr<Equipo> equipo;   // solo observa: no mantiene vivo al equipo
};

void avisar(const Empleado& e) {
    if (auto eq = e.equipo.lock()) { /* el equipo sigue vivo: usar eq */ }
}`,
        caption: "Si `Empleado` tuviera un `shared_ptr<Equipo>`, se mantendrían vivos el uno al otro para siempre.",
      },
      {
        type: "p",
        text: "Si A es dueño de B y B es dueño de A, el contador nunca llega a cero: es una fuga, aunque todo sea «inteligente». `std::weak_ptr` rompe ese ciclo: observa sin contar como dueño. Para usarlo llamas a `lock()`, que devuelve un `shared_ptr` vacío si el objeto ya murió.",
      },
      { type: "h2", text: "La propiedad se lee en la firma" },
      {
        type: "compare",
        caption: "Qué dice cada tipo de parámetro",
        columns: ["Firma", "Significado"],
        rows: [
          { label: "Solo usa", values: ["`void dibujar(const Figura& f)`", "Usa el objeto, no le importa quién es el dueño."] },
          { label: "Se queda con él", values: ["`void agregar(std::unique_ptr<Figura> f)`", "Toma la propiedad: el llamador hace `std::move`."] },
          { label: "Comparte", values: ["`void guardar(std::shared_ptr<Figura> f)`", "Se guarda una copia y pasa a ser otro dueño."] },
          { label: "Fabrica", values: ["`std::unique_ptr<Figura> crear()`", "Entrega la propiedad al llamador."] },
        ],
      },
      {
        type: "try",
        prompt: "Una función `void dibujar(std::shared_ptr<Figura> f)` solo dibuja la figura y no la guarda. ¿Qué le cambiarías a la firma?",
        answer: "Recibir `const Figura& f`. La función no necesita participar de la propiedad, y recibir un `shared_ptr` por valor suma y resta del contador en cada llamada. Además, con una referencia la función sirve para cualquier figura, la maneje un `unique_ptr`, un `shared_ptr` o nadie.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca crees dos punteros inteligentes a partir del mismo puntero crudo, ni un `shared_ptr` desde `this`. Cada uno creería ser el dueño y liberarían el objeto dos veces. Si una clase necesita un `shared_ptr` a sí misma, hereda de `std::enable_shared_from_this`.",
      },
      {
        type: "check",
        question: "Un caché de imágenes se comparte entre varias pantallas de una app. Cada pantalla puede cerrarse en cualquier orden y la imagen debe liberarse cuando ya ninguna la usa. ¿Qué usarías?",
        options: [
          "`std::unique_ptr`, porque es el más eficiente y cada pantalla puede tener una copia.",
          "`std::shared_ptr`: hay varios dueños reales y no se sabe cuál termina último.",
          "Punteros crudos con `delete` en la última pantalla que se abrió, que suele cerrarse al final.",
        ],
        answer: 1,
        explanation: "Es el caso de libro para `shared_ptr`: propiedad realmente compartida y fin impredecible. Con `unique_ptr` tendrías que elegir un único dueño; con punteros crudos, adivinar quién cierra último.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Viste que `std::move` transfiere la propiedad de un `unique_ptr`. Esa idea, mover en lugar de copiar, va mucho más allá de los punteros: es lo que hace que C++ moderno sea rápido sin esfuerzo. Es el tema de la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`std::unique_ptr` con `std::make_unique` es la opción por defecto: un dueño, cero costo.",
      "`std::shared_ptr` solo cuando la propiedad es realmente compartida; lleva un contador.",
      "`std::weak_ptr` observa sin mantener vivo y rompe ciclos de `shared_ptr`.",
      "La firma dice la propiedad: referencia para usar, `unique_ptr` por valor para tomar.",
    ],
  },
  {
    slug: "cpp-copia-movimiento-y-regla-de-cero",
    title: "Copiar o mover: move semantics y la regla de cero",
    summary: "Qué hace std::move, por qué devolver por valor es barato, por qué los movimientos deben ser noexcept y la regla de 0, 3 y 5.",
    skillId: "cpp",
    level: "intermedio",
    minutes: 10,
    module: "Objetos y recursos",
    objective: "explicar qué hace `std::move`, devolver objetos grandes por valor sin miedo y aplicar la regla de cero, tres y cinco.",
    blocks: [
      {
        type: "p",
        text: "Una función arma un `std::vector` con un millón de registros y lo devuelve. Antes de C++11 eso podía significar copiar el millón de elementos. Hoy no se copia nada: el vector se **mueve**. Entender cómo funciona te deja escribir código claro, que devuelve valores, sin pagar copias.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina que te mudas. Copiar sería comprar muebles idénticos para la casa nueva y dejar los viejos. Mover es llevar los mismos muebles en un camión: la casa vieja queda vacía, pero no gastaste en muebles nuevos. En un `vector`, «los muebles» son los elementos en el heap, y mover es solo pasar la dirección de un objeto al otro.",
      },
      {
        type: "term",
        term: "Mover",
        definition: "construir un objeto quitándole los recursos a otro que ya no se va a usar, en lugar de duplicarlos. El objeto de origen queda válido, pero vacío o en un estado sin especificar.",
      },
      { type: "h2", text: "std::move no mueve nada" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <string>
#include <utility>
#include <vector>

std::vector<std::string> nombres;
std::string nombre = "un texto muy largo...";

nombres.push_back(nombre);             // copia: nombre sigue igual
nombres.push_back(std::move(nombre));  // mueve: nombre queda vacío o sin especificar
nombres.push_back(std::string{"otro"}); // un temporal se mueve solo
nombres.emplace_back("directo");       // se construye ya dentro del vector`,
      },
      {
        type: "term",
        term: "rvalue",
        definition: "un valor temporal o que está por desaparecer, como el resultado de `crear()` o de `a + b`. Como nadie más lo va a usar, C++ puede mover desde él sin pedir permiso.",
      },
      {
        type: "p",
        text: "`std::move(x)` no mueve: solo le dice al compilador «trata a `x` como si fuera un temporal». El movimiento real lo hace el tipo, si sabe moverse. Después de un `std::move`, no uses el objeto salvo para asignarle un valor nuevo o dejar que se destruya.",
      },
      {
        type: "check",
        question: "Después de `auto b = std::move(a);` con `a` de tipo `std::string`, tu código imprime `a`. ¿Qué esperas ver?",
        options: [
          "El mismo texto de siempre: `std::move` no cambia nada, solo copia el contenido de `a` en `b`.",
          "No hay garantía: `a` queda válido pero sin especificar (suele estar vacío). No lo leas.",
          "El programa se cae siempre, porque `a` quedó apuntando a memoria ya liberada.",
        ],
        answer: 1,
        explanation: "Un objeto movido de la biblioteca estándar queda en un estado válido (puedes destruirlo o asignarle otro valor) pero no especificado. Contar con su contenido es un bug.",
      },
      { type: "h2", text: "Devolver por valor es barato" },
      {
        type: "code",
        lang: "cpp",
        code: `std::vector<int> pares_hasta(int n) {
    std::vector<int> r;
    for (int i = 0; i <= n; i += 2) r.push_back(i);
    return r;                 // no copia: se construye en el destino o se mueve
}

class Persona {
public:
    // recibir por valor y mover: sirve tanto para copias como para temporales
    explicit Persona(std::string nombre) : nombre_{std::move(nombre)} {}
private:
    std::string nombre_;
};`,
      },
      {
        type: "p",
        text: "Al devolver una variable local, el compilador suele construirla directamente en el lugar de destino (se llama **elisión de copia**), y si no puede, la mueve. Por eso no escribas `return std::move(r);`: puede impedir esa optimización, y `-Wall` te avisa. Devuelve por valor y listo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si escribes un constructor de movimiento a mano, márcalo `noexcept`. Cuando un `vector` crece, solo mueve sus elementos si el movimiento promete no fallar; si no, los **copia** para no perder datos ante un error. Olvidar `noexcept` puede volver tu programa mucho más lento sin ningún aviso.",
      },
      { type: "h2", text: "La regla de cero (y la de tres y cinco)" },
      {
        type: "p",
        text: "El compilador puede generar solo seis operaciones: constructor por defecto, destructor, copia (construir y asignar) y movimiento (construir y asignar). Las genera miembro a miembro, y eso es correcto cuando cada miembro sabe cuidarse solo, como `std::string`, `std::vector` o `std::unique_ptr`.",
      },
      {
        type: "compare",
        caption: "Las tres reglas sobre las funciones especiales",
        columns: ["Cuándo aplica", "Qué haces"],
        rows: [
          { label: "Regla de cero", values: ["Tus miembros son tipos que ya gestionan sus recursos", "No declaras ninguna: el compilador hace todo bien. Es el objetivo."] },
          { label: "Regla de tres", values: ["Escribiste un destructor propio", "Revisa también la copia: escríbela o prohíbela con `= delete`."] },
          { label: "Regla de cinco", values: ["Además quieres que sea movible", "Suma constructor y asignación de movimiento, con `noexcept`."] },
        ],
      },
      {
        type: "p",
        text: "Declarar un destructor o una copia hace que el compilador **deje de generar** el movimiento, y tu clase pasa a copiar en silencio. La mejor forma de cumplir la regla de cinco es no necesitarla: encierra cada recurso crudo en una clase chica dedicada, o usa `std::unique_ptr`, y deja que el resto siga la regla de cero.",
      },
      {
        type: "try",
        prompt: "Una clase `Imagen` tiene un `unsigned char* pixeles` creado con `new[]` y un destructor que hace `delete[]`. ¿Qué cambio la lleva a la regla de cero?",
        answer: "Cambiar el miembro por `std::vector<unsigned char> pixeles` (o `std::unique_ptr<unsigned char[]>`). Así se borra el destructor escrito a mano: el vector libera solo, se copia bien y se mueve con `noexcept`. Sin ese cambio, copiar una `Imagen` haría que dos objetos liberaran el mismo arreglo.",
      },
      {
        type: "check",
        question: "Tu clase `Pedido` tiene un `std::string cliente`, un `std::vector<Item> items` y un `std::unique_ptr<Nota> nota`. ¿Qué funciones especiales escribes?",
        options: [
          "Las cinco, para estar seguro de que copia, movimiento y destrucción se hagan bien.",
          "Ninguna: los miembros se gestionan solos; se genera el movimiento y la copia queda prohibida por el `unique_ptr`.",
          "Solo el destructor, para liberar la nota con `delete`, porque el `unique_ptr` no lo hace al salir.",
        ],
        answer: 1,
        explanation: "Es la regla de cero en acción. Escribir el destructor «por si acaso» haría que el compilador dejara de generar el movimiento. Si quisieras copiar pedidos, tendrías que decidir qué significa copiar la nota.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes construir tipos que manejan bien sus recursos. Falta otra herramienta de diseño: que distintos tipos se usen a través de una misma interfaz. Eso es herencia y polimorfismo.",
      },
    ],
    keyTakeaways: [
      "Mover pasa los recursos de un objeto a otro en lugar de duplicarlos.",
      "`std::move` es solo un permiso para mover; no uses el objeto después salvo para reasignarlo.",
      "Devuelve por valor y no escribas `return std::move(local)`; los movimientos propios, `noexcept`.",
      "Aspira a la regla de cero; si escribes un destructor, revisa copia y movimiento (reglas de tres y cinco).",
    ],
  },
  {
    slug: "cpp-herencia-y-polimorfismo",
    title: "Herencia y polimorfismo",
    summary: "Define interfaces con funciones virtual, implementa con override, evita el destructor no virtual y elige composición.",
    skillId: "cpp",
    level: "intermedio",
    minutes: 8,
    module: "Objetos y recursos",
    objective: "diseñar una interfaz con funciones `virtual`, implementarla con `override` y evitar el error del destructor no virtual.",
    blocks: [
      {
        type: "p",
        text: "Una tienda online acepta pagos con tarjeta, transferencia y billetera virtual. El código que cierra la compra no debería tener un `if` para cada medio: cuando agreguen uno nuevo, habría que tocar ese código en diez lugares. Lo ideal es que la compra diga «cobra» y cada medio sepa cómo hacerlo.",
      },
      {
        type: "term",
        term: "Polimorfismo",
        definition: "usar objetos de tipos distintos a través de una misma interfaz, y que cada uno responda a su manera. «Cobra» funciona igual para quien llama, pero la tarjeta y la transferencia hacen cosas distintas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un enchufe de pared. La lámpara, la heladera y el cargador del celular se conectan igual, y cada uno hace lo suyo con la electricidad. La pared no necesita saber qué conectaste. La clase base es el enchufe; las clases derivadas son los aparatos.",
      },
      { type: "h2", text: "Una interfaz con virtual" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <memory>
#include <vector>

struct MedioDePago {
    virtual ~MedioDePago() = default;               // destructor virtual: obligatorio
    virtual bool cobrar(long long centavos) = 0;    // = 0: cada derivada debe implementarlo
};

struct Tarjeta final : MedioDePago {
    bool cobrar(long long centavos) override { /* llamar al procesador */ return true; }
};

struct Transferencia final : MedioDePago {
    bool cobrar(long long centavos) override { /* generar el CBU/CLABE */ return true; }
};`,
        caption: "`MedioDePago` no se puede instanciar: es una clase abstracta, solo define la interfaz.",
      },
      {
        type: "term",
        term: "Función virtual",
        definition: "un método que las clases derivadas pueden reemplazar. Cuando lo llamas a través de un puntero o referencia a la base, se ejecuta la versión del objeto real, decidida al ejecutar.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `void cerrar_compra(MedioDePago& medio, long long total) {
    if (!medio.cobrar(total)) { /* avisar al cliente */ }
}

std::vector<std::unique_ptr<MedioDePago>> medios;
medios.push_back(std::make_unique<Tarjeta>());
medios.push_back(std::make_unique<Transferencia>());
for (auto& m : medios) cerrar_compra(*m, 150000);   // cada uno cobra a su manera`,
      },
      {
        type: "check",
        question: "Agregan un medio nuevo, `Billetera`, que hereda de `MedioDePago` e implementa `cobrar`. ¿Qué hay que cambiar en `cerrar_compra`?",
        options: [
          "Agregar un `if` en `cerrar_compra` que detecte cuándo el medio es una `Billetera`.",
          "Nada: recibe un `MedioDePago&` y la llamada virtual ejecuta la versión de `Billetera`.",
          "Volver a escribirla como template, para que acepte el tipo `Billetera` además de los otros.",
        ],
        answer: 1,
        explanation: "Esa es la ventaja del polimorfismo: el código que usa la interfaz no cambia cuando aparecen tipos nuevos. Solo se escribe la clase nueva.",
      },
      { type: "h2", text: "override, final y el destructor virtual" },
      {
        type: "p",
        text: "`override` le pide al compilador que verifique que de verdad estás reemplazando un método virtual de la base. Si te equivocas en un tipo (por ejemplo, `cobrar(int)` en lugar de `cobrar(long long)`), sin `override` crearías un método nuevo en silencio; con `override`, no compila. `final` impide que alguien siga derivando de esa clase.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si borras un objeto derivado a través de un puntero a la base y la base **no** tiene destructor virtual, es comportamiento indefinido: lo normal es que el destructor de la derivada nunca se ejecute y sus recursos se fuguen. Toda clase base pensada para usarse así necesita `virtual ~Base() = default;`.",
      },
      {
        type: "try",
        prompt: "¿Por qué el vector guarda `std::unique_ptr<MedioDePago>` en lugar de `MedioDePago` directamente?",
        answer: "Porque `MedioDePago` es abstracta y no se puede crear; y aunque no lo fuera, guardar el objeto base por valor «recortaría» la parte de la derivada (se llama *slicing*). El polimorfismo funciona a través de punteros o referencias. `unique_ptr` además se encarga de liberar cada medio, y gracias al destructor virtual libera el tipo correcto.",
      },
      { type: "h2", text: "Herencia con moderación" },
      {
        type: "p",
        text: "La herencia ata mucho: un cambio en la base afecta a todas las derivadas. Para reutilizar código suele ser mejor la **composición**: que una clase *tenga* un miembro de otra, en lugar de *ser* una. Reserva la herencia para interfaces como `MedioDePago`, donde lo que compartes es el contrato.",
      },
      {
        type: "p",
        text: "C++ ofrece además alternativas sin herencia: `std::variant` guarda «uno de estos tipos» y `std::visit` aplica una función según cuál sea, y los templates (próxima lección) dan polimorfismo resuelto al compilar, sin llamadas virtuales.",
      },
      {
        type: "check",
        question: "Una clase `Reporte` necesita enviar correos. Un compañero propone `class Reporte : public ClienteDeCorreo`. ¿Qué le sugieres?",
        options: [
          "Está bien: así `Reporte` puede llamar a los métodos de correo sin pasar nada por el constructor.",
          "Composición: que `Reporte` tenga o reciba un `ClienteDeCorreo&`; un reporte no *es* un cliente de correo.",
          "Copiar el código de correo dentro de `Reporte`, para que no dependa de otra clase que pueda cambiar.",
        ],
        answer: 1,
        explanation: "La herencia expresa «es un». Un reporte *usa* un cliente de correo. Con composición puedes cambiarlo por uno falso en los tests y la clase no hereda métodos que no tienen sentido para ella.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La herencia resuelve el «mismo uso, distinto tipo» al ejecutar. Los templates lo resuelven al compilar, y son la base de toda la biblioteca estándar. En la próxima lección vas a escribir los tuyos.",
      },
    ],
    keyTakeaways: [
      "Una clase base con funciones `virtual` define una interfaz; cada derivada la implementa a su manera.",
      "Usa `override` siempre: el compilador verifica que reemplazas lo que crees.",
      "Toda base polimórfica necesita destructor virtual.",
      "Prefiere composición para reutilizar código; la herencia, para interfaces.",
    ],
  },
  {
    slug: "cpp-templates-y-concepts",
    title: "Templates y concepts",
    summary: "Escribe funciones y clases genéricas con templates y restringe sus tipos con concepts de C++20 para obtener errores claros.",
    skillId: "cpp",
    level: "intermedio",
    minutes: 9,
    module: "Código genérico y errores",
    objective: "escribir una función o clase genérica y restringirla con un concept para que los errores sean claros.",
    blocks: [
      {
        type: "p",
        text: "Escribiste una función que devuelve el mayor de dos `int`. Ahora la necesitas para `double`, después para `long long` y después para fechas. Copiar la misma función cuatro veces, cambiando solo el tipo, es tedioso y cada copia es un lugar más para equivocarse.",
      },
      {
        type: "term",
        term: "Template",
        definition: "un molde de función o de clase con tipos «en blanco». El compilador lo rellena y genera una versión concreta para cada tipo con el que lo usas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un template es como el molde de una galletita. El molde es uno solo; con él haces galletitas de chocolate, de vainilla o de limón. El compilador es el que hornea: por cada «sabor» (tipo) que usas, genera una función real, tan rápida como si la hubieras escrito a mano.",
      },
      { type: "h2", text: "Tu primer template" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <string>

template <typename T>
T mayor(const T& a, const T& b) {
    return (a < b) ? b : a;
}

int main() {
    auto x = mayor(3, 7);                  // T = int
    auto y = mayor(2.5, 1.0);              // T = double
    auto z = mayor(std::string{"ana"}, std::string{"luis"});   // T = std::string
    // mayor(3, 7.5);                      // error: ¿T es int o double?
}`,
        caption: "El compilador deduce T a partir de los argumentos.",
      },
      {
        type: "p",
        text: "`template <typename T>` declara un parámetro de tipo llamado `T`. La biblioteca estándar está hecha así: `std::vector<T>` es un template de clase, y por eso existe `std::vector<int>`, `std::vector<std::string>` y cualquier otro. Desde C++17 el compilador también deduce el tipo en clases: `std::vector v{1, 2, 3};` es un `std::vector<int>`.",
      },
      {
        type: "check",
        question: "Llamas `mayor(Cliente{...}, Cliente{...})`, pero `Cliente` no tiene definido el operador `<`. ¿Qué pasa?",
        options: [
          "Compila y compara las direcciones de memoria de los dos objetos `Cliente`.",
          "No compila: al generar la versión para `Cliente`, `a < b` no tiene sentido para ese tipo.",
          "Compila, pero lanza una excepción al ejecutar la comparación entre los dos objetos `Cliente`.",
        ],
        answer: 1,
        explanation: "El template se revisa de verdad cuando se genera para un tipo concreto. Sin concepts, el error puede ser larguísimo y señalar líneas dentro del template, lejos de tu código. Los concepts arreglan eso.",
      },
      { type: "h2", text: "Concepts: decir qué tipos sirven" },
      {
        type: "term",
        term: "Concept",
        definition: "un requisito con nombre sobre un tipo, que el compilador comprueba antes de generar el template: «tiene que ser un número», «tiene que poder compararse con <».",
      },
      {
        type: "code",
        lang: "cpp",
        code: `#include <concepts>
#include <vector>

template <typename T>
concept Numerico = std::integral<T> || std::floating_point<T>;

template <Numerico T>
T suma(const std::vector<T>& v) {
    T total{};
    for (const T& x : v) total += x;
    return total;
}

// Forma abreviada: auto con restricción
bool es_positivo(std::totally_ordered auto x) { return x > 0; }`,
        caption: "`<concepts>` trae muchos listos: `std::integral`, `std::copyable`, `std::invocable`, `std::totally_ordered`…",
      },
      {
        type: "p",
        text: "Con un concept, si llamas `suma` con un vector de textos, el error dice claramente que `std::string` no cumple `Numerico`. Además, el concept documenta la intención: quien lee la firma sabe qué tipos acepta sin leer el cuerpo.",
      },
      {
        type: "code",
        lang: "cpp",
        code: `#include <cstddef>
#include <stdexcept>
template <typename T, std::size_t Capacidad>   // parámetro de tipo y de valor
class PilaFija {
public:
    void push(const T& v) {
        if (n_ == Capacidad) throw std::length_error{"pila llena"};
        datos_[n_++] = v;
    }
    T pop() { return datos_[--n_]; }
    bool vacia() const { return n_ == 0; }
private:
    T datos_[Capacidad]{};
    std::size_t n_{0};
};`,
        caption: "Un template de clase: `PilaFija<int, 16>` es una pila de hasta 16 enteros, sin memoria dinámica.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El código de un template tiene que estar visible donde se usa: por eso vive entero en el header, no repartido entre `.hpp` y `.cpp`. Si lo separas como una función normal, vas a ver `undefined reference` al enlazar.",
      },
      {
        type: "p",
        text: "Dos herramientas más que vas a leer en código real: `if constexpr` elige una rama al compilar según el tipo (`if constexpr (std::integral<T>)`) y descarta la otra. Los **templates variádicos** (`template <typename... Ts>`) aceptan cualquier cantidad de argumentos, como hacen `std::make_unique` o `emplace_back`.",
      },
      {
        type: "try",
        prompt: "Antes de escribir un template, ¿qué pregunta conviene hacerse? Piensa en una función que solo vas a usar con `int` y `double`.",
        answer: "«¿De verdad lo necesito?». Si solo hay dos tipos, dos sobrecargas (dos funciones con el mismo nombre y distintos parámetros) pueden ser más claras que un template. En código de aplicación, usar bien los templates de la biblioteca estándar importa mucho más que escribir los tuyos. Cuando sí lo escribas, restríngelo con un concept desde el principio.",
      },
      {
        type: "check",
        question: "Una función genérica `promedio` debe aceptar vectores de enteros o decimales y rechazar textos con un error claro. ¿Qué escribes?",
        options: [
          "`template <typename T>` sin restricciones, y confías en que el error del compilador sea claro.",
          "`template <Numerico T>` (o `std::integral<T> || std::floating_point<T>`), así el requisito queda en la firma.",
          "Una función que recibe `std::vector<double>` y convierte todo a texto antes de promediar.",
        ],
        answer: 1,
        explanation: "El concept convierte una intención en una regla comprobada por el compilador, con un mensaje que nombra el requisito que no se cumplió.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora, cuando algo salía mal, lanzabas una excepción sin pensarlo mucho. Pero no todo error es excepcional. En la próxima lección vas a elegir entre excepciones, `std::optional` y `std::expected`.",
      },
    ],
    keyTakeaways: [
      "Un template es un molde: el compilador genera una versión por tipo, sin costo al ejecutar.",
      "Un concept nombra los requisitos de un tipo y produce errores claros.",
      "El código de un template vive entero en el header.",
      "Antes de escribir un template, pregúntate si una sobrecarga alcanza.",
    ],
  },
  {
    slug: "cpp-errores-excepciones-optional-expected",
    title: "Manejar errores: excepciones, optional y expected",
    summary: "Cuándo lanzar una excepción, cuándo devolver std::optional o std::expected, qué es noexcept y qué garantías dar.",
    skillId: "cpp",
    level: "intermedio",
    minutes: 10,
    module: "Código genérico y errores",
    objective: "elegir entre excepción, `std::optional` y `std::expected` para cada tipo de error y explicar las garantías de excepción.",
    blocks: [
      {
        type: "p",
        text: "Un sistema de envíos lee códigos postales que escriben los usuarios. Algunos vienen vacíos, otros con letras, otros con un número imposible. No es una catástrofe: pasa cien veces por día. En cambio, que falte el archivo de configuración al arrancar sí lo es. ¿Deberían tratarse igual?",
      },
      {
        type: "term",
        term: "Excepción",
        definition: "un objeto que se «lanza» con `throw` cuando algo sale mal y viaja hacia arriba por las funciones que llamaron, hasta que un `catch` lo atrapa. Mientras viaja, C++ destruye los objetos locales (RAII).",
      },
      { type: "h2", text: "Excepciones: para lo que no debería pasar" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <fstream>
#include <iostream>
#include <stdexcept>
#include <string>
void cargar_config(const std::string& ruta) {   // lee y valida la configuración
    std::ifstream archivo{ruta};
    if (!archivo) throw std::runtime_error{"no existe " + ruta};
}
int main() {
    try { cargar_config("app.toml"); }
    catch (const std::exception& e) {   // captura por referencia constante
        std::cerr << "Error fatal: " << e.what() << '\\n';
        return 1;
    }
}`,
      },
      {
        type: "p",
        text: "Las excepciones separan el camino feliz del manejo de errores: las funciones intermedias no necesitan revisar nada, el error las atraviesa. Úsalas para fallos que el llamador inmediato no puede resolver: configuración rota, una regla interna violada, falta de memoria. Lanza por valor y captura por `const&`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una excepción es como la alarma de incendio de un edificio: suena en un piso y todos dejan lo que estaban haciendo hasta que alguien preparado se hace cargo. Sirve para emergencias. Si sonara cada vez que alguien se equivoca de oficina, nadie podría trabajar.",
      },
      {
        type: "check",
        question: "Una función que busca un cliente por DNI no lo encuentra, y eso pasa en 3 de cada 10 búsquedas. ¿Es buena idea lanzar una excepción?",
        options: [
          "Sí, porque no encontrarlo es un error y una excepción obliga a quien llama a manejarlo.",
          "No: es un resultado esperable. Mejor devolver un `std::optional<Cliente>` vacío.",
          "Sí, y atraparla con `catch (...)` en cada llamada para que el programa no se caiga.",
        ],
        answer: 1,
        explanation: "Las excepciones son para lo excepcional: lanzarlas es costoso y oculta el flujo normal. «No está» es una respuesta válida, y `std::optional` la expresa en el tipo de retorno.",
      },
      { type: "h2", text: "optional y expected: el error en el tipo" },
      {
        type: "code",
        lang: "cpp",
        code: `#include <charconv>
#include <expected>
#include <string_view>

enum class ErrorCP { vacio, no_numerico, fuera_de_rango };

std::expected<int, ErrorCP> leer_cp(std::string_view s) {
    if (s.empty()) return std::unexpected{ErrorCP::vacio};
    int cp{};
    auto [fin, ec] = std::from_chars(s.data(), s.data() + s.size(), cp);
    if (ec != std::errc{} || fin != s.data() + s.size()) return std::unexpected{ErrorCP::no_numerico};
    if (cp < 1000 || cp > 9999) return std::unexpected{ErrorCP::fuera_de_rango};
    return cp;
}`,
        caption: "`std::from_chars` convierte texto en número sin lanzar excepciones.",
      },
      {
        type: "term",
        term: "std::expected",
        definition: "un tipo de C++23 que contiene **o** el resultado **o** un error que explica qué salió mal. Quien llama está obligado a mirar cuál de los dos recibió.",
      },
      {
        type: "p",
        text: "`std::optional<T>` (C++17) dice «quizás hay un valor». `std::expected<T, E>` dice «hay un valor o un error de tipo `E`». Se consultan igual: `if (r)` comprueba si hay valor, `*r` lo obtiene y `r.error()` devuelve el error. Además se pueden encadenar con `and_then`, `transform` y `or_else`.",
      },
      {
        type: "compare",
        caption: "Qué herramienta elegir",
        columns: ["Ejemplo", "Herramienta"],
        rows: [
          { label: "Falta algo y es normal", values: ["Buscar un cliente que puede no existir", "`std::optional`"] },
          { label: "Falla esperable y el motivo importa", values: ["Validar lo que escribe un usuario", "`std::expected`"] },
          { label: "Fallo grave, lejos de quien puede resolverlo", values: ["Falta la configuración al arrancar", "Excepción"] },
        ],
      },
      { type: "h2", text: "noexcept y las garantías" },
      {
        type: "list",
        items: [
          "**Garantía básica**: si algo lanza, no hay fugas y el objeto queda válido (aunque cambiado).",
          "**Garantía fuerte**: si algo lanza, todo queda como estaba antes. Técnica: preparar el cambio en una copia y, al final, intercambiarla.",
          "**noexcept**: la función promete no lanzar nunca. Si lanza igual, el programa termina de golpe.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca uses `std::stoi` ni `atoi` con texto de usuarios sin pensar: `stoi` lanza excepciones con texto inválido y `atoi` devuelve 0 sin avisar, así que «abc» y «0» quedan iguales. Para validar entradas, `std::from_chars` y `std::expected` son la combinación más clara.",
      },
      {
        type: "try",
        prompt: "Un método `transferir(origen, destino, monto)` resta del origen y suma al destino. Si la suma falla con una excepción después de restar, ¿qué garantía rompe y cómo lo arreglarías?",
        answer: "Rompe la garantía fuerte: el dinero desaparece del origen sin llegar al destino. Arreglo: hacer primero todo lo que puede fallar (validar, preparar los saldos nuevos en variables locales) y recién al final aplicar los cambios con operaciones que no lanzan, como asignar dos números.",
      },
      {
        type: "p",
        text: "Algunos equipos (juegos, embebidos, ciertas empresas grandes) compilan con `-fno-exceptions`. Ahí `std::expected` y los códigos de error son la norma. Si entras a un proyecto, pregunta cuál es su convención antes de lanzar tu primera excepción.",
      },
      {
        type: "check",
        question: "¿Qué funciones conviene marcar `noexcept`?",
        options: [
          "Todas, porque `noexcept` hace el programa más rápido y evita que las excepciones salgan.",
          "Las que de verdad no pueden fallar, sobre todo destructores, movimientos y `swap`.",
          "Ninguna: es una palabra de C++ antiguo que los compiladores modernos ignoran.",
        ],
        answer: 1,
        explanation: "`noexcept` es una promesa: si la rompes, el programa se cierra. Es clave en movimientos y `swap`, porque los contenedores eligen moverse en lugar de copiar solo cuando el movimiento es `noexcept`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya escribes C++ moderno de un solo hilo con todas las herramientas. El siguiente gran tema es hacer varias cosas a la vez: hilos, y el tipo de error más difícil de encontrar, la data race.",
      },
    ],
    keyTakeaways: [
      "Excepciones para fallos graves que deben atravesar varias capas; lanza por valor y captura por `const&`.",
      "`std::optional` cuando «no hay resultado» es normal; `std::expected` cuando además importa el motivo.",
      "Garantía fuerte: prepara el cambio aparte y aplícalo al final con operaciones que no fallan.",
      "Destructores, movimientos y `swap` deberían ser `noexcept`.",
    ],
  },
];

export default lessons;
