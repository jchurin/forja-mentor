# Seguridad de aplicaciones desde cero

**Para quién:** personas que ya programan algo (un backend chico, una app web) y nunca estudiaron seguridad. No hace falta saber nada de ataques ni de criptografía.  
**Al terminar vas a poder:** reconocer en tu propio código las vulnerabilidades más comunes (inyección, XSS, control de acceso roto, CSRF, SSRF) y corregirlas; guardar contraseñas y manejar sesiones o tokens de forma segura; proteger secretos, dependencias, configuración y logs de una app en producción; sumar pruebas de seguridad a tu pipeline y hacer un modelado de amenazas ligero antes de construir una funcionalidad.  
**Antes conviene:** Fundamentos de programación y HTTP y APIs. Ayuda haber hecho un backend pequeño (Node.js, Python o el que uses).  
**Duración estimada:** 2 horas 51 minutos (171 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `seguridad-por-que-importa` Por qué la seguridad es tu problema | Al terminar vas a poder explicar qué es una vulnerabilidad, quién ataca apps comunes y qué protege la seguridad (confidencialidad, integridad y disponibilidad). | 7 | — |
| 2 | `seguridad-nunca-confies-en-la-entrada` Nunca confíes en lo que llega de afuera | Al terminar vas a poder validar en el servidor los datos de una petición con un esquema y decidir qué datos nunca deben venir del cliente. | 8 | — |
| 3 | `seguridad-owasp-top-10` El mapa: OWASP Top 10 | Al terminar vas a poder ubicar un problema de seguridad dentro de las categorías del OWASP Top 10:2025 y saber en qué lección de esta ruta se trata. | 7 | — |

### Cuando los datos se vuelven órdenes
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 4 | `seguridad-inyeccion-sql` Inyección SQL y consultas parametrizadas | Al terminar vas a poder detectar una consulta vulnerable a inyección SQL y reescribirla con parámetros. | 8 | — |
| 5 | `seguridad-xss` XSS: cuando tu página ejecuta código ajeno | Al terminar vas a poder explicar cómo un comentario puede ejecutar código en el navegador de otra persona y mostrar texto del usuario sin ese riesgo. | 8 | — |
| 6 | `seguridad-comandos-y-rutas-de-archivos` Comandos del sistema y rutas de archivos | Al terminar vas a poder ejecutar un programa externo sin pasar por la shell y aceptar nombres de archivo sin permitir que se salgan de su carpeta. | 8 | — |

### Quién eres: autenticación
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 7 | `seguridad-guardar-contrasenas` Cómo guardar contraseñas | Al terminar vas a poder explicar por qué una contraseña se guarda como hash lento con sal y usar Argon2id para registrar y verificar usuarios. | 8 | — |
| 8 | `seguridad-contrasenas-fuertes-y-limite-de-intentos` Contraseñas fuertes y límite de intentos | Al terminar vas a poder definir una política de contraseñas moderna y frenar ataques de fuerza bruta con límites de intentos y mensajes genéricos. | 8 | — |
| 9 | `seguridad-mfa-y-passkeys` Verificación en dos pasos y passkeys | Al terminar vas a poder elegir entre SMS, app de códigos, llave física y passkeys según el riesgo, y explicar por qué una passkey resiste el phishing. | 8 | — |
| 10 | `seguridad-sesiones-y-cookies` Sesiones y cookies seguras | Al terminar vas a poder configurar una cookie de sesión con `HttpOnly`, `Secure` y `SameSite`, y regenerar e invalidar la sesión en el momento correcto. | 8 | — |
| 11 | `seguridad-jwt-sin-sustos` Tokens JWT sin sustos | Al terminar vas a poder decidir entre sesiones y JWT para un caso concreto y verificar un JWT fijando algoritmo, emisor, audiencia y vencimiento. | 8 | — |

### Qué puedes hacer: autorización y peticiones ajenas
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `seguridad-control-de-acceso` Control de acceso: el error número uno | Al terminar vas a poder encontrar un IDOR en una ruta y corregirlo verificando en el servidor que el recurso pertenece a quien lo pide. | 8 | — |
| 13 | `seguridad-csrf` CSRF: peticiones que el usuario no quiso hacer | Al terminar vas a poder explicar cómo otro sitio puede usar la sesión de tu usuario y protegerte con `SameSite`, verificación de origen y tokens. | 8 | — |
| 14 | `seguridad-ssrf` SSRF: cuando tu servidor descarga lo que le piden | Al terminar vas a poder detectar una funcionalidad expuesta a SSRF y limitarla con una lista de destinos permitidos. | 7 | — |

### Proteger los datos en el camino
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `seguridad-https-y-cifrado` HTTPS y cifrado sin inventar nada | Al terminar vas a poder explicar qué protege HTTPS, cuándo cifrar datos guardados y por qué nunca conviene inventar tu propia criptografía. | 7 | — |
| 16 | `seguridad-cabeceras-csp-y-cors` Cabeceras de seguridad, CSP y CORS | Al terminar vas a poder activar las cabeceras de seguridad básicas, leer una política CSP simple y configurar CORS sin abrir tu API a cualquiera. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `seguridad-secretos` Secretos fuera del código | Al terminar vas a poder guardar claves y contraseñas fuera del repositorio, cargarlas de forma segura y actuar bien si una se filtra. | 8 | — |
| 18 | `seguridad-dependencias-y-cadena-de-suministro` Dependencias y cadena de suministro | Al terminar vas a poder auditar y actualizar las dependencias de un proyecto y evaluar si conviene sumar un paquete nuevo. | 8 | — |
| 19 | `seguridad-configuracion-y-errores` Configuración segura y errores que no hablan de más | Al terminar vas a poder revisar la configuración de producción de una app y manejar errores sin revelar detalles internos y fallando de forma cerrada. | 7 | — |
| 20 | `seguridad-logs-y-alertas` Logs y alertas de seguridad | Al terminar vas a poder decidir qué eventos de seguridad registrar, qué datos nunca deben ir a un log y qué alertas configurar. | 7 | — |
| 21 | `seguridad-pruebas-de-seguridad` Pruebas de seguridad en tu pipeline | Al terminar vas a poder escribir un test que verifique un permiso y elegir qué análisis automáticos (SAST, dependencias, secretos, DAST) sumar a tu CI. | 8 | — |
| 22 | `seguridad-modelado-de-amenazas-y-defensa-en-profundidad` Pensar como atacante: modelado de amenazas | Al terminar vas a poder hacer un modelado de amenazas ligero de una funcionalidad nueva y proponer varias capas de defensa independientes. | 8 | — |

## Ruta rápida
Si ya programas backends y conoces la inyección SQL y el hash de contraseñas, empieza en `seguridad-sesiones-y-cookies`: desde ahí se ven los errores que más se repiten en equipos con experiencia (sesiones, tokens, control de acceso, CSRF, SSRF) y todo lo de producción.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `owasp-top-10-explicado` | `seguridad-owasp-top-10` (mapa) y repartida en las lecciones 4–6, 12–16 y 18–20 |
| `autenticacion-y-sesiones-seguras` | `seguridad-sesiones-y-cookies`, con contraseñas en 7–8, MFA y passkeys en 9 y JWT en 11 |
| `secretos-dependencias-y-defensa-en-profundidad` | `seguridad-secretos`, con dependencias en 18 y defensa en profundidad en 22 |

## Fuera de alcance
- **Pentesting ofensivo y explotación**: la ruta enseña a reconocer y corregir vulnerabilidades en tu código, no a atacar sistemas ajenos.
- **Seguridad de infraestructura y nube** (redes, IAM, contenedores): se ve en las rutas de AWS, Docker, Kubernetes y Terraform.
- **Seguridad de apps con LLMs** (inyección de prompts, fugas de datos por el modelo): en la ruta Evals, seguridad y LLMOps.
- **Cumplimiento normativo** (leyes de protección de datos, PCI DSS, ISO 27001): depende de cada país y empresa; aquí solo se menciona cuando cambia una decisión técnica.
- **Criptografía por dentro**: se explica qué usar y por qué, no cómo funcionan los algoritmos.
- **OAuth 2.0 y OpenID Connect en detalle** (iniciar sesión con Google, por ejemplo): se mencionan en la lección de JWT; el flujo completo se ve en HTTP y APIs.
