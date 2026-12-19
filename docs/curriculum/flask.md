# Flask desde cero

**Para quién:** personas que ya programan en Python básico (funciones, diccionarios, clases, `pip` o `uv`) pero nunca construyeron una aplicación web, o usaron Flask copiando ejemplos sin entender qué pasaba. Cada idea propia de Flask y de la web se explica desde cero.  
**Al terminar vas a poder:** crear una app Flask con rutas, plantillas Jinja2 y formularios; organizarla con application factory, blueprints y configuración por entorno; guardar datos con Flask-SQLAlchemy y versionar el esquema con migraciones; implementar login con contraseñas bien guardadas y Flask-Login; construir una API JSON con validación, errores consistentes, paginación y tokens; y llevarla a producción con tests de pytest, CSRF, cabeceras de seguridad y Gunicorn detrás de un proxy.  
**Antes conviene:** Python desde cero (hasta clases y excepciones) y HTTP y diseño de APIs (al menos qué son los métodos y los códigos de estado). Después siguen bien SQL y bases de datos relacionales, PostgreSQL, Testing y Docker.  
**Duración estimada:** 3 horas y 18 minutos (198 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `flask-que-es-flask` Qué es Flask y tu primera app | Al terminar vas a poder explicar qué resuelve Flask y levantar una app con una ruta en modo de desarrollo. | 7 | — |
| 2 | `flask-rutas-y-metodos` Rutas y métodos HTTP | Al terminar vas a poder asociar URLs y métodos a funciones de vista y predecir cuándo Flask responde 404 o 405. | 8 | — |
| 3 | `flask-parametros-y-conversores` Parámetros en la URL y conversores | Al terminar vas a poder capturar partes de la URL con conversores como `int` y `path` y responder 404 cuando el recurso no existe. | 8 | `flask-enrutador-con-conversores` |
| 4 | `flask-leer-la-peticion` Leer la petición: `request` | Al terminar vas a poder leer query strings, formularios, JSON y cabeceras de una petición sin que un dato faltante tumbe tu vista. | 8 | — |
| 5 | `flask-respuestas-y-redirecciones` Responder bien: códigos, JSON y `url_for` | Al terminar vas a poder devolver el código de estado correcto, fijar cabeceras y redirigir con `url_for` sin escribir URLs a mano. | 8 | — |

### Páginas HTML con Jinja2
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `flask-plantillas-jinja2` Plantillas Jinja2 y herencia | Al terminar vas a poder renderizar HTML con `render_template`, recorrer listas y reutilizar un esqueleto con `extends` y `block`. | 8 | — |
| 7 | `flask-filtros-y-autoescape` Filtros y autoescape: tu defensa contra XSS | Al terminar vas a poder transformar valores con filtros y explicar por qué el autoescape te protege y cuándo `|safe` te expone. | 8 | `flask-autoescape-de-plantillas` |
| 8 | `flask-formularios-y-mensajes-flash` Formularios, Post/Redirect/Get y mensajes flash | Al terminar vas a poder procesar un formulario, validar lo que llega y avisar al usuario con un mensaje flash tras redirigir. | 8 | — |

### Organizar una app que crece
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `flask-app-factory` La application factory: `create_app()` | Al terminar vas a poder estructurar un proyecto con `create_app()` y extensiones sin app, evitando imports circulares. | 8 | — |
| 10 | `flask-blueprints` Blueprints: dividir la app por áreas | Al terminar vas a poder repartir rutas en blueprints con prefijo, construir sus URLs con `url_for` y proteger un área completa. | 9 | `flask-registro-de-blueprints-y-url-for` |
| 11 | `flask-configuracion-y-secretos` Configuración por entorno y secretos | Al terminar vas a poder cargar la configuración en capas, leer variables de entorno y mantener `SECRET_KEY` fuera del repositorio. | 8 | — |
| 12 | `flask-contextos-y-hooks` Contextos, `g` y hooks del ciclo de vida | Al terminar vas a poder explicar el contexto de aplicación y de petición, usar `current_app` y `g`, y engancharte antes y después de cada petición. | 9 | — |

### Datos y usuarios
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 13 | `flask-sqlalchemy-modelos` Modelos con Flask-SQLAlchemy | Al terminar vas a poder definir modelos tipados con `Mapped`, conectarlos a la app y crear las tablas. | 8 | — |
| 14 | `flask-consultas-y-transacciones` Consultas, la sesión y transacciones | Al terminar vas a poder consultar con `select`, guardar con `commit`, deshacer con `rollback` y evitar el problema N+1. | 9 | — |
| 15 | `flask-migraciones` Migraciones con Flask-Migrate | Al terminar vas a poder cambiar el esquema de una base con datos reales generando, revisando y aplicando migraciones. | 7 | — |
| 16 | `flask-sesion-y-contrasenas` La sesión firmada y contraseñas con hash | Al terminar vas a poder explicar qué guarda la cookie de sesión de Flask y guardar contraseñas con un hash lento y con sal. | 8 | — |
| 17 | `flask-login` Login y rutas protegidas con Flask-Login | Al terminar vas a poder implementar login, logout y rutas protegidas con Flask-Login sin abrir redirecciones a sitios externos. | 9 | — |

### APIs JSON
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `flask-api-validacion-y-errores` Una API JSON: validar la entrada y responder errores | Al terminar vas a poder validar el cuerpo de una petición, devolver todos los errores en un 422 y hacer que la API nunca responda HTML. | 9 | `flask-validar-cuerpo-json` |
| 19 | `flask-api-paginacion` Paginar listados | Al terminar vas a poder paginar un listado con `page` y `per_page` acotados y elegir entre offset y cursor. | 8 | `flask-paginacion-de-api` |
| 20 | `flask-api-tokens-y-cors` Autenticar una API con tokens y configurar CORS | Al terminar vas a poder proteger una API con tokens Bearer guardados como hash y permitir solo los orígenes que corresponden. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `flask-testing-con-pytest` Probar la app con pytest y el test client | Al terminar vas a poder escribir fixtures con la factory y tests HTTP que cubran respuestas, errores y rutas protegidas. | 9 | — |
| 22 | `flask-seguridad-csrf-y-cabeceras` Seguridad: CSRF, cookies y cabeceras | Al terminar vas a poder activar la protección CSRF, endurecer las cookies y añadir cabeceras de seguridad a cada respuesta. | 9 | — |
| 23 | `flask-despliegue-con-gunicorn` Desplegar con Gunicorn detrás de un proxy | Al terminar vas a poder arrancar la app con Gunicorn, elegir workers, configurar `ProxyFix` y ordenar los pasos de un despliegue. | 9 | — |
| 24 | `flask-errores-comunes` Los errores más comunes (y cómo detectarlos) | Al terminar vas a poder diagnosticar los fallos típicos de una app Flask a partir de su síntoma, antes de que lleguen a producción. | 8 | — |

## Ruta rápida
Si ya hiciste apps pequeñas con Flask en un solo archivo y entiendes rutas, `request` y `render_template`, empieza en `flask-app-factory`: desde ahí la ruta cubre lo que separa un ejemplo de un proyecto de equipo: factory, blueprints, configuración, contextos, base de datos con SQLAlchemy 2.0, autenticación, APIs, testing, seguridad y despliegue. Antes repasa el autoescape en `flask-filtros-y-autoescape`.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `flask-primeros-pasos-y-app-factory` | `flask-que-es-flask` (la factory y la estructura del proyecto, en `flask-app-factory`) |
| `flask-rutas-request-y-response` | `flask-rutas-y-metodos` (conversores, en `flask-parametros-y-conversores`; `request` y subida de archivos, en `flask-leer-la-peticion`; respuestas, cookies y `url_for`, en `flask-respuestas-y-redirecciones`) |
| `flask-plantillas-jinja2-y-autoescape` | `flask-plantillas-jinja2` (filtros, autoescape, `|tojson` y filtros propios, en `flask-filtros-y-autoescape`; mensajes flash, en `flask-formularios-y-mensajes-flash`) |
| `flask-blueprints-y-estructura-de-proyecto` | `flask-blueprints` (imports circulares y extensiones sin app, en `flask-app-factory`) |
| `flask-configuracion-y-entornos` | `flask-configuracion-y-secretos` |
| `flask-sqlalchemy-y-migraciones` | `flask-sqlalchemy-modelos` (consultas, N+1 e `IntegrityError`, en `flask-consultas-y-transacciones`; Alembic, en `flask-migraciones`) |
| `flask-sesiones-y-autenticacion-con-flask-login` | `flask-login` (la cookie de sesión y el hash de contraseñas, en `flask-sesion-y-contrasenas`) |
| `flask-apis-rest-json` | `flask-api-validacion-y-errores` (paginación, en `flask-api-paginacion`; tokens, CORS y límites, en `flask-api-tokens-y-cors`) |
| `flask-contextos-hooks-y-manejo-de-errores` | `flask-contextos-y-hooks` (manejadores de errores, en `flask-api-validacion-y-errores` y `flask-errores-comunes`) |
| `flask-testing-con-pytest-y-test-client` | `flask-testing-con-pytest` |
| `flask-seguridad-y-despliegue-con-gunicorn` | `flask-seguridad-csrf-y-cabeceras` (Gunicorn, workers, `ProxyFix` y contenedores, en `flask-despliegue-con-gunicorn`) |

## Fuera de alcance
- **Vistas asíncronas y ASGI**: se mencionan en `flask-despliegue-con-gunicorn`; para miles de conexiones simultáneas conviene FastAPI (ruta FastAPI de Forja) o Quart.
- **Formularios con Flask-WTF/WTForms en detalle**: se usa Flask-WTF solo para CSRF; la validación se enseña con Python puro para que se entienda el mecanismo.
- **Señales de blinker, sesiones en servidor (Flask-Session) y login con proveedores OIDC**: útiles pero no necesarios para trabajar en un equipo típico; se nombran donde corresponde.
- **SQL y diseño de esquemas**: se asumen nociones básicas; se aprenden en la ruta SQL y bases de datos relacionales.
- **Contenedores y CI/CD**: se cubre lo mínimo para desplegar; el detalle está en las rutas Docker y GitHub Actions.
