# Django desde cero

**Para quién:** personas que ya escriben Python básico (funciones, clases, diccionarios, entornos virtuales) y saben qué es una página web y una base de datos, pero nunca usaron Django, o lo usaron copiando tutoriales sin entender qué pasaba. Cada idea propia de Django se explica desde cero.  
**Al terminar vas a poder:** crear un proyecto Django con apps, URLs, vistas y plantillas; modelar datos con el ORM, evolucionar el esquema con migraciones y escribir consultas sin N+1; validar entradas con formularios y proteger vistas con login, permisos y reglas por dueño; construir una API con Django REST Framework, sacar trabajo pesado de la petición y cachear con Redis; probar la app y desplegarla con settings de producción seguros.  
**Antes conviene:** Python desde cero (hasta clases y entornos virtuales) y SQL y bases de datos relacionales (al menos hasta JOIN). Después siguen bien HTTP y diseño de APIs, PostgreSQL, Redis, Docker y Testing.  
**Duración estimada:** 3 horas y 20 minutos (200 minutos).

Versiones: la ruta usa Django 6.x (6.1 es la versión estable a fines de 2026; requiere Python 3.12 o superior). Todo lo que se explica funciona también en Django 5.2, la versión LTS, salvo donde se aclara.

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `django-que-es-django` Qué es Django y tu primer proyecto | Al terminar vas a poder explicar qué resuelve Django frente a escribir todo a mano y levantar un proyecto nuevo en tu computadora. | 7 | — |
| 2 | `django-apps-y-primera-vista` Apps, vistas y el recorrido de una petición | Al terminar vas a poder crear una app, escribir tu primera vista, conectarla a una URL y describir el camino de una petición. | 8 | — |
| 3 | `django-urls-con-parametros` URLs con parámetros, nombres y `reverse` | Al terminar vas a poder capturar datos de la URL con converters, predecir qué patrón atiende cada ruta y generar enlaces por nombre. | 8 | `django-urlconf-converters` |
| 4 | `django-plantillas` Plantillas: HTML con datos | Al terminar vas a poder renderizar una plantilla con datos, reutilizar un layout con herencia y explicar por qué el autoescape te protege. | 8 | — |

### Tus datos con el ORM
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `django-modelos` Modelos: tus tablas como clases | Al terminar vas a poder definir un modelo con los campos adecuados y decidir entre `null` y `blank`. | 8 | — |
| 6 | `django-migraciones` Migraciones: el historial de tu base de datos | Al terminar vas a poder generar, revisar y aplicar migraciones, y resolver los conflictos típicos de un equipo. | 8 | — |
| 7 | `django-querysets` Consultar con QuerySets | Al terminar vas a poder filtrar, excluir y ordenar con lookups, y predecir cuándo un QuerySet toca la base de datos. | 9 | `django-queryset-perezoso` |
| 8 | `django-relaciones` Relaciones entre modelos | Al terminar vas a poder modelar relaciones uno a muchos y muchos a muchos, elegir `on_delete` y navegar en ambos sentidos. | 8 | — |
| 9 | `django-q-f-y-agregaciones` Q, F, agregaciones y transacciones | Al terminar vas a poder escribir condiciones con OR, actualizar sin condiciones de carrera, contar y sumar en la base de datos y agrupar cambios en una transacción. | 9 | — |
| 10 | `django-n-mas-uno` El problema N+1: `select_related` y `prefetch_related` | Al terminar vas a poder detectar un N+1 y resolverlo con la precarga adecuada para cada tipo de relación. | 8 | — |

### Formularios, admin y usuarios
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `django-formularios-y-validacion` Formularios y validación | Al terminar vas a poder declarar un formulario, validar campo por campo y entre campos, y leer `cleaned_data` y los errores. | 9 | `django-validacion-formulario` |
| 12 | `django-modelform-y-csrf` ModelForm, CSRF y el patrón Post/Redirect/Get | Al terminar vas a poder guardar datos desde un ModelForm sin asignación masiva, con CSRF y redirección tras el POST. | 8 | — |
| 13 | `django-vistas-genericas` Vistas basadas en clases y vistas genéricas | Al terminar vas a poder resolver un listado y un detalle con vistas genéricas y decidir cuándo conviene una función. | 8 | — |
| 14 | `django-admin` El admin: un backoffice en minutos | Al terminar vas a poder configurar el admin con columnas, búsqueda, filtros y acciones, sin N+1 y con acceso restringido. | 8 | — |
| 15 | `django-usuarios-y-login` Usuarios, login y sesiones | Al terminar vas a poder crear un usuario personalizado desde el día uno, agregar login y logout y exigir sesión en las vistas. | 9 | — |
| 16 | `django-permisos-y-grupos` Permisos, grupos y reglas por dueño | Al terminar vas a poder predecir qué responde `has_perm`, organizar el acceso por grupos y evitar que alguien edite datos ajenos. | 8 | `django-permisos-has-perm` |

