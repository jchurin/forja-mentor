# Docker, CI/CD y observabilidad

**Para quién:** personas que ya programan una app (o están empezando) y nunca la llevaron a producción de forma ordenada: suben cambios a mano, no tienen tests automáticos en cada cambio o no saben qué pasa con su app una vez publicada.  
**Al terminar vas a poder:** empaquetar una app en una imagen de contenedor pequeña y segura; escribir un pipeline de integración continua rápido que construye la imagen una sola vez y la promueve entre entornos; elegir una estrategia de despliegue (rolling, blue-green, canary, feature flags) con un plan de rollback y migraciones compatibles; instrumentar una app con logs estructurados, métricas y trazas, y definir SLO y alertas útiles; atender un incidente, escribir un postmortem sin culpas y medir la mejora del equipo con las métricas DORA.  
**Antes conviene:** Fundamentos de programación y Git y colaboración. Para profundizar en cada pieza, Forja tiene las rutas de Docker, GitHub Actions y Kubernetes.  
**Duración estimada:** 2 horas y 41 minutos (161 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `devops-del-codigo-a-produccion` Del código a producción | Al terminar vas a poder explicar qué problema resuelve DevOps y nombrar las etapas por las que pasa un cambio hasta llegar a los usuarios. | 6 | — |
| 2 | `devops-contenedores-en-cinco-minutos` Contenedores: tu app en una caja | Al terminar vas a poder explicar qué es un contenedor, en qué se diferencia de una máquina virtual y distinguir imagen, contenedor y registro. | 7 | — |
| 3 | `devops-dockerfile-multi-stage` Un Dockerfile pequeño y seguro | Al terminar vas a poder leer un Dockerfile multi-stage, ordenar sus pasos para aprovechar la caché y ejecutar la app sin root. | 8 | — |
| 4 | `devops-compose-entorno-local` Tu entorno local con Compose | Al terminar vas a poder levantar una API y su base de datos con Docker Compose y guardar los datos en un volumen. | 7 | — |

### Integración continua
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `devops-integracion-continua` Integración continua: integrar seguido | Al terminar vas a poder explicar qué es CI, por qué los cambios pequeños e integrados seguido reducen problemas y diferenciar CI, entrega y despliegue continuos. | 7 | — |
| 6 | `devops-tu-primer-pipeline` Tu primer pipeline | Al terminar vas a poder leer y escribir un workflow de GitHub Actions que ejecuta lint, tipos y tests en cada pull request. | 8 | — |
| 7 | `devops-pipeline-rapido-y-confiable` Un pipeline rápido y confiable | Al terminar vas a poder ordenar un pipeline para fallar rápido, paralelizar jobs, cachear dependencias y tratar los tests inestables. | 7 | — |
| 8 | `devops-construir-una-vez-desplegar-muchas` Construye una vez, despliega muchas | Al terminar vas a poder publicar una imagen etiquetada con el commit en un registro y promover el mismo artefacto de staging a producción. | 8 | — |

### Entrega y despliegue
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `devops-entornos-configuracion-y-secretos` Entornos, configuración y secretos | Al terminar vas a poder separar la configuración del código con variables de entorno y guardar los secretos fuera del repositorio. | 7 | — |
| 10 | `devops-health-checks-y-apagado-ordenado` Health checks y apagado ordenado | Al terminar vas a poder agregar endpoints de salud a una API y hacer que se apague sin cortar peticiones en curso. | 7 | — |
| 11 | `devops-estrategias-de-despliegue` Estrategias de despliegue | Al terminar vas a poder elegir entre rolling update, blue-green y canary según el riesgo y el costo de cada cambio. | 8 | — |
| 12 | `devops-feature-flags` Feature flags: desplegar no es lanzar | Al terminar vas a poder usar un feature flag para publicar código apagado y activarlo de forma gradual. | 7 | — |
| 13 | `devops-rollback-y-migraciones` Rollback y migraciones sin miedo | Al terminar vas a poder planear un rollback y escribir migraciones de base de datos compatibles hacia atrás con el patrón expandir y contraer. | 8 | — |

### Observabilidad
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 14 | `devops-que-es-observabilidad` Qué es la observabilidad | Al terminar vas a poder explicar qué pregunta responde cada señal (logs, métricas y trazas) y cuándo mirar cada una. | 6 | — |
| 15 | `devops-logs-estructurados` Logs estructurados | Al terminar vas a poder emitir logs en JSON con niveles bien elegidos, un identificador de correlación y sin datos sensibles. | 7 | — |
| 16 | `devops-metricas-red-y-percentiles` Métricas: RED y percentiles | Al terminar vas a poder elegir el tipo de métrica correcto, medir un servicio con el método RED y leer percentiles de latencia. | 8 | — |
| 17 | `devops-trazas-distribuidas-opentelemetry` Trazas distribuidas con OpenTelemetry | Al terminar vas a poder leer una traza para encontrar el cuello de botella de una petición y explicar cómo viaja el contexto entre servicios. | 8 | — |
| 18 | `devops-slo-y-alertas` SLO, presupuesto de error y alertas | Al terminar vas a poder definir un SLO para un servicio y diseñar alertas sobre síntomas con su runbook. | 8 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 19 | `devops-seguridad-del-pipeline` Seguridad del pipeline | Al terminar vas a poder reducir los permisos de un pipeline, evitar credenciales fijas con OIDC, fijar dependencias y escanear imágenes. | 8 | — |
| 20 | `devops-incidentes-y-postmortems` Incidentes y postmortems | Al terminar vas a poder seguir los pasos de respuesta a un incidente y escribir un postmortem sin culpas con acciones concretas. | 7 | — |
| 21 | `devops-metricas-dora` Medir la entrega: métricas DORA | Al terminar vas a poder medir cómo entrega software tu equipo con las cuatro métricas DORA y elegir qué mejorar primero. | 7 | — |
| 22 | `devops-errores-comunes` Errores comunes y lista de control | Al terminar vas a poder revisar un proyecto con una lista de control de producción y reconocer los errores de DevOps más frecuentes. | 7 | — |

## Ruta rápida
Si ya usas Docker y tienes un pipeline de CI que corre tests, empieza en `devops-construir-una-vez-desplegar-muchas`: desde ahí aparece lo que separa un pipeline «que corre tests» de una entrega confiable (artefactos inmutables, estrategias de despliegue, rollback) y después la observabilidad.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `docker-contenedores-desde-cero` | Lecciones 2, 3 y 4 (registros y etiquetas en la 8) → redirige a `devops-contenedores-en-cinco-minutos` |
| `pipelines-de-ci-cd` | Lecciones 5 a 8 (CI/CD, ejemplo de GitHub Actions, SHA), 11 y 12 (estrategias, feature flags), 13 (rollback y migraciones), 7 (tests flaky) y 9 (secretos) → redirige a `devops-tu-primer-pipeline` |
| `observabilidad-logs-metricas-y-trazas` | Lecciones 14 a 18 (logs, RED, percentiles, cardinalidad, trazas, OpenTelemetry, SLO, runbooks) → redirige a `devops-que-es-observabilidad` |

## Fuera de alcance
- Docker en detalle (redes, bind mounts, BuildKit, multi-arquitectura, límites de recursos): ruta de Docker.
- Workflows avanzados de GitHub Actions (matrices, workflows reutilizables, entornos con aprobación): ruta de GitHub Actions.
- Orquestación con Kubernetes (Deployments, probes, autoescalado): se nombra en despliegue y health checks; ruta de Kubernetes.
- Infraestructura como código (Terraform) y GitOps (Argo CD, Flux): se nombran como siguientes pasos; ruta de Terraform.
- Herramientas concretas de observabilidad (Prometheus, Grafana, Datadog, Loki, Jaeger) en profundidad: la ruta enseña los conceptos y OpenTelemetry, que funciona con cualquiera de ellas.
- Ingeniería del caos y gestión de capacidad: temas avanzados de SRE para después de esta ruta.
