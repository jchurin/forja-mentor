import type { Lesson } from "../../types";

/** Python: Primeros pasos y Guardar y ordenar datos (lecciones 1–8). Ver docs/curriculum/python.md */
const lessons: Lesson[] = [
  {
    slug: "python-que-es-y-tu-primer-programa",
    title: "Qué es Python y tu primer programa",
    summary: "Qué problema resuelve Python, cómo instalarlo, cómo ejecutar tu primer programa y cómo leer un mensaje de error sin asustarte.",
    skillId: "python",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "instalar Python, ejecutar un programa corto desde un archivo y leer un mensaje de error básico.",
    blocks: [
      {
        type: "p",
        text: "Imagina que cada lunes recibes una planilla con 3.000 ventas y tienes que sumar cuánto vendió cada sucursal. Lo haces a mano, tardas dos horas y siempre se te escapa algún error. Una computadora podría hacerlo en un segundo, pero hay que decirle exactamente qué hacer, en un idioma que entienda.",
      },
      {
        type: "p",
        text: "Python es uno de esos idiomas. Se diseñó para que el código se lea casi como instrucciones en inglés, y por eso es de los más elegidos para empezar. No es un lenguaje «de juguete»: con él se programan backends de apps, análisis de datos, automatizaciones y gran parte de las herramientas de inteligencia artificial.",
      },
      {
        type: "term",
        term: "Lenguaje de programación",
        definition: "un idioma con reglas estrictas para escribir instrucciones que una computadora puede seguir paso a paso.",
      },
      {
        type: "term",
        term: "Intérprete",
        definition: "el programa que lee tu código Python y lo ejecuta línea por línea. Cuando «instalas Python», instalas el intérprete.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un traductor que lee una receta en voz alta y la va cocinando paso a paso. Si una línea no tiene sentido, se detiene y te dice en qué paso se trabó. El intérprete hace lo mismo con tu código: lo lee de arriba abajo y avisa dónde está el problema.",
      },
      { type: "h2", text: "Instalarlo y comprobar que funciona" },
      {
        type: "p",
        text: "Descarga Python desde python.org (en Windows, marca la opción para agregarlo al PATH) o instálalo con `uv`, una herramienta que verás más adelante. Elige una versión reciente: 3.13 o más nueva. Después abre una terminal y escribe `python3 --version`; en Windows, `py --version`. Si aparece un número de versión, está listo.",
      },
      {
        type: "p",
        text: "Si escribes solo `python3`, se abre el **modo interactivo**: un `>>>` donde cada línea se ejecuta al presionar Enter. Sirve para probar cosas rápidas, como `2 + 2`. Para salir, escribe `exit()`. Para programas de verdad, escribes el código en un archivo que termina en `.py`.",
      },
      {
        type: "code",
        lang: "python",
        code: `# hola.py: tu primer programa
nombre = input("¿Cómo te llamas? ")
print("Hola,", nombre)
print("Tu nombre tiene", len(nombre), "letras")`,
        caption: "Guárdalo como hola.py y ejecútalo con: python3 hola.py",
      },
      {
        type: "p",
        text: "Línea por línea: lo que va después de `#` es un **comentario**, una nota para personas que Python ignora. `input(...)` muestra una pregunta y espera lo que escribas. `print(...)` muestra texto en pantalla. `len(nombre)` cuenta cuántos caracteres tiene lo que escribiste.",
      },
      {
        type: "check",
        question: "Escribes `Print(\"hola\")`, con P mayúscula, y Python muestra un error. ¿Por qué?",
        options: [
          "Porque Python no permite mostrar texto entre comillas dobles: con `print` hay que usar comillas simples.",
          "Porque Python distingue mayúsculas: `print` y `Print` son nombres distintos, y `Print` no existe.",
          "Porque falta un punto y coma al final de la línea, y Python no sabe dónde termina la instrucción.",
        ],
        answer: 1,
        explanation: "Para Python, `Print` es un nombre diferente de `print`, y nadie lo definió. Las comillas dobles y simples funcionan igual, y Python no usa punto y coma al final de las líneas.",
      },
      { type: "h2", text: "Leer un error sin asustarse" },
      {
        type: "p",
        text: "Los errores no son un fracaso: son la forma en que Python te dice qué arreglar. El mensaje se llama **traceback** y se lee de abajo hacia arriba. La última línea dice qué pasó, por ejemplo `NameError: name 'Print' is not defined`. Un poco más arriba aparece el archivo y el número de línea donde ocurrió.",
      },
      {
        type: "compare",
        caption: "Dos formas de ejecutar Python",
        columns: ["Modo interactivo (>>>)", "Archivo .py"],
        rows: [
          { label: "Para qué sirve", values: ["Probar una idea en segundos", "Programas que quieres guardar y repetir"] },
          { label: "Qué queda guardado", values: ["Nada: al cerrarlo se pierde", "Todo el código, listo para volver a usarlo"] },
          { label: "Cómo se usa", values: ["`python3` y escribes línea a línea", "`python3 archivo.py`"] },
        ],
      },
      {
        type: "try",
        prompt: "Abre el modo interactivo y escribe `len(\"Forja\")`, luego `\"ja\" * 3` y por último `10 / 0`. ¿Qué devuelve cada uno? ¿Qué dice la última línea del error?",
        answer: "`len(\"Forja\")` devuelve 5. `\"ja\" * 3` devuelve `'jajaja'`: multiplicar texto lo repite. `10 / 0` muestra un traceback que termina en `ZeroDivisionError: division by zero`, que dice exactamente qué pasó: dividiste por cero.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: en algunas computadoras el comando `python` abre una versión vieja (Python 2) o no existe. Usa `python3` en macOS y Linux, y `py` en Windows. Si `--version` muestra algo que empieza con 2, no es la versión que necesitas.",
      },
      {
        type: "check",
        question: "Un programa largo falla y el traceback termina con `ValueError: invalid literal for int() with base 10: 'diez'`. ¿Por dónde empiezas?",
        options: [
          "Por la primera línea del traceback, que es la más importante porque muestra dónde empezó todo el problema.",
          "Por la última línea: dice el tipo de error y el dato que lo causó. Luego miras qué línea de tu archivo aparece arriba.",
          "Reinstalando Python, porque un `ValueError` con ese mensaje indica que la instalación está dañada o incompleta.",
        ],
        answer: 1,
        explanation: "El traceback se lee de abajo hacia arriba. La última línea dice qué pasó (se intentó convertir el texto 'diez' en número) y las de arriba, dónde. Es un error de tu código o tus datos, no de la instalación.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu programa ya pregunta y responde. Para hacer cálculos de verdad, como sumar precios o calcular una propina, necesitas guardar datos y entender qué tipo de dato es cada uno. Eso es lo próximo: variables y tipos.",
      },
    ],
    keyTakeaways: [
      "Python es un lenguaje fácil de leer que se usa para backends, datos, automatización e inteligencia artificial.",
      "El intérprete ejecuta tu código línea por línea; se usa `python3 archivo.py` (o `py` en Windows).",
      "Python distingue mayúsculas de minúsculas: `print` y `Print` son nombres distintos.",
      "Un traceback se lee de abajo hacia arriba: la última línea dice qué pasó.",
    ],
  },
  {
    slug: "python-variables-y-tipos-basicos",
    title: "Variables y tipos básicos",
    summary: "Guarda datos en variables, entiende los tipos básicos de Python (números, texto, booleanos) y convierte entre ellos sin errores.",
    skillId: "python",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "guardar datos en variables, convertir texto en números y mostrar resultados con f-strings.",
    blocks: [
      {
        type: "p",
        text: "Quieres un programa que calcule la propina de una cena: pide el total de la cuenta, le suma un 10 % y muestra el resultado. Lo escribes, pones 1500 y Python responde con un error extraño. El problema no es la cuenta: es que Python no sabe que «1500» es un número.",
      },
      {
        type: "term",
        term: "Variable",
        definition: "un nombre que le pones a un dato para usarlo después. Se crea al asignarle un valor con `=`, por ejemplo `edad = 31`.",
      },
      {
        type: "term",
        term: "Tipo",
        definition: "la clase de dato que es un valor: un número entero, un número con decimales, un texto, un sí/no. El tipo decide qué operaciones puedes hacer con él.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las etiquetas que pegas en frascos de la cocina: «azúcar», «sal». La etiqueta es el nombre de la variable; lo que hay dentro, el valor. Y no es lo mismo sumar dos cucharadas de azúcar que «sumar» dos palabras: el tipo del contenido importa.",
      },
      { type: "h2", text: "Los tipos que usarás todos los días" },
      {
        type: "list",
        items: [
          "`int`: números enteros, como `42` o `-7`. No tienen límite de tamaño.",
          "`float`: números con decimales, como `3.14`. Se escribe punto, no coma.",
          "`str`: texto entre comillas, como `\"Lucía\"` o `'hola'`.",
          "`bool`: verdadero o falso, `True` o `False`, con mayúscula inicial.",
          "`None`: «no hay valor». Se usa, por ejemplo, cuando un dato todavía no existe.",
        ],
      },
      {
        type: "p",
        text: "No hace falta declarar el tipo: Python lo deduce del valor. Si quieres saberlo, `type(42)` responde `<class 'int'>`. Los nombres de variables se escriben en minúsculas con guiones bajos, como `total_con_propina`: es la convención de Python y la verás en todo código profesional.",
      },
      {
        type: "code",
        lang: "python",
        code: `cuenta = float(input("Total de la cuenta: "))   # input siempre devuelve texto
propina = cuenta * 0.10
total = cuenta + propina
print(f"Propina: {propina:.2f}")                 # 2 decimales
print(f"Total: {total:.2f}")

print(7 / 2)     # 3.5   división normal: siempre da float
print(7 // 2)    # 3     división entera
print(7 % 2)     # 1     resto de la división
print(2 ** 10)   # 1024  potencia`,
        caption: "float() convierte el texto en número; la f antes de las comillas permite insertar valores entre llaves.",
      },
      {
        type: "p",
        text: "La clave está en la primera línea: `input` devuelve texto siempre, aunque escribas números, y `float(...)` lo convierte. Del mismo modo, `int(\"7\")` da el entero 7 y `str(7)` da el texto «7». Las **f-strings**, textos con una `f` delante, insertan el valor de lo que pongas entre llaves; `:.2f` lo muestra con dos decimales.",
      },
      {
        type: "check",
        question: "Escribes `edad = input(\"Edad: \")` y después `print(edad + 1)`. El usuario escribe 30. ¿Qué pasa?",
        options: [
          "Muestra 31, porque Python convierte el texto \"30\" en número al ver el `+ 1`.",
          "Muestra 301, porque `+` junta los textos y Python pasa el 1 a texto automáticamente para poder unirlos.",
          "Da un `TypeError`: no se puede sumar texto con un número. Hay que usar `int(edad) + 1`.",
        ],
        answer: 2,
        explanation: "`input` devuelve el texto \"30\". Python no adivina: sumar un `str` con un `int` es un error de tipos. Con `int(edad) + 1` conviertes primero y obtienes 31.",
      },
      { type: "h2", text: "Cuidado con los decimales y el dinero" },
      {
        type: "p",
        text: "Los `float` se guardan en binario y algunos decimales no se pueden representar exactos. Por eso `0.1 + 0.2` da `0.30000000000000004`. Para la mayoría de los cálculos da igual, pero con dinero esos centavos perdidos se acumulan. Para montos usa `Decimal`, del módulo `decimal`, o trabaja en centavos con enteros.",
      },
      {
        type: "try",
        prompt: "En el modo interactivo, prueba `0.1 + 0.2`, después `from decimal import Decimal` y `Decimal(\"0.1\") + Decimal(\"0.2\")`. ¿Ves la diferencia? ¿Por qué el número va entre comillas?",
        answer: "Con `float` obtienes 0.30000000000000004; con `Decimal`, exactamente `Decimal('0.3')`. Va entre comillas porque si escribieras `Decimal(0.1)`, primero se crearía el `float` impreciso y `Decimal` copiaría ese error.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir números con coma, como `precio = 10,5`. Python no da error, pero crea una tupla de dos números, `(10, 5)`, y el problema aparece más adelante. Los decimales siempre van con punto: `10.5`.",
      },
      {
        type: "check",
        question: "Programas la caja de una tienda que suma precios como 19.99 y 5.01 todo el día. ¿Qué tipo conviene para los montos?",
        options: [
          "`float`, porque es el tipo de los números con decimales y alcanza para dos cifras después de la coma.",
          "`Decimal` (o enteros en centavos), porque no pierde precisión al sumar muchos montos.",
          "`str`, para guardar exactamente lo que escribió el cajero.",
        ],
        answer: 1,
        explanation: "`float` acumula pequeños errores de redondeo, inaceptables en dinero. Con texto no puedes hacer cuentas. `Decimal` o enteros en centavos dan resultados exactos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes guardar datos y hacer cuentas. Pero los programas útiles deciden: «si la compra supera cierto monto, el envío es gratis». En la próxima lección vas a enseñarle a tu programa a decidir y a repetir trabajo.",
      },
    ],
    keyTakeaways: [
      "Una variable es un nombre para un valor; se crea con `=` y se escribe en `snake_case`.",
      "Los tipos básicos son `int`, `float`, `str`, `bool` y `None`.",
      "`input` siempre devuelve texto: conviértelo con `int()` o `float()` antes de calcular.",
      "Para dinero usa `Decimal` o enteros en centavos, nunca `float`.",
    ],
  },
  {
    slug: "python-decisiones-y-bucles",
    title: "Decisiones y bucles",
    summary: "Haz que tu programa decida con if, elif y else, y que repita trabajo con for y while, entendiendo la indentación de Python.",
    skillId: "python",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "escribir un programa que tome decisiones con `if` y repita trabajo con `for` y `while`.",
    blocks: [
      {
        type: "p",
        text: "Una tienda online cobra el envío según el monto: gratis desde 50.000, 1.500 desde 20.000 y 3.000 para el resto. Hoy hay cien pedidos y alguien calcula cada envío a mano. Necesitas dos cosas: que el programa **decida** qué regla aplicar y que **repita** esa decisión para cada pedido.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una receta: «si la masa está pegajosa, agrega harina; si no, sigue». Y también: «por cada huevo, bátelo y agrégalo». Las decisiones son el «si…», los bucles son el «por cada…». Python escribe esas dos ideas casi igual que la receta.",
      },
      {
        type: "term",
        term: "Indentación",
        definition: "los espacios al comienzo de una línea. En Python marcan qué líneas pertenecen a un `if` o a un bucle. La convención es usar 4 espacios por nivel.",
      },
      { type: "h2", text: "Decidir con if, elif y else" },
      {
        type: "code",
        lang: "python",
        code: `pedidos = [12000, 58000, 0, 31000]

for monto in pedidos:
    if monto <= 0:
        print("Pedido inválido")
        continue                  # salta al siguiente pedido
    if monto >= 50000:
        envio = 0
    elif monto >= 20000:
        envio = 1500
    else:
        envio = 3000
    print(f"Pedido de {monto}: envío {envio}")`,
        caption: "Los dos puntos abren un bloque; las líneas con más sangría están dentro de él.",
      },
      {
        type: "p",
        text: "`if` evalúa una condición; si es verdadera, ejecuta su bloque. `elif` (abreviatura de «else if») prueba otra condición solo si las anteriores fueron falsas, y `else` atrapa todo lo demás. Python prueba de arriba hacia abajo y se queda con la primera que se cumple. Las condiciones se combinan con `and`, `or` y `not`.",
      },
      {
        type: "check",
        question: "Un pedido de 60.000 pasa por ese código. ¿Cuánto cuesta el envío y por qué no cobra 1.500, si 60.000 también es mayor que 20.000?",
        options: [
          "Cuesta 1.500, porque Python revisa todas las condiciones y aplica la última que se cumple.",
          "Cuesta 0, porque Python se queda con la primera condición verdadera y ya no mira los `elif` siguientes.",
          "Da error, porque el pedido cumple dos condiciones a la vez y Python no sabe cuál de los dos bloques elegir.",
        ],
        answer: 1,
        explanation: "En una cadena `if/elif/else` solo se ejecuta un bloque: el de la primera condición verdadera. Por eso conviene ordenar las condiciones de la más exigente a la menos exigente.",
      },
      { type: "h2", text: "Repetir con for y while" },
      {
        type: "term",
        term: "Bucle",
        definition: "un bloque de código que se repite: una vez por cada elemento de una colección (`for`) o mientras se cumpla una condición (`while`).",
      },
      {
        type: "p",
        text: "`for monto in pedidos:` recorre la lista y, en cada vuelta, `monto` toma el siguiente valor. Para repetir algo un número de veces, usa `range`: `for i in range(3):` da 0, 1 y 2. `continue` salta a la vuelta siguiente y `break` termina el bucle antes de tiempo. `while` repite mientras su condición sea verdadera; úsalo cuando no sabes cuántas vueltas habrá.",
      },
      {
        type: "p",
        text: "Un detalle muy usado: todo valor tiene una «verdad». Son falsos `0`, el texto vacío `\"\"`, la lista vacía `[]` y `None`; casi todo lo demás es verdadero. Por eso `if pedidos:` pregunta «¿hay algún pedido?». Ojo cuando el cero es un valor válido: para un descuento que puede ser 0, escribe `if descuento is not None:`.",
      },
      {
        type: "code",
        lang: "python",
        code: `while True:
    comando = input("> ").strip().lower()   # quita espacios y pasa a minúsculas
    match comando:
        case "ayuda":
            print("Comandos: ayuda, salir")
        case "salir" | "q":
            break                           # termina el bucle
        case _:
            print(f"No conozco «{comando}»")`,
        caption: "match compara un valor contra varios casos; _ atrapa todo lo que no coincidió antes.",
      },
      {
        type: "p",
        text: "`match` (desde Python 3.10) es una forma prolija de escribir muchos `elif` que comparan el mismo valor. Cada `case` es un patrón; `|` significa «o». Puede hacer cosas más potentes, como desarmar diccionarios, pero para empezar basta con verlo como un `if` ordenado.",
      },
      {
        type: "try",
        prompt: "Escribe un bucle que muestre los números del 1 al 10 y, al lado de cada uno, «par» o «impar». Pista: `n % 2` da el resto de dividir por 2.",
        answer: "Una solución: `for n in range(1, 11):` y dentro `if n % 2 == 0: print(n, \"par\")` y `else: print(n, \"impar\")`. `range(1, 11)` empieza en 1 y se detiene antes del 11. Fíjate en usar `==` para comparar; un solo `=` asigna.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Errores típicos: olvidar los dos puntos al final de `if`, `for` o `while`; mezclar tabulaciones y espacios (configura tu editor para usar 4 espacios), y escribir un `while` cuya condición nunca se vuelve falsa: el programa queda colgado. Si pasa, detenlo con Ctrl+C.",
      },
      {
        type: "check",
        question: "Quieres pedirle una contraseña al usuario hasta que escriba la correcta, sin saber cuántos intentos hará. ¿Qué usas?",
        options: [
          "Un `for` con `range(10)`, porque nadie se equivoca más de diez veces.",
          "Un `while` que repita mientras la contraseña sea incorrecta.",
          "Un `if`, porque solo hay que comprobar una condición.",
        ],
        answer: 1,
        explanation: "`while` sirve cuando no sabes de antemano cuántas vueltas habrá. Un `for` con un límite fijo cortaría a quien necesita más intentos (aunque limitar intentos es buena idea por seguridad) y un `if` solo comprueba una vez.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El cálculo del envío ya funciona. Pero si mañana lo necesitas en el carrito, en el checkout y en un informe, ¿lo copias tres veces? En la próxima lección lo vas a convertir en una función: lo escribes una vez y lo usas donde quieras.",
      },
    ],
    keyTakeaways: [
      "La indentación (4 espacios) define qué líneas están dentro de un `if` o un bucle.",
      "`if/elif/else` ejecuta solo el bloque de la primera condición verdadera.",
      "`for` recorre colecciones y `range`; `while` repite mientras una condición se cumpla.",
      "Las colecciones vacías, el 0 y `None` son falsos; si el 0 es válido, compara con `is not None`.",
    ],
  },
  {
    slug: "python-funciones",
    title: "Funciones: escribir una vez, usar muchas",
    summary: "Convierte código repetido en funciones con parámetros, valores por defecto y return, y evita la trampa del valor por defecto mutable.",
    skillId: "python",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "escribir funciones con parámetros, valores por defecto y `return`, y evitar la trampa del valor por defecto mutable.",
    blocks: [
      {
        type: "p",
        text: "El cálculo del envío aparece en tres partes de tu tienda: el carrito, el checkout y el informe mensual. Un día cambian los precios del envío, actualizas dos lugares y te olvidas del tercero. Durante una semana, el informe muestra números que no coinciden con lo que se cobró.",
      },
      {
        type: "term",
        term: "Función",
        definition: "un bloque de código con nombre que recibe datos, hace un trabajo y devuelve un resultado. Se escribe una vez y se usa (se «llama») todas las veces que quieras.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una licuadora: le pones fruta (los datos de entrada), aprietas el botón y sale un jugo (el resultado). No necesitas saber cómo gira el motor para usarla, y si mejoras la cuchilla, todos los jugos salen mejor. Una función es esa máquina, construida por ti.",
      },
      { type: "h2", text: "Definir y llamar una función" },
      {
        type: "code",
        lang: "python",
        code: `def costo_envio(monto: float, *, express: bool = False) -> float:
    """Devuelve el costo de envío de un pedido."""
    if monto >= 50000:
        base = 0
    else:
        base = 3000
    return base * 2 if express else base

print(costo_envio(12000))                 # 3000
print(costo_envio(12000, express=True))   # 6000
print(costo_envio(80000))                 # 0`,
        caption: "def define la función; return entrega el resultado a quien la llamó.",
      },
      {
        type: "term",
        term: "Parámetro",
        definition: "un nombre en la definición de la función que recibe un dato al llamarla. En `costo_envio(12000)`, el parámetro `monto` vale 12000.",
      },
      {
        type: "p",
        text: "Así se lee: `def` empieza la definición; `monto` y `express` son los parámetros. `express: bool = False` tiene un **valor por defecto**: si no lo pasas, vale `False`. El texto entre triples comillas es el **docstring**, la documentación que muestra tu editor. Lo de `: float` y `-> float` son anotaciones de tipo: una pista para personas y herramientas que verás más adelante.",
      },
      {
        type: "p",
        text: "El `*` solitario obliga a pasar lo que viene después por nombre: hay que escribir `express=True`. Parece un detalle, pero `costo_envio(12000, express=True)` se entiende sin mirar la definición, mientras que `costo_envio(12000, True)` obliga a adivinar qué significa ese `True`.",
      },
      {
        type: "check",
        question: "Tu compañero escribe una función que termina con `print(total)` en lugar de `return total`. Después hace `resultado = calcular(100)`. ¿Qué vale `resultado`?",
        options: [
          "El total, porque `print` y `return` hacen lo mismo: los dos entregan el valor a quien llama.",
          "`None`: la función mostró el total en pantalla, pero no devolvió nada.",
          "Da error, porque toda función debe tener `return`.",
        ],
        answer: 1,
        explanation: "`print` solo muestra en pantalla; `return` entrega el valor para seguir usándolo. Una función sin `return` devuelve `None`. Es una confusión muy común al empezar.",
      },
      { type: "h2", text: "Lo que vive dentro de una función" },
      {
        type: "p",
        text: "Las variables creadas dentro de una función, como `base`, existen solo ahí: al terminar, desaparecen. Python busca un nombre primero dentro de la función, después en las funciones que la contienen, luego en el archivo y por último entre los nombres integrados como `print`. Evita depender de variables globales que cambian: pasa los datos como parámetros y devuelve el resultado.",
      },
      {
        type: "p",
        text: "A veces no sabes cuántos datos llegarán. `def sumar(*numeros)` recibe cualquier cantidad de argumentos en una tupla, y `**opciones` recibe argumentos por nombre en un diccionario. Los verás seguido en librerías; en tu código, úsalos solo cuando de verdad hagan falta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La trampa más famosa de Python: `def agregar(item, lista=[])`. Esa lista se crea **una sola vez**, al definir la función, y se comparte entre todas las llamadas: cada llamada ve lo que dejaron las anteriores. Usa `lista=None` y, dentro, `if lista is None: lista = []`.",
      },
      {
        type: "try",
        prompt: "Escribe una función `es_mayor_de_edad(edad, *, minimo=18)` que devuelva `True` o `False`. ¿Cómo la llamarías para un país donde la mayoría de edad es 21?",
        answer: "`def es_mayor_de_edad(edad, *, minimo=18): return edad >= minimo`. Para 21: `es_mayor_de_edad(19, minimo=21)`, que devuelve `False`. Observa que la comparación ya es `True` o `False`: no hace falta un `if`.",
      },
      {
        type: "check",
        question: "Llamas tres veces a `def anotar(tarea, lista=[]): lista.append(tarea); return lista` con «pan», «leche» y «café». ¿Qué devuelve la tercera llamada?",
        options: [
          "`['café']`, porque cada llamada empieza con una lista vacía nueva, creada en ese momento.",
          "`['pan', 'leche', 'café']`, porque la lista por defecto es la misma en todas las llamadas.",
          "Un error, porque no se puede modificar con `append` un parámetro que tiene valor por defecto.",
        ],
        answer: 1,
        explanation: "El valor por defecto se crea una vez y se reutiliza: las tareas se acumulan entre llamadas. La solución es `lista=None` y crear la lista nueva dentro de la función.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes escribir y reutilizar lógica. Ahora necesitas guardar muchos datos juntos, como los productos de un carrito. En la próxima lección vas a conocer las listas y las tuplas, las colecciones más usadas de Python.",
      },
    ],
    keyTakeaways: [
      "Una función se define con `def`, recibe parámetros y entrega su resultado con `return`.",
      "Sin `return`, una función devuelve `None`; `print` solo muestra en pantalla.",
      "El `*` en la firma obliga a pasar por nombre los argumentos siguientes: las llamadas se leen solas.",
      "Nunca uses una lista o un diccionario como valor por defecto; usa `None`.",
    ],
  },
  {
    slug: "python-listas-y-tuplas",
    title: "Listas y tuplas",
    summary: "Guarda secuencias de datos en listas, accede por posición y por porciones, ordénalas y descubre cuándo conviene una tupla.",
    skillId: "python",
    level: "principiante",
    minutes: 7,
    module: "Guardar y ordenar datos",
    objective: "guardar secuencias en listas, acceder por índice y por porciones, y decidir cuándo usar una tupla.",
    blocks: [
      {
        type: "p",
        text: "Un carrito de compras puede tener 1 producto o 40. No puedes crear una variable por producto (`producto1`, `producto2`…), porque no sabes cuántos habrá. Necesitas un único nombre que guarde una secuencia que crece y se achica.",
      },
      {
        type: "term",
        term: "Lista",
        definition: "una secuencia ordenada de valores que puede cambiar: agregar, quitar o reemplazar elementos. Se escribe entre corchetes: `[\"arroz\", \"pan\"]`.",
      },
      {
        type: "term",
        term: "Índice",
        definition: "la posición de un elemento en una secuencia. En Python se empieza a contar desde 0: el primer elemento es el índice 0.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una fila de casilleros numerados en una estación, empezando por el 0. Cada casillero guarda una cosa y la pides por su número. Puedes agregar casilleros al final o sacar alguno, y los demás se corren. La analogía se rompe en un punto: en Python también puedes contar desde el final con números negativos.",
      },
      { type: "h2", text: "Usar una lista" },
      {
        type: "code",
        lang: "python",
        code: `carrito = ["arroz", "pan", "leche"]
carrito.append("café")        # agrega al final
carrito.remove("pan")         # quita por valor
print(carrito[0])             # arroz: el primero es el índice 0
print(carrito[-1])            # café: -1 es el último
print(carrito[1:3])           # ['leche', 'café']: del 1 hasta antes del 3
print(len(carrito))           # 3
print("leche" in carrito)     # True

precios = [5400, 1200, 1800]
print(sorted(precios))        # [1200, 1800, 5400]: lista nueva ordenada
precios.sort(reverse=True)    # ordena la misma lista, de mayor a menor`,
        caption: "Las porciones [inicio:fin] incluyen el inicio y excluyen el fin.",
      },
      {
        type: "p",
        text: "Las **porciones** (slicing) extraen un pedazo: `carrito[1:3]` toma desde el índice 1 hasta antes del 3. Si omites un extremo, va hasta el borde: `carrito[:2]` son los dos primeros. `pop()` saca y devuelve el último elemento. Fíjate en la diferencia entre `sorted(lista)`, que crea una lista nueva, y `lista.sort()`, que ordena la misma.",
      },
      {
        type: "check",
        question: "Tienes `notas = [7, 9, 4]` y escribes `notas[3]`. ¿Qué pasa?",
        options: [
          "Devuelve 4, porque cuando el índice se pasa, Python devuelve el último elemento.",
          "Da `IndexError`: con tres elementos, los índices válidos son 0, 1 y 2.",
          "Devuelve `None`, porque esa posición está vacía.",
        ],
        answer: 1,
        explanation: "Como se cuenta desde 0, una lista de tres elementos llega hasta el índice 2. Pedir el 3 es un error. Para el último sin pensar en el largo, usa `notas[-1]`.",
      },
      { type: "h2", text: "Tuplas: grupos que no cambian" },
      {
        type: "term",
        term: "Tupla",
        definition: "una secuencia ordenada que no se puede modificar una vez creada. Se escribe entre paréntesis: `(-34.6, -58.4)`.",
      },
      {
        type: "p",
        text: "Una tupla agrupa valores relacionados de tamaño fijo: las coordenadas de un lugar, una fecha como año, mes y día, o un nombre con su precio. Que no se pueda cambiar es una ventaja: nadie la modifica por accidente. Con el **desempaquetado** la separas en variables: `lat, lon = punto`. Así también intercambias dos valores: `a, b = b, a`.",
      },
      {
        type: "compare",
        caption: "Lista frente a tupla",
        columns: ["Lista", "Tupla"],
        rows: [
          { label: "Se escribe", values: ["`[1, 2, 3]`", "`(1, 2, 3)`"] },
          { label: "¿Se puede cambiar?", values: ["Sí: agregar, quitar, reemplazar", "No, nunca"] },
          { label: "Uso típico", values: ["Colecciones que crecen: carrito, tareas", "Grupos fijos: coordenadas, pares nombre–precio"] },
          { label: "Desde una función", values: ["Varios resultados del mismo tipo", "Varios resultados distintos: `return total, cantidad`"] },
        ],
      },
      {
        type: "try",
        prompt: "Con `dias = [\"lun\", \"mar\", \"mié\", \"jue\", \"vie\", \"sáb\", \"dom\"]`, ¿qué porción te da el fin de semana? ¿Y los días hábiles? ¿Qué crees que hace `dias[::-1]`?",
        answer: "`dias[5:]` o `dias[-2:]` da `['sáb', 'dom']`, y `dias[:5]` da de lunes a viernes. `dias[::-1]` recorre la lista hacia atrás y devuelve una copia invertida: el tercer número de la porción es el paso.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: `carrito = carrito.sort()`. El método `sort` ordena la lista y devuelve `None`, así que acabas de perder tu carrito. O usas `carrito.sort()` solo, o `carrito = sorted(carrito)`.",
      },
      {
        type: "check",
        question: "Una función calcula el total y la cantidad de productos de un pedido. ¿Cuál es la forma más natural de devolver ambos datos en Python?",
        options: [
          "Imprimir los dos valores con `print` dentro de la función, para que quien la llama los vea en pantalla.",
          "Devolver una tupla con `return total, cantidad` y desempaquetarla: `total, cantidad = resumen(pedido)`.",
          "Guardarlos en dos variables globales que la función modifica y que después lee el resto del programa.",
        ],
        answer: 1,
        explanation: "Devolver una tupla y desempaquetarla es lo idiomático. Imprimir no permite seguir usando los valores y las variables globales hacen el código difícil de seguir.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las listas guardan cosas en orden, pero buscar el precio del «café» en una lista larga obliga a recorrerla. En la próxima lección vas a ver los diccionarios, que encuentran un dato por su nombre al instante, y los conjuntos.",
      },
    ],
    keyTakeaways: [
      "Una lista es una secuencia ordenada que puede cambiar; los índices empiezan en 0 y `-1` es el último.",
      "Las porciones `[inicio:fin]` incluyen el inicio y excluyen el fin.",
      "`sorted(lista)` devuelve una lista nueva; `lista.sort()` ordena la misma y devuelve `None`.",
      "Una tupla es un grupo fijo que no cambia; se desempaqueta con `a, b = tupla`.",
    ],
  },
  {
    slug: "python-diccionarios-y-conjuntos",
    title: "Diccionarios y conjuntos",
    summary: "Busca datos por clave al instante con diccionarios, elimina duplicados con conjuntos y aprende a elegir la colección adecuada.",
    skillId: "python",
    level: "principiante",
    minutes: 8,
    module: "Guardar y ordenar datos",
    objective: "buscar datos por clave con un diccionario, quitar duplicados con un conjunto y elegir la colección adecuada.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda tiene 5.000 productos y necesitas el precio del «café». Con una lista de pares nombre–precio, Python tendría que revisar uno por uno hasta encontrarlo. Lo que quieres es preguntar «¿cuánto cuesta el café?» y obtener la respuesta al instante.",
      },
      {
        type: "term",
        term: "Diccionario",
        definition: "una colección que asocia claves con valores, como un nombre de producto con su precio. Se escribe con llaves: `{\"café\": 5400}`.",
      },
      {
        type: "term",
        term: "Clave",
        definition: "el dato que usas para buscar en un diccionario, como «café». Cada clave aparece una sola vez y debe ser un valor que no cambia: texto, número o tupla.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el guardarropa de un teatro. Entregas tu abrigo y te dan un número. Al salir, muestras el número y te devuelven tu abrigo, sin que nadie revise todas las perchas. El número es la clave y el abrigo, el valor.",
      },
      { type: "h2", text: "Usar un diccionario" },
      {
        type: "code",
        lang: "python",
        code: `precios = {"arroz": 1800, "leche": 1200}
precios["café"] = 5400              # agrega (o actualiza si ya existe)
print(precios["arroz"])             # 1800
print(precios.get("té", 0))         # 0: no existe, usa el valor por defecto
print("leche" in precios)           # True: busca entre las claves

for producto, precio in precios.items():
    print(f"{producto}: {precio}")

del precios["leche"]                # borra una clave
usuario = {"nombre": "Ana", "roles": ["admin", "ventas"]}   # se pueden anidar`,
        caption: "items() entrega pares clave–valor; get() evita el error si la clave no existe.",
      },
      {
        type: "p",
        text: "Los diccionarios conservan el orden en que agregaste las claves. Pueden guardar cualquier valor, incluso listas u otros diccionarios: así se representan casi todos los datos que llegan de una API en formato JSON. Recorrerlos con `.items()` te da clave y valor juntos; `.keys()` y `.values()` te dan solo una de las dos partes.",
      },
      {
        type: "check",
        question: "Un cliente busca «té», que no está en `precios`. Escribes `precios[\"té\"]`. ¿Qué pasa y cómo lo evitas?",
        options: [
          "Devuelve `None`, como cualquier diccionario cuando no encuentra la clave; no hace falta hacer nada.",
          "Da `KeyError`. Puedes usar `precios.get(\"té\")`, que devuelve `None` (o un valor por defecto), o revisar con `\"té\" in precios`.",
          "Agrega «té» al diccionario con precio 0 automáticamente, y desde ahí `precios[\"té\"]` devuelve 0 sin error.",
        ],
        answer: 1,
        explanation: "Acceder con corchetes a una clave inexistente es un error `KeyError`. `get` devuelve un valor por defecto en lugar de fallar. Solo la asignación `precios[\"té\"] = ...` agrega claves.",
      },
      { type: "h2", text: "Conjuntos: sin repetidos" },
      {
        type: "term",
        term: "Conjunto (set)",
        definition: "una colección sin orden y sin elementos repetidos. Responde muy rápido si algo está o no está. Se escribe `{\"ana\", \"luis\"}`.",
      },
      {
        type: "code",
        lang: "python",
        code: `emails = ["ana@x.com", "luis@x.com", "ana@x.com"]
unicos = set(emails)                # {'ana@x.com', 'luis@x.com'}

ayer = {"ana", "luis"}
hoy = {"luis", "sara"}
print(hoy - ayer)                   # {'sara'}: los nuevos de hoy
print(ayer & hoy)                   # {'luis'}: los que volvieron
print(ayer | hoy)                   # los tres: unión`,
        caption: "Restar, cruzar y unir conjuntos responde preguntas comunes en una línea.",
      },
      {
        type: "p",
        text: "Buscar en un diccionario o en un conjunto es casi instantáneo, aunque tenga un millón de elementos; buscar en una lista obliga a recorrerla. Esa diferencia importa cuando el programa crece. Un detalle: `{}` crea un diccionario vacío, no un conjunto; el conjunto vacío se escribe `set()`.",
      },
      {
        type: "compare",
        caption: "¿Qué colección elijo?",
        columns: ["Si necesitas…", "Usa"],
        rows: [
          { label: "Secuencia en orden que cambia", values: ["un carrito, una cola de tareas", "lista"] },
          { label: "Grupo fijo de valores", values: ["coordenadas, un par nombre–precio", "tupla"] },
          { label: "Buscar por un nombre o un id", values: ["precio por producto, usuario por id", "diccionario"] },
          { label: "Valores únicos o «¿está?»", values: ["emails sin repetir, ids ya procesados", "conjunto"] },
        ],
      },
      {
        type: "try",
        prompt: "Tienes la lista de ciudades de tus pedidos: `[\"Lima\", \"Quito\", \"Lima\", \"Bogotá\", \"Quito\", \"Lima\"]`. ¿Cómo sabes en cuántas ciudades distintas vendes? ¿Y cuántos pedidos hubo por ciudad?",
        answer: "Ciudades distintas: `len(set(ciudades))`, que da 3. Para contar por ciudad, un diccionario: empieza con `conteo = {}` y en el bucle haz `conteo[c] = conteo.get(c, 0) + 1`. Resultado: Lima 3, Quito 2, Bogotá 1. Más adelante verás `Counter`, que lo hace en una línea.",
      },
      {
        type: "check",
        question: "Un programa revisa 100.000 pedidos y, para cada uno, pregunta si el cliente está en una lista de 50.000 clientes VIP. Tarda muchísimo. ¿Qué cambio ayuda más?",
        options: [
          "Ordenar la lista de VIP antes del bucle, porque `in` encuentra más rápido los elementos en una lista ordenada.",
          "Convertir la lista de VIP en un conjunto con `set(...)` antes del bucle: cada `in` es casi instantáneo.",
          "Usar un `while` en lugar de un `for`, que en Python recorre las listas largas más rápido.",
        ],
        answer: 1,
        explanation: "`cliente in lista` recorre la lista entera cada vez: 100.000 recorridos de hasta 50.000 elementos. Con un conjunto, cada búsqueda es inmediata. Ordenar no cambia cómo busca `in`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conoces las cuatro colecciones de Python. Antes de seguir, hay una idea que explica muchos errores raros: qué pasa cuando dos variables apuntan a la misma lista. Es la próxima lección, y te va a ahorrar horas de depuración.",
      },
    ],
    keyTakeaways: [
      "Un diccionario asocia claves con valores y busca por clave al instante.",
      "Acceder a una clave inexistente da `KeyError`; usa `get` con un valor por defecto.",
      "Un conjunto guarda valores únicos y responde «¿está?» muy rápido.",
      "Elige la colección por lo que necesitas hacer: ordenar, agrupar fijo, buscar o deduplicar.",
    ],
  },
  {
    slug: "python-variables-son-etiquetas",
    title: "Las variables son etiquetas",
    summary: "Entiende por qué al cambiar una lista cambia «otra»: objetos, referencias, mutabilidad, == frente a is, y cómo hacer copias.",
    skillId: "python",
    level: "principiante",
    minutes: 8,
    module: "Guardar y ordenar datos",
    objective: "predecir cuándo un cambio en una lista se ve desde otra variable y hacer copias cuando las necesitas.",
    blocks: [
      {
        type: "p",
        text: "Escribes `respaldo = carrito` para guardar una copia antes de aplicar descuentos. Modificas `carrito` y, al revisar, `respaldo` también cambió. No es un bug de Python: es cómo funcionan las variables. Entenderlo una vez te evita una familia entera de errores difíciles de encontrar.",
      },
      {
        type: "term",
        term: "Objeto",
        definition: "cualquier valor que existe en la memoria de tu programa: un número, un texto, una lista, una función. En Python, todo es un objeto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "En la lección de variables usamos frascos con etiquetas. Ahora afinemos: en Python, la variable es solo la etiqueta, y puedes pegar dos etiquetas en el mismo frasco. Si sacas azúcar usando la etiqueta «respaldo», falta azúcar también para «carrito»: es el mismo frasco.",
      },
      { type: "h2", text: "Asignar no copia" },
      {
        type: "code",
        lang: "python",
        code: `a = [1, 2, 3]
b = a              # b es otra etiqueta para la MISMA lista
c = [1, 2, 3]      # otra lista, con el mismo contenido

b.append(4)
print(a)           # [1, 2, 3, 4]: el cambio se ve desde a
print(a is b)      # True: son el mismo objeto
print(a == c)      # False: ahora tienen distinto contenido

copia = a.copy()   # lista nueva con los mismos elementos
copia.append(5)
print(a)           # [1, 2, 3, 4]: a no cambió`,
        caption: "== compara contenido; is pregunta si es exactamente el mismo objeto.",
      },
      {
        type: "diagram",
        caption: "Después de `b = a` hay una sola lista con dos nombres; `copy()` crea una lista distinta.",
        layout: "flow",
        nodes: [
          { label: "a = [1, 2, 3]", sub: "se crea una lista" },
          { label: "b = a", sub: "segunda etiqueta, misma lista", highlight: true },
          { label: "b.append(4)", sub: "cambia la única lista" },
          { label: "copia = a.copy()", sub: "ahora sí, otra lista" },
        ],
      },
      {
        type: "p",
        text: "`==` pregunta «¿tienen el mismo contenido?» e `is` pregunta «¿son el mismo objeto?». En el día a día casi siempre quieres `==`. La excepción es `None`: como hay un único `None`, se compara con `x is None`.",
      },
      {
        type: "check",
        question: "Una función recibe una lista de precios y, dentro, hace `precios.append(0)`. Al volver, ¿qué ve quien la llamó?",
        options: [
          "Su lista original, sin cambios: la función trabajó con una copia.",
          "Su lista con el 0 agregado: la función recibió la misma lista, no una copia.",
          "Un error, porque las funciones no pueden modificar sus parámetros.",
        ],
        answer: 1,
        explanation: "Pasar un argumento es como pegar otra etiqueta al mismo objeto. Si la función lo modifica, el cambio se ve afuera. Por eso conviene que las funciones devuelvan una lista nueva en lugar de modificar la que reciben, salvo que ese sea su propósito declarado.",
      },
      { type: "h2", text: "Mutables e inmutables" },
      {
        type: "term",
        term: "Mutable",
        definition: "un objeto que puede cambiar después de creado, como una lista, un diccionario o un conjunto. Los inmutables (números, textos, tuplas) nunca cambian: toda «modificación» crea un objeto nuevo.",
      },
      {
        type: "p",
        text: "Con los inmutables este problema no existe. `nombre.upper()` no cambia `nombre`: devuelve un texto nuevo, y por eso hay que guardarlo, `nombre = nombre.upper()`. Con los mutables, en cambio, tienes que pensar quién más tiene una etiqueta pegada a ese objeto antes de modificarlo.",
      },
      {
        type: "p",
        text: "`lista.copy()`, `list(lista)` o `dict(diccionario)` hacen una **copia superficial**: el contenedor es nuevo, pero lo que hay adentro se comparte. Si tu lista contiene otras listas o diccionarios que vas a modificar, usa `copy.deepcopy(...)` (después de `import copy`), que copia todo, nivel por nivel.",
      },
      {
        type: "try",
        prompt: "Predice antes de probar: `fila = [0, 0, 0]`, `tablero = [fila] * 3`, `tablero[0][0] = 9`, `print(tablero)`. ¿Qué muestra y por qué?",
        answer: "Muestra `[[9, 0, 0], [9, 0, 0], [9, 0, 0]]`. `[fila] * 3` no crea tres filas: pega tres etiquetas a la misma fila. Para tres filas independientes, usa `tablero = [[0, 0, 0] for _ in range(3)]`, una forma que verás en la próxima lección.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir `respaldo = datos` creyendo que es una copia de seguridad. Si después modificas `datos`, tu respaldo cambia con él. Una copia de verdad es `datos.copy()` o, si hay estructuras anidadas, `copy.deepcopy(datos)`.",
      },
      {
        type: "check",
        question: "Tienes `config = {\"colores\": [\"rojo\"]}` y haces `nueva = config.copy()` y luego `nueva[\"colores\"].append(\"azul\")`. ¿Qué tiene `config[\"colores\"]`?",
        options: [
          "`['rojo']`, porque `copy()` creó un diccionario nuevo con copias independientes de todo lo que tenía adentro.",
          "`['rojo', 'azul']`, porque la copia es superficial: ambos diccionarios comparten la misma lista interna.",
          "Un error, porque no se puede modificar una copia.",
        ],
        answer: 1,
        explanation: "`copy()` creó un diccionario nuevo, pero la lista de colores es la misma en los dos. Para copiar también lo que hay adentro, usa `copy.deepcopy(config)`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con este modelo en la cabeza, Python se vuelve predecible. Ahora vas a escribir código más corto y expresivo: transformar y filtrar listas en una línea con comprehensions, y ordenar datos con las funciones que Python trae incluidas.",
      },
    ],
    keyTakeaways: [
      "Las variables son etiquetas que apuntan a objetos: asignar o pasar un argumento no copia.",
      "`==` compara contenido e `is` identidad; compara con `None` usando `is`.",
      "Las listas, diccionarios y conjuntos son mutables; los números, textos y tuplas, no.",
      "`copy()` hace una copia superficial; para estructuras anidadas usa `copy.deepcopy()`.",
    ],
  },
  {
    slug: "python-comprehensions-y-funciones-integradas",
    title: "Comprehensions y funciones integradas",
    summary: "Transforma y filtra colecciones en una línea con comprehensions, y ordena y resume datos con sorted, key, lambda, zip y enumerate.",
    skillId: "python",
    level: "principiante",
    minutes: 8,
    module: "Guardar y ordenar datos",
    objective: "transformar y filtrar colecciones en una línea y ordenar datos con `sorted` y `key`.",
    blocks: [
      {
        type: "p",
        text: "Necesitas los precios con IVA, pero solo de los productos que cuestan más de 500. Con lo que sabes, escribes cuatro líneas: una lista vacía, un `for`, un `if` y un `append`. Funciona, pero en Python hay una forma que dice lo mismo en una línea y se lee casi como la frase en español.",
      },
      {
        type: "term",
        term: "Comprehension",
        definition: "una expresión que construye una lista, un diccionario o un conjunto a partir de otra colección, transformando y filtrando sus elementos en una sola línea.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la instrucción para una cinta de fábrica: «de cada caja que pase, si pesa más de 5 kilos, ponle una etiqueta roja». No describes cómo mover la cinta paso a paso: dices qué quieres con cada elemento. Una comprehension es esa instrucción.",
      },
      { type: "h2", text: "Transformar y filtrar en una línea" },
      {
        type: "code",
        lang: "python",
        code: `precios = [1200, 300, 5400, 750]

con_iva = [round(p * 1.21) for p in precios if p > 500]
print(con_iva)                       # [1452, 6534, 908]

productos = ["leche", "chicle", "café", "pan"]
catalogo = {n: p for n, p in zip(productos, precios, strict=True)}
print(catalogo["café"])              # 5400

baratos = sorted(catalogo.items(), key=lambda par: par[1])
print(baratos[0])                    # ('chicle', 300)
print(any(p > 5000 for p in precios))    # True: ¿alguno supera 5000?
for i, nombre in enumerate(productos, start=1):
    print(i, nombre)                 # 1 leche, 2 chicle…`,
        caption: "Se lee: «round(p * 1.21) para cada p en precios, si p > 500».",
      },
      {
        type: "p",
        text: "La comprehension de lista se lee en voz alta: «el redondeo de `p` por 1,21, para cada `p` en `precios`, si `p` es mayor que 500». Con llaves y `clave: valor` armas un diccionario; con llaves y un solo valor, un conjunto. Si cambias los corchetes por paréntesis dentro de una función como `sum` o `any`, los valores se calculan de a uno, sin armar la lista entera.",
      },
      {
        type: "check",
        question: "¿Qué produce `[n * 2 for n in [1, 2, 3, 4] if n % 2 == 0]`?",
        options: [
          "`[2, 4, 6, 8]`: duplica todos los números y el `if` solo se aplica al final.",
          "`[4, 8]`: primero filtra los pares (2 y 4) y después los duplica.",
          "`[2, 6]`: toma los impares (1 y 3) y los duplica.",
        ],
        answer: 1,
        explanation: "El `if` del final filtra: solo pasan 2 y 4. La expresión del principio, `n * 2`, se aplica a los que pasaron. Resultado: `[4, 8]`.",
      },
      { type: "h2", text: "Las funciones que ya vienen incluidas" },
      {
        type: "list",
        items: [
          "`sum`, `min`, `max` y `len` resumen una colección sin escribir bucles.",
          "`any` responde «¿alguno cumple?» y `all`, «¿todos cumplen?».",
          "`zip` recorre varias listas a la par; con `strict=True` avisa si tienen distinto largo.",
          "`enumerate` da la posición y el elemento a la vez, sin manejar un contador a mano.",
        ],
      },
      {
        type: "term",
        term: "lambda",
        definition: "una función de una sola expresión y sin nombre, escrita en el lugar donde se usa: `lambda par: par[1]` recibe `par` y devuelve su segundo elemento.",
      },
      {
        type: "p",
        text: "`sorted`, `min` y `max` aceptan `key`: una función que dice **por qué** comparar. `sorted(catalogo.items(), key=lambda par: par[1])` ordena los pares por el precio, no por el nombre. Sin `key`, las tuplas se ordenan por su primer elemento y, a igualdad, por el segundo. Si la lógica no cabe en una expresión corta, define una función con `def` y pásala por nombre.",
      },
      {
        type: "try",
        prompt: "Tienes reservas como tuplas `(inicio, fin)`: `[(9, 11), (8, 10), (14, 15)]`. ¿Cómo las ordenas por hora de inicio? ¿Y cómo obtienes la reserva más larga?",
        answer: "`sorted(reservas)` ya ordena por el primer elemento: `[(8, 10), (9, 11), (14, 15)]`. La más larga: `max(reservas, key=lambda r: r[1] - r[0])`, que compara por duración y devuelve `(9, 11)`, la primera de las de 2 horas. Ordenar por inicio es el primer paso para fusionar franjas que se pisan, como en el ejercicio de esta lección.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "La legibilidad manda. Si una comprehension necesita dos `for` anidados y varias condiciones, un bucle normal se entiende mejor. La regla práctica: si no la puedes leer en voz alta de corrido, escríbela como bucle.",
      },
      {
        type: "check",
        question: "Tienes una lista de usuarios como diccionarios con `\"nombre\"` y `\"edad\"`. ¿Cómo obtienes al usuario de mayor edad?",
        options: [
          "`max(usuarios)`, porque compara los diccionarios automáticamente.",
          "`max(usuarios, key=lambda u: u[\"edad\"])`.",
          "`sorted(usuarios)[0]`.",
        ],
        answer: 1,
        explanation: "Python no sabe comparar diccionarios entre sí: `max(usuarios)` y `sorted(usuarios)` dan error. Con `key` le dices qué comparar, la edad, y `max` devuelve el diccionario completo del mayor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto terminas los fundamentos del lenguaje. Lo siguiente es lo que separa un script de un proyecto: repartir el código en varios archivos, instalar librerías sin romper nada y compartir el proyecto con tu equipo.",
      },
    ],
    keyTakeaways: [
      "Una comprehension transforma y filtra en una línea: `[expresión for x in datos if condición]`.",
      "`sum`, `any`, `all`, `zip` y `enumerate` reemplazan muchos bucles escritos a mano.",
      "`key` en `sorted`, `min` y `max` dice por qué valor comparar; `lambda` sirve para funciones cortas.",
      "Si una comprehension no se lee de corrido, escríbela como bucle.",
    ],
    practice: ["python-fusionar-intervalos"],
  },
];

export default lessons;
