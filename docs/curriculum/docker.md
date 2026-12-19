# Docker desde cero

**Para quién:** personas que programan (o están empezando) y nunca usaron Docker, o que lo usan copiando comandos sin entender qué pasa.  
**Al terminar vas a poder:** ejecutar, inspeccionar y conectar contenedores con puertos, volúmenes y redes; escribir Dockerfiles pequeños, rápidos y seguros con caché bien ordenada y builds multi-stage; levantar una aplicación completa (API, base de datos, caché) con Docker Compose para desarrollo; endurecer, limitar y escanear contenedores para producción; publicar imágenes en un registro con una estrategia de etiquetas, desplegar por digest y depurar los errores más comunes.  
**Antes conviene:** Fundamentos de programación y Linux (recomendado: la ruta explica cada término nuevo). HTTP y APIs ayuda para las lecciones de redes.  
**Duración estimada:** 3 horas (181 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `docker-por-que-existen-los-contenedores` Por qué existen los contenedores | Al terminar vas a poder explicar qué problema resuelve Docker y distinguir una imagen de un contenedor. | 6 | — |
| 2 | `docker-contenedor-vs-maquina-virtual` Contenedor frente a máquina virtual | Al terminar vas a poder explicar por qué un contenedor es un proceso aislado y no una computadora, y cuándo conviene una máquina virtual. | 7 | — |
| 3 | `docker-instalar-y-primer-contenedor` Instalar Docker y tu primer contenedor | Al terminar vas a poder instalar Docker, ejecutar un servidor web en un contenedor, verlo en el navegador y apagarlo. | 7 | — |
| 4 | `docker-imagenes-etiquetas-y-registros` Imágenes, etiquetas y registros | Al terminar vas a poder leer el nombre completo de una imagen, elegir una etiqueta con versión fija y explicar qué es un digest. | 7 | — |

### El día a día con contenedores
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `docker-ciclo-de-vida-de-un-contenedor` El ciclo de vida de un contenedor | Al terminar vas a poder seguir los logs de un contenedor, entrar a él, interpretar su código de salida y elegir una política de reinicio. | 8 | — |
| 6 | `docker-puertos-y-variables-de-entorno` Puertos y variables de entorno | Al terminar vas a poder publicar un puerto sin exponerlo a toda la red y configurar un contenedor con variables de entorno. | 7 | — |
| 7 | `docker-volumenes-datos-que-sobreviven` Volúmenes: datos que sobreviven | Al terminar vas a poder guardar los datos de una base de datos en un volumen y hacer una copia de seguridad de él. | 7 | — |
| 8 | `docker-bind-mounts-y-tmpfs` Bind mounts y tmpfs | Al terminar vas a poder montar tu código para desarrollar en vivo, resolver un problema de permisos y elegir entre volumen, bind mount y tmpfs. | 7 | — |
| 9 | `docker-redes-entre-contenedores` Redes: cómo se hablan los contenedores | Al terminar vas a poder conectar dos contenedores por nombre en una red propia y explicar qué significa `localhost` dentro de un contenedor. | 8 | — |

### Construir tus imágenes
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 10 | `docker-tu-primer-dockerfile` Tu primer Dockerfile | Al terminar vas a poder escribir un Dockerfile para una API en Python, construir la imagen y ejecutarla. | 8 | — |
| 11 | `docker-capas-y-cache-de-build` Capas y caché de build | Al terminar vas a poder ordenar un Dockerfile para que los builds tarden segundos y explicar por qué borrar un archivo en otra capa no achica la imagen. | 8 | — |
| 12 | `docker-cmd-entrypoint-y-senales` CMD, ENTRYPOINT y apagado ordenado | Al terminar vas a poder elegir entre CMD y ENTRYPOINT, usar la forma exec y lograr que tu app se apague sin perder peticiones. | 8 | — |
| 13 | `docker-dockerfile-listo-para-el-equipo` Un Dockerfile listo para el equipo | Al terminar vas a poder agregar `.dockerignore`, un usuario sin privilegios y variables de build a un Dockerfile, y revisarlo con hadolint. | 7 | `docker-dockerfile-api-python` |
| 14 | `docker-builds-multi-stage` Builds multi-stage e imágenes base | Al terminar vas a poder separar la compilación de la imagen final con varias etapas y elegir entre slim, alpine, distroless y scratch. | 8 | `docker-multi-stage-go` |

### Aplicaciones con Compose
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `docker-compose-tu-primer-archivo` Compose: tu aplicación en un archivo | Al terminar vas a poder describir una API, una base de datos y una caché en `compose.yaml` y manejarlas con `docker compose`. | 8 | — |
| 16 | `docker-compose-healthchecks-y-dependencias` Healthchecks, dependencias y variables | Al terminar vas a poder hacer que la API espere a que la base esté lista y sacar las contraseñas del archivo con `.env` y secretos. | 8 | `docker-compose-api-y-base-de-datos` |
| 17 | `docker-compose-para-desarrollo` Compose para desarrollar cómodo | Al terminar vas a poder usar overrides, perfiles, `watch` y tareas puntuales para un entorno de desarrollo que todo el equipo levanta igual. | 7 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `docker-buildkit-cache-y-secretos` BuildKit: caché de paquetes y secretos de build | Al terminar vas a poder acelerar instalaciones con cache mounts y usar un token privado en el build sin dejarlo en la imagen. | 8 | `docker-dockerfile-buildkit-seguro` |
| 19 | `docker-imagenes-multi-arquitectura` Imágenes para amd64 y arm64 | Al terminar vas a poder construir una imagen que funcione en una Mac con Apple Silicon y en un servidor amd64 con un solo comando. | 7 | — |
| 20 | `docker-limites-de-recursos` Límites de memoria, CPU y procesos | Al terminar vas a poder limitar los recursos de un contenedor y diagnosticar un OOMKilled o un contenedor lento por throttling. | 7 | — |
| 21 | `docker-seguridad-en-ejecucion` Seguridad al ejecutar contenedores | Al terminar vas a poder ejecutar un contenedor sin root, con raíz de solo lectura y sin capabilities, y aislar la base de datos en una red interna. | 9 | `docker-compose-endurecido` |
| 22 | `docker-escaneo-y-cadena-de-suministro` Escaneo de vulnerabilidades y cadena de suministro | Al terminar vas a poder escanear una imagen en CI, decidir qué vulnerabilidades bloquean un despliegue y explicar para qué sirven el SBOM y las firmas. | 7 | — |
| 23 | `docker-registros-etiquetas-y-despliegue` Registros, etiquetas y despliegue | Al terminar vas a poder diseñar un pipeline que pruebe, construya, publique y despliegue una imagen por digest, con rollback simple. | 9 | — |
| 24 | `docker-depurar-y-errores-comunes` Depurar contenedores y errores comunes | Al terminar vas a poder seguir un método para depurar un contenedor que falla, incluso sin shell, y reconocer los errores más frecuentes. | 8 | — |

## Ruta rápida
Si ya ejecutas contenedores con `docker run` y entiendes imágenes, puertos y volúmenes, empieza en `docker-tu-primer-dockerfile`: desde ahí aparece lo que separa un Dockerfile «que funciona» de uno rápido, pequeño y seguro, y después Compose y producción.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `docker-contenedores-vs-maquinas-virtuales` | Lecciones 1 y 2 → redirige a `docker-contenedor-vs-maquina-virtual` |
| `docker-imagenes-y-capas` | Lecciones 4, 11 y 14 (imágenes base) → redirige a `docker-capas-y-cache-de-build` |
| `docker-cli-ciclo-de-vida-de-contenedores` | Lecciones 3, 5 y 6 → redirige a `docker-ciclo-de-vida-de-un-contenedor` |
| `docker-dockerfile-instrucciones-esenciales` | Lecciones 10, 12 y 13 → redirige a `docker-tu-primer-dockerfile` |
| `docker-cache-de-build-y-multi-stage` | Lecciones 11 y 14 (la caché en CI, en la 23) → redirige a `docker-builds-multi-stage` |
| `docker-volumenes-y-bind-mounts` | Lecciones 7 y 8 → redirige a `docker-volumenes-datos-que-sobreviven` |
| `docker-redes-entre-contenedores` | Se mantiene el slug (mismo tema, reescrita) |
| `docker-compose-aplicaciones-multicontenedor` | Lecciones 15, 16 y 17 → redirige a `docker-compose-tu-primer-archivo` |
| `docker-buildkit-y-multi-arquitectura` | Lecciones 18 y 19 → redirige a `docker-buildkit-cache-y-secretos` |
| `docker-limites-de-recursos-y-depuracion` | Lecciones 20 y 24 → redirige a `docker-limites-de-recursos` |
| `docker-seguridad-de-contenedores` | Lecciones 21 y 22 → redirige a `docker-seguridad-en-ejecucion` |
| `docker-registros-etiquetado-y-despliegue` | `docker-registros-etiquetas-y-despliegue` (healthchecks en la 16, logs en la 24) |

## Fuera de alcance
- Orquestación en varios servidores (Kubernetes, Swarm, redes overlay): se nombra al final de Compose; Forja tiene la ruta de Kubernetes.
- Pipelines de CI/CD en detalle: la lección 23 muestra los pasos; los workflows completos están en las rutas de GitHub Actions y Docker, CI/CD y observabilidad.
- Drivers de red avanzados (macvlan, ipvlan) y de almacenamiento en red (NFS, plugins): se mencionan como existentes, sin práctica.
- Internals del kernel (cada namespace uno por uno, cgroups v2 a mano): la lección 2 da la idea; el detalle sirve a quien construye runtimes, no a quien los usa.
- `docker buildx bake`, attestations de procedencia en profundidad y Podman: se nombran como siguientes pasos.
