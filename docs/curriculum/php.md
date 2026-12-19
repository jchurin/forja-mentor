# PHP desde cero

**Para quién:** personas que nunca usaron PHP (o que recién empiezan a programar) y quieren construir el backend de sitios y APIs, o sumarse a un equipo que mantiene una aplicación PHP, con o sin framework.  
**Al terminar vas a poder:**
- escribir PHP moderno con tipos estrictos, arrays, funciones, closures, clases, interfaces, enums y excepciones;
- organizar un proyecto con namespaces y Composer, y leer o escribir datos de forma segura con PDO, consultas preparadas y transacciones;
- atender peticiones HTTP, manejar formularios, sesiones y cookies sin abrir agujeros de XSS, CSRF ni robo de sesión;
- testear con PHPUnit, sumar análisis estático y configurar OPcache para producción;
- desplegar una app PHP (PHP-FPM o modo worker) y reconocer los errores más comunes de principiante.

**Antes conviene:** Fundamentos de programación (recomendado, no obligatorio). Para las lecciones de bases de datos ayuda la ruta de SQL y bases de datos relacionales.  
**Duración estimada:** 3 horas y 13 minutos (193 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `php-que-es-y-como-se-ejecuta` Qué es PHP y cómo responde a una visita | Al terminar vas a poder explicar qué hace PHP cuando alguien abre una página, por qué cada petición empieza de cero y levantar tu primera página con el servidor integrado. | 7 | — |
| 2 | `php-variables-strings-y-terminal` Variables, texto y tu primer script | Al terminar vas a poder escribir un script de terminal que lea un dato, lo convierta en número y muestre un resultado con formato. | 7 | — |
| 3 | `php-arrays-listas-y-mapas` Arrays: listas y mapas | Al terminar vas a poder guardar datos en listas y mapas, leer claves que pueden faltar con `??` y evitar las trampas de las claves. | 8 | — |
| 4 | `php-decisiones-y-bucles` Decisiones y bucles | Al terminar vas a poder tomar decisiones con `if` y `match`, comparar con `===` y recorrer datos con `foreach` y `while`. | 8 | — |

### Funciones y datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `php-funciones-parametros-y-retorno` Funciones: parámetros y retorno | Al terminar vas a poder escribir funciones con valores por defecto, argumentos nombrados y variádicos, y predecir qué cambios se ven fuera de ellas. | 8 | — |
| 6 | `php-tipos-y-strict-types` Tipos y strict_types | Al terminar vas a poder declarar tipos en funciones, decidir dónde va `declare(strict_types=1)` y manejar valores que pueden ser `null`. | 8 | — |
| 7 | `php-closures-y-arrow-functions` Funciones como valores: closures y arrow functions | Al terminar vas a poder pasar funciones como argumento, capturar variables con `use` o `fn` y crear callables con `strlen(...)`. | 8 | — |
| 8 | `php-funciones-de-arrays` Transformar arrays: filter, map, reduce y ordenar | Al terminar vas a poder filtrar, transformar, agrupar y ordenar arrays sin bucles manuales y sin las trampas de `sort`. | 8 | `php-suma-promedio-maximo` |
| 9 | `php-strings-unicode-y-regex` Texto de verdad: Unicode y expresiones regulares | Al terminar vas a poder contar y transformar texto con tildes y eñes, buscar patrones con `preg_*` y validar números que llegan como texto. | 9 | `php-suma-promedio-maximo`, `php-frecuencia-de-palabras`, `php-agrupar-ventas-csv` |
| 10 | `php-generadores-y-archivos-grandes` Generadores: archivos grandes con poca memoria | Al terminar vas a poder procesar un archivo enorme línea por línea con un generador sin superar `memory_limit`. | 7 | — |

### Objetos y proyectos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `php-clases-y-objetos` Clases y objetos | Al terminar vas a poder escribir una clase con promoción de constructor, propiedades `readonly` y visibilidad asimétrica, y crear objetos de valor inmutables. | 9 | — |
| 12 | `php-interfaces-traits-y-composicion` Interfaces, traits y composición | Al terminar vas a poder definir un contrato con una interfaz, inyectar dependencias por constructor y decidir entre interfaz, clase abstracta y trait. | 8 | — |
| 13 | `php-enums-estados-con-tipos` Enums: estados con tipos | Al terminar vas a poder modelar estados con un enum respaldado, convertirlo desde texto con `from`/`tryFrom` y validar transiciones con `match`. | 8 | `php-maquina-de-estados-con-enum` |
| 14 | `php-errores-y-excepciones` Errores y excepciones | Al terminar vas a poder distinguir `Error` de `Exception`, crear excepciones propias, encadenar la causa y no esconder bugs con `catch` vacíos. | 8 | — |
| 15 | `php-composer-namespaces-y-autoloading` Composer, namespaces y autoloading | Al terminar vas a poder crear un proyecto con Composer, organizar clases con PSR-4 y explicar para qué sirve `composer.lock`. | 8 | — |

### La web y los datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `php-peticiones-y-respuestas-http` Peticiones y respuestas HTTP | Al terminar vas a poder leer datos de una petición, validarlos y responder HTML o JSON con el código de estado correcto desde un front controller. | 8 | — |
| 17 | `php-pdo-conectar-y-consultar` Bases de datos con PDO y consultas preparadas | Al terminar vas a poder conectarte a una base con PDO bien configurado y consultar datos del usuario sin inyección SQL. | 8 | — |
| 18 | `php-transacciones-con-pdo` Transacciones: todo o nada | Al terminar vas a poder agrupar escrituras en una transacción, deshacerla ante errores y evitar condiciones de carrera. | 8 | `php-almacen-con-transacciones` |
| 19 | `php-sesiones-y-cookies` Sesiones y cookies | Al terminar vas a poder recordar a un usuario entre peticiones con sesiones y cookies seguras, y prevenir la fijación de sesión. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `php-seguridad-xss-y-csrf` Seguridad web: XSS y CSRF | Al terminar vas a poder escapar la salida según el contexto y proteger formularios con tokens CSRF. | 8 | — |
| 21 | `php-contrasenas-y-configuracion-segura` Contraseñas, secretos y configuración segura | Al terminar vas a poder guardar contraseñas con `password_hash`, generar tokens seguros y endurecer la configuración de una app PHP. | 8 | — |
| 22 | `php-testing-con-phpunit` Tests con PHPUnit y análisis estático | Al terminar vas a poder escribir tests con PHPUnit (data providers y dobles de prueba) y sumar PHPStan para atrapar errores sin ejecutar el código. | 9 | — |
| 23 | `php-rendimiento-opcache-y-perfilado` Rendimiento: OPcache, JIT y medir primero | Al terminar vas a poder configurar OPcache para producción, decidir si el JIT te sirve y encontrar con un perfilador dónde se va el tiempo. | 8 | — |
| 24 | `php-despliegue-y-errores-comunes` Del código a producción | Al terminar vas a poder armar el pipeline y el despliegue de una app PHP y evitar los errores más comunes en producción. | 9 | — |

## Ruta rápida
Si ya programas en otro lenguaje (o escribiste PHP antiguo), empieza en `php-tipos-y-strict-types`: desde ahí aparece el PHP moderno (tipos estrictos, closures, objetos inmutables, enums, Composer) y las prácticas de seguridad y producción que se esperan hoy en un equipo.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `php-ciclo-de-vida-de-una-peticion` | Lecciones 1 y 24 (el modo worker y FPM, en el despliegue) → redirige a `php-que-es-y-como-se-ejecuta` |
| `php-tipos-y-strict-types` | Se mantiene el slug (mismo tema, reescrita); las comparaciones y `match` pasaron a la lección 4 |
| `php-arrays-y-funciones-de-arrays` | Lecciones 3 y 8 → redirige a `php-arrays-listas-y-mapas` |
| `php-funciones-closures-y-callables` | Lecciones 5 y 7 → redirige a `php-funciones-parametros-y-retorno` |
| `php-poo-moderna-interfaces-traits-enums` | Lecciones 11, 12 y 13 → redirige a `php-clases-y-objetos` |
| `php-errores-y-excepciones` | Se mantiene el slug (mismo tema, reescrita) |
| `php-composer-autoloading-y-psr` | `php-composer-namespaces-y-autoloading` |
| `php-pdo-y-consultas-preparadas` | Lecciones 17 y 18 → redirige a `php-pdo-conectar-y-consultar` |
| `php-sesiones-y-cookies` | Se mantiene el slug (mismo tema, reescrita) |
| `php-rendimiento-opcache-y-jit` | Lecciones 23 y 10 (generadores) → redirige a `php-rendimiento-opcache-y-perfilado` |
| `php-seguridad-web-xss-sqli-csrf` | Lecciones 20 y 21 (la inyección SQL, en la 17) → redirige a `php-seguridad-xss-y-csrf` |
| `php-testing-con-phpunit` | Se mantiene el slug (mismo tema, reescrita); el pipeline de CI pasó a la lección 24 |

## Fuera de alcance
- Frameworks: Laravel tiene su propia ruta en Forja; Symfony se nombra como alternativa. Esta ruta enseña el PHP que hay debajo de ambos.
- Detalles finos de cada versión (preloading a mano, `Closure::bind`, tipos DNF, property hooks complejos): se nombran o se dejan fuera; no hacen falta para trabajar en un equipo.
- ORMs (Eloquent, Doctrine): se mencionan como capas sobre PDO.
- PHP asíncrono (Fibers, Swoole, ReactPHP): el modo worker se explica en el despliegue, sin profundizar.
- Diseño de SQL e índices: ruta de SQL y bases de datos relacionales.
- Publicar paquetes propios en Packagist.
