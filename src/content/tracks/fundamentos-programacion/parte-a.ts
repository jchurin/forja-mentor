import type { Lesson } from "../../types";

/**
 * Parte A del temario guiado de Fundamentos de programación: "Primeros pasos" y el inicio de "Organizar el código".
 * Ver docs/curriculum/fundamentos-programacion.md y docs/LESSON_GUIDE.md.
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Primeros pasos ─────────────────────────────
  {
    slug: "programacion-que-es-programar",
    title: "Qué es programar (y por qué la computadora no adivina)",
    summary: "Qué es un programa, por qué la computadora necesita instrucciones sin huecos y qué tienen en común una receta de cocina y tu primer código.",
    skillId: "programacion",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar qué es un programa en términos de entrada, proceso y salida, y por qué hay que darle a la computadora instrucciones sin huecos.",
    blocks: [
      {
        type: "p",
        text: "Imagina que le pides a un amigo: «compra pan». Va a la panadería, elige uno cualquiera y vuelve. Si no hay pan, compra otra cosa o te llama. Tu amigo rellena solo todo lo que no le dijiste.",
      },
      {
        type: "p",
        text: "Una computadora no hace eso. Si le dices «compra pan» y no hay pan, se queda parada o hace algo absurdo. No tiene sentido común: hace exactamente lo que le dices, ni más ni menos, y a una velocidad enorme.",
      },
      {
        type: "term",
        term: "Programa",
        definition: "una lista de instrucciones escritas con total precisión para que una computadora las ejecute en orden, sin tener que adivinar nada.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una receta de cocina escrita para alguien que nunca cocinó y que la sigue al pie de la letra. Si la receta dice «hornea hasta que esté listo», esa persona no sabe qué es «listo». Necesita «hornea 25 minutos a 180 grados». Programar es escribir recetas así de exactas. La analogía se rompe en un punto: la computadora ni siquiera te pregunta si algo no está claro.",
      },
      { type: "h2", text: "Las tres partes de todo programa" },
      {
        type: "p",
        text: "Desde una calculadora hasta la app de tu banco, todo programa hace lo mismo: recibe datos, los transforma y entrega un resultado. Si entiendes esas tres partes, puedes describir cualquier programa antes de escribir una sola línea.",
      },
      {
        type: "diagram",
        caption: "Todo programa recibe datos, los procesa con pasos precisos y entrega un resultado.",
        layout: "flow",
        nodes: [
          { label: "Entrada", sub: "lo que escribe el usuario, un archivo" },
          { label: "Proceso", sub: "pasos, decisiones y repeticiones", highlight: true },
          { label: "Salida", sub: "un número, una pantalla, un correo" },
        ],
      },
      {
        type: "p",
        text: "En una app de delivery, la entrada es tu dirección y lo que pediste. El proceso calcula el precio, busca un repartidor y estima el tiempo. La salida es la pantalla que dice «llega en 30 minutos».",
      },
      {
        type: "check",
        question: "En una app que convierte pesos a dólares, ¿cuál es la entrada?",
        options: [
          "El resultado en dólares que aparece en pantalla cuando la app termina de hacer la cuenta.",
          "La cantidad de pesos que escribe la persona (y el valor del dólar del día).",
          "La multiplicación que hace la app con los pesos y la cotización para llegar al resultado.",
        ],
        answer: 1,
        explanation: "La entrada son los datos que el programa recibe: los pesos y la cotización. La multiplicación es el proceso y el monto en dólares es la salida.",
      },
      { type: "h2", text: "Tu primer programa" },
      {
        type: "p",
        text: "Los programas se escriben en un **lenguaje de programación**: un idioma con reglas estrictas que la computadora sabe ejecutar. En esta ruta usamos Python porque se lee casi como inglés. Las ideas sirven igual para cualquier otro lenguaje.",
      },
      {
        type: "code",
        lang: "python",
        code: `pesos = 5000          # entrada
cotizacion = 1250     # entrada: pesos por dólar
dolares = pesos / cotizacion   # proceso
print(dolares)        # salida: 4.0`,
        caption: "Cuatro líneas: dos datos de entrada, una cuenta y un resultado en pantalla.",
      },
      {
        type: "p",
        text: "Lo que va después de `#` es un **comentario**: una nota para personas que la computadora ignora. La palabra `print` muestra algo en pantalla. La barra `/` divide. La computadora ejecuta las líneas de arriba abajo, una por una.",
      },
      {
        type: "try",
        prompt: "Escribe en palabras, sin código, las instrucciones para «calcular la propina de una cuenta». Después busca los huecos: ¿qué pasa si la cuenta es cero? ¿De cuánto es la propina?",
        answer: "Una versión precisa: «recibe el total de la cuenta y el porcentaje de propina; multiplica el total por el porcentaje y divide por 100; muestra el resultado». Los huecos típicos: no decir el porcentaje, no decir qué hacer si el total es cero o negativo, no decir si se redondea. Cada hueco que no cierras es un caso que el programa no sabrá manejar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: creer que programar es memorizar comandos. Los comandos se buscan en dos segundos. Lo difícil, y lo que vas a practicar en esta ruta, es pensar el problema con precisión.",
      },
      {
        type: "check",
        question: "Un programa para repartir una cuenta entre amigos falla cuando alguien escribe 0 personas. ¿Qué pasó, en el fondo?",
        options: [
          "La computadora se equivocó al dividir, porque a veces falla con ciertos números.",
          "Quien escribió el programa no le dijo qué hacer en ese caso.",
          "Python no sabe dividir números enteros y por eso se cae con algunos valores.",
        ],
        answer: 1,
        explanation: "La computadora hizo exactamente lo que le pidieron: dividir por cero, que no tiene resultado. El hueco estaba en las instrucciones: nadie previó ese caso.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es un programa. En la próxima lección vas a ver cómo piensa alguien que programa hace años: los hábitos que le permiten pasar de un enunciado confuso a un plan claro, antes de tocar el teclado.",
      },
    ],
    keyTakeaways: [
      "Un programa es una lista de instrucciones precisas que la computadora ejecuta sin adivinar nada.",
      "Todo programa tiene entrada, proceso y salida.",
      "La computadora hace exactamente lo que le dices: cada caso que no previste es un caso que no sabrá manejar.",
      "Lo difícil de programar no es la sintaxis, sino pensar el problema con precisión.",
    ],
  },
  {
    slug: "programacion-como-piensa-un-programador",
    title: "Cómo piensa un programador",
    summary: "Los hábitos que usan quienes programan hace años: entender el problema, probar ejemplos a mano, descomponer y avanzar en pasos pequeños.",
    skillId: "programacion",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "pasar de un enunciado a un plan en pasos, probándolo a mano con un caso normal, uno vacío y uno extremo antes de escribir código.",
    blocks: [
      {
        type: "p",
        text: "Te piden: «calcula el promedio de las notas de un curso». Parece fácil, y muchos principiantes se lanzan a escribir código enseguida. A los diez minutos aparecen las dudas: ¿y si el curso no tiene notas? ¿Hay que redondear? ¿Una nota puede ser negativa?",
      },
      {
        type: "p",
        text: "Quien programa hace años no es más rápido porque teclea mejor. Es más rápido porque hace esas preguntas **antes** de escribir, y así no tiene que rehacer el trabajo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un carpintero: mide dos veces y corta una. Medir es barato; cortar mal una tabla cuesta caro. En programación, pensar el problema es medir, y escribir código es cortar.",
      },
      { type: "h2", text: "Cinco hábitos que ahorran horas" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Entender antes de escribir:** explica el problema con tus palabras. Si no puedes, todavía no puedes programarlo.",
          "**Probar ejemplos a mano:** resuelve en papel un caso normal, uno vacío y uno extremo.",
          "**Descomponer:** divide el problema grande en pasos pequeños.",
          "**Avanzar de a poco:** escribe unas líneas, ejecuta, comprueba, y recién ahí sigue.",
          "**Leer los errores como pistas:** un mensaje de error te dice dónde mirar; no es un juicio sobre ti.",
        ],
      },
      {
        type: "term",
        term: "Caso límite",
        definition: "una situación en el borde de lo esperado: una lista vacía, un cero, el número más grande posible. Es donde más se rompen los programas.",
      },
      {
        type: "check",
        question: "Vas a programar «descuento del 10 % para compras de más de $10.000». ¿Cuál de estos ejemplos es el caso límite más importante de probar?",
        options: [
          "Una compra de $50.000, bien por encima del mínimo.",
          "Una compra de exactamente $10.000.",
          "Una compra de $3.000, que no llega al mínimo.",
        ],
        answer: 1,
        explanation: "Los otros dos son casos claros. Con exactamente $10.000 aparece la duda real: «más de» ¿incluye los $10.000 o no? Ese es el borde donde suelen esconderse los errores.",
      },
      { type: "h2", text: "Del enunciado al plan" },
      {
        type: "p",
        text: "Vuelve al promedio. Primero resuelves las dudas: si no hay notas, el programa avisa que no hay promedio; no se redondea. Después escribes el plan en palabras: sumar las notas, contar cuántas hay y dividir. Recién entonces lo traduces a código.",
      },
      {
        type: "diagram",
        caption: "El código es el último paso, no el primero.",
        layout: "flow",
        nodes: [
          { label: "Entender", sub: "reformular y resolver dudas" },
          { label: "Ejemplos", sub: "normal, vacío, extremo" },
          { label: "Plan", sub: "pasos en palabras", highlight: true },
          { label: "Código", sub: "traducir el plan" },
          { label: "Probar", sub: "con los mismos ejemplos" },
        ],
      },
      {
        type: "code",
        lang: "python",
        code: `def promedio(notas):
    # Caso límite: sin notas no hay promedio
    if len(notas) == 0:
        return None
    # Sumar todas y dividir por la cantidad
    return sum(notas) / len(notas)

print(promedio([7, 8.5, 9]))  # 8.166666666666666
print(promedio([]))           # None`,
        caption: "Los comentarios son el plan; el código casi se escribe solo.",
      },
      {
        type: "p",
        text: "No te preocupes si todavía no entiendes cada palabra: `def` crea una función, `len` cuenta elementos y `sum` los suma. Lo importante es ver que los comentarios son el plan, y que el caso vacío se pensó antes de que fallara.",
      },
      {
        type: "try",
        prompt: "Te piden: «encuentra el producto más caro de un carrito». Antes de pensar en código, escribe tres ejemplos para probar: uno normal, uno vacío y uno extremo.",
        answer: "Por ejemplo: normal, un carrito con [1500, 300, 8000], el más caro es 8000. Vacío: un carrito sin productos, hay que decidir qué responder (nada, o un aviso). Extremo: dos productos empatados en el precio más alto, o un carrito con un solo producto. Cada ejemplo te obliga a decidir algo que el enunciado no decía.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Escribe el plan como comentarios antes de programar. Si los comentarios tienen sentido solos, el código sale casi directo y además queda explicado para quien lo lea después.",
      },
      {
        type: "check",
        question: "Escribiste 80 líneas de corrido, ejecutas y aparecen tres errores. ¿Qué hábito te habría ahorrado este momento?",
        options: [
          "Escribir más rápido, para llegar antes al final y tener más tiempo para corregir todo junto.",
          "Avanzar de a poco: escribir unas líneas, ejecutar y comprobar antes de seguir.",
          "Usar un lenguaje distinto, que marque menos errores al ejecutar un programa largo.",
        ],
        answer: 1,
        explanation: "Encontrar un error en cinco líneas nuevas es fácil; en ochenta, es buscar una aguja en un pajar. Avanzar en pasos pequeños mantiene el error siempre cerca.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Para escribir cualquier plan necesitas que el programa recuerde datos: el total, las notas, el nombre del cliente. En la próxima lección vas a ver cómo se guardan con variables y qué tipos de datos existen.",
      },
    ],
    keyTakeaways: [
      "Entiende el problema y resuelve sus dudas antes de escribir código.",
      "Prueba siempre a mano un caso normal, uno vacío y uno extremo.",
      "Los casos límite, como el cero o la lista vacía, son donde más se rompen los programas.",
      "Avanza en pasos pequeños: escribe poco, ejecuta y comprueba.",
    ],
  },
  {
    slug: "programacion-variables-y-tipos",
    title: "Variables y tipos de datos",
    summary: "Cómo un programa recuerda datos con variables, qué tipos de datos existen y por qué «5» no es lo mismo que 5.",
    skillId: "programacion",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "guardar datos en variables con buenos nombres, decir de qué tipo es cada valor y convertir texto en número cuando hace falta.",
    blocks: [
      {
        type: "p",
        text: "Tu programa de propinas necesita recordar el total de la cuenta mientras hace las cuentas. Y si pregunta «¿cuántas personas son?», tiene que guardar la respuesta para usarla después. ¿Dónde guarda un programa lo que necesita recordar?",
      },
      {
        type: "term",
        term: "Variable",
        definition: "un nombre que apunta a un valor guardado en la memoria de la computadora, para poder usarlo y cambiarlo más tarde.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una etiqueta pegada a un dato. Cuando escribes `total = 2500`, pegas la etiqueta «total» sobre el valor 2500. Si después escribes `total = 3000`, despegas la etiqueta y la pegas sobre el 3000. Es más fiel que pensar en una caja, porque dos etiquetas pueden señalar el mismo dato.",
      },
      { type: "h2", text: "Guardar y cambiar valores" },
      {
        type: "code",
        lang: "python",
        code: `total_cuenta = 2500
personas = 4
por_persona = total_cuenta / personas
print(por_persona)      # 625.0

personas = 5            # la etiqueta ahora apunta a 5
print(total_cuenta / personas)  # 500.0`,
        caption: "El signo = no significa «igual»: significa «guarda este valor con este nombre».",
      },
      {
        type: "p",
        text: "El nombre importa mucho. `x` no dice nada; `total_cuenta` dice exactamente qué guarda. En Python los nombres van en minúsculas con guiones bajos, sin espacios ni tildes.",
      },
      { type: "h2", text: "Cada valor tiene un tipo" },
      {
        type: "term",
        term: "Tipo de dato",
        definition: "la clase de valor que es algo: un número, un texto, un verdadero o falso. El tipo decide qué operaciones tienen sentido con ese valor.",
      },
      {
        type: "compare",
        caption: "Los tipos que vas a usar todos los días en Python",
        columns: ["Ejemplo", "Para qué sirve"],
        rows: [
          { label: "Entero (`int`)", values: ["`42`, `-3`", "Contar cosas: personas, productos"] },
          { label: "Decimal (`float`)", values: ["`3.14`, `625.0`", "Medidas y resultados de divisiones"] },
          { label: "Texto (`str`)", values: ["`\"Lucía\"`, `\"5\"`", "Nombres, mensajes, lo que escribe el usuario"] },
          { label: "Booleano (`bool`)", values: ["`True`, `False`", "Respuestas de sí o no"] },
          { label: "Nada (`None`)", values: ["`None`", "Indicar que todavía no hay valor"] },
        ],
      },
      {
        type: "check",
        question: "¿De qué tipo es el valor `\"25\"` (con comillas)?",
        options: [
          "Entero, porque está formado solo por dígitos.",
          "Texto, porque está entre comillas.",
          "Decimal, porque se puede dividir.",
        ],
        answer: 1,
        explanation: "Las comillas lo convierten en texto. Para la computadora, `\"25\"` son dos caracteres, un 2 y un 5, igual que `\"ab\"`. No puede hacer cuentas con eso hasta que lo conviertas.",
      },
      { type: "h2", text: "La trampa más común: texto que parece número" },
      {
        type: "p",
        text: "Todo lo que escribe una persona en el teclado llega como texto, aunque sean dígitos. Si sumas dos textos, Python los pega uno detrás de otro. Para hacer cuentas, primero tienes que convertir.",
      },
      {
        type: "code",
        lang: "python",
        code: `respuesta = input("¿Cuántas personas son? ")  # el usuario escribe 4
print(type(respuesta))      # <class 'str'>
print(respuesta + "1")      # 41  (pegó dos textos)

personas = int(respuesta)   # convertir texto a entero
print(personas + 1)         # 5`,
        caption: "`input` siempre devuelve texto; `int()` y `float()` lo convierten en número.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cada lenguaje trata esto distinto. Python se niega a sumar `\"5\" + 1` y avisa con un error. JavaScript, en cambio, devuelve `\"51\"` sin quejarse. Por eso conviene convertir siempre de forma explícita, en cualquier lenguaje.",
      },
      {
        type: "p",
        text: "Otra sorpresa: los decimales no siempre son exactos. En casi todos los lenguajes, `0.1 + 0.2` da `0.30000000000000004`. Para la mayoría de las cuentas no importa, pero con dinero sí; lo verás en la lección de errores comunes.",
      },
      {
        type: "term",
        term: "Tipado dinámico y estático",
        definition: "en lenguajes dinámicos, como Python, los tipos se revisan mientras el programa corre. En los estáticos, como TypeScript o Java, se revisan antes de ejecutarlo.",
      },
      {
        type: "try",
        prompt: "Sin ejecutarlo, ¿qué muestra cada línea? `print(\"3\" * 2)`, `print(3 * 2)` y `print(int(\"3\") * 2)`.",
        answer: "`\"3\" * 2` muestra `33`, porque multiplicar un texto lo repite. `3 * 2` muestra `6`. `int(\"3\") * 2` también muestra `6`, porque primero convierte el texto a número. El mismo símbolo hace cosas distintas según el tipo.",
      },
      {
        type: "check",
        question: "Un formulario pide la edad y el programa calcula `edad + 1` para mostrar la del año que viene. Falla. ¿Cuál es la causa más probable?",
        options: [
          "La variable se llama mal y Python no la reconoce cuando intenta hacer la suma.",
          "La edad llegó como texto y hay que convertirla con `int()` antes de sumar.",
          "Python no permite sumar 1 a una variable; hay que usar una función especial para eso.",
        ],
        answer: 1,
        explanation: "Lo que llega de un formulario o del teclado es texto. Con `int(edad) + 1` el programa hace la cuenta que querías.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes guardar datos y saber de qué tipo son. Pero un programa que siempre hace lo mismo sirve de poco. En la próxima lección vas a ver cómo hacer que decida según los datos: los condicionales.",
      },
    ],
    keyTakeaways: [
      "Una variable es un nombre que apunta a un valor; elige nombres que digan qué guarda.",
      "Cada valor tiene un tipo (entero, decimal, texto, booleano, None) que decide qué puedes hacer con él.",
      "Lo que escribe el usuario llega como texto: conviértelo con `int()` o `float()` antes de hacer cuentas.",
      "Los decimales no siempre son exactos: `0.1 + 0.2` no da exactamente `0.3`.",
    ],
  },
  {
    slug: "programacion-condicionales",
    title: "Condicionales: que el programa decida",
    summary: "Cómo un programa toma decisiones con if, elif y else, cómo combinar condiciones y por qué hay que probar los valores frontera.",
    skillId: "programacion",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "escribir un `if`/`elif`/`else` con condiciones combinadas y comprobar que los valores frontera caen en el caso correcto.",
    blocks: [
      {
        type: "p",
        text: "Una tienda online cobra el envío, salvo en compras de $20.000 o más, que tienen envío gratis. El programa tiene que mirar el total y elegir uno de dos caminos. Hasta ahora tus programas iban siempre en línea recta; ahora necesitan decidir.",
      },
      {
        type: "term",
        term: "Condicional",
        definition: "una instrucción que ejecuta un bloque de código solo si se cumple una condición, y otro bloque (o ninguno) si no se cumple.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un cruce de caminos con un cartel: «si llueve, ve por el túnel; si no, por el parque». Quien camina mira el cielo y toma solo uno de los dos caminos. El condicional es ese cartel.",
      },
      { type: "h2", text: "if, elif y else" },
      {
        type: "code",
        lang: "python",
        code: `def costo_envio(total):
    if total >= 20000:
        return 0          # envío gratis
    elif total >= 10000:
        return 1500       # envío con descuento
    else:
        return 3000       # envío normal

print(costo_envio(25000))  # 0
print(costo_envio(12000))  # 1500
print(costo_envio(5000))   # 3000`,
        caption: "Python revisa las condiciones de arriba abajo y ejecuta solo la primera que se cumple.",
      },
      {
        type: "p",
        text: "`if` significa «si», `elif` es «si no, pero si…» y `else` es «en cualquier otro caso». Lo que va dentro de cada camino se escribe con sangría: cuatro espacios a la derecha. En Python esa sangría no es decoración; marca qué líneas pertenecen a cada camino.",
      },
      {
        type: "term",
        term: "Comparación",
        definition: "una pregunta que da `True` o `False`: `==` (igual), `!=` (distinto), `<`, `>`, `<=` (menor o igual), `>=` (mayor o igual).",
      },
      {
        type: "check",
        question: "Con la función de arriba, ¿cuánto cuesta el envío de una compra de exactamente $20.000?",
        options: [
          "3000, porque 20.000 no es mayor que 20.000 y la regla pide superar ese monto.",
          "0, porque la condición es `>=` y 20.000 es mayor o igual que 20.000.",
          "1500, porque cae en el segundo caso, el de las compras medianas.",
        ],
        answer: 1,
        explanation: "`>=` incluye el valor exacto. Si hubieras escrito `>`, la compra de $20.000 pagaría envío. Esa diferencia de un símbolo es la fuente de muchísimos errores reales.",
      },
      { type: "h2", text: "El orden importa" },
      {
        type: "p",
        text: "Como solo se ejecuta la primera condición verdadera, el orden cambia el resultado. Si pones primero `total >= 10000`, una compra de $25.000 entra ahí y nunca llega al envío gratis.",
      },
      {
        type: "try",
        prompt: "Prueba mentalmente la función con los valores frontera: 9.999, 10.000, 19.999 y 20.000. ¿Qué costo da cada uno? ¿Coincide con lo que pediría la tienda?",
        answer: "9.999 → 3000 (envío normal). 10.000 → 1500 (descuento). 19.999 → 1500. 20.000 → 0 (gratis). Los valores justo en el borde y uno menos son los que revelan si usaste `>` o `>=` donde correspondía.",
      },
      { type: "h2", text: "Combinar condiciones: and, or, not" },
      {
        type: "p",
        text: "A veces una decisión depende de varias cosas. Para eso existen `and` (las dos deben cumplirse), `or` (alcanza con una) y `not` (invierte la respuesta).",
      },
      {
        type: "code",
        lang: "python",
        code: `es_socio = True
total = 8000

if es_socio and total >= 5000:
    print("Envío gratis por ser socio")

dia = "sábado"
if dia == "sábado" or dia == "domingo":
    print("Entrega el lunes")`,
        caption: "Ojo: en Python se compara con `==`. Un solo `=` guarda un valor, no compara.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir `if dia == \"sábado\" or \"domingo\"`. Parece correcto en castellano, pero Python lo lee como «día es sábado, o el texto domingo», y un texto no vacío cuenta como verdadero. La condición se cumple siempre. Hay que repetir la comparación completa en cada lado.",
      },
      {
        type: "check",
        question: "Una app de cine da descuento a menores de 12 o mayores de 65. ¿Qué condición es correcta?",
        options: [
          "`edad < 12 and edad > 65`",
          "`edad < 12 or edad > 65`",
          "`edad < 12 or > 65`",
        ],
        answer: 1,
        explanation: "Nadie es a la vez menor de 12 y mayor de 65, así que con `and` nunca habría descuento. Con `or` alcanza con una de las dos. La tercera opción ni siquiera es código válido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes hacer que tu programa decida. El siguiente paso es que repita: calcular el envío de cien pedidos sin copiar cien veces el mismo código. Para eso están los bucles.",
      },
    ],
    keyTakeaways: [
      "Un condicional elige qué bloque ejecutar según si una condición es verdadera.",
      "Las condiciones se revisan de arriba abajo y solo se ejecuta la primera que se cumple: el orden importa.",
      "Prueba siempre los valores frontera: ahí se nota la diferencia entre `>` y `>=`.",
      "`and` exige las dos condiciones, `or` alcanza con una; repite la comparación completa en cada lado.",
    ],
  },
  {
    slug: "programacion-bucles",
    title: "Bucles: repetir sin copiar y pegar",
    summary: "Cómo repetir trabajo con for y while, cuándo usar cada uno y cómo evitar el bucle infinito que deja tu programa colgado.",
    skillId: "programacion",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "recorrer una lista con `for`, repetir con `while` hasta que algo cambie y evitar el bucle infinito.",
    blocks: [
      {
        type: "p",
        text: "Tienes los precios de los productos de un carrito y quieres el total. Si son tres, podrías sumarlos a mano en el código. Pero un carrito puede tener 2 productos o 200. No puedes escribir una línea por producto: necesitas que el programa repita la suma tantas veces como haga falta.",
      },
      {
        type: "term",
        term: "Bucle",
        definition: "un bloque de código que se repite varias veces: una vez por cada elemento de una colección, o mientras se cumpla una condición.",
      },
      {
        type: "term",
        term: "Lista",
        definition: "una colección de valores en orden, escrita entre corchetes: `[1500, 300, 8000]`. La vas a estudiar a fondo más adelante.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un cajero de supermercado. No tiene una instrucción distinta para cada producto: tiene una sola, «pasa el producto por el lector y suma su precio», y la repite hasta que la cinta queda vacía. Eso es un bucle `for`.",
      },
      { type: "h2", text: "for: una vuelta por cada elemento" },
      {
        type: "code",
        lang: "python",
        code: `precios = [1500, 300, 8000, 1200]
total = 0

for precio in precios:
    total = total + precio   # se repite 4 veces

print(total)  # 11000`,
        caption: "En cada vuelta, `precio` toma el siguiente valor de la lista.",
      },
      {
        type: "p",
        text: "Léelo así: «para cada precio en la lista de precios, súmalo al total». En la primera vuelta `precio` vale 1500, en la segunda 300, y así hasta el final. El bucle termina solo cuando se acaban los elementos.",
      },
      {
        type: "check",
        question: "¿Qué pasaría si escribieras `total = 0` **dentro** del bucle, en la línea anterior a la suma?",
        options: [
          "Nada distinto: daría 11000 igual, porque la suma se hace después de la asignación.",
          "El total volvería a cero en cada vuelta y al final valdría solo el último precio, 1200.",
          "Daría error porque `total` no existe todavía cuando el bucle intenta sumarle el primer precio.",
        ],
        answer: 1,
        explanation: "Todo lo que está dentro del bucle se repite. Si reinicias el total en cada vuelta, borras lo acumulado. Lo que debe hacerse una sola vez va antes del bucle.",
      },
      {
        type: "p",
        text: "Si lo que necesitas es repetir un número de veces, `range` genera los números por ti. `for i in range(3)` da tres vueltas, con `i` valiendo 0, 1 y 2. Fíjate en que empieza en 0 y no llega al 3.",
      },
      { type: "h2", text: "while: repetir mientras algo sea cierto" },
      {
        type: "p",
        text: "A veces no sabes cuántas vueltas habrá. Por ejemplo: tienes $100.000 ahorrados, gastas $30.000 por mes, ¿cuántos meses te duran? Ahí usas `while`, que repite mientras una condición sea verdadera.",
      },
      {
        type: "code",
        lang: "python",
        code: `saldo = 100000
meses = 0

while saldo > 0:
    saldo = saldo - 30000
    meses = meses + 1

print(meses)  # 4`,
        caption: "Antes de cada vuelta, Python revisa la condición. Cuando es falsa, sale del bucle.",
      },
      {
        type: "compare",
        caption: "Cuándo usar cada bucle",
        columns: ["for", "while"],
        rows: [
          { label: "Úsalo cuando…", values: ["Recorres una colección o sabes cuántas vueltas son", "Repites hasta que algo cambie y no sabes cuándo"] },
          { label: "Ejemplo", values: ["Sumar los precios de un carrito", "Pedir una contraseña hasta que sea correcta"] },
          { label: "Riesgo", values: ["Bajo: termina solo", "Bucle infinito si la condición nunca cambia"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "El error clásico con `while` es el **bucle infinito**: si olvidas la línea que cambia el saldo, la condición `saldo > 0` es verdadera para siempre y el programa queda colgado. Antes de escribir un `while`, pregúntate qué cambia en cada vuelta para que algún día termine. Si te pasa, `Ctrl + C` detiene el programa.",
      },
      {
        type: "try",
        prompt: "Escribe un bucle que cuente cuántos precios del carrito `[1500, 300, 8000, 1200]` son mayores a 1000. Pista: combina `for` con un `if`.",
        answer: "Una solución: `caros = 0`, luego `for precio in precios:` y dentro `if precio > 1000:` y `caros = caros + 1`. Al final `print(caros)` muestra 3. Combinar bucles con condicionales es la base de casi todo lo que vas a programar.",
      },
      {
        type: "check",
        question: "Quieres pedirle al usuario un número hasta que escriba uno entre 1 y 10. ¿Qué bucle conviene?",
        options: [
          "Un `for` con `range(10)`, porque hay 10 números válidos.",
          "Un `while` que repita mientras el número no esté entre 1 y 10.",
          "No hace falta un bucle: alcanza con un `if` que revise el número una vez.",
        ],
        answer: 1,
        explanation: "No sabes cuántas veces se va a equivocar el usuario: pueden ser cero o veinte. Cuando la cantidad de vueltas depende de algo que cambia, `while` es lo natural. Un `if` solo preguntaría una vez.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con variables, condicionales y bucles ya puedes escribir cualquier programa. El problema es que, si todo va de corrido, pronto se vuelve imposible de leer. En el próximo módulo vas a aprender a organizarlo, empezando por las funciones.",
      },
    ],
    keyTakeaways: [
      "Un bucle repite código sin copiarlo: una vez por elemento (`for`) o mientras algo sea cierto (`while`).",
      "Lo que debe pasar una sola vez, como inicializar un total, va antes del bucle.",
      "`range(n)` da n vueltas, contando desde 0 hasta n − 1.",
      "Todo `while` necesita algo que cambie en cada vuelta; si no, es un bucle infinito.",
    ],
  },
  // ───────────────────────────── Organizar el código ─────────────────────────────
  {
    slug: "programacion-funciones",
    title: "Funciones: ponerle nombre a un trabajo",
    summary: "Qué es una función, cómo recibe datos con parámetros y devuelve un resultado, y por qué su contrato importa más que lo que hace por dentro.",
    skillId: "programacion",
    level: "principiante",
    minutes: 7,
    module: "Organizar el código",
    objective: "escribir una función con parámetros y valor de retorno, y explicar su contrato: qué recibe y qué devuelve.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda calcula el precio con descuento en tres lugares: el carrito, el correo de confirmación y la factura. Copiaste la misma cuenta en los tres. Un día cambia la regla del descuento y la arreglas en dos lugares, pero te olvidas del tercero. Ahora la factura dice un precio y el carrito otro.",
      },
      {
        type: "term",
        term: "Función",
        definition: "un bloque de código con nombre que hace un trabajo concreto. Lo escribes una vez y lo usas (lo «llamas») todas las veces que quieras.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una licuadora. Le pones frutas (la entrada), aprietas un botón y te da un jugo (la salida). No necesitas saber cómo está hecho el motor para usarla. Una función es igual: quien la usa solo necesita saber qué le pone y qué le devuelve.",
      },
      { type: "h2", text: "Anatomía de una función" },
      {
        type: "code",
        lang: "python",
        code: `def precio_con_descuento(precio, porcentaje):
    descuento = precio * porcentaje / 100
    return precio - descuento

carrito = precio_con_descuento(8000, 25)
factura = precio_con_descuento(8000, 25)
print(carrito, factura)  # 6000.0 6000.0`,
        caption: "Si la regla cambia, la arreglas en un solo lugar y los tres usos quedan al día.",
      },
      {
        type: "list",
        items: [
          "`def` avisa que vas a definir una función, y después va su nombre.",
          "Entre paréntesis van los **parámetros**: los datos que la función necesita recibir.",
          "`return` devuelve el resultado a quien la llamó y termina la función.",
          "Al llamarla, `precio_con_descuento(8000, 25)`, los valores reales se llaman **argumentos**.",
        ],
      },
      {
        type: "term",
        term: "Parámetro y valor de retorno",
        definition: "el parámetro es el nombre de un dato que la función recibe; el valor de retorno es el resultado que devuelve con `return`.",
      },
      {
        type: "check",
        question: "Una función termina con `print(resultado)` en lugar de `return resultado`. ¿Qué problema trae?",
        options: [
          "Ninguno: mostrar y devolver es lo mismo, porque en los dos casos el valor sale de la función.",
          "El resultado se ve en pantalla, pero quien llama no puede guardarlo ni usarlo en otra cuenta.",
          "La función no se puede llamar más de una vez, porque `print` la deja terminada para siempre.",
        ],
        answer: 1,
        explanation: "`print` solo muestra; la función devuelve `None`. Si haces `total = mi_funcion(...)`, `total` queda en `None`. Para usar el resultado en otra parte del programa necesitas `return`.",
      },
      { type: "h2", text: "El contrato de una función" },
      {
        type: "term",
        term: "Contrato",
        definition: "lo que una función promete: qué recibe, qué devuelve y qué hace si algo no tiene sentido. Quien la usa confía en eso sin mirar el código de adentro.",
      },
      {
        type: "p",
        text: "Un buen contrato se nota en el nombre. `precio_con_descuento` dice qué devuelve. Un nombre como `calcular` o `procesar` obliga a abrir la función para entenderla. Usa un verbo o una descripción del resultado, y que el nombre diga una sola cosa.",
      },
      {
        type: "compare",
        caption: "Señales de una función bien hecha",
        columns: ["Bien", "A revisar"],
        rows: [
          { label: "Nombre", values: ["`precio_con_descuento`", "`hacer_cosas`, `f2`"] },
          { label: "Tamaño", values: ["Cabe en la pantalla", "Hay que bajar varias veces para leerla"] },
          { label: "Datos", values: ["Recibe todo por parámetros", "Usa variables sueltas de afuera"] },
          { label: "Tarea", values: ["Una sola", "Calcula, guarda y manda un correo"] },
        ],
      },
      {
        type: "try",
        prompt: "Escribe una función `propina(total, porcentaje)` que devuelva el monto de la propina. ¿Qué devuelve `propina(20000, 10)`?",
        answer: "Por ejemplo: `def propina(total, porcentaje):` y dentro `return total * porcentaje / 100`. `propina(20000, 10)` devuelve `2000.0`. Si mañana quieres redondear la propina, lo cambias solo ahí.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Las variables creadas dentro de una función solo existen ahí adentro. `descuento` no se puede usar fuera de `precio_con_descuento`. Eso es bueno: cada función tiene su propio espacio y no pisa los datos de las demás.",
      },
      {
        type: "check",
        question: "Ves este nombre en el código de tu equipo: `def validar_y_guardar_y_avisar(usuario)`. ¿Qué te dice?",
        options: [
          "Que es una función muy completa y conviene copiar el estilo en el resto del código.",
          "Que probablemente hace tres trabajos distintos y conviene dividirla en tres funciones.",
          "Que el nombre es demasiado largo, pero la función está bien; basta con acortarlo a `procesar`.",
        ],
        answer: 1,
        explanation: "Si para describir una función necesitas varias «y», casi siempre son varias funciones. Separadas, cada una se entiende, se prueba y se reutiliza por su cuenta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "No todas las funciones son iguales. Algunas solo calculan y otras guardan datos, mandan correos o muestran cosas. En la próxima lección vas a ver por qué conviene separar esos dos tipos.",
      },
    ],
    keyTakeaways: [
      "Una función agrupa un trabajo bajo un nombre para escribirlo una vez y usarlo muchas.",
      "Recibe datos por parámetros y entrega el resultado con `return`; `print` solo muestra.",
      "El contrato (qué recibe y qué devuelve) es lo que quien la usa necesita saber.",
      "Una buena función hace una sola cosa y su nombre lo dice.",
    ],
  },
  {
    slug: "programacion-funciones-puras-y-efectos",
    title: "Calcular o hacer: funciones puras y efectos",
    summary: "La diferencia entre una función que solo calcula y una que cambia el mundo exterior, y por qué conviene separarlas.",
    skillId: "programacion",
    level: "principiante",
    minutes: 7,
    module: "Organizar el código",
    objective: "distinguir una función pura de una con efectos secundarios y separar la lógica de lo que toca el mundo exterior.",
    blocks: [
      {
        type: "p",
        text: "Quieres comprobar que la función que calcula el total de un pedido funciona bien. La ejecutas para probarla y… le manda un correo real a un cliente y guarda un pedido falso en la base de datos. Probar algo tan simple como una cuenta se volvió peligroso.",
      },
      {
        type: "p",
        text: "El problema no es la cuenta: es que la misma función calcula **y** hace cosas en el mundo exterior. Separar esas dos partes es uno de los hábitos que más distinguen al código profesional.",
      },
      {
        type: "term",
        term: "Función pura",
        definition: "una función que solo usa sus parámetros para calcular un resultado y no cambia nada fuera de ella. Con la misma entrada, siempre devuelve lo mismo.",
      },
      {
        type: "term",
        term: "Efecto secundario",
        definition: "cualquier cosa que una función hace fuera de sí misma: mostrar en pantalla, guardar un archivo, mandar un correo, cambiar una variable externa o leer la hora.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una calculadora y una impresora. La calculadora, con 2 + 2, siempre da 4 y no deja rastro. La impresora gasta papel y tinta cada vez que la usas: eso no se deshace. Las funciones puras son calculadoras; las que tienen efectos, impresoras.",
      },
      { type: "h2", text: "Cómo se ven en código" },
      {
        type: "code",
        lang: "python",
        code: `# Pura: solo calcula
def total_pedido(precios, envio):
    return sum(precios) + envio

# Con efectos: muestra en pantalla y guarda en un archivo
def registrar_pedido(total):
    print(f"Pedido por {total}")
    with open("pedidos.txt", "a") as archivo:
        archivo.write(f"{total}\\n")`,
        caption: "La primera puedes llamarla mil veces sin consecuencias; la segunda deja rastro cada vez.",
      },
      {
        type: "p",
        text: "`f\"Pedido por {total}\"` es un texto con un valor adentro: Python reemplaza `{total}` por el número. `open(..., \"a\")` abre un archivo para agregar líneas al final. No hace falta que memorices esto ahora; mira qué tipo de función es cada una.",
      },
      {
        type: "check",
        question: "¿Cuál de estas funciones es pura?",
        options: [
          "Una que devuelve la fecha de hoy.",
          "Una que recibe un precio y devuelve el precio con IVA.",
          "Una que suma 1 a un contador guardado fuera de la función.",
        ],
        answer: 1,
        explanation: "La del IVA depende solo de su parámetro y no toca nada externo. La de la fecha devuelve algo distinto cada día, y la del contador cambia una variable de afuera: las dos tienen efectos.",
      },
      { type: "h2", text: "El patrón: calcular por un lado, hacer por otro" },
      {
        type: "p",
        text: "Los efectos son necesarios: un programa que nunca muestra ni guarda nada no le sirve a nadie. La idea no es eliminarlos, sino juntarlos en pocas funciones pequeñas y dejar toda la lógica, las reglas y las cuentas, en funciones puras.",
      },
      {
        type: "diagram",
        caption: "La lógica pura queda en el centro; los efectos, en el borde, en pocas funciones.",
        layout: "nested",
        root: {
          label: "Tu programa",
          children: [
            { label: "Lógica pura", sub: "descuentos, envío, totales", highlight: true },
            { label: "Efectos", sub: "pantalla, archivos, correos, red" },
          ],
        },
      },
      {
        type: "list",
        items: [
          "Las funciones puras se prueban con una línea: «con esta entrada, espero esta salida».",
          "Se pueden reutilizar en cualquier parte sin miedo a consecuencias.",
          "Si algo sale mal, sabes que el error está en la cuenta, no en un archivo o en la red.",
        ],
      },
      {
        type: "try",
        prompt: "Esta función mezcla todo: `def cobrar(precios): total = sum(precios) * 1.21; print(total); return total`. ¿Cómo la dividirías en una parte pura y otra con efectos?",
        answer: "Una parte pura: `def total_con_iva(precios): return sum(precios) * 1.21`. Una parte con efectos, mínima: `def mostrar_total(total): print(total)`. Quien coordina las llama en orden: `mostrar_total(total_con_iva(precios))`. Ahora puedes probar la cuenta sin que se imprima nada.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un efecto escondido muy común: modificar una lista que llegó como parámetro. Si una función hace `precios.append(0)`, la lista de quien la llamó también cambia. Si necesitas una versión modificada, crea una lista nueva y devuélvela.",
      },
      {
        type: "check",
        question: "Tu equipo quiere probar la regla «envío gratis desde $20.000» sin mandar correos ni tocar la base de datos. ¿Qué diseño lo permite?",
        options: [
          "Una sola función `procesar_pedido` que calcula el envío, guarda el pedido y manda el correo al cliente.",
          "Una función pura `costo_envio(total)` y, aparte, funciones pequeñas que guardan y mandan el correo.",
          "Probar todo junto en la base de datos real, con cuidado de borrar después los pedidos de prueba.",
        ],
        answer: 1,
        explanation: "Con la regla aislada en una función pura, la pruebas con números y nada más. Mezclada con efectos, cada prueba manda correos o ensucia datos reales.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes escribir funciones y separar el cálculo de los efectos. Ahora toca usarlas para lo que mejor hacen: partir un problema grande en piezas pequeñas que puedas resolver de a una.",
      },
    ],
    keyTakeaways: [
      "Una función pura depende solo de sus parámetros y no cambia nada afuera.",
      "Un efecto secundario es cualquier cosa que toca el mundo exterior: pantalla, archivos, red, variables externas.",
      "Los efectos son necesarios: júntalos en pocas funciones pequeñas y deja la lógica en funciones puras.",
      "Modificar una lista recibida por parámetro es un efecto escondido: mejor devuelve una nueva.",
    ],
  },
  {
    slug: "programacion-descomponer-problemas",
    title: "Descomponer un problema grande",
    summary: "Cómo atacar un problema que abruma: describirlo en pasos de alto nivel y convertir cada paso en una función pequeña con nombre propio.",
    skillId: "programacion",
    level: "principiante",
    minutes: 8,
    module: "Organizar el código",
    objective: "dividir un problema en pasos de alto nivel y convertir cada paso en una función pequeña con nombre propio.",
    blocks: [
      {
        type: "p",
        text: "Te piden un resumen mensual de gastos para una app de finanzas: a partir de todos los movimientos de una persona, mostrar cuánto gastó en cada categoría durante un mes. Miras el enunciado y no sabes por dónde empezar. Es normal: el problema es demasiado grande para pensarlo de una vez.",
      },
      {
        type: "term",
        term: "Descomposición",
        definition: "dividir un problema grande en problemas más pequeños, cada uno fácil de entender, resolver y probar por separado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en mudarte de casa. «Mudarme» abruma. Pero «embalar la cocina», «embalar el dormitorio», «contratar el flete» y «desembalar» son tareas que puedes hacer de a una. Nadie se muda de golpe: se muda caja por caja.",
      },
      { type: "h2", text: "Primero los pasos, en palabras" },
      {
        type: "p",
        text: "Antes de escribir código, describe la solución como si se la explicaras a alguien. No pienses en cómo se hace cada paso; solo en qué pasos hay.",
      },
      {
        type: "diagram",
        caption: "Cada paso recibe el resultado del anterior y se puede resolver por separado.",
        layout: "flow",
        nodes: [
          { label: "Todos los movimientos" },
          { label: "Solo los del mes", sub: "filtrar por fecha" },
          { label: "Solo los gastos", sub: "descartar ingresos" },
          { label: "Total por categoría", sub: "agrupar y sumar", highlight: true },
        ],
      },
      {
        type: "check",
        question: "¿Por qué conviene describir los pasos antes de escribir el código?",
        options: [
          "Porque el código queda más corto y la computadora lo ejecuta más rápido cuando sigue los pasos.",
          "Porque así cada paso es un problema pequeño que puedes resolver y probar sin pensar en los demás.",
          "Porque Python lo exige: sin una descripción previa de los pasos, el programa no se ejecuta.",
        ],
        answer: 1,
        explanation: "El valor está en no tener que pensar todo a la vez. Mientras resuelves «solo los gastos», te olvidas de las fechas y las categorías.",
      },
      { type: "h2", text: "Después, una función por paso" },
      {
        type: "p",
        text: "Cada movimiento es un **diccionario**: datos con nombre, como `{\"mes\": 3, \"importe\": -2500, \"categoria\": \"comida\"}`. Los gastos tienen importe negativo. Los verás a fondo más adelante; por ahora alcanza con saber que `m[\"mes\"]` lee el mes de un movimiento.",
      },
      {
        type: "code",
        lang: "python",
        code: `def del_mes(movimientos, mes):
    return [m for m in movimientos if m["mes"] == mes]

def solo_gastos(movimientos):
    return [m for m in movimientos if m["importe"] < 0]

def total_por_categoria(movimientos):
    totales = {}
    for m in movimientos:
        cat = m["categoria"]
        totales[cat] = totales.get(cat, 0) + abs(m["importe"])
    return totales

def resumen_mensual(movimientos, mes):
    return total_por_categoria(solo_gastos(del_mes(movimientos, mes)))`,
        caption: "La última función casi no tiene lógica: se lee como la descripción del problema.",
      },
      {
        type: "p",
        text: "`[m for m in movimientos if ...]` es una **lista por comprensión**: arma una lista nueva con los elementos que cumplen la condición. `totales.get(cat, 0)` lee lo acumulado en esa categoría, o 0 si todavía no hay nada. `abs` quita el signo negativo.",
      },
      {
        type: "list",
        items: [
          "Si el cálculo por categoría falla, sabes exactamente qué función mirar.",
          "Si otro informe necesita solo los gastos, `solo_gastos` ya existe y está probada.",
          "Las cuatro son funciones puras: se prueban con datos inventados, sin tocar nada real.",
        ],
      },
      {
        type: "try",
        prompt: "Ahora te piden también «la categoría en la que más gastó la persona ese mes». ¿Qué función nueva agregarías y qué recibiría?",
        answer: "Una función como `categoria_mayor(totales)` que recibe el diccionario de totales por categoría y devuelve la clave con el valor más alto, por ejemplo con `max(totales, key=totales.get)`. Reutilizas `resumen_mensual` sin tocarla: `categoria_mayor(resumen_mensual(movimientos, 3))`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Tampoco exageres. Partir el código en funciones de una línea que se usan una sola vez fragmenta la lectura y obliga a saltar de un lado a otro. Cada función debería representar una idea con sentido propio, no un renglón.",
      },
      { type: "h2", text: "Señales de que necesitas extraer una función" },
      {
        type: "list",
        items: [
          "Copias y pegas el mismo bloque en dos lugares.",
          "Escribes un comentario para explicar qué hace un trozo: ese comentario es un buen nombre de función.",
          "Tienes bucles dentro de condicionales dentro de bucles.",
        ],
      },
      {
        type: "check",
        question: "En medio de una función larga ves un comentario `# calcular el IVA de cada producto` seguido de seis líneas. ¿Qué harías?",
        options: [
          "Dejarlo así: el comentario ya explica lo que hacen las seis líneas y no hace falta tocar nada.",
          "Mover esas seis líneas a una función `iva_por_producto` y llamarla desde ahí.",
          "Borrar el comentario porque ocupa espacio y hace que la función larga sea todavía más larga.",
        ],
        answer: 1,
        explanation: "El comentario ya te dio el nombre. Como función, esas líneas se pueden probar y reutilizar, y la función larga se acorta y se lee mejor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus funciones ya están bien organizadas. Pero ¿qué pasa cuando reciben un dato que no tiene sentido, como un mes 13 o un texto donde esperaban un número? En la próxima lección vas a ver cómo manejar errores.",
      },
    ],
    keyTakeaways: [
      "Un problema grande se ataca describiendo primero los pasos en palabras.",
      "Cada paso se convierte en una función pequeña con un nombre que dice qué hace.",
      "La función principal coordina a las demás y se lee como la descripción del problema.",
      "Un comentario que explica un bloque suele ser el nombre de una función que falta.",
    ],
  },
];

export default lessons;
