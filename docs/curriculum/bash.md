# Bash y la terminal desde cero

**Para quién:** personas que nunca usaron la terminal, o que la usan copiando comandos sin entenderlos, y quieren escribir los scripts de deploy, respaldo y mantenimiento que sostienen a un equipo de desarrollo, plataforma o DevOps.  
**Al terminar vas a poder:** moverte por la terminal y leer cualquier comando por sus partes; predecir qué hace Bash con comillas, variables, comodines y expansiones; conectar comandos con redirecciones y pipes para responder preguntas sobre logs y CSV con `grep`, `sed` y `awk`; escribir scripts robustos con modo estricto, funciones, opciones con `getopts`, trabajo en paralelo y limpieza con `trap`; y llevarlos a producción con ShellCheck, tests con Bats, controles de seguridad y preparación para cron, CI y contenedores.  
**Antes conviene:** nada. Fundamentos de programación ayuda con la idea de variable, condición y bucle, pero la ruta explica cada concepto desde cero.  
**Duración estimada:** 3 horas y 21 minutos (201 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `bash-que-es-la-terminal-y-la-shell` Qué es la terminal y qué es la shell | Al terminar vas a poder abrir una terminal, moverte entre carpetas con `pwd`, `ls` y `cd`, y explicar qué hace la terminal y qué hace la shell. | 7 | — |
| 2 | `bash-anatomia-de-un-comando` Anatomía de un comando: opciones, argumentos y PATH | Al terminar vas a poder leer un comando desconocido separando nombre, opciones y argumentos, y averiguar con `type` qué va a ejecutar la shell. | 8 | — |
| 3 | `bash-tu-primer-script` Tu primer script de Bash | Al terminar vas a poder crear un script con shebang, darle permiso de ejecución, ejecutarlo con `./` y depurarlo con `bash -x`. | 7 | — |

### Cómo lee Bash cada línea
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 4 | `bash-variables-y-entorno` Variables y variables de entorno | Al terminar vas a poder crear variables sin errores de sintaxis, decidir cuándo exportarlas y agregar una carpeta al PATH. | 7 | — |
| 5 | `bash-comillas-simples-y-dobles` Comillas: por qué un espacio puede romper tu script | Al terminar vas a poder predecir cuántos argumentos recibe un comando según las comillas y elegir entre dobles, simples o `$'...'`. | 8 | — |
| 6 | `bash-expansiones-y-comodines` Expansiones: llaves, comodines y $(comando) | Al terminar vas a poder usar llaves, comodines, `$(...)` y `$((...))`, y recorrer archivos sin parsear `ls`. | 8 | — |
| 7 | `bash-expansion-de-parametros` Expansión de parámetros: valores por defecto y recortes | Al terminar vas a poder manejar datos faltantes con `${x:-def}` y `${x:?msg}` y recortar rutas y extensiones con `#`, `%` y `/`. | 8 | — |
| 8 | `bash-arrays-indexados-y-asociativos` Arrays: listas y diccionarios en Bash | Al terminar vas a poder guardar una lista de argumentos en un array, expandirla con `"${arr[@]}"` y buscar por clave en un array asociativo. | 8 | — |

### Conectar comandos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `bash-redirecciones-y-stderr` Redirecciones: mandar la salida a archivos | Al terminar vas a poder redirigir salida y errores a archivos, descartarlos con `/dev/null` y escribir los mensajes de tu script en stderr. | 8 | — |
| 10 | `bash-pipes-y-subshells` Pipes: conectar comandos como piezas | Al terminar vas a poder armar un pipeline, usar `tee` para guardar y ver a la vez y conservar variables con `done < <(cmd)`. | 8 | — |
| 11 | `bash-here-docs-y-descriptores` Here-docs, here-strings y descriptores propios | Al terminar vas a poder generar un archivo con un here-doc, pasar un texto con `<<<` y registrar toda la salida de un script con `exec`. | 7 | — |

### Decidir y repetir
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `bash-codigos-de-salida` Códigos de salida: cómo sabe Bash si algo falló | Al terminar vas a poder leer el código de salida de un comando, encadenar pasos con `&&` y `||` e interpretar 1, 2, 127, 130 y 137. | 7 | — |
| 13 | `bash-condiciones-con-corchetes-y-case` Condiciones: [[ ]], expresiones regulares y case | Al terminar vas a poder escribir condiciones con `[[ ]]`, validar un formato con `=~` y elegir entre casos con `case`. | 9 | — |
| 14 | `bash-bucles-y-leer-archivos` Bucles, aritmética y leer archivos línea por línea | Al terminar vas a poder recorrer archivos con `for`, reintentar con `until` y `(( ))`, y leer un archivo con `while IFS= read -r`. | 9 | `bash-saludar-cada-linea`, `bash-validar-ipv4` |
| 15 | `bash-funciones` Funciones: pequeños comandos dentro de tu script | Al terminar vas a poder escribir funciones con `local`, reenviar argumentos con `"$@"` y devolver datos por stdout. | 9 | — |

### Scripts de verdad
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 16 | `bash-modo-estricto` Modo estricto: set -euo pipefail y sus trampas | Al terminar vas a poder activar `set -euo pipefail`, explicar cada opción y reconocer cuándo `set -e` no detiene el script. | 9 | — |
| 17 | `bash-opciones-con-getopts` Opciones de línea de comandos con getopts | Al terminar vas a poder leer opciones cortas con `getopts`, mostrar una ayuda con `-h` y estructurar el script con `main "$@"`. | 8 | — |
| 18 | `bash-grep-y-sed` Buscar y editar texto: grep y sed | Al terminar vas a poder filtrar líneas con `grep` y hacer sustituciones y extracciones con `sed`, incluida la edición en el lugar. | 9 | — |
| 19 | `bash-awk-y-pipelines-de-texto` awk y pipelines de texto: de logs a respuestas | Al terminar vas a poder calcular totales y promedios por grupo con `awk` y ordenar por columnas con `sort`. | 10 | `bash-palabras-mas-frecuentes`, `bash-resumen-latencias-awk` |

### Procesos y señales
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `bash-procesos-en-segundo-plano` Procesos en segundo plano y trabajo en paralelo | Al terminar vas a poder lanzar tareas en paralelo, esperar a cada una para propagar fallos y limitar la concurrencia con `wait -n` o `xargs -P`. | 9 | — |
| 21 | `bash-senales-trap-y-limpieza` Señales y trap: limpiar siempre, pase lo que pase | Al terminar vas a poder limpiar con `trap ... EXIT`, responder a Ctrl+C y SIGTERM y usar `timeout`, `flock` y `exec`. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 22 | `bash-shellcheck-shfmt-y-bats` Calidad: ShellCheck, shfmt y tests con Bats | Al terminar vas a poder correr ShellCheck y shfmt, entender sus avisos y escribir un test con Bats. | 9 | — |
| 23 | `bash-seguridad-en-scripts` Seguridad en scripts: inyección, temporales y secretos | Al terminar vas a poder reconocer y corregir inyección de comandos, argumentos que parecen opciones, temporales inseguros y secretos expuestos. | 10 | `bash-plantilla-sin-inyeccion` |
| 24 | `bash-rendimiento-despliegue-y-errores-comunes` Bash en producción: rendimiento, despliegue y errores comunes | Al terminar vas a poder acelerar un script lento, hacerlo idempotente, prepararlo para cron, CI o contenedores y decidir cuándo cambiar de lenguaje. | 10 | — |

## Ruta rápida
Si ya usas la terminal a diario y escribiste algún script, empieza en `bash-comillas-simples-y-dobles`: las lecciones 1–4 cubren navegación, PATH, shebang y variables, que vas a reconocer. Desde las comillas aparece lo que suele aprenderse mal (división en palabras, expansiones, subshells, modo estricto, señales y seguridad). Si ya escribes scripts con `set -euo pipefail` sin dudar, puedes saltar directo al módulo «Procesos y señales».

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `bash-shell-terminal-y-primeros-comandos` | `bash-que-es-la-terminal-y-la-shell` (ciclo y atajos), `bash-anatomia-de-un-comando` (opciones, `type`, PATH, builtins) y `bash-tu-primer-script` (shebang, sh/Bash/Zsh, `set -x`) |
| `bash-comillas-y-expansiones` | `bash-comillas-simples-y-dobles` y `bash-expansiones-y-comodines` |
| `bash-variables-arrays-y-parametros` | `bash-variables-y-entorno`, `bash-expansion-de-parametros` y `bash-arrays-indexados-y-asociativos` (redirige a expansión de parámetros) |
| `bash-redirecciones-pipes-y-descriptores` | `bash-redirecciones-y-stderr`, `bash-pipes-y-subshells` y `bash-here-docs-y-descriptores` |
| `bash-codigos-de-salida-y-modo-estricto` | `bash-codigos-de-salida` y `bash-modo-estricto` (redirige a modo estricto) |
| `bash-condicionales-y-bucles` | `bash-condiciones-con-corchetes-y-case` y `bash-bucles-y-leer-archivos` |
| `bash-funciones-argumentos-y-opciones` | `bash-funciones` y `bash-opciones-con-getopts` |
| `bash-procesamiento-de-texto-grep-sed-awk` | `bash-grep-y-sed` y `bash-awk-y-pipelines-de-texto` (redirige a awk) |
| `bash-procesos-senales-y-trap` | `bash-procesos-en-segundo-plano` y `bash-senales-trap-y-limpieza` (redirige a señales) |
| `bash-buenas-practicas-shellcheck-y-tests` | `bash-shellcheck-shfmt-y-bats` y `bash-rendimiento-despliegue-y-errores-comunes` (plantilla, idempotencia, cuándo no usar Bash) |
| `bash-seguridad-en-scripts-de-shell` | `bash-seguridad-en-scripts` |

## Fuera de alcance
- **Administración de Linux** (usuarios, permisos, systemd, paquetes, redes, discos): se usa de contexto pero se enseña en la ruta de Linux.
- **Personalizar la shell interactiva** (prompts, temas, plugins de Zsh, `bashrc` avanzado): no hace falta para trabajar en equipo.
- **Scripts POSIX portables** para `sh`/`dash` en detalle: se explica la diferencia y cuándo importa, pero la ruta escribe para Bash.
- **Pipelines de CI completos** (GitHub Actions, despliegues): se ve cómo preparar el script; el pipeline está en las rutas de Docker y CI/CD y de GitHub Actions.
- **`find` en profundidad, `make`, `jq` avanzado y `expect`**: aparecen en ejemplos puntuales; cada uno da para su propio material.
