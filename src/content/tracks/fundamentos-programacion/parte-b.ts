import type { Lesson } from "../../types";

/**
 * Parte B del temario guiado de Fundamentos de programación: final de "Organizar el código" y "Pensar en algoritmos".
 * Ver docs/curriculum/fundamentos-programacion.md y docs/LESSON_GUIDE.md.
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Organizar el código ─────────────────────────────
  {
    slug: "programacion-errores-y-excepciones",
    title: "Errores y excepciones",
    summary: "Cómo leer un mensaje de error de Python sin asustarte, cuándo lanzar una excepción y dónde capturarla para que tu programa no se caiga.",
    skillId: "programacion",
    level: "principiante",
    minutes: 8,
    module: "Organizar el código",
    objective: "leer un mensaje de error de Python, lanzar una excepción cuando la entrada es inválida y capturarla solo donde puedes hacer algo útil.",
    blocks: [
      {
        type: "p",
        text: "Tu programa pide «¿cuántas personas son?» y alguien escribe «cuatro» con letras. La pantalla se llena de texto rojo y el programa se cierra. Para quien lo usa, se rompió. Para ti, ese texto rojo es la mejor pista que vas a tener.",
      },
      {
        type: "term",
        term: "Excepción",
        definition: "un aviso que lanza el programa cuando algo no puede seguir como estaba previsto, por ejemplo convertir «cuatro» en número. Si nadie lo atiende, el programa se detiene.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la alarma de humo de una cocina. Suena cuando algo va mal y te dice más o menos dónde. Puedes apagarla con una escoba sin mirar, pero lo útil es ir a ver qué se está quemando. Una excepción es esa alarma; ignorarla sin leerla es apagarla con la escoba.",
      },
      { type: "h2", text: "Cómo leer un mensaje de error" },
      {
        type: "code",
        lang: "text",
        code: `Traceback (most recent call last):
  File "propina.py", line 2, in <module>
    personas = int(respuesta)
ValueError: invalid literal for int() with base 10: 'cuatro'`,
        caption: "Se lee de abajo hacia arriba: primero qué pasó, después dónde.",
      },
      {
        type: "term",
        term: "Traceback",
        definition: "el informe que muestra Python cuando una excepción detiene el programa: el camino de llamadas que llevó al error, con archivo y número de línea.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**La última línea** dice el tipo de error (`ValueError`) y el motivo: no pudo convertir `'cuatro'` en entero.",
          "**Las líneas de arriba** dicen dónde: archivo `propina.py`, línea 2, y te muestran el código.",
          "Si hay varias llamadas, la última de la lista es donde ocurrió; las anteriores, cómo se llegó ahí.",
        ],
      },
      {
        type: "compare",
        caption: "Errores que vas a ver todas las semanas",
        columns: ["Qué significa", "Ejemplo"],
        rows: [
          { label: "`ValueError`", values: ["El tipo es correcto, pero el valor no sirve", "`int(\"cuatro\")`"] },
          { label: "`TypeError`", values: ["Operación con un tipo que no corresponde", "`\"5\" + 1`"] },
          { label: "`IndexError`", values: ["Posición que no existe en una lista", "Pedir `lista[10]` con 3 elementos"] },
          { label: "`KeyError`", values: ["Clave que no existe en un diccionario", "`precios[\"pera\"]` sin pera"] },
          { label: "`ZeroDivisionError`", values: ["División por cero", "`total / 0`"] },
        ],
      },
      {
        type: "check",
        question: "Ves `IndexError: list index out of range` en la línea `ultimo = notas[len(notas)]`. ¿Qué pasa?",
        options: [
          "La lista está vacía siempre que aparece este error, así que hay que cargarle notas antes de leerla.",
          "Las posiciones empiezan en 0, así que la última es `len(notas) - 1`; `len(notas)` se pasa por uno.",
          "Python no permite usar `len` dentro de corchetes; hay que guardar el largo en una variable antes.",
        ],
        answer: 1,
        explanation: "Con 3 notas, las posiciones son 0, 1 y 2. Pedir la posición 3 se sale de la lista. En Python, `notas[-1]` es la forma corta de pedir el último.",
      },
      { type: "h2", text: "Atrapar una excepción: try y except" },
      {
        type: "p",
        text: "Cuando sabes que algo puede fallar por culpa de la entrada, puedes atrapar la excepción y reaccionar. El código riesgoso va en `try`; lo que haces si falla, en `except`, nombrando el tipo de error que esperas.",
      },
      {
        type: "code",
        lang: "python",
        code: `def pedir_personas():
    while True:
        respuesta = input("¿Cuántas personas son? ")
        try:
            personas = int(respuesta)
        except ValueError:
            print("Escribe un número, por ejemplo 4.")
            continue           # vuelve a preguntar
        if personas > 0:
            return personas
        print("Tiene que ser al menos 1.")`,
        caption: "Se atrapa solo `ValueError`, el error que esperas; cualquier otro sigue avisando.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: escribir `except:` solo, o `except Exception:`, para que «no se rompa nunca». Así escondes también los errores que no esperabas, como un nombre de variable mal escrito, y el programa sigue funcionando mal en silencio. Atrapa solo el tipo de error que sabes manejar.",
      },
      { type: "h2", text: "Lanzar tu propia excepción" },
      {
        type: "p",
        text: "A veces eres tú quien detecta que algo no tiene sentido. Una función que recibe un porcentaje de descuento de 150 no debería devolver un precio negativo como si nada. Lo correcto es avisar con `raise`.",
      },
      {
        type: "code",
        lang: "python",
        code: `def precio_con_descuento(precio, porcentaje):
    if not 0 <= porcentaje <= 100:
        raise ValueError(f"Porcentaje inválido: {porcentaje}")
    return precio * (1 - porcentaje / 100)`,
        caption: "Fallar pronto y con un mensaje claro es mejor que devolver un resultado absurdo.",
      },
      {
        type: "try",
        prompt: "¿Dónde conviene atrapar el `ValueError` de `precio_con_descuento`: dentro de la propia función, o en la parte del programa que habla con el usuario?",
        answer: "En la parte que habla con el usuario. La función no sabe qué hacer con un porcentaje inválido: solo sabe que no puede seguir. Quien tomó el dato del formulario sí puede reaccionar, por ejemplo mostrando «el descuento debe estar entre 0 y 100». Regla práctica: atrapa la excepción donde puedas hacer algo útil con ella.",
      },
      {
        type: "check",
        question: "Un compañero rodeó todo su programa con `try:` y `except: pass` porque «así no se cae». ¿Cuál es el problema?",
        options: [
          "Ninguno: es una buena práctica de seguridad, porque el usuario nunca ve un mensaje de error ni el programa se corta.",
          "Cualquier error, incluso uno de programación, queda escondido y el programa sigue con datos incorrectos sin avisar.",
          "Que `pass` hace el programa más lento, porque Python tiene que revisar cada línea dos veces.",
        ],
        answer: 1,
        explanation: "Un programa que falla sin avisar es peor que uno que se detiene: puede guardar datos malos durante días. Las excepciones existen para que te enteres.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "No todos los errores avisan con una excepción. A veces el programa corre sin quejarse, pero el resultado está mal. En la próxima lección vas a ver un método para encontrar esos errores sin adivinar.",
      },
    ],
    keyTakeaways: [
      "Una excepción avisa que algo no pudo seguir; si nadie la atiende, el programa se detiene.",
      "El traceback se lee de abajo hacia arriba: tipo y motivo del error, después archivo y línea.",
      "Atrapa con `try`/`except` solo el tipo de error que esperas, donde puedas reaccionar.",
      "Lanza tu propia excepción con `raise` cuando un dato no tiene sentido, en lugar de devolver algo absurdo.",
    ],
  },
  {
    slug: "programacion-depurar-con-metodo",
    title: "Depurar con método",
    summary: "Un método de cuatro pasos para encontrar errores sin adivinar: reproducir, formular una hipótesis, aislar la causa y comprobar el arreglo.",
    skillId: "programacion",
    level: "principiante",
    minutes: 7,
    module: "Organizar el código",
    objective: "encontrar un error siguiendo un método: reproducirlo, formular una hipótesis, aislar la causa y comprobar el arreglo.",
    blocks: [
      {
        type: "p",
        text: "Un cliente se queja: el carrito le cobró de más. El programa no mostró ningún error; simplemente dio un total incorrecto. Lo primero que hace un principiante es cambiar líneas al azar «a ver si se arregla». A veces funciona, pero no sabe por qué, y el error vuelve.",
      },
      {
        type: "term",
        term: "Bug",
        definition: "un error en un programa que lo hace comportarse distinto de lo esperado. Puede causar una excepción o, peor, un resultado incorrecto sin ningún aviso.",
      },
      {
        type: "term",
        term: "Depurar",
        definition: "encontrar la causa de un bug y corregirla. En inglés se dice «debugging».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un médico. No receta remedios al azar hasta que uno funcione. Pregunta los síntomas, piensa qué podría ser, pide un análisis que confirme o descarte esa idea y recién entonces trata. Depurar es hacer de médico con tu código.",
      },
      { type: "h2", text: "El método en cuatro pasos" },
      {
        type: "diagram",
        caption: "Si la hipótesis falla, vuelves al paso 2 con lo que aprendiste.",
        layout: "flow",
        nodes: [
          { label: "Reproducir", sub: "hacer que falle a propósito" },
          { label: "Hipótesis", sub: "«creo que es esto, porque…»", highlight: true },
          { label: "Aislar", sub: "mirar valores, achicar el caso" },
          { label: "Arreglar y comprobar", sub: "y que no vuelva" },
        ],
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Reproducir:** consigue un caso exacto que siempre falle, como «carrito con 2 remeras y cupón del 10 %».",
          "**Hipótesis:** di qué crees que pasa y por qué. «El cupón se aplica dos veces».",
          "**Aislar:** mira los valores reales en cada paso hasta encontrar dónde se tuercen.",
          "**Arreglar y comprobar:** corrige, repite el caso que fallaba y prueba también los que andaban.",
        ],
      },
      {
        type: "check",
        question: "Un cliente dice «a veces el total sale mal». ¿Cuál es el primer paso útil?",
        options: [
          "Revisar todo el código del carrito línea por línea, desde la primera función hasta la última.",
          "Conseguir un caso concreto que falle siempre: qué productos, qué cupón, qué cantidades.",
          "Reescribir la función del total desde cero, esta vez con más cuidado en cada cuenta.",
        ],
        answer: 1,
        explanation: "Sin un caso que falle a pedido, no puedes saber si tu arreglo funcionó. «A veces» se convierte en «siempre con estos datos», y recién ahí empieza la búsqueda.",
      },
      { type: "h2", text: "Mirar qué pasa por dentro" },
      {
        type: "p",
        text: "La herramienta más simple es un `print` temporal que muestre los valores en el punto sospechoso. Así reemplazas «creo que vale tal cosa» por «vale tal cosa».",
      },
      {
        type: "code",
        lang: "python",
        code: `def total_carrito(precios, cupon):
    total = 0
    for precio in precios:
        total += precio
        total = total * (1 - cupon / 100)   # ← sospechosa
        print(f"DEBUG precio={precio} total={total}")
    return total

total_carrito([10000, 10000], 10)
# DEBUG precio=10000 total=9000.0
# DEBUG precio=10000 total=17100.0   ← debería ser 18000`,
        caption: "El print muestra que el descuento se aplica en cada vuelta, no una vez al final.",
      },
      {
        type: "p",
        text: "El bug era de sangría: la línea del cupón estaba dentro del bucle y descontaba sobre lo ya descontado. Moviéndola fuera del `for`, se aplica una sola vez sobre el total. Después del arreglo, borra los `print` de depuración.",
      },
      {
        type: "term",
        term: "Depurador",
        definition: "una herramienta que pausa el programa en la línea que elijas y te deja ver el valor de cada variable y avanzar paso a paso. En Python se abre con `breakpoint()`.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Los editores como VS Code tienen un depurador visual: haces clic al lado del número de línea para marcar una pausa y ejecutas en modo depuración. Para bugs que dependen de muchos valores a la vez, es más rápido que llenar el código de `print`.",
      },
      {
        type: "try",
        prompt: "Esta función debería contar los números pares de una lista, pero `contar_pares([2, 4, 6])` devuelve 1. ¿Dónde pondrías un print y qué esperas ver? En el código, dentro del `for n in nums:`, la primera línea es `cantidad = 0`, después viene `if n % 2 == 0:` con `cantidad += 1`, y al final de la función `return cantidad`.",
        answer: "Un `print(n, cantidad)` dentro del bucle mostraría que `cantidad` vuelve a 0 en cada vuelta: se inicializa dentro del bucle. Hay que moverla antes del `for`. (`n % 2` es el resto de dividir por 2: si es 0, el número es par).",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: arreglar y no volver a probar el caso que fallaba, o probar solo ese. Un arreglo puede romper otra cosa. Repite el caso original y también uno que antes andaba bien. Más adelante vas a automatizar esto con pruebas.",
      },
      {
        type: "check",
        question: "Encontraste el bug, lo arreglaste y el caso que fallaba ahora da bien. ¿Qué falta?",
        options: [
          "Nada: si el caso que fallaba ahora da bien, el bug está resuelto y puedes pasar a otra cosa.",
          "Comprobar que los casos que ya funcionaban siguen funcionando, y borrar los print de depuración.",
          "Agregar un `try`/`except` alrededor de la función para que, si vuelve a fallar, no se note.",
        ],
        answer: 1,
        explanation: "Un arreglo nuevo puede tener efectos donde no miraste. Y los `print` de depuración que quedan en el código confunden a quien lo lea después.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya escribes programas organizados y sabes arreglarlos. Ahora vas a cambiar de pregunta: no solo si el programa funciona, sino si va a seguir funcionando rápido cuando tenga mil veces más datos.",
      },
    ],
    keyTakeaways: [
      "Depurar es un método, no adivinar: reproducir, hipótesis, aislar, arreglar y comprobar.",
      "Sin un caso que falle siempre, no puedes saber si tu arreglo funcionó.",
      "Un `print` temporal o el depurador reemplazan «creo que vale» por «vale».",
      "Después de arreglar, prueba el caso que fallaba y los que ya andaban.",
    ],
  },
  // ───────────────────────────── Pensar en algoritmos ─────────────────────────────
  {
    slug: "algoritmos-big-o-como-crece-el-trabajo",
    title: "Big O: cómo crece el trabajo",
    summary: "Qué mide la notación Big O, por qué no habla de segundos y cómo comparar O(1), O(log n), O(n), O(n log n) y O(n²).",
    skillId: "algoritmos",
    level: "principiante",
    minutes: 8,
    module: "Pensar en algoritmos",
    objective: "explicar qué mide Big O y ordenar de más rápido a más lento O(1), O(log n), O(n), O(n log n) y O(n²).",
    blocks: [
      {
        type: "p",
        text: "Tu app compara cada cliente con todos los demás para encontrar duplicados. Con 100 clientes tarda un instante. La empresa crece a 100.000 clientes y el mismo programa tarda horas. No cambió el código ni la computadora: cambió la cantidad de datos.",
      },
      {
        type: "term",
        term: "Algoritmo",
        definition: "una serie de pasos para resolver un problema, como una receta. El mismo problema puede resolverse con algoritmos distintos, unos mucho más rápidos que otros.",
      },
      {
        type: "term",
        term: "Big O",
        definition: "una forma de describir cómo crece el trabajo de un algoritmo cuando crecen los datos. Se escribe O(…) y la letra n representa la cantidad de datos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en buscar a una persona en un estadio. Si tiene asiento numerado, vas directo: tardas lo mismo con 100 o con 50.000 personas. Si no, recorres fila por fila: con el doble de gente, tardas el doble. Big O describe esa diferencia, sin importar si caminas rápido o lento.",
      },
      { type: "h2", text: "No mide segundos, mide crecimiento" },
      {
        type: "p",
        text: "Big O no dice «tarda 3 segundos»: eso depende de la computadora. Dice qué pasa con el trabajo si los datos se duplican. Por eso ignora los detalles pequeños: un algoritmo que hace `2n + 5` pasos es O(n), porque lo que importa es que crece en línea recta.",
      },
      {
        type: "compare",
        caption: "Las complejidades más comunes, de más rápida a más lenta",
        columns: ["Nombre", "Si los datos se duplican…", "Ejemplo"],
        rows: [
          { label: "O(1)", values: ["Constante", "El trabajo no cambia", "Leer `lista[5]`"] },
          { label: "O(log n)", values: ["Logarítmica", "Se suma un solo paso", "Buscar en un diccionario de papel"] },
          { label: "O(n)", values: ["Lineal", "El trabajo se duplica", "Recorrer una lista una vez"] },
          { label: "O(n log n)", values: ["Casi lineal", "Algo más del doble", "Ordenar bien una lista"] },
          { label: "O(n²)", values: ["Cuadrática", "El trabajo se multiplica por 4", "Comparar cada elemento con todos"] },
        ],
      },
      {
        type: "check",
        question: "Un algoritmo O(n²) tarda 1 segundo con 1.000 clientes. ¿Cuánto esperarías con 2.000 clientes?",
        options: [
          "Unos 2 segundos.",
          "Unos 4 segundos.",
          "Lo mismo, 1 segundo.",
        ],
        answer: 1,
        explanation: "En O(n²), duplicar los datos multiplica el trabajo por 2 × 2 = 4. Con 10.000 clientes, serían unos 100 segundos. Por eso los algoritmos cuadráticos se vuelven un problema justo cuando la empresa crece.",
      },
      { type: "h2", text: "Por qué la diferencia es enorme" },
      {
        type: "p",
        text: "Con pocos datos, todo parece rápido. La diferencia aparece cuando n es grande. Con un millón de elementos, O(log n) son unos 20 pasos, O(n) un millón, O(n log n) unos 20 millones y O(n²) un billón: un millón de millones.",
      },
      {
        type: "diagram",
        caption: "Pasos aproximados para un millón de elementos: cada salto es enorme.",
        layout: "flow",
        nodes: [
          { label: "O(log n)", sub: "≈ 20 pasos" },
          { label: "O(n)", sub: "1 millón" },
          { label: "O(n log n)", sub: "≈ 20 millones" },
          { label: "O(n²)", sub: "1 billón", highlight: true },
        ],
      },
      {
        type: "p",
        text: "Una computadora común hace cientos de millones de operaciones simples por segundo. Veinte millones es un instante; un billón son minutos u horas, según el lenguaje. Esa es la diferencia entre una app que responde y una que nunca termina.",
      },
      {
        type: "term",
        term: "Peor caso",
        definition: "la situación en la que el algoritmo trabaja más, por ejemplo cuando lo que buscas está al final o no está. Big O suele describir ese caso, para no llevarte sorpresas.",
      },
      {
        type: "try",
        prompt: "Buscas un nombre en una lista desordenada de 500 contactos revisándolos de a uno. ¿Cuántos tienes que revisar en el mejor caso y en el peor? ¿Qué Big O tiene?",
        answer: "En el mejor caso, 1: el primero es el que buscas. En el peor, 500: está al final o no está. Como en el peor caso revisas todos, el trabajo crece igual que la lista: O(n).",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: creer que Big O dice qué algoritmo es más rápido siempre. Con 10 elementos, uno O(n²) simple puede ganarle a uno O(n log n) complicado. Big O importa cuando los datos crecen; para listas chicas, gana el código más claro.",
      },
      {
        type: "check",
        question: "Tienes dos formas de buscar productos: una O(n) y otra O(log n). Tu tienda tiene 30 productos y no piensa crecer. ¿Qué haces?",
        options: [
          "Siempre la O(log n): es la correcta, aunque sea más difícil de leer, porque la eficiencia va primero.",
          "Cualquiera sirve; elige la más simple de leer y mantener. Con 30 elementos, la diferencia no se nota.",
          "La O(n), porque las búsquedas lineales son más modernas y los lenguajes actuales las optimizan solas.",
        ],
        answer: 1,
        explanation: "Con 30 elementos, ambas responden en un instante. Big O es la pregunta correcta cuando n es grande o va a crecer; si no, prima la claridad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué significa cada O. En la próxima lección vas a aprender a mirar una función y estimar su Big O en segundos, contando sus bucles y detectando las operaciones que esconden trabajo.",
      },
    ],
    keyTakeaways: [
      "Big O describe cómo crece el trabajo cuando crecen los datos, no cuántos segundos tarda.",
      "De más rápido a más lento: O(1), O(log n), O(n), O(n log n), O(n²).",
      "Con datos grandes, la diferencia entre O(n log n) y O(n²) es la diferencia entre un instante y horas.",
      "Con pocos datos, prima la claridad: Big O importa cuando n es grande o va a crecer.",
    ],
  },
  {
    slug: "algoritmos-big-o-a-ojo",
    title: "Calcular Big O a ojo",
    summary: "Reglas simples para estimar la complejidad de una función mirando sus bucles, y las operaciones de una línea que esconden un recorrido completo.",
    skillId: "algoritmos",
    level: "principiante",
    minutes: 7,
    module: "Pensar en algoritmos",
    objective: "estimar la complejidad de una función corta mirando sus bucles y detectar operaciones ocultas que cuestan O(n).",
    blocks: [
      {
        type: "p",
        text: "En una revisión de código, una compañera dice: «esta función es cuadrática, va a explotar con muchos usuarios». Tú ves una función de seis líneas que parece inocente. ¿Cómo lo supo tan rápido, sin medir nada?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en calcular cuánto tardas en saludar a los invitados de una fiesta. Si saludas a cada uno, es un saludo por persona. Si cada invitado saluda a todos los demás, son muchísimos más. No necesitas un cronómetro: alcanza con mirar quién saluda a quién.",
      },
      { type: "h2", text: "Cuatro reglas que cubren casi todo" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Un bucle sobre n elementos** aporta un factor n.",
          "**Bucles anidados se multiplican:** un bucle dentro de otro, ambos sobre n, da n × n = n².",
          "**Pasos uno detrás de otro se suman** y te quedas con el mayor: O(n) seguido de O(n²) es O(n²).",
          "**Si en cada paso descartas la mitad**, aparece un log n.",
        ],
      },
      {
        type: "code",
        lang: "python",
        code: `def hay_duplicados(emails):
    for i in range(len(emails)):            # n vueltas
        for j in range(i + 1, len(emails)): # hasta n vueltas
            if emails[i] == emails[j]:
                return True
    return False`,
        caption: "Un bucle dentro de otro sobre la misma lista: O(n²).",
      },
      {
        type: "p",
        text: "El bucle de afuera recorre cada email y el de adentro lo compara con todos los que siguen. Son unas n²/2 comparaciones, pero en Big O las constantes se ignoran: es O(n²). Con 100.000 emails, son unos 5.000 millones de comparaciones.",
      },
      {
        type: "check",
        question: "Una función recorre una lista para sumar los precios y después la recorre otra vez para encontrar el máximo. ¿Qué complejidad tiene?",
        options: [
          "O(n²), porque hay dos bucles sobre la misma lista y cada uno recorre los n elementos.",
          "O(n): son dos recorridos uno detrás de otro, que se suman (2n), y las constantes se ignoran.",
          "O(1), porque sumar y comparar precios son operaciones simples que tardan siempre lo mismo.",
        ],
        answer: 1,
        explanation: "Dos bucles **seguidos** se suman; solo los **anidados** se multiplican. 2n sigue creciendo en línea recta: O(n).",
      },
      { type: "h2", text: "Las operaciones que esconden un bucle" },
      {
        type: "term",
        term: "Operación oculta",
        definition: "una instrucción que se ve como una sola línea, pero que por dentro recorre toda una colección, como buscar si un valor está en una lista.",
      },
      {
        type: "p",
        text: "Aquí está la trampa más común. `if email in lista:` parece un paso, pero Python revisa la lista elemento por elemento: es O(n). Si eso está dentro de un bucle, la función entera es O(n²), aunque solo veas un `for`.",
      },
      {
        type: "code",
        lang: "python",
        code: `def emails_nuevos(registrados, recibidos):
    nuevos = []
    for email in recibidos:           # n vueltas
        if email not in registrados:  # O(n) escondido: recorre la lista
            nuevos.append(email)
    return nuevos                     # total: O(n²)`,
        caption: "Un solo `for` visible, pero la función es cuadrática.",
      },
      {
        type: "compare",
        caption: "Operaciones comunes de Python y su costo",
        columns: ["Costo", "Por qué"],
        rows: [
          { label: "`x in lista`", values: ["O(n)", "Revisa uno por uno"] },
          { label: "`lista.index(x)`, `lista.count(x)`", values: ["O(n)", "Recorren la lista"] },
          { label: "`lista.insert(0, x)`", values: ["O(n)", "Corre todos los elementos un lugar"] },
          { label: "`x in conjunto`, `diccionario[clave]`", values: ["O(1) en promedio", "Van directo, como el asiento numerado"] },
          { label: "`sorted(lista)`", values: ["O(n log n)", "Ordenar tiene un costo propio"] },
        ],
      },
      {
        type: "callout",
        tone: "tip",
        text: "El arreglo de `emails_nuevos` es convertir `registrados` en un conjunto antes del bucle: `registrados = set(registrados)`. Buscar en un conjunto es O(1) en promedio, así que la función pasa a O(n). Vas a ver por qué en la lección de diccionarios y conjuntos.",
      },
      {
        type: "try",
        prompt: "Estima el Big O: `def f(nums): nums_ordenados = sorted(nums); return nums_ordenados[0]`.",
        answer: "O(n log n): `sorted` cuesta O(n log n) y leer la posición 0 es O(1); te quedas con el mayor. Para encontrar el mínimo, `min(nums)` es mejor: O(n), un solo recorrido sin ordenar.",
      },
      {
        type: "check",
        question: "Dentro de un bucle sobre los pedidos del día, haces `clientes.index(pedido.cliente)` sobre una lista de clientes. ¿Qué le dirías a tu equipo?",
        options: [
          "Que está bien: es una sola línea, y una línea de código siempre tarda lo mismo sin importar los datos.",
          "Que `index` recorre la lista en cada vuelta (pedidos × clientes); conviene un diccionario de clientes por id.",
          "Que hay que cambiar `index` por `count`, que es más rápido porque no necesita devolver una posición.",
        ],
        answer: 1,
        explanation: "`index` busca recorriendo la lista. Con muchos pedidos y muchos clientes, multiplica el trabajo. Un diccionario por id encuentra cada cliente en O(1) promedio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes estimar cuánto cuesta una función. Antes de ver algoritmos clásicos de búsqueda y ordenamiento, falta una herramienta que usan muchos de ellos: la recursión, una función que se llama a sí misma.",
      },
    ],
    keyTakeaways: [
      "Bucles anidados se multiplican; bucles seguidos se suman y domina el mayor.",
      "Si en cada paso descartas la mitad de los datos, aparece un log n.",
      "`x in lista`, `index` y `count` recorren la lista: dentro de un bucle vuelven cuadrática la función.",
      "Buscar en un conjunto o diccionario es O(1) en promedio: suele ser el arreglo.",
    ],
  },
  {
    slug: "algoritmos-recursion",
    title: "Recursión: una función que se llama a sí misma",
    summary: "Cómo resolver un problema con una versión más chica de sí mismo, por qué toda recursión necesita un caso base y qué es la pila de llamadas.",
    skillId: "algoritmos",
    level: "intermedio",
    minutes: 8,
    module: "Pensar en algoritmos",
    objective: "escribir una función recursiva con su caso base y explicar qué pasa en la pila de llamadas cuando falta.",
    blocks: [
      {
        type: "p",
        text: "Quieres saber cuánto ocupa una carpeta de tu computadora. Adentro hay archivos, pero también otras carpetas, que a su vez tienen más carpetas. No sabes cuántos niveles hay. Un bucle común no alcanza, porque no sabes cuántos bucles anidar.",
      },
      {
        type: "p",
        text: "La salida es pensar así: «lo que ocupa una carpeta es lo que ocupan sus archivos, más lo que ocupa cada subcarpeta». Y para cada subcarpeta… haces exactamente lo mismo.",
      },
      {
        type: "term",
        term: "Recursión",
        definition: "una técnica en la que una función resuelve un problema llamándose a sí misma con una versión más pequeña del mismo problema.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una fila en el cine a oscuras. Quieres saber en qué fila estás y le preguntas a quien está adelante. Esa persona le pregunta a la de adelante, y así, hasta la primera fila, que responde «estoy en la 1». Cada uno suma uno y devuelve la respuesta hacia atrás.",
      },
      { type: "h2", text: "Las dos partes de toda recursión" },
      {
        type: "term",
        term: "Caso base",
        definition: "el caso tan simple que se responde sin volver a llamar a la función. Es lo que detiene la recursión, como la primera fila del cine.",
      },
      {
        type: "code",
        lang: "python",
        code: `def cuenta_regresiva(n):
    if n == 0:              # caso base: se detiene
        print("¡Despegue!")
        return
    print(n)
    cuenta_regresiva(n - 1) # caso recursivo: problema más chico

cuenta_regresiva(3)  # 3, 2, 1, ¡Despegue!`,
        caption: "Cada llamada achica el problema hasta llegar al caso base.",
      },
      {
        type: "list",
        items: [
          "**Caso base:** si `n` es 0, no hay nada más que contar. Se responde directo.",
          "**Caso recursivo:** muestra `n` y le pide a la misma función que se ocupe del resto, `n - 1`.",
          "Cada llamada se acerca al caso base. Si no se acercara, no terminaría nunca.",
        ],
      },
      {
        type: "check",
        question: "¿Qué pasa si llamas a `cuenta_regresiva(-1)`?",
        options: [
          "Muestra «¡Despegue!» de inmediato, porque -1 ya es menor que cero y entra al caso base.",
          "Nunca llega a 0: baja a -2, -3… hasta que Python corta con un error de recursión.",
          "Cuenta de -1 hasta 0 sumando de a uno y termina mostrando «¡Despegue!».",
        ],
        answer: 1,
        explanation: "Restar 1 a un negativo lo aleja de 0 y el caso base nunca se cumple. Un caso base más seguro sería `if n <= 0`.",
      },
      { type: "h2", text: "La pila de llamadas" },
      {
        type: "term",
        term: "Pila de llamadas",
        definition: "la lista que lleva el programa de las funciones que están en curso, cada una esperando la respuesta de la que llamó. La última en empezar es la primera en terminar.",
      },
      {
        type: "p",
        text: "Cada vez que una función se llama a sí misma, la llamada anterior queda en pausa, esperando. Esas pausas se apilan. Cuando se llega al caso base, se van resolviendo de arriba hacia abajo, como en la fila del cine.",
      },
      {
        type: "diagram",
        caption: "Para sumar [3, 5, 2], cada llamada espera a la siguiente; el caso base, la lista vacía, empieza a devolver resultados.",
        layout: "flow",
        nodes: [
          { label: "suma([3, 5, 2])", sub: "3 + suma([5, 2])" },
          { label: "suma([5, 2])", sub: "5 + suma([2])" },
          { label: "suma([2])", sub: "2 + suma([])" },
          { label: "suma([])", sub: "caso base: 0", highlight: true },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si falta el caso base, o no se llega nunca, las llamadas se apilan sin fin. Python lo corta al llegar a unas mil llamadas anidadas y muestra `RecursionError: maximum recursion depth exceeded`. Cuando veas ese error, revisa primero el caso base.",
      },
      {
        type: "try",
        prompt: "Escribe `suma(lista)` de forma recursiva, como en el diagrama. Pista: el caso base es la lista vacía, y `lista[1:]` es la lista sin su primer elemento.",
        answer: "`def suma(lista):` con `if not lista: return 0` como caso base, y `return lista[0] + suma(lista[1:])` como caso recursivo. `suma([3, 5, 2])` da 10. Para listas reales usarías `sum(lista)`, pero esta forma de pensar es la que vas a usar con carpetas y árboles.",
      },
      {
        type: "p",
        text: "¿Cuándo conviene la recursión? Cuando los datos tienen forma anidada, como carpetas, comentarios con respuestas o un menú con submenús. Para recorrer una lista plana, un bucle es más simple y no tiene el límite de llamadas.",
      },
      {
        type: "check",
        question: "¿En cuál de estos casos la recursión es la herramienta más natural?",
        options: [
          "Sumar los precios de un carrito, recorriendo los productos uno por uno hasta llegar al final.",
          "Mostrar los comentarios de un foro, donde cada respuesta puede tener a su vez otras respuestas.",
          "Contar cuántos usuarios se registraron hoy, revisando la fecha de alta de cada uno en la lista.",
        ],
        answer: 1,
        explanation: "Los comentarios anidados repiten la misma forma en cada nivel y no sabes cuántos niveles hay. Las otras dos son listas planas: un bucle alcanza.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con Big O y recursión en tu caja de herramientas, ya puedes entender los algoritmos clásicos. Empiezas por el más útil de todos: buscar algo en una lista, y cómo hacerlo en 20 pasos entre un millón.",
      },
    ],
    keyTakeaways: [
      "Una función recursiva resuelve un problema llamándose con una versión más chica de él.",
      "Toda recursión necesita un caso base que se responda sin volver a llamar, y cada llamada debe acercarse a él.",
      "La pila de llamadas guarda las llamadas en pausa; sin caso base, se desborda con `RecursionError`.",
      "Úsala para datos anidados (carpetas, comentarios, menús); para listas planas, un bucle es más simple.",
    ],
  },
  {
    slug: "algoritmos-busqueda-lineal-y-binaria",
    title: "Búsqueda lineal y binaria",
    summary: "Dos formas de encontrar un valor: revisar uno por uno o descartar la mitad en cada paso. Cuándo usar cada una y cómo evitar los errores de límites.",
    skillId: "algoritmos",
    level: "intermedio",
    minutes: 8,
    module: "Pensar en algoritmos",
    objective: "elegir entre búsqueda lineal y binaria y escribir una búsqueda binaria sin errores de límites.",
    blocks: [
      {
        type: "p",
        text: "Juegas a «adivina el número»: pensé uno del 1 al 100 y solo te digo «más alto» o «más bajo». Si preguntas 1, 2, 3, 4… puedes necesitar 100 intentos. Si empiezas por 50 y vas partiendo a la mitad, nunca necesitas más de 7.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en buscar una palabra en un diccionario de papel. No lees página por página: lo abres por la mitad, ves si la palabra va antes o después y descartas la otra mitad. Funciona solo porque las palabras están en orden alfabético.",
      },
      { type: "h2", text: "Búsqueda lineal: uno por uno" },
      {
        type: "term",
        term: "Búsqueda lineal",
        definition: "revisar los elementos uno por uno, desde el principio, hasta encontrar el que buscas o llegar al final. Es O(n) y funciona con cualquier lista.",
      },
      {
        type: "p",
        text: "Es lo que hace `x in lista` o `lista.index(x)`. No necesita nada especial: la lista puede estar desordenada. Para listas chicas o búsquedas que haces una sola vez, es perfecta.",
      },
      { type: "h2", text: "Búsqueda binaria: descartar la mitad" },
      {
        type: "term",
        term: "Búsqueda binaria",
        definition: "buscar en una lista **ordenada** mirando el elemento del medio y descartando la mitad donde el valor no puede estar, una y otra vez. Es O(log n).",
      },
      {
        type: "diagram",
        caption: "Buscando 23 en 10 números ordenados: en cada paso queda la mitad.",
        layout: "flow",
        nodes: [
          { label: "10 candidatos", sub: "medio: 16 → 23 es mayor" },
          { label: "5 candidatos", sub: "medio: 56 → 23 es menor" },
          { label: "2 candidatos", sub: "medio: 23", highlight: true },
        ],
      },
      {
        type: "code",
        lang: "python",
        code: `def busqueda_binaria(lista, objetivo):
    izq, der = 0, len(lista) - 1
    while izq <= der:
        medio = (izq + der) // 2
        if lista[medio] == objetivo:
            return medio              # posición encontrada
        if lista[medio] < objetivo:
            izq = medio + 1           # descarta la mitad izquierda
        else:
            der = medio - 1           # descarta la mitad derecha
    return -1                         # no está

numeros = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print(busqueda_binaria(numeros, 23))  # 5`,
        caption: "`//` divide y descarta los decimales, para que `medio` sea una posición entera.",
      },
      {
        type: "p",
        text: "`izq` y `der` marcan el tramo donde todavía puede estar el valor. En cada vuelta miras el medio. Si es menor que lo que buscas, el valor solo puede estar a la derecha: mueves `izq` un lugar después del medio. Si es mayor, mueves `der`. Si el tramo queda vacío, no está.",
      },
      {
        type: "check",
        question: "Tienes una lista de un millón de números **desordenados** y vas a buscar un solo valor una vez. ¿Qué conviene?",
        options: [
          "Ordenarla y hacer búsqueda binaria, porque es O(log n) y eso siempre gana a O(n).",
          "Búsqueda lineal: ordenar cuesta O(n log n), más que revisarla una vez en O(n).",
          "Búsqueda binaria directamente, sin ordenar, porque igual parte la lista a la mitad en cada paso.",
        ],
        answer: 1,
        explanation: "La binaria exige orden, y ordenar cuesta más que una búsqueda lineal. Conviene ordenar cuando vas a buscar muchas veces en los mismos datos. Sin ordenar, la binaria da resultados incorrectos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los errores clásicos son de límites: escribir `while izq < der` (se salta el último candidato) o `izq = medio` en lugar de `medio + 1` (puede quedar en un bucle infinito). Pruébala siempre con listas de 0, 1 y 2 elementos, y con un valor que no esté.",
      },
      {
        type: "try",
        prompt: "Con la lista `[4, 9]` y buscando 9, sigue el código a mano: ¿cuánto valen `izq`, `der` y `medio` en cada vuelta?",
        answer: "Vuelta 1: `izq=0`, `der=1`, `medio=0`; `lista[0]` es 4, menor que 9, entonces `izq=1`. Vuelta 2: `izq=1`, `der=1`, `medio=1`; `lista[1]` es 9: devuelve 1. Si hubieras escrito `while izq < der`, la segunda vuelta no ocurría y devolvía -1 por error.",
      },
      { type: "h2", text: "En el trabajo real" },
      {
        type: "p",
        text: "Pocas veces vas a escribirla a mano: Python trae el módulo `bisect`, que hace búsqueda binaria sobre listas ordenadas, y las bases de datos usan índices que se basan en la misma idea. Lo que sí necesitas es reconocer cuándo una búsqueda puede descartar la mitad.",
      },
      {
        type: "check",
        question: "Un sistema guarda un millón de registros ordenados por fecha. ¿Cuántos pasos necesita, como mucho, una búsqueda binaria para encontrar uno?",
        options: [
          "Un millón, porque en el peor caso tiene que mirar todos los registros.",
          "Unos 20, porque cada paso parte el millón a la mitad.",
          "Unos 1.000, porque es la raíz cuadrada de un millón de registros.",
        ],
        answer: 1,
        explanation: "Partir a la mitad un millón unas 20 veces deja un solo candidato. Con mil millones serían unas 30. Así de poco crece O(log n).",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La búsqueda binaria necesita datos ordenados. ¿Y cómo se ordenan? En la próxima lección vas a ver las ideas detrás de los algoritmos de ordenamiento y cómo ordenar bien en tu día a día.",
      },
    ],
    keyTakeaways: [
      "La búsqueda lineal revisa uno por uno: O(n), funciona con cualquier lista.",
      "La búsqueda binaria descarta la mitad en cada paso: O(log n), pero solo con datos ordenados.",
      "Ordenar para buscar una sola vez no conviene; conviene si vas a buscar muchas veces.",
      "Los errores de la binaria están en los límites: prueba con 0, 1 y 2 elementos.",
    ],
  },
  {
    slug: "algoritmos-ordenamiento",
    title: "Ordenar: cómo funciona y cómo usarlo bien",
    summary: "Las ideas detrás de inserción, merge sort y quicksort, cuánto cuesta ordenar y cómo usar sorted con una clave para ordenar datos reales.",
    skillId: "algoritmos",
    level: "intermedio",
    minutes: 8,
    module: "Pensar en algoritmos",
    objective: "explicar las ideas de inserción, merge sort y quicksort, y ordenar datos reales con `sorted` y una clave.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda muestra los productos «del más barato al más caro» y los pedidos «del más nuevo al más viejo». Ordenar es una de las operaciones más comunes que existen. Casi nunca vas a programar un algoritmo de ordenamiento desde cero, pero sí necesitas saber cuánto cuesta y cómo pedir el orden correcto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en cómo ordenas las cartas de una mano. Tomas una carta y la metes en su lugar entre las que ya tienes ordenadas. Eso es, literalmente, el ordenamiento por inserción. Funciona muy bien con pocas cartas; con mil sería eterno.",
      },
      { type: "h2", text: "Tres ideas para ordenar" },
      {
        type: "compare",
        caption: "Los algoritmos de ordenamiento que vale la pena conocer",
        columns: ["La idea", "Costo"],
        rows: [
          { label: "Inserción", values: ["Toma cada elemento y lo mete en su lugar entre los ya ordenados", "O(n²); rápido si son pocos o casi ordenados"] },
          { label: "Merge sort", values: ["Parte la lista en mitades, ordena cada una (recursión) y las mezcla", "Siempre O(n log n); usa memoria extra"] },
          { label: "Quicksort", values: ["Elige un pivote, separa menores y mayores, y repite en cada lado", "O(n log n) en promedio; O(n²) con pivotes malos"] },
        ],
      },
      {
        type: "p",
        text: "Merge sort es un buen ejemplo de recursión: ordenar una lista grande se reduce a ordenar dos listas de la mitad de tamaño y luego mezclarlas. El caso base es una lista de un solo elemento, que ya está ordenada.",
      },
      {
        type: "diagram",
        caption: "Merge sort parte hasta tener listas de un elemento y después las mezcla en orden.",
        layout: "flow",
        nodes: [
          { label: "[5, 2, 8, 1]" },
          { label: "Partir", sub: "[5, 2] y [8, 1]" },
          { label: "Ordenar cada mitad", sub: "[2, 5] y [1, 8]" },
          { label: "Mezclar", sub: "[1, 2, 5, 8]", highlight: true },
        ],
      },
      {
        type: "check",
        question: "¿Por qué ordenar un millón de elementos con un algoritmo O(n²) es mala idea?",
        options: [
          "Porque O(n²) desordena algunos elementos cuando la lista es muy grande y el resultado no es confiable.",
          "Porque serían del orden de un billón de pasos, contra unos 20 millones de un algoritmo O(n log n).",
          "Porque los algoritmos O(n²) no funcionan con números, solo con textos cortos como nombres.",
        ],
        answer: 1,
        explanation: "Ambos ordenan bien; la diferencia es el tiempo. Con un millón de elementos, la cuadrática puede tardar horas y la O(n log n) un instante.",
      },
      { type: "h2", text: "Ordenar en el día a día" },
      {
        type: "p",
        text: "Python trae `sorted`, que usa un algoritmo híbrido muy optimizado basado en merge sort e inserción. Es O(n log n) y aprovecha los tramos que ya vienen ordenados. Tu trabajo es decirle **por qué** ordenar, con el parámetro `key`.",
      },
      {
        type: "code",
        lang: "python",
        code: `productos = [
    {"nombre": "Mate", "precio": 9000},
    {"nombre": "Termo", "precio": 25000},
    {"nombre": "Bombilla", "precio": 4000},
]

baratos = sorted(productos, key=lambda p: p["precio"])
caros = sorted(productos, key=lambda p: p["precio"], reverse=True)
print([p["nombre"] for p in baratos])  # ['Bombilla', 'Mate', 'Termo']`,
        caption: "`key` dice qué mirar de cada elemento; `reverse=True` invierte el orden.",
      },
      {
        type: "p",
        text: "`lambda p: p[\"precio\"]` es una función de una línea, sin nombre: recibe un producto y devuelve su precio. `sorted` la usa para comparar. `sorted` devuelve una lista nueva; `lista.sort()` ordena la misma lista y no devuelve nada.",
      },
      {
        type: "term",
        term: "Ordenamiento estable",
        definition: "uno que, cuando dos elementos empatan, los deja en el mismo orden en que estaban. `sorted` de Python es estable.",
      },
      {
        type: "try",
        prompt: "Tienes pedidos ya ordenados por hora de llegada. Quieres ordenarlos por ciudad, pero que dentro de cada ciudad sigan por hora. ¿Qué te garantiza la estabilidad?",
        answer: "Que alcanza con `sorted(pedidos, key=lambda p: p[\"ciudad\"])`. Como `sorted` es estable, los pedidos de una misma ciudad mantienen el orden que tenían: por hora de llegada. Sin estabilidad, tendrías que ordenar por las dos cosas a la vez.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si algún día trabajas con JavaScript: `[10, 9, 1].sort()` da `[1, 10, 9]`, porque sin argumentos compara como texto. Para números hay que pasar una función de comparación: `lista.sort((a, b) => a - b)`.",
      },
      {
        type: "check",
        question: "Escribes `precios = precios.sort()` y después `precios` vale `None`. ¿Qué pasó?",
        options: [
          "La lista estaba vacía, y cuando `sort()` recibe una lista sin elementos la convierte en `None`.",
          "`sort()` ordena en su lugar y devuelve `None`, y guardaste ese `None`. Usa `precios.sort()` solo o `sorted(precios)`.",
          "`sort()` solo funciona con textos; con números no puede ordenar y por eso deja la variable en `None`.",
        ],
        answer: 1,
        explanation: "Es uno de los errores más comunes en Python: confundir el método que cambia la lista (`sort`) con la función que devuelve una nueva (`sorted`).",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora usaste listas casi sin pensarlo. En el próximo módulo vas a ver las estructuras de datos una por una, empezando por la lista: qué operaciones son rápidas, cuáles lentas y por qué.",
      },
    ],
    keyTakeaways: [
      "Inserción es O(n²) pero buena con pocos datos; merge sort y quicksort son O(n log n).",
      "Ordenar cuesta O(n log n): tenlo en cuenta antes de ordenar dentro de un bucle.",
      "En el día a día usa `sorted` con `key` para decir por qué ordenar, y `reverse=True` para invertir.",
      "`sorted` devuelve una lista nueva; `lista.sort()` cambia la lista y devuelve `None`.",
    ],
  },
];

export default lessons;
