import type { Exercise } from "../exercise-types";

/**
 * Ejercicios de COBOL. Los programas COBOL se compilan en formato libre:
 *   cobc -x -free -o main main.cob   (GnuCOBOL 3.x)
 * Leen la entrada estándar con ACCEPT (una línea por ACCEPT) y escriben con DISPLAY.
 */
const exercises: Exercise[] = [
  // ── 1 ──
  {
    id: "cobol-totales-con-redondeo",
    skillId: "cobol",
    kind: "io",
    language: "cobol",
    title: "Total y promedio de movimientos con redondeo",
    difficulty: 1,
    minutes: 15,
    prompt: [
      {
        type: "p",
        text: "Un banco te pasa los movimientos de una cuenta. La primera línea trae `N` (0 ≤ N ≤ 1000). Cada una de las `N` líneas siguientes trae un importe con hasta dos decimales, que puede ser negativo (por ejemplo `-30.25`). Imprime el total y el promedio, **ambos con dos decimales**. El promedio se redondea a dos decimales (la mitad se aleja del cero: `0.015` → `0.02` y `-0.015` → `-0.02`). Si `N` es 0, el total y el promedio son `0.00`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
3
1250.50
-30.25
100
Salida:
TOTAL: 1320.25
PROMEDIO: 440.08`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Lee cada línea en un campo `PIC X` y conviértela con `FUNCTION NUMVAL`. Guarda los importes en campos con signo y decimal implícito (`PIC S9(9)V99`), calcula el promedio con `COMPUTE ... ROUNDED` y muéstralo moviéndolo a un campo editado como `PIC -(9)9.99`, recortado con `FUNCTION TRIM`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si `N` es 0, no dividas: en COBOL una división por cero no da un número, dispara una condición de error (`ON SIZE ERROR`) o detiene el programa.",
      },
    ],
    hints: [
      "Sin `ROUNDED`, COBOL trunca: 440.0833 queda en 440.08, pero 0.015 quedaría en 0.01 y no en 0.02.",
      "Protege la división con `IF WS-N > 0 ... END-IF` y deja el promedio en `VALUE 0` para el caso vacío.",
    ],
    starterCode: `IDENTIFICATION DIVISION.
PROGRAM-ID. TOTALES.
DATA DIVISION.
WORKING-STORAGE SECTION.
01 WS-LINEA      PIC X(40).
01 WS-N          PIC 9(5).
01 WS-I          PIC 9(5).
01 WS-MONTO      PIC S9(9)V99.
01 WS-TOTAL      PIC S9(9)V99 VALUE 0.
01 WS-SALIDA     PIC -(9)9.99.
PROCEDURE DIVISION.
    ACCEPT WS-LINEA
    COMPUTE WS-N = FUNCTION NUMVAL(WS-LINEA)
    PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > WS-N
        ACCEPT WS-LINEA
        *> tu código aquí: convierte la línea a número y acumúlala
    END-PERFORM
    MOVE WS-TOTAL TO WS-SALIDA
    DISPLAY "TOTAL: " FUNCTION TRIM(WS-SALIDA)
    *> tu código aquí: calcula y muestra el promedio redondeado
    STOP RUN.
`,
    solution: `IDENTIFICATION DIVISION.
PROGRAM-ID. TOTALES.
DATA DIVISION.
WORKING-STORAGE SECTION.
01 WS-LINEA      PIC X(40).
01 WS-N          PIC 9(5).
01 WS-I          PIC 9(5).
01 WS-MONTO      PIC S9(9)V99.
01 WS-TOTAL      PIC S9(9)V99 VALUE 0.
01 WS-PROMEDIO   PIC S9(9)V99 VALUE 0.
01 WS-SALIDA     PIC -(9)9.99.
PROCEDURE DIVISION.
    ACCEPT WS-LINEA
    COMPUTE WS-N = FUNCTION NUMVAL(WS-LINEA)
    PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > WS-N
        ACCEPT WS-LINEA
        COMPUTE WS-MONTO = FUNCTION NUMVAL(WS-LINEA)
        ADD WS-MONTO TO WS-TOTAL
    END-PERFORM
    IF WS-N > 0
        COMPUTE WS-PROMEDIO ROUNDED = WS-TOTAL / WS-N
    END-IF
    MOVE WS-TOTAL TO WS-SALIDA
    DISPLAY "TOTAL: " FUNCTION TRIM(WS-SALIDA)
    MOVE WS-PROMEDIO TO WS-SALIDA
    DISPLAY "PROMEDIO: " FUNCTION TRIM(WS-SALIDA)
    STOP RUN.
`,
    tests: [
      { name: "ejemplo", input: "3\n1250.50\n-30.25\n100\n", expected: "TOTAL: 1320.25\nPROMEDIO: 440.08\n" },
      { name: "redondeo hacia arriba", input: "2\n0.01\n0.02\n", expected: "TOTAL: 0.03\nPROMEDIO: 0.02\n" },
    ],
    hiddenTests: [
      { name: "sin movimientos", input: "0\n", expected: "TOTAL: 0.00\nPROMEDIO: 0.00\n" },
      { name: "redondeo de negativos", input: "2\n-0.01\n-0.02\n", expected: "TOTAL: -0.03\nPROMEDIO: -0.02\n" },
      { name: "se cancelan a cero", input: "4\n0.1\n0.2\n0.3\n-0.6\n", expected: "TOTAL: 0.00\nPROMEDIO: 0.00\n" },
      { name: "importe grande", input: "1\n9999999.99\n", expected: "TOTAL: 9999999.99\nPROMEDIO: 9999999.99\n" },
      { name: "redondeo hacia abajo", input: "3\n10\n10\n10.01\n", expected: "TOTAL: 30.01\nPROMEDIO: 10.00\n" },
    ],
  },

  // ── 2 ──
  {
    id: "cobol-validar-registros-de-clientes",
    skillId: "cobol",
    kind: "io",
    language: "cobol",
    title: "Validar y formatear registros de clientes",
    difficulty: 2,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Llega un archivo de altas de clientes desde otro sistema y, antes de cargarlo, hay que validarlo. La primera línea trae `N`. Cada una de las `N` líneas siguientes es un registro `id;nombre;monto` (texto sin tildes). Revisa cada registro con estas reglas, **en este orden**, y quédate con el primer error que encuentres:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Si hay menos de 3 campos: `FALTAN CAMPOS`.",
          "Si el id no son exactamente 5 dígitos: `ID INVALIDO`.",
          "Si el nombre está vacío o tiene solo espacios: `NOMBRE VACIO`.",
          "Si el monto está vacío, no es un número válido (el separador decimal es el punto) o es negativo: `MONTO INVALIDO`.",
        ],
      },
      {
        type: "p",
        text: "Por cada registro válido imprime `OK <id> <NOMBRE> <monto>`: el nombre sin espacios al principio ni al final y en mayúsculas, y el monto con dos decimales. Por cada inválido, `ERROR <número de registro>: <motivo>` (el primer registro es el 1). Al final imprime `VALIDOS: <cantidad>` y `ERRORES: <cantidad>`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
4
00123;ana perez;1500
12A45;beto;10
00007;caro;-5
00008;dani
Salida:
OK 00123 ANA PEREZ 1500.00
ERROR 2: ID INVALIDO
ERROR 3: MONTO INVALIDO
ERROR 4: FALTAN CAMPOS
VALIDOS: 1
ERRORES: 3`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Parte la línea con `UNSTRING ... DELIMITED BY \";\" INTO ... TALLYING IN` para saber cuántos campos llegaron. `FUNCTION TEST-NUMVAL(campo)` devuelve 0 si el texto es un número válido. Para el id, revisa `WS-ID(1:5) IS NUMERIC` y que el resto del campo esté en blanco.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`UNSTRING` no limpia los campos a los que no llega. Si no los pones en `SPACES` antes de cada registro, un registro incompleto hereda los datos del anterior y pasa la validación.",
      },
    ],
    hints: [
      "Un `EVALUATE TRUE` con un `WHEN` por regla respeta el orden: se ejecuta solo el primero que se cumple.",
      "Muestra el nombre con `FUNCTION UPPER-CASE(FUNCTION TRIM(WS-NOMBRE))` y el monto moviéndolo a un campo `PIC Z(6)9.99`.",
    ],
    starterCode: `IDENTIFICATION DIVISION.
PROGRAM-ID. VALIDAR.
DATA DIVISION.
WORKING-STORAGE SECTION.
01 WS-LINEA      PIC X(80).
01 WS-N          PIC 9(5).
01 WS-I          PIC 9(5).
01 WS-ID         PIC X(10).
01 WS-NOMBRE     PIC X(40).
01 WS-MONTO-TXT  PIC X(20).
01 WS-NUM-ED     PIC Z(4)9.
01 WS-VALIDOS    PIC 9(5) VALUE 0.
01 WS-ERRORES    PIC 9(5) VALUE 0.
PROCEDURE DIVISION.
    ACCEPT WS-LINEA
    COMPUTE WS-N = FUNCTION NUMVAL(WS-LINEA)
    PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > WS-N
        ACCEPT WS-LINEA
        *> tu código aquí: parte la línea, valida y muestra OK o ERROR
    END-PERFORM
    MOVE WS-VALIDOS TO WS-NUM-ED
    DISPLAY "VALIDOS: " FUNCTION TRIM(WS-NUM-ED)
    MOVE WS-ERRORES TO WS-NUM-ED
    DISPLAY "ERRORES: " FUNCTION TRIM(WS-NUM-ED)
    STOP RUN.
`,
    solution: `IDENTIFICATION DIVISION.
PROGRAM-ID. VALIDAR.
DATA DIVISION.
WORKING-STORAGE SECTION.
01 WS-LINEA      PIC X(80).
01 WS-N          PIC 9(5).
01 WS-I          PIC 9(5).
01 WS-CAMPOS     PIC 9(2).
01 WS-ID         PIC X(10).
01 WS-NOMBRE     PIC X(40).
01 WS-MONTO-TXT  PIC X(20).
01 WS-MONTO      PIC 9(7)V99.
01 WS-MONTO-ED   PIC Z(6)9.99.
01 WS-NUM-ED     PIC Z(4)9.
01 WS-VALIDOS    PIC 9(5) VALUE 0.
01 WS-ERRORES    PIC 9(5) VALUE 0.
01 WS-MOTIVO     PIC X(20).
PROCEDURE DIVISION.
    ACCEPT WS-LINEA
    COMPUTE WS-N = FUNCTION NUMVAL(WS-LINEA)
    PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > WS-N
        ACCEPT WS-LINEA
        PERFORM VALIDAR-LINEA
    END-PERFORM
    MOVE WS-VALIDOS TO WS-NUM-ED
    DISPLAY "VALIDOS: " FUNCTION TRIM(WS-NUM-ED)
    MOVE WS-ERRORES TO WS-NUM-ED
    DISPLAY "ERRORES: " FUNCTION TRIM(WS-NUM-ED)
    STOP RUN.

VALIDAR-LINEA.
    MOVE SPACES TO WS-ID WS-NOMBRE WS-MONTO-TXT WS-MOTIVO
    MOVE 0 TO WS-CAMPOS
    UNSTRING WS-LINEA DELIMITED BY ";"
        INTO WS-ID WS-NOMBRE WS-MONTO-TXT
        TALLYING IN WS-CAMPOS
    END-UNSTRING
    EVALUATE TRUE
        WHEN WS-CAMPOS < 3
            MOVE "FALTAN CAMPOS" TO WS-MOTIVO
        WHEN WS-ID(1:5) IS NOT NUMERIC OR WS-ID(6:5) NOT = SPACES
            MOVE "ID INVALIDO" TO WS-MOTIVO
        WHEN WS-NOMBRE = SPACES
            MOVE "NOMBRE VACIO" TO WS-MOTIVO
        WHEN WS-MONTO-TXT = SPACES
            MOVE "MONTO INVALIDO" TO WS-MOTIVO
        WHEN FUNCTION TEST-NUMVAL(WS-MONTO-TXT) NOT = 0
            MOVE "MONTO INVALIDO" TO WS-MOTIVO
        WHEN FUNCTION NUMVAL(WS-MONTO-TXT) < 0
            MOVE "MONTO INVALIDO" TO WS-MOTIVO
    END-EVALUATE
    IF WS-MOTIVO = SPACES
        ADD 1 TO WS-VALIDOS
        COMPUTE WS-MONTO = FUNCTION NUMVAL(WS-MONTO-TXT)
        MOVE WS-MONTO TO WS-MONTO-ED
        DISPLAY "OK " WS-ID(1:5) " "
            FUNCTION UPPER-CASE(FUNCTION TRIM(WS-NOMBRE)) " "
            FUNCTION TRIM(WS-MONTO-ED)
    ELSE
        ADD 1 TO WS-ERRORES
        MOVE WS-I TO WS-NUM-ED
        DISPLAY "ERROR " FUNCTION TRIM(WS-NUM-ED) ": "
            FUNCTION TRIM(WS-MOTIVO)
    END-IF.
`,
    tests: [
      {
        name: "ejemplo",
        input: "4\n00123;ana perez;1500\n12A45;beto;10\n00007;caro;-5\n00008;dani\n",
        expected: "OK 00123 ANA PEREZ 1500.00\nERROR 2: ID INVALIDO\nERROR 3: MONTO INVALIDO\nERROR 4: FALTAN CAMPOS\nVALIDOS: 1\nERRORES: 3\n",
      },
      {
        name: "todos válidos",
        input: "2\n00001;luis;0.5\n99999;Zoe Lu;250.75\n",
        expected: "OK 00001 LUIS 0.50\nOK 99999 ZOE LU 250.75\nVALIDOS: 2\nERRORES: 0\n",
      },
    ],
    hiddenTests: [
      {
        name: "espacios alrededor del nombre y del monto",
        input: "2\n00010;  eva  ;  25 \n00011;   ;5\n",
        expected: "OK 00010 EVA 25.00\nERROR 2: NOMBRE VACIO\nVALIDOS: 1\nERRORES: 1\n",
      },
      {
        name: "id de largo incorrecto",
        input: "3\n000111;fede;1\n0012;gabi;1\n;hugo;1\n",
        expected: "ERROR 1: ID INVALIDO\nERROR 2: ID INVALIDO\nERROR 3: ID INVALIDO\nVALIDOS: 0\nERRORES: 3\n",
      },
      {
        name: "montos que no son números",
        input: "4\n00001;a;abc\n00002;b;\n00003;c;12,50\n00004;d;0\n",
        expected: "ERROR 1: MONTO INVALIDO\nERROR 2: MONTO INVALIDO\nERROR 3: MONTO INVALIDO\nOK 00004 D 0.00\nVALIDOS: 1\nERRORES: 3\n",
      },
      {
        name: "un incompleto después de uno completo",
        input: "2\n00020;ines;10\n00021\n",
        expected: "OK 00020 INES 10.00\nERROR 2: FALTAN CAMPOS\nVALIDOS: 1\nERRORES: 1\n",
      },
      {
        name: "el primer error manda",
        input: "1\nABCDE;;-1\n",
        expected: "ERROR 1: ID INVALIDO\nVALIDOS: 0\nERRORES: 1\n",
      },
    ],
  },

  // ── 3 ──
  {
    id: "cobol-reporte-con-corte-de-control",
    skillId: "cobol",
    kind: "io",
    language: "cobol",
    title: "Reporte por sucursal con corte de control",
    difficulty: 3,
    minutes: 30,
    prompt: [
      {
        type: "p",
        text: "Un proceso batch nocturno recibe los movimientos del día **ya ordenados por sucursal** (como quedan después de un `SORT`). La primera línea trae `N`. Cada una de las `N` líneas siguientes es `sucursal;importe`, con un importe de hasta dos decimales que puede ser negativo (una devolución).",
      },
      {
        type: "p",
        text: "Cada vez que cambia la sucursal, imprime una línea con el nombre de la sucursal anterior, cuántos movimientos tuvo y su total: `<SUCURSAL> <cantidad> <total>`. Al final, `TOTAL GENERAL <cantidad> <total>`. Los totales van con dos decimales y el signo `-` pegado si son negativos. Si `N` es 0, solo se imprime `TOTAL GENERAL 0 0.00`.",
      },
      { type: "h2", text: "Ejemplo" },
      {
        type: "code",
        lang: "text",
        code: `Entrada:
5
CENTRO;100.50
CENTRO;200
NORTE;50.25
SUR;10
SUR;-10
Salida:
CENTRO 2 300.50
NORTE 1 50.25
SUR 2 0.00
TOTAL GENERAL 5 350.75`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Guarda la sucursal anterior en un campo aparte. Cuando la que acabas de leer es distinta (y no es la primera línea), «cierra» la anterior: imprímela y pon sus acumuladores en cero. No olvides cerrar la última sucursal después del bucle.",
      },
    ],
    hints: [
      "Usa un párrafo `CERRAR-SUCURSAL` y llámalo con `PERFORM` en los dos lugares donde se cierra una sucursal.",
      "Para el total usa un campo editado con signo flotante, como `PIC -(9)9.99`, y muéstralo con `FUNCTION TRIM`.",
    ],
    starterCode: `IDENTIFICATION DIVISION.
PROGRAM-ID. CORTE.
DATA DIVISION.
WORKING-STORAGE SECTION.
01 WS-LINEA        PIC X(80).
01 WS-N            PIC 9(5).
01 WS-I            PIC 9(5).
01 WS-SUCURSAL     PIC X(20).
01 WS-MONTO-TXT    PIC X(20).
01 WS-MONTO        PIC S9(9)V99.
01 WS-CANT-GRAL    PIC 9(5) VALUE 0.
01 WS-TOTAL-GRAL   PIC S9(9)V99 VALUE 0.
01 WS-CANT-ED      PIC Z(4)9.
01 WS-TOTAL-ED     PIC -(9)9.99.
PROCEDURE DIVISION.
    ACCEPT WS-LINEA
    COMPUTE WS-N = FUNCTION NUMVAL(WS-LINEA)
    PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > WS-N
        ACCEPT WS-LINEA
        MOVE SPACES TO WS-SUCURSAL WS-MONTO-TXT
        UNSTRING WS-LINEA DELIMITED BY ";"
            INTO WS-SUCURSAL WS-MONTO-TXT
        END-UNSTRING
        COMPUTE WS-MONTO = FUNCTION NUMVAL(WS-MONTO-TXT)
        *> tu código aquí: detecta el cambio de sucursal y acumula
    END-PERFORM
    MOVE WS-CANT-GRAL TO WS-CANT-ED
    MOVE WS-TOTAL-GRAL TO WS-TOTAL-ED
    DISPLAY "TOTAL GENERAL " FUNCTION TRIM(WS-CANT-ED) " "
        FUNCTION TRIM(WS-TOTAL-ED)
    STOP RUN.
`,
    solution: `IDENTIFICATION DIVISION.
PROGRAM-ID. CORTE.
DATA DIVISION.
WORKING-STORAGE SECTION.
01 WS-LINEA        PIC X(80).
01 WS-N            PIC 9(5).
01 WS-I            PIC 9(5).
01 WS-SUCURSAL     PIC X(20).
01 WS-MONTO-TXT    PIC X(20).
01 WS-MONTO        PIC S9(9)V99.
01 WS-ANTERIOR     PIC X(20) VALUE SPACES.
01 WS-CANT-SUC     PIC 9(5) VALUE 0.
01 WS-TOTAL-SUC    PIC S9(9)V99 VALUE 0.
01 WS-CANT-GRAL    PIC 9(5) VALUE 0.
01 WS-TOTAL-GRAL   PIC S9(9)V99 VALUE 0.
01 WS-CANT-ED      PIC Z(4)9.
01 WS-TOTAL-ED     PIC -(9)9.99.
PROCEDURE DIVISION.
    ACCEPT WS-LINEA
    COMPUTE WS-N = FUNCTION NUMVAL(WS-LINEA)
    PERFORM VARYING WS-I FROM 1 BY 1 UNTIL WS-I > WS-N
        ACCEPT WS-LINEA
        MOVE SPACES TO WS-SUCURSAL WS-MONTO-TXT
        UNSTRING WS-LINEA DELIMITED BY ";"
            INTO WS-SUCURSAL WS-MONTO-TXT
        END-UNSTRING
        COMPUTE WS-MONTO = FUNCTION NUMVAL(WS-MONTO-TXT)
        IF WS-I > 1 AND WS-SUCURSAL NOT = WS-ANTERIOR
            PERFORM CERRAR-SUCURSAL
        END-IF
        MOVE WS-SUCURSAL TO WS-ANTERIOR
        ADD 1 TO WS-CANT-SUC WS-CANT-GRAL
        ADD WS-MONTO TO WS-TOTAL-SUC WS-TOTAL-GRAL
    END-PERFORM
    IF WS-N > 0
        PERFORM CERRAR-SUCURSAL
    END-IF
    MOVE WS-CANT-GRAL TO WS-CANT-ED
    MOVE WS-TOTAL-GRAL TO WS-TOTAL-ED
    DISPLAY "TOTAL GENERAL " FUNCTION TRIM(WS-CANT-ED) " "
        FUNCTION TRIM(WS-TOTAL-ED)
    STOP RUN.

CERRAR-SUCURSAL.
    MOVE WS-CANT-SUC TO WS-CANT-ED
    MOVE WS-TOTAL-SUC TO WS-TOTAL-ED
    DISPLAY FUNCTION TRIM(WS-ANTERIOR) " " FUNCTION TRIM(WS-CANT-ED) " "
        FUNCTION TRIM(WS-TOTAL-ED)
    MOVE 0 TO WS-CANT-SUC WS-TOTAL-SUC.
`,
    tests: [
      {
        name: "ejemplo",
        input: "5\nCENTRO;100.50\nCENTRO;200\nNORTE;50.25\nSUR;10\nSUR;-10\n",
        expected: "CENTRO 2 300.50\nNORTE 1 50.25\nSUR 2 0.00\nTOTAL GENERAL 5 350.75\n",
      },
      {
        name: "una sola sucursal",
        input: "3\nOESTE;1\nOESTE;2\nOESTE;3\n",
        expected: "OESTE 3 6.00\nTOTAL GENERAL 3 6.00\n",
      },
    ],
    hiddenTests: [
      { name: "sin movimientos", input: "0\n", expected: "TOTAL GENERAL 0 0.00\n" },
      {
        name: "total negativo",
        input: "2\nESTE;-0.25\nESTE;-0.25\n",
        expected: "ESTE 2 -0.50\nTOTAL GENERAL 2 -0.50\n",
      },
      {
        name: "nombres que empiezan igual",
        input: "3\nSUR;1\nSURESTE;2\nSURESTE;3\n",
        expected: "SUR 1 1.00\nSURESTE 2 5.00\nTOTAL GENERAL 3 6.00\n",
      },
      {
        name: "nombre con espacio e importe grande",
        input: "2\nLA PLATA;1234567.89\nROSARIO;0.11\n",
        expected: "LA PLATA 1 1234567.89\nROSARIO 1 0.11\nTOTAL GENERAL 2 1234568.00\n",
      },
      {
        name: "cada línea una sucursal distinta",
        input: "4\nA;1\nB;-2\nC;3\nD;-4\n",
        expected: "A 1 1.00\nB 1 -2.00\nC 1 3.00\nD 1 -4.00\nTOTAL GENERAL 4 -2.00\n",
      },
    ],
  },

  // ── 4 ──
  {
    id: "cobol-decodificar-comp-3",
    skillId: "cobol",
    kind: "function",
    language: "typescript",
    title: "Decodificar un campo COMP-3 (decimal empaquetado)",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Te llega un extracto binario de un mainframe y un campo declarado `PIC S9(3)V99 COMP-3` aparece como los bytes `12 34 5C`. En decimal empaquetado cada byte guarda dos dígitos (un dígito por cada mitad de byte, o «nibble»), y el último nibble es el signo: `C` o `F` = positivo, `D` = negativo. La coma decimal no se guarda: la da la `V` de la PIC (la escala).",
      },
      {
        type: "p",
        text: "Implementa `unpackComp3(hex: string, scale: number): string | null`. Recibe los bytes en hexadecimal (mayúsculas o minúsculas, sin espacios) y la cantidad de decimales. Devuelve el número como texto exacto, sin ceros de más a la izquierda, con exactamente `scale` decimales (sin punto si `scale` es 0). El cero negativo se devuelve como cero sin signo. Devuelve `null` si el hex tiene largo impar o vacío, si un nibble de dígito no es 0–9 o si el signo no es `C`, `D` ni `F`.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `unpackComp3("12345C", 2)   // "123.45"
unpackComp3("12345D", 2)   // "-123.45"
unpackComp3("00012C", 2)   // "0.12"
unpackComp3("042F", 0)     // "42"
unpackComp3("1A3C", 0)     // null (A no es un dígito)`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "No conviertas a `number` para dividir por 100: los decimales binarios no representan exacto muchos montos. Trabaja con los dígitos como texto, igual que COBOL trabaja con decimales exactos.",
      },
    ],
    hints: [
      "Todos los caracteres menos el último son dígitos; el último es el signo.",
      "Rellena con ceros a la izquierda hasta tener al menos `scale + 1` dígitos, separa la parte entera y quita los ceros sobrantes de la izquierda.",
    ],
    starterCode: `function unpackComp3(hex: string, scale: number): string | null {
  // tu código aquí
  return null;
}
`,
    solution: `function unpackComp3(hex: string, scale: number): string | null {
  if (hex.length === 0 || hex.length % 2 !== 0) return null;
  const h = hex.toUpperCase();
  const digits = h.slice(0, -1);
  const sign = h.slice(-1);
  if (!/^[0-9]*$/.test(digits)) return null;
  if (sign !== "C" && sign !== "D" && sign !== "F") return null;
  const padded = digits.padStart(scale + 1, "0");
  const intPart = padded.slice(0, padded.length - scale).replace(/^0+(?=\\d)/, "");
  const fracPart = scale > 0 ? padded.slice(padded.length - scale) : "";
  const isZero = /^0*$/.test(digits);
  const body = scale > 0 ? intPart + "." + fracPart : intPart;
  return sign === "D" && !isZero ? "-" + body : body;
}
`,
    tests: [
      { name: "positivo con dos decimales", call: `unpackComp3("12345C", 2)`, expected: "123.45" },
      { name: "negativo", call: `unpackComp3("12345D", 2)`, expected: "-123.45" },
      { name: "dígito inválido", call: `unpackComp3("1A3C", 0)`, expected: null },
    ],
    hiddenTests: [
      { name: "ceros a la izquierda", call: `unpackComp3("00012C", 2)`, expected: "0.12" },
      { name: "sin signo (F) y escala 0", call: `unpackComp3("042F", 0)`, expected: "42" },
      { name: "cero negativo", call: `unpackComp3("00000D", 2)`, expected: "0.00" },
      { name: "minúsculas y escala mayor que los dígitos", call: `unpackComp3("5c", 3)`, expected: "0.005" },
      { name: "signo o largo inválidos", call: `[unpackComp3("12345A", 2), unpackComp3("12C", 0), unpackComp3("", 0)]`, expected: [null, null, null] },
    ],
  },

  // ── 5 ──
  {
    id: "cobol-partir-registro-con-copybook",
    skillId: "cobol",
    kind: "function",
    language: "typescript",
    title: "Partir un registro de ancho fijo con un copybook",
    difficulty: 3,
    minutes: 25,
    prompt: [
      {
        type: "p",
        text: "Un servicio nuevo en TypeScript tiene que leer los registros de ancho fijo que escribe un batch COBOL. El copybook del registro se te da simplificado como una lista de campos `{ name, pic, start }`, donde `start` es la posición del primer carácter **contando desde 1**, como en la documentación del mainframe.",
      },
      {
        type: "p",
        text: "Implementa `parseRecord(record, layout)` que devuelva un objeto con un valor por campo. Las PIC posibles combinan `X`, `9` y `V`, con repeticiones opcionales entre paréntesis: `X(20)`, `X`, `9(5)`, `99`, `9(5)V99`, `9(3)V9(2)`. El largo del campo es la cantidad de `X` y `9` (la `V` no ocupa lugar).",
      },
      {
        type: "list",
        items: [
          "Campo alfanumérico (con `X`): el texto, sin los espacios del final.",
          "Campo numérico (solo `9`, con o sin `V`): el número, con tantos decimales como `9` haya después de la `V`.",
          "Si un campo numérico tiene algo que no es un dígito (por ejemplo espacios), su valor es `null`: en el mainframe eso sería un abend S0C7.",
          "Si el registro es más corto que el layout, lo que falta cuenta como espacios.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        code: `parseRecord("00042ANA PEREZ 0012550", [
  { name: "id", pic: "9(5)", start: 1 },
  { name: "nombre", pic: "X(10)", start: 6 },
  { name: "saldo", pic: "9(5)V99", start: 16 },
])
// → { id: 42, nombre: "ANA PEREZ", saldo: 125.5 }`,
      },
    ],
    hints: [
      "Primero expande la PIC: `9(3)V9(2)` → `999V99`. Así contar largo y decimales es contar caracteres.",
      "Para un campo numérico, valida con `/^\\d+$/` y convierte con `Number(digitos) / 10 ** decimales`.",
    ],
    starterCode: `type Field = { name: string; pic: string; start: number };

function parseRecord(record: string, layout: Field[]): Record<string, string | number | null> {
  const out: Record<string, string | number | null> = {};
  // tu código aquí
  return out;
}
`,
    solution: `type Field = { name: string; pic: string; start: number };

function expandPic(pic: string): string {
  return pic.toUpperCase().replace(/([X9V])\\((\\d+)\\)/g, (_m, c: string, n: string) => c.repeat(Number(n)));
}

function parseRecord(record: string, layout: Field[]): Record<string, string | number | null> {
  const out: Record<string, string | number | null> = {};
  for (const f of layout) {
    const pic = expandPic(f.pic);
    const length = pic.replace(/V/g, "").length;
    const raw = record.slice(f.start - 1, f.start - 1 + length).padEnd(length, " ");
    if (pic.includes("X")) {
      out[f.name] = raw.replace(/ +$/, "");
      continue;
    }
    const v = pic.indexOf("V");
    const decimals = v === -1 ? 0 : pic.length - v - 1;
    out[f.name] = /^\\d+$/.test(raw) ? Number(raw) / 10 ** decimals : null;
  }
  return out;
}
`,
    tests: [
      {
        name: "registro del ejemplo",
        call: `parseRecord("00042ANA PEREZ 0012550", [{ name: "id", pic: "9(5)", start: 1 }, { name: "nombre", pic: "X(10)", start: 6 }, { name: "saldo", pic: "9(5)V99", start: 16 }])`,
        expected: { id: 42, nombre: "ANA PEREZ", saldo: 125.5 },
      },
      {
        name: "PIC sin paréntesis",
        call: `parseRecord("07AR", [{ name: "mes", pic: "99", start: 1 }, { name: "pais", pic: "XX", start: 3 }])`,
        expected: { mes: 7, pais: "AR" },
      },
    ],
    hiddenTests: [
      {
        name: "numérico con espacios es null",
        call: `parseRecord("  042", [{ name: "n", pic: "9(5)", start: 1 }])`,
        expected: { n: null },
      },
      {
        name: "registro corto",
        call: `parseRecord("00001JUAN", [{ name: "id", pic: "9(5)", start: 1 }, { name: "nombre", pic: "X(10)", start: 6 }, { name: "saldo", pic: "9(5)V99", start: 16 }])`,
        expected: { id: 1, nombre: "JUAN", saldo: null },
      },
      {
        name: "decimales con 9(n) después de la V y campos desordenados",
        call: `parseRecord("ABC0012345", [{ name: "importe", pic: "9(5)V9(2)", start: 4 }, { name: "codigo", pic: "X(3)", start: 1 }])`,
        expected: { importe: 123.45, codigo: "ABC" },
      },
      {
        name: "ceros y campo en blanco",
        call: `parseRecord("000          ", [{ name: "cuotas", pic: "9(3)", start: 1 }, { name: "obs", pic: "X(10)", start: 4 }])`,
        expected: { cuotas: 0, obs: "" },
      },
      {
        name: "un solo carácter",
        call: `parseRecord("S1", [{ name: "activo", pic: "X", start: 1 }, { name: "nivel", pic: "9", start: 2 }])`,
        expected: { activo: "S", nivel: 1 },
      },
    ],
  },

  // ── 6 ──
  {
    id: "cobol-db2-resumen-por-sucursal",
    skillId: "cobol",
    kind: "sql",
    language: "sql",
    title: "La consulta de un batch DB2: resumen mensual por sucursal",
    difficulty: 2,
    minutes: 20,
    prompt: [
      {
        type: "p",
        text: "Un programa COBOL batch abre un cursor DB2 con esta consulta y escribe un reporte con una línea por sucursal. Escribe la consulta: para **noviembre de 2026** (`fecha` entre `'2026-11-01'` y `'2026-11-30'`), devuelve por cada sucursal `sucursal` (su nombre), `movimientos` (cantidad), `creditos` (suma de importes de tipo `'C'`), `debitos` (suma de tipo `'D'`) y `saldo` (créditos menos débitos). **Todas las sucursales** deben aparecer, aunque no tengan movimientos (con ceros). Ordena por nombre de sucursal.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Los importes están en centavos (`INTEGER`), así que las sumas son exactas. En DB2 serían columnas `DECIMAL(11,2)` que COBOL recibe en campos `COMP-3`; aquí se usa SQLite, que no tiene decimales exactos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si haces `LEFT JOIN` y filtras la fecha en el `WHERE`, las sucursales sin movimientos del mes desaparecen: la condición de fecha tiene que ir en el `ON`.",
      },
    ],
    hints: [
      "`SUM(CASE WHEN m.tipo = 'C' THEN m.importe ELSE 0 END)` suma solo los créditos.",
      "Con `LEFT JOIN`, `COUNT(m.id)` cuenta 0 cuando no hay movimientos, y `COALESCE(..., 0)` evita los `NULL`.",
    ],
    schema: `CREATE TABLE sucursales (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);
CREATE TABLE movimientos (
  id INTEGER PRIMARY KEY,
  sucursal_id INTEGER NOT NULL REFERENCES sucursales(id),
  fecha TEXT NOT NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('C', 'D')),
  importe INTEGER NOT NULL
);
INSERT INTO sucursales VALUES (1, 'CENTRO'), (2, 'NORTE'), (3, 'SUR');
INSERT INTO movimientos VALUES
  (1, 1, '2026-11-02', 'C', 150000),
  (2, 1, '2026-11-15', 'D', 30050),
  (3, 1, '2026-10-31', 'C', 999900),
  (4, 2, '2026-11-30', 'C', 20000),
  (5, 3, '2026-11-01', 'D', 5025),
  (6, 3, '2026-12-01', 'C', 70000);`,
    starterCode: `SELECT s.nombre AS sucursal, COUNT(*) AS movimientos
FROM sucursales s JOIN movimientos m ON m.sucursal_id = s.id
GROUP BY s.id;
`,
    solution: `SELECT s.nombre AS sucursal,
       COUNT(m.id) AS movimientos,
       COALESCE(SUM(CASE WHEN m.tipo = 'C' THEN m.importe ELSE 0 END), 0) AS creditos,
       COALESCE(SUM(CASE WHEN m.tipo = 'D' THEN m.importe ELSE 0 END), 0) AS debitos,
       COALESCE(SUM(CASE WHEN m.tipo = 'C' THEN m.importe ELSE -m.importe END), 0) AS saldo
FROM sucursales s
LEFT JOIN movimientos m
  ON m.sucursal_id = s.id
 AND m.fecha BETWEEN '2026-11-01' AND '2026-11-30'
GROUP BY s.id, s.nombre
ORDER BY s.nombre;
`,
    tests: [
      {
        name: "datos base",
        expected: {
          columns: ["sucursal", "movimientos", "creditos", "debitos", "saldo"],
          rows: [
            ["CENTRO", 2, 150000, 30050, 119950],
            ["NORTE", 1, 20000, 0, 20000],
            ["SUR", 1, 0, 5025, -5025],
          ],
        },
        ordered: true,
      },
      {
        name: "sucursal nueva sin movimientos",
        setup: "INSERT INTO sucursales VALUES (4, 'ESTE');",
        expected: {
          rows: [
            ["CENTRO", 2, 150000, 30050, 119950],
            ["ESTE", 0, 0, 0, 0],
            ["NORTE", 1, 20000, 0, 20000],
            ["SUR", 1, 0, 5025, -5025],
          ],
        },
        ordered: true,
      },
    ],
    hiddenTests: [
      {
        name: "sucursal con movimientos solo fuera del mes",
        setup: "INSERT INTO sucursales VALUES (5, 'OESTE'); INSERT INTO movimientos VALUES (7, 5, '2026-12-05', 'C', 100), (8, 5, '2026-10-01', 'D', 100);",
        expected: {
          rows: [
            ["CENTRO", 2, 150000, 30050, 119950],
            ["NORTE", 1, 20000, 0, 20000],
            ["OESTE", 0, 0, 0, 0],
            ["SUR", 1, 0, 5025, -5025],
          ],
        },
        ordered: true,
      },
      {
        name: "sin movimientos en absoluto",
        setup: "DELETE FROM movimientos;",
        expected: { rows: [["CENTRO", 0, 0, 0, 0], ["NORTE", 0, 0, 0, 0], ["SUR", 0, 0, 0, 0]] },
        ordered: true,
      },
      {
        name: "créditos y débitos que se cancelan",
        setup: "INSERT INTO movimientos VALUES (9, 2, '2026-11-10', 'D', 20000);",
        expected: {
          rows: [
            ["CENTRO", 2, 150000, 30050, 119950],
            ["NORTE", 2, 20000, 20000, 0],
            ["SUR", 1, 0, 5025, -5025],
          ],
        },
        ordered: true,
      },
      {
        name: "orden por nombre y no por id",
        setup: "INSERT INTO sucursales VALUES (6, 'ALTO'); INSERT INTO movimientos VALUES (10, 6, '2026-11-20', 'C', 1);",
        expected: {
          rows: [
            ["ALTO", 1, 1, 0, 1],
            ["CENTRO", 2, 150000, 30050, 119950],
            ["NORTE", 1, 20000, 0, 20000],
            ["SUR", 1, 0, 5025, -5025],
          ],
        },
        ordered: true,
      },
    ],
  },
];

export default exercises;
