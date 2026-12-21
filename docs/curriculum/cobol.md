# COBOL desde cero

**Para quién:** alguien que ya programa un poco (o hizo Fundamentos de programación) y nunca vio COBOL ni un
mainframe. Es la ruta principal del plan de carrera «Desarrollador/a Mainframe (COBOL)».  
**Al terminar vas a poder:**
- Leer y escribir programas COBOL en formato libre y en el formato fijo por columnas que vas a encontrar en el trabajo.
- Describir datos con niveles y PIC, elegir entre `DISPLAY`, `COMP` y `COMP-3` y calcular dinero sin errores de redondeo.
- Escribir un batch completo: leer archivos con `FILE STATUS`, validar, ordenar, cortar por control y reportar.
- Leer el JCL que corre tu programa, el SQL embebido de DB2 y una transacción CICS pseudoconversacional.
- Probar, versionar, depurar (abends S0C7, S0C4) y modernizar código COBOL sin romper lo que funciona.

**Antes conviene:** Fundamentos de programación. Para DB2 ayuda la ruta de SQL.  
**Duración estimada:** 178 minutos.

Los ejercicios COBOL se compilan con GnuCOBOL 3 en formato libre (`cobc -x -free -o main main.cob`), leen con
`ACCEPT` y escriben con `DISPLAY`. Las lecciones muestran primero formato libre (lo que se escribe en Forja) y
explican el formato fijo con columnas, porque es el que se lee en un mainframe.

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `cobol-por-que-sigue-vivo` Por qué COBOL sigue vivo | Explicar dónde corre COBOL, qué es un mainframe y la diferencia entre batch y online. | 7 | — |
| 2 | `cobol-tu-primer-programa` Tu primer programa: las cuatro DIVISION | Escribir, compilar con `cobc -x -free` y correr un programa con párrafos. | 8 | — |
| 3 | `cobol-formato-fijo-y-columnas` El formato fijo: leer código por columnas | Leer un programa en formato fijo (columnas 1–6, 7, área A y área B). | 7 | — |

### Datos con forma
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 4 | `cobol-niveles-y-pic` Niveles y PIC: describir un registro | Declarar registros con niveles 01–49 y 77, PIC `X`, `9`, `A` y `VALUE`. | 8 | — |
| 5 | `cobol-signo-decimales-y-campos-editados` Signo, decimales y campos editados | Usar `S` y `V` para guardar y `Z`, `$`, coma y `-` para mostrar. | 8 | — |
| 6 | `cobol-usage-comp-3-y-redefines` Cómo se guarda un número: DISPLAY, COMP, COMP-3 y REDEFINES | Elegir el `USAGE` de un campo, calcular sus bytes y leer un `REDEFINES`. | 8 | `cobol-decodificar-comp-3` |
| 7 | `cobol-tablas-con-occurs` Tablas con OCCURS e INITIALIZE | Declarar y recorrer tablas con subíndices sin salirte de los límites. | 7 | — |
| 8 | `cobol-move-truncado-y-alineacion` MOVE: alineación, truncado y referencias por posición | Predecir el resultado de un `MOVE` entre campos de distinto tamaño. | 7 | — |

### La lógica del programa
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `cobol-aritmetica-compute-y-rounded` Aritmética: COMPUTE, ROUNDED y ON SIZE ERROR | Calcular montos con redondeo explícito y detectar desbordes. | 8 | `cobol-totales-con-redondeo` |
| 10 | `cobol-if-evaluate-y-niveles-88` Decisiones: IF, EVALUATE y niveles 88 | Escribir decisiones legibles con `EVALUATE` y condiciones con nombre. | 7 | — |
| 11 | `cobol-perform-y-bucles` PERFORM: párrafos, bucles y THRU | Estructurar un programa en párrafos y escribir bucles `UNTIL` y `VARYING`. | 8 | — |

### Trabajar con texto
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `cobol-string-unstring-y-numval` Armar y desarmar texto: STRING, UNSTRING y NUMVAL | Partir un registro delimitado y armar una línea de salida. | 8 | — |
| 13 | `cobol-inspect-y-funciones-de-texto` INSPECT y funciones de texto | Contar, reemplazar y normalizar texto, y validar entradas. | 7 | `cobol-validar-registros-de-clientes` |

