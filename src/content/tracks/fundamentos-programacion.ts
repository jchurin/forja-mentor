import type { Track } from "../types";

const track: Track = {
  slug: "fundamentos-programacion",
  title: "Fundamentos de programación",
  description:
    "Aprende a pensar como programador: variables, funciones, estructuras de datos y algoritmos, con la base que necesitas para cualquier lenguaje.",
  kind: "fundamentos",
  icon: "🧱",
  skillIds: ["programacion", "estructuras-datos", "algoritmos"],
  lessons: [
    {
      slug: "que-es-programar-y-como-piensa-un-programador",
      title: "Qué es programar y cómo piensa un programador",
      summary:
        "Descubre qué significa realmente programar y cómo un programador descompone problemas, razona con precisión y aprende de los errores.",
      skillId: "programacion",
      level: "principiante",
      minutes: 10,
      blocks: [
        {
          type: "p",
          text: "Programar no es memorizar la sintaxis de un lenguaje. Programar es **describir con precisión un proceso** para que una máquina lo ejecute. El lenguaje es solo la herramienta; lo difícil, y lo valioso, es pensar con claridad sobre el problema que quieres resolver.",
        },
        {
          type: "p",
          text: "Una computadora es extraordinariamente rápida, pero también extraordinariamente literal. No adivina tus intenciones ni rellena los huecos de una explicación vaga. Si le pides «ordena la lista» sin decir con qué criterio, o si olvidas qué hacer cuando la lista está vacía, el programa fallará o hará algo inesperado. Por eso programar es, ante todo, un ejercicio de precisión.",
        },
        { type: "h2", text: "Un programa es una receta muy exigente" },
        {
          type: "p",
          text: "Piensa en una receta de cocina: tiene ingredientes (datos de entrada), pasos ordenados (instrucciones), decisiones («si la masa está muy seca, añade agua») y repeticiones («remueve hasta que espese»). Un programa tiene exactamente esos mismos elementos, pero con una diferencia: quien lo ejecuta no tiene sentido común. Cada caso que no contemples es un caso que el programa no sabrá manejar.",
        },
        {
          type: "list",
          items: [
            "**Entrada**: los datos con los que trabaja el programa (lo que escribe un usuario, un archivo, una respuesta de una API).",
            "**Proceso**: la secuencia de pasos, decisiones y repeticiones que transforma esos datos.",
            "**Salida**: el resultado que produce (un número, una página web, un registro en una base de datos).",
            "**Estado**: la información que el programa recuerda mientras se ejecuta.",
          ],
        },
        { type: "h2", text: "Cómo piensa un programador" },
        {
          type: "p",
          text: "Los programadores con experiencia no escriben código más rápido porque teclean mejor, sino porque tienen hábitos mentales que les ahorran horas de frustración. Estos son los más importantes:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Entender antes de escribir.** Reformula el problema con tus palabras. Si no puedes explicarlo, todavía no puedes programarlo.",
            "**Trabajar con ejemplos concretos.** Antes de generalizar, resuelve a mano dos o tres casos: uno normal, uno vacío y uno extremo.",
            "**Descomponer.** Un problema grande se convierte en varios problemas pequeños, cada uno fácil de resolver y de probar por separado.",
            "**Avanzar en pasos pequeños.** Escribe un poco, ejecuta, comprueba. Es mucho más fácil encontrar un error en cinco líneas nuevas que en cien.",
            "**Tratar los errores como información.** Un mensaje de error no es un juicio sobre ti; es una pista sobre dónde mirar.",
          ],
        },
        { type: "h2", text: "Del problema al código: un ejemplo" },
        {
          type: "p",
          text: "Supón que te piden calcular el promedio de las notas de un grupo. Antes de escribir nada, un programador se pregunta: ¿qué pasa si no hay notas? ¿Las notas pueden ser negativas? ¿Debo redondear el resultado? Una vez resueltas esas dudas, el plan en lenguaje natural es simple: sumar todas las notas, contar cuántas hay y dividir. Solo entonces se traduce a código.",
        },
        {
          type: "code",
          lang: "python",
          code: `def promedio(notas):
    # Caso límite: sin notas no hay promedio posible
    if len(notas) == 0:
        return None

    total = 0
    for nota in notas:
        total += nota

    return total / len(notas)


print(promedio([7, 8.5, 9]))  # 8.166...
print(promedio([]))           # None`,
          caption: "Primero el plan en palabras, después el código, sin olvidar el caso vacío.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Escribe el plan como comentarios antes de programar. Si los comentarios tienen sentido por sí solos, el código casi se escribe solo, y además queda documentado.",
        },
        { type: "h2", text: "Abstracción: ignorar detalles a propósito" },
        {
          type: "p",
          text: "Otra habilidad clave es la **abstracción**: decidir qué detalles importan y cuáles puedes ignorar en este momento. Cuando usas `print`, no piensas en cómo los píxeles llegan a tu pantalla. Cuando diseñas tu propia función `promedio`, quien la use tampoco necesita saber cómo está hecha por dentro. Construir buenas abstracciones es lo que permite que los programas crezcan sin volverse incomprensibles.",
        },
        { type: "h2", text: "El código se escribe para personas" },
        {
          type: "p",
          text: "La máquina acepta cualquier código que sea válido, pero tus compañeros (y tú dentro de seis meses) necesitan entenderlo. Por eso los buenos programadores eligen nombres descriptivos, mantienen las funciones cortas y prefieren la claridad a la astucia. Un código que funciona pero nadie entiende es una deuda que alguien pagará más tarde.",
        },
        {
          type: "p",
          text: "No necesitas dominar todo esto desde el primer día. Estos hábitos se construyen con práctica deliberada: resolver problemas pequeños, leer código de otros y reflexionar sobre lo que funcionó y lo que no. En las próximas lecciones verás las piezas básicas con las que se construye cualquier programa.",
        },
      ],
      keyTakeaways: [
        "Programar es describir un proceso con total precisión; el lenguaje es solo la herramienta.",
        "Entiende el problema y prueba ejemplos concretos, incluidos los casos límite, antes de escribir código.",
        "Descompón los problemas grandes y avanza en pasos pequeños que puedas verificar.",
        "Los errores son información útil, no fracasos.",
        "Escribe código pensando en las personas que lo leerán.",
      ],
    },
    {
      slug: "variables-tipos-y-control-de-flujo",
      title: "Variables, tipos y control de flujo",
      summary:
        "Aprende qué son las variables y los tipos de datos, y cómo los condicionales y bucles deciden qué hace tu programa en cada momento.",
      skillId: "programacion",
      level: "principiante",
      minutes: 12,
      blocks: [
        {
          type: "p",
          text: "Todo programa necesita dos cosas: **recordar información** y **tomar decisiones**. Las variables y los tipos resuelven lo primero; el control de flujo (condicionales y bucles) resuelve lo segundo. Con estas piezas ya puedes escribir programas útiles.",
        },
        { type: "h2", text: "Variables: nombres para valores" },
        {
          type: "p",
          text: "Una variable es un nombre que apunta a un valor. Es más útil pensarla como una **etiqueta** pegada a un dato que como una caja. Cuando escribes `edad = 30`, le estás diciendo al programa: «a partir de ahora, cuando diga `edad`, me refiero a 30». Si después escribes `edad = 31`, la etiqueta pasa a señalar otro valor.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `const nombre = "Lucía";   // no se puede reasignar
let intentos = 0;         // sí se puede reasignar

intentos = intentos + 1;
console.log(nombre, intentos); // Lucía 1`,
          caption: "En JavaScript y TypeScript, usa const por defecto y let solo cuando el valor deba cambiar.",
        },
        {
          type: "p",
          text: "Elegir buenos nombres es una de las decisiones más importantes que tomarás. `x` no dice nada; `precioConImpuestos` lo dice todo. El nombre de una variable debería explicar qué representa, no cómo se calculó.",
        },
        { type: "h2", text: "Tipos de datos" },
        {
          type: "p",
          text: "Cada valor tiene un **tipo**, que determina qué operaciones tienen sentido con él. Puedes sumar dos números, pero ¿qué significa sumar un número y una lista? Los tipos más comunes en casi cualquier lenguaje son:",
        },
        {
          type: "list",
          items: [
            "**Números**: enteros (`42`) y decimales (`3.14`). Ojo: los decimales en coma flotante no siempre son exactos; `0.1 + 0.2` no da exactamente `0.3`.",
            "**Cadenas de texto** (strings): secuencias de caracteres, como `\"hola\"`.",
            "**Booleanos**: `true` o `false`. Son el resultado de toda comparación.",
            "**Valores ausentes**: `null`, `undefined` en JavaScript o `None` en Python, para indicar que no hay valor.",
            "**Colecciones**: listas, objetos o diccionarios que agrupan varios valores.",
          ],
        },
        {
          type: "p",
          text: "Algunos lenguajes, como Python o JavaScript, son de **tipado dinámico**: el tipo se comprueba mientras el programa se ejecuta. Otros, como TypeScript, Java o Rust, usan **tipado estático**: el compilador verifica los tipos antes de ejecutar y detecta muchos errores de forma temprana. Ambos enfoques tienen ventajas, pero en proyectos grandes el tipado estático suele ahorrar muchos disgustos.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cuidado con las conversiones implícitas. En JavaScript, `\"5\" + 1` da `\"51\"` (texto), mientras que `\"5\" - 1` da `4`. Convierte los tipos de forma explícita con `Number()` o `String()` para evitar sorpresas.",
        },
        { type: "h2", text: "Condicionales: tomar decisiones" },
        {
          type: "p",
          text: "Un condicional ejecuta un bloque de código solo si se cumple una condición. Las condiciones se construyen con comparaciones (`===`, `<`, `>=`) y se combinan con operadores lógicos: `&&` (y), `||` (o) y `!` (no).",
        },
        {
          type: "code",
          lang: "typescript",
          code: `function clasificarTemperatura(grados: number): string {
  if (grados < 0) {
    return "helada";
  } else if (grados < 20) {
    return "fresca";
  } else if (grados < 30) {
    return "agradable";
  }
  return "calurosa";
}

console.log(clasificarTemperatura(25)); // agradable`,
        },
        {
          type: "p",
          text: "Fíjate en que el orden importa: las condiciones se evalúan de arriba abajo y se ejecuta solo la primera que se cumpla. Un buen ejercicio es probar mentalmente los valores frontera, como 0, 20 y 30, para confirmar que caen en la categoría correcta.",
        },
        { type: "h2", text: "Bucles: repetir sin copiar" },
        {
          type: "p",
          text: "Los bucles repiten un bloque de código. Usa un bucle `for` cuando sabes sobre qué elementos vas a iterar, y un bucle `while` cuando debes repetir hasta que se cumpla una condición cuyo momento no conoces de antemano.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `const compras = [12.5, 8, 30, 4.25];
let total = 0;

for (const precio of compras) {
  total += precio;
}
console.log("Total:", total); // Total: 54.75

let saldo = 100;
let meses = 0;
while (saldo > 0) {
  saldo -= 30;
  meses++;
}
console.log("Meses hasta agotar el saldo:", meses); // 4`,
        },
        {
          type: "p",
          text: "El error clásico con `while` es el **bucle infinito**: si la condición nunca deja de cumplirse, el programa se queda colgado. Antes de escribir un `while`, pregúntate qué cambia en cada vuelta para que, tarde o temprano, la condición sea falsa.",
        },
        { type: "h2", text: "Juntándolo todo" },
        {
          type: "p",
          text: "Variables para recordar, tipos para saber qué puedes hacer con cada dato, condicionales para decidir y bucles para repetir. Con estas cuatro herramientas se puede expresar cualquier algoritmo; todo lo demás que aprenderás son formas de organizarlas mejor.",
        },
      ],
      keyTakeaways: [
        "Una variable es un nombre que apunta a un valor; elige nombres que expliquen qué representa.",
        "El tipo de un valor determina qué operaciones son válidas; evita las conversiones implícitas.",
        "Los condicionales se evalúan en orden: prueba siempre los valores frontera.",
        "Usa for para recorrer colecciones y while cuando no sabes cuántas vueltas habrá, asegurando que termine.",
      ],
    },
    {
      slug: "funciones-y-descomposicion-de-problemas",
      title: "Funciones y descomposición de problemas",
      summary:
        "Aprende a escribir funciones claras y reutilizables, y a dividir problemas grandes en piezas pequeñas fáciles de entender y probar.",
      skillId: "programacion",
      level: "principiante",
      minutes: 13,
      blocks: [
        {
          type: "p",
          text: "A medida que tus programas crecen, escribir todo en una única secuencia de instrucciones se vuelve inmanejable. Las **funciones** te permiten agrupar pasos bajo un nombre, reutilizarlos y, sobre todo, pensar en un problema a la vez. Son la herramienta principal para descomponer problemas.",
        },
        { type: "h2", text: "Anatomía de una función" },
        {
          type: "p",
          text: "Una función recibe datos (sus **parámetros**), hace un trabajo y normalmente devuelve un resultado (su **valor de retorno**). Desde fuera, quien la usa solo necesita conocer su nombre, qué recibe y qué devuelve: su **contrato**.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `function calcularDescuento(precio: number, porcentaje: number): number {
  if (porcentaje < 0 || porcentaje > 100) {
    throw new Error("El porcentaje debe estar entre 0 y 100");
  }
  return precio * (1 - porcentaje / 100);
}

const final = calcularDescuento(80, 25);
console.log(final); // 60`,
          caption: "Nombre descriptivo, parámetros tipados, validación de entrada y un único resultado.",
        },
        { type: "h2", text: "Qué hace buena a una función" },
        {
          type: "list",
          items: [
            "**Hace una sola cosa.** Si para describirla necesitas la palabra «y» varias veces, probablemente sean dos funciones.",
            "**Tiene un nombre que explica su propósito.** Usa verbos: `calcularTotal`, `validarEmail`, `enviarFactura`.",
            "**Recibe lo que necesita por parámetros.** Depender de variables globales hace que el comportamiento sea difícil de predecir.",
            "**Es predecible.** Con la misma entrada devuelve la misma salida.",
            "**Es corta.** No hay un número mágico, pero si no cabe en tu pantalla, revisa si puede dividirse.",
          ],
        },
        { type: "h2", text: "Funciones puras y efectos secundarios" },
        {
          type: "p",
          text: "Una **función pura** depende solo de sus parámetros y no modifica nada fuera de ella. Una función con **efectos secundarios** escribe en una base de datos, muestra algo en pantalla, modifica una variable externa o lee la hora actual. Los efectos son necesarios, porque un programa sin efectos no serviría para nada, pero conviene concentrarlos en pocos lugares y mantener la lógica de negocio en funciones puras, que son mucho más fáciles de razonar y de testear.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Un patrón muy útil: separa «calcular» de «hacer». Una función pura calcula qué hay que hacer, y otra función, pequeña, ejecuta el efecto (guardar, enviar, imprimir). Así puedes probar toda la lógica sin tocar el mundo exterior.",
        },
        { type: "h2", text: "Descomposición: de arriba abajo" },
        {
          type: "p",
          text: "Imagina que te piden generar el resumen mensual de gastos de un usuario a partir de una lista de movimientos. Atacarlo de golpe abruma. En cambio, puedes describir la solución en pasos de alto nivel y convertir cada paso en una función:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Filtrar los movimientos del mes pedido.",
            "Quedarte solo con los gastos, descartando los ingresos.",
            "Agrupar los gastos por categoría y sumarlos.",
            "Dar formato al resultado para mostrarlo.",
          ],
        },
        {
          type: "code",
          lang: "typescript",
          code: `type Movimiento = { fecha: Date; importe: number; categoria: string };

function delMes(movs: Movimiento[], mes: number): Movimiento[] {
  return movs.filter((m) => m.fecha.getMonth() === mes);
}

function soloGastos(movs: Movimiento[]): Movimiento[] {
  return movs.filter((m) => m.importe < 0);
}

function totalPorCategoria(movs: Movimiento[]): Record<string, number> {
  const totales: Record<string, number> = {};
  for (const m of movs) {
    totales[m.categoria] = (totales[m.categoria] ?? 0) + Math.abs(m.importe);
  }
  return totales;
}

function resumenMensual(movs: Movimiento[], mes: number): Record<string, number> {
  return totalPorCategoria(soloGastos(delMes(movs, mes)));
}`,
          caption: "La función principal se lee casi como la descripción del problema.",
        },
        {
          type: "p",
          text: "Observa que `resumenMensual` apenas contiene lógica: orquesta funciones pequeñas, cada una con un nombre claro. Si mañana hay un error en el cálculo por categoría, sabes exactamente dónde buscar. Y si necesitas los gastos de otro informe, `soloGastos` ya existe y está probada.",
        },
        { type: "h2", text: "Señales de que debes extraer una función" },
        {
          type: "list",
          items: [
            "Copias y pegas el mismo bloque en dos sitios.",
            "Escribes un comentario para explicar qué hace un trozo de código: ese comentario es un buen nombre de función.",
            "Tienes varios niveles de bucles y condicionales anidados.",
            "Te cuesta escribir un test porque la función hace demasiadas cosas.",
          ],
        },
        {
          type: "p",
          text: "Tampoco exageres: dividir en funciones de una línea que solo se usan una vez puede fragmentar la lectura. El objetivo no es tener muchas funciones, sino que cada una represente una idea con sentido propio. Con la práctica desarrollarás intuición para encontrar ese equilibrio.",
        },
      ],
      keyTakeaways: [
        "Una función agrupa pasos bajo un nombre y expone un contrato: qué recibe y qué devuelve.",
        "Las buenas funciones hacen una sola cosa, tienen nombres con verbo y son predecibles.",
        "Mantén la lógica en funciones puras y concentra los efectos secundarios en pocos lugares.",
        "Descompón de arriba abajo: describe la solución en pasos y convierte cada paso en una función.",
      ],
    },
    {
      slug: "estructuras-de-datos-esenciales-arrays-hash-maps-pilas-colas",
      title: "Estructuras de datos esenciales: arrays, hash maps, pilas y colas",
      summary:
        "Conoce las cuatro estructuras de datos que más usarás: arrays, hash maps, pilas y colas, cuándo elegir cada una y cuánto cuestan sus operaciones.",
      skillId: "estructuras-datos",
      level: "principiante",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "Una **estructura de datos** es una forma de organizar información para que ciertas operaciones sean rápidas y sencillas. Elegir la estructura adecuada a menudo convierte un problema complicado en uno trivial, y un programa lento en uno instantáneo. Estas cuatro cubren la gran mayoría de los casos del día a día.",
        },
        { type: "h2", text: "Arrays: secuencias ordenadas" },
        {
          type: "p",
          text: "Un **array** (o lista) guarda elementos en orden y permite acceder a cualquiera por su posición o índice. Acceder a `lista[5]` es inmediato, sin importar cuántos elementos haya, porque la posición en memoria se calcula directamente.",
        },
        {
          type: "list",
          items: [
            "Acceso por índice: muy rápido, **O(1)**.",
            "Añadir o quitar al final: rápido en la práctica (O(1) amortizado).",
            "Insertar o borrar al principio o en medio: lento, **O(n)**, porque hay que desplazar los demás elementos.",
            "Buscar un valor sin saber su posición: **O(n)**, hay que recorrerlo.",
          ],
        },
        {
          type: "p",
          text: "Usa arrays cuando el orden importa y accedes por posición o recorres todos los elementos.",
        },
        { type: "h2", text: "Hash maps: buscar por clave al instante" },
        {
          type: "p",
          text: "Un **hash map** (diccionario en Python, `Map` u objeto en JavaScript) asocia **claves** con **valores**. Internamente aplica una función hash a la clave para saber dónde guardar el valor, de modo que buscar, insertar y borrar cuestan **O(1)** en promedio. Es probablemente la estructura más útil que existe para optimizar código.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// Contar cuántas veces aparece cada palabra
function frecuencias(palabras: string[]): Map<string, number> {
  const conteo = new Map<string, number>();
  for (const p of palabras) {
    conteo.set(p, (conteo.get(p) ?? 0) + 1);
  }
  return conteo;
}

const r = frecuencias(["sol", "mar", "sol", "luna", "sol"]);
console.log(r.get("sol")); // 3`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si te descubres buscando dentro de un array una y otra vez (por ejemplo, con `find` o `includes` dentro de un bucle), probablemente necesites un hash map o un `Set`. Pasar de O(n) a O(1) por búsqueda puede convertir un algoritmo O(n²) en O(n).",
        },
        {
          type: "p",
          text: "Los hash maps no garantizan un orden útil para ordenar (aunque `Map` en JavaScript conserva el orden de inserción) y sus claves deben poder compararse de forma fiable. Usarlos cuando necesitas buscar por un identificador, agrupar o contar.",
        },
        { type: "h2", text: "Pilas: último en entrar, primero en salir" },
        {
          type: "p",
          text: "Una **pila** (stack) funciona como una torre de platos: solo puedes añadir o quitar por arriba. Esto se llama **LIFO** (last in, first out). Sus operaciones principales son `push` (apilar) y `pop` (desapilar), ambas O(1). Las pilas aparecen en el botón «deshacer» de un editor, en el historial del navegador y en la propia ejecución de funciones: la **pila de llamadas** guarda qué función llamó a cuál.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// ¿Están bien balanceados los paréntesis?
function balanceado(texto: string): boolean {
  const pila: string[] = [];
  const pares: Record<string, string> = { ")": "(", "]": "[", "}": "{" };

  for (const c of texto) {
    if (c === "(" || c === "[" || c === "{") {
      pila.push(c);
    } else if (c in pares) {
      if (pila.pop() !== pares[c]) return false;
    }
  }
  return pila.length === 0;
}

console.log(balanceado("{[()]}")); // true
console.log(balanceado("([)]"));   // false`,
          caption: "Un uso clásico de pila: cada cierre debe corresponder a la apertura más reciente.",
        },
        { type: "h2", text: "Colas: primero en entrar, primero en salir" },
        {
          type: "p",
          text: "Una **cola** (queue) se comporta como la fila del supermercado: los elementos entran por el final y salen por el principio. Esto es **FIFO** (first in, first out). Las colas modelan tareas pendientes en orden de llegada: trabajos de impresión, mensajes por procesar o peticiones a un servidor. También son la base del recorrido en anchura de árboles y grafos.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "En JavaScript, usar `shift()` sobre un array para sacar el primer elemento es O(n), porque desplaza todos los demás. Para colas grandes, usa un índice de lectura que avance o una implementación de cola dedicada. En Python, usa `collections.deque` en lugar de `list.pop(0)`.",
        },
        { type: "h2", text: "Cómo elegir" },
        {
          type: "list",
          items: [
            "¿Necesitas orden y acceso por posición? **Array**.",
            "¿Necesitas buscar, agrupar o contar por una clave? **Hash map** (o `Set` si solo importa la pertenencia).",
            "¿Necesitas procesar primero lo más reciente o deshacer pasos? **Pila**.",
            "¿Necesitas procesar en orden de llegada? **Cola**.",
          ],
        },
        {
          type: "p",
          text: "Cuando te enfrentes a un problema nuevo, pregúntate qué operaciones harás con más frecuencia. La respuesta casi siempre te señala la estructura correcta.",
        },
      ],
      keyTakeaways: [
        "Los arrays dan acceso por índice en O(1), pero insertar o buscar en medio cuesta O(n).",
        "Los hash maps buscan, insertan y borran por clave en O(1) promedio: son la herramienta de optimización más común.",
        "Las pilas son LIFO y sirven para deshacer, balancear símbolos y gestionar llamadas.",
        "Las colas son FIFO y modelan trabajo en orden de llegada.",
        "Elige la estructura según las operaciones que más vas a repetir.",
      ],
    },
    {
      slug: "arboles-y-grafos-en-la-practica",
      title: "Árboles y grafos en la práctica",
      summary:
        "Entiende árboles y grafos con ejemplos reales: jerarquías, rutas y dependencias, y aprende a recorrerlos en profundidad y en anchura.",
      skillId: "estructuras-datos",
      level: "intermedio",
      minutes: 16,
      blocks: [
        {
          type: "p",
          text: "Muchos datos del mundo real no son una lista plana, sino una red de relaciones. Las carpetas de tu computadora forman una jerarquía; las ciudades conectadas por carreteras forman una red; las dependencias de un proyecto forman una cadena de «esto necesita aquello». Para modelarlos usamos **árboles** y **grafos**.",
        },
        { type: "h2", text: "Árboles: jerarquías" },
        {
          type: "p",
          text: "Un **árbol** es un conjunto de nodos donde cada nodo tiene un único padre, excepto la **raíz**, que no tiene ninguno. Los nodos sin hijos se llaman **hojas**. Ejemplos cotidianos: el sistema de archivos, el DOM de una página web, el organigrama de una empresa o los comentarios anidados de un foro.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `type Carpeta = { nombre: string; tamano: number; hijos: Carpeta[] };

// Tamaño total de una carpeta y todo su contenido
function tamanoTotal(c: Carpeta): number {
  let total = c.tamano;
  for (const hijo of c.hijos) {
    total += tamanoTotal(hijo);
  }
  return total;
}`,
          caption: "Los árboles se recorren de forma natural con recursión: el problema se repite en cada subárbol.",
        },
        {
          type: "p",
          text: "Un caso especial muy importante es el **árbol binario de búsqueda** (BST): cada nodo tiene como máximo dos hijos, y todos los valores a la izquierda son menores que el nodo, y todos los de la derecha, mayores. Gracias a esa regla, buscar un valor descarta la mitad del árbol en cada paso, lo que da **O(log n)** si el árbol está equilibrado. Si se desequilibra (por ejemplo, insertando valores ya ordenados), degenera en una lista y la búsqueda pasa a O(n). Por eso las bases de datos usan variantes autoequilibradas, como los árboles B.",
        },
        { type: "h2", text: "Grafos: redes de relaciones" },
        {
          type: "p",
          text: "Un **grafo** es un conjunto de **nodos** (o vértices) unidos por **aristas**. A diferencia de un árbol, puede tener ciclos y un nodo puede conectarse con cualquier otro. Un árbol es, de hecho, un tipo particular de grafo.",
        },
        {
          type: "list",
          items: [
            "**Dirigido o no dirigido**: «A sigue a B» en una red social es dirigido; «A es amigo de B» suele ser no dirigido.",
            "**Ponderado**: las aristas tienen un peso, como la distancia en kilómetros o el tiempo de viaje.",
            "**Cíclico o acíclico**: un grafo dirigido sin ciclos (DAG) modela dependencias, como tareas de un build o paquetes de npm.",
          ],
        },
        {
          type: "p",
          text: "La forma más común de representar un grafo en código es una **lista de adyacencia**: un hash map donde cada nodo apunta a la lista de sus vecinos. Es compacta y eficiente para grafos con pocas conexiones por nodo, que son la mayoría en la práctica.",
        },
        { type: "h2", text: "Recorridos: DFS y BFS" },
        {
          type: "p",
          text: "Casi todos los algoritmos sobre grafos se construyen sobre dos recorridos básicos. La **búsqueda en profundidad** (DFS) avanza por un camino hasta el final antes de retroceder; se implementa con recursión o con una pila. La **búsqueda en anchura** (BFS) visita primero todos los vecinos directos, luego los vecinos de los vecinos, y así por niveles; se implementa con una cola.",
        },
        {
          type: "code",
          lang: "typescript",
          code: `type Grafo = Map<string, string[]>;

// Menor número de saltos entre dos nodos (grafo no ponderado)
function distanciaMinima(g: Grafo, origen: string, destino: string): number {
  const visitados = new Set<string>([origen]);
  const cola: Array<[string, number]> = [[origen, 0]];
  let i = 0; // índice de lectura: evita shift(), que es O(n)

  while (i < cola.length) {
    const [nodo, dist] = cola[i++];
    if (nodo === destino) return dist;
    for (const vecino of g.get(nodo) ?? []) {
      if (!visitados.has(vecino)) {
        visitados.add(vecino);
        cola.push([vecino, dist + 1]);
      }
    }
  }
  return -1; // no hay camino
}

const red: Grafo = new Map([
  ["ana", ["beto", "carla"]],
  ["beto", ["dani"]],
  ["carla", ["dani"]],
  ["dani", ["eva"]],
  ["eva", []],
]);
console.log(distanciaMinima(red, "ana", "eva")); // 3`,
          caption: "BFS encuentra el camino más corto en número de aristas porque explora por niveles.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "En un grafo con ciclos, olvidar el conjunto de visitados provoca bucles infinitos. Marca cada nodo como visitado en cuanto lo añades a la cola o a la pila, no cuando lo procesas, para no encolarlo varias veces.",
        },
        { type: "h2", text: "Problemas reales que son grafos" },
        {
          type: "list",
          items: [
            "**Rutas en un mapa**: camino más corto con pesos, resuelto con el algoritmo de Dijkstra.",
            "**Orden de compilación o instalación**: ordenamiento topológico sobre un DAG de dependencias.",
            "**Detección de dependencias circulares**: buscar ciclos con DFS.",
            "**Recomendaciones sociales**: amigos de amigos a distancia 2 con BFS.",
            "**Rastreadores web**: las páginas son nodos y los enlaces, aristas.",
          ],
        },
        {
          type: "p",
          text: "La habilidad más valiosa aquí no es memorizar algoritmos, sino **reconocer** que un problema es un grafo. Cuando veas entidades conectadas entre sí y preguntas del tipo «¿se puede llegar?», «¿cuál es el camino más corto?» o «¿en qué orden?», piensa en nodos y aristas.",
        },
      ],
      keyTakeaways: [
        "Los árboles modelan jerarquías y se recorren de forma natural con recursión.",
        "Un árbol binario de búsqueda equilibrado busca en O(log n); desequilibrado, en O(n).",
        "Los grafos modelan redes; la lista de adyacencia es su representación más habitual.",
        "DFS usa pila o recursión; BFS usa cola y encuentra el camino más corto sin pesos.",
        "Lleva siempre un conjunto de visitados en grafos que pueden tener ciclos.",
      ],
    },
    {
      slug: "complejidad-big-o-busqueda-y-ordenamiento",
      title: "Complejidad Big O y algoritmos de búsqueda y ordenamiento",
      summary:
        "Aprende a estimar la eficiencia de tu código con Big O y conoce la búsqueda binaria y los principales algoritmos de ordenamiento.",
      skillId: "algoritmos",
      level: "intermedio",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "Dos programas pueden dar el mismo resultado y, sin embargo, uno tardar milisegundos y el otro horas cuando los datos crecen. La **notación Big O** te permite razonar sobre esa diferencia sin cronómetro: describe cómo crece el trabajo de un algoritmo a medida que crece el tamaño de la entrada, que llamamos **n**.",
        },
        { type: "h2", text: "Qué mide Big O" },
        {
          type: "p",
          text: "Big O no mide segundos, sino la **tasa de crecimiento**. Ignora constantes y términos pequeños, porque cuando n es grande lo que domina es la forma de la curva. Un algoritmo que hace `3n + 10` operaciones es O(n); uno que hace `n² + n` es O(n²). Normalmente se analiza el **peor caso**, porque es el que te garantiza un límite.",
        },
        {
          type: "list",
          items: [
            "**O(1)**, constante: acceder a un array por índice o a un hash map por clave.",
            "**O(log n)**, logarítmica: búsqueda binaria; duplicar los datos solo añade un paso.",
            "**O(n)**, lineal: recorrer una lista una vez.",
            "**O(n log n)**: los buenos algoritmos de ordenamiento.",
            "**O(n²)**, cuadrática: dos bucles anidados sobre los mismos datos.",
            "**O(2ⁿ)**, exponencial: probar todas las combinaciones; inviable salvo para n muy pequeño.",
          ],
        },
        {
          type: "p",
          text: "Para hacerte una idea: con un millón de elementos, O(log n) son unas 20 operaciones, O(n) un millón, O(n log n) unos 20 millones y O(n²) un billón. La diferencia entre la tercera y la cuarta es la diferencia entre una respuesta instantánea y un programa que nunca termina.",
        },
        { type: "h2", text: "Cómo calcularla a ojo" },
        {
          type: "list",
          ordered: true,
          items: [
            "Un bucle que recorre n elementos aporta un factor n.",
            "Bucles anidados se multiplican: dos bucles sobre n dan n².",
            "Pasos consecutivos se suman, y te quedas con el mayor: O(n) seguido de O(n²) es O(n²).",
            "Si en cada paso descartas la mitad de los datos, hay un factor log n.",
            "Cuidado con las operaciones ocultas: `includes`, `indexOf` o `in` sobre una lista son O(n) aunque parezcan una sola línea.",
          ],
        },
        { type: "h2", text: "Búsqueda lineal y búsqueda binaria" },
        {
          type: "p",
          text: "La **búsqueda lineal** revisa los elementos uno por uno: O(n), funciona con cualquier lista. La **búsqueda binaria** exige que la lista esté **ordenada**: compara con el elemento central y descarta la mitad donde el valor no puede estar. Repite hasta encontrarlo o quedarse sin elementos, en O(log n).",
        },
        {
          type: "code",
          lang: "python",
          code: `def busqueda_binaria(lista, objetivo):
    izq, der = 0, len(lista) - 1
    while izq <= der:
        medio = (izq + der) // 2
        if lista[medio] == objetivo:
            return medio
        if lista[medio] < objetivo:
            izq = medio + 1   # descartar la mitad izquierda
        else:
            der = medio - 1   # descartar la mitad derecha
    return -1


numeros = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print(busqueda_binaria(numeros, 23))  # 5
print(busqueda_binaria(numeros, 7))   # -1`,
          caption: "Con mil millones de elementos ordenados, la búsqueda binaria necesita como mucho unas 30 comparaciones.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los errores clásicos de la búsqueda binaria son de límites: usar `<` en lugar de `<=` en la condición, o asignar `izq = medio` en vez de `medio + 1`, lo que puede generar un bucle infinito. Pruébala siempre con listas de 0, 1 y 2 elementos.",
        },
        { type: "h2", text: "Algoritmos de ordenamiento" },
        {
          type: "p",
          text: "Ordenar es una de las operaciones más frecuentes, y también la puerta de entrada a otras optimizaciones, como la búsqueda binaria. Conviene conocer las ideas detrás de los algoritmos principales:",
        },
        {
          type: "list",
          items: [
            "**Ordenamiento por inserción**: toma cada elemento y lo coloca en su sitio dentro de la parte ya ordenada. O(n²) en general, pero muy rápido con listas pequeñas o casi ordenadas.",
            "**Burbuja y selección**: O(n²) y útiles sobre todo para aprender; rara vez se usan en producción.",
            "**Merge sort**: divide la lista en dos mitades, ordena cada una recursivamente y las mezcla. Siempre O(n log n) y **estable** (conserva el orden relativo de elementos iguales), pero usa memoria extra.",
            "**Quicksort**: elige un pivote y separa los menores y los mayores. O(n log n) en promedio y muy rápido en la práctica, aunque su peor caso es O(n²) si los pivotes son malos.",
          ],
        },
        {
          type: "p",
          text: "En el día a día no implementarás estos algoritmos: usarás el `sort` de tu lenguaje, que suele ser un híbrido muy optimizado (Python usa Timsort, que combina merge sort e inserción). Lo importante es saber que ordenar cuesta O(n log n) y tenerlo en cuenta en tus decisiones.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "En JavaScript, `sort()` sin argumentos compara como texto: `[10, 9, 1].sort()` da `[1, 10, 9]`. Para números, pasa siempre una función de comparación: `lista.sort((a, b) => a - b)`.",
        },
        { type: "h2", text: "Big O con criterio" },
        {
          type: "p",
          text: "Big O es una guía, no una ley absoluta. Para listas de diez elementos, un algoritmo O(n²) sencillo puede ser más rápido y legible que uno O(n log n) complejo. Úsala para detectar los cuellos de botella que importan cuando los datos crecen, y mide con datos reales antes de optimizar.",
        },
      ],
      keyTakeaways: [
        "Big O describe cómo crece el trabajo con el tamaño de la entrada, no el tiempo exacto.",
        "Los bucles anidados multiplican; los pasos consecutivos se suman y domina el mayor.",
        "La búsqueda binaria es O(log n), pero requiere datos ordenados y cuidado con los límites.",
        "Los buenos algoritmos de ordenamiento son O(n log n); usa el sort de tu lenguaje con el comparador correcto.",
        "Optimiza donde los datos crecen de verdad y mide antes de complicar el código.",
      ],
    },
  ],
};

export default track;
