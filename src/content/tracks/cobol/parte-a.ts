import type { Lesson } from "../../types";

/** COBOL: Primeros pasos y Datos con forma (lecciones 1–8). Plan: docs/curriculum/cobol.md */
const lessons: Lesson[] = [
  {
    slug: "cobol-por-que-sigue-vivo",
    title: "Por qué COBOL sigue vivo",
    summary: "Dónde corre COBOL hoy, qué es un mainframe, la diferencia entre procesos batch y online, y cómo es el trabajo real de mantener y modernizar.",
    skillId: "cobol",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar dónde corre COBOL hoy, qué es un mainframe y en qué se diferencia un proceso batch de uno online.",
    blocks: [
      {
        type: "p",
        text: "Cuando cobras el sueldo, alguien te descuenta un seguro o pagas un impuesto, es muy probable que en algún momento ese dinero pase por un programa COBOL. COBOL nació en 1959 para escribir programas de negocios: cuentas, facturas, pólizas, nóminas. Y muchos bancos, aseguradoras y organismos públicos lo siguen usando para su núcleo: el sistema que lleva los saldos y las cuentas.",
      },
      {
        type: "p",
        text: "¿Por qué no lo reescribieron en algo moderno? Porque esos programas funcionan, manejan dinero real y concentran décadas de reglas de negocio que muchas veces no están escritas en ningún otro lado. Reescribirlos es caro y riesgoso. Por eso hoy hay demanda de gente que sepa leerlos, mantenerlos y conectarlos con sistemas nuevos.",
      },
      {
        type: "term",
        term: "Mainframe",
        definition: "una computadora central muy grande y confiable, pensada para procesar enormes volúmenes de transacciones sin detenerse. Los de IBM (la línea IBM Z, con el sistema operativo z/OS) son los más comunes.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las cañerías de un edificio antiguo. Nadie las ve, pero llevan el agua a todos los departamentos. Cambiarlas todas de golpe sería carísimo y dejaría a la gente sin agua; lo razonable es mantenerlas bien y reemplazar tramos con cuidado. La analogía se rompe en algo: un mainframe no es viejo, se sigue fabricando y actualizando.",
      },
      { type: "h2", text: "Dos formas de trabajar: batch y online" },
      {
        type: "p",
        text: "Los sistemas COBOL hacen dos tipos de trabajo. De día, atienden a personas que consultan un saldo o hacen una transferencia y esperan la respuesta en segundos. De noche, procesan todo lo acumulado: calculan intereses, generan resúmenes de cuenta y preparan los archivos para otros sistemas.",
      },
      {
        type: "term",
        term: "Batch (proceso por lotes)",
        definition: "un programa que procesa muchos registros de una vez, sin nadie esperando delante de una pantalla. Por ejemplo, calcular los intereses de todas las cuentas cada noche.",
      },
      {
        type: "term",
        term: "Online (transaccional)",
        definition: "un programa que atiende pedidos individuales en el momento, como una consulta de saldo en un cajero. En mainframes, eso suele correr sobre CICS.",
      },
      {
        type: "compare",
        caption: "Batch frente a online en un banco",
        columns: ["Batch", "Online"],
        rows: [
          { label: "Quién lo dispara", values: ["Un horario o el fin de otro proceso", "Una persona o una app"] },
          { label: "Cuánto procesa", values: ["Millones de registros de una vez", "Un pedido por vez"] },
          { label: "Qué importa más", values: ["Terminar dentro de la ventana nocturna", "Responder en segundos"] },
          { label: "Ejemplo", values: ["Liquidar intereses del mes", "Consultar el saldo en el cajero"] },
        ],
      },
      {
        type: "check",
        question: "Una aseguradora genera cada noche el archivo de pólizas vencidas para enviarlo a su sistema de cobranzas. ¿Qué tipo de proceso es?",
        options: [
          "Online, porque el resultado se envía a otro sistema apenas termina de generarse.",
          "Batch: procesa muchas pólizas juntas, sin nadie esperando la respuesta.",
          "Ninguno de los dos: un envío automático entre sistemas no se programa en COBOL.",
        ],
        answer: 1,
        explanation: "Que el resultado vaya a otro sistema no lo vuelve online. Lo que lo define es que procesa un lote completo, en un horario, sin una persona esperando.",
      },
      { type: "h2", text: "Cómo es el trabajo real hoy" },
      {
        type: "p",
        text: "Pocas veces vas a escribir un sistema COBOL desde cero. Lo habitual es cambiar una regla («el interés ahora se calcula por día»), corregir un error que apareció en el batch de anoche, agregar un campo a un archivo o exponer una operación existente como una API para que la use una app móvil.",
      },
      {
        type: "list",
        items: [
          "**Leer mucho código ajeno**, a veces escrito hace décadas por personas que ya no están.",
          "**Cuidar los datos**: un error en un cálculo de dinero afecta a miles de clientes a la vez.",
          "**Trabajar con otros sistemas**: bases de datos DB2, colas de mensajes, servicios en Java y APIs.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "COBOL no es un lenguaje congelado. IBM publicó Enterprise COBOL for z/OS 6.5 en 2025, y existe GnuCOBOL, un compilador libre que corre en Linux, Windows y macOS. En Forja vas a usar GnuCOBOL: no necesitas un mainframe para aprender.",
      },
      {
        type: "try",
        prompt: "Piensa en tres operaciones de tu banco: ver el saldo en la app, recibir el resumen mensual y que te acrediten intereses a fin de mes. ¿Cuáles serían online y cuáles batch?",
        answer: "Ver el saldo es online: una persona espera la respuesta. El resumen mensual y la acreditación de intereses son batch: se procesan para todas las cuentas juntas, en un horario. Muchas operaciones tienen las dos partes: registras una transferencia online y el batch de la noche la concilia.",
      },
      {
        type: "check",
        question: "Un banco quiere que su nueva app muestre los movimientos que hoy calcula un programa COBOL. ¿Cuál suele ser el camino más prudente?",
        options: [
          "Reescribir todo el sistema central en otro lenguaje antes de lanzar la app.",
          "Exponer la lógica COBOL existente como un servicio que la app pueda llamar.",
          "Copiar a mano los movimientos a una planilla cada día.",
        ],
        answer: 1,
        explanation: "Reescribir todo es lento y arriesga romper reglas que funcionan. Exponer lo que ya existe como un servicio permite avanzar rápido; al final de la ruta vas a ver cómo se hace.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Basta de contexto: en la próxima lección vas a escribir, compilar y correr tu primer programa COBOL, y vas a ver por qué todo programa se divide en cuatro partes llamadas DIVISION.",
      },
    ],
    keyTakeaways: [
      "COBOL sigue en el núcleo de muchos bancos, aseguradoras y gobiernos porque funciona y reescribirlo es caro y riesgoso.",
      "Un mainframe es una computadora central diseñada para procesar enormes volúmenes de transacciones sin parar.",
      "Batch procesa lotes completos en un horario; online atiende pedidos individuales al momento.",
      "El trabajo real es sobre todo mantener, corregir, integrar y modernizar código que ya existe.",
    ],
  },
  {
    slug: "cobol-tu-primer-programa",
    title: "Tu primer programa: las cuatro DIVISION",
    summary: "Escribe tu primer programa COBOL, entiende sus cuatro DIVISION, párrafos y sentencias, y compílalo y córrelo con GnuCOBOL en formato libre.",
    skillId: "cobol",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "escribir un programa COBOL con sus cuatro DIVISION y dos párrafos, compilarlo con `cobc -x -free` y correrlo.",
    blocks: [
      {
        type: "p",
        text: "En casi cualquier lenguaje, un programa mínimo es una línea: imprimir «hola». En COBOL, aunque el programa sea mínimo, se escribe en secciones fijas. Al principio parece mucha ceremonia, pero tiene una ventaja: cualquier programa COBOL del mundo está ordenado igual, y sabes dónde buscar cada cosa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un formulario oficial: siempre tiene los datos de quien lo presenta, después lo que se declara y al final la firma. Aunque cada trámite sea distinto, sabes dónde está cada cosa. Un programa COBOL es igual: cuatro partes, siempre en el mismo orden.",
      },
      {
        type: "term",
        term: "DIVISION",
        definition: "cada una de las cuatro grandes partes de un programa COBOL: identificación, entorno, datos y procedimientos. Siempre van en ese orden.",
      },
      { type: "h2", text: "Las cuatro partes" },
      {
        type: "code",
        lang: "cobol",
        code: `IDENTIFICATION DIVISION.
PROGRAM-ID. SALUDO.
ENVIRONMENT DIVISION.
DATA DIVISION.
WORKING-STORAGE SECTION.
01 WS-NOMBRE    PIC X(20) VALUE "Lucia".
PROCEDURE DIVISION.
PRINCIPAL.
    DISPLAY "Hola, " WS-NOMBRE
    PERFORM DESPEDIDA
    STOP RUN.
DESPEDIDA.
    DISPLAY "Fin del programa".`,
        caption: "saludo.cob en formato libre. Compílalo con cobc -x -free saludo.cob y córrelo con ./saludo.",
      },
      {
        type: "list",
        items: [
          "`IDENTIFICATION DIVISION`: el nombre del programa (`PROGRAM-ID`). Es lo que otros programas usan para llamarlo.",
          "`ENVIRONMENT DIVISION`: con qué archivos y equipo trabaja. Aquí está vacía; la vas a llenar al ver archivos.",
          "`DATA DIVISION`: todas las variables, declaradas antes de usarse. `WORKING-STORAGE SECTION` guarda las de trabajo.",
          "`PROCEDURE DIVISION`: las instrucciones, agrupadas en párrafos.",
        ],
      },
      {
        type: "term",
        term: "Párrafo",
        definition: "un bloque de instrucciones con nombre, como `PRINCIPAL` o `DESPEDIDA`. Se parece a una función sin parámetros: lo ejecutas con `PERFORM`.",
      },
      {
        type: "p",
        text: "El programa empieza en el primer párrafo, `PRINCIPAL`. `DISPLAY` muestra en pantalla lo que le pases, uno al lado del otro. `PERFORM DESPEDIDA` salta al párrafo `DESPEDIDA`, lo ejecuta y vuelve. `STOP RUN` termina el programa. El punto marca el fin de un párrafo: es importante, y lo vas a ver en detalle más adelante.",
      },
      {
        type: "check",
        question: "Un compañero pone `01 WS-TOTAL PIC 9(5).` dentro de la `PROCEDURE DIVISION`, después de `DISPLAY`. ¿Qué pasa?",
        options: [
          "Funciona igual: en COBOL las variables se declaran donde quieras, como en otros lenguajes.",
          "No compila: las variables se declaran en la `DATA DIVISION`, antes de las instrucciones.",
          "Compila, pero la variable solo existe dentro de ese párrafo y se borra al salir de él.",
        ],
        answer: 1,
        explanation: "En COBOL los datos y las instrucciones están separados. Todas las variables viven en la `DATA DIVISION`; la `PROCEDURE DIVISION` solo tiene instrucciones.",
      },
      { type: "h2", text: "Compilar y correr con GnuCOBOL" },
      {
        type: "p",
        text: "COBOL es un lenguaje compilado: primero traduces el programa a un ejecutable y después corres ese ejecutable. GnuCOBOL lo hace con el comando `cobc`. La opción `-x` pide un ejecutable (no una biblioteca) y `-free` indica que escribiste en formato libre, sin columnas fijas.",
      },
      {
        type: "term",
        term: "Formato libre",
        definition: "una forma de escribir COBOL sin respetar columnas: puedes empezar cada línea donde quieras. GnuCOBOL lo acepta con `-free`; en un mainframe vas a leer sobre todo formato fijo.",
      },
      {
        type: "diagram",
        caption: "Escribes el .cob, cobc lo compila y corres el ejecutable. Cada cambio en el código necesita volver a compilar.",
        layout: "flow",
        nodes: [
          { label: "saludo.cob", sub: "tu código" },
          { label: "cobc -x -free", sub: "compila", highlight: true },
          { label: "saludo", sub: "ejecutable" },
          { label: "./saludo", sub: "lo corres" },
        ],
      },
      {
        type: "try",
        prompt: "¿Qué muestra el programa de arriba? Escribe las dos líneas. Fíjate en la declaración de `WS-NOMBRE`: `PIC X(20)` reserva 20 caracteres.",
        answer: "Muestra «Hola, Lucia» y luego «Fin del programa». La primera línea en realidad termina con 15 espacios: `WS-NOMBRE` siempre ocupa 20 caracteres y «Lucia» tiene 5. En COBOL los campos tienen tamaño fijo; más adelante vas a usar `FUNCTION TRIM` para recortarlos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: poner `STOP RUN` en el último párrafo y no en el primero. Si `PRINCIPAL` no termina con `STOP RUN`, el programa sigue de largo y ejecuta `DESPEDIDA` otra vez, porque los párrafos se ejecutan en orden, uno detrás de otro.",
      },
      {
        type: "check",
        question: "Quitas `STOP RUN` del párrafo `PRINCIPAL`. ¿Cuántas veces se muestra «Fin del programa»?",
        options: [
          "Una vez: `PERFORM` ya la ejecutó y el programa termina solo al llegar al final del párrafo.",
          "Dos veces: una por el `PERFORM` y otra porque el programa sigue hacia el párrafo siguiente.",
          "Ninguna: sin `STOP RUN` el programa no compila, porque todo programa debe tener uno.",
        ],
        answer: 1,
        explanation: "Después de `PRINCIPAL`, la ejecución continúa por el siguiente párrafo en el código. Por eso el párrafo principal termina con `STOP RUN` (o `GOBACK`).",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Escribiste en formato libre, pero el código que vas a encontrar en un banco está en formato fijo: cada cosa en una columna exacta, herencia de las tarjetas perforadas. En la próxima lección vas a aprender a leerlo.",
      },
    ],
    keyTakeaways: [
      "Todo programa COBOL tiene cuatro DIVISION, siempre en orden: IDENTIFICATION, ENVIRONMENT, DATA y PROCEDURE.",
      "Las variables se declaran en la DATA DIVISION; las instrucciones, agrupadas en párrafos, en la PROCEDURE DIVISION.",
      "`PERFORM` ejecuta un párrafo y vuelve; `STOP RUN` termina el programa.",
      "Con GnuCOBOL compilas con `cobc -x -free programa.cob` y corres el ejecutable.",
    ],
  },
  {
    slug: "cobol-formato-fijo-y-columnas",
    title: "El formato fijo: leer código por columnas",
    summary: "Aprende a leer COBOL en formato fijo: números de secuencia, la columna 7, el área A y el área B, y por qué existe ese formato.",
    skillId: "cobol",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "leer un programa COBOL en formato fijo e identificar qué va en las columnas 1–6, en la 7, en el área A y en el área B.",
    blocks: [
      {
        type: "p",
        text: "Tu primer día en un equipo mainframe abres un programa y ves números al principio de cada línea, asteriscos en un lugar raro y todo corrido a la derecha. No es desorden: es el formato fijo, donde la posición de cada carácter tiene significado. Si no lo entiendes, vas a romper programas al editarlos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un formulario con casilleros: el DNI va en los primeros cuadraditos, el nombre en los siguientes. Si escribes el nombre en los casilleros del DNI, el formulario no sirve. El formato fijo viene de las tarjetas perforadas, que tenían 80 columnas: cada columna era un casillero.",
      },
      {
        type: "term",
        term: "Formato fijo",
        definition: "la forma clásica de escribir COBOL, donde cada línea tiene 80 columnas y cada grupo de columnas tiene un uso. Es el formato de casi todo el código en producción.",
      },
      { type: "h2", text: "Las zonas de una línea" },
      {
        type: "compare",
        caption: "Qué va en cada zona de una línea en formato fijo",
        columns: ["Columnas", "Para qué se usa"],
        rows: [
          { label: "Secuencia", values: ["1–6", "Número de secuencia. El compilador lo ignora; antes servía para ordenar las tarjetas."] },
          { label: "Indicador", values: ["7", "Indicador: `*` comentario, `-` continuación, `/` salto de página en el listado."] },
          { label: "Área A", values: ["8–11", "Donde empiezan DIVISION, SECTION, nombres de párrafo y los niveles 01 y 77."] },
          { label: "Área B", values: ["12–72", "Las instrucciones y el resto de las declaraciones."] },
          { label: "Identificación", values: ["73–80", "Identificación. El compilador lo ignora: todo lo que escribas ahí se pierde."] },
        ],
      },
      {
        type: "code",
        lang: "cobol",
        code: `       IDENTIFICATION DIVISION.
       PROGRAM-ID. SALUDO.
      * Saluda al usuario. Escrito en formato fijo.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  WS-NOMBRE        PIC X(20) VALUE "Lucia".
       PROCEDURE DIVISION.
       PRINCIPAL.
           DISPLAY "Hola, " WS-NOMBRE
           STOP RUN.`,
        caption: "El mismo programa en formato fijo: siete espacios antes de cada DIVISION y once antes de cada instrucción.",
      },
      {
        type: "p",
        text: "Cuenta los espacios: `IDENTIFICATION` empieza en la columna 8, el inicio del área A. El asterisco del comentario está en la columna 7. `DISPLAY` empieza en la columna 12, el área B. Las columnas 1 a 6 están en blanco, pero en programas viejos vas a ver números como `000100`, `000200`.",
      },
      {
        type: "term",
        term: "Área A y área B",
        definition: "las dos zonas donde va el código. En el área A (columnas 8–11) empiezan los encabezados y nombres de párrafo; en el área B (12–72), las instrucciones.",
      },
      {
        type: "check",
        question: "En un programa en formato fijo escribes un `DISPLAY` que empieza en la columna 12 con un texto entre comillas tan largo que la comilla de cierre queda en la columna 76. ¿Qué pasa al compilar?",
        options: [
          "Nada raro: el compilador lee hasta la columna 80 y la cadena queda bien cerrada en la 76.",
          "Se pierde lo que pasa de la columna 72: la cadena queda sin cerrar y hay un error.",
          "El compilador mueve solo el texto que sobra a la línea siguiente y lo continúa.",
        ],
        answer: 1,
        explanation: "Todo lo que pasa de la columna 72 se ignora. Por eso las líneas largas se cortan y siguen en la próxima, con un `-` en la columna 7 si es una cadena larga.",
      },
      { type: "h2", text: "Fijo en el trabajo, libre en Forja" },
      {
        type: "p",
        text: "En Forja vas a escribir en formato libre porque es más cómodo: no tienes que contar espacios. En el trabajo vas a leer y editar formato fijo, casi siempre con un editor configurado para marcar las columnas. Los editores para mainframe, como las extensiones de COBOL para VS Code, muestran reglas verticales en las columnas 7, 8, 12 y 72.",
      },
      {
        type: "list",
        items: [
          "En formato libre, los comentarios se escriben con `*>` donde quieras.",
          "En formato fijo, un `*` en la columna 7 convierte toda la línea en comentario.",
          "El contenido es el mismo: solo cambia dónde se escribe cada cosa.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: pegar código en un editor que convierte espacios en tabulaciones. Una tabulación puede mover una instrucción del área B al área A, y el programa deja de compilar o, peor, el compilador interpreta la línea como el nombre de un párrafo.",
      },
      {
        type: "try",
        prompt: "En un programa en formato fijo ves la línea `000300* CALCULA EL INTERES DIARIO`. ¿Qué es cada parte?",
        answer: "`000300` son las columnas 1 a 6, el número de secuencia que el compilador ignora. El `*` está en la columna 7: la línea entera es un comentario. «CALCULA EL INTERES DIARIO» es el texto del comentario.",
      },
      {
        type: "check",
        question: "¿Cuál de estas líneas en formato fijo está mal ubicada?",
        options: [
          "`PROCEDURE DIVISION.` empezando en la columna 8, en el área A.",
          "`MOVE 0 TO WS-TOTAL` empezando en la columna 12, en el área B.",
          "`CALCULAR-TOTAL.` (un nombre de párrafo) empezando en la columna 20.",
          "Un comentario con `*` en la columna 7, el indicador de la línea.",
        ],
        answer: 2,
        explanation: "Los nombres de párrafo empiezan en el área A (columnas 8–11). En la columna 20 está en el área B, donde el compilador espera instrucciones.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes leer la forma de un programa. Ahora viene lo que hace único a COBOL: cómo describe sus datos. En la próxima lección vas a declarar un registro de cliente con niveles y la cláusula PIC.",
      },
    ],
    keyTakeaways: [
      "En formato fijo cada línea tiene 80 columnas y cada zona tiene un uso.",
      "Columnas 1–6: secuencia; 7: indicador (`*` comentario); 8–11: área A; 12–72: área B.",
      "Todo lo que pasa de la columna 72 se ignora: es una fuente clásica de errores.",
      "En Forja escribes en formato libre (`-free`, comentarios con `*>`); en el trabajo vas a leer formato fijo.",
    ],
  },
  {
    slug: "cobol-niveles-y-pic",
    title: "Niveles y PIC: describir un registro",
    summary: "Cómo COBOL describe los datos: registros con niveles 01 a 49, campos sueltos con 77, la cláusula PIC con X, 9 y A, y valores iniciales con VALUE.",
    skillId: "cobol",
    level: "principiante",
    minutes: 8,
    module: "Datos con forma",
    objective: "declarar un registro de cliente con niveles 01–49, elegir entre PIC `X`, `9` y `A`, y darle valores iniciales con `VALUE`.",
    blocks: [
      {
        type: "p",
        text: "Un banco recibe cada noche un archivo con miles de clientes. Cada línea tiene el mismo formato: 6 dígitos de número de cliente, 30 letras de nombre y 8 dígitos de fecha de alta. No hay comas ni separadores: cada dato ocupa siempre las mismas posiciones. ¿Cómo le dices a tu programa dónde está cada dato?",
      },
      {
        type: "p",
        text: "En COBOL describes la forma exacta del dato: cuántos caracteres ocupa, si son dígitos o texto, y cómo se agrupa. A diferencia de otros lenguajes, no existe un tipo «string» o «int» genérico: cada campo tiene un tamaño fijo, declarado por ti.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un formulario de papel con casilleros: «Número de cliente: seis cuadraditos», «Nombre: treinta cuadraditos». Los casilleros existen aunque estén vacíos y no puedes escribir de más. Eso es la `PIC`: el dibujo de los casilleros de cada campo.",
      },
      {
        type: "term",
        term: "PIC (PICTURE)",
        definition: "la cláusula que dice la forma de un campo: `X` es cualquier carácter, `9` es un dígito, `A` es una letra o espacio. `X(30)` es lo mismo que treinta X seguidas.",
      },
      { type: "h2", text: "Niveles: campos dentro de campos" },
      {
        type: "code",
        lang: "cobol",
        code: `01 CLIENTE.
   05 CLI-NUMERO        PIC 9(6).
   05 CLI-NOMBRE        PIC X(30).
   05 CLI-FECHA-ALTA.
      10 CLI-ANIO       PIC 9(4).
      10 CLI-MES        PIC 9(2).
      10 CLI-DIA        PIC 9(2).
77 WS-CONTADOR          PIC 9(5) VALUE 0.`,
        caption: "Un registro de 44 caracteres: 6 + 30 + 8. La fecha es un grupo con tres campos adentro.",
      },
      {
        type: "term",
        term: "Nivel",
        definition: "el número al principio de cada declaración. `01` es el registro completo; los números mayores (02 a 49) son partes de lo que está arriba. `77` es un campo suelto, que no pertenece a ningún registro.",
      },
      {
        type: "p",
        text: "`CLIENTE` no tiene `PIC`: es un grupo, la suma de lo que contiene. `CLI-FECHA-ALTA` también es un grupo, con año, mes y día. Puedes usar el registro entero (por ejemplo, para leerlo de un archivo de una vez), un grupo (la fecha completa) o un campo elemental (solo el mes).",
      },
      {
        type: "diagram",
        caption: "El registro CLIENTE contiene campos, y la fecha de alta es a su vez un grupo de tres campos.",
        layout: "nested",
        root: {
          label: "01 CLIENTE",
          sub: "44 caracteres",
          children: [
            { label: "05 CLI-NUMERO", sub: "PIC 9(6)" },
            { label: "05 CLI-NOMBRE", sub: "PIC X(30)" },
            {
              label: "05 CLI-FECHA-ALTA",
              sub: "grupo de 8",
              highlight: true,
              children: [
                { label: "10 CLI-ANIO", sub: "PIC 9(4)" },
                { label: "10 CLI-MES", sub: "PIC 9(2)" },
                { label: "10 CLI-DIA", sub: "PIC 9(2)" },
              ],
            },
          ],
        },
      },
      {
        type: "check",
        question: "Lees la línea `000042ANA PEREZ` (con espacios hasta completar 30) seguida de `20260315` en el registro `CLIENTE`. ¿Qué vale `CLI-MES`?",
        options: ["`2026`", "`03`", "`15`", "`0315`"],
        answer: 1,
        explanation: "La fecha ocupa las posiciones 37 a 44: los primeros cuatro dígitos son el año (2026), los dos siguientes el mes (03) y los dos últimos el día (15).",
      },
      { type: "h2", text: "X, 9 o A: cómo elegir" },
      {
        type: "list",
        items: [
          "`9` para todo lo que vas a sumar, comparar como número o validar como dígitos: importes, cantidades, fechas.",
          "`X` para texto y para códigos que no son cantidades: nombres, direcciones, un código postal con letras.",
          "`A` (solo letras y espacios) existe, pero casi no se usa: `X` es más flexible.",
        ],
      },
      {
        type: "p",
        text: "`VALUE` da un valor inicial cuando el programa arranca, como `VALUE 0` en el contador. Sin `VALUE`, el contenido inicial de un campo no está garantizado: no confíes en que empiece en cero o en blanco. El prefijo `WS-` (de working-storage) o `CLI-` no es obligatorio, pero casi todos los equipos lo usan para saber de dónde viene cada campo.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: guardar un número de documento o de teléfono en `PIC 9` porque «son números». Si nunca vas a hacer cuentas con él y puede tener ceros a la izquierda, guiones o letras en otro país, usa `PIC X`. Los números de cuenta y documentos son datos sensibles: más adelante vas a ver cómo no exponerlos en los listados.",
      },
      {
        type: "try",
        prompt: "Declara un registro `PRODUCTO` con: un código de 8 caracteres que puede tener letras, una descripción de 25 caracteres y un stock de hasta 99999 unidades. ¿Cuántos caracteres ocupa en total?",
        answer: "Una opción: `01 PRODUCTO.` con `05 PRD-CODIGO PIC X(8).`, `05 PRD-DESCRIPCION PIC X(25).` y `05 PRD-STOCK PIC 9(5).`. Ocupa 8 + 25 + 5 = 38 caracteres. El stock es `9` porque vas a sumarlo y restarlo; el código es `X` porque puede tener letras.",
      },
      {
        type: "check",
        question: "Un compañero declara `05 CLI-CODIGO-POSTAL PIC 9(4).` y llega el código postal argentino `C1425`. ¿Qué problema hay?",
        options: [
          "Ninguno: `PIC 9` acepta letras si son pocas y las guarda tal cual llegan en el registro de entrada.",
          "El campo numérico recibe una letra y cualquier cuenta o validación puede fallar: va `PIC X`.",
          "Solo el largo: hay que cambiarlo a `PIC 9(5)` para que entren los cinco caracteres.",
        ],
        answer: 1,
        explanation: "Un código postal es un código, no una cantidad: no lo vas a sumar. Con `PIC X(8)` cabe cualquier formato y no hay riesgo de datos no numéricos en un campo numérico.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Faltan dos cosas para manejar dinero: los números negativos y los decimales. En la próxima lección vas a ver cómo se guardan (con `S` y `V`) y cómo se muestran lindos en un reporte.",
      },
    ],
    keyTakeaways: [
      "En COBOL cada campo tiene un tamaño fijo que declaras con `PIC`: `X` texto, `9` dígitos, `A` letras.",
      "Los niveles arman registros: `01` es el registro, 02–49 son sus partes y `77` es un campo suelto.",
      "Un grupo no tiene `PIC`: es la suma de los campos que contiene y se puede usar entero.",
      "Usa `9` solo para lo que vas a calcular; códigos y documentos van en `X`. Inicializa con `VALUE`.",
    ],
  },
  {
    slug: "cobol-signo-decimales-y-campos-editados",
    title: "Signo, decimales y campos editados",
    summary: "Guarda importes con signo y decimales usando S y V, y muéstralos en reportes con campos editados: Z, $, coma, punto y signo.",
    skillId: "cobol",
    level: "principiante",
    minutes: 8,
    module: "Datos con forma",
    objective: "declarar importes con `S` y `V` y mostrarlos en un reporte con campos editados (`Z`, `$`, coma, punto y `-`).",
    blocks: [
      {
        type: "p",
        text: "Un cliente tiene un saldo de -1.234,50 pesos: está en descubierto. Si tu campo no admite signo, el programa lo guarda como 1.234,50 y el cliente aparece con plata a favor. Y si el campo no tiene decimales, los 50 centavos desaparecen. En un banco, cualquiera de los dos errores es grave.",
      },
      {
        type: "term",
        term: "S (signo)",
        definition: "al principio de una PIC numérica, indica que el campo puede ser negativo. `PIC S9(5)` guarda de -99999 a 99999. Sin la `S`, el signo se pierde.",
      },
      {
        type: "term",
        term: "V (decimal implícito)",
        definition: "marca dónde va la coma decimal, pero no ocupa lugar. `PIC 9(5)V99` guarda 7 dígitos: 5 enteros y 2 decimales.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un precio escrito en centavos en una etiqueta de depósito: «012550». Todo el mundo en el depósito sabe que los dos últimos dígitos son centavos, así que no hace falta escribir la coma. La `V` es ese acuerdo: la coma no está escrita, pero todos saben dónde va.",
      },
      { type: "h2", text: "Guardar: S y V" },
      {
        type: "code",
        lang: "cobol",
        code: `01 WS-SALDO          PIC S9(7)V99 VALUE -1234.50.
01 WS-SALDO-MAL      PIC 9(7).
*> En los cálculos, la V se respeta:
*> WS-SALDO vale -1234.50 y ocupa 9 dígitos.
MOVE WS-SALDO TO WS-SALDO-MAL
*> WS-SALDO-MAL vale 1234: perdió el signo y los centavos`,
        caption: "La S conserva el signo y la V los decimales. Si el destino no los tiene, se pierden sin aviso.",
      },
      {
        type: "p",
        text: "Los campos con `V` no están pensados para mostrarse. En un mainframe, si haces `DISPLAY` de `WS-SALDO` vas a ver los dígitos sin coma y con el signo «metido» en el último carácter, algo como `00012345}`. GnuCOBOL muestra el punto, pero no te acostumbres: para mostrar se usan campos editados.",
      },
      {
        type: "check",
        question: "Necesitas guardar el precio de un producto, que puede llegar a 99.999,99 y nunca es negativo. ¿Qué PIC eliges?",
        options: ["`PIC 9(5).99`", "`PIC 9(5)V99`", "`PIC X(8)`", "`PIC S9(7)`"],
        answer: 1,
        explanation: "`9(5)V99` guarda 5 enteros y 2 decimales para calcular. `9(5).99` es un campo editado (para mostrar, no para calcular), `X(8)` es texto y `S9(7)` no tiene decimales.",
      },
      { type: "h2", text: "Mostrar: campos editados" },
      {
        type: "term",
        term: "Campo editado",
        definition: "un campo pensado para mostrar un número a personas: con punto decimal visible, separador de miles, sin ceros a la izquierda o con signo. No se usa para hacer cuentas.",
      },
      {
        type: "compare",
        caption: "El mismo número, 1234.5, movido a distintos campos editados (en COBOL el punto decimal y la coma de miles se usan como en inglés, salvo que el programa diga lo contrario)",
        columns: ["PIC", "Se muestra como"],
        rows: [
          { label: "Con ceros", values: ["`999,999.99`", "`001,234.50`"] },
          { label: "Sin ceros a la izquierda", values: ["`ZZZ,ZZ9.99`", "`  1,234.50`"] },
          { label: "Con moneda flotante", values: ["`$$$,$$9.99`", "` $1,234.50`"] },
          { label: "Con signo flotante (si fuera -1234.5)", values: ["`-(6)9.99`", "`  -1234.50`"] },
        ],
      },
      {
        type: "p",
        text: "`Z` reemplaza los ceros de la izquierda por espacios. El `9` del final obliga a mostrar al menos un dígito, así el cero se ve como `0.00` y no como blancos. `$` y `-` repetidos son «flotantes»: se ubican justo antes del primer dígito. Con `-`, el signo solo aparece si el número es negativo.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para mostrar sin los espacios de la izquierda, usa `FUNCTION TRIM(WS-SALIDA)`. Muchos países escriben la coma decimal al revés; COBOL lo resuelve con `DECIMAL-POINT IS COMMA` en la ENVIRONMENT DIVISION. En Forja vas a usar el punto.",
      },
      {
        type: "try",
        prompt: "Tienes `01 WS-ED PIC ZZZ9.99.` y le mueves el valor 0. ¿Qué se muestra? ¿Y si la PIC fuera `ZZZZ.ZZ`?",
        answer: "Con `ZZZ9.99` se muestra `   0.00`: el 9 y los dos decimales con 9 obligan a mostrar «0.00». Con `ZZZZ.ZZ`, un cero se muestra todo en blanco, lo que en un reporte parece un dato faltante. Por eso el último dígito entero suele ser `9`.",
      },
      {
        type: "check",
        question: "Un reporte de deudas muestra los saldos negativos como positivos. El campo de salida es `PIC ZZZ,ZZ9.99`. ¿Qué cambio lo corrige?",
        options: [
          "Agregar `S` al principio, como en los campos de cálculo: `SZZZ,ZZ9.99`.",
          "Usar un signo en la edición, por ejemplo `-ZZZ,ZZ9.99` o `-(6)9.99`.",
          "Cambiarlo a `PIC X(10)` para que el `-` del saldo se copie como texto.",
        ],
        answer: 1,
        explanation: "La `S` es para campos de cálculo. En un campo editado, el signo se muestra con un símbolo de edición como `-` (o `CR`/`DB` en reportes contables).",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora todos los números se guardaron como texto, un dígito por byte. En la próxima lección vas a ver que COBOL puede guardarlos de formas más compactas, como `COMP-3`, y por qué eso importa cuando procesas millones de registros.",
      },
    ],
    keyTakeaways: [
      "`S` permite negativos y `V` marca la coma decimal sin ocupar lugar: `PIC S9(7)V99` es un importe típico.",
      "Si mueves a un campo sin `S` o sin decimales, se pierden el signo o los centavos, sin aviso.",
      "Los campos editados (`Z`, `$`, `,`, `.`, `-`) son para mostrar; los campos con `V`, para calcular.",
      "Termina la parte entera con `9` para que el cero se vea como `0.00` y usa `FUNCTION TRIM` al mostrar.",
    ],
  },
  {
    slug: "cobol-usage-comp-3-y-redefines",
    title: "Cómo se guarda un número: DISPLAY, COMP, COMP-3 y REDEFINES",
    summary: "Qué cambia entre USAGE DISPLAY, COMP y COMP-3, por qué el decimal empaquetado es el estándar para dinero y cómo REDEFINES da otra vista a los mismos bytes.",
    skillId: "cobol",
    level: "intermedio",
    minutes: 8,
    module: "Datos con forma",
    objective: "elegir el `USAGE` de un campo numérico, calcular cuántos bytes ocupa un `COMP-3` y leer un `REDEFINES`.",
    blocks: [
      {
        type: "p",
        text: "Un archivo de movimientos tiene 50 millones de registros con cinco importes cada uno. Si cada importe ocupa 11 bytes en lugar de 6, el archivo pesa cientos de megas más, tarda más en leerse y cuesta más guardarlo. Por eso COBOL te deja elegir cómo se guarda cada número, no solo qué valores admite.",
      },
      {
        type: "term",
        term: "USAGE",
        definition: "la cláusula que dice cómo se guarda un campo en memoria. `DISPLAY` (la opción por defecto) guarda un dígito por byte; `COMP` lo guarda en binario; `COMP-3`, en decimal empaquetado.",
      },
      {
        type: "term",
        term: "COMP-3 (decimal empaquetado)",
        definition: "una forma de guardar números decimales con dos dígitos por byte y el signo en la última mitad del último byte. Es exacta: no pierde centavos.",
      },
      { type: "h2", text: "Tres formas de guardar el mismo número" },
      {
        type: "compare",
        caption: "El importe -123.45 declarado como S9(3)V99 con cada USAGE",
        columns: ["Cómo guarda", "Bytes"],
        rows: [
          { label: "DISPLAY", values: ["Un dígito por byte; el signo va mezclado con el último dígito", "5"] },
          { label: "COMP-3", values: ["Dos dígitos por byte; bytes 12 34 5D (D = negativo)", "3"] },
          { label: "COMP", values: ["Entero binario de -12345; la V solo la sabe el programa", "4"] },
        ],
      },
      {
        type: "p",
        text: "En `COMP-3` cada mitad de byte guarda un dígito, y la última mitad guarda el signo: `C` positivo, `D` negativo y `F` sin signo. Para calcular cuántos bytes ocupa: suma los dígitos, súmale 1 por el signo y divide por 2 redondeando para arriba. `S9(7)V99 COMP-3` tiene 9 dígitos: (9 + 1) / 2 = 5 bytes.",
      },
      {
        type: "code",
        lang: "cobol",
        code: `01 WS-IMPORTE      PIC S9(7)V99 COMP-3.  *> 5 bytes, exacto
01 WS-CONTADOR     PIC S9(8)    COMP.    *> 4 bytes, binario
01 WS-PANTALLA     PIC -(7)9.99.         *> para mostrar
    ADD 0.10 TO WS-IMPORTE                *> 0.10 exacto, no 0.1000001
    ADD 1    TO WS-CONTADOR
    MOVE WS-IMPORTE TO WS-PANTALLA`,
        caption: "Importes en COMP-3, contadores y subíndices en COMP, y un campo editado para mostrar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una calculadora de mostrador frente a una planilla que usa decimales binarios. Si sumas diez veces 0,10 en la calculadora te da exactamente 1,00. En muchos lenguajes, 0.1 + 0.2 da 0.30000000000000004 porque guardan los decimales en binario. `COMP-3` es la calculadora: trabaja en base 10, como el dinero.",
      },
      {
        type: "check",
        question: "¿Cuántos bytes ocupa `PIC S9(5) COMP-3`?",
        options: ["5 bytes", "3 bytes", "2 bytes", "6 bytes"],
        answer: 1,
        explanation: "Son 5 dígitos más el medio byte del signo: 6 mitades de byte, es decir 3 bytes completos.",
      },
      { type: "h2", text: "Cuándo usar cada uno" },
      {
        type: "list",
        items: [
          "**COMP-3** para importes, tasas y todo lo que lleve decimales de dinero. Es lo habitual en archivos y en DB2 (`DECIMAL`).",
          "**COMP** (binario) para contadores y subíndices de tablas: el procesador opera con ellos muy rápido.",
          "**DISPLAY** para campos que se intercambian como texto con otros sistemas o que una persona tiene que leer en el archivo.",
        ],
      },
      { type: "h2", text: "REDEFINES: otra vista de los mismos bytes" },
      {
        type: "p",
        text: "A veces un mismo lugar de memoria se interpreta de dos formas. Por ejemplo, una fecha que llega como texto de 8 caracteres y que quieres leer también por partes. `REDEFINES` declara un segundo nombre para los mismos bytes, sin copiar nada.",
      },
      {
        type: "code",
        lang: "cobol",
        code: `01 WS-FECHA-TXT       PIC X(8).
01 WS-FECHA REDEFINES WS-FECHA-TXT.
   05 WS-ANIO         PIC 9(4).
   05 WS-MES          PIC 9(2).
   05 WS-DIA          PIC 9(2).
    MOVE "20261221" TO WS-FECHA-TXT
    DISPLAY WS-MES          *> muestra 12`,
        caption: "WS-FECHA y WS-FECHA-TXT son los mismos 8 bytes vistos de dos maneras.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`REDEFINES` no convierte nada. Si redefines un campo `COMP-3` como `PIC X` y lo muestras, vas a ver bytes ilegibles. Y si los bytes de texto no son dígitos, usar la vista numérica en una cuenta es la receta clásica del abend S0C7. Un abend es la terminación anormal de un programa: el sistema lo detiene y deja un código. Los vas a estudiar en producción.",
      },
      {
        type: "try",
        prompt: "Un archivo viejo guarda el saldo como `PIC S9(9)V99 COMP-3`. ¿Cuántos bytes ocupa en el registro? Si cambiaran a `DISPLAY`, ¿cuántos ocuparía?",
        answer: "En `COMP-3`: 11 dígitos + 1 de signo = 12 mitades = 6 bytes. En `DISPLAY`: 11 bytes, uno por dígito (el signo va dentro del último). Cambiar el USAGE cambia el largo del registro, y todos los programas que leen ese archivo tendrían que cambiar también.",
      },
      {
        type: "check",
        question: "Un equipo nuevo propone guardar los saldos en un campo de punto flotante (`COMP-2`) «porque es más moderno». ¿Qué le responderías?",
        options: [
          "Que está bien: el punto flotante es igual de exacto con dos decimales y además ocupa menos espacio en disco.",
          "Que no: el punto flotante no representa exacto muchos decimales y los centavos no cuadran. Va `COMP-3`.",
          "Que da lo mismo, porque COBOL redondea todo al final de cada cálculo y los centavos terminan iguales.",
        ],
        answer: 1,
        explanation: "El punto flotante guarda aproximaciones binarias. Con millones de operaciones, las diferencias de centavos se acumulan y los balances no cierran. El decimal empaquetado es exacto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes describir un campo y cómo se guarda. ¿Y si necesitas doce importes, uno por mes? En la próxima lección vas a declarar tablas con `OCCURS`.",
      },
    ],
    keyTakeaways: [
      "`USAGE` decide cómo se guarda un número: `DISPLAY` (un dígito por byte), `COMP` (binario) o `COMP-3` (empaquetado).",
      "`COMP-3` es exacto y compacto: (dígitos + 1) / 2 bytes, con el signo en la última mitad (C, D o F).",
      "Para dinero, `COMP-3`; para contadores y subíndices, `COMP`; nunca punto flotante.",
      "`REDEFINES` da otro nombre a los mismos bytes sin convertir nada.",
    ],
    practice: ["cobol-decodificar-comp-3"],
  },
  {
    slug: "cobol-tablas-con-occurs",
    title: "Tablas con OCCURS e INITIALIZE",
    summary: "Declara tablas con OCCURS, recórrelas con subíndices desde 1, ponlas en cero con INITIALIZE y evita salirte de sus límites.",
    skillId: "cobol",
    level: "intermedio",
    minutes: 7,
    module: "Datos con forma",
    objective: "declarar una tabla con `OCCURS`, recorrerla con un subíndice sin salirte de los límites y limpiarla con `INITIALIZE`.",
    blocks: [
      {
        type: "p",
        text: "Tienes que sumar las ventas de una tienda por mes. Podrías declarar doce campos: `WS-ENERO`, `WS-FEBRERO`… y escribir doce sumas. Funciona, pero si mañana te piden ventas por día, son 365 campos. COBOL tiene una forma de declarar muchos campos iguales con un solo nombre.",
      },
      {
        type: "term",
        term: "OCCURS",
        definition: "la cláusula que repite un campo o un grupo una cantidad fija de veces, formando una tabla. Es lo que en otros lenguajes se llama arreglo o array.",
      },
      {
        type: "term",
        term: "Subíndice",
        definition: "el número entre paréntesis que elige un elemento de la tabla: `WS-VENTA(3)` es el tercero. En COBOL se cuenta desde 1, no desde 0.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los casilleros numerados de un vestuario: todos iguales, uno al lado del otro, del 1 al 12. Para encontrar tus cosas solo necesitas el número. La analogía se rompe en algo: si pides el casillero 13 en un vestuario de 12, COBOL no te avisa; te abre el lugar de memoria que sigue, que es de otro.",
      },
      { type: "h2", text: "Declarar y recorrer" },
      {
        type: "code",
        lang: "cobol",
        code: `01 WS-VENTAS.
   05 WS-VENTA-MES    PIC S9(9)V99 COMP-3 OCCURS 12 TIMES.
01 WS-MES             PIC 9(2)  COMP.
01 WS-TOTAL           PIC S9(11)V99 COMP-3 VALUE 0.
    INITIALIZE WS-VENTAS                  *> todo en cero
    MOVE 1500.75 TO WS-VENTA-MES(3)       *> marzo
    PERFORM VARYING WS-MES FROM 1 BY 1 UNTIL WS-MES > 12
        ADD WS-VENTA-MES(WS-MES) TO WS-TOTAL
    END-PERFORM`,
        caption: "Una tabla de 12 importes, una carga en marzo y un recorrido que suma todo el año.",
      },
      {
        type: "p",
        text: "`OCCURS 12 TIMES` crea doce importes seguidos en memoria. `PERFORM VARYING` es un bucle: empieza con `WS-MES` en 1, le suma 1 cada vuelta y termina cuando pasa de 12. Lo vas a ver en detalle en la lección de bucles. El subíndice se declara `COMP` porque es un contador.",
      },
      {
        type: "check",
        question: "En la tabla de arriba, un error hace que el bucle termine con `UNTIL WS-MES > 13`. ¿Qué pasa en la última vuelta?",
        options: [
          "COBOL detecta que el índice salió de la tabla y detiene el programa con un mensaje claro del error.",
          "Se lee la memoria que sigue a la tabla como si fuera un importe: el total queda mal o hay un abend.",
          "La vuelta 13 se ignora automáticamente, porque la tabla se declaró con `OCCURS 12 TIMES`.",
        ],
        answer: 1,
        explanation: "Por defecto COBOL no revisa los límites de las tablas: lee lo que haya en esa posición de memoria. Puede dar un total incorrecto en silencio o un abend como S0C7 o S0C4.",
      },
      { type: "h2", text: "INITIALIZE y las tablas de grupos" },
      {
        type: "p",
        text: "`INITIALIZE` pone cada campo en su valor «vacío» según su tipo: los numéricos en cero y los alfanuméricos en espacios. Es más seguro que `MOVE 0 TO WS-VENTAS`, que trataría todo el grupo como texto y llenaría los campos `COMP-3` con caracteres que no son números válidos.",
      },
      {
        type: "code",
        lang: "cobol",
        code: `01 WS-SUCURSALES.
   05 WS-SUC OCCURS 50 TIMES INDEXED BY IX-SUC.
      10 WS-SUC-CODIGO  PIC X(4).
      10 WS-SUC-TOTAL   PIC S9(9)V99 COMP-3.
    INITIALIZE WS-SUCURSALES
    SET IX-SUC TO 1
    SEARCH WS-SUC
        AT END DISPLAY "SUCURSAL NO ENCONTRADA"
        WHEN WS-SUC-CODIGO(IX-SUC) = "CENT"
            ADD 100 TO WS-SUC-TOTAL(IX-SUC)
    END-SEARCH`,
        caption: "Una tabla de grupos: cada sucursal tiene código y total. SEARCH la recorre buscando un código.",
      },
      {
        type: "p",
        text: "`OCCURS` también puede repetir un grupo: cada sucursal tiene su código y su total. `INDEXED BY` crea un índice, un subíndice optimizado que usa `SEARCH` para recorrer la tabla hasta encontrar lo que buscas. `AT END` se ejecuta si llega al final sin encontrarlo.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para detectar subíndices fuera de rango mientras pruebas, compila con la opción de chequeo de límites. En GnuCOBOL es `-debug` (o `-fec=bound-subscript`); en Enterprise COBOL, la opción `SSRANGE`. Tiene un costo de rendimiento, así que muchas empresas la usan en pruebas y no en producción.",
      },
      {
        type: "try",
        prompt: "Declara una tabla para guardar la temperatura máxima de cada día de una semana, con un decimal y valores negativos posibles. ¿Qué PIC usarías y cómo leerías la del miércoles?",
        answer: "Una opción: `01 WS-SEMANA.` con `05 WS-TEMP PIC S9(2)V9 OCCURS 7 TIMES.`. Si el lunes es el 1, el miércoles es `WS-TEMP(3)`. La `S` admite temperaturas bajo cero y `V9` guarda un decimal.",
      },
      {
        type: "check",
        question: "¿Por qué conviene `INITIALIZE WS-VENTAS` en lugar de `MOVE ZEROS TO WS-VENTAS` cuando la tabla tiene campos `COMP-3`?",
        options: [
          "Porque `MOVE` sobre un grupo copia texto y deja bytes que no son `COMP-3` válidos; `INITIALIZE` respeta cada tipo.",
          "Porque `MOVE ZEROS` no existe en COBOL: para poner un campo en cero hay que usar `MOVE 0` en cada elemento.",
          "Porque `INITIALIZE` es más rápido en todos los casos, ya que el compilador lo traduce a una sola instrucción.",
        ],
        answer: 0,
        explanation: "Un grupo siempre se trata como alfanumérico. `MOVE ZEROS` llena cada byte con el carácter «0», que no es un `COMP-3` válido. `INITIALIZE` respeta el tipo de cada campo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes campos, registros y tablas. Antes de hacer cuentas, falta entender la instrucción que más vas a usar: `MOVE`. Copiar un dato parece trivial, pero entre campos de distinto tamaño tiene reglas que sorprenden.",
      },
    ],
    keyTakeaways: [
      "`OCCURS n TIMES` repite un campo o un grupo y forma una tabla; los subíndices empiezan en 1.",
      "COBOL no revisa los límites por defecto: salirte de la tabla lee o pisa memoria ajena.",
      "`INITIALIZE` pone cada campo en cero o espacios según su tipo; un `MOVE` sobre el grupo no.",
      "`INDEXED BY` y `SEARCH` sirven para buscar en una tabla; en pruebas, activa el chequeo de límites.",
    ],
  },
  {
    slug: "cobol-move-truncado-y-alineacion",
    title: "MOVE: alineación, truncado y referencias por posición",
    summary: "Predice qué pasa al mover datos entre campos de distinto tamaño: alineación de texto y números, truncado silencioso y referencias por posición.",
    skillId: "cobol",
    level: "intermedio",
    minutes: 7,
    module: "Datos con forma",
    objective: "predecir el resultado de un `MOVE` entre campos de distinto tamaño y tipo, y copiar solo una parte de un campo con referencias por posición.",
    blocks: [
      {
        type: "p",
        text: "Un cliente se queja: en su resumen dice «MARIA» y él se llama «MARIANA». En otro caso, un importe de 12.345 aparece como 345. Nadie borró nada: los datos se copiaron con `MOVE` a campos más chicos, y COBOL recortó sin avisar. Entender esas reglas te ahorra horas de búsqueda.",
      },
      {
        type: "term",
        term: "Truncado",
        definition: "lo que pasa cuando copias un dato a un campo donde no cabe: se cortan los caracteres o dígitos que sobran, sin ningún error ni aviso.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en guardar un texto en una caja de tamaño fijo. Con texto, lo pones contra la pared izquierda: si sobra lugar queda vacío a la derecha y si no entra, se corta el final. Con números, alineas la coma decimal en el centro de la caja: lo que no entra se corta por los dos bordes.",
      },
      { type: "h2", text: "Las reglas, con ejemplos" },
      {
        type: "code",
        lang: "cobol",
        code: `01 WS-NOMBRE      PIC X(5).
01 WS-CHICO       PIC 9(3).
01 WS-DEC         PIC 9(3)V99.
01 WS-SIN-SIGNO   PIC 9(3).
    MOVE "MARIANA" TO WS-NOMBRE      *> "MARIA"  (corta a la derecha)
    MOVE "ANA"     TO WS-NOMBRE      *> "ANA  "  (rellena con espacios)
    MOVE 12345     TO WS-CHICO       *> 345      (corta a la izquierda)
    MOVE 7         TO WS-CHICO       *> 007      (rellena con ceros)
    MOVE 1234.567  TO WS-DEC         *> 234.56   (corta los dos lados)
    MOVE -42       TO WS-SIN-SIGNO   *> 042      (pierde el signo)`,
        caption: "Cada comentario muestra lo que queda en el campo destino después del MOVE.",
      },
      {
        type: "list",
        items: [
          "**Texto (`X`)**: se alinea a la izquierda. Sobra lugar → espacios a la derecha. Falta lugar → se cortan los últimos caracteres.",
          "**Números (`9`)**: se alinean por la coma decimal. Faltan dígitos → ceros. Sobran → se pierden los de más a la izquierda y los decimales de más.",
          "**Sin `S` en el destino**: el número queda positivo.",
        ],
      },
      {
        type: "check",
        question: "Tienes `01 WS-IMPORTE PIC 9(4)V99.` y haces `MOVE 98765.4321 TO WS-IMPORTE`. ¿Qué queda?",
        options: ["`9876.54`", "`8765.43`", "`8765.4321`", "Un error de compilación"],
        answer: 1,
        explanation: "Se alinea por la coma: caben 4 enteros (8765, se pierde el 9 de la izquierda) y 2 decimales (43, se pierde 21). Sin redondeo y sin aviso.",
      },
      { type: "h2", text: "El truncado de la izquierda es el peligroso" },
      {
        type: "p",
        text: "Perder letras al final de un nombre se nota. Perder el dígito de más a la izquierda de un importe no: 12.345 se convierte en 345, que parece un número razonable. Por eso, cuando un campo destino es más chico que el origen, revisa si el valor puede crecer. GnuCOBOL avisa cuando un valor literal no cabe (por ejemplo, con `-Wall`), pero si el origen es otra variable, el problema aparece recién con datos reales.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: agrandar un campo en un programa (por ejemplo, el saldo pasa de `9(7)V99` a `9(9)V99`) y no en los demás programas que lo reciben. Los importes grandes se truncan en el programa que quedó viejo. En la lección de copybooks vas a ver cómo evitarlo.",
      },
      { type: "h2", text: "Referencias por posición" },
      {
        type: "p",
        text: "A veces necesitas solo una parte de un campo: los primeros cuatro caracteres de un código, o el año de una fecha guardada como texto. Las referencias por posición lo hacen sin declarar campos nuevos: `campo(inicio:largo)`, contando desde 1.",
      },
      {
        type: "code",
        lang: "cobol",
        code: `01 WS-CUENTA      PIC X(16) VALUE "4517123456789012".
01 WS-VISIBLE     PIC X(16).
    MOVE ALL "*" TO WS-VISIBLE
    MOVE WS-CUENTA(13:4) TO WS-VISIBLE(13:4)
    DISPLAY WS-VISIBLE           *> ************9012`,
        caption: "Enmascarar un número de cuenta: solo se copian los últimos 4 caracteres.",
      },
      {
        type: "term",
        term: "Referencia por posición",
        definition: "la forma `campo(inicio:largo)` de usar solo un pedazo de un campo. `WS-CUENTA(13:4)` son 4 caracteres a partir del 13.",
      },
      {
        type: "try",
        prompt: "Tienes `01 WS-FECHA PIC X(8) VALUE \"20261221\".`. Escribe la referencia por posición para el mes y para el día.",
        answer: "El mes es `WS-FECHA(5:2)` (caracteres 5 y 6: «12») y el día es `WS-FECHA(7:2)` (caracteres 7 y 8: «21»). El año sería `WS-FECHA(1:4)`.",
      },
      {
        type: "check",
        question: "Quieres mostrar en un log solo los últimos 4 dígitos de una tarjeta guardada en `WS-TARJETA PIC X(16)`. ¿Qué expresión usas?",
        options: ["`WS-TARJETA(12:4)`", "`WS-TARJETA(13:4)`", "`WS-TARJETA(4:13)`", "`WS-TARJETA(16:4)`"],
        answer: 1,
        explanation: "Los últimos 4 de 16 caracteres empiezan en la posición 13 (13, 14, 15 y 16). `(16:4)` se saldría del campo, y `(4:13)` son 13 caracteres desde el cuarto.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con `MOVE` copias datos. Ahora toca calcular con ellos: sumar intereses, dividir cuotas y redondear centavos. En la próxima lección vas a usar `COMPUTE` con `ROUNDED` y a detectar cuando un resultado no entra en su campo.",
      },
    ],
    keyTakeaways: [
      "El texto se alinea a la izquierda y se corta por la derecha; los números se alinean por la coma decimal.",
      "Un número que no entra pierde los dígitos de la izquierda, sin aviso: es el truncado más peligroso.",
      "Si el destino no tiene `S`, el valor queda positivo.",
      "`campo(inicio:largo)` usa solo una parte de un campo, contando desde 1.",
    ],
  },
];

export default lessons;
