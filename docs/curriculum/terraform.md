# Terraform desde cero

**Para quién:** personas que programan o administran sistemas y nunca usaron Terraform ni otra herramienta de infraestructura como código. Crearon cosas en la nube haciendo clics, o ni siquiera eso.  
**Al terminar vas a poder:** escribir y leer configuraciones de Terraform en HCL con variables, outputs, data sources y módulos; leer un plan y detectar a tiempo un reemplazo o una destrucción peligrosa; guardar el estado en un backend remoto con bloqueo y separar entornos; importar y refactorizar infraestructura real sin destruir nada; probar, asegurar y desplegar cambios desde un pipeline de CI/CD con OIDC.  
**Antes conviene:** AWS desde cero (al menos los módulos de IAM y S3) y Git y colaboración. Los ejemplos usan AWS, pero las ideas valen para cualquier proveedor.  
**Duración estimada:** 3 horas y 16 minutos (196 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `terraform-que-es-infraestructura-como-codigo` Qué es la infraestructura como código | Al terminar vas a poder explicar qué problema resuelve la infraestructura como código y qué significa que Terraform sea declarativo. | 8 | — |
| 2 | `terraform-tu-primer-proyecto` Tu primer proyecto: init, plan y apply | Al terminar vas a poder crear un bucket de S3 con Terraform recorriendo init, plan, apply y destroy, y explicar qué hace cada paso. | 8 | — |
| 3 | `terraform-leer-un-plan` Leer un plan antes de aplicarlo | Al terminar vas a poder leer la salida de `terraform plan`, distinguir crear, modificar, reemplazar y destruir, y frenar un plan peligroso. | 8 | — |
| 4 | `terraform-sintaxis-hcl` HCL: el idioma de Terraform | Al terminar vas a poder leer un bloque de HCL e identificar su tipo, sus etiquetas, sus argumentos, sus referencias y los tipos de valor. | 8 | — |
| 5 | `terraform-providers-y-versiones` Providers y versiones fijas | Al terminar vas a poder declarar un provider con una versión acotada, explicar para qué sirve el lock file y configurar credenciales sin escribirlas en el código. | 8 | `terraform-versiones-y-provider` |

### Describir infraestructura
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 6 | `terraform-recursos-y-atributos` Recursos, argumentos y atributos | Al terminar vas a poder escribir un recurso, conectar dos recursos con una referencia y explicar qué significa `(known after apply)`. | 8 | — |
| 7 | `terraform-grafo-de-dependencias` El grafo de dependencias | Al terminar vas a poder explicar en qué orden crea y destruye Terraform los recursos y decidir cuándo hace falta `depends_on`. | 7 | — |
| 8 | `terraform-data-sources` Data sources: leer lo que ya existe | Al terminar vas a poder usar un data source para encontrar algo que otro equipo creó y explicar por qué un recurso tiene un solo dueño. | 8 | — |
| 9 | `terraform-variables-y-tfvars` Variables: una configuración, muchos entornos | Al terminar vas a poder declarar variables con tipo y descripción y darles valores con archivos `.tfvars` o variables de entorno sin filtrar secretos. | 8 | — |
| 10 | `terraform-validaciones-locals-y-outputs` Validaciones, locals y outputs | Al terminar vas a poder rechazar entradas inválidas con `validation`, nombrar valores repetidos con `locals` y exponer resultados con outputs sensibles. | 9 | `terraform-variables-validadas-y-outputs` |

### El estado
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `terraform-que-es-el-estado` El estado: la memoria de Terraform | Al terminar vas a poder explicar qué guarda el archivo de estado, por qué contiene secretos y cómo detectar drift sin cambiar nada. | 8 | — |
| 12 | `terraform-estado-remoto-y-bloqueo` Estado remoto y bloqueo | Al terminar vas a poder configurar un backend S3 cifrado con bloqueo y explicar qué pasa si dos personas aplican a la vez. | 9 | `terraform-backend-s3-con-bloqueo` |
| 13 | `terraform-entornos-y-workspaces` Entornos: directorios, workspaces y blast radius | Al terminar vas a poder decidir cómo separar dev, staging y producción y en cuántos estados dividir una infraestructura. | 8 | — |

### Repetir y reutilizar
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 14 | `terraform-count-y-for-each` Muchos recursos iguales: count y for_each | Al terminar vas a poder crear varios recursos con `for_each` y explicar por qué `count` sobre una lista puede recrear todo. | 9 | — |
| 15 | `terraform-expresiones-y-funciones` Expresiones for, condicionales y funciones | Al terminar vas a poder transformar listas y mapas con expresiones `for`, usar condicionales y funciones, y probarlas en `terraform console`. | 8 | `terraform-buckets-con-for-each` |
| 16 | `terraform-modulos-usar` Módulos: usar piezas reutilizables | Al terminar vas a poder llamar a un módulo local, del registry o de Git con una versión fija y usar sus outputs. | 8 | — |
| 17 | `terraform-modulos-disenar` Diseñar un buen módulo | Al terminar vas a poder diseñar la interfaz de un módulo pequeño, seguro por defecto y versionado, y componer módulos sin anidarlos en exceso. | 8 | — |

### Cambiar sin romper
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `terraform-lifecycle` Lifecycle: proteger y controlar reemplazos | Al terminar vas a poder proteger una base de datos de un borrado accidental y evitar cortes al reemplazar un recurso. | 8 | — |
| 19 | `terraform-importar-recursos` Importar lo que se creó a mano | Al terminar vas a poder traer un recurso creado en la consola bajo Terraform con un bloque `import` hasta lograr un plan sin cambios. | 8 | — |
| 20 | `terraform-refactorizar-con-moved` Refactorizar sin destruir: moved y removed | Al terminar vas a poder renombrar recursos, pasar de `count` a `for_each` y soltar un recurso sin borrarlo, con un plan que no destruye nada. | 8 | `terraform-refactor-con-moved-e-import` |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `terraform-testing` Probar tu infraestructura: de fmt a terraform test | Al terminar vas a poder armar las capas de verificación de un repositorio y escribir pruebas con `terraform test` y un provider simulado. | 9 | `terraform-pruebas-con-terraform-test` |
| 22 | `terraform-pipeline-ci-cd` Un pipeline que planifica y aplica | Al terminar vas a poder describir un pipeline que publica el plan en el pull request y aplica solo el plan revisado con credenciales OIDC. | 8 | — |
| 23 | `terraform-seguridad-y-politicas` Seguridad: secretos, permisos y políticas | Al terminar vas a poder mantener los secretos fuera del código y del estado, acotar los permisos del pipeline y bloquear cambios peligrosos con policy as code. | 9 | — |
| 24 | `terraform-errores-comunes-y-rendimiento` Errores comunes, recuperación y rendimiento | Al terminar vas a poder recuperarte de un apply que falló a medias o de un bloqueo huérfano y acelerar un plan que tarda demasiado. | 8 | — |

## Ruta rápida
Si ya usaste Terraform para crear recursos y entiendes `init`, `plan`, `apply`, variables y outputs, empieza por
`terraform-que-es-el-estado`: desde ahí la ruta cubre lo que separa el uso individual del trabajo en equipo (estado
remoto, entornos, módulos, refactorización y pipelines).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `terraform-infraestructura-como-codigo` | `terraform-que-es-infraestructura-como-codigo` (y el flujo en `terraform-tu-primer-proyecto`) |
| `terraform-sintaxis-hcl-y-providers` | `terraform-sintaxis-hcl` y `terraform-providers-y-versiones` |
| `terraform-recursos-y-data-sources` | `terraform-recursos-y-atributos`, `terraform-grafo-de-dependencias` y `terraform-data-sources` |
| `terraform-variables-outputs-y-locals` | `terraform-variables-y-tfvars` y `terraform-validaciones-locals-y-outputs` |
| `terraform-estado-remoto-bloqueo-y-workspaces` | `terraform-que-es-el-estado`, `terraform-estado-remoto-y-bloqueo` y `terraform-entornos-y-workspaces` |
| `terraform-modulos-reutilizables` | `terraform-modulos-usar` y `terraform-modulos-disenar` |
| `terraform-ciclo-plan-apply` | `terraform-leer-un-plan` (las herramientas `-replace` y `-target`, en `terraform-errores-comunes-y-rendimiento`) |
| `terraform-meta-argumentos-count-for-each-lifecycle` | `terraform-count-y-for-each`, `terraform-expresiones-y-funciones` (dynamic) y `terraform-lifecycle` |
| `terraform-import-y-refactorizacion-moved` | `terraform-importar-recursos` y `terraform-refactorizar-con-moved` |
| `terraform-testing-y-ci-cd` | `terraform-testing` y `terraform-pipeline-ci-cd` |
| `terraform-seguridad-y-policy-as-code` | `terraform-seguridad-y-politicas` |

## Fuera de alcance
- **Los servicios de AWS en sí** (qué es una VPC, una subred o IAM): se explican lo justo para entender los ejemplos.
  Se aprenden en la ruta AWS desde cero.
- **Sentinel y HCP Terraform en profundidad:** se mencionan como opciones; la ruta usa herramientas abiertas
  (Conftest, Checkov, Trivy) que funcionan igual con Terraform y OpenTofu.
- **Novedades experimentales** (bloques `action`, búsquedas con `terraform query`, stacks): cambian rápido entre
  versiones y no son necesarias para el trabajo diario.
- **Escribir tu propio provider en Go:** es un tema de nicho; casi ningún equipo lo necesita.
- **Kubernetes con Terraform:** se ve en la ruta de Kubernetes; aquí basta con saber que existe un provider para él.
