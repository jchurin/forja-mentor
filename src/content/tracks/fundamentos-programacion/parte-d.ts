import type { Lesson } from "../../types";

/**
 * Parte D del temario guiado de Fundamentos de programación: "Algoritmos para problemas reales" y "En un equipo real".
 * Ver docs/curriculum/fundamentos-programacion.md y docs/LESSON_GUIDE.md.
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Algoritmos para problemas reales ─────────────────────────────
  {
    slug: "algoritmos-recorridos-bfs-y-dfs",
    title: "Recorrer un grafo: BFS y DFS",
    summary: "Las dos formas básicas de recorrer un grafo: por niveles (BFS) o hasta el fondo (DFS). Cómo encontrar el camino con menos saltos y no quedar en un ciclo.",
    skillId: "algoritmos",
    level: "intermedio",
    minutes: 9,
    module: "Algoritmos para problemas reales",
    objective: "elegir entre BFS y DFS, encontrar el camino con menos saltos y reconocer problemas reales que son grafos.",
    blocks: [
      {
        type: "p",
        text: "LinkedIn te dice que alguien es «contacto de 2.º grado»: no lo conoces, pero conoces a alguien que sí. Para saberlo, el sistema parte de ti, mira tus contactos, después los contactos de tus contactos, y así. Necesita una forma ordenada de recorrer el grafo sin perderse ni dar vueltas en círculo.",
      },
      {
        type: "term",
        term: "BFS (búsqueda en anchura)",
        definition: "recorrer un grafo por niveles: primero todos los vecinos directos, después los vecinos de esos, y así. Usa una cola.",
      },
      {
        type: "term",
        term: "DFS (búsqueda en profundidad)",
        definition: "recorrer un grafo yendo por un camino hasta el final antes de volver y probar otro. Usa una pila o recursión.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una piedra que cae en un estanque: las ondas se expanden en círculos, primero cerca y después lejos. Eso es BFS. Ahora piensa en recorrer un laberinto con la mano en la pared: avanzas por un pasillo hasta que no hay salida y recién ahí retrocedes. Eso es DFS.",
      },
      { type: "h2", text: "BFS: el camino con menos saltos" },
      {
        type: "p",
        text: "Como BFS avanza por niveles, la primera vez que llega a un nodo lo hace por el camino más corto en cantidad de saltos. Por eso es la herramienta para «grado de contacto», «menos transbordos» o «menos clics».",
      },
      {
        type: "code",
        lang: "python",
        code: `from collections import deque

def saltos(grafo, origen, destino):
    visitados = {origen}
    cola = deque([(origen, 0)])
    while cola:
        nodo, distancia = cola.popleft()
        if nodo == destino:
            return distancia
        for vecino in grafo[nodo]:
            if vecino not in visitados:
                visitados.add(vecino)      # marcar al encolar
                cola.append((vecino, distancia + 1))
    return None                            # no hay camino`,
        caption: "Una cola para avanzar por niveles y un conjunto para no visitar dos veces el mismo nodo.",
      },
      {
        type: "p",
        text: "Cada elemento de la cola guarda un nodo y a cuántos saltos está del origen. Al sacar uno, si es el destino, ya tienes la respuesta. Si no, encolas sus vecinos nuevos con un salto más. Cada nodo y cada arista se miran una vez: O(nodos + aristas).",
      },
      {
        type: "check",
        question: "¿Qué pasa si quitas el conjunto `visitados` y el grafo tiene un ciclo, como Ana → Beto → Ana?",
        options: [
          "Nada: BFS igual termina, porque la cola se vacía sola después de visitar a todas las personas.",
          "El recorrido vuelve una y otra vez a los mismos nodos; si el destino no existe, no termina nunca.",
          "Encuentra el camino más rápido, porque al no descartar nodos prueba todas las rutas posibles.",
        ],
        answer: 1,
        explanation: "Sin recordar dónde estuviste, un ciclo te hace dar vueltas para siempre. Con `visitados`, cada nodo entra a la cola una sola vez.",
      },
      { type: "h2", text: "DFS: llegar hasta el fondo" },
      {
        type: "code",
        lang: "python",
        code: `def alcanzables(grafo, nodo, visitados=None):
    if visitados is None:
        visitados = set()
    visitados.add(nodo)
    for vecino in grafo[nodo]:
        if vecino not in visitados:
            alcanzables(grafo, vecino, visitados)  # baja hasta el fondo
    return visitados`,
        caption: "La recursión hace de pila: cada llamada sigue un camino hasta que no hay más nodos nuevos.",
      },
      {
        type: "p",
        text: "DFS no da el camino más corto, pero es natural para preguntas de «¿se puede llegar?», «¿hay un ciclo?» o «¿qué depende de qué?». Ojo: en grafos muy profundos, la recursión puede chocar con el límite de llamadas; ahí se usa una pila explícita.",
      },
      {
        type: "compare",
        caption: "Cuándo usar cada recorrido",
        columns: ["BFS", "DFS"],
        rows: [
          { label: "Avanza", values: ["Por niveles", "Hasta el fondo de cada camino"] },
          { label: "Usa", values: ["Una cola", "Una pila o recursión"] },
          { label: "Ideal para", values: ["Camino con menos saltos, grados de contacto", "¿Hay camino?, detectar ciclos, dependencias"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Marca un nodo como visitado **cuando lo agregas** a la cola, no cuando lo sacas. Si esperas a sacarlo, el mismo nodo puede entrar muchas veces a la cola, desde distintos vecinos, y el recorrido hace trabajo de más.",
      },
      {
        type: "try",
        prompt: "Piensa qué recorrido usarías en cada caso: 1) El menor número de transbordos entre dos estaciones de metro. 2) Saber si instalar un paquete genera una dependencia circular. 3) Encontrar todas las páginas de un sitio a partir de la página de inicio.",
        answer: "1) BFS: menos transbordos es menos saltos. 2) DFS: seguir cada cadena de dependencias hasta el fondo y ver si vuelves a un nodo que está en el camino actual. 3) Cualquiera sirve, porque solo quieres visitar todo; BFS es común en rastreadores web para empezar por las páginas más cercanas al inicio.",
      },
      {
        type: "check",
        question: "Un mapa con tiempos de viaje distintos en cada tramo: ¿BFS te da la ruta más rápida?",
        options: [
          "Sí: BFS siempre da el camino más corto, y el que tiene menos tramos es también el más rápido.",
          "No: BFS minimiza la cantidad de tramos, no el tiempo. Con pesos se usa otro algoritmo, como Dijkstra.",
          "Sí, si usas DFS en lugar de BFS, porque DFS explora cada camino completo hasta el final.",
        ],
        answer: 1,
        explanation: "Dos tramos rápidos pueden tardar menos que uno lento. Para pesos existe el algoritmo de Dijkstra, que también usa una cola de prioridad: la estructura que viste en la lección de heaps.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Algunos algoritmos recursivos repiten el mismo cálculo miles de veces. En la próxima lección vas a ver cómo un diccionario puede convertir un programa que tarda minutos en uno que responde al instante.",
      },
    ],
    keyTakeaways: [
      "BFS recorre por niveles con una cola y encuentra el camino con menos saltos.",
      "DFS va hasta el fondo con una pila o recursión; sirve para alcanzabilidad, ciclos y dependencias.",
      "Lleva siempre un conjunto de visitados, marcando cada nodo al agregarlo.",
      "Con pesos distintos en cada arista, BFS no alcanza: se usa Dijkstra.",
    ],
  },
  {
    slug: "algoritmos-memoizacion-y-programacion-dinamica",
    title: "Recordar resultados: memoización y programación dinámica",
    summary: "Cómo detectar cálculos que se repiten y evitarlos guardando resultados, con un diccionario o con functools.cache.",
    skillId: "algoritmos",
    level: "avanzado",
    minutes: 8,
    module: "Algoritmos para problemas reales",
    objective: "detectar cálculos repetidos y evitarlos guardando resultados con un diccionario o `functools.cache`.",
    blocks: [
      {
        type: "p",
        text: "Quieres saber de cuántas formas puedes subir una escalera de 40 escalones, si en cada paso subes uno o dos. La solución recursiva es elegante: las formas de llegar al escalón n son las de llegar al n−1 más las de llegar al n−2. La escribes, la ejecutas… y tarda tanto que parece colgada.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en alguien que te pregunta cuánto es 37 × 24. Lo calculas. Un minuto después te lo vuelve a preguntar, y otra vez, y otra. Lo sensato es anotarlo en un papel la primera vez y leerlo después. Eso es memoizar.",
      },
      { type: "h2", text: "El problema: el mismo cálculo, muchas veces" },
      {
        type: "code",
        lang: "python",
        code: `def formas(n):
    if n <= 1:
        return 1               # caso base: 0 o 1 escalón, una sola forma
    return formas(n - 1) + formas(n - 2)

print(formas(10))  # 89, al instante
# formas(40) tarda muchísimo: repite cálculos sin parar`,
        caption: "Correcta, pero cada llamada abre dos llamadas más.",
      },
      {
        type: "p",
        text: "Para calcular `formas(5)` necesitas `formas(4)` y `formas(3)`. Pero `formas(4)` también calcula `formas(3)`. Y cada una calcula `formas(2)` varias veces. La cantidad de llamadas casi se duplica con cada escalón: crece de forma exponencial.",
      },
      {
        type: "diagram",
        caption: "formas(3) se calcula dos veces, y formas(2) tres. Con 40 escalones, son cientos de millones de llamadas repetidas.",
        layout: "nested",
        root: {
          label: "formas(5)",
          children: [
            { label: "formas(4)", children: [{ label: "formas(3)", highlight: true }, { label: "formas(2)" }] },
            { label: "formas(3)", highlight: true, children: [{ label: "formas(2)" }, { label: "formas(1)" }] },
          ],
        },
      },
      {
        type: "check",
        question: "¿Por qué `formas(40)` es tan lenta si cada llamada hace solo una suma?",
        options: [
          "Porque sumar números grandes es lento, y a partir de 40 los resultados ya tienen muchísimos dígitos.",
          "Porque las mismas cuentas se repiten una cantidad enorme de veces: la cantidad de llamadas crece exponencialmente.",
          "Porque Python no permite recursión con números mayores a 30 y a partir de ahí la simula más despacio.",
        ],
        answer: 1,
        explanation: "Cada suma es instantánea; el problema es cuántas se hacen. Solo hay 40 resultados distintos, pero se recalculan cientos de millones de veces.",
      },
      { type: "h2", text: "La solución: anotar lo que ya calculaste" },
      {
        type: "term",
        term: "Memoización",
        definition: "guardar el resultado de una función para cada entrada la primera vez que se calcula, y devolverlo directo las siguientes veces.",
      },
      {
        type: "code",
        lang: "python",
        code: `from functools import cache

@cache                         # recuerda cada resultado ya calculado
def formas(n):
    if n <= 1:
        return 1
    return formas(n - 1) + formas(n - 2)

print(formas(40))  # 165580141, al instante`,
        caption: "Una línea: `@cache` guarda cada resultado en un diccionario interno.",
      },
      {
        type: "p",
        text: "`@cache` es un **decorador**: una línea encima de la función que le agrega un comportamiento. Ahora cada `formas(n)` se calcula una sola vez. Como hay 40 valores distintos, son unas 40 cuentas: la función pasó de exponencial a O(n).",
      },
      {
        type: "term",
        term: "Programación dinámica",
        definition: "resolver un problema grande combinando las soluciones de problemas más chicos que se repiten, calculando cada uno una sola vez.",
      },
      {
        type: "p",
        text: "La memoización es una forma de programación dinámica: de arriba hacia abajo. La otra forma es de abajo hacia arriba: llenar una tabla desde el caso más chico. Para la escalera, calculas el escalón 0, el 1, el 2, y así hasta el 40, usando siempre los dos anteriores. Sin recursión y sin límite de llamadas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Memoizar solo tiene sentido con funciones puras: misma entrada, misma salida. Si la función lee la hora, una base de datos o algo que cambia, `@cache` devolverá un resultado viejo. Y ojo con la memoria: guardar millones de resultados también ocupa espacio.",
      },
      {
        type: "try",
        prompt: "Tu API calcula el costo de envío según el código postal, y ese cálculo consulta tablas que casi nunca cambian. Recibes miles de pedidos por hora. ¿Memoizarías la función? ¿Qué riesgo hay?",
        answer: "Probablemente sí: muchos pedidos repiten códigos postales y te ahorras cálculos. El riesgo es que las tablas cambien y sigas devolviendo el costo viejo. En sistemas reales se usa una caché con vencimiento, que olvida los resultados después de un tiempo. Es la misma idea con fecha de caducidad.",
      },
      {
        type: "check",
        question: "¿A cuál de estas funciones le pondrías `@cache` sin miedo?",
        options: [
          "Una que devuelve los pedidos nuevos de la base de datos cada vez que la llamas.",
          "Una que calcula la distancia entre dos puntos a partir de sus coordenadas.",
          "Una que devuelve la cotización del dólar en este momento, consultando un servicio externo.",
        ],
        answer: 1,
        explanation: "La distancia depende solo de las coordenadas: es una función pura. Las otras dos devuelven cosas distintas con el tiempo, y la caché te daría datos viejos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes las herramientas de un buen programador. Lo que falta es lo que hace a un buen compañero de equipo: código que otros entienden, pruebas, rendimiento medido, seguridad y un proyecto que funcione fuera de tu computadora.",
      },
    ],
    keyTakeaways: [
      "Si una función recursiva repite los mismos cálculos, puede volverse exponencial.",
      "Memoizar es guardar cada resultado la primera vez y reutilizarlo; en Python, `@functools.cache`.",
      "Programación dinámica es combinar soluciones de subproblemas que se repiten, calculando cada uno una vez.",
      "Memoiza solo funciones puras: si el resultado cambia con el tiempo, la caché te da datos viejos.",
    ],
  },
  // ───────────────────────────── En un equipo real ─────────────────────────────
  {
    slug: "programacion-codigo-legible",
    title: "Código que otros pueden leer",
    summary: "Cómo escribir código que tu equipo entiende: nombres claros, funciones cortas, sugerencias de tipo y comentarios que explican el porqué.",
    skillId: "programacion",
    level: "intermedio",
    minutes: 7,
    module: "En un equipo real",
    objective: "mejorar un fragmento de código con mejores nombres, funciones cortas, sugerencias de tipo y comentarios que explican el porqué.",
    blocks: [
      {
        type: "p",
        text: "Te toca arreglar un bug en un código que escribió alguien que ya no está en la empresa. Ves `def calc(d, t, f):` y veinte líneas con variables llamadas `x`, `aux` y `tmp2`. Funciona, pero tardas una tarde en entender qué hace. El código se escribe una vez y se lee decenas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las instrucciones de un mueble para armar. Unas tienen dibujos claros y cada pieza con su nombre; otras son un diagrama confuso con letras sueltas. Las dos describen el mismo mueble, pero con una lo armas en media hora y con la otra en una tarde de bronca.",
      },
      { type: "h2", text: "Antes y después" },
      {
        type: "code",
        lang: "python",
        code: `# Antes
def calc(d, t, f):
    if t > 20000:
        return d * 0
    return d * f`,
        caption: "Funciona, pero ¿qué es d? ¿Qué es 20000? ¿Por qué se multiplica por 0?",
      },
      {
        type: "code",
        lang: "python",
        code: `UMBRAL_ENVIO_GRATIS = 20000

def costo_envio(distancia_km: float, total: float, tarifa_km: float) -> float:
    """Devuelve el costo de envío; es gratis desde UMBRAL_ENVIO_GRATIS."""
    if total > UMBRAL_ENVIO_GRATIS:
        return 0
    return distancia_km * tarifa_km`,
        caption: "Mismo comportamiento: ahora se entiende sin preguntarle a nadie.",
      },
      {
        type: "list",
        items: [
          "**Nombres que dicen qué guardan:** `distancia_km` en lugar de `d`.",
          "**Constantes con nombre** en lugar de números mágicos: `UMBRAL_ENVIO_GRATIS`.",
          "**Una sola tarea** por función y que quepa en la pantalla.",
          "**Una línea de documentación** que dice qué devuelve.",
        ],
      },
      {
        type: "term",
        term: "Número mágico",
        definition: "un número suelto en el código, como `20000`, sin nombre que explique qué significa. Si cambia, hay que buscarlo en todos lados.",
      },
      {
        type: "check",
        question: "Ves `if usuario[\"edad\"] >= 18 and usuario[\"pais\"] == \"AR\":` repetido en cinco archivos. ¿Qué mejora tiene más impacto?",
        options: [
          "Agregar un comentario arriba de cada uno que explique qué controla esa condición.",
          "Extraer una función `puede_comprar(usuario)` y usarla en los cinco lugares.",
          "Cambiar `>=` por `>` para que la condición sea más estricta y más fácil de leer.",
        ],
        answer: 1,
        explanation: "La regla tiene un nombre de negocio y vive en un solo lugar. Si mañana cambia la edad mínima, la cambias una vez.",
      },
      { type: "h2", text: "Sugerencias de tipo" },
      {
        type: "term",
        term: "Sugerencia de tipo (type hint)",
        definition: "una anotación como `total: float` o `-> float` que dice de qué tipo es cada dato. Python no la exige al ejecutar, pero herramientas como mypy o el editor la usan para avisarte errores.",
      },
      {
        type: "p",
        text: "Con sugerencias de tipo, el editor te avisa si llamas `costo_envio(\"10\", 5000, 2)` con un texto donde va un número, antes de ejecutar nada. Es lo más parecido que tiene Python al tipado estático de lenguajes como TypeScript o Java, y en equipos profesionales es la norma.",
      },
      { type: "h2", text: "Comentarios: el porqué, no el qué" },
      {
        type: "p",
        text: "Un comentario como `# suma 1 a i` repite lo que el código ya dice. Los comentarios útiles explican lo que el código **no** puede decir: por qué se tomó una decisión, qué limitación externa hay, qué no hay que tocar.",
      },
      {
        type: "try",
        prompt: "Mejora este comentario: `# multiplico por 1.21` sobre la línea `precio_final = precio * 1.21`.",
        answer: "Mejor sacar el número mágico y dejar el porqué: `IVA = 0.21` como constante, y `precio_final = precio * (1 + IVA)`. Si hace falta un comentario, que explique algo que el código no dice, por ejemplo `# Los precios del catálogo vienen sin IVA`.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "En los equipos no se discute el formato a mano: se usa un formateador automático, como Ruff o Black, que deja todo el código con el mismo estilo cada vez que guardas. Así las revisiones de código se dedican a la lógica, no a los espacios.",
      },
      {
        type: "check",
        question: "¿Cuál de estos comentarios aporta más?",
        options: [
          "`# recorro la lista de pedidos uno por uno y sumo el precio de cada uno al total`",
          "`# El proveedor de pagos rechaza más de 100 ítems por pedido, por eso partimos en lotes`",
          "`# variable total: acá se guarda la suma de los precios de todos los pedidos`",
        ],
        answer: 1,
        explanation: "Los otros dos repiten lo que el código ya muestra. El segundo explica una restricción externa que nadie adivinaría leyendo el código.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El código legible se entiende; el código probado se puede cambiar sin miedo. En la próxima lección vas a escribir pruebas automáticas, la red de seguridad de cualquier equipo.",
      },
    ],
    keyTakeaways: [
      "El código se lee muchas más veces de lo que se escribe: optimiza para quien lo lee.",
      "Usa nombres que digan qué guardan y constantes con nombre en lugar de números mágicos.",
      "Las sugerencias de tipo permiten que el editor y mypy detecten errores antes de ejecutar.",
      "Comenta el porqué de una decisión, no lo que el código ya dice.",
    ],
  },
  {
    slug: "programacion-pruebas-automaticas",
    title: "Pruebas automáticas",
    summary: "Cómo escribir pruebas con pytest que revisan tu código en segundos, qué casos probar y por qué los equipos las corren en cada cambio.",
    skillId: "programacion",
    level: "intermedio",
    minutes: 8,
    module: "En un equipo real",
    objective: "escribir pruebas con `pytest` que cubran un caso normal, uno vacío y uno extremo, y explicar por qué se corren en cada cambio.",
    blocks: [
      {
        type: "p",
        text: "Cambias la regla de envío gratis para una promoción. Para comprobar que nada se rompió, abres la app, armas un carrito, pruebas con un monto, después con otro… Media hora después, todo parece bien. Al día siguiente un compañero toca otra función y nadie vuelve a probar. El bug llega a los clientes.",
      },
      {
        type: "term",
        term: "Prueba automática (test)",
        definition: "un pequeño programa que llama a tu código con datos conocidos y comprueba que el resultado es el esperado. Se ejecuta en segundos, todas las veces que quieras.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la lista de control que un piloto revisa antes de despegar. No confía en su memoria ni en que «la última vez anduvo». Revisa lo mismo, en el mismo orden, cada vuelo. Las pruebas son esa lista para tu código, y la revisa una máquina.",
      },
      { type: "h2", text: "Tu primera prueba con pytest" },
      {
        type: "p",
        text: "`pytest` es la herramienta de pruebas más usada en Python. Busca archivos que empiecen con `test_` y ejecuta cada función que empiece con `test_`. Dentro, `assert` comprueba que algo es verdadero; si no lo es, la prueba falla y te muestra qué esperabas y qué obtuviste.",
      },
      {
        type: "code",
        lang: "python",
        code: `# test_envio.py
import pytest
from envio import costo_envio

def test_compra_normal_paga_envio():
    assert costo_envio(total=5000) == 3000

def test_justo_en_el_umbral_es_gratis():
    assert costo_envio(total=20000) == 0

def test_total_negativo_es_un_error():
    with pytest.raises(ValueError):
        costo_envio(total=-100)`,
        caption: "Cada prueba tiene un nombre que dice qué comportamiento comprueba.",
      },
      {
        type: "p",
        text: "Desde la terminal, escribes `pytest` y en segundos ves cuántas pasaron y cuáles fallaron. `pytest.raises` comprueba que el código lanza la excepción esperada: probar que algo falla bien también es parte del trabajo.",
      },
      {
        type: "check",
        question: "¿Por qué la segunda prueba usa exactamente 20.000?",
        options: [
          "Porque es un número redondo, fácil de leer en el test y de recordar cuando alguien lo revisa.",
          "Porque es el valor frontera: ahí se nota si el código usa `>` o `>=`, el error más probable.",
          "Porque pytest solo acepta números redondos en las comparaciones de `assert` con montos.",
        ],
        answer: 1,
        explanation: "Los bugs viven en los bordes. Una prueba con 50.000 pasaría con `>` y con `>=`; la de 20.000 distingue los dos casos.",
      },
      { type: "h2", text: "Qué probar" },
      {
        type: "list",
        items: [
          "**Un caso normal:** el uso de todos los días.",
          "**Un caso vacío o cero:** carrito vacío, lista sin elementos.",
          "**Los bordes:** el valor justo en el límite y uno de cada lado.",
          "**Un error esperado:** una entrada inválida que debe lanzar una excepción.",
          "**Cada bug que arreglas:** una prueba que lo reproduce, para que no vuelva.",
        ],
      },
      {
        type: "term",
        term: "Prueba unitaria",
        definition: "una prueba que revisa una pieza chica, como una función, de forma aislada. Son rápidas y son la mayoría de las pruebas de un proyecto.",
      },
      {
        type: "p",
        text: "Acá se ve el premio de separar lógica y efectos: las funciones puras se prueban con una línea, sin bases de datos ni correos. Si una función es difícil de probar, suele ser señal de que hace demasiadas cosas.",
      },
      {
        type: "term",
        term: "Integración continua (CI)",
        definition: "un servicio que, cada vez que alguien sube un cambio al repositorio, ejecuta todas las pruebas automáticamente y avisa si algo se rompió.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir pruebas que siempre pasan, como `assert costo_envio(5000)`, que solo comprueba que el resultado no sea 0 ni vacío. Una prueba útil compara con un valor concreto. Truco: rompe el código a propósito y verifica que la prueba falle.",
      },
      {
        type: "try",
        prompt: "Escribe los nombres de tres pruebas para una función `promedio(notas)` que devuelve `None` si la lista está vacía.",
        answer: "Por ejemplo: `test_promedio_de_varias_notas` (con `[7, 8, 9]` espera `8`), `test_lista_vacia_devuelve_none` (con `[]` espera `None`) y `test_una_sola_nota` (con `[10]` espera `10`). Los nombres dicen qué comportamiento se protege, así cuando una falla sabes qué se rompió.",
      },
      {
        type: "check",
        question: "Tu equipo tiene 300 pruebas y CI las corre en cada cambio. Un compañero sube un cambio y 2 pruebas fallan. ¿Qué es lo correcto?",
        options: [
          "Borrar esas 2 pruebas para que pase el cambio, porque si fallan es que ya quedaron viejas.",
          "Leer qué protege cada prueba y decidir si el cambio rompió algo o si la regla cambió y hay que actualizarla.",
          "Ignorarlas: 298 de 300 es casi todo, y CI está para dar una idea general, no para frenar cambios.",
        ],
        answer: 1,
        explanation: "Una prueba que falla es información: o el cambio rompió algo, o el comportamiento esperado cambió a propósito. Borrarla o ignorarla tira esa información a la basura.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código ya es correcto y está protegido. Pero ¿es lo bastante rápido? En la próxima lección vas a aprender a medir antes de optimizar, para no perder días acelerando la parte equivocada.",
      },
    ],
    keyTakeaways: [
      "Una prueba automática llama a tu código con datos conocidos y comprueba el resultado en segundos.",
      "Con `pytest`, cada función `test_...` usa `assert`; `pytest.raises` comprueba los errores esperados.",
      "Prueba el caso normal, el vacío, los bordes, los errores esperados y cada bug que arregles.",
      "La integración continua corre todas las pruebas en cada cambio del equipo.",
    ],
  },
  {
    slug: "algoritmos-rendimiento-medir-antes-de-optimizar",
    title: "Rendimiento: medir antes de optimizar",
    summary: "Cómo medir cuánto tarda tu código, encontrar el verdadero cuello de botella con un perfilador y decidir si vale la pena optimizar.",
    skillId: "algoritmos",
    level: "intermedio",
    minutes: 7,
    module: "En un equipo real",
    objective: "medir cuánto tarda un fragmento de código, encontrar el cuello de botella con un perfilador y decidir si vale la pena optimizarlo.",
    blocks: [
      {
        type: "p",
        text: "Un informe tarda 40 segundos en generarse. Estás seguro de que el problema es el cálculo de totales, así que pasas dos días reescribiéndolo. Ahora tarda 39 segundos. El cálculo nunca fue el problema: el 95 % del tiempo se iba en otra parte.",
      },
      {
        type: "term",
        term: "Cuello de botella",
        definition: "la parte de un programa que concentra la mayor parte del tiempo. Acelerar cualquier otra cosa casi no cambia el total.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la fila de una caja de supermercado. Si el cajero es lento, no ganas nada agrandando el estacionamiento ni poniendo más carritos. El cuello de botella es la caja. En tu programa pasa igual: primero encuentra la caja lenta.",
      },
      { type: "h2", text: "Medir un fragmento" },
      {
        type: "code",
        lang: "python",
        code: `import time

emails = [f"user{i}@mail.com" for i in range(20000)]

inicio = time.perf_counter()
lista_unicos = []
for e in emails:
    if e not in lista_unicos:      # O(n) en cada vuelta
        lista_unicos.append(e)
print(f"Con lista: {time.perf_counter() - inicio:.2f} s")

inicio = time.perf_counter()
conjunto_unicos = set(emails)       # O(n) en total
print(f"Con conjunto: {time.perf_counter() - inicio:.4f} s")`,
        caption: "`perf_counter` es un cronómetro preciso; restas el momento final menos el inicial.",
      },
      {
        type: "p",
        text: "En una computadora común, la versión con lista tarda segundos y la del conjunto, milésimas. Los números exactos cambian según la máquina; lo que importa es la diferencia, y que la viste con tus ojos en lugar de suponerla. Para medir fragmentos muy cortos, el módulo `timeit` repite la medición muchas veces y da un resultado más fiable.",
      },
      {
        type: "check",
        question: "Mides una función una sola vez: 0,02 segundos. La vuelves a medir: 0,05. ¿Qué concluyes?",
        options: [
          "Que la función empeoró entre una medición y otra, así que algo en el código cambió y hay que buscarlo.",
          "Que una sola medición no es fiable: la computadora hace otras cosas a la vez. Repite varias veces, por ejemplo con `timeit`.",
          "Que la segunda medición está mal y vale la primera, porque la primera vez la computadora estaba más libre.",
        ],
        answer: 1,
        explanation: "Otros programas, la memoria y el sistema operativo meten ruido. Repetir muchas veces y mirar el promedio o el mínimo da una medida en la que puedes confiar.",
      },
      { type: "h2", text: "Encontrar el cuello de botella" },
      {
        type: "term",
        term: "Perfilador (profiler)",
        definition: "una herramienta que ejecuta tu programa y te dice cuánto tiempo pasó en cada función, para que sepas dónde está el cuello de botella.",
      },
      {
        type: "code",
        lang: "bash",
        code: `python -m cProfile -s cumtime informe.py`,
        caption: "Ejecuta el programa y lista las funciones ordenadas por tiempo acumulado.",
      },
      {
        type: "p",
        text: "`cProfile` viene con Python. La columna `cumtime` muestra el tiempo total de cada función, incluyendo las que llama. Las primeras filas te dicen dónde mirar. Muchas veces la sorpresa es una consulta a la base de datos dentro de un bucle o un `in` sobre una lista enorme.",
      },
      {
        type: "diagram",
        caption: "El ciclo de optimizar: sin la primera medición, no sabes si mejoraste.",
        layout: "flow",
        nodes: [
          { label: "Medir", sub: "¿cuánto tarda hoy?" },
          { label: "Perfilar", sub: "¿dónde se va el tiempo?", highlight: true },
          { label: "Mejorar", sub: "solo el cuello de botella" },
          { label: "Medir otra vez", sub: "¿mejoró de verdad?" },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: optimizar «por las dudas» código que no es lento, haciéndolo más difícil de leer. Si el programa ya responde a tiempo, déjalo claro. Optimiza cuando hay un problema real medido, y empieza por el algoritmo y la estructura de datos: suele dar más que cualquier truco.",
      },
      {
        type: "try",
        prompt: "El perfilador muestra que el 80 % del tiempo de tu informe se va en una función que, para cada pedido, busca el cliente con `next(c for c in clientes if c[\"id\"] == pedido[\"cliente_id\"])`. ¿Qué cambiarías?",
        answer: "Esa búsqueda recorre la lista de clientes por cada pedido: O(pedidos × clientes). Arma una sola vez un diccionario `clientes_por_id = {c[\"id\"]: c for c in clientes}` y busca con `clientes_por_id[pedido[\"cliente_id\"]]`, en O(1). Después, mide otra vez para confirmar la mejora.",
      },
      {
        type: "check",
        question: "Tu API responde en 200 milisegundos; 180 se van esperando a la base de datos y 20 en tu código Python. ¿Por dónde empiezas?",
        options: [
          "Reescribir el código Python en un lenguaje más rápido, porque el código propio es lo que controlas.",
          "Por la consulta a la base de datos, que es el 90 % del tiempo: revisar índices o pedir menos datos.",
          "Agregar más servidores, para que cada uno atienda menos pedidos y la respuesta salga antes.",
        ],
        answer: 1,
        explanation: "Aunque tu código Python fuera infinitamente rápido, ahorrarías 20 milisegundos como mucho. El cuello de botella está en la base de datos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Código correcto, probado y rápido. Falta algo que no se ve hasta que es tarde: la seguridad. En la próxima lección vas a ver la regla número uno: nunca confiar en los datos que llegan de afuera.",
      },
    ],
    keyTakeaways: [
      "No adivines dónde está la lentitud: mide con `time.perf_counter` o `timeit`.",
      "Usa un perfilador como `cProfile` para encontrar el cuello de botella real.",
      "Optimiza solo el cuello de botella, empezando por el algoritmo y la estructura de datos.",
      "Mide otra vez después de cambiar: si no lo mediste, no sabes si mejoró.",
    ],
  },
  {
    slug: "programacion-seguridad-no-confies-en-la-entrada",
    title: "Seguridad: no confíes en la entrada",
    summary: "La regla número uno de la seguridad: validar todo lo que llega de afuera, evitar la inyección con consultas parametrizadas y sacar los secretos del código.",
    skillId: "programacion",
    level: "intermedio",
    minutes: 8,
    module: "En un equipo real",
    objective: "validar los datos que llegan de afuera, evitar la inyección con consultas parametrizadas y sacar los secretos del código.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda tiene un buscador de pedidos por email. Funciona perfecto con emails normales. Un día alguien escribe en el buscador un texto raro, con comillas y palabras en inglés, y la página le muestra los pedidos de **todos** los clientes. No hubo ningún hackeo sofisticado: solo alguien que escribió algo que tú no esperabas.",
      },
      {
        type: "term",
        term: "Entrada no confiable",
        definition: "cualquier dato que llega de afuera de tu programa: formularios, parámetros de una URL, archivos subidos, respuestas de otras APIs. Puede traer cualquier cosa, también algo hecho para atacarte.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control de un aeropuerto. No se revisa solo a quien «parece sospechoso»: se revisa a todos, cada vez, con las mismas reglas. Tu código tiene que tratar cada dato de afuera igual: revisarlo antes de dejarlo pasar.",
      },
      { type: "h2", text: "Validar: rechazar lo que no tiene sentido" },
      {
        type: "code",
        lang: "python",
        code: `def validar_cantidad(texto: str) -> int:
    if not texto.isdigit():
        raise ValueError("La cantidad debe ser un número entero")
    cantidad = int(texto)
    if not 1 <= cantidad <= 50:
        raise ValueError("La cantidad debe estar entre 1 y 50")
    return cantidad`,
        caption: "Valida tipo, formato y rango, y rechaza con un mensaje claro.",
      },
      {
        type: "p",
        text: "Valida lo más cerca posible de donde entra el dato, y valida en el servidor aunque el formulario ya lo haga en el navegador: cualquiera puede saltarse el navegador y mandar el pedido directo. Prefiere listas de lo permitido («entre 1 y 50») a listas de lo prohibido, que siempre se quedan cortas.",
      },
      {
        type: "check",
        question: "El formulario de tu web ya no deja escribir cantidades negativas. ¿Hace falta validar también en el servidor?",
        options: [
          "No: si el formulario lo impide, no pueden llegar, porque el navegador valida antes de enviar el pedido.",
          "Sí: alguien puede mandar el pedido directo al servidor sin usar tu formulario, con cualquier valor.",
          "Solo si la tienda es grande y recibe muchos pedidos por día; en una tienda chica no vale la pena.",
        ],
        answer: 1,
        explanation: "La validación del navegador es para comodidad de quien usa la página; la del servidor es la que protege. Herramientas comunes permiten mandar cualquier pedido saltándose tu página.",
      },
      { type: "h2", text: "Inyección: cuando el dato se vuelve código" },
      {
        type: "term",
        term: "Inyección",
        definition: "un ataque en el que un dato de afuera termina ejecutándose como parte de una instrucción, por ejemplo de una consulta SQL a la base de datos.",
      },
      {
        type: "term",
        term: "Consulta SQL",
        definition: "una instrucción escrita en SQL, el lenguaje para pedirle datos a una base de datos, como «dame los pedidos con este email». En Python se envía con `cursor.execute(...)`.",
      },
      {
        type: "code",
        lang: "python",
        code: `# ❌ Peligroso: el email se pega dentro de la consulta
cursor.execute(f"SELECT * FROM pedidos WHERE email = '{email}'")

# ✅ Seguro: consulta parametrizada; el email viaja aparte
cursor.execute("SELECT * FROM pedidos WHERE email = ?", (email,))`,
        caption: "Con `?`, la base de datos trata el email siempre como dato, nunca como parte de la instrucción.",
      },
      {
        type: "p",
        text: "En la primera versión, si alguien escribe `' OR '1'='1`, la consulta queda `WHERE email = '' OR '1'='1'`: una condición que siempre es verdadera. Eso fue lo que mostró todos los pedidos. Con la consulta parametrizada, ese texto se busca literalmente como un email, y no encuentra nada.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La misma idea vale para cualquier cosa que interprete texto: nunca uses `eval()` con datos de un usuario, ni armes comandos del sistema pegando textos de afuera. Si un dato se convierte en código, alguien va a escribir el código que le convenga.",
      },
      { type: "h2", text: "Los secretos no van en el código" },
      {
        type: "term",
        term: "Secreto",
        definition: "una contraseña, clave de API o token que da acceso a algo. Si queda en el código y el código se comparte, cualquiera que lo lea tiene ese acceso.",
      },
      {
        type: "code",
        lang: "python",
        code: `import os

# ❌ CLAVE_PAGOS = "sk_live_abc123..."   (queda en Git para siempre)
CLAVE_PAGOS = os.environ["CLAVE_PAGOS"]  # ✅ se lee del entorno`,
        caption: "Las variables de entorno se configuran en cada máquina, fuera del código.",
      },
      {
        type: "try",
        prompt: "Revisas el código de un compañero y encuentras: `os.system(\"convert \" + nombre_archivo + \" salida.pdf\")`, donde `nombre_archivo` viene del formulario de subida. ¿Qué riesgo ves?",
        answer: "Es inyección de comandos: si alguien sube un archivo llamado `foto.png; rm -rf datos`, el sistema ejecutaría también lo que va después del `;`: un comando que borra la carpeta `datos`. Lo seguro es no armar comandos pegando textos: usar `subprocess.run([\"convert\", nombre_archivo, \"salida.pdf\"])`, que pasa cada argumento por separado, y además validar el nombre del archivo.",
      },
      {
        type: "check",
        question: "Subiste por error una clave de API a un repositorio público, como uno de GitHub donde cualquiera puede ver tu código, y la borraste en el cambio siguiente. ¿Qué haces?",
        options: [
          "Nada: ya la borraste en el cambio siguiente, así que la versión pública del código ya no la muestra.",
          "Considerarla comprometida: revocarla y crear una nueva, porque sigue en el historial y pudo haberse copiado.",
          "Hacer el repositorio privado y listo, así nadie más puede ver el código ni el historial de cambios.",
        ],
        answer: 1,
        explanation: "Git, la herramienta que guarda las versiones del código, conserva todo el historial, y hay programas que buscan claves en repositorios públicos en minutos. Lo único seguro es invalidar la clave filtrada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes dónde poner los secretos: fuera del código, en el entorno. En la próxima lección vas a ver cómo preparar un proyecto para que funcione igual en la computadora de otra persona o en un servidor.",
      },
    ],
    keyTakeaways: [
      "Todo dato que llega de afuera es no confiable: valida tipo, formato y rango, siempre en el servidor.",
      "Nunca armes consultas SQL ni comandos pegando textos: usa consultas parametrizadas y listas de argumentos.",
      "Nunca uses `eval()` con datos de usuarios.",
      "Los secretos van en variables de entorno; si uno se filtra, revócalo.",
    ],
  },
  {
    slug: "programacion-que-funcione-en-otra-computadora",
    title: "Que funcione en otra computadora",
    summary: "Cómo preparar un proyecto para que otra persona o un servidor lo ejecute igual: entorno virtual, dependencias fijadas, variables de entorno y Git.",
    skillId: "programacion",
    level: "intermedio",
    minutes: 8,
    module: "En un equipo real",
    objective: "preparar un proyecto para que otra persona o un servidor lo ejecute igual: entorno virtual, dependencias fijadas, configuración por variables de entorno y Git.",
    blocks: [
      {
        type: "p",
        text: "Tu programa anda perfecto. Se lo pasas a una compañera y le falla con `ModuleNotFoundError: No module named 'requests'`. Lo arregla, y ahora falla de otra forma porque tiene otra versión de la librería. «En mi máquina funciona» es probablemente la frase más repetida de la profesión.",
      },
      {
        type: "term",
        term: "Dependencia",
        definition: "una librería escrita por otras personas que tu programa necesita para funcionar, como `requests` para hacer pedidos a internet.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una receta que dice «agrega la salsa». En tu cocina hay una salsa casera; en la de tu amiga, otra distinta o ninguna. Para que la receta salga igual en cualquier cocina, tienes que decir qué salsa exacta, de qué marca y cuánta. Con el código pasa lo mismo.",
      },
      { type: "h2", text: "Entorno virtual: una cocina por proyecto" },
      {
        type: "term",
        term: "Entorno virtual",
        definition: "una carpeta con su propia copia de Python y sus propias librerías, separada del resto de tu computadora. Cada proyecto tiene la suya y no se pisan.",
      },
      {
        type: "code",
        lang: "bash",
        code: `python -m venv .venv              # crear el entorno del proyecto
source .venv/bin/activate         # activarlo (macOS y Linux)
pip install requests              # instalar dependencias adentro
pip freeze > requirements.txt     # anotar versiones exactas

# En otra computadora, después de clonar:
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt   # instala exactamente lo mismo`,
        caption: "`requirements.txt` es la lista de ingredientes con marca y versión.",
      },
      {
        type: "p",
        text: "En Windows, el entorno se activa con `.venv\\Scripts\\activate`. `pip freeze` escribe cada librería con su versión exacta, como `requests==2.32.3`. Muchos equipos usan hoy herramientas como uv o Poetry, que hacen lo mismo más rápido y con un archivo de bloqueo; la idea es idéntica: versiones fijadas y anotadas.",
      },
      {
        type: "check",
        question: "¿Por qué conviene anotar `requests==2.32.3` y no solo `requests`?",
        options: [
          "Porque pip no acepta nombres sin versión y, si falta el número, la instalación se corta con un error.",
          "Porque así todas las computadoras instalan la misma versión, y una actualización inesperada no rompe el programa.",
          "Porque las versiones viejas son más seguras y conviene quedarse en una que ya probó mucha gente.",
        ],
        answer: 1,
        explanation: "Sin versión, cada máquina instala la última disponible ese día, y puede traer cambios incompatibles. Fijarla hace que el proyecto se comporte igual en todos lados; actualizas cuando tú decides.",
      },
      { type: "h2", text: "Configuración fuera del código" },
      {
        type: "p",
        text: "Hay datos que cambian de una máquina a otra: el puerto, la dirección de la base de datos, las claves. No van escritos en el código, sino en **variables de entorno**, que cada máquina define. Así el mismo código corre en tu computadora y en el servidor, con valores distintos.",
      },
      {
        type: "code",
        lang: "python",
        code: `import os

PUERTO = int(os.environ.get("PUERTO", "8000"))   # con valor por defecto
URL_BASE_DATOS = os.environ["URL_BASE_DATOS"]     # obligatoria: falla si falta`,
        caption: "Lo que cambia entre entornos se lee del entorno, no se escribe en el código.",
      },
      {
        type: "compare",
        caption: "Qué va al repositorio y qué no",
        columns: ["Sí va a Git", "No va a Git"],
        rows: [
          { label: "Código", values: ["Todos los `.py`", "—"] },
          { label: "Dependencias", values: ["`requirements.txt`", "La carpeta `.venv`"] },
          { label: "Configuración", values: ["Un `.env.example` con nombres y sin valores", "El `.env` con las claves reales"] },
        ],
      },
      {
        type: "term",
        term: "Git",
        definition: "la herramienta que guarda el historial de cambios de un proyecto y permite que varias personas trabajen en el mismo código. El archivo `.gitignore` lista lo que no debe guardarse.",
      },
      {
        type: "try",
        prompt: "Vas a compartir un bot que usa la librería `requests` y una clave de API. Haz la lista de lo que tiene que encontrar tu compañera en el repositorio para ejecutarlo en 5 minutos.",
        answer: "El código; un `requirements.txt` con las versiones fijadas; un `.gitignore` que excluya `.venv` y `.env`; un `.env.example` con el nombre de la variable (por ejemplo `CLAVE_API=`); y un README corto con los pasos: crear el entorno, instalar dependencias, definir la clave y ejecutar. Y, si hay, cómo correr las pruebas.",
      },
      {
        type: "callout",
        tone: "info",
        text: "El mismo principio lleva al despliegue: un servidor no es más que «otra computadora». Si tu proyecto se instala con un comando, se configura con variables de entorno y sus pruebas corren solas, ponerlo en producción es repetir esos pasos. Las rutas de Git, Docker y CI/CD de Forja lo llevan al siguiente nivel.",
      },
      {
        type: "check",
        question: "Tu app funciona en tu computadora pero falla en el servidor con `KeyError: 'URL_BASE_DATOS'`. ¿Qué pasó?",
        options: [
          "El servidor no tiene Python instalado, así que no puede leer la configuración de la app.",
          "Esa variable de entorno no está definida en el servidor; hay que configurarla ahí.",
          "Falta instalar `requirements.txt`, y sin las dependencias la app no encuentra sus datos.",
        ],
        answer: 1,
        explanation: "`os.environ[\"URL_BASE_DATOS\"]` falla si la variable no existe. En tu máquina la tenías definida; en el servidor hay que configurarla. Que falle pronto y con un nombre claro es justamente lo que quieres.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Llegaste a la última lección. Antes de cerrar, vas a repasar los errores que más se repiten en equipos reales, para reconocerlos en segundos cuando te los cruces.",
      },
    ],
    keyTakeaways: [
      "Cada proyecto tiene su entorno virtual, para que sus librerías no se mezclen con otras.",
      "Anota las dependencias con versión exacta para que todas las máquinas instalen lo mismo.",
      "Lo que cambia entre máquinas, como claves y direcciones, va en variables de entorno.",
      "A Git van el código y la lista de dependencias; nunca el entorno virtual ni el `.env`.",
    ],
  },
  {
    slug: "programacion-errores-comunes",
    title: "Los errores más comunes (y cómo evitarlos)",
    summary: "Cinco errores clásicos de todos los equipos: el uno de más, la lista compartida, el dinero con decimales, modificar mientras recorres y None.",
    skillId: "programacion",
    level: "intermedio",
    minutes: 8,
    module: "En un equipo real",
    objective: "reconocer y evitar cinco errores clásicos: el «uno de más», la lista compartida sin querer, el dinero con decimales flotantes, modificar mientras recorres y olvidar `None`.",
    blocks: [
      {
        type: "p",
        text: "Los bugs que llegan a producción casi nunca son exóticos. Son los mismos cinco o seis errores de siempre, que cometen tanto principiantes como gente con años de experiencia. La diferencia es que quien tiene experiencia los reconoce en segundos. Esta lección es para que tú también.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mecánico con experiencia: escucha un ruido y dice «es la correa». No es magia; vio ese ruido cien veces. Conocer los errores típicos te da ese oído para el código.",
      },
      { type: "h2", text: "1. El «uno de más» (o de menos)" },
      {
        type: "term",
        term: "Error de uno de más (off-by-one)",
        definition: "un error en el que un bucle o un rango da una vuelta de más o de menos, casi siempre por confundir dónde empieza o termina.",
      },
      {
        type: "code",
        lang: "python",
        code: `# Quiero los días del 1 al 31
for dia in range(1, 31):    # ❌ llega solo hasta el 30
    ...
for dia in range(1, 32):    # ✅ range no incluye el final`,
        caption: "`range(inicio, fin)` incluye el inicio y excluye el fin.",
      },
      { type: "h2", text: "2. La lista compartida sin querer" },
      {
        type: "code",
        lang: "python",
        code: `original = ["mate", "termo"]
copia = original            # ❌ no copia: es otra etiqueta al mismo dato
copia.append("yerba")
print(original)             # ['mate', 'termo', 'yerba']

copia = original.copy()     # ✅ una lista nueva e independiente`,
        caption: "Recuerda la analogía de las etiquetas: dos nombres pueden señalar la misma lista.",
      },
      {
        type: "check",
        question: "Una función tiene la firma `def agregar(item, carrito=[]):` y cada vez que la llamas sin carrito, el carrito «recuerda» los ítems anteriores. ¿Por qué?",
        options: [
          "Porque Python guarda los carritos en un archivo temporal y los vuelve a cargar en cada llamada nueva.",
          "Porque la lista por defecto se crea una sola vez, al definir la función, y todas las llamadas comparten esa misma lista.",
          "Porque `append` guarda los ítems en una memoria caché de Python que se borra recién al cerrar el programa.",
        ],
        answer: 1,
        explanation: "Es la versión más famosa de la lista compartida. La solución: usar `carrito=None` y, dentro, `if carrito is None: carrito = []`. Lo viste en el DFS de la lección de BFS y DFS.",
      },
      { type: "h2", text: "3. Dinero con decimales flotantes" },
      {
        type: "p",
        text: "Los decimales en coma flotante se guardan de forma aproximada. `0.1 + 0.2` da `0.30000000000000004`. En un precio suelto no se nota; sumando miles de transacciones, los centavos empiezan a no cerrar.",
      },
      {
        type: "code",
        lang: "python",
        code: `from decimal import Decimal

print(0.1 + 0.2)                          # 0.30000000000000004
print(Decimal("0.1") + Decimal("0.2"))    # 0.3 exacto

precio_en_centavos = 1999                 # o guarda enteros en centavos`,
        caption: "Para dinero: `Decimal` creado desde texto, o enteros en centavos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Ojo con `Decimal(0.1)` sin comillas: hereda la imprecisión del flotante. Créalo siempre desde texto, `Decimal(\"0.1\")`.",
      },
      { type: "h2", text: "4. Modificar una lista mientras la recorres" },
      {
        type: "p",
        text: "Si borras elementos de una lista dentro del `for` que la recorre, los elementos se corren de lugar y el bucle se saltea algunos. El programa no falla: simplemente deja datos sin procesar.",
      },
      {
        type: "code",
        lang: "python",
        code: `precios = [0, 0, 500, 0, 800]
for p in precios:
    if p == 0:
        precios.remove(p)   # ❌ se saltea elementos
print(precios)              # [500, 0, 800]: quedó un 0

precios = [p for p in precios if p != 0]  # ✅ lista nueva filtrada`,
        caption: "Arma una lista nueva con lo que quieres conservar, en lugar de borrar sobre la marcha.",
      },
      { type: "h2", text: "5. Olvidar que puede venir None" },
      {
        type: "p",
        text: "Muchas funciones devuelven `None` cuando no encuentran algo, como `diccionario.get(clave)` o tu propia `promedio([])`. Si usas el resultado sin revisarlo, el error aparece lejos, con un mensaje como `TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'`.",
      },
      {
        type: "compare",
        caption: "Resumen: el error, la señal y la solución",
        columns: ["Señal", "Solución"],
        rows: [
          { label: "Uno de más", values: ["Falta o sobra el primer o el último elemento", "Probar los bordes; recordar que `range` excluye el fin"] },
          { label: "Lista compartida", values: ["Un cambio «aparece» en otra variable", "`.copy()` o `None` como valor por defecto"] },
          { label: "Dinero flotante", values: ["Centavos que no cierran", "`Decimal(\"...\")` o enteros en centavos"] },
          { label: "Modificar al recorrer", values: ["Elementos que quedan sin procesar", "Construir una lista nueva"] },
          { label: "None olvidado", values: ["`NoneType` en un error", "Revisar `if x is None` donde puede faltar"] },
        ],
      },
      {
        type: "try",
        prompt: "Una función `total(items)` empieza con `t = 0`, recorre `for i in range(len(items) - 1):` sumando `t += items[i]` y devuelve `t`. ¿Qué error de la lista tiene?",
        answer: "Es un «uno de más» al revés: `range(len(items) - 1)` deja afuera el último elemento. Con `range(len(items))` se arregla, pero lo más claro es no usar posiciones: `for item in items: t += item`, o directamente `sum(items)`. Una prueba con un solo elemento lo habría detectado.",
      },
      {
        type: "check",
        question: "Una app de cobros suma comisiones de 0,1 % sobre millones de pagos usando `float`, y al final del mes los totales difieren por algunos pesos con el banco. ¿Qué cambiarías?",
        options: [
          "Redondear el total final a dos decimales, para que coincida con lo que informa el banco cada mes.",
          "Hacer las cuentas con `Decimal` creado desde texto, o con enteros en centavos, en todo el cálculo.",
          "Usar números más grandes, como `float` de doble precisión, para que no se pierdan decimales.",
        ],
        answer: 1,
        explanation: "Redondear al final esconde el síntoma, pero los errores ya se acumularon en cada suma. Con dinero, la representación exacta tiene que usarse en todo el camino.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta. Ya piensas un problema antes de escribir, organizas el código, eliges estructuras y algoritmos y trabajas como en un equipo real. El siguiente paso es elegir un lenguaje o una tecnología en Forja y llevar estas ideas a un proyecto propio.",
      },
    ],
    keyTakeaways: [
      "`range(inicio, fin)` excluye el fin: prueba siempre el primer y el último elemento.",
      "Asignar una lista no la copia; usa `.copy()` y nunca una lista como valor por defecto.",
      "Para dinero, usa `Decimal` creado desde texto o enteros en centavos.",
      "No borres elementos de una lista mientras la recorres: arma una nueva.",
      "Si una función puede devolver `None`, revísalo antes de usar el resultado.",
    ],
  },
];

export default lessons;
