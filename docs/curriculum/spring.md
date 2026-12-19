# Spring Boot desde cero

**Para quién:** personas que ya escriben Java básico (clases, interfaces, colecciones, excepciones) pero nunca usaron Spring, y quieren construir el backend de una app o sumarse a un equipo que mantiene servicios Spring Boot.  
**Al terminar vas a poder:** crear una API REST con Spring Boot 4 que valida entradas, responde errores consistentes y llama a otras APIs con timeouts; guardar y consultar datos con Spring Data JPA, migraciones de Flyway y transacciones correctas (incluidas las trampas de los proxies); proteger la API con Spring Security y JWT sin caer en IDOR; probar cada capa con tests unitarios, slices y Testcontainers; y llevar el servicio a producción con Actuator, métricas, una imagen de contenedor y un ojo entrenado para los errores más comunes.  
**Antes conviene:** Java desde cero (al menos hasta excepciones y Maven/Gradle). HTTP y diseño de APIs y SQL y bases de datos relacionales ayudan, pero la ruta explica lo necesario.  
**Duración estimada:** 3 horas y 7 minutos (187 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `spring-que-es-y-tu-primera-app` Qué es Spring Boot y tu primera app | Al terminar vas a poder explicar qué hace Spring Boot por ti, crear un proyecto nuevo y levantar una app que responde en `http://localhost:8080`. | 7 | — |
| 2 | `spring-inyeccion-de-dependencias` Inyección de dependencias: que otro arme tus objetos | Al terminar vas a poder reescribir una clase que usa `new` para sus dependencias de modo que las reciba por el constructor, y explicar por qué así se prueba mejor. | 7 | — |
| 3 | `spring-beans-y-estereotipos` Beans: qué objetos crea Spring y cómo los elige | Al terminar vas a poder registrar tus clases como beans, elegir entre varios candidatos con `@Primary` o `@Qualifier` y leer los errores de arranque más comunes. | 8 | `spring-contenedor-di` |
| 4 | `spring-scopes-y-ciclo-de-vida` Un solo objeto para todos: scopes y ciclo de vida | Al terminar vas a poder detectar estado compartido peligroso en un bean singleton y usar `@PostConstruct` y `@PreDestroy` para preparar y liberar recursos. | 7 | — |
| 5 | `spring-starters-y-autoconfiguracion` Starters y autoconfiguración: la magia explicada | Al terminar vas a poder elegir los starters de un proyecto, explicar por qué agregar una dependencia «activa» funciones y reemplazar o ajustar algo autoconfigurado. | 8 | — |

### Tu primera API REST
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `spring-controladores-y-rutas` Controladores y rutas: leer lo que pide el cliente | Al terminar vas a poder escribir endpoints de lectura que reciben datos por la ruta y por la query string, y predecir qué método atiende cada petición. | 8 | `spring-router-path-variables` |
| 7 | `spring-crear-recursos-dtos-y-codigos` Crear y borrar: cuerpos JSON, DTOs y códigos de estado | Al terminar vas a poder escribir endpoints que crean y borran recursos con los códigos HTTP correctos, usando records como DTOs de entrada y salida. | 8 | — |
| 8 | `spring-validacion-de-entradas` Validar lo que entra con Bean Validation | Al terminar vas a poder agregar reglas de validación a un DTO, activarlas con `@Valid` y distinguir una regla de formato de una regla de negocio. | 7 | `spring-validacion-de-dto` |
| 9 | `spring-errores-con-problemdetail` Errores claros y seguros con ProblemDetail | Al terminar vas a poder convertir excepciones de tu app en respuestas HTTP consistentes con `@RestControllerAdvice` y `ProblemDetail`, sin mostrar detalles internos. | 7 | — |
| 10 | `spring-consumir-apis-con-restclient` Llamar a otras APIs con RestClient | Al terminar vas a poder llamar a una API externa con `RestClient`, configurar timeouts y convertir sus errores en excepciones de tu app. | 7 | — |

### Configuración
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `spring-configuracion-y-propiedades` Configuración: application.yml y propiedades tipadas | Al terminar vas a poder mover valores del código a `application.yml`, sobrescribirlos con variables de entorno y leerlos con un record `@ConfigurationProperties` validado. | 8 | — |
| 12 | `spring-perfiles-y-secretos` Perfiles por entorno y secretos fuera del código | Al terminar vas a poder activar un perfil por entorno, escribir un `application.yml` con secciones por perfil y llevar los secretos a variables de entorno. | 7 | — |

### Datos con JPA
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 13 | `spring-jpa-entidades` Guardar datos con JPA: tus clases como tablas | Al terminar vas a poder escribir una entidad JPA con id, relación y enum bien mapeados, y explicar por qué una relación debe cargarse de forma perezosa. | 8 | — |
| 14 | `spring-repositorios-y-consultas` Repositorios de Spring Data: consultas sin SQL repetitivo | Al terminar vas a poder declarar un repositorio, escribir consultas derivadas y con `@Query`, y paginar resultados de forma segura. | 8 | — |
| 15 | `spring-migraciones-con-flyway` Migraciones con Flyway: cambiar la base sin miedo | Al terminar vas a poder crear y versionar el esquema de la base con scripts de Flyway y planificar un cambio de columna sin romper la versión que está en producción. | 7 | — |
| 16 | `spring-transacciones` Transacciones: todo o nada con @Transactional | Al terminar vas a poder delimitar un caso de uso con `@Transactional` y predecir si una excepción provoca rollback o commit. | 8 | `spring-rollback-transaccional` |
| 17 | `spring-proxies-y-propagacion` Proxies: por qué a veces @Transactional no hace nada | Al terminar vas a poder explicar qué es el proxy de un bean, detectar una llamada que se salta `@Transactional` y elegir entre `REQUIRED` y `REQUIRES_NEW`. | 8 | — |

### Seguridad
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `spring-security-filtros-y-reglas` Spring Security: quién eres y qué puedes hacer | Al terminar vas a poder configurar un `SecurityFilterChain` con rutas públicas, autenticadas y de administrador, y distinguir un 401 de un 403. | 8 | — |
| 19 | `spring-security-jwt-y-csrf` Proteger la API con JWT y entender CSRF | Al terminar vas a poder configurar tu API como resource server que valida JWT, verificar que cada recurso pertenece a quien lo pide y decidir si necesitas protección CSRF. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `spring-testing-unitarios-y-slices` Tests rápidos: unitarios y slices con @WebMvcTest | Al terminar vas a poder escribir un test unitario de un servicio sin Spring y un test `@WebMvcTest` que verifica códigos de estado y JSON de un controlador. | 8 | — |
| 21 | `spring-testing-integracion-testcontainers` Tests con base real: Testcontainers y @SpringBootTest | Al terminar vas a poder escribir un test `@DataJpaTest` contra una base real con Testcontainers y decidir qué flujos merecen un `@SpringBootTest`. | 8 | — |
| 22 | `spring-rendimiento-n-mas-1-y-conexiones` Rendimiento: N+1, conexiones e hilos virtuales | Al terminar vas a poder detectar consultas N+1 y corregirlas con `JOIN FETCH` o proyecciones, y explicar por qué el pool de conexiones suele ser el límite real. | 9 | — |
| 23 | `spring-actuator-y-observabilidad` Actuator y observabilidad: saber qué pasa en producción | Al terminar vas a poder configurar Actuator con health checks seguros, exponer métricas para Prometheus y explicar qué aporta cada señal: logs, métricas y trazas. | 8 | `spring-application-yml-perfiles` |
| 24 | `spring-despliegue-y-errores-comunes` Desplegar Spring Boot y los errores más comunes | Al terminar vas a poder construir una imagen de contenedor para una app Spring Boot, prepararla para producción y reconocer los errores más comunes antes de que lleguen ahí. | 9 | — |

## Ruta rápida
Si ya hiciste APIs con Spring Boot y conoces beans, controladores y JPA, empieza en `spring-transacciones` (lección 16): desde ahí vienen las reglas de rollback, los proxies y la propagación, la seguridad, el testing y producción, que es donde más se equivocan los equipos. Antes, repasa `spring-starters-y-autoconfiguracion` para ver los cambios de Spring Boot 4 (starters modulares como `spring-boot-starter-webmvc` y starters de test por módulo).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `spring-ioc-e-inyeccion-de-dependencias` | Lecciones 2 y 3 (inyección por constructor; beans, `@Bean`, `@Primary`/`@Qualifier`, errores de arranque) → redirige a `spring-inyeccion-de-dependencias` |
| `spring-beans-scopes-y-ciclo-de-vida` | Lección 4 (scopes, ciclo de vida); los proxies, en la 17 → redirige a `spring-scopes-y-ciclo-de-vida` |
| `spring-boot-autoconfiguracion-y-starters` | Lecciones 1 (Initializr, servidor embebido) y 5 (starters, condiciones, `--debug`) → redirige a `spring-starters-y-autoconfiguracion` |
| `spring-configuracion-y-perfiles` | Lecciones 11 (precedencia, `@ConfigurationProperties`) y 12 (perfiles, secretos) → redirige a `spring-configuracion-y-propiedades` |
| `spring-controladores-rest` | Lecciones 6 (rutas, `@PathVariable`, `@RequestParam`), 7 (DTOs, códigos de estado), 10 (`RestClient`) y 14 (paginación) → redirige a `spring-controladores-y-rutas` |
| `spring-validacion-y-manejo-de-errores` | Lecciones 8 (Bean Validation) y 9 (`@RestControllerAdvice`, `ProblemDetail`) → redirige a `spring-validacion-de-entradas` |
| `spring-data-jpa-y-transacciones` | Lecciones 13 (entidades), 14 (repositorios), 15 (Flyway) y 16 (`@Transactional`) → redirige a `spring-jpa-entidades` |
| `spring-security-jwt-oauth2-y-csrf` | Lecciones 18 (filtros, reglas, 401/403, contraseñas) y 19 (JWT, `@PreAuthorize`, IDOR, CSRF, CORS) → redirige a `spring-security-jwt-y-csrf` |
| `spring-rendimiento-jpa-proxies-y-propagacion` | Lecciones 17 (proxies, auto-invocación, propagación, `TransactionTemplate`) y 22 (N+1, open-in-view, pool, hilos virtuales, caché) → redirige a `spring-rendimiento-n-mas-1-y-conexiones` |
| `spring-testing-slices-y-testcontainers` | Lecciones 20 (unitarios, `@WebMvcTest`, `@MockitoBean`) y 21 (Testcontainers, `@SpringBootTest`, caché de contextos) → redirige a `spring-testing-unitarios-y-slices` |
| `spring-actuator-observabilidad-y-despliegue` | Lecciones 23 (Actuator, probes, Micrometer, trazas, logs) y 24 (imagen en capas, buildpacks, apagado ordenado, errores comunes) → redirige a `spring-actuator-y-observabilidad` |

## Fuera de alcance
- **Programación reactiva (WebFlux, Reactor):** con hilos virtuales, Spring MVC cubre la mayoría de las APIs con código más simple; se menciona en la lección de rendimiento.
- **OAuth2 como cliente (`oauth2Login`) y Spring Authorization Server:** la ruta se queda con la API como resource server, el caso más común; el panorama de autenticación está en la ruta de Seguridad.
- **Spring Cloud (gateway, config server, descubrimiento de servicios), Spring Batch, Spring Integration y mensajería (Kafka, RabbitMQ):** son ecosistemas propios; las colas y eventos se ven en Diseño de sistemas.
- **Detalles de JPA avanzado** (herencia de entidades, `NESTED`, bloqueo pesimista, consultas Criteria): se nombran los conceptos clave sin lección propia.
- **GraalVM Native Image y CDS:** útiles para arranques muy rápidos, pero de nicho; la ruta despliega una imagen JVM en capas.
- **Versionado de API de Spring Framework 7 y clientes HTTP declarativos (`@HttpExchange`):** se mencionan; la ruta usa versión en la ruta (`/api/v1`) y `RestClient`.
- **Kotlin con Spring y plantillas del lado del servidor (Thymeleaf):** la ruta es Java y APIs JSON. Docker y Kubernetes en profundidad están en sus propias rutas.