### Más allá de las páginas
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `django-middleware` Middleware: código alrededor de cada petición | Al terminar vas a poder escribir un middleware, predecir el orden de ida y vuelta y ubicarlo bien en `MIDDLEWARE`. | 8 | `django-orden-middleware` |
| 18 | `django-senales-y-tareas` Señales, `on_commit` y tareas en segundo plano | Al terminar vas a poder decidir entre una señal y una llamada explícita y sacar el trabajo lento de la petición. | 8 | — |
| 19 | `django-drf-serializers-y-viewsets` APIs con DRF: serializers, ViewSets y routers | Al terminar vas a poder exponer un recurso como API JSON con validación, en pocas líneas. | 9 | — |
| 20 | `django-drf-permisos-y-paginacion` Una API segura: autenticación, permisos, paginación y límites | Al terminar vas a poder configurar una API DRF que niega por defecto, no filtra datos ajenos, pagina y limita abusos. | 9 | — |
| 21 | `django-cache` Caché con Redis sin servir datos ajenos | Al terminar vas a poder cachear una vista o un cálculo costoso, invalidarlo y evitar mostrar la página de un usuario a otro. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 22 | `django-tests` Tests en Django | Al terminar vas a poder escribir tests de vistas, formularios y permisos con el cliente de pruebas, y proteger el rendimiento con `assertNumQueries`. | 9 | — |
| 23 | `django-seguridad-en-produccion` Seguridad: lo que Django protege y los settings de producción | Al terminar vas a poder explicar cómo se rompen las protecciones integradas y dejar unos settings que pasen `check --deploy`. | 9 | `django-settings-produccion` |
| 24 | `django-despliegue-y-errores-comunes` Desplegar Django (y los errores más comunes) | Al terminar vas a poder desplegar con Gunicorn, estáticos y migraciones en el orden correcto, y diagnosticar los fallos típicos por su síntoma. | 9 | — |

## Ruta rápida
Si ya hiciste un proyecto chico con Django y entiendes modelos, vistas y plantillas, empieza en `django-querysets`: desde ahí la ruta cubre lo que separa un proyecto de tutorial de uno de equipo: consultas eficientes y sin N+1, formularios seguros, autenticación y permisos por dueño, middleware, tareas, APIs con DRF, caché, tests, seguridad y despliegue.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `django-proyecto-apps-y-ciclo-de-peticion` | `django-apps-y-primera-vista` (instalación y `startproject`, en `django-que-es-django`; settings por entorno, en `django-seguridad-en-produccion`) |
| `django-urls-y-vistas-fbv-cbv` | `django-urls-con-parametros` (vistas basadas en clases y genéricas, en `django-vistas-genericas`) |
| `django-modelos-y-migraciones` | `django-modelos` (migraciones, de datos y seguras en producción, en `django-migraciones`) |
| `django-orm-consultas-y-relaciones` | `django-querysets` (relaciones, en `django-relaciones`; Q, F, agregaciones y transacciones, en `django-q-f-y-agregaciones`; N+1, en `django-n-mas-uno`) |
| `django-plantillas-y-formularios` | `django-formularios-y-validacion` (plantillas, en `django-plantillas`; ModelForm, CSRF y PRG, en `django-modelform-y-csrf`) |
| `django-admin-personalizado` | `django-admin` |
| `django-autenticacion-y-permisos` | `django-usuarios-y-login` (permisos, grupos y reglas por objeto, en `django-permisos-y-grupos`) |
| `django-middleware-y-senales` | `django-middleware` (señales, en `django-senales-y-tareas`) |
| `django-cache-y-rendimiento` | `django-cache` (tareas en segundo plano, en `django-senales-y-tareas`; conexiones y estáticos, en `django-despliegue-y-errores-comunes`) |
| `django-rest-framework-apis` | `django-drf-serializers-y-viewsets` (autenticación, permisos, paginación y throttling, en `django-drf-permisos-y-paginacion`) |
| `django-testing` | `django-tests` |
| `django-seguridad-y-despliegue` | `django-seguridad-en-produccion` (Gunicorn, estáticos, migraciones y observabilidad, en `django-despliegue-y-errores-comunes`) |

## Fuera de alcance
- El lenguaje Python (clases, decoradores, tipado, entornos virtuales): ruta de Python.
- SQL y diseño de bases de datos (normalización, índices en detalle, `EXPLAIN`): rutas de SQL y bases de datos relacionales y PostgreSQL. Acá se aplica lo justo para usar bien el ORM.
- Django asíncrono en profundidad (vistas `async`, ASGI, WebSockets con Channels): se menciona cuándo vale la pena; no hay un ejemplo completo porque la mayoría de los proyectos Django son síncronos.
- Formsets, campos personalizados, `GenericForeignKey`, multi-tenancy y bases de datos múltiples: temas de nicho que aparecen pasados los primeros meses de trabajo.
- Login social, OAuth y MFA: se nombra `django-allauth` como la opción habitual, sin configurarlo.
- Alternativas para APIs (Django Ninja) y frameworks vecinos (FastAPI, Flask): solo se mencionan; FastAPI y Flask tienen sus propias rutas.
- Infraestructura de despliegue (contenedores, proxies, CI/CD): rutas de Docker, Docker/CI-CD y nube. Acá se ve lo que Django necesita de ellas.
- Celery a fondo (colas, reintentos, beat): se presenta la idea de tareas en segundo plano y cuándo usarla.
