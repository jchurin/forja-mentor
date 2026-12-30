import type { Lesson } from "../../types";

/** COBOL: La lógica del programa, Trabajar con texto y el inicio de Archivos y batch (lecciones 9–16). Plan: docs/curriculum/cobol.md */
const lessons: Lesson[] = [
  {
    slug: "cobol-aritmetica-compute-y-rounded",
    title: "Aritmética: COMPUTE, ROUNDED y ON SIZE ERROR",
    summary: "Calcula intereses y cuotas con COMPUTE, ADD, SUBTRACT, MULTIPLY y DIVIDE, redondea con ROUNDED y detecta desbordes y divisiones por cero.",
    skillId: "cobol",
    level: "intermedio",
    minutes: 8,
    module: "La lógica del programa",
    objective: "calcular un interés con `COMPUTE ... ROUNDED`, usar `ADD`, `SUBTRACT`, `MULTIPLY` y `DIVIDE`, y atrapar desbordes con `ON SIZE ERROR`.",
    blocks: [
      {
        type: "p",
        text: "Un plazo fijo de 100.000 pesos paga un 3,5 % anual, y el banco acredita el interés cada mes. 100.000 × 0,035 / 12 da 291,6666… ¿Le pagas 291,66 o 291,67 al cliente? Multiplicado por un millón de cuentas, esa diferencia de un centavo es mucho dinero, y la regla tiene que ser la misma en todos los programas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una caja registradora que, por defecto, tira a la basura los centavos que no entran en el ticket. No redondea: corta. Si quieres redondear, tienes que apretar un botón especial. En COBOL ese botón se llama `ROUNDED`, y si no lo aprietas, el resultado se trunca.",
      },
      { type: "h2", text: "COMPUTE y ROUNDED" },
      {
        type: "code",
        lang: "cobol",
        code: `01 WS-CAPITAL   PIC S9(9)V99 COMP-3 VALUE 100000.00.
01 WS-TASA      PIC S9V9(6)  COMP-3 VALUE 0.035.
01 WS-INTERES   PIC S9(9)V99 COMP-3.
    COMPUTE WS-INTERES ROUNDED = WS-CAPITAL * WS-TASA / 12
        ON SIZE ERROR
            PERFORM ERROR-DE-CALCULO
    END-COMPUTE
*> Con ROUNDED: 291.67. Sin ROUNDED: 291.66`,
        caption: "COMPUTE acepta fórmulas con + - * / y paréntesis. ROUNDED redondea al último decimal del campo destino.",
      },
      {
        type: "term",
        term: "ROUNDED",
        definition: "la opción que redondea el resultado a los decimales del campo destino. Sin ella, COBOL corta los decimales sobrantes. Por defecto, la mitad se redondea alejándose del cero.",
      },
      {
        type: "p",
        text: "`COMPUTE` evalúa la fórmula con decimales exactos y recién al final guarda el resultado en el campo destino. Si el destino tiene dos decimales, ahí se decide: con `ROUNDED`, 291,6666 queda en 291,67; sin `ROUNDED`, en 291,66. No hay una opción «correcta» universal: la decide el negocio, y tu trabajo es que el código haga exactamente lo que dice la regla.",
      },
      {
        type: "check",
        question: "Un préstamo de 1.000,00 se divide en 3 cuotas con `COMPUTE WS-CUOTA = 1000 / 3`, y `WS-CUOTA` es `PIC 9(5)V99`. ¿Cuánto vale la cuota y qué pasa con el total?",
        options: [
          "333,34, porque COBOL redondea siempre hacia arriba, y las tres cuotas suman 1.000,02.",
          "333,33, y las tres suman 999,99: falta un centavo que hay que asignar a una cuota.",
          "333,3333, porque COBOL guarda todos los decimales del cálculo, y la suma da 1.000,00 exacto.",
        ],
        answer: 1,
        explanation: "Sin `ROUNDED` se trunca a 333,33. Las tres cuotas suman 999,99: los sistemas reales suelen sumar la diferencia a la última cuota. El campo destino nunca guarda más decimales de los que declara.",
      },
      { type: "h2", text: "Los verbos de siempre" },
      {
        type: "list",
        items: [
          "`ADD WS-IMPORTE TO WS-TOTAL`: suma y guarda en `WS-TOTAL`. Con `GIVING` el resultado va a otro campo.",
          "`SUBTRACT WS-DEBITO FROM WS-SALDO`: resta del saldo.",
          "`MULTIPLY WS-CANTIDAD BY WS-PRECIO GIVING WS-SUBTOTAL ROUNDED`.",
          "`DIVIDE 17 BY 5 GIVING WS-COCIENTE REMAINDER WS-RESTO`: cociente 3, resto 2.",
        ],
      },
      {
        type: "p",
        text: "Vas a ver los dos estilos en código real. `ADD` y compañía se leen casi como inglés y son comunes en programas viejos; `COMPUTE` es más corto cuando la fórmula tiene varios pasos. Todos aceptan `ROUNDED` y `ON SIZE ERROR`.",
      },
      { type: "h2", text: "ON SIZE ERROR: cuando el resultado no entra" },
      {
        type: "term",
        term: "ON SIZE ERROR",
        definition: "la cláusula que se ejecuta si el resultado no cabe en el campo destino o si hay una división por cero. Si la usas, el campo destino queda sin cambios.",
      },
      {
        type: "p",
        text: "Si un total de `PIC 9(3)` vale 999 y le sumas 1, el resultado es 1000, que no entra en tres dígitos. Sin `ON SIZE ERROR`, COBOL guarda 000 sin decir nada, igual que con `MOVE`. Con `ON SIZE ERROR`, el campo conserva su valor anterior y se ejecuta tu código de error, que puede registrar el problema y detener el proceso.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: dividir por un campo que puede valer cero, como la cantidad de cuotas o de registros leídos. Sin `ON SIZE ERROR` el programa puede terminar en un abend. Valida antes con un `IF` o atrapa el caso con `ON SIZE ERROR`.",
      },
      {
        type: "try",
        prompt: "Tienes `01 WS-A PIC 9(3)V99.`. Predice el valor después de cada línea: `COMPUTE WS-A = 2 / 3` y `COMPUTE WS-A ROUNDED = 2 / 3`.",
        answer: "Sin `ROUNDED` queda 000,66: se cortan los decimales que sobran. Con `ROUNDED` queda 000,67. En los dos casos el resultado tiene exactamente dos decimales, los que declara el campo.",
      },
      {
        type: "check",
        question: "El total de ventas del día se acumula en `PIC 9(7)V99`. Un día excepcional las ventas superan los 10 millones. ¿Qué pasa con `ADD WS-VENTA TO WS-TOTAL` sin `ON SIZE ERROR`?",
        options: [
          "COBOL agranda el campo automáticamente para que entre el total y avisa en el log del job.",
          "El total pierde los dígitos de la izquierda y queda un número chico y creíble, sin aviso.",
          "El programa siempre se detiene con un mensaje claro que indica el campo desbordado.",
        ],
        answer: 1,
        explanation: "Es el truncado silencioso por la izquierda. Por eso los acumuladores se declaran con margen y las operaciones críticas llevan `ON SIZE ERROR`.",
      },
      {
        type: "callout",
        tone: "info",
        text: "El estándar COBOL 2014 agregó `ROUNDED MODE IS`, con opciones como `NEAREST-EVEN` (el redondeo «bancario», que lleva la mitad al par más cercano). GnuCOBOL 3 lo soporta; antes de usarlo en el trabajo, verifica qué acepta tu compilador y qué pide la regla de negocio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes calcular. Ahora falta decidir: si la cuenta es de ahorro o corriente, si el saldo alcanza, qué hacer con cada tipo de movimiento. En la próxima lección vas a escribir decisiones con `IF`, `EVALUATE` y condiciones con nombre.",
      },
    ],
    keyTakeaways: [
      "`COMPUTE` calcula fórmulas con decimales exactos y guarda el resultado con los decimales del destino.",
      "Sin `ROUNDED`, COBOL trunca; con `ROUNDED`, la mitad se aleja del cero.",
      "`ON SIZE ERROR` atrapa resultados que no entran y divisiones por cero; sin él, el truncado es silencioso.",
      "`ADD`, `SUBTRACT`, `MULTIPLY` y `DIVIDE` (con `GIVING` y `REMAINDER`) hacen lo mismo con otra sintaxis.",
    ],
    practice: ["cobol-totales-con-redondeo"],
  },
  {
    slug: "cobol-if-evaluate-y-niveles-88",
    title: "Decisiones: IF, EVALUATE y niveles 88",
    summary: "Escribe decisiones legibles con IF y EVALUATE, dale nombre a las condiciones con niveles 88 y evita el bug clásico del punto que cierra todo.",
    skillId: "cobol",
    level: "intermedio",
    minutes: 7,
    module: "La lógica del programa",
    objective: "escribir decisiones con `IF` y `EVALUATE`, declarar condiciones con nombre usando niveles 88 y evitar el error del punto dentro de un `IF`.",
    blocks: [
      {
        type: "p",
        text: "Un programa revisa el tipo de cuenta de cada cliente: «A» es caja de ahorro, «C» es cuenta corriente y «P» es plazo fijo. Si en cada decisión escribes `IF WS-TIPO = \"A\"`, dentro de un año nadie va a recordar qué era «A». Y si mañana se agrega un tipo, hay que buscar todas las comparaciones a mano.",
      },
      {
        type: "term",
        term: "Nivel 88 (nombre de condición)",
        definition: "una declaración que le da un nombre a uno o más valores posibles de un campo. `88 CTA-AHORRO VALUE \"A\"` permite escribir `IF CTA-AHORRO` en lugar de `IF WS-TIPO = \"A\"`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las luces de un semáforo. Nadie dice «la luz está en el estado 1»; dice «está en rojo». El campo es el semáforo y cada nivel 88 es el nombre de una luz. La analogía tiene un límite: un campo puede cumplir varios 88 a la vez si sus valores se superponen.",
      },
      { type: "h2", text: "Condiciones con nombre" },
      {
        type: "code",
        lang: "cobol",
        code: `01 WS-TIPO-CUENTA       PIC X.
   88 CTA-AHORRO        VALUE "A".
   88 CTA-CORRIENTE     VALUE "C".
   88 CTA-PLAZO-FIJO    VALUE "P".
   88 CTA-VALIDA        VALUE "A" "C" "P".
01 WS-EDAD              PIC 9(3).
   88 ES-MENOR          VALUE 0 THRU 17.
    IF NOT CTA-VALIDA
        PERFORM RECHAZAR-REGISTRO
    END-IF
    SET CTA-AHORRO TO TRUE      *> guarda "A" en WS-TIPO-CUENTA`,
        caption: "Un nivel 88 puede tener un valor, una lista o un rango con THRU. SET ... TO TRUE asigna el valor.",
      },
      {
        type: "p",
        text: "El 88 no ocupa memoria: es un nombre para una pregunta sobre el campo de arriba. `CTA-VALIDA` es verdadero si el tipo es A, C o P. `SET CTA-AHORRO TO TRUE` guarda «A» en el campo, sin que tengas que recordar la letra. En el código vas a ver los 88 por todos lados, sobre todo para estados de archivos y banderas de fin.",
      },
      {
        type: "check",
        question: "Con las declaraciones de arriba, `WS-TIPO-CUENTA` vale «P». ¿Cuáles de estas condiciones son verdaderas?",
        options: [
          "Solo `CTA-PLAZO-FIJO`.",
          "`CTA-PLAZO-FIJO` y `CTA-VALIDA`.",
          "Solo `CTA-VALIDA`, porque es la más general.",
          "Ninguna, porque falta `SET`.",
        ],
        answer: 1,
        explanation: "Cada 88 se evalúa contra el valor actual del campo. «P» está en el valor de `CTA-PLAZO-FIJO` y en la lista de `CTA-VALIDA`, así que las dos son verdaderas.",
      },
      { type: "h2", text: "EVALUATE: el switch de COBOL" },
      {
        type: "code",
        lang: "cobol",
        code: `EVALUATE TRUE
    WHEN CTA-AHORRO
        COMPUTE WS-INTERES ROUNDED = WS-SALDO * 0.01
    WHEN CTA-PLAZO-FIJO AND WS-DIAS >= 30
        COMPUTE WS-INTERES ROUNDED = WS-SALDO * 0.03
    WHEN CTA-CORRIENTE
        MOVE 0 TO WS-INTERES
    WHEN OTHER
        PERFORM REGISTRAR-ERROR
END-EVALUATE`,
        caption: "EVALUATE TRUE ejecuta el primer WHEN que se cumple y salta al END-EVALUATE.",
      },
      {
        type: "p",
        text: "`EVALUATE TRUE` revisa los `WHEN` en orden y ejecuta solo el primero que se cumple. `WHEN OTHER` atrapa todo lo demás: escríbelo siempre, aunque «no pueda pasar», porque en producción siempre llega un dato inesperado. También puedes evaluar un campo directamente: `EVALUATE WS-MES WHEN 1 THRU 3 ...`.",
      },
      { type: "h2", text: "El punto que cierra todo" },
      {
        type: "callout",
        tone: "warning",
        text: "Error clásico: un punto dentro de un `IF`. En COBOL el punto termina la sentencia entera, con todos los `IF` abiertos. Si escribes `IF WS-SALDO < 0 DISPLAY \"DEUDOR\".` y en la línea siguiente `ADD 1 TO WS-DEUDORES`, el `ADD` queda fuera del `IF` y se ejecuta siempre. Usa `END-IF` y pon un solo punto al final del párrafo.",
      },
      {
        type: "term",
        term: "Delimitador de alcance",
        definition: "palabras como `END-IF`, `END-EVALUATE` o `END-PERFORM` que marcan dónde termina una instrucción compuesta. Reemplazan el uso del punto como cierre.",
      },
      {
        type: "try",
        prompt: "Reescribe esta lógica con niveles 88 y `EVALUATE`: si el código de movimiento es «D» es débito, si es «C» es crédito, y cualquier otro valor es un error.",
        answer: "Declara `01 WS-COD-MOV PIC X.` con `88 MOV-DEBITO VALUE \"D\".` y `88 MOV-CREDITO VALUE \"C\".`. Luego: `EVALUATE TRUE WHEN MOV-DEBITO SUBTRACT WS-IMPORTE FROM WS-SALDO WHEN MOV-CREDITO ADD WS-IMPORTE TO WS-SALDO WHEN OTHER PERFORM REGISTRAR-ERROR END-EVALUATE`.",
      },
      {
        type: "check",
        question: "Lees un programa viejo con `IF WS-SALDO < 0` seguido, en líneas separadas, de `MOVE \"S\" TO WS-DEUDOR.` y `ADD 1 TO WS-CONTADOR`, sin `END-IF`. ¿Cuándo se suma 1 al contador?",
        options: [
          "Solo cuando el saldo es negativo, porque el `ADD` está dentro del bloque del `IF`.",
          "Siempre: el punto después del `MOVE` cerró el `IF`, y el `ADD` quedó afuera.",
          "Nunca, porque falta `END-IF` y el compilador rechaza el programa entero.",
        ],
        answer: 1,
        explanation: "El punto termina la sentencia y cierra el `IF`. El `ADD` es una sentencia nueva que se ejecuta para todos los registros. Este bug aparece mucho al agregar una línea a código viejo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes cálculos y decisiones. Falta repetir: procesar mil registros, recorrer una tabla, reintentar. En la próxima lección vas a estructurar un programa en párrafos y escribir bucles con `PERFORM`.",
      },
    ],
    keyTakeaways: [
      "Los niveles 88 dan nombre a valores de un campo: `IF CTA-AHORRO` se entiende solo.",
      "`SET nombre-88 TO TRUE` asigna el valor sin escribir el literal.",
      "`EVALUATE TRUE` ejecuta el primer `WHEN` que se cumple; escribe siempre `WHEN OTHER`.",
      "Un punto cierra todos los `IF` abiertos: usa `END-IF` y un solo punto al final del párrafo.",
    ],
  },
  {
    slug: "cobol-perform-y-bucles",
    title: "PERFORM: párrafos, bucles y THRU",
    summary: "Estructura un programa en párrafos con PERFORM, escribe bucles UNTIL, VARYING y TIMES, y entiende PERFORM THRU y SECTION en el código heredado.",
    skillId: "cobol",
    level: "intermedio",
    minutes: 8,
    module: "La lógica del programa",
    objective: "dividir un programa en párrafos con `PERFORM` y escribir bucles con `UNTIL`, `VARYING` y `TIMES` sin quedar atrapado en un bucle infinito.",
    blocks: [
      {
        type: "p",
        text: "Abres un programa de 3.000 líneas y todo está en un solo párrafo, con saltos `GO TO` de un lado a otro. Para entender qué hace un registro tienes que seguir flechas imaginarias por todo el archivo. Los programas que se mantienen bien están divididos en párrafos chicos con nombres claros, y se recorren con `PERFORM`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una receta: «preparar la masa», «hacer el relleno», «hornear». El párrafo principal es el índice y cada paso es un párrafo aparte. `PERFORM` es «ve a hacer este paso y vuelve». `GO TO` es «salta a esa página», sin promesa de volver: por eso los equipos lo evitan.",
      },
      { type: "h2", text: "La estructura típica de un batch" },
      {
        type: "code",
        lang: "cobol",
        code: `PROCEDURE DIVISION.
0000-PRINCIPAL.
    PERFORM 1000-INICIO
    PERFORM 2000-PROCESAR UNTIL FIN-DE-ARCHIVO
    PERFORM 3000-FINAL
    STOP RUN.
1000-INICIO.
    OPEN INPUT MOVIMIENTOS
    PERFORM 8000-LEER.
2000-PROCESAR.
    PERFORM 2100-VALIDAR
    PERFORM 8000-LEER.`,
        caption: "Inicio, proceso repetido hasta el fin y cierre. Los números en los nombres ordenan los párrafos.",
      },
      {
        type: "p",
        text: "Este esqueleto aparece en casi todos los batch: preparar, procesar registro por registro y cerrar. `PERFORM 2000-PROCESAR UNTIL FIN-DE-ARCHIVO` ejecuta el párrafo una y otra vez hasta que la condición sea verdadera. Ojo: la condición se revisa **antes** de cada vuelta. Si ya es verdadera al principio, el párrafo no se ejecuta nunca.",
      },
      {
        type: "term",
        term: "PERFORM UNTIL",
        definition: "repite un párrafo o un bloque mientras la condición sea falsa. Se revisa antes de cada vuelta; con `WITH TEST AFTER` se revisa después, como un do-while.",
      },
      {
        type: "check",
        question: "Escribes `PERFORM 2000-PROCESAR UNTIL FIN-DE-ARCHIVO`, pero dentro de `2000-PROCESAR` olvidaste leer el siguiente registro. ¿Qué pasa?",
        options: [
          "El programa procesa el archivo normalmente, porque `PERFORM UNTIL` lee el siguiente registro solo.",
          "Un bucle infinito: la condición no cambia y se procesa el mismo registro hasta que cortan el job.",
          "COBOL detecta que falta la lectura dentro del párrafo y el programa no llega a compilar.",
        ],
        answer: 1,
        explanation: "Algo dentro del bucle tiene que cambiar la condición. En un mainframe, un job así termina cancelado por exceso de tiempo de CPU (abend S322).",
      },
      { type: "h2", text: "Bucles en línea, VARYING y TIMES" },
      {
        type: "code",
        lang: "cobol",
        code: `PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > WS-CANT-CUOTAS
    COMPUTE WS-VENCE(WS-I) = WS-PRIMER-VENCIMIENTO + (WS-I - 1) * 30
END-PERFORM
PERFORM 3 TIMES
    DISPLAY "-----"
END-PERFORM
PERFORM WITH TEST AFTER UNTIL WS-RESPUESTA = "S" OR "N"
    PERFORM PEDIR-RESPUESTA
END-PERFORM`,
        caption: "Bucles en línea: el código va entre PERFORM y END-PERFORM, sin párrafo aparte.",
      },
      {
        type: "list",
        items: [
          "`VARYING` es el `for` de COBOL: inicializa, incrementa y revisa la condición antes de cada vuelta.",
          "`TIMES` repite una cantidad fija de veces.",
          "`WITH TEST AFTER` ejecuta al menos una vez y revisa al final.",
        ],
      },
      { type: "h2", text: "PERFORM THRU y SECTION, en código heredado" },
      {
        type: "p",
        text: "En programas viejos vas a ver `PERFORM 2000-PROCESAR THRU 2000-EXIT`: ejecuta todos los párrafos desde el primero hasta el último, en el orden del archivo. El párrafo `-EXIT` suele tener solo `EXIT.` y sirve de punto final, para que un `GO TO 2000-EXIT` pueda salir antes. También vas a ver `SECTION`: un grupo de párrafos que se ejecuta entero con un solo `PERFORM`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Con `THRU`, si agregas un párrafo nuevo entre el inicio y el `-EXIT`, pasa a ejecutarse dentro de ese rango aunque nadie lo llame. Antes de insertar un párrafo en código heredado, busca todos los `PERFORM ... THRU` que lo rodean.",
      },
      {
        type: "try",
        prompt: "Escribe un bucle que muestre los números del 10 al 1, de a uno, con `PERFORM VARYING`.",
        answer: "`PERFORM VARYING WS-I FROM 10 BY -1 UNTIL WS-I < 1 DISPLAY WS-I END-PERFORM`. Ojo: `WS-I` tiene que admitir el valor 0 para salir. Si fuera sin signo y una resta lo llevara a un negativo, perdería el signo y el bucle no terminaría nunca. Declararlo `PIC S9(4) COMP` evita sorpresas.",
      },
      {
        type: "check",
        question: "¿Cuántas veces se ejecuta el bloque en `PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > 5`?",
        options: ["4 veces", "5 veces", "6 veces", "Ninguna"],
        answer: 1,
        explanation: "Empieza en 1, la condición se revisa antes de cada vuelta y termina cuando `WS-I` vale 6. El bloque corre con 1, 2, 3, 4 y 5.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con datos, cálculos, decisiones y bucles ya puedes escribir programas completos. Pero los datos del mundo real llegan como texto: líneas con separadores, nombres con espacios, importes con símbolos. En la próxima lección vas a armar y desarmar texto.",
      },
    ],
    keyTakeaways: [
      "Un programa mantenible se divide en párrafos chicos que se llaman con `PERFORM`; evita `GO TO`.",
      "`PERFORM ... UNTIL` revisa la condición antes de cada vuelta; algo adentro tiene que cambiarla.",
      "`VARYING` es el `for`, `TIMES` repite n veces y `WITH TEST AFTER` corre al menos una vez.",
      "En código heredado, `PERFORM ... THRU` ejecuta todos los párrafos del rango, incluso los que agregues.",
    ],
  },
  {
    slug: "cobol-string-unstring-y-numval",
    title: "Armar y desarmar texto: STRING, UNSTRING y NUMVAL",
    summary: "Parte líneas delimitadas con UNSTRING, convierte texto en números con NUMVAL y arma líneas de salida con STRING sin dejar basura.",
    skillId: "cobol",
    level: "intermedio",
    minutes: 8,
    module: "Trabajar con texto",
    objective: "partir un registro delimitado con `UNSTRING`, convertir el importe con `FUNCTION NUMVAL` y armar una línea de salida con `STRING`.",
    blocks: [
      {
        type: "p",
        text: "Hasta ahora los registros tenían posiciones fijas. Pero un sistema nuevo te manda los pagos como `0012345678;Ana Perez;1500.50`: campos separados por punto y coma, cada uno de largo distinto. Y a la vuelta tienes que armar un mensaje como «Ana Perez - cuenta 0012345678». COBOL tiene dos instrucciones para eso.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una tira de etiquetas pegadas una al lado de la otra. `UNSTRING` es la tijera: corta en cada separador y pone cada pedazo en su caja. `STRING` es la cinta: pega pedazos uno detrás de otro en una tira nueva. Ninguna de las dos borra la caja de destino antes de usarla: eso te toca a ti.",
      },
      { type: "h2", text: "UNSTRING: partir una línea" },
      {
        type: "code",
        lang: "cobol",
        code: `01 WS-LINEA        PIC X(80).
01 WS-CUENTA       PIC X(10).
01 WS-NOMBRE       PIC X(30).
01 WS-IMPORTE-TXT  PIC X(15).
01 WS-CAMPOS       PIC 9(2).
    MOVE SPACES TO WS-CUENTA WS-NOMBRE WS-IMPORTE-TXT
    MOVE 0 TO WS-CAMPOS
    UNSTRING WS-LINEA DELIMITED BY ";"
        INTO WS-CUENTA WS-NOMBRE WS-IMPORTE-TXT
        TALLYING IN WS-CAMPOS
    END-UNSTRING`,
        caption: "Corta en cada punto y coma y reparte los pedazos, en orden, en los campos de INTO.",
      },
      {
        type: "p",
        text: "Cada pedazo va al siguiente campo de la lista `INTO`, con las reglas de `MOVE`: alineado a la izquierda y rellenado con espacios. `TALLYING IN` cuenta cuántos campos recibieron algo; si la línea traía dos campos en lugar de tres, `WS-CAMPOS` vale 2 y puedes rechazar el registro. Con `DELIMITED BY ALL SPACES`, varios espacios seguidos cuentan como un solo separador.",
      },
      {
        type: "term",
        term: "Registro delimitado",
        definition: "un registro donde los campos van separados por un carácter, como `;` o `,`, en lugar de ocupar posiciones fijas. Es el formato típico de los archivos CSV.",
      },
      {
        type: "check",
        question: "Procesas varias líneas con el `UNSTRING` de arriba, pero sin el `MOVE SPACES` previo. La línea 2 es `0099;Beto` (sin importe). ¿Qué tiene `WS-IMPORTE-TXT` después del `UNSTRING`?",
        options: [
          "Espacios, porque `UNSTRING` limpia todos los campos de destino antes de escribir.",
          "El importe de la línea anterior, porque `UNSTRING` no tocó ese campo.",
          "Ceros, porque el campo de importe es numérico y queda vacío sin dato.",
        ],
        answer: 1,
        explanation: "`UNSTRING` solo escribe en los campos a los que llega. Sin limpiarlos antes, un registro incompleto hereda datos del anterior: un bug silencioso y peligroso.",
      },
      { type: "h2", text: "NUMVAL: de texto a número" },
      {
        type: "p",
        text: "`WS-IMPORTE-TXT` tiene el texto «1500.50», no un número. Si lo mueves a un campo numérico tal cual, vas a tener basura o un abend. `FUNCTION NUMVAL` interpreta el texto como número, aceptando espacios, signo y punto decimal. `FUNCTION NUMVAL-C` acepta además el símbolo de moneda y las comas de miles, como «$1,234.50».",
      },
      {
        type: "code",
        lang: "cobol",
        code: `01 WS-IMPORTE      PIC S9(7)V99 COMP-3.
    IF FUNCTION TEST-NUMVAL(WS-IMPORTE-TXT) = 0
        COMPUTE WS-IMPORTE = FUNCTION NUMVAL(WS-IMPORTE-TXT)
    ELSE
        PERFORM RECHAZAR-REGISTRO
    END-IF`,
        caption: "TEST-NUMVAL devuelve 0 si el texto es un número válido; si no, la posición del primer carácter inválido.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Valida siempre antes de convertir. Todo lo que viene de afuera (un archivo de otro sistema, un formulario, un mensaje) puede traer letras, campos vacíos o separadores de más. Rechazar el registro con un motivo claro es mucho mejor que dejar que un dato inválido llegue a un saldo.",
      },
      { type: "h2", text: "STRING: armar una línea" },
      {
        type: "code",
        lang: "cobol",
        code: `01 WS-SALIDA       PIC X(60).
01 WS-PUNTERO      PIC 9(3).
    MOVE SPACES TO WS-SALIDA
    MOVE 1 TO WS-PUNTERO
    STRING FUNCTION TRIM(WS-NOMBRE) DELIMITED BY SIZE
           " - cuenta "             DELIMITED BY SIZE
           WS-CUENTA                DELIMITED BY SPACE
        INTO WS-SALIDA WITH POINTER WS-PUNTERO
        ON OVERFLOW PERFORM LINEA-DEMASIADO-LARGA
    END-STRING`,
        caption: "Resultado: «Ana Perez - cuenta 0012345678». WS-PUNTERO queda en la posición siguiente al último carácter.",
      },
      {
        type: "p",
        text: "`DELIMITED BY SIZE` copia el pedazo entero; `DELIMITED BY SPACE` copia hasta el primer espacio. `WITH POINTER` dice desde qué posición escribir y se actualiza solo, así puedes seguir agregando en otra instrucción. `ON OVERFLOW` se ejecuta si el destino se llena antes de terminar.",
      },
      {
        type: "try",
        prompt: "`WS-SALIDA` vale «XXXXXXXXXX» (10 X) y ejecutas `STRING \"ANA\" DELIMITED BY SIZE INTO WS-SALIDA` sin limpiarlo antes. ¿Qué queda?",
        answer: "Queda «ANAXXXXXXX»: `STRING` escribe solo las posiciones que usa y deja el resto como estaba. Por eso se hace `MOVE SPACES TO WS-SALIDA` antes de cada `STRING`.",
      },
      {
        type: "check",
        question: "¿Qué cláusula usarías para que `STRING` copie un nombre de `PIC X(30)` sin los espacios de relleno, pero conservando el espacio entre nombre y apellido?",
        options: [
          "`FUNCTION TRIM(WS-NOMBRE) DELIMITED BY SPACE`",
          "`FUNCTION TRIM(WS-NOMBRE) DELIMITED BY SIZE`",
          "`WS-NOMBRE(1:30) DELIMITED BY SIZE`",
        ],
        answer: 1,
        explanation: "`DELIMITED BY SPACE` corta en el primer espacio y perdería el apellido. `DELIMITED BY SIZE` copia los 30 caracteres con el relleno. `TRIM` quita solo los espacios de los extremos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Falta revisar el texto por dentro: contar separadores, cambiar caracteres, pasar a mayúsculas y decidir si un campo es válido. En la próxima lección vas a usar `INSPECT` y las funciones de texto.",
      },
    ],
    keyTakeaways: [
      "`UNSTRING ... DELIMITED BY ... INTO` parte una línea; `TALLYING IN` cuenta cuántos campos llegaron.",
      "`UNSTRING` y `STRING` no limpian los destinos: haz `MOVE SPACES` antes.",
      "`FUNCTION NUMVAL` convierte texto en número; valida antes con `FUNCTION TEST-NUMVAL`.",
      "`STRING` arma líneas; `WITH POINTER` lleva la posición y `ON OVERFLOW` avisa si no entra.",
    ],
  },
  {
    slug: "cobol-inspect-y-funciones-de-texto",
    title: "INSPECT y funciones de texto",
    summary: "Cuenta y reemplaza caracteres con INSPECT, normaliza con UPPER-CASE y TRIM, y valida entradas con IS NUMERIC antes de procesarlas.",
    skillId: "cobol",
    level: "intermedio",
    minutes: 7,
    module: "Trabajar con texto",
    objective: "contar y reemplazar caracteres con `INSPECT`, normalizar texto con `FUNCTION UPPER-CASE` y `TRIM`, y validar un campo con `IS NUMERIC`.",
    blocks: [
      {
        type: "p",
        text: "El área de carga manda los teléfonos de los clientes como «011-4555-1234», «(011) 4555 1234» o «0114555 1234». Otro sistema necesita solo dígitos. Y los nombres llegan con mayúsculas, minúsculas y espacios de más. Antes de guardar o comparar, hay que normalizar: dejar todo en una forma única.",
      },
      {
        type: "term",
        term: "INSPECT",
        definition: "la instrucción que recorre un campo de texto para contar caracteres (`TALLYING`), reemplazarlos (`REPLACING`) o traducirlos uno por uno (`CONVERTING`).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la función «buscar y reemplazar» de un procesador de texto, pero dentro de un solo campo. `TALLYING` es «¿cuántas veces aparece?», `REPLACING` es «reemplazar todo» y `CONVERTING` es cambiar cada letra de una lista por la letra de otra lista en la misma posición.",
      },
      { type: "h2", text: "Contar, reemplazar y convertir" },
      {
        type: "code",
        lang: "cobol",
        code: `01 WS-LINEA       PIC X(80).
01 WS-CANT-SEP    PIC 9(3).
01 WS-TELEFONO    PIC X(15).
    MOVE 0 TO WS-CANT-SEP
    INSPECT WS-LINEA TALLYING WS-CANT-SEP FOR ALL ";"
    IF WS-CANT-SEP NOT = 2
        PERFORM RECHAZAR-REGISTRO
    END-IF
    INSPECT WS-TELEFONO REPLACING ALL "-" BY SPACE
    INSPECT WS-TELEFONO CONVERTING "()" TO "  "`,
        caption: "Contar separadores para validar el registro y limpiar un teléfono de guiones y paréntesis.",
      },
      {
        type: "p",
        text: "`TALLYING ... FOR ALL \";\"` suma al contador la cantidad de veces que aparece el punto y coma. `REPLACING ALL \"-\" BY SPACE` cambia cada guion por un espacio; el texto de reemplazo tiene que tener el mismo largo que el buscado, porque el campo no cambia de tamaño. `CONVERTING` cambia cada carácter de la primera lista por el de la misma posición en la segunda.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: no poner el contador en cero antes de `INSPECT ... TALLYING`. `INSPECT` **suma** al valor que ya tenía el campo. Dentro de un bucle, el conteo del registro 2 se acumula sobre el del registro 1 y todos los registros parecen inválidos.",
      },
      {
        type: "check",
        question: "Procesas 3 registros con `INSPECT WS-LINEA TALLYING WS-CANT-SEP FOR ALL \";\"`, sin poner `WS-CANT-SEP` en cero entre uno y otro. Cada línea tiene 2 punto y coma. ¿Cuánto vale el contador después del tercero?",
        options: ["2", "3", "6", "0"],
        answer: 2,
        explanation: "`TALLYING` suma: 2 + 2 + 2 = 6. Con la validación `IF WS-CANT-SEP NOT = 2`, el segundo y el tercer registro se rechazarían aunque están bien.",
      },
      { type: "h2", text: "Funciones de texto" },
      {
        type: "list",
        items: [
          "`FUNCTION UPPER-CASE(x)` y `FUNCTION LOWER-CASE(x)` devuelven el texto en mayúsculas o minúsculas.",
          "`FUNCTION TRIM(x)` quita los espacios de los dos extremos; `TRIM(x LEADING)` o `TRIM(x TRAILING)`, de uno solo.",
          "`FUNCTION LENGTH(x)` da el largo; combinada con `TRIM`, el largo real del contenido.",
          "`FUNCTION REVERSE(x)` invierte el texto, útil para buscar desde el final.",
        ],
      },
      {
        type: "term",
        term: "Función intrínseca",
        definition: "una función que trae el lenguaje y se usa con la palabra `FUNCTION` delante, como `FUNCTION TRIM` o `FUNCTION NUMVAL`. Devuelve un valor que puedes mover, comparar o mostrar.",
      },
      {
        type: "callout",
        tone: "info",
        text: "`UPPER-CASE` trabaja byte por byte. En sistemas con caracteres acentuados (á, ñ) el resultado depende de la codificación: en el mainframe es EBCDIC con una página de códigos; en Linux suele ser UTF-8, donde una «ñ» ocupa dos bytes. Prueba siempre con datos reales que tengan tildes.",
      },
      { type: "h2", text: "Validar antes de usar" },
      {
        type: "p",
        text: "`IS NUMERIC` pregunta si un campo tiene solo dígitos. Sobre un `PIC X(5)`, «00123» es numérico y «12A45» o «  123» no lo son. Es la primera defensa contra el abend S0C7: antes de mover un texto a un campo numérico o de hacer cuentas, confirma que realmente son dígitos.",
      },
      {
        type: "code",
        lang: "cobol",
        code: `IF WS-ID(1:5) IS NUMERIC AND WS-ID(6:5) = SPACES
    MOVE WS-ID(1:5) TO CLI-NUMERO
ELSE
    MOVE "ID INVALIDO" TO WS-MOTIVO
END-IF
MOVE FUNCTION UPPER-CASE(FUNCTION TRIM(WS-NOMBRE)) TO CLI-NOMBRE`,
        caption: "Un id válido son exactamente 5 dígitos: los primeros 5 numéricos y el resto en blanco.",
      },
      {
        type: "try",
        prompt: "Un campo `WS-DNI PIC X(10)` debe tener entre 7 y 8 dígitos, sin puntos. ¿Cómo lo validarías con lo que viste?",
        answer: "Una opción: calcular el largo real con `FUNCTION LENGTH(FUNCTION TRIM(WS-DNI))`, exigir que sea 7 u 8, y revisar que `WS-DNI(1:largo) IS NUMERIC` con el largo calculado. Si viene con puntos, primero puedes contarlos con `INSPECT ... TALLYING` y rechazar o limpiar según la regla.",
      },
      {
        type: "check",
        question: "Un registro trae el id «  123» (dos espacios y tres dígitos) en un campo `PIC X(5)`. ¿Qué devuelve `WS-ID IS NUMERIC`?",
        options: [
          "Verdadero, porque los espacios valen cero.",
          "Falso: los espacios no son dígitos.",
          "Depende de si el campo tiene `VALUE`.",
        ],
        answer: 1,
        explanation: "`IS NUMERIC` sobre texto exige que cada carácter sea un dígito del 0 al 9. Los espacios hacen que el campo no sea numérico.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora leíste datos de la entrada estándar. En el trabajo, los batch leen y escriben archivos de millones de registros. En la próxima lección vas a abrir, leer y cerrar un archivo, revisando cada operación con `FILE STATUS`.",
      },
    ],
    keyTakeaways: [
      "`INSPECT` cuenta (`TALLYING`), reemplaza (`REPLACING`) y traduce (`CONVERTING`) caracteres dentro de un campo.",
      "`TALLYING` suma al contador: ponlo en cero antes de cada uso.",
      "`FUNCTION UPPER-CASE`, `TRIM` y `LENGTH` normalizan y miden texto; cuidado con los acentos.",
      "`IS NUMERIC` valida que un texto tenga solo dígitos antes de usarlo como número.",
    ],
    practice: ["cobol-validar-registros-de-clientes"],
  },
  {
    slug: "cobol-archivos-secuenciales-y-file-status",
    title: "Archivos secuenciales y FILE STATUS",
    summary: "Declara un archivo con SELECT y FD, léelo hasta el final con el patrón de lectura anticipada y revisa cada operación con FILE STATUS.",
    skillId: "cobol",
    level: "intermedio",
    minutes: 9,
    module: "Archivos y batch",
    objective: "leer un archivo secuencial hasta el final con el patrón de lectura anticipada y revisar el `FILE STATUS` de cada operación.",
    blocks: [
      {
        type: "p",
        text: "Cada noche, el batch de un banco lee el archivo de movimientos del día y actualiza los saldos. Una noche el archivo no llegó porque falló la transferencia desde otro sistema. Si el programa no lo detecta, termina «bien», con cero movimientos, y nadie se entera hasta que los clientes reclaman. Leer archivos es fácil; leerlos con cuidado es el trabajo.",
      },
      {
        type: "term",
        term: "Archivo secuencial",
        definition: "un archivo que se lee registro por registro, del primero al último, en orden. Es el formato más común en los batch.",
      },
      {
        type: "term",
        term: "FILE STATUS",
        definition: "un código de dos caracteres que COBOL actualiza después de cada operación con un archivo. «00» es éxito, «10» es fin de archivo y «35» es que el archivo no existe al abrirlo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el acuse de recibo de un envío. Cada vez que mandas algo, te devuelven un código: «entregado», «no existe la dirección», «paquete dañado». `FILE STATUS` es ese acuse para cada `OPEN`, `READ`, `WRITE` y `CLOSE`. Si no lo miras, asumes que todo llegó.",
      },
      { type: "h2", text: "Declarar el archivo" },
      {
        type: "code",
        lang: "cobol",
        code: `INPUT-OUTPUT SECTION.
FILE-CONTROL.
    SELECT MOVIMIENTOS ASSIGN TO "MOVS"
        ORGANIZATION IS LINE SEQUENTIAL
        FILE STATUS IS WS-FS-MOVS.
FILE SECTION.
FD MOVIMIENTOS.
01 REG-MOV.
   05 MOV-CUENTA     PIC X(10).
   05 MOV-IMPORTE    PIC 9(7)V99.
WORKING-STORAGE SECTION.
01 WS-FS-MOVS        PIC XX.
   88 FS-OK          VALUE "00".
   88 FS-FIN         VALUE "10".`,
        caption: "INPUT-OUTPUT SECTION va en la ENVIRONMENT DIVISION; FILE SECTION, en la DATA DIVISION. SELECT conecta el nombre lógico con el archivo físico y FD describe cada registro.",
      },
      {
        type: "p",
        text: "`SELECT` le da un nombre al archivo dentro del programa y dice dónde está. `FD` (descripción de archivo) declara el registro: cada `READ` deja la siguiente línea en `REG-MOV`. `LINE SEQUENTIAL` es para archivos de texto con saltos de línea, como en Linux; en el mainframe se usa `ORGANIZATION IS SEQUENTIAL`, con registros de largo fijo, y el `ASSIGN` apunta a un nombre que define el JCL.",
      },
      {
        type: "check",
        question: "El `OPEN INPUT MOVIMIENTOS` deja `WS-FS-MOVS` en «35». ¿Qué significa y qué debería hacer el programa?",
        options: [
          "Que llegó al fin del archivo durante la apertura; puede seguir normalmente con el resto del proceso.",
          "Que el archivo no se encontró: debe informar el error y terminar con un código de retorno distinto de cero.",
          "Que el archivo está vacío; debe procesar cero registros y terminar con código de retorno 0.",
        ],
        answer: 1,
        explanation: "El «35» en un `OPEN` indica que no se encontró el archivo. `RETURN-CODE` es el número con el que termina el programa, como el código de salida de otros lenguajes: si vale 12, el sistema que lo ejecutó (el JCL, que verás más adelante) y los operadores se enteran, y no se ejecutan los pasos siguientes.",
      },
      { type: "h2", text: "El patrón de lectura anticipada" },
      {
        type: "code",
        lang: "cobol",
        code: `    OPEN INPUT MOVIMIENTOS
    IF NOT FS-OK
        DISPLAY "NO SE PUDO ABRIR MOVS. FILE STATUS: " WS-FS-MOVS
        MOVE 12 TO RETURN-CODE
        STOP RUN
    END-IF
    PERFORM LEER-MOVIMIENTO
    PERFORM UNTIL FS-FIN
        ADD MOV-IMPORTE TO WS-TOTAL
        PERFORM LEER-MOVIMIENTO
    END-PERFORM
    CLOSE MOVIMIENTOS`,
        caption: "Se lee una vez antes del bucle y otra al final de cada vuelta. LEER-MOVIMIENTO revisa el FILE STATUS.",
      },
      {
        type: "term",
        term: "Lectura anticipada",
        definition: "el patrón de leer el primer registro antes del bucle y el siguiente al final de cada vuelta. Así el bucle nunca procesa un registro que no existe.",
      },
      {
        type: "p",
        text: "¿Por qué leer antes del bucle? Porque `PERFORM UNTIL` revisa la condición antes de cada vuelta. Si el archivo está vacío, la primera lectura ya da «10» y el bucle no se ejecuta. Si leyeras al principio de cada vuelta, la última vuelta procesaría el registro anterior otra vez: el clásico «el último registro se suma dos veces».",
      },
      {
        type: "list",
        items: [
          "Dentro de `LEER-MOVIMIENTO`: `READ MOVIMIENTOS` y, si el estado no es «00» ni «10», mostrar el código y terminar con error.",
          "Cuenta los registros leídos y muéstralos al final: es el control más simple de que el proceso fue completo.",
          "Cierra siempre los archivos con `CLOSE`; en salida, eso asegura que se grabe todo.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un `DISPLAY` de error no debe mostrar datos sensibles del registro (números de cuenta completos, documentos, saldos de un cliente). Los listados del batch los leen operadores y quedan guardados. Muestra el número de registro y el `FILE STATUS`; si necesitas identificar la cuenta, enmascárala.",
      },
      {
        type: "try",
        prompt: "Escribe el párrafo `GRABAR-SALIDA` que hace `WRITE` de `REG-SALIDA` y revisa el `FILE STATUS` de un archivo `SALIDA` cuyo estado está en `WS-FS-SAL`.",
        answer: "`GRABAR-SALIDA. WRITE REG-SALIDA IF WS-FS-SAL NOT = \"00\" DISPLAY \"ERROR AL GRABAR SALIDA. FILE STATUS: \" WS-FS-SAL MOVE 12 TO RETURN-CODE STOP RUN END-IF.` El archivo se abre antes con `OPEN OUTPUT SALIDA`. En un mainframe, un disco lleno al grabar termina en un abend como SB37 si no se reservó espacio suficiente.",
      },
      {
        type: "check",
        question: "Un programa lee con `PERFORM UNTIL FS-FIN` y hace el `READ` al **principio** de cada vuelta, antes de sumar. El archivo tiene 3 registros. ¿Qué pasa?",
        options: [
          "Suma los 3 registros correctamente, porque el fin de archivo corta el bucle en el mismo momento del `READ`.",
          "En la cuarta vuelta el `READ` da fin de archivo, pero igual se suma lo que quedó: el último importe va dos veces.",
          "No suma ninguno, porque el primer `READ` de la vuelta pisa el registro antes de que llegue a sumarse.",
        ],
        answer: 1,
        explanation: "La condición se revisa al principio de la vuelta, no después del `READ`. Cuando el `READ` da «10», la suma de esa vuelta ya está por ejecutarse. La lectura anticipada evita exactamente este error.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un archivo secuencial sirve para recorrer todo. Pero si necesitas los datos de un cliente puntual entre millones, leer desde el principio es lentísimo. En la próxima lección vas a ver los archivos indexados, que permiten ir directo a un registro por su clave.",
      },
    ],
    keyTakeaways: [
      "`SELECT` conecta el archivo lógico con el físico; `FD` describe su registro.",
      "Revisa `FILE STATUS` después de cada `OPEN`, `READ`, `WRITE` y `CLOSE`: «00» éxito, «10» fin, «35» no existe.",
      "Lectura anticipada: lee antes del bucle y al final de cada vuelta, así no procesas registros de más.",
      "Ante un error, termina con un `RETURN-CODE` distinto de cero y sin mostrar datos sensibles.",
    ],
  },
  {
    slug: "cobol-archivos-indexados-vsam",
    title: "Archivos indexados: la idea de VSAM KSDS",
    summary: "Lee, graba y actualiza registros por clave en un archivo indexado, maneja clave no encontrada o duplicada y recorre desde una clave con START.",
    skillId: "cobol",
    level: "intermedio",
    minutes: 7,
    module: "Archivos y batch",
    objective: "leer, grabar y actualizar un registro por su clave en un archivo indexado y manejar los casos «no encontrado» y «clave duplicada».",
    blocks: [
      {
        type: "p",
        text: "Llega un movimiento para la cuenta 000042 y necesitas su saldo actual. El archivo de cuentas tiene cinco millones de registros. Recorrerlo desde el principio por cada movimiento llevaría horas. Necesitas algo como el índice de un libro: ir directo a la página donde está esa cuenta.",
      },
      {
        type: "term",
        term: "Archivo indexado",
        definition: "un archivo donde cada registro tiene una clave única (por ejemplo, el número de cuenta) y se puede leer, grabar o borrar directamente por esa clave, sin recorrer los demás.",
      },
      {
        type: "term",
        term: "VSAM KSDS",
        definition: "la forma en que el mainframe guarda archivos indexados. VSAM es el método de acceso de z/OS y KSDS significa «conjunto de datos ordenado por clave».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una agenda con pestañas de la A a la Z. No lees todas las páginas para encontrar a «Pérez»: vas a la pestaña P. Un archivo indexado mantiene un índice ordenado por clave para saltar directo al registro. A diferencia de una agenda, no admite dos registros con la misma clave.",
      },
      { type: "h2", text: "Declarar y leer por clave" },
      {
        type: "code",
        lang: "cobol",
        code: `    SELECT CUENTAS ASSIGN TO "CUENTAS"
        ORGANIZATION IS INDEXED
        ACCESS MODE IS DYNAMIC
        RECORD KEY IS CTA-NUMERO
        FILE STATUS IS WS-FS-CTA.
*> ...
    MOVE "000042" TO CTA-NUMERO
    READ CUENTAS
        INVALID KEY     PERFORM CUENTA-INEXISTENTE
        NOT INVALID KEY PERFORM APLICAR-MOVIMIENTO
    END-READ`,
        caption: "Pones la clave en el campo RECORD KEY y haces READ: COBOL trae ese registro.",
      },
      {
        type: "p",
        text: "`RECORD KEY` dice qué campo del registro es la clave. `ACCESS MODE IS DYNAMIC` permite leer por clave y también recorrer en orden. Para leer por clave, mueves el valor buscado a ese campo y haces `READ`. `INVALID KEY` se ejecuta si no existe; en ese caso el `FILE STATUS` queda en «23».",
      },
      {
        type: "check",
        question: "Un programa hace `READ CUENTAS` con una cuenta que no existe y el `FILE STATUS` queda en «23». El programa no tiene `INVALID KEY` ni revisa el estado, y sigue con `ADD WS-IMPORTE TO CTA-SALDO`. ¿Qué problema hay?",
        options: [
          "Ninguno: COBOL crea la cuenta automáticamente con el importe como saldo inicial y sigue el proceso.",
          "Se suma el importe a lo que haya quedado en el registro, que no es de esa cuenta: corrompe otro saldo o da abend.",
          "El `ADD` se ignora porque el `READ` falló, y el programa pasa al registro siguiente sin cambios.",
        ],
        answer: 1,
        explanation: "Si el `READ` falla, el área del registro no tiene datos confiables. Seguir como si nada es uno de los errores más graves en un batch que maneja saldos.",
      },
      { type: "h2", text: "Grabar, actualizar, borrar y recorrer" },
      {
        type: "compare",
        caption: "Operaciones en un archivo indexado abierto con OPEN I-O",
        columns: ["Qué hace", "FILE STATUS si falla"],
        rows: [
          { label: "`WRITE`", values: ["Agrega un registro nuevo con su clave", "«22»: la clave ya existe"] },
          { label: "`REWRITE`", values: ["Reemplaza el registro que tiene esa clave", "«23» si la clave no existe"] },
          { label: "`DELETE`", values: ["Borra el registro con esa clave", "«23»: no existe"] },
          { label: "`START` + `READ NEXT`", values: ["Se posiciona en una clave y recorre desde ahí", "«23» si no hay ninguna clave desde ese punto"] },
        ],
      },
      {
        type: "p",
        text: "Para actualizar un saldo, el patrón es leer, modificar y reescribir: `READ`, cambiar `CTA-SALDO` y `REWRITE REG-CUENTA`. Para listar todas las cuentas de una sucursal, si la clave empieza por la sucursal, haces `START CUENTAS KEY IS >= CTA-NUMERO` con la primera clave posible y luego `READ CUENTAS NEXT` hasta que la sucursal cambie.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En online, varios usuarios pueden querer actualizar la misma cuenta a la vez. VSAM y CICS bloquean el registro mientras alguien lo tiene para actualizar; si tu programa lo lee para actualizar y tarda mucho en reescribirlo, los demás esperan. Lee, actualiza y libera lo antes posible.",
      },
      {
        type: "try",
        prompt: "Un archivo de clientes tiene clave `CLI-NUMERO`. Describe los pasos para dar de alta un cliente nuevo y qué haces si la clave ya existe.",
        answer: "Abres el archivo con `OPEN I-O` (o `OUTPUT` si lo creas vacío), armas el registro con su clave en `CLI-NUMERO` y haces `WRITE REG-CLIENTE INVALID KEY ... END-WRITE`. Si el `FILE STATUS` es «22», la clave ya existe: no sobrescribas; registra el rechazo con el motivo y sigue con el siguiente.",
      },
      {
        type: "check",
        question: "Necesitas procesar todas las cuentas cuyo número empieza con «0099». La clave es el número de cuenta completo. ¿Qué estrategia es la más eficiente?",
        options: [
          "Leer todo el archivo desde el principio y filtrar las que empiezan con «0099».",
          "`START` con la clave «0099000000» y `READ NEXT` mientras siga empezando con «0099».",
          "Hacer un `READ` por clave por cada número posible entre «0099000000» y «0099999999».",
        ],
        answer: 1,
        explanation: "Las claves están ordenadas, así que las que empiezan con «0099» están juntas. `START` te posiciona en la primera y `READ NEXT` recorre solo ese tramo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Muchos procesos necesitan los datos en un orden distinto del que llegan: por sucursal, por fecha, por cliente. En la próxima lección vas a ordenar y mezclar archivos con `SORT` y `MERGE`.",
      },
    ],
    keyTakeaways: [
      "Un archivo indexado (VSAM KSDS en el mainframe) permite ir directo a un registro por su clave única.",
      "Pones la clave en el campo `RECORD KEY` y haces `READ`; «23» es no encontrado y «22» clave duplicada.",
      "Para actualizar: `READ`, modificar y `REWRITE`. Para recorrer un tramo: `START` y `READ NEXT`.",
      "Nunca sigas procesando un registro si su `READ` falló.",
    ],
  },
  {
    slug: "cobol-sort-y-merge",
    title: "SORT y MERGE",
    summary: "Ordena archivos con SORT (USING/GIVING o con procedimientos de entrada y salida), mezcla archivos ordenados con MERGE y reconoce el SORT del JCL.",
    skillId: "cobol",
    level: "intermedio",
    minutes: 7,
    module: "Archivos y batch",
    objective: "ordenar un archivo por varias claves con `SORT`, filtrar registros con un procedimiento de entrada y mezclar archivos ordenados con `MERGE`.",
    blocks: [
      {
        type: "p",
        text: "Los movimientos del día llegan en el orden en que ocurrieron: un depósito en la sucursal Sur, una extracción en Centro, otra en Sur. Para el reporte por sucursal los necesitas agrupados: todos los de Centro, después todos los de Sur. Ordenar millones de registros a mano sería absurdo; COBOL y el mainframe lo hacen por ti.",
      },
      {
        type: "term",
        term: "SORT",
        definition: "la instrucción que ordena los registros de un archivo según una o más claves, de menor a mayor (`ASCENDING`) o de mayor a menor (`DESCENDING`).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en ordenar un mazo de facturas primero por sucursal y, dentro de cada sucursal, por número de cuenta. Necesitas una mesa grande para ir apilando. En COBOL, esa mesa es el archivo de trabajo del sort, que se declara con `SD` en lugar de `FD`.",
      },
      { type: "h2", text: "Ordenar con USING y GIVING" },
      {
        type: "code",
        lang: "cobol",
        code: `    SELECT ARCH-SORT ASSIGN TO "SORTWK".
*> ...
SD ARCH-SORT.
01 REG-SORT.
   05 SRT-SUCURSAL   PIC X(4).
   05 SRT-CUENTA     PIC X(10).
   05 SRT-IMPORTE    PIC 9(7)V99.
*> ...
    SORT ARCH-SORT
        ON ASCENDING KEY SRT-SUCURSAL SRT-CUENTA
        USING MOVS-ENTRADA
        GIVING MOVS-ORDENADOS`,
        caption: "SORT lee MOVS-ENTRADA, ordena por sucursal y cuenta, y graba MOVS-ORDENADOS. Abre y cierra los archivos solo.",
      },
      {
        type: "p",
        text: "`SD` (descripción del sort) declara el registro de trabajo: su forma tiene que coincidir con la de los archivos de entrada y salida. Las claves se listan de la más importante a la menos importante. `USING` y `GIVING` hacen todo: abren, leen, ordenan, graban y cierran.",
      },
      {
        type: "check",
        question: "Ordenas con `ON ASCENDING KEY SRT-SUCURSAL SRT-CUENTA`. ¿En qué orden quedan estos registros: (SUR, 0002), (CENT, 0009), (CENT, 0001)?",
        options: [
          "(SUR, 0002), (CENT, 0009), (CENT, 0001)",
          "(CENT, 0001), (CENT, 0009), (SUR, 0002)",
          "(CENT, 0001), (SUR, 0002), (CENT, 0009)",
        ],
        answer: 1,
        explanation: "Primero manda la sucursal: CENT antes que SUR. Entre los de CENT, desempata la cuenta: 0001 antes que 0009.",
      },
      { type: "h2", text: "Filtrar mientras ordenas" },
      {
        type: "p",
        text: "A veces no quieres ordenar todo: solo los movimientos válidos, o solo los de un mes. En lugar de `USING`, escribes un `INPUT PROCEDURE`: un párrafo que lee la entrada, decide y entrega al sort cada registro que sí va con `RELEASE`. Del mismo modo, `OUTPUT PROCEDURE` recibe los registros ya ordenados con `RETURN`, por ejemplo para escribir el reporte directamente.",
      },
      {
        type: "code",
        lang: "cobol",
        code: `    SORT ARCH-SORT
        ON ASCENDING KEY SRT-SUCURSAL
        INPUT PROCEDURE IS 1000-FILTRAR
        GIVING MOVS-ORDENADOS
*> ...
1000-FILTRAR.
    *> abre la entrada, lee con lectura anticipada y, por cada válido:
    MOVE REG-ENTRADA TO REG-SORT
    RELEASE REG-SORT.`,
        caption: "Solo llegan al sort los registros que el procedimiento de entrada entrega con RELEASE.",
      },
      { type: "h2", text: "MERGE y el SORT del JCL" },
      {
        type: "p",
        text: "`MERGE` combina dos o más archivos que **ya están ordenados** por la misma clave y produce uno solo, también ordenado. Es típico para juntar los movimientos de varias sucursales o de varios días. Si alguno de los archivos de entrada no está ordenado, el resultado no lo estará.",
      },
      {
        type: "term",
        term: "Utilidad de sort",
        definition: "un programa del sistema, como DFSORT en z/OS, que ordena, filtra y reformatea archivos desde el JCL, sin escribir COBOL. Muchos batch ordenan en un paso propio antes del programa.",
      },
      {
        type: "code",
        lang: "jcl",
        code: `//ORDENAR  EXEC PGM=SORT
//SORTIN   DD DSN=PROD.MOVS.DIARIO,DISP=SHR
//SORTOUT  DD DSN=PROD.MOVS.ORDENADO,DISP=(NEW,CATLG,DELETE),
//            SPACE=(CYL,(10,5))
//SYSOUT   DD SYSOUT=*
//SYSIN    DD *
  SORT FIELDS=(1,4,CH,A,5,10,CH,A)
/*`,
        caption: "El mismo orden en un paso de JCL: campo de la posición 1 con largo 4 y de la 5 con largo 10, como texto (CH), ascendente (A).",
      },
      {
        type: "try",
        prompt: "En el paso de JCL de arriba, ¿cómo cambiarías el `SORT FIELDS` para ordenar por sucursal ascendente y, dentro de cada sucursal, por cuenta descendente?",
        answer: "`SORT FIELDS=(1,4,CH,A,5,10,CH,D)`: la `D` indica descendente para la segunda clave. Las posiciones se cuentan desde 1 dentro del registro, igual que en su descripción con niveles y PIC. Vas a ver JCL en detalle más adelante.",
      },
      {
        type: "check",
        question: "Tienes los movimientos de lunes y martes, cada archivo ordenado por cuenta, y necesitas uno solo ordenado por cuenta. ¿Qué usas?",
        options: [
          "`MERGE` con los dos archivos como entrada.",
          "Concatenar los archivos uno detrás de otro: ya quedan ordenados.",
          "Un `READ` por clave sobre cada archivo.",
        ],
        answer: 0,
        explanation: "Concatenarlos deja todo el lunes y después todo el martes: no queda ordenado por cuenta. `MERGE` intercala los registros de los dos archivos ordenados respetando la clave.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con los datos ordenados por sucursal llega el reporte clásico del mundo COBOL: subtotales cada vez que cambia la sucursal y un total general al final. En la próxima lección vas a escribir un corte de control.",
      },
    ],
    keyTakeaways: [
      "`SORT` ordena por una o más claves usando un archivo de trabajo declarado con `SD`.",
      "`USING`/`GIVING` ordenan archivos enteros; `INPUT`/`OUTPUT PROCEDURE` permiten filtrar o procesar con `RELEASE` y `RETURN`.",
      "`MERGE` combina archivos que ya están ordenados por la misma clave.",
      "En el mainframe muchas veces se ordena con una utilidad como DFSORT en un paso de JCL.",
    ],
  },
];

export default lessons;
