import type { Lesson } from "../../types";

/**
 * Parte C del temario guiado de Fundamentos de programación: "Estructuras de datos".
 * Ver docs/curriculum/fundamentos-programacion.md y docs/LESSON_GUIDE.md.
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Estructuras de datos ─────────────────────────────
  {
    slug: "estructuras-datos-listas-y-arrays",
    title: "Listas y arrays: datos en fila",
    summary: "Cómo se guarda una lista en memoria, por qué leer por posición es instantáneo y por qué insertar al principio es lento.",
    skillId: "estructuras-datos",
    level: "principiante",
    minutes: 7,
    module: "Estructuras de datos",
    objective: "decir qué operaciones de una lista son rápidas y cuáles lentas, y elegir una lista cuando el orden y la posición importan.",
    blocks: [
      {
        type: "p",
        text: "Una app de música guarda la lista de canciones de tu playlist. Saltar a la canción 40 es instantáneo. Pero si la app agregara cada canción nueva al **principio** de una lista enorme, empezaría a trabarse. ¿Por qué una operación es inmediata y la otra no, si las dos son «una línea»?",
      },
      {
        type: "term",
        term: "Estructura de datos",
        definition: "una forma de organizar datos en la memoria para que ciertas operaciones sean rápidas. Elegir bien la estructura suele importar más que optimizar el código.",
      },
      {
        type: "term",
        term: "Array",
        definition: "una fila de casilleros contiguos en la memoria, numerados desde 0. En Python, la `list` funciona así por dentro; otros lenguajes lo llaman array o vector.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una fila de butacas numeradas en un teatro. Si te dicen «butaca 40», vas directo sin mirar las otras 39. Pero si alguien quiere sentarse en la butaca 0 y ya están todas ocupadas, todos tienen que correrse un lugar. Así funciona una lista.",
      },
      { type: "h2", text: "Qué es rápido y qué es lento" },
      {
        type: "code",
        lang: "python",
        code: `canciones = ["Intro", "Luna", "Río", "Sol"]

print(canciones[2])          # "Río": O(1), va directo a la posición
canciones.append("Final")    # O(1): agrega al final
ultima = canciones.pop()     # O(1): saca la del final

canciones.insert(0, "Nueva") # O(n): corre todas un lugar
print("Mar" in canciones)    # O(n): revisa una por una`,
        caption: "Al final y por posición: rápido. Al principio, en medio o buscando: recorre la lista.",
      },
      {
        type: "compare",
        caption: "Costo de las operaciones de una lista de Python",
        columns: ["Costo", "Por qué"],
        rows: [
          { label: "Leer o cambiar `lista[i]`", values: ["O(1)", "La posición se calcula directo"] },
          { label: "`append` y `pop()` al final", values: ["O(1)", "No hay que mover a nadie"] },
          { label: "`insert(0, x)`, `pop(0)`", values: ["O(n)", "Todos se corren un lugar"] },
          { label: "`x in lista`, `index(x)`", values: ["O(n)", "Hay que mirar uno por uno"] },
        ],
      },
      {
        type: "check",
        question: "Un sistema de turnos guarda las personas en espera en una lista y atiende siempre a la primera con `espera.pop(0)`. Con 100.000 personas en espera, se pone lento. ¿Por qué?",
        options: [
          "Porque las listas no admiten más de 100.000 elementos y Python empieza a guardarlas en disco.",
          "Porque `pop(0)` saca el primero y corre a todos los demás un lugar: O(n) en cada atención.",
          "Porque `pop` es lento con números de turno grandes y convendría guardar los turnos como texto.",
        ],
        answer: 1,
        explanation: "Sacar del principio obliga a mover a todos. Para atender en orden de llegada existe una estructura pensada para eso, la cola, que vas a ver en dos lecciones.",
      },
      { type: "h2", text: "Cuándo una lista es la elección correcta" },
      {
        type: "list",
        items: [
          "Cuando el **orden** importa: canciones de una playlist, pasos de una receta.",
          "Cuando accedes **por posición**: «el tercer resultado», «la última compra».",
          "Cuando vas a **recorrer todo**: sumar, filtrar, mostrar cada elemento.",
          "Cuando agregas y sacas **al final**.",
        ],
      },
      {
        type: "p",
        text: "Las listas de Python además permiten mezclar tipos y crecen solas. En lenguajes como Java o C, un array tiene tamaño fijo y un solo tipo; las listas que crecen se llaman `ArrayList` o `vector`. La idea de fondo, casilleros en fila, es la misma.",
      },
      {
        type: "try",
        prompt: "Tienes las temperaturas de cada día del año en una lista, en orden. Quieres la temperatura del día 200, el promedio anual y saber si algún día hizo exactamente 41 grados. ¿Cuánto cuesta cada cosa?",
        answer: "Día 200: `temps[199]`, O(1) (las posiciones empiezan en 0). Promedio: recorrer todo, O(n). ¿Hubo un día de 41 grados?: `41 in temps`, O(n). Con 365 elementos, todo es instantáneo; la lista es una gran elección porque el orden de los días importa.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar una lista para preguntar «¿ya vi este dato?» miles de veces, con `if x in lista` dentro de un bucle. Cada pregunta recorre la lista. Si lo único que importa es si un dato está o no, en la próxima lección vas a ver una estructura mucho más rápida.",
      },
      {
        type: "check",
        question: "¿Qué estructura usarías para el historial de compras de un cliente, que se muestra de la más vieja a la más nueva y al que se agrega cada compra nueva?",
        options: [
          "Una lista: el orden importa, se agrega al final y se recorre para mostrarla.",
          "Ninguna: hay que guardar cada compra en una variable distinta.",
          "Una lista donde cada compra nueva se inserta al principio con `insert(0, compra)`.",
        ],
        answer: 0,
        explanation: "Agregar al final con `append` es O(1) y mantiene el orden cronológico. Insertar al principio es O(n) en cada compra; si quieres mostrarlas al revés, recorre la lista con `reversed`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La lista es excelente para el orden y las posiciones, y mala para buscar. En la próxima lección vas a ver los diccionarios y los conjuntos: estructuras que encuentran un dato al instante, sin importar cuántos haya.",
      },
    ],
    keyTakeaways: [
      "Una lista guarda datos en fila, en casilleros numerados desde 0.",
      "Leer por posición y agregar o sacar al final es O(1).",
      "Insertar o sacar al principio, y buscar un valor, es O(n).",
      "Elige una lista cuando el orden y la posición importan y recorres todo.",
    ],
  },
  {
    slug: "estructuras-datos-diccionarios-y-conjuntos",
    title: "Diccionarios y conjuntos: encontrar al instante",
    summary: "Cómo los diccionarios y conjuntos encuentran un dato en O(1) promedio, y cómo usarlos para buscar, contar, agrupar y quitar duplicados.",
    skillId: "estructuras-datos",
    level: "principiante",
    minutes: 8,
    module: "Estructuras de datos",
    objective: "usar un diccionario para buscar, contar y agrupar por clave, y un conjunto para saber si algo ya apareció.",
    blocks: [
      {
        type: "p",
        text: "Una tienda tiene 200.000 productos. Cada vez que alguien escanea un código de barras, el sistema tiene que encontrar el precio. Si recorriera la lista de productos de a uno, la fila de la caja no avanzaría nunca. Necesitas ir directo al producto, como si supieras su posición.",
      },
      {
        type: "term",
        term: "Diccionario (hash map)",
        definition: "una estructura que guarda pares clave → valor, como código → precio. Encuentra el valor de una clave en O(1) promedio. En Python es `dict`; en otros lenguajes, `Map` o `HashMap`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un guardarropas. Dejas tu abrigo y te dan la ficha 47. Al volver, el encargado no revisa todos los abrigos: va directo a la percha 47. La ficha es la clave y el abrigo, el valor. La analogía se rompe en un detalle: el diccionario calcula el lugar a partir de la clave, sin que nadie te dé una ficha.",
      },
      { type: "h2", text: "Cómo se usa un diccionario" },
      {
        type: "code",
        lang: "python",
        code: `precios = {"779123": 1500, "779456": 3200}

precios["779789"] = 980          # agregar o cambiar: O(1)
print(precios["779456"])         # buscar por clave: O(1) → 3200
print("779000" in precios)       # ¿existe la clave?: O(1) → False
print(precios.get("779000", 0))  # valor o 0 si no está → 0

for codigo, precio in precios.items():
    print(codigo, precio)        # recorrer todo: O(n)`,
        caption: "Desde Python 3.7, los diccionarios conservan el orden en que agregaste las claves.",
      },
      {
        type: "term",
        term: "Función hash",
        definition: "una cuenta que convierte una clave, como un texto, en un número que dice dónde guardar el valor. La misma clave siempre da el mismo número.",
      },
      {
        type: "p",
        text: "Por eso es rápido: el diccionario no busca, calcula. A partir de la clave sabe en qué casillero mirar. Se dice «O(1) en promedio» porque, rara vez, dos claves caen en el mismo casillero y hay que mirar un poco más. En la práctica, no lo notas.",
      },
      {
        type: "check",
        question: "Pides `precios[\"999\"]` y esa clave no existe. ¿Qué pasa?",
        options: [
          "Devuelve 0, que es el valor que Python usa para las claves que no existen en un diccionario.",
          "Lanza `KeyError`. Si la clave puede faltar, usa `precios.get(\"999\")` o pregunta antes con `in`.",
          "Devuelve el último precio cargado, porque el diccionario busca la clave más parecida que tiene.",
        ],
        answer: 1,
        explanation: "Leer con corchetes una clave que no existe es un error. `get` devuelve `None`, o el valor por defecto que le pases, sin romper el programa.",
      },
      { type: "h2", text: "Tres usos que vas a repetir siempre" },
      {
        type: "code",
        lang: "python",
        code: `ventas = ["mate", "termo", "mate", "yerba", "mate"]

# Contar
cuantas = {}
for producto in ventas:
    cuantas[producto] = cuantas.get(producto, 0) + 1
print(cuantas)  # {'mate': 3, 'termo': 1, 'yerba': 1}

# Agrupar: clientes por ciudad
por_ciudad = {}
for nombre, ciudad in [("Ana", "Lima"), ("Beto", "Quito"), ("Caro", "Lima")]:
    por_ciudad.setdefault(ciudad, []).append(nombre)
print(por_ciudad)  # {'Lima': ['Ana', 'Caro'], 'Quito': ['Beto']}`,
        caption: "Buscar, contar y agrupar por clave: los tres trabajos clásicos de un diccionario.",
      },
      {
        type: "p",
        text: "`setdefault(ciudad, [])` devuelve la lista de esa ciudad, creándola vacía si todavía no existe. Para contar, Python también trae `collections.Counter`, que hace lo mismo en una línea: `Counter(ventas)`.",
      },
      { type: "h2", text: "Conjuntos: solo importa si está o no" },
      {
        type: "term",
        term: "Conjunto (set)",
        definition: "una colección sin orden y sin repetidos, que responde «¿está este dato?» en O(1) promedio. Es como un diccionario con claves y sin valores.",
      },
      {
        type: "code",
        lang: "python",
        code: `emails = ["ana@mail.com", "beto@mail.com", "ana@mail.com"]
unicos = set(emails)               # quita duplicados
print(len(unicos))                 # 2

vistos = set()
for email in emails:
    if email in vistos:            # O(1), no recorre nada
        print("Repetido:", email)
    vistos.add(email)`,
        caption: "Para preguntar «¿ya lo vi?» muchas veces, un conjunto es mucho más rápido que una lista.",
      },
      {
        type: "compare",
        caption: "Lista, diccionario o conjunto",
        columns: ["Lista", "Diccionario", "Conjunto"],
        rows: [
          { label: "Guarda", values: ["Valores en orden", "Pares clave → valor", "Valores únicos"] },
          { label: "Buscar", values: ["O(n)", "O(1) por clave", "O(1)"] },
          { label: "Úsalo para", values: ["Orden y posiciones", "Buscar, contar, agrupar", "Pertenencia y duplicados"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las claves de un diccionario y los elementos de un conjunto tienen que ser valores que no cambian, como textos, números o tuplas. Una lista no puede ser clave: Python responde `TypeError: unhashable type: 'list'`.",
      },
      {
        type: "check",
        question: "Recibes 50.000 pedidos y necesitas saber, para cada uno, si el cliente ya compró antes. Tienes los ids de clientes anteriores en una lista. ¿Qué cambio haces?",
        options: [
          "Ninguno: `if id in lista` es una sola línea y Python ya la resuelve de la forma más rápida posible.",
          "Convertir la lista de ids en un conjunto una vez, antes del bucle, para que cada pregunta sea O(1).",
          "Ordenar la lista en cada vuelta del bucle, así `in` encuentra el id más rápido en cada pedido.",
        ],
        answer: 1,
        explanation: "Con una lista, cada pregunta recorre todos los ids: O(n) por pedido. Con un conjunto, cada pregunta es O(1) y el total pasa de cuadrático a lineal.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora, el orden de los datos lo decidías tú. En la próxima lección vas a ver dos estructuras donde lo importante es **en qué orden se atienden** los elementos: las pilas y las colas.",
      },
    ],
    keyTakeaways: [
      "Un diccionario guarda pares clave → valor y encuentra una clave en O(1) promedio.",
      "Úsalo para buscar por identificador, contar y agrupar; lee con `get` si la clave puede faltar.",
      "Un conjunto guarda valores únicos y responde «¿está?» en O(1): ideal para duplicados.",
      "Si haces `x in lista` dentro de un bucle, casi siempre quieres un conjunto o un diccionario.",
    ],
  },
  {
    slug: "estructuras-datos-pilas-y-colas",
    title: "Pilas y colas: en qué orden se atiende",
    summary: "La pila atiende primero lo último que llegó y la cola, lo primero. Cuándo usar cada una y cómo implementarlas bien en Python.",
    skillId: "estructuras-datos",
    level: "principiante",
    minutes: 8,
    module: "Estructuras de datos",
    objective: "elegir entre una pila (último en entrar, primero en salir) y una cola (primero en entrar, primero en salir) para un caso concreto.",
    blocks: [
      {
        type: "p",
        text: "Tu editor de texto tiene el botón «deshacer». Cada vez que lo aprietas, se deshace **el último** cambio, no el primero que hiciste hace una hora. En cambio, una impresora compartida imprime los documentos en el orden en que llegaron. Las dos guardan una lista de cosas pendientes, pero las atienden en orden opuesto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una pila de platos: el último que pones arriba es el primero que sacas. Y piensa en la fila del banco: el primero que llegó es el primero que atienden. Esas dos imágenes son, literalmente, una pila y una cola.",
      },
      {
        type: "term",
        term: "Pila (stack)",
        definition: "una colección donde solo agregas y sacas por arriba: el último en entrar es el primero en salir. En inglés se abrevia LIFO.",
      },
      {
        type: "term",
        term: "Cola (queue)",
        definition: "una colección donde se agrega por el final y se saca por el principio: el primero en entrar es el primero en salir. En inglés se abrevia FIFO.",
      },
      {
        type: "compare",
        caption: "Pila y cola, lado a lado",
        columns: ["Pila", "Cola"],
        rows: [
          { label: "Sale primero", values: ["Lo último que entró", "Lo primero que entró"] },
          { label: "En la vida real", values: ["Platos, deshacer, historial del navegador", "Fila del banco, impresora, pedidos"] },
          { label: "En Python", values: ["`list` con `append` y `pop()`", "`collections.deque` con `append` y `popleft()`"] },
        ],
      },
      { type: "h2", text: "La pila: deshacer y volver atrás" },
      {
        type: "code",
        lang: "python",
        code: `cambios = []                  # una lista sirve como pila
cambios.append("escribir 'Hola'")
cambios.append("poner negrita")
cambios.append("borrar línea")

ultimo = cambios.pop()        # O(1): saca el de arriba
print("Deshago:", ultimo)     # Deshago: borrar línea`,
        caption: "Agregar y sacar por el final de una lista es O(1): una pila perfecta.",
      },
      {
        type: "p",
        text: "Las pilas aparecen en más lugares de los que crees. El botón «atrás» del navegador es una pila de páginas. Y la pila de llamadas que viste en recursión es exactamente esto: cada función en curso queda apilada hasta que termina la de arriba.",
      },
      {
        type: "check",
        question: "Visitas las páginas Inicio → Productos → Mate → Carrito. Aprietas «atrás» dos veces. ¿Dónde quedas?",
        options: [
          "En Inicio, porque «atrás» vuelve a la primera página que visitaste.",
          "En Productos: «atrás» saca primero Carrito y después Mate.",
          "En Mate, la página que visitaste justo antes del Carrito.",
        ],
        answer: 1,
        explanation: "El historial funciona como pila: lo último que entró (Carrito) sale primero, después Mate. Quedas en Productos.",
      },
      { type: "h2", text: "La cola: atender en orden de llegada" },
      {
        type: "p",
        text: "Para una cola, la lista de Python no sirve bien: sacar del principio con `pop(0)` corre a todos los demás y cuesta O(n). Python trae `deque`, una estructura que agrega y saca por los dos extremos en O(1).",
      },
      {
        type: "code",
        lang: "python",
        code: `from collections import deque

pedidos = deque()
pedidos.append("pedido 101")     # llega al final
pedidos.append("pedido 102")
pedidos.append("pedido 103")

siguiente = pedidos.popleft()    # O(1): sale el primero
print("Preparo:", siguiente)     # Preparo: pedido 101`,
        caption: "`deque` (se pronuncia «dek») está hecha para colas: `popleft` no corre a nadie.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar `lista.pop(0)` como cola. Con pocos elementos no se nota; con cientos de miles, cada atención recorre la lista entera. Lo mismo pasa en JavaScript con `shift()`. Usa una estructura pensada para colas.",
      },
      {
        type: "try",
        prompt: "Para cada caso, ¿pila o cola? 1) Los mensajes de un chat de soporte, que se responden en orden de llegada. 2) Revisar si los paréntesis de `((2 + 3) * 4)` están bien cerrados. 3) Las canciones que agregas a «reproducir a continuación».",
        answer: "1) Cola: el primero que escribió es el primero que atienden. 2) Pila: cada `)` tiene que cerrar el `(` abierto más reciente; apilas cada apertura y la sacas al cerrar. 3) Depende de la app, pero normalmente cola: suenan en el orden en que las agregaste.",
      },
      {
        type: "check",
        question: "Un servidor recibe tareas pesadas, como generar facturas en PDF, y quiere procesarlas de forma justa. ¿Qué estructura usa?",
        options: [
          "Una pila, para atender primero la tarea más reciente, que es la que la persona está esperando ahora.",
          "Una cola, para atender las tareas en el orden en que llegaron y que ninguna espere para siempre.",
          "Un conjunto, para que no haya tareas repetidas y cada factura se genere una sola vez en el servidor.",
        ],
        answer: 1,
        explanation: "Con una pila, si siguen llegando tareas nuevas, las viejas podrían no atenderse nunca. Una cola garantiza el orden de llegada. Los sistemas de colas de mensajes que usan las empresas se basan en esta misma idea.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Listas, diccionarios, pilas y colas guardan datos «planos». Pero muchos datos reales tienen niveles: carpetas dentro de carpetas, categorías dentro de categorías. En la próxima lección vas a ver los árboles.",
      },
    ],
    keyTakeaways: [
      "Una pila saca primero lo último que entró: deshacer, historial, pila de llamadas.",
      "Una cola saca primero lo primero que entró: pedidos, impresoras, tareas en espera.",
      "En Python, una `list` con `append` y `pop()` es una buena pila.",
      "Para colas usa `collections.deque` con `popleft()`; `pop(0)` sobre una lista es O(n).",
    ],
  },
  {
    slug: "estructuras-datos-arboles",
    title: "Árboles: datos con jerarquía",
    summary: "Qué es un árbol, cómo reconocer datos con forma de árbol (carpetas, menús, comentarios) y cómo recorrerlo con recursión.",
    skillId: "estructuras-datos",
    level: "intermedio",
    minutes: 7,
    module: "Estructuras de datos",
    objective: "reconocer datos con forma de árbol y recorrer uno con una función recursiva.",
    blocks: [
      {
        type: "p",
        text: "Una tienda online organiza sus productos en categorías: «Hogar» tiene «Cocina» y «Baño»; «Cocina» tiene «Ollas» y «Cubiertos». Quieres mostrar el menú completo, con sangría según el nivel. Una lista plana no sirve: cada categoría puede tener otras adentro, sin un límite fijo.",
      },
      {
        type: "term",
        term: "Árbol",
        definition: "una estructura de datos con forma de jerarquía: cada elemento puede tener hijos, y cada uno tiene un solo padre, salvo el de arriba de todo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un árbol genealógico dado vuelta, o en el organigrama de una empresa: arriba la dirección, debajo las gerencias, debajo los equipos. Cada persona reporta a una sola jefa o jefe. La analogía con un árbol de verdad es al revés: en programación, la raíz se dibuja arriba.",
      },
      { type: "h2", text: "Las partes de un árbol" },
      {
        type: "term",
        term: "Nodo, raíz y hoja",
        definition: "cada elemento del árbol es un **nodo**. El de arriba de todo, sin padre, es la **raíz**. Los que no tienen hijos son **hojas**.",
      },
      {
        type: "diagram",
        caption: "«Hogar» es la raíz; «Ollas», «Cubiertos» y «Baño» son hojas.",
        layout: "nested",
        root: {
          label: "Hogar",
          sub: "raíz",
          highlight: true,
          children: [
            { label: "Cocina", children: [{ label: "Ollas", sub: "hoja" }, { label: "Cubiertos", sub: "hoja" }] },
            { label: "Baño", sub: "hoja" },
          ],
        },
      },
      {
        type: "list",
        items: [
          "Las carpetas de tu computadora.",
          "Los comentarios de un foro, con respuestas a respuestas.",
          "La estructura de una página web: secciones que contienen párrafos que contienen enlaces.",
          "Un menú con submenús.",
        ],
      },
      {
        type: "check",
        question: "¿Cuál de estos datos NO tiene forma de árbol?",
        options: [
          "Las carpetas y archivos de un disco.",
          "La lista de precios de un carrito.",
          "El organigrama de una empresa.",
        ],
        answer: 1,
        explanation: "Los precios de un carrito no tienen niveles: son una fila, una lista. Las carpetas y el organigrama tienen elementos que contienen a otros.",
      },
      { type: "h2", text: "Recorrer un árbol con recursión" },
      {
        type: "p",
        text: "En Python, un árbol se puede representar con diccionarios: cada nodo tiene su nombre y una lista de hijos, que a su vez son nodos. Como cada hijo es un árbol más chico, la recursión encaja perfecto.",
      },
      {
        type: "code",
        lang: "python",
        code: `menu = {"nombre": "Hogar", "hijos": [
    {"nombre": "Cocina", "hijos": [
        {"nombre": "Ollas", "hijos": []},
        {"nombre": "Cubiertos", "hijos": []},
    ]},
    {"nombre": "Baño", "hijos": []},
]}

def mostrar(nodo, nivel=0):
    print("  " * nivel + nodo["nombre"])
    for hijo in nodo["hijos"]:
        mostrar(hijo, nivel + 1)   # el mismo problema, un nivel más abajo

mostrar(menu)`,
        caption: "El caso base está implícito: una hoja no tiene hijos, así que el `for` no da vueltas.",
      },
      {
        type: "p",
        text: "`nivel=0` es un **valor por defecto**: si no pasas ese argumento, vale 0. Cada llamada muestra su nodo con dos espacios por nivel y luego le pide a cada hijo que haga lo mismo, un nivel más adentro. El resultado es el menú completo, con sangría.",
      },
      {
        type: "try",
        prompt: "Escribe `contar(nodo)`, que devuelva cuántos nodos tiene el árbol en total. Para el menú de arriba debería dar 5.",
        answer: "`def contar(nodo):` con `total = 1` (el propio nodo), luego `for hijo in nodo[\"hijos\"]: total += contar(hijo)` y `return total`. Es la misma forma que usarías para sumar el tamaño de una carpeta: lo propio, más lo de cada hijo.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Hay dos órdenes clásicos para recorrer: mostrar el nodo **antes** que sus hijos (como el menú) o **después** (como sumar tamaños, que necesitas el de los hijos primero). Pregúntate: ¿necesito la respuesta de los hijos para resolver este nodo?",
      },
      {
        type: "check",
        question: "Quieres calcular el tamaño total de una carpeta, que es su contenido más el de todas sus subcarpetas. ¿Cuándo calculas el total de cada carpeta?",
        options: [
          "Antes de mirar sus subcarpetas, para tener el total listo cuando entres en cada una.",
          "Después de calcular el de cada subcarpeta, porque lo necesitas para sumarlo.",
          "No importa el orden: la suma da lo mismo y puedes calcular cada carpeta cuando quieras.",
        ],
        answer: 1,
        explanation: "El total de una carpeta depende de los totales de sus hijos. Primero resuelves los hijos, después sumas. Es el recorrido «después».",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un árbol con una regla extra se vuelve una herramienta de búsqueda muy rápida. En la próxima lección vas a ver el árbol binario de búsqueda, la idea que está detrás de los índices de las bases de datos.",
      },
    ],
    keyTakeaways: [
      "Un árbol organiza datos en jerarquía: cada nodo tiene un solo padre, salvo la raíz.",
      "Carpetas, menús, comentarios anidados y páginas web tienen forma de árbol.",
      "Cada hijo es un árbol más chico, por eso los árboles se recorren con recursión.",
      "Si necesitas la respuesta de los hijos, procésalos antes que al nodo.",
    ],
  },
  {
    slug: "estructuras-datos-arboles-binarios-de-busqueda",
    title: "Árboles binarios de búsqueda",
    summary: "Un árbol con una regla simple, menores a la izquierda y mayores a la derecha, que busca en O(log n). Y por qué se vuelve lento si se desequilibra.",
    skillId: "estructuras-datos",
    level: "intermedio",
    minutes: 7,
    module: "Estructuras de datos",
    objective: "buscar un valor en un árbol binario de búsqueda y explicar por qué se vuelve lento si se desequilibra.",
    blocks: [
      {
        type: "p",
        text: "La búsqueda binaria es rapidísima, pero necesita una lista ordenada. Si cada día llegan miles de datos nuevos, mantener esa lista en orden es caro: insertar en medio corre a todos los demás. ¿Habrá una estructura que se mantenga ordenada y permita insertar sin correr a nadie?",
      },
      {
        type: "term",
        term: "Árbol binario",
        definition: "un árbol donde cada nodo tiene como máximo dos hijos: uno izquierdo y uno derecho.",
      },
      {
        type: "term",
        term: "Árbol binario de búsqueda (BST)",
        definition: "un árbol binario con una regla: en cada nodo, todo lo que está a la izquierda es menor y todo lo que está a la derecha es mayor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un juego de «más alto o más bajo» ya armado. En cada nodo te preguntas: ¿lo que busco es menor o mayor? Y bajas por un solo lado, olvidándote del otro. Es la búsqueda binaria, pero guardada en forma de árbol.",
      },
      { type: "h2", text: "Buscar bajando por un solo camino" },
      {
        type: "diagram",
        caption: "Para buscar 6: 6 es menor que 8, voy a la izquierda; mayor que 3, voy a la derecha. Lo encontré en 3 pasos.",
        layout: "nested",
        root: {
          label: "8",
          children: [
            { label: "3", sub: "menores que 8", children: [{ label: "1" }, { label: "6", highlight: true }] },
            { label: "10", sub: "mayores que 8", children: [{ label: "14" }] },
          ],
        },
      },
      {
        type: "code",
        lang: "python",
        code: `def buscar(nodo, valor):
    while nodo is not None:
        if valor == nodo["valor"]:
            return True
        if valor < nodo["valor"]:
            nodo = nodo["izq"]    # todo lo menor está a la izquierda
        else:
            nodo = nodo["der"]    # todo lo mayor está a la derecha
    return False                  # bajé hasta el final y no estaba`,
        caption: "Cada nodo es un diccionario con `valor`, `izq` y `der`; un hijo que falta vale `None`.",
      },
      {
        type: "p",
        text: "En cada paso descartas un lado entero del árbol. Si el árbol está bien repartido, cada nivel tiene el doble de nodos que el anterior, y con un millón de valores alcanzan unos 20 niveles: O(log n). Insertar es igual: bajas hasta el lugar vacío donde le toca y lo cuelgas ahí.",
      },
      {
        type: "check",
        question: "En el árbol del diagrama, ¿qué camino sigues para buscar el 14?",
        options: [
          "8 → 3 → 6 → 14, bajando por la izquierda primero.",
          "8 → 10 → 14: 14 es mayor que 8, y mayor que 10.",
          "Recorres todos los nodos hasta encontrarlo.",
        ],
        answer: 1,
        explanation: "La regla te dice hacia qué lado ir en cada nodo. Nunca bajas por la izquierda de 8 porque ahí solo hay valores menores que 8.",
      },
      { type: "h2", text: "El problema: el árbol torcido" },
      {
        type: "term",
        term: "Árbol equilibrado",
        definition: "un árbol cuyos lados tienen más o menos la misma altura, de modo que ningún camino desde la raíz es mucho más largo que los demás.",
      },
      {
        type: "p",
        text: "Si insertas valores que ya vienen ordenados, por ejemplo 1, 2, 3, 4, 5, cada uno va a la derecha del anterior. El árbol queda como una escalera de un solo lado: una lista disfrazada. Buscar el 5 te obliga a pasar por todos: O(n).",
      },
      {
        type: "compare",
        caption: "El mismo conjunto de datos, dos formas de árbol",
        columns: ["Equilibrado", "Torcido"],
        rows: [
          { label: "Forma", values: ["Ramas parejas a los dos lados", "Todo hacia un lado, como una escalera"] },
          { label: "Buscar entre un millón", values: ["Unos 20 pasos", "Hasta un millón de pasos"] },
          { label: "Se produce cuando", values: ["Los datos llegan mezclados o el árbol se rebalancea", "Los datos llegan ya ordenados"] },
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Por eso en la práctica se usan árboles que se **rebalancean solos** al insertar, como los árboles rojo-negro o los árboles B. Los índices de las bases de datos como PostgreSQL o MySQL usan variantes del árbol B. No vas a programarlos, pero ahora sabes por qué un índice acelera tanto una búsqueda.",
      },
      {
        type: "try",
        prompt: "Inserta a mano, en este orden, los valores 5, 3, 8, 1, 4 en un árbol binario de búsqueda vacío. ¿Cómo queda? ¿Y si los insertas en orden 1, 3, 4, 5, 8?",
        answer: "En el primer orden: 5 es la raíz; 3 a su izquierda y 8 a su derecha; 1 a la izquierda de 3 y 4 a la derecha de 3. Queda equilibrado, con 3 niveles. En el segundo orden, cada valor va a la derecha del anterior: 1 → 3 → 4 → 5 → 8, cinco niveles en fila. Mismos datos, árbol torcido.",
      },
      {
        type: "check",
        question: "Un sistema guarda pedidos en un árbol binario de búsqueda simple, usando como clave el número de pedido, que siempre aumenta: 1001, 1002, 1003… ¿Qué va a pasar con el tiempo?",
        options: [
          "Nada: los árboles siempre buscan en O(log n), sin importar en qué orden lleguen las claves que vas guardando.",
          "El árbol se tuerce hacia la derecha y buscar pasa a ser O(n); hace falta un árbol que se rebalancee o un índice de base de datos.",
          "El árbol se llena después de unos miles de pedidos y deja de aceptar claves nuevas hasta que lo vacías.",
        ],
        answer: 1,
        explanation: "Claves crecientes son el peor caso de un árbol de búsqueda simple. Las estructuras autoequilibradas existen justamente para esto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En un árbol, cada nodo tiene un solo padre. Pero en una red social, una persona tiene muchos amigos, y esos amigos tienen amigos en común. Para eso hay una estructura más general: el grafo.",
      },
    ],
    keyTakeaways: [
      "En un árbol binario de búsqueda, a la izquierda va lo menor y a la derecha lo mayor.",
      "Buscar e insertar bajan por un solo camino: O(log n) si el árbol está equilibrado.",
      "Insertar datos ya ordenados tuerce el árbol y lo vuelve O(n).",
      "En la práctica se usan árboles que se rebalancean solos, como los árboles B de las bases de datos.",
    ],
  },
  {
    slug: "estructuras-datos-grafos",
    title: "Grafos: redes de relaciones",
    summary: "Qué es un grafo, cómo representarlo con una lista de adyacencia y cómo distinguir grafos dirigidos, ponderados y con ciclos.",
    skillId: "estructuras-datos",
    level: "intermedio",
    minutes: 7,
    module: "Estructuras de datos",
    objective: "representar un grafo con una lista de adyacencia y decir si es dirigido, ponderado o tiene ciclos.",
    blocks: [
      {
        type: "p",
        text: "Una red social quiere sugerir «personas que quizás conozcas». Ana es amiga de Beto y de Carla; Beto y Carla son amigos de Dani. No hay jerarquía ni un «de arriba de todo»: cada persona puede estar conectada con cualquier otra. Ni una lista ni un árbol sirven para esto.",
      },
      {
        type: "term",
        term: "Grafo",
        definition: "un conjunto de elementos, llamados **nodos**, unidos por conexiones, llamadas **aristas**. Cualquier nodo puede conectarse con cualquier otro.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el mapa del subte o del metro de tu ciudad. Las estaciones son nodos y los tramos entre estaciones son aristas. Puedes ir de una estación a otra por distintos caminos, y algunos caminos vuelven al punto de partida.",
      },
      { type: "h2", text: "Tres preguntas para describir un grafo" },
      {
        type: "compare",
        caption: "Las características que cambian cómo trabajas con un grafo",
        columns: ["Qué significa", "Ejemplo"],
        rows: [
          { label: "¿Dirigido?", values: ["Las aristas tienen sentido: de A hacia B", "«Ana sigue a Beto» no implica lo contrario"] },
          { label: "¿Ponderado?", values: ["Cada arista tiene un peso: distancia, tiempo, costo", "Rutas entre ciudades con kilómetros"] },
          { label: "¿Tiene ciclos?", values: ["Puedes salir de un nodo y volver a él", "A → B → C → A"] },
        ],
      },
      {
        type: "check",
        question: "En una app de mapas, algunas calles son de una sola mano y cada tramo tiene un tiempo de viaje. ¿Qué tipo de grafo es?",
        options: [
          "No dirigido y sin pesos, porque por cualquier calle se puede llegar a cualquier esquina.",
          "Dirigido (por las calles de una mano) y ponderado (por los tiempos).",
          "Un árbol, porque las calles se ramifican desde el centro hacia los barrios.",
        ],
        answer: 1,
        explanation: "Una calle de una mano solo se recorre en un sentido: arista dirigida. El tiempo de cada tramo es un peso. Y las calles forman ciclos, así que tampoco es un árbol.",
      },
      { type: "h2", text: "Cómo se guarda un grafo en código" },
      {
        type: "term",
        term: "Lista de adyacencia",
        definition: "una forma de guardar un grafo: un diccionario donde cada nodo apunta a la lista de sus vecinos, los nodos con los que está conectado.",
      },
      {
        type: "code",
        lang: "python",
        code: `amigos = {
    "ana":   ["beto", "carla"],
    "beto":  ["ana", "dani"],
    "carla": ["ana", "dani"],
    "dani":  ["beto", "carla"],
}

print(amigos["dani"])            # vecinos de Dani: O(1)
print("carla" in amigos["ana"])  # ¿son amigas? recorre los vecinos de Ana`,
        caption: "Como la amistad va en los dos sentidos, cada arista aparece dos veces.",
      },
      {
        type: "p",
        text: "Usa un diccionario por la misma razón que viste antes: encontrar los vecinos de un nodo es inmediato. En un grafo dirigido, cada arista se anota una sola vez, en el nodo de origen. Si es ponderado, cada vecino va con su peso, por ejemplo `(\"dani\", 12)`.",
      },
      {
        type: "diagram",
        caption: "El grafo de amistades de arriba: hay un ciclo Ana → Beto → Dani → Carla → Ana.",
        layout: "nested",
        root: {
          label: "Red de amistades",
          children: [
            { label: "Ana", sub: "amiga de Beto y Carla", highlight: true },
            { label: "Beto", sub: "amigo de Ana y Dani" },
            { label: "Carla", sub: "amiga de Ana y Dani" },
            { label: "Dani", sub: "amigo de Beto y Carla" },
          ],
        },
      },
      {
        type: "try",
        prompt: "Escribe la lista de adyacencia de este grafo dirigido de dependencias entre tareas: «instalar» va antes de «compilar», «compilar» antes de «probar», y «compilar» antes de «publicar».",
        answer: "`{\"instalar\": [\"compilar\"], \"compilar\": [\"probar\", \"publicar\"], \"probar\": [], \"publicar\": []}`. Cada arista se anota una vez, desde la tarea que va antes. Los nodos sin dependientes llevan una lista vacía.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Un grafo dirigido sin ciclos se llama **DAG** y aparece muchísimo en el trabajo: las dependencias de un proyecto, los pasos de un pipeline de despliegue, las materias correlativas de una carrera. Si hubiera un ciclo, nada podría empezar.",
      },
      {
        type: "check",
        question: "¿Cuál de estos problemas es, en el fondo, un grafo?",
        options: [
          "Calcular el promedio de notas de un curso, sumando todas y dividiendo por la cantidad.",
          "Saber en qué orden instalar paquetes que dependen unos de otros.",
          "Ordenar productos por precio, del más barato al más caro.",
        ],
        answer: 1,
        explanation: "Las dependencias son relaciones entre elementos: «A necesita a B». Eso es un grafo dirigido. Los otros dos son operaciones sobre una lista.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes guardar un grafo. Pronto vas a recorrerlo para responder preguntas como «¿cuál es el camino más corto?». Antes, una última estructura: la que atiende siempre primero lo más urgente.",
      },
    ],
    keyTakeaways: [
      "Un grafo son nodos unidos por aristas, sin jerarquía: cualquiera puede conectarse con cualquiera.",
      "Puede ser dirigido, ponderado y tener ciclos; esas tres preguntas lo describen.",
      "La lista de adyacencia, un diccionario de nodo → vecinos, es la forma más común de guardarlo.",
      "Las dependencias entre tareas forman un grafo dirigido sin ciclos (DAG).",
    ],
  },
  {
    slug: "estructuras-datos-heaps-y-colas-de-prioridad",
    title: "Heaps: lo más urgente primero",
    summary: "Cómo atender siempre el elemento más urgente sin ordenar todo cada vez, con una cola de prioridad y el módulo heapq de Python.",
    skillId: "estructuras-datos",
    level: "intermedio",
    minutes: 7,
    module: "Estructuras de datos",
    objective: "usar una cola de prioridad con `heapq` para atender siempre el elemento más urgente y obtener los k mayores de una lista.",
    blocks: [
      {
        type: "p",
        text: "En la guardia de un hospital no se atiende por orden de llegada: primero pasa quien está más grave, aunque haya llegado último. Un sistema de soporte técnico hace lo mismo con los tickets urgentes. Una cola común no sirve, y ordenar toda la lista cada vez que llega alguien es caro.",
      },
      {
        type: "term",
        term: "Cola de prioridad",
        definition: "una colección donde cada elemento tiene una prioridad y siempre sale primero el de mayor urgencia, sin importar cuándo llegó.",
      },
      {
        type: "term",
        term: "Heap (montículo)",
        definition: "la estructura que se usa para hacer colas de prioridad: un árbol que mantiene siempre arriba el elemento más chico (o el más grande), sin ordenar todo lo demás.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la guardia del hospital: el médico de triage no ordena a todos los pacientes del más grave al más leve. Solo se asegura de saber quién es el más grave **ahora**. Cuando ese pasa, vuelve a mirar quién quedó primero. El heap hace exactamente ese trabajo mínimo.",
      },
      { type: "h2", text: "Por qué no ordenar todo" },
      {
        type: "compare",
        caption: "Atender al más urgente: tres formas",
        columns: ["Agregar uno", "Sacar el más urgente"],
        rows: [
          { label: "Lista desordenada", values: ["O(1)", "O(n): hay que buscarlo"] },
          { label: "Lista ordenada", values: ["O(n): hay que meterlo en su lugar", "O(1)"] },
          { label: "Heap", values: ["O(log n)", "O(log n)"] },
        ],
      },
      {
        type: "p",
        text: "El heap no gana en una operación sola, pero es el único que hace las dos cosas rápido. Cuando entran y salen elementos todo el tiempo, como en una guardia o un sistema de tareas, esa combinación es la que importa.",
      },
      {
        type: "check",
        question: "¿Qué garantiza un heap de mínimos?",
        options: [
          "Que todos sus elementos están ordenados de menor a mayor, como en una lista con `sort()`.",
          "Que el elemento más chico está siempre primero, aunque el resto no esté ordenado.",
          "Que no hay elementos repetidos, porque cada valor se guarda una sola vez.",
        ],
        answer: 1,
        explanation: "Solo garantiza quién está arriba. Por eso es más barato que ordenar todo: hace el trabajo justo para saber cuál sale primero.",
      },
      { type: "h2", text: "heapq: la cola de prioridad de Python" },
      {
        type: "code",
        lang: "python",
        code: `import heapq

tickets = []   # una lista común que heapq mantiene como heap
heapq.heappush(tickets, (3, "No carga una foto"))
heapq.heappush(tickets, (1, "Se cayó el pago"))     # 1 = más urgente
heapq.heappush(tickets, (2, "Error al iniciar sesión"))

while tickets:
    prioridad, problema = heapq.heappop(tickets)    # O(log n)
    print(prioridad, problema)
# 1 Se cayó el pago
# 2 Error al iniciar sesión
# 3 No carga una foto`,
        caption: "Cada ticket es una tupla (prioridad, descripción); heapq compara primero la prioridad.",
      },
      {
        type: "p",
        text: "Una **tupla** es una agrupación fija de valores entre paréntesis, como `(1, \"Se cayó el pago\")`. `heapq` las compara por el primer valor; si empatan, por el segundo. Como `heapq` es un heap de mínimos, el número más bajo sale primero: por eso 1 significa «más urgente».",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: esperar que la lista del heap esté ordenada al imprimirla. `print(tickets)` muestra un orden extraño, porque el heap solo garantiza que el primero es el menor. Para sacar en orden, usa `heappop` una y otra vez.",
      },
      { type: "h2", text: "Otro uso clásico: los k mejores" },
      {
        type: "p",
        text: "«Los 10 productos más vendidos entre un millón» es un pedido muy común. Ordenar el millón para quedarte con 10 es desperdiciar trabajo. `heapq.nlargest` y `heapq.nsmallest` usan un heap chico y lo resuelven mucho más rápido.",
      },
      {
        type: "code",
        lang: "python",
        code: `import heapq

ventas = {"mate": 940, "termo": 310, "yerba": 1200, "bombilla": 560}
top_2 = heapq.nlargest(2, ventas, key=ventas.get)
print(top_2)  # ['yerba', 'mate']`,
        caption: "`key=ventas.get` le dice que compare cada producto por su cantidad de ventas.",
      },
      {
        type: "try",
        prompt: "Un sistema de envíos tiene que despachar siempre el paquete cuya fecha límite está más cerca. Llegan paquetes nuevos todo el día. ¿Qué guardarías en el heap y qué saldría primero?",
        answer: "Tuplas `(fecha_limite, id_paquete)`. Como `heapq` saca primero el menor, sale el paquete con la fecha límite más próxima. Cada paquete nuevo entra con `heappush` en O(log n), sin reordenar todo.",
      },
      {
        type: "check",
        question: "Un juego online muestra los 5 mejores puntajes entre 2 millones de jugadores. ¿Qué es más eficiente?",
        options: [
          "Ordenar los 2 millones con `sorted` y tomar los primeros 5 de la lista ordenada.",
          "Usar `heapq.nlargest(5, puntajes)`, que no necesita ordenar todo.",
          "Comparar cada puntaje con todos los demás para contar cuántos lo superan.",
        ],
        answer: 1,
        explanation: "`nlargest` mantiene un heap de solo 5 elementos mientras recorre los datos. Ordenar todo hace mucho trabajo que después descartas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conoces las estructuras de datos que se usan todos los días. En el próximo módulo las vas a combinar: con colas y grafos vas a encontrar caminos, y con diccionarios vas a evitar repetir cálculos.",
      },
    ],
    keyTakeaways: [
      "Una cola de prioridad saca siempre primero el elemento más urgente.",
      "Un heap mantiene arriba el menor (o el mayor) y agrega o saca en O(log n), sin ordenar todo.",
      "En Python, `heapq` es un heap de mínimos: usa tuplas (prioridad, dato) y el número menor sale primero.",
      "Para los k mayores o menores, `heapq.nlargest` y `nsmallest` evitan ordenar toda la lista.",
    ],
  },
];

export default lessons;
