import type { Lesson } from "../../types";

/** COBOL: cortes de control, Programas que cooperan, El ecosistema mainframe y En producción (lecciones 17–24). Plan: docs/curriculum/cobol.md */
const lessons: Lesson[] = [
  {
    slug: "cobol-reportes-con-corte-de-control",
    title: "Reportes con corte de control",
    summary: "Escribe el reporte clásico de COBOL: recorre un archivo ordenado, imprime un subtotal cada vez que cambia el grupo y un total general al final.",
    skillId: "cobol",
    level: "intermedio",
    minutes: 8,
    module: "Archivos y batch",
    objective: "escribir un reporte con subtotales por grupo y total general usando un corte de control sobre un archivo ordenado.",
    blocks: [
      {
        type: "p",
        text: "Gerencia pide, cada mañana, cuánto movió cada sucursal el día anterior y el total del banco. Los movimientos ya vienen ordenados por sucursal: todos los de Centro juntos, después los de Norte. El programa tiene que darse cuenta de cuándo termina una sucursal y empieza la otra, para imprimir el subtotal en ese momento.",
      },
      {
        type: "term",
        term: "Corte de control",
        definition: "la técnica de recorrer un archivo ordenado por un campo y, cada vez que ese campo cambia de valor, cerrar el grupo anterior: imprimir su subtotal y reiniciar los acumuladores.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cajera que cuenta los sobres de recaudación de varias sucursales, apilados en orden. Mientras los sobres son de Centro, suma. Cuando aparece el primero de Norte, anota el total de Centro en la planilla, pone la calculadora en cero y sigue. Al terminar la pila, anota la última sucursal y el total general.",
      },
      { type: "h2", text: "El algoritmo" },
      {
        type: "diagram",
        caption: "Por cada registro: si cambió la sucursal, se cierra la anterior. Al final del archivo, se cierra la última y se imprime el total general.",
        layout: "flow",
        nodes: [
          { label: "Leer registro", sub: "lectura anticipada" },
          { label: "¿Cambió la sucursal?", sub: "comparar con la anterior", highlight: true },
          { label: "Cerrar grupo", sub: "imprimir y poner en cero" },
          { label: "Acumular", sub: "subtotal y total general" },
          { label: "Fin de archivo", sub: "cerrar el último grupo" },
        ],
      },
      {
        type: "code",
        lang: "cobol",
        code: `2000-PROCESAR.
    IF MOV-SUCURSAL NOT = WS-SUC-ANTERIOR
        PERFORM 2100-CERRAR-SUCURSAL
        MOVE MOV-SUCURSAL TO WS-SUC-ANTERIOR
    END-IF
    ADD MOV-IMPORTE TO WS-TOTAL-SUC WS-TOTAL-GRAL
    ADD 1 TO WS-CANT-SUC
    PERFORM 8000-LEER.
2100-CERRAR-SUCURSAL.
    IF WS-CANT-SUC > 0
        PERFORM 2200-IMPRIMIR-SUBTOTAL
    END-IF
    MOVE 0 TO WS-TOTAL-SUC WS-CANT-SUC.`,
        caption: "WS-SUC-ANTERIOR guarda el grupo actual. El IF dentro de 2100 evita imprimir un subtotal vacío antes del primer grupo.",
      },
      {
        type: "p",
        text: "La clave es `WS-SUC-ANTERIOR`: la sucursal que estás acumulando. Cuando el registro recién leído trae otra, cierras la anterior y empiezas la nueva. El primer registro siempre «cambia» respecto del valor inicial (espacios), por eso `2100` revisa que haya algo acumulado antes de imprimir. Después del bucle, falta un último `PERFORM 2100-CERRAR-SUCURSAL` para la última sucursal.",
      },
      {
        type: "check",
        question: "Un compañero escribe el corte de control pero olvida el `PERFORM 2100-CERRAR-SUCURSAL` después del bucle. ¿Qué sale mal en el reporte?",
        options: [
          "Falta la primera sucursal, porque el corte se dispara antes de leer su primer registro del archivo.",
          "Falta la última sucursal: su subtotal no se imprime, aunque sí suma en el total general.",
          "Todas las sucursales salen duplicadas, porque cada corte imprime el subtotal dos veces.",
        ],
        answer: 1,
        explanation: "Cada sucursal se cierra cuando aparece la siguiente. La última no tiene siguiente, así que hay que cerrarla a mano al llegar al fin del archivo.",
      },
      { type: "h2", text: "Dos niveles de corte" },
      {
        type: "p",
        text: "Los reportes reales suelen tener más de un nivel: total por cuenta dentro de cada sucursal, y por sucursal dentro del banco. La regla es que un cambio de nivel mayor cierra también todos los menores. Si cambia la sucursal, primero cierras la cuenta en curso y después la sucursal. El archivo tiene que estar ordenado por sucursal y, dentro de ella, por cuenta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El corte de control solo funciona si el archivo está ordenado por los campos del corte. Si llega un registro de Centro después de los de Norte, el reporte muestra Centro dos veces con subtotales parciales, y nadie lo nota a simple vista. Por eso antes del programa suele haber un paso de `SORT`, y conviene validar el orden durante la lectura.",
      },
      {
        type: "try",
        prompt: "El archivo trae, en este orden: CENTRO 100, CENTRO 50, NORTE 30, SUR 20, SUR -5. Escribe las líneas del reporte (sucursal, cantidad, total) y el total general.",
        answer: "CENTRO 2 150.00, NORTE 1 30.00, SUR 2 15.00 y TOTAL GENERAL 5 195.00. Los subtotales se imprimen al aparecer NORTE (cierra CENTRO), al aparecer SUR (cierra NORTE) y al llegar al fin del archivo (cierra SUR).",
      },
      {
        type: "check",
        question: "¿Cómo detectarías durante la lectura que el archivo no vino ordenado por sucursal?",
        options: [
          "No se puede detectar durante la lectura: hay que confiar en que el paso anterior ordenó bien el archivo.",
          "Si la sucursal leída es menor que la anterior, el orden está roto: se informa y se corta con código distinto de cero.",
          "Contando cuántas sucursales distintas hay y comparando ese número con el que trae el registro final.",
        ],
        answer: 1,
        explanation: "En un archivo ordenado ascendente, cada clave es mayor o igual que la anterior. Comparar con `<` en cada lectura cuesta casi nada y evita publicar un reporte equivocado.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu programa ya hace bastante. En un sistema real, ese cálculo de intereses o esa validación se usa desde varios programas. En la próxima lección vas a separar lógica en subprogramas y compartir la forma de los registros con copybooks.",
      },
    ],
    keyTakeaways: [
      "Un corte de control recorre un archivo ordenado y cierra cada grupo cuando cambia el campo de control.",
      "Guarda el valor anterior del campo, acumula y, al cambiar, imprime el subtotal y pon los acumuladores en cero.",
      "Al llegar al fin del archivo, cierra el último grupo a mano.",
      "Solo funciona si el archivo está ordenado: ordena antes y valida el orden mientras lees.",
    ],
    practice: ["cobol-reporte-con-corte-de-control"],
  },
  {
    slug: "cobol-subprogramas-y-copybooks",
    title: "Subprogramas y copybooks",
    summary: "Llama a subprogramas con CALL, recibe parámetros en la LINKAGE SECTION, elige BY REFERENCE o BY CONTENT y comparte layouts con COPY.",
    skillId: "cobol",
    level: "intermedio",
    minutes: 9,
    module: "Programas que cooperan",
    objective: "llamar a un subprograma con `CALL ... USING`, recibir los datos en la `LINKAGE SECTION` y compartir la forma de un registro con un copybook.",
    blocks: [
      {
        type: "p",
        text: "Treinta programas calculan intereses, cada uno con su propia copia de la fórmula. Cambia la regla de redondeo y hay que tocar los treinta; si te olvidas de uno, los clientes reciben montos distintos según qué proceso los calculó. La solución: escribir el cálculo una vez, en un subprograma, y describir los datos compartidos en un solo lugar.",
      },
      {
        type: "term",
        term: "Subprograma",
        definition: "un programa COBOL que no corre solo: lo llama otro programa con `CALL`, le pasa datos, hace su trabajo y devuelve el control con `GOBACK`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en mandar una planilla a otra oficina para que la completen. `BY REFERENCE` es mandar la planilla original: lo que escriban, lo ves tú al recibirla. `BY CONTENT` es mandar una fotocopia: pueden escribirle encima, pero tu original no cambia.",
      },
      { type: "h2", text: "CALL y LINKAGE SECTION" },
      {
        type: "code",
        lang: "cobol",
        code: `*> En el programa que llama
    CALL "CALCINT" USING BY REFERENCE WS-CLIENTE
                         BY CONTENT   WS-TASA
                         BY REFERENCE WS-INTERES
    END-CALL
    IF RETURN-CODE NOT = 0
        PERFORM 9000-ERROR-CALCULO
    END-IF`,
        caption: "Los parámetros se pasan en orden. Por defecto, COBOL los pasa BY REFERENCE.",
      },
      {
        type: "code",
        lang: "cobol",
        code: `IDENTIFICATION DIVISION.
PROGRAM-ID. CALCINT.
DATA DIVISION.
LINKAGE SECTION.
COPY CLIENTE REPLACING ==:PFX:== BY ==LK==.
01 LK-TASA       PIC S9V9(6)  COMP-3.
01 LK-INTERES    PIC S9(9)V99 COMP-3.
PROCEDURE DIVISION USING LK-CLIENTE LK-TASA LK-INTERES.
    IF LK-SALDO < 0
        MOVE 8 TO RETURN-CODE
        GOBACK
    END-IF
    COMPUTE LK-INTERES ROUNDED = LK-SALDO * LK-TASA / 12
    MOVE 0 TO RETURN-CODE
    GOBACK.`,
        caption: "El subprograma: recibe los datos en la LINKAGE SECTION y devuelve el control con GOBACK.",
      },
      {
        type: "term",
        term: "LINKAGE SECTION",
        definition: "la sección donde el subprograma describe los datos que recibe. No reserva memoria propia: apunta a la memoria del programa que lo llamó.",
      },
      {
        type: "p",
        text: "Los nombres no tienen que coincidir: lo que importa es el **orden** y la **forma**. El primer dato de `USING` en el `CALL` llega al primero de `PROCEDURE DIVISION USING`, y así. `GOBACK` vuelve al programa que llamó; `STOP RUN` en un subprograma terminaría todo el proceso. `RETURN-CODE` es una forma simple de avisar si algo salió mal.",
      },
      {
        type: "check",
        question: "El programa principal pasa `WS-TASA` `BY CONTENT` y el subprograma, por error, hace `MOVE 0.5 TO LK-TASA`. ¿Qué valor tiene `WS-TASA` cuando vuelve el control?",
        options: [
          "0,5, porque el subprograma la modificó y el cambio se ve en el programa principal.",
          "El valor original: `BY CONTENT` pasa una copia, y los cambios no vuelven.",
          "Cero, porque `BY CONTENT` borra el campo al volver para que no queden datos viejos.",
        ],
        answer: 1,
        explanation: "Con `BY CONTENT` el subprograma trabaja sobre una copia. Es la forma de proteger un dato de entrada que el subprograma no debería tocar.",
      },
      { type: "h2", text: "Copybooks: una sola definición" },
      {
        type: "term",
        term: "Copybook",
        definition: "un archivo con un pedazo de código COBOL, casi siempre la descripción de un registro, que se inserta en cada programa con `COPY`. Es como un «include».",
      },
      {
        type: "code",
        lang: "cobol",
        code: `*> Archivo CLIENTE.cpy
01 :PFX:-CLIENTE.
   05 :PFX:-NUMERO      PIC X(6).
   05 :PFX:-SALDO       PIC S9(9)V99 COMP-3.
*> En el programa que llama:
WORKING-STORAGE SECTION.
COPY CLIENTE REPLACING ==:PFX:== BY ==WS==.`,
        caption: "El mismo copybook da WS-CLIENTE en un programa y LK-CLIENTE en el subprograma: la forma es idéntica.",
      },
      {
        type: "p",
        text: "Cuando el compilador ve `COPY CLIENTE`, pega el contenido del copybook en ese lugar. `REPLACING` cambia un texto marcado (aquí `:PFX:`) para usar prefijos distintos en cada programa. Si mañana el saldo pasa a tener más dígitos, cambias el copybook y recompilas todos los programas que lo usan: nadie queda con una definición vieja.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si el programa que llama y el subprograma describen distinto el mismo dato (por ejemplo, uno con `COMP-3` y otro con `DISPLAY`), COBOL no lo detecta: el subprograma lee bytes con otra forma y aparecen números absurdos o abends S0C7 y S0C4. Por eso los parámetros compartidos se describen siempre con el mismo copybook.",
      },
      {
        type: "try",
        prompt: "Cambias el copybook `CLIENTE` para agrandar el saldo de `S9(9)V99` a `S9(11)V99`. ¿Qué tienes que hacer además de editar el archivo?",
        answer: "Recompilar todos los programas que incluyen ese copybook, porque el `COPY` se resuelve al compilar. También revisar los archivos y tablas DB2 que guardan ese registro: si el largo del registro cambió, los archivos existentes tienen la forma vieja y hay que convertirlos. Las herramientas de referencias cruzadas ayudan a encontrar todos los usos.",
      },
      {
        type: "check",
        question: "¿Por qué un equipo prohíbe copiar a mano el layout de un registro dentro de cada programa y exige usar el copybook?",
        options: [
          "Porque `COPY` hace que el programa corra más rápido, ya que el layout se compila una sola vez para todos.",
          "Porque si la forma del registro cambia, las copias a mano quedan viejas y se leen datos con otra forma, sin aviso.",
          "Porque COBOL no permite declarar registros en la WORKING-STORAGE si no vienen de un copybook.",
        ],
        answer: 1,
        explanation: "El copybook es la única fuente de verdad sobre la forma de un dato. Las copias a mano divergen con el tiempo y generan errores silenciosos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes programas que leen archivos y se llaman entre sí. ¿Quién los ejecuta cada noche, y cómo sabe el programa qué archivo real es `CUENTAS`? En la próxima lección vas a leer JCL, el lenguaje con el que se corren los batch en el mainframe.",
      },
    ],
    keyTakeaways: [
      "`CALL \"PROG\" USING` pasa datos en orden; el subprograma los recibe en la `LINKAGE SECTION` y vuelve con `GOBACK`.",
      "`BY REFERENCE` comparte el dato original; `BY CONTENT` pasa una copia que el subprograma no puede devolver cambiada.",
      "Un copybook describe un registro una sola vez y se incluye con `COPY`, opcionalmente con `REPLACING`.",
      "Si cambias un copybook, recompila todo lo que lo usa: el `COPY` se resuelve al compilar.",
    ],
    practice: ["cobol-partir-registro-con-copybook"],
  },
  {
    slug: "cobol-jcl-y-datasets",
    title: "JCL y datasets: cómo se corre un batch",
    summary: "Lee un JCL con JOB, EXEC y DD, entiende qué es un dataset, cómo se conecta con el SELECT del programa y quién puede tocarlo (RACF).",
    skillId: "cobol",
    level: "intermedio",
    minutes: 8,
    module: "El ecosistema mainframe",
    objective: "leer un JCL con sentencias `JOB`, `EXEC` y `DD`, conectar cada `DD` con el `SELECT` del programa y explicar cómo se controla el acceso a los datasets.",
    blocks: [
      {
        type: "p",
        text: "En tu computadora corres un programa escribiendo su nombre en la terminal. En un mainframe, nadie se sienta a escribir comandos a las 2 de la mañana para correr el batch de intereses. Se escribe un «guion» que dice qué programa correr, con qué archivos y qué hacer si algo falla, y el sistema lo ejecuta a la hora indicada.",
      },
      {
        type: "term",
        term: "JCL (Job Control Language)",
        definition: "el lenguaje con el que se le pide a z/OS que corra un trabajo: qué programas, en qué orden y con qué archivos. Cada línea empieza con `//`.",
      },
      {
        type: "term",
        term: "Dataset",
        definition: "el nombre que reciben los archivos en el mainframe. Tienen nombres como `PROD.CUENTAS.MAESTRO`: partes de hasta 8 caracteres separadas por puntos, hasta 44 en total.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la orden de trabajo de un taller: «Cliente tal (JOB). Paso 1: cambiar el aceite (EXEC) usando el bidón del estante 3 (DD). Paso 2: lavar el auto, solo si el paso 1 salió bien». El mecánico no improvisa: sigue la orden. El JCL es esa orden, y el programa COBOL es el mecánico que hace cada paso.",
      },
      { type: "h2", text: "Un job de dos pasos" },
      {
        type: "code",
        lang: "jcl",
        code: `//INTNOCHE JOB (CONT01),'INTERESES',CLASS=A,MSGCLASS=X
//PASO010  EXEC PGM=CALCINT
//STEPLIB  DD DSN=PROD.CARGA.LOADLIB,DISP=SHR
//CUENTAS  DD DSN=PROD.CUENTAS.MAESTRO,DISP=SHR
//SALIDA   DD DSN=PROD.INTERES.DIARIO(+1),
//            DISP=(NEW,CATLG,DELETE),
//            SPACE=(CYL,(50,10),RLSE),
//            DCB=(RECFM=FB,LRECL=120)
//SYSOUT   DD SYSOUT=*
// IF (PASO010.RC <= 4) THEN
//PASO020  EXEC PGM=REPINT
//ENTRADA  DD DSN=PROD.INTERES.DIARIO(+1),DISP=SHR
//REPORTE  DD SYSOUT=*
// ENDIF`,
        caption: "PASO010 calcula los intereses; PASO020 imprime el reporte solo si el primer paso terminó con código 4 o menor.",
      },
      {
        type: "list",
        items: [
          "`JOB`: el encabezado del trabajo, con su nombre, la cuenta a la que se cobra y la clase de ejecución.",
          "`EXEC PGM=CALCINT`: un paso que ejecuta el programa compilado `CALCINT`, que se busca en la biblioteca de `STEPLIB`.",
          "`DD`: cada archivo que usa el paso. `SYSOUT=*` manda la salida (los `DISPLAY`) al log del job.",
        ],
      },
      {
        type: "p",
        text: "El nombre de cada `DD` es el puente con COBOL: si el programa tiene `SELECT CUENTAS ASSIGN TO CUENTAS`, en tiempo de ejecución usa el dataset del `DD` llamado `CUENTAS`. Así el mismo programa corre en pruebas con datos de prueba y en producción con los reales, cambiando solo el JCL, sin recompilar.",
      },
      {
        type: "check",
        question: "Quieres correr `CALCINT` en el ambiente de pruebas con el archivo `TEST.CUENTAS.MUESTRA`. ¿Qué cambias?",
        options: [
          "El `SELECT` del programa con el nuevo dataset, y lo recompilas.",
          "Solo el `DSN` del `DD CUENTAS` en el JCL de pruebas.",
          "El nombre del programa en `EXEC PGM` por el del archivo de prueba.",
        ],
        answer: 1,
        explanation: "El programa solo conoce el nombre lógico `CUENTAS`. Qué dataset real hay detrás lo decide el JCL, y por eso un mismo programa sirve para todos los ambientes.",
      },
      { type: "h2", text: "DISP, códigos de retorno y generaciones" },
      {
        type: "compare",
        caption: "Valores de DISP que más vas a ver",
        columns: ["Significa", "Cuándo se usa"],
        rows: [
          { label: "`SHR`", values: ["Existe y se comparte para leer", "Archivos de entrada"] },
          { label: "`OLD`", values: ["Existe y lo usas en exclusiva", "Cuando vas a reescribirlo"] },
          { label: "`(NEW,CATLG,DELETE)`", values: ["Crearlo; si el paso termina bien, catalogarlo; si falla, borrarlo", "Archivos de salida"] },
          { label: "`MOD`", values: ["Agregar al final si existe", "Acumular registros"] },
        ],
      },
      {
        type: "p",
        text: "Cuando tu programa hace `MOVE 12 TO RETURN-CODE`, ese número es el código de retorno del paso. Por convención, 0 es éxito, 4 es advertencia y 8 o más es error. El `IF` del JCL usa ese código para decidir si sigue (en JCL viejo vas a ver lo mismo con el parámetro `COND`). `(+1)` crea una nueva generación de un GDG (grupo de generaciones: una serie de versiones del mismo archivo, una por corrida): el archivo de hoy, sin pisar el de ayer.",
      },
      {
        type: "term",
        term: "RACF",
        definition: "el sistema de seguridad de z/OS. Decide qué usuario puede leer, modificar o borrar cada dataset, y qué programas o transacciones puede ejecutar. Hay alternativas como ACF2 y Top Secret, con la misma idea.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En producción, el batch corre con un usuario técnico que tiene permiso sobre los datasets productivos; los desarrolladores, en general, no. No pidas «acceso de lectura a producción para probar»: trabaja con datos de prueba o enmascarados. Los datos de clientes están protegidos por ley y cada acceso queda registrado.",
      },
      {
        type: "try",
        prompt: "En el JCL de arriba, el `PASO010` terminó con código de retorno 8. ¿Qué pasa con el `PASO020` y con el dataset `PROD.INTERES.DIARIO(+1)`?",
        answer: "El `PASO020` no corre, porque la condición `PASO010.RC <= 4` es falsa. El dataset de salida tenía `DISP=(NEW,CATLG,DELETE)`: si el paso termina normalmente con código 8 se cataloga igual (la tercera parte solo se aplica si el paso termina de forma anormal, con un abend). Por eso hay que revisar los dos: el código de retorno y el contenido.",
      },
      {
        type: "check",
        question: "Tu programa encuentra un archivo de entrada vacío, lo que no debería pasar nunca. ¿Cuál es la mejor forma de avisar al resto del job?",
        options: [
          "Terminar con `RETURN-CODE` 0 y un `DISPLAY` de advertencia en la salida del job para que lo vean los operadores.",
          "Terminar con un `RETURN-CODE` distinto de cero (por ejemplo, 8 o 12) para que el JCL no siga con los pasos que dependen de él.",
          "Seguir y generar un reporte vacío, así los pasos siguientes del job reciben un archivo y no fallan.",
        ],
        answer: 1,
        explanation: "El código de retorno es el idioma con el que el programa le habla al JCL y a los operadores. Un `DISPLAY` puede pasar inadvertido; un código distinto de cero detiene la cadena y genera una alerta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Muchos datos del banco no están en archivos sino en una base de datos relacional: DB2. En la próxima lección vas a ver cómo un programa COBOL ejecuta SQL directamente, recorre resultados con un cursor y revisa cada operación con `SQLCODE`.",
      },
    ],
    keyTakeaways: [
      "Un JCL describe un trabajo: `JOB` es el encabezado, `EXEC` cada paso y `DD` cada archivo.",
      "El nombre del `DD` conecta con el `ASSIGN` del programa; cambiar de ambiente es cambiar el JCL, no el programa.",
      "El `RETURN-CODE` de tu programa es el código del paso: 0 éxito, 4 advertencia, 8 o más error.",
      "RACF controla quién accede a cada dataset; en producción se trabaja con usuarios técnicos y datos protegidos.",
    ],
  },
  {
    slug: "cobol-db2-sql-embebido",
    title: "DB2: SQL embebido, cursores y SQLCODE",
    summary: "Lee y escribe SQL dentro de COBOL con EXEC SQL, usa variables host, recorre resultados con un cursor y maneja SQLCODE y valores nulos.",
    skillId: "cobol",
    level: "avanzado",
    minutes: 8,
    module: "El ecosistema mainframe",
    objective: "leer un `EXEC SQL` con variables host, recorrer un cursor hasta `SQLCODE` 100 y decidir qué hacer ante cada `SQLCODE`.",
    blocks: [
      {
        type: "p",
        text: "El saldo de cada cuenta ya no está en un archivo VSAM: está en una tabla `CUENTAS` de DB2, la base de datos relacional de IBM para mainframe. Tu programa COBOL necesita consultarla, recorrer los movimientos del mes y actualizar saldos. No hay una biblioteca que importar: el SQL se escribe directamente dentro del programa.",
      },
      {
        type: "term",
        term: "SQL embebido",
        definition: "SQL escrito dentro de un programa COBOL entre `EXEC SQL` y `END-EXEC`. Antes de compilar, un precompilador lo reemplaza por llamadas a DB2.",
      },
      {
        type: "term",
        term: "Variable host",
        definition: "un campo COBOL que se usa dentro del SQL, con dos puntos delante: `:HV-SALDO`. Por ahí entran los parámetros y salen los resultados.",
      },
      { type: "h2", text: "Una consulta de una fila" },
      {
        type: "code",
        lang: "cobol",
        code: `    EXEC SQL INCLUDE SQLCA END-EXEC.
01 HV-NUMERO       PIC X(10).
01 HV-SALDO        PIC S9(9)V99 COMP-3.
*> ...
    EXEC SQL
        SELECT SALDO INTO :HV-SALDO
          FROM CUENTAS
         WHERE NUMERO = :HV-NUMERO
    END-EXEC
    EVALUATE SQLCODE
        WHEN 0    PERFORM 2100-APLICAR
        WHEN 100  PERFORM 2200-CUENTA-INEXISTENTE
        WHEN OTHER PERFORM 9000-ERROR-DB2
    END-EVALUATE`,
        caption: "SELECT ... INTO trae una sola fila. SQLCA trae SQLCODE, el resultado de cada sentencia.",
      },
      {
        type: "p",
        text: "Una columna `DECIMAL(11,2)` de DB2 se recibe en un campo `S9(9)V99 COMP-3`: es el mismo formato empaquetado, sin conversiones ni redondeos. Después de cada sentencia, DB2 deja el resultado en `SQLCODE`: 0 es éxito, 100 es «no se encontraron filas» y los negativos son errores.",
      },
      {
        type: "compare",
        caption: "SQLCODE que más vas a encontrar",
        columns: ["Qué significa", "Qué suele hacer el programa"],
        rows: [
          { label: "0", values: ["Todo bien", "Seguir"] },
          { label: "+100", values: ["No hay filas (o se terminó el cursor)", "Caso de negocio: cuenta inexistente o fin del recorrido"] },
          { label: "-803", values: ["Clave duplicada al insertar", "Rechazar el registro con su motivo"] },
          { label: "-811", values: ["El SELECT INTO devolvió más de una fila", "Es un bug: revisar el WHERE"] },
          { label: "-911", values: ["Bloqueo o espera excesiva; DB2 deshizo los cambios", "Reintentar o cortar según la norma del equipo"] },
        ],
      },
      {
        type: "check",
        question: "Un `SELECT ... INTO` por número de cliente devuelve `SQLCODE` -811 desde que se cargaron datos nuevos. ¿Qué indica?",
        options: [
          "Que el cliente no existe en la tabla, porque la carga de datos nuevos lo borró o lo reemplazó.",
          "Que hay más de una fila para ese número: hay duplicados o el WHERE no identifica una sola.",
          "Que la base está caída o el programa perdió la conexión con DB2 durante la carga.",
        ],
        answer: 1,
        explanation: "`SELECT INTO` exige exactamente una fila. Si puede haber varias, necesitas un cursor o una condición que identifique una sola.",
      },
      { type: "h2", text: "Cursores: recorrer muchas filas" },
      {
        type: "code",
        lang: "cobol",
        code: `    EXEC SQL DECLARE C-MOVS CURSOR FOR
        SELECT NUMERO, IMPORTE FROM MOVIMIENTOS
         WHERE FECHA = :HV-FECHA
         ORDER BY NUMERO
    END-EXEC
    EXEC SQL OPEN C-MOVS END-EXEC
    PERFORM 8000-FETCH
    PERFORM UNTIL SQLCODE = 100
        PERFORM 2000-PROCESAR
        PERFORM 8000-FETCH
    END-PERFORM
    EXEC SQL CLOSE C-MOVS END-EXEC`,
        caption: "8000-FETCH hace EXEC SQL FETCH C-MOVS INTO :HV-NUMERO, :HV-IMPORTE y revisa SQLCODE.",
      },
      {
        type: "term",
        term: "Cursor",
        definition: "un puntero sobre el resultado de una consulta que devuelve muchas filas. Lo abres, traes una fila por vez con `FETCH` y lo cierras.",
      },
      {
        type: "p",
        text: "Es el mismo patrón de lectura anticipada que con archivos: un `FETCH` antes del bucle y otro al final de cada vuelta, hasta `SQLCODE` 100. El `ORDER BY` permite hacer cortes de control sobre los resultados, igual que con un archivo ordenado. Si una columna puede ser nula, se agrega una variable indicadora (`PIC S9(4) COMP`): si vale -1, el valor es `NULL`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un batch que actualiza millones de filas sin `COMMIT` intermedios retiene bloqueos durante horas y, si falla al final, DB2 deshace todo. Lo habitual es hacer `COMMIT` cada cierta cantidad de filas y guardar por dónde iba, para poder reiniciar desde ese punto. Y nunca armes SQL concatenando texto que viene de afuera: usa variables host, que no se interpretan como SQL.",
      },
      {
        type: "try",
        prompt: "Escribe el `EXEC SQL` para sumar el importe de los movimientos de una cuenta dada en `:HV-NUMERO`, guardando el resultado en `:HV-TOTAL`. ¿Qué pasa si la cuenta no tiene movimientos?",
        answer: "`EXEC SQL SELECT SUM(IMPORTE) INTO :HV-TOTAL FROM MOVIMIENTOS WHERE NUMERO = :HV-NUMERO END-EXEC`. Sin movimientos, `SUM` devuelve una fila con `NULL`: necesitas una variable indicadora (`INTO :HV-TOTAL :HV-TOTAL-IND`) o `COALESCE(SUM(IMPORTE), 0)` para no recibir un error por valor nulo.",
      },
      {
        type: "check",
        question: "Dentro de `8000-FETCH`, el `FETCH` devuelve `SQLCODE` -911. ¿Qué no debería hacer el programa?",
        options: [
          "Informar el error con el `SQLCODE` y terminar con un código de retorno distinto de cero.",
          "Seguir el bucle como si nada, porque solo los códigos menores que -900 son graves.",
          "Aplicar la política del equipo: reintentar o cortar y reiniciar desde el último `COMMIT`.",
        ],
        answer: 1,
        explanation: "Un negativo es un error y -911 significa que DB2 deshizo el trabajo pendiente. Ignorarlo deja el proceso en un estado inconsistente: lo que el programa cree que grabó ya no existe.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El batch trabaja de noche. De día, los clientes consultan saldos desde cajeros, apps y sucursales, y esperan respuesta en un segundo. En la próxima lección vas a ver CICS, donde corren las transacciones online.",
      },
    ],
    keyTakeaways: [
      "El SQL se escribe entre `EXEC SQL` y `END-EXEC`; los campos COBOL entran y salen como variables host (`:HV-X`).",
      "Revisa `SQLCODE` después de cada sentencia: 0 éxito, 100 sin filas, negativo error.",
      "Para muchas filas, un cursor: `OPEN`, `FETCH` con lectura anticipada hasta 100 y `CLOSE`.",
      "En batch grandes, `COMMIT` periódico y reinicio; nunca SQL armado concatenando datos externos.",
    ],
    practice: ["cobol-db2-resumen-por-sucursal"],
  },
  {
    slug: "cobol-cics-transacciones-online",
    title: "CICS: transacciones online y pseudoconversación",
    summary: "Cómo CICS atiende a miles de usuarios con programas COBOL: transacciones, mapas de pantalla, COMMAREA y el modelo pseudoconversacional.",
    skillId: "cobol",
    level: "avanzado",
    minutes: 7,
    module: "El ecosistema mainframe",
    objective: "explicar cómo una transacción CICS pseudoconversacional atiende a miles de usuarios sin quedarse esperando, y leer sus instrucciones principales.",
    blocks: [
      {
        type: "p",
        text: "Diez mil empleados de sucursal consultan saldos a la vez. Cada uno mira la pantalla, piensa y tipea durante medio minuto. Si cada consulta tuviera un programa corriendo y esperando al usuario, el mainframe estaría ocupado guardando diez mil programas que no hacen nada. CICS resuelve eso con una idea simple.",
      },
      {
        type: "term",
        term: "CICS",
        definition: "el gestor de transacciones online de IBM para z/OS. Recibe pedidos de terminales, cajeros o servicios web, ejecuta el programa COBOL que corresponde y devuelve la respuesta.",
      },
      {
        type: "term",
        term: "Transacción",
        definition: "en CICS, una unidad de trabajo identificada por un código de 4 caracteres (por ejemplo `SALD`) que está asociado a un programa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mozo con muchas mesas. No se queda parado al lado de una mesa mientras el cliente lee la carta: toma el pedido, anota en la libreta en qué mesa va cada cosa, y vuelve cuando lo llaman. CICS es el mozo, y la libreta es la COMMAREA: ahí queda lo necesario para retomar la conversación.",
      },
      { type: "h2", text: "La pseudoconversación" },
      {
        type: "diagram",
        caption: "Entre una pantalla y la siguiente, el programa no está corriendo: CICS solo guarda la COMMAREA.",
        layout: "flow",
        nodes: [
          { label: "Usuario tipea SALD", sub: "primera vez" },
          { label: "Programa envía pantalla", sub: "SEND MAP" },
          { label: "RETURN TRANSID", sub: "guarda COMMAREA y termina", highlight: true },
          { label: "Usuario completa y envía", sub: "Enter" },
          { label: "Programa se reinicia", sub: "RECEIVE MAP + COMMAREA" },
        ],
      },
      {
        type: "term",
        term: "Pseudoconversacional",
        definition: "un diseño donde el programa termina después de cada pantalla y CICS lo vuelve a arrancar cuando el usuario responde. Parece una conversación continua, pero el programa no queda esperando.",
      },
      {
        type: "code",
        lang: "cobol",
        code: `    IF EIBCALEN = 0
        PERFORM 1000-ENVIAR-PANTALLA-VACIA
    ELSE
        MOVE DFHCOMMAREA TO WS-COMMAREA
        EXEC CICS RECEIVE MAP('SALDOM') MAPSET('SALDOS')
             INTO(SALDOMI) RESP(WS-RESP)
        END-EXEC
        PERFORM 2000-CONSULTAR-Y-RESPONDER
    END-IF
    EXEC CICS RETURN TRANSID('SALD')
         COMMAREA(WS-COMMAREA)
    END-EXEC.`,
        caption: "EIBCALEN = 0 significa que es la primera vez: no hay COMMAREA. Al final, RETURN TRANSID deja la transacción lista para la próxima pantalla.",
      },
      {
        type: "term",
        term: "Mapa (BMS)",
        definition: "la definición de una pantalla de CICS: qué campos tiene y dónde va cada uno. `SEND MAP` la muestra con datos y `RECEIVE MAP` trae lo que tipeó el usuario a un registro COBOL.",
      },
      {
        type: "p",
        text: "Cada vez que arranca, el programa pregunta en qué punto de la conversación está. `EIBCALEN` es el largo de la COMMAREA recibida, que llega con el nombre `DFHCOMMAREA`: si es 0, es el primer ingreso y muestra la pantalla vacía. Si no, recupera lo guardado, lee lo que tipeó el usuario con `RECEIVE MAP`, responde y vuelve a terminar con `RETURN TRANSID`.",
      },
      {
        type: "check",
        question: "Un programador nuevo, para «no perder el estado», hace que el programa espere la respuesta del usuario sin terminar. ¿Qué problema trae con miles de usuarios?",
        options: [
          "Ninguno: CICS lo optimiza solo y libera los recursos de cada programa mientras el usuario lee o piensa.",
          "Cada usuario que piensa mantiene ocupados memoria y recursos (hasta bloqueos) y el sistema se satura.",
          "La pantalla se ve más lenta para todos, pero el uso de memoria y de recursos de CICS sigue igual que antes.",
        ],
        answer: 1,
        explanation: "Esa es la razón de la pseudoconversación: los recursos se usan solo mientras el programa trabaja, unas milésimas de segundo, y no mientras la persona lee o tipea.",
      },
      { type: "h2", text: "Lo que cambia al programar en CICS" },
      {
        type: "list",
        items: [
          "No se usa `DISPLAY`, `ACCEPT` ni `STOP RUN`: todo pasa por `EXEC CICS`, y se termina con `EXEC CICS RETURN`.",
          "Los archivos VSAM se leen con `EXEC CICS READ FILE(...)`, no con `READ` de COBOL; DB2 se usa con el mismo `EXEC SQL`.",
          "`RESP(WS-RESP)` devuelve el resultado de cada comando, que se compara con valores como `DFHRESP(NORMAL)`.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Lo que llega desde una pantalla o un servicio es entrada de usuario: valídalo antes de usarlo. Un importe vacío, un número de cuenta que no es del usuario o un campo con letras no deben llegar a DB2. CICS y RACF controlan quién puede ejecutar cada transacción, pero la validación de los datos es tarea de tu programa.",
      },
      {
        type: "try",
        prompt: "En una transferencia de dos pantallas (primero se ingresan los datos, después se confirma), ¿qué guardarías en la COMMAREA entre una y otra?",
        answer: "Lo mínimo para retomar: en qué paso está la conversación (por ejemplo, un campo con «ESPERANDO-CONFIRMACION»), las cuentas de origen y destino y el importe ya validados. No guardes datos que no necesites, y al confirmar vuelve a validar en el servidor: la COMMAREA no reemplaza las verificaciones de saldo ni de permisos.",
      },
      {
        type: "check",
        question: "Hoy una app móvil necesita la misma consulta de saldo que usan las terminales. ¿Qué es lo más razonable?",
        options: [
          "Reescribir la consulta en otro lenguaje para la app, con su propia copia de las reglas.",
          "Exponer el programa CICS existente como un servicio (por ejemplo, una API REST) para la app.",
          "Que la app emule una terminal 3270 (las pantallas de texto del mainframe) y lea lo que muestra.",
        ],
        answer: 1,
        explanation: "CICS puede servir pedidos que no vienen de terminales. Separar la lógica de la pantalla y exponerla como servicio reutiliza lo que ya funciona; lo vas a ver en la lección de modernización.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conoces el ecosistema: batch con JCL, datos en DB2 y online con CICS. Ahora toca lo que separa a quien escribe COBOL de quien lo mantiene en producción: probar los cambios, versionarlos y no romper nada al pasarlos.",
      },
    ],
    keyTakeaways: [
      "CICS ejecuta transacciones online: un código de 4 caracteres asociado a un programa COBOL.",
      "Pseudoconversación: el programa termina después de cada pantalla y guarda el estado en la COMMAREA.",
      "`EIBCALEN = 0` indica el primer ingreso; `RETURN TRANSID` deja lista la próxima pantalla.",
      "En CICS todo pasa por `EXEC CICS`, con `RESP` en cada comando, y la entrada se valida siempre.",
    ],
  },
  {
    slug: "cobol-testing-y-control-de-versiones",
    title: "Testing y control de versiones",
    summary: "Prueba programas COBOL con datos de entrada y salida esperada, pruebas unitarias con cobol-check y trabaja el código con Git y revisiones.",
    skillId: "cobol",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "armar una prueba de regresión con archivos de entrada y salida esperada, entender una prueba unitaria con cobol-check y trabajar un cambio con Git.",
    blocks: [
      {
        type: "p",
        text: "Te piden cambiar el redondeo del cálculo de intereses. Haces el cambio y el programa compila. ¿Cómo sabes que no rompiste nada más? En muchos equipos la respuesta histórica fue «lo corremos en pruebas y miramos el reporte». Con un programa que mueve dinero de millones de cuentas, mirar no alcanza.",
      },
      {
        type: "term",
        term: "Prueba de regresión",
        definition: "una prueba que verifica que lo que funcionaba antes de un cambio sigue funcionando igual después. En batch, se corre el programa con una entrada fija y se compara la salida con la esperada.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una balanza de comercio que se calibra con pesas de valor conocido. Pones 1 kg y tiene que marcar 1 kg; si marca otra cosa, la balanza cambió. Los archivos de entrada con su salida esperada son tus pesas de calibración: si el programa da otro resultado, algo cambió.",
      },
      { type: "h2", text: "Entrada fija, salida esperada" },
      {
        type: "diagram",
        caption: "Una prueba de regresión batch: los mismos datos de entrada, el programa nuevo y una comparación contra la salida aprobada.",
        layout: "flow",
        nodes: [
          { label: "Entrada de prueba", sub: "casos normales y bordes" },
          { label: "Programa modificado", sub: "compilado en pruebas" },
          { label: "Salida obtenida" },
          { label: "Comparar", sub: "contra la salida esperada", highlight: true },
        ],
      },
      {
        type: "p",
        text: "La entrada de prueba tiene que incluir los casos que rompen programas: importes en cero y negativos, el redondeo justo en la mitad, campos vacíos, registros duplicados, el archivo vacío y el último registro. La comparación se hace con una herramienta, no a ojo: en Linux con `diff`, en el mainframe con las utilidades de comparación de archivos.",
      },
      {
        type: "check",
        question: "Cambias la fórmula de intereses y la comparación muestra diferencias en 3 de 10.000 registros. ¿Qué haces?",
        options: [
          "Nada: 3 de 10.000 es un margen aceptable para un cambio de fórmula, así que se pasa a producción.",
          "Analizar esos 3 casos: si son lo que pide el cambio, actualizas la salida esperada con aprobación; si no, es un bug.",
          "Borrar esos registros de la entrada de prueba para que la comparación quede limpia y sin diferencias.",
        ],
        answer: 1,
        explanation: "Cada diferencia tiene que tener una explicación. La salida esperada solo se actualiza cuando la diferencia es exactamente lo que pidió el negocio.",
      },
      { type: "h2", text: "Pruebas unitarias de párrafos" },
      {
        type: "p",
        text: "Las pruebas de archivos completos son lentas para probar una regla puntual. Para eso existen frameworks de pruebas unitarias. **cobol-check**, un proyecto abierto de la Open Mainframe Project, permite escribir casos que preparan campos, ejecutan un párrafo y verifican el resultado. IBM tiene herramientas similares en su entorno de desarrollo para z/OS.",
      },
      {
        type: "code",
        lang: "cobol",
        code: `TestSuite "Calculo de intereses mensuales"

TestCase "redondea la mitad hacia arriba"
    MOVE 100000 TO WS-CAPITAL
    MOVE 0.035  TO WS-TASA
    PERFORM 2100-CALCULAR-INTERES
    Expect WS-INTERES to be 291.67

TestCase "saldo cero no genera interes"
    MOVE 0 TO WS-CAPITAL
    PERFORM 2100-CALCULAR-INTERES
    Expect WS-INTERES to be 0`,
        caption: "Un archivo de pruebas de cobol-check: cada caso prepara datos, ejecuta un párrafo y verifica un campo.",
      },
      {
        type: "term",
        term: "Prueba unitaria",
        definition: "una prueba que ejecuta una parte chica del programa (en COBOL, un párrafo) con datos preparados y verifica el resultado, sin necesitar archivos ni base de datos reales.",
      },
      { type: "h2", text: "Git en el mainframe" },
      {
        type: "p",
        text: "Durante décadas, el código COBOL vivió en bibliotecas del mainframe y se controló con gestores de cambios como Endevor o ChangeMan. Hoy muchos equipos lo guardan en Git, igual que cualquier otro código: ramas, pull requests y revisión antes de pasar a producción. Herramientas como Zowe conectan VS Code y la línea de comandos con el mainframe para compilar y correr.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El mainframe guarda el texto en EBCDIC; Git y tu computadora, en UTF-8. La conversión se configura en el repositorio (con `.gitattributes`). Si se configura mal, caracteres como «ñ», «$» o corchetes cambian de byte y el programa compila distinto o muestra basura. Nunca subas a Git datos de clientes reales como archivos de prueba.",
      },
      {
        type: "try",
        prompt: "Escribe tres casos de prueba (entrada y resultado esperado) para el programa que valida registros `id;nombre;monto` que viste en la práctica de texto.",
        answer: "Por ejemplo: `00001;ana;10` → `OK 00001 ANA 10.00`; `12A45;beto;10` → `ERROR 1: ID INVALIDO`; `00002;caro;-5` → `ERROR 1: MONTO INVALIDO`. Buenos casos extra: un registro con dos campos, un nombre solo con espacios, un monto «12,50» y un incompleto después de uno completo.",
      },
      {
        type: "check",
        question: "Un compañero propone usar como entrada de prueba una copia del archivo de clientes de producción «porque tiene casos reales». ¿Cuál es el problema principal?",
        options: [
          "Que el archivo es muy grande y las pruebas tardarían horas en correr cada vez.",
          "Que expone datos personales y financieros fuera de producción: van datos sintéticos o enmascarados.",
          "Que los datos de producción no tienen errores, así que no sirven para probar casos raros.",
        ],
        answer: 1,
        explanation: "Los datos reales de clientes están protegidos por ley y por las normas del banco. Para pruebas se generan datos sintéticos o se enmascaran los sensibles, conservando los casos interesantes.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Aun con buenas pruebas, algún día un job va a terminar mal a las 3 de la mañana. En la próxima lección vas a leer un abend como S0C7 o S0C4, encontrar la causa y evitar los problemas de rendimiento más comunes.",
      },
    ],
    keyTakeaways: [
      "Una prueba de regresión batch corre el programa con una entrada fija y compara su salida con la esperada, con una herramienta.",
      "La entrada de prueba incluye bordes: ceros, negativos, redondeos, vacíos, duplicados y archivo vacío.",
      "cobol-check permite pruebas unitarias de párrafos: preparar campos, `PERFORM` y `Expect`.",
      "El código COBOL se versiona con Git; cuida la conversión EBCDIC/UTF-8 y nunca uses datos reales de clientes.",
    ],
  },
  {
    slug: "cobol-abends-depuracion-y-rendimiento",
    title: "Abends, depuración y rendimiento",
    summary: "Lee abends como S0C7, S0C4, S322 y S806, encuentra la línea que falló, depura con DISPLAY sin exponer datos y evita los cuellos de botella típicos.",
    skillId: "cobol",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "leer el mensaje de un abend S0C7 o S0C4, encontrar la sentencia y el dato que lo causaron y aplicar las mejoras de rendimiento más comunes.",
    blocks: [
      {
        type: "p",
        text: "Son las 3 de la mañana y suena el teléfono de guardia: el job de intereses terminó con `ABEND=S0C7`. Los pasos siguientes no corrieron y a las 8 abren las sucursales. No hay tiempo para leer el programa entero: tienes que saber qué significa ese código, dónde mirar y cómo encontrar el registro culpable.",
      },
      {
        type: "term",
        term: "Abend",
        definition: "la terminación anormal de un programa (de «abnormal end»). El sistema lo detiene y deja un código, como S0C7, que indica el tipo de problema.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el código de error que muestra un lavarropas: «E21» no dice qué pieza falló, pero te dice dónde buscar (el desagote). Un código de abend es igual: S0C7 no te da la línea, pero te dice que fue un dato numérico inválido, y eso reduce muchísimo la búsqueda.",
      },
      { type: "h2", text: "Los abends que más vas a ver" },
      {
        type: "compare",
        caption: "Códigos de abend frecuentes y su causa más habitual",
        columns: ["Qué significa", "Causa típica"],
        rows: [
          { label: "S0C7", values: ["Dato decimal inválido en una operación", "Espacios o basura en un campo numérico; layout distinto del real"] },
          { label: "S0C4", values: ["Acceso a memoria no permitida", "Subíndice fuera de la tabla; parámetros de CALL que no coinciden"] },
          { label: "S322", values: ["Se agotó el tiempo de CPU del paso", "Un bucle infinito"] },
          { label: "S806", values: ["No se encontró el programa", "Falta el módulo en la biblioteca de STEPLIB"] },
          { label: "SB37 / SE37", values: ["Sin espacio para seguir grabando", "SPACE insuficiente en el DD de salida"] },
        ],
      },
      {
        type: "check",
        question: "Un batch que funcionó durante años termina con S0C7 justo el día que otro sistema empezó a mandar el archivo de entrada. ¿Qué es lo primero que revisas?",
        options: [
          "El compilador, porque seguro cambió de versión ese mismo día y ahora genera otro código para el programa.",
          "El archivo nuevo: puede traer espacios o letras en un campo numérico, o un layout distinto del copybook.",
          "El espacio en disco del archivo de salida, porque S0C7 aparece cuando el dataset se queda sin lugar.",
        ],
        answer: 1,
        explanation: "S0C7 es un dato numérico inválido. Si el programa no cambió y la entrada sí, el sospechoso es la entrada: un campo vacío, un layout corrido o un formato distinto.",
      },
      { type: "h2", text: "Del código a la línea" },
      {
        type: "p",
        text: "El log del job muestra el código, y Language Environment (el entorno de ejecución de COBOL en z/OS) agrega un mensaje como `CEE3207S` (excepción de datos) con el programa y el desplazamiento dentro del código donde ocurrió. Con el listado de compilación, que relaciona desplazamientos con números de sentencia, llegas a la línea. Muchos equipos tienen herramientas que hacen esa traducción solas.",
      },
      {
        type: "list",
        items: [
          "Identifica la sentencia y los campos que usa: si es un `ADD` de `MOV-IMPORTE`, ese campo es el sospechoso.",
          "Encuentra el registro: el contador de leídos, mostrado en el log, te dice cuál fue.",
          "Mira ese registro en el archivo, en hexadecimal: un campo numérico con `40 40 40` (espacios en EBCDIC) explica el S0C7.",
        ],
      },
      {
        type: "code",
        lang: "cobol",
        code: `2000-PROCESAR.
    ADD 1 TO WS-LEIDOS
    IF MOV-IMPORTE IS NOT NUMERIC
        DISPLAY "REG " WS-LEIDOS " IMPORTE INVALIDO, CTA ****"
                MOV-CUENTA(7:4)
        ADD 1 TO WS-RECHAZADOS
    ELSE
        ADD MOV-IMPORTE TO WS-TOTAL
    END-IF`,
        caption: "La corrección: validar antes de calcular, rechazar con un mensaje útil y sin exponer la cuenta completa.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuando agregues `DISPLAY` para depurar, no muestres números de cuenta, documentos ni saldos completos de clientes: el log del job lo leen muchas personas y se guarda. Enmascara, muestra el número de registro y quita los `DISPLAY` de depuración (o ponlos detrás de una bandera) antes de pasar a producción.",
      },
      { type: "h2", text: "Rendimiento: lo que más pesa" },
      {
        type: "p",
        text: "En un batch que procesa millones de registros, los detalles se multiplican. Lo que más pesa casi siempre es la entrada y salida: leer un archivo dos veces, hacer un `SELECT` a DB2 por cada registro en lugar de un cursor, o grabar registro por registro sin buffers. Después vienen los detalles de datos y compilación.",
      },
      {
        type: "list",
        items: [
          "Usa `COMP-3` para cuentas con decimales y `COMP` para subíndices y contadores, no `DISPLAY`.",
          "En tablas grandes ordenadas, `SEARCH ALL` (búsqueda binaria) en lugar de `SEARCH` secuencial.",
          "Compila producción con optimización (en Enterprise COBOL, la opción `OPTIMIZE`) y deja los chequeos caros para pruebas.",
        ],
      },
      {
        type: "try",
        prompt: "Un batch hace, por cada uno de sus 2 millones de movimientos, un `SELECT` a DB2 para traer el nombre del cliente. Tarda 4 horas. ¿Qué cambiarías?",
        answer: "Evitar 2 millones de consultas sueltas. Opciones: un cursor con un `JOIN` que traiga movimientos y nombres juntos, ordenado por cliente; o cargar en una tabla en memoria los clientes necesarios y buscar con `SEARCH ALL`. En cualquier caso, mide antes y después: la intuición sobre rendimiento suele fallar.",
      },
      {
        type: "check",
        question: "El job termina con S322 en un programa que nunca había tardado más de 10 minutos. ¿Cuál es la hipótesis más probable?",
        options: [
          "El mainframe está más lento ese día por la carga de otros jobs y el programa no llegó a terminar a tiempo.",
          "Un bucle que no termina: por ejemplo, un `PERFORM UNTIL` cuya condición no cambia con ciertos datos.",
          "Falta espacio en disco para el archivo de salida y el programa queda esperando que se libere.",
        ],
        answer: 1,
        explanation: "S322 es exceso de tiempo de CPU. Un salto de 10 minutos a cortar por tiempo casi siempre es un bucle infinito, como olvidar la lectura del siguiente registro en una rama del código.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes mantener un sistema COBOL vivo. La última pregunta es hacia dónde va: cómo conectarlo con apps, servicios en Java y la nube sin poner en riesgo lo que funciona. Es el tema de la última lección.",
      },
    ],
    keyTakeaways: [
      "S0C7 es un dato numérico inválido; S0C4, acceso a memoria indebido; S322, tiempo agotado; S806, programa no encontrado.",
      "El mensaje de Language Environment y el listado de compilación te llevan a la sentencia; el contador de leídos, al registro.",
      "Valida los numéricos antes de calcular y depura con `DISPLAY` sin exponer datos sensibles.",
      "En rendimiento manda la entrada y salida: menos lecturas, cursores en lugar de consultas sueltas, `COMP`/`COMP-3` y optimización.",
    ],
  },
  {
    slug: "cobol-modernizacion-sin-romper-nada",
    title: "Modernizar sin romper nada",
    summary: "Cómo modernizar un sistema COBOL: exponer lógica como API, convivir con Java, migrar por partes con el patrón estrangulador y leer código de 30 años.",
    skillId: "cobol",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "proponer un plan de modernización por partes: exponer lógica COBOL como API, migrar con el patrón estrangulador y validar con corridas en paralelo.",
    blocks: [
      {
        type: "p",
        text: "El directorio del banco quiere «salir del mainframe» en dos años y reescribir todo en Java. El sistema tiene miles de programas, reglas de negocio de cuarenta años y nadie que conozca todas. Proyectos así se intentaron muchas veces, y varios terminaron cancelados después de años de trabajo. ¿Cómo se moderniza sin apostar todo a una sola jugada?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en renovar un hospital sin cerrarlo. No lo demueles para construir uno nuevo: renuevas un ala, mudas los pacientes, y recién entonces pasas a la siguiente. Durante años conviven partes viejas y nuevas, y el hospital nunca deja de atender. Modernizar un sistema central es igual.",
      },
      {
        type: "term",
        term: "Reescritura total (big bang)",
        definition: "reemplazar un sistema entero por uno nuevo de una sola vez. Es la opción más riesgosa: hay que reproducir todas las reglas, incluso las que nadie documentó, antes de poder usarlo.",
      },
      { type: "h2", text: "Primer paso: exponer lo que ya funciona" },
      {
        type: "p",
        text: "Muchas veces el objetivo real no es «sacar COBOL» sino que las apps nuevas usen los datos y reglas del núcleo. Para eso, la lógica COBOL se expone como servicios: una API REST que llama a un programa CICS, o mensajes por colas como IBM MQ. Productos como z/OS Connect traducen entre JSON y los datos del programa, descriptos con su copybook.",
      },
      {
        type: "diagram",
        caption: "La app no sabe que detrás hay COBOL: llama a una API, y una capa de integración traduce JSON a la COMMAREA o al copybook del programa.",
        layout: "flow",
        nodes: [
          { label: "App móvil", sub: "JSON" },
          { label: "API REST", sub: "seguridad y límites" },
          { label: "Capa de integración", sub: "JSON ↔ copybook", highlight: true },
          { label: "Programa CICS", sub: "COBOL existente" },
          { label: "DB2", sub: "datos del núcleo" },
        ],
      },
      {
        type: "check",
        question: "La app necesita consultar saldos y hoy el programa CICS mezcla la lógica con el manejo de pantallas 3270. ¿Qué cambio facilita exponerlo como API?",
        options: [
          "Ninguno: la API puede leer la pantalla 3270 que arma el programa y extraer de ahí el saldo.",
          "Separar la lógica en un programa sin pantalla que reciba y devuelva datos, y que lo usen la terminal y la API.",
          "Copiar el programa entero, borrar las pantallas de la copia y usar esa versión solo para la API.",
        ],
        answer: 1,
        explanation: "Separar la lógica de la presentación permite que la misma regla sirva a terminales, APIs y batch. Copiarla crea dos versiones que van a divergir.",
      },
      { type: "h2", text: "Migrar por partes: el patrón estrangulador" },
      {
        type: "term",
        term: "Patrón estrangulador",
        definition: "una forma de migrar donde una capa al frente del sistema viejo desvía de a poco cada funcionalidad hacia el sistema nuevo, hasta que el viejo ya no recibe nada y se apaga.",
      },
      {
        type: "p",
        text: "El nombre viene de una planta que crece alrededor de un árbol hasta reemplazarlo. Eliges una funcionalidad acotada (por ejemplo, la consulta de movimientos), la construyes en el sistema nuevo, y la capa de entrada empieza a mandar esos pedidos ahí. Si algo sale mal, vuelves a mandarlos al sistema viejo. Funcionalidad por funcionalidad, el núcleo se achica.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las diferencias más peligrosas son las chicas: un redondeo, una fecha de corte, el orden de aplicación de los débitos. Antes de apagar un programa COBOL, corre el viejo y el nuevo en paralelo con los mismos datos durante un tiempo y compara las salidas. Las pruebas de caracterización (que capturan lo que el sistema hace hoy) son tu red de seguridad.",
      },
      {
        type: "p",
        text: "Convivir con Java es habitual: en z/OS, programas Java y COBOL pueden llamarse entre sí, y muchos equipos escriben los servicios nuevos en Java mientras el núcleo sigue en COBOL. También hay asistentes con IA, como IBM watsonx Code Assistant for Z, que ayudan a explicar código COBOL y a traducirlo a Java. Son útiles, pero lo que generan necesita la misma revisión y las mismas pruebas que cualquier cambio.",
      },
      { type: "h2", text: "Leer código de 30 años" },
      {
        type: "list",
        ordered: true,
        items: [
          "Empieza por el JCL: qué programas corren, en qué orden y con qué datasets.",
          "Lee los copybooks: la forma de los datos dice mucho de qué hace el sistema.",
          "En cada programa, sigue el párrafo principal y anota qué hace cada párrafo antes de entrar en detalle.",
          "Busca las reglas escondidas: `EVALUATE` largos, constantes mágicas y `IF` con fechas o códigos especiales.",
        ],
      },
      {
        type: "try",
        prompt: "Te piden migrar el cálculo de intereses de COBOL a un servicio Java. Escribe tres pasos concretos antes de apagar el programa COBOL.",
        answer: "Por ejemplo: 1) armar pruebas de caracterización con salidas reales del COBOL (incluyendo redondeos y casos borde); 2) construir el servicio Java y correrlo en paralelo con el COBOL, comparando resultados cuenta por cuenta durante varios ciclos; 3) desviar el tráfico de a poco con una capa al frente, con la posibilidad de volver atrás, y recién apagar el COBOL cuando las diferencias sean cero o estén explicadas y aprobadas.",
      },
      {
        type: "check",
        question: "Un programa COBOL tiene un `IF WS-SUCURSAL = \"0417\"` que aplica otra tasa, sin ningún comentario. Estás migrando la lógica. ¿Qué haces?",
        options: [
          "Lo eliminas: parece un parche viejo de alguna prueba que alguien se olvidó de sacar del código.",
          "Lo investigas con el negocio antes de decidir: puede ser una regla vigente que nadie documentó.",
          "Lo copias tal cual sin preguntar, porque no es tu responsabilidad decidir qué reglas siguen vigentes.",
        ],
        answer: 1,
        explanation: "Las reglas escondidas son la razón por la que las reescrituras fallan. Copiar a ciegas perpetúa algo que quizás ya no aplica y borrarlo puede violar un contrato; hay que entender por qué existe y documentarlo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta. Ya puedes leer y escribir COBOL, armar un batch completo, entender JCL, DB2 y CICS, y trabajar con cuidado en producción. Para seguir, practica con los ejercicios de la ruta y refuerza SQL, testing y APIs: son las habilidades que más se combinan con COBOL en un equipo real.",
      },
    ],
    keyTakeaways: [
      "Reescribir todo de una vez es la opción más riesgosa; la modernización segura avanza por partes.",
      "Exponer la lógica COBOL como API o mensajes deja que las apps nuevas usen el núcleo sin tocarlo.",
      "El patrón estrangulador desvía funcionalidades de a una, con corridas en paralelo y posibilidad de volver atrás.",
      "Para leer código heredado: JCL, copybooks, párrafo principal y reglas escondidas, siempre confirmadas con el negocio.",
    ],
  },
];

export default lessons;