### Archivos y batch
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 14 | `cobol-archivos-secuenciales-y-file-status` Archivos secuenciales y FILE STATUS | Leer un archivo hasta el fin con el patrón de lectura anticipada y revisar cada operación. | 9 | — |
| 15 | `cobol-archivos-indexados-vsam` Archivos indexados: la idea de VSAM KSDS | Leer, grabar y actualizar por clave y manejar «clave no encontrada». | 7 | — |
| 16 | `cobol-sort-y-merge` SORT y MERGE | Ordenar y mezclar archivos desde COBOL y reconocer el SORT del JCL. | 7 | — |
| 17 | `cobol-reportes-con-corte-de-control` Reportes con corte de control | Escribir un reporte con subtotales por grupo y total general. | 8 | `cobol-reporte-con-corte-de-control` |

### Programas que cooperan
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `cobol-subprogramas-y-copybooks` Subprogramas y copybooks | Llamar a un subprograma con `CALL ... USING` y compartir layouts con `COPY`. | 9 | `cobol-partir-registro-con-copybook` |

### El ecosistema mainframe
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 19 | `cobol-jcl-y-datasets` JCL y datasets: cómo se corre un batch | Leer un JCL con JOB, EXEC y DD y conectarlo con el `SELECT` del programa. | 8 | — |
| 20 | `cobol-db2-sql-embebido` DB2: SQL embebido, cursores y SQLCODE | Leer `EXEC SQL`, recorrer un cursor y manejar `SQLCODE`. | 8 | `cobol-db2-resumen-por-sucursal` |
| 21 | `cobol-cics-transacciones-online` CICS: transacciones online y pseudoconversación | Explicar cómo una transacción CICS atiende a miles de usuarios sin quedarse esperando. | 7 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 22 | `cobol-testing-y-control-de-versiones` Testing y control de versiones | Probar un programa con datos de entrada y salida esperada y trabajarlo con Git. | 7 | — |
| 23 | `cobol-abends-depuracion-y-rendimiento` Abends, depuración y rendimiento | Leer un abend S0C7 o S0C4, encontrar la causa y evitar los cuellos de botella típicos. | 8 | — |
| 24 | `cobol-modernizacion-sin-romper-nada` Modernizar sin romper nada | Exponer lógica COBOL como API, convivir con Java y migrar por partes. | 8 | — |

## Ruta rápida
Si ya leíste COBOL y conoces niveles, PIC y `PERFORM`, empieza por `cobol-archivos-secuenciales-y-file-status`:
desde ahí está lo que exige un batch real (archivos, `SORT`, cortes de control, subprogramas, JCL, DB2, CICS y
producción). Si vienes de otro lenguaje pero nunca viste COBOL, empieza por el principio: los datos funcionan
distinto que en casi cualquier otro lenguaje.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| — (ruta nueva) | — |

## Fuera de alcance
- Administración de z/OS, IMS y programación en Assembler: son especialidades propias.
- Pantallas BMS al detalle y programación CICS avanzada (colas TS/TD, canales y contenedores): se presentan solo
  los conceptos para leer una transacción.
- Herramientas comerciales concretas de cada empresa (depuradores, analizadores de dumps, gestores de cambios):
  cambian según el lugar; la ruta enseña lo que tienen en común.
- SQL a fondo: está en la ruta de SQL de Forja.

## Fuentes y decisiones
- GnuCOBOL: la versión estable más reciente es la 3.2 (publicada en julio de 2023); el validador local se probó con
  3.1.2 y el código usa solo lo que existe en ambas.
- IBM Enterprise COBOL for z/OS 6.5 está disponible desde junio de 2025.
- No se dan cifras de cuántas líneas de COBOL existen ni de qué porcentaje de transacciones procesa: las que
  circulan vienen de estimaciones viejas o sin método público.
- Herramientas de modernización mencionadas: z/OS Connect (APIs REST sobre programas CICS e IMS y datos de DB2), Zowe
  (proyecto abierto de la Open Mainframe Project), cobol-check (pruebas unitarias, también de la Open Mainframe
  Project) y asistentes con IA como IBM watsonx Code Assistant for Z, mencionados como categoría.
