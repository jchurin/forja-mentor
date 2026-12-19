# GitHub Actions desde cero

**Para quién:** personas que programan y suben su código a GitHub, pero nunca automatizaron nada: los tests se corren «cuando alguien se acuerda» y el despliegue es un ritual manual. También para quien copia workflows de internet sin entender qué hace cada línea.  
**Al terminar vas a poder:** escribir y leer workflows de CI que prueban cada pull request en varias versiones, con caché y artefactos; manejar secretos, permisos del token y entornos con aprobación; desplegar en la nube con OIDC, sin claves guardadas; reutilizar pipelines entre repositorios con workflows reutilizables y acciones compuestas; detectar y corregir los fallos de seguridad más comunes (inyección de scripts, `pull_request_target`, acciones sin fijar) y hacer que el CI sea rápido, barato y fácil de depurar.  
**Antes conviene:** Git y colaboración (ramas, commits y pull requests). Ayuda saber usar una terminal (ruta de Bash) y tener un proyecto con tests; los ejemplos usan Node, pero las ideas sirven para cualquier lenguaje.  
**Duración estimada:** 2 horas 52 minutos (172 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `github-actions-que-es-integracion-continua` Qué es la integración continua | Al terminar vas a poder explicar qué problema resuelve un CI y qué hace GitHub Actions cuando subes un cambio. | 6 | — |
| 2 | `github-actions-tu-primer-workflow` Tu primer workflow | Al terminar vas a poder crear un workflow que corre los tests en cada push y nombrar sus partes: evento, job, step y runner. | 7 | — |
| 3 | `github-actions-yaml-sin-sorpresas` YAML sin sorpresas | Al terminar vas a poder leer y escribir el YAML de un workflow sin errores de indentación, listas o comillas, y validarlo antes de subirlo. | 6 | — |
| 4 | `github-actions-usar-acciones` Usar acciones: checkout, setup y with | Al terminar vas a poder usar una acción con `uses` y `with`, elegir una versión fija y armar el CI de un proyecto Node con caché de npm. | 7 | `github-actions-primer-ci` |
| 5 | `github-actions-leer-una-ejecucion` Leer una ejecución y sus logs | Al terminar vas a poder encontrar por qué falló un workflow, relanzarlo y entender cómo se ve el resultado en el pull request. | 6 | — |

### Cuándo y dónde se ejecuta
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `github-actions-eventos-y-filtros` Eventos y filtros | Al terminar vas a poder elegir qué eventos disparan un workflow y filtrarlos por rama, ruta y tipo de actividad sin bloquear PRs. | 7 | — |
| 7 | `github-actions-ejecucion-manual-y-programada` Ejecución manual y programada | Al terminar vas a poder agregar un botón de ejecución manual con opciones y programar una tarea periódica con cron. | 6 | — |
| 8 | `github-actions-varios-jobs-con-needs` Varios jobs: paralelo, needs y outputs | Al terminar vas a poder dividir un pipeline en jobs paralelos y dependientes, y pasar un dato de un job a otro. | 8 | — |
| 9 | `github-actions-expresiones-y-condiciones` Expresiones y condiciones | Al terminar vas a poder usar `${{ }}`, los contextos y `if` para decidir cuándo corre un step o un job. | 8 | — |
| 10 | `github-actions-runners-contenedores-y-servicios` Runners, contenedores y servicios | Al terminar vas a poder elegir el runner adecuado, fijar su versión y levantar una base de datos para tests de integración. | 8 | — |

### Más rápido y más amplio
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `github-actions-matrices` Matrices: muchas combinaciones, un solo job | Al terminar vas a poder probar en varias versiones y sistemas con una matriz, quitando y agregando combinaciones. | 8 | — |
| 12 | `github-actions-cache-de-dependencias` Caché de dependencias | Al terminar vas a poder acelerar instalaciones con la caché de `setup-*` y diseñar una clave de `actions/cache` que se invalide cuando debe. | 7 | — |
| 13 | `github-actions-artefactos` Artefactos: pasar resultados entre jobs | Al terminar vas a poder subir y descargar artefactos, ponerles nombres únicos en una matriz y decidir entre caché y artefacto. | 7 | `github-actions-matriz-y-artefactos` |

### Secretos, permisos y despliegues
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 14 | `github-actions-secretos-y-variables` Secretos y variables | Al terminar vas a poder guardar configuración y credenciales en el nivel correcto y usarlas en un step sin filtrarlas. | 8 | — |
| 15 | `github-actions-github-token-y-permisos` El GITHUB_TOKEN y sus permisos | Al terminar vas a poder dar al token de cada job solo los permisos que necesita. | 7 | — |
| 16 | `github-actions-concurrency` Concurrency: un run a la vez | Al terminar vas a poder cancelar runs viejos de un PR y evitar que dos despliegues se pisen. | 6 | `github-actions-permisos-y-concurrencia` |
| 17 | `github-actions-entornos-y-aprobaciones` Entornos y aprobaciones | Al terminar vas a poder desplegar a staging y a producción con environments, revisores y ramas permitidas, y planificar un rollback. | 8 | — |
| 18 | `github-actions-oidc-despliegues-sin-secretos` OIDC: desplegar sin claves guardadas | Al terminar vas a poder desplegar en AWS con credenciales temporales y escribir una condición de confianza estricta. | 8 | `github-actions-despliegue-oidc` |

### Reutilizar sin copiar y pegar
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 19 | `github-actions-workflows-reutilizables` Workflows reutilizables | Al terminar vas a poder llamar a un pipeline compartido con `workflow_call`, pasándole inputs, secretos y leyendo sus outputs. | 8 | — |
| 20 | `github-actions-acciones-compuestas` Acciones compuestas | Al terminar vas a poder empaquetar pasos repetidos en una acción compuesta y decidir cuándo usarla frente a un workflow reutilizable. | 7 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `github-actions-cadena-de-suministro` Acciones de terceros y cadena de suministro | Al terminar vas a poder evaluar una acción de terceros, fijarla por SHA y mantenerla al día con Dependabot. | 7 | — |
| 22 | `github-actions-inyeccion-y-pull-request-target` Inyección de scripts y pull_request_target | Al terminar vas a poder detectar y corregir una inyección de scripts y un «pwn request» en un workflow. | 8 | `github-actions-corregir-workflow-inseguro` |
| 23 | `github-actions-rendimiento-y-costo` Rendimiento y costo | Al terminar vas a poder medir dónde se va el tiempo de un pipeline y recortarlo sin inflar los minutos facturados. | 7 | — |
| 24 | `github-actions-depurar-y-errores-comunes` Depurar workflows y errores comunes | Al terminar vas a poder seguir un método para depurar un workflow que falla y reconocer los errores más frecuentes. | 7 | — |

## Ruta rápida
Si ya escribiste workflows con `push`, `pull_request`, `needs` y alguna acción `setup-*`, empieza en `github-actions-matrices`: desde ahí aparece lo que separa un CI «que funciona» de uno rápido (matrices, caché, artefactos), seguro (secretos, permisos, OIDC, inyección) y mantenible (reutilización).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `github-actions-workflows-y-eventos` | Lecciones 1, 2, 3, 6 y 7 → redirige a `github-actions-tu-primer-workflow` |
| `github-actions-jobs-steps-y-runners` | Lecciones 8, 9 y 10 → redirige a `github-actions-varios-jobs-con-needs` |
| `github-actions-acciones-del-marketplace` | Lecciones 4 y 21 → redirige a `github-actions-usar-acciones` |
| `github-actions-matrices` | Se mantiene el slug (mismo tema, reescrita; las matrices dinámicas se nombran como siguiente paso) |
| `github-actions-cache-y-artefactos` | Lecciones 12 y 13 → redirige a `github-actions-cache-de-dependencias` |
| `github-actions-secretos-y-variables` | Se mantiene el slug; el `GITHUB_TOKEN` pasó a la lección 15 |
| `github-actions-entornos-y-despliegues` | Lecciones 16 y 17 → redirige a `github-actions-entornos-y-aprobaciones` |
| `github-actions-workflows-reutilizables-y-acciones-compuestas` | Lecciones 19 y 20 → redirige a `github-actions-workflows-reutilizables` |
| `github-actions-oidc-despliegues-sin-secretos` | Se mantiene el slug (mismo tema, reescrita) |
| `github-actions-seguridad-y-hardening` | Lecciones 15, 21 y 22 → redirige a `github-actions-inyeccion-y-pull-request-target` |
| `github-actions-coste-rendimiento-y-depuracion` | Lecciones 23 y 24 → redirige a `github-actions-rendimiento-y-costo` |

## Fuera de alcance
- Escribir acciones en JavaScript o Docker con su propio ciclo de releases: se nombran en la lección 20 como el siguiente paso cuando una acción compuesta se queda corta.
- Administrar runners self-hosted a escala (Actions Runner Controller en Kubernetes): la lección 10 explica cuándo convienen y sus riesgos; la operación pertenece a la ruta de Kubernetes.
- Matrices dinámicas con `fromJSON` y monorepos grandes: se mencionan en la lección 11; requieren dominar outputs y expresiones (lecciones 8 y 9).
- Configuración en detalle de la federación OIDC en Azure y Google Cloud: la lección 18 usa AWS y explica que la idea es la misma en las otras nubes (rutas de AWS, Azure y GCP).
- Cifras exactas de precios y límites de minutos: cambian con frecuencia; la lección 23 enseña a leer el consumo y explica qué lo encarece en términos relativos.
- Herramientas que construyen sobre Actions (GitHub Pages, Copilot, Codespaces): no son necesarias para trabajar con CI/CD.
