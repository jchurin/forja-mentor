# Kubernetes desde cero

**Para quién:** personas que programan y ya usan contenedores (o terminaron la ruta de Docker), pero nunca usaron Kubernetes, o que lo usan copiando YAML sin entender qué pasa.  
**Al terminar vas a poder:** desplegar una app con Deployments, Services, ConfigMaps y Secrets, y actualizarla sin cortes con rollback; exponerla a internet con Gateway API; dejarla sana y estable con probes, requests y limits, apagado ordenado y autoescalado; manejar datos con PVCs y StatefulSets, y tareas con Jobs y CronJobs; asegurarla con RBAC, NetworkPolicies y Pod Security, diagnosticar los fallos más comunes y llevar cambios a producción con validación en CI y GitOps.  
**Antes conviene:** Docker desde cero (imágenes y contenedores). Linux y HTTP y APIs ayudan; la ruta explica cada término nuevo.  
**Duración estimada:** 3 h 18 min (198 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `kubernetes-por-que-existe-kubernetes` Por qué existe Kubernetes | Al terminar vas a poder explicar qué problema resuelve Kubernetes y qué significa que trabaje con un «estado deseado». | 7 | — |
| 2 | `kubernetes-como-esta-hecho-un-cluster` Cómo está hecho un clúster | Al terminar vas a poder nombrar las piezas de un clúster y seguir el camino de un pedido hasta que tu contenedor arranca. | 8 | — |
| 3 | `kubernetes-tu-primer-cluster-con-kubectl` Tu primer clúster con kubectl | Al terminar vas a poder crear un clúster local, consultarlo con kubectl y trabajar en el namespace y el clúster correctos. | 8 | — |
| 4 | `kubernetes-manifiestos-y-estado-deseado` Manifiestos: el estado deseado en un archivo | Al terminar vas a poder leer las partes de un manifiesto, aplicarlo con `kubectl apply` y explicar por qué el modo declarativo evita sorpresas. | 8 | — |

### Tus aplicaciones en el clúster
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `kubernetes-pods-y-labels` Pods y labels | Al terminar vas a poder crear un Pod, revisar su estado y sus logs, y elegir Pods con labels y selectores. | 8 | — |
| 6 | `kubernetes-deployments-y-replicas` Deployments: copias que se cuidan solas | Al terminar vas a poder escribir un Deployment con varias réplicas y explicar cómo Kubernetes las mantiene vivas. | 8 | `kubernetes-deployment-basico` |
| 7 | `kubernetes-rolling-updates-y-rollbacks` Actualizar sin cortes y volver atrás | Al terminar vas a poder configurar una actualización gradual sin perder capacidad y deshacerla si la versión nueva falla. | 8 | — |

### Conectar y configurar
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 8 | `kubernetes-services-direccion-estable` Services: una dirección fija para Pods que cambian | Al terminar vas a poder crear un Service para un Deployment y llamarlo por su nombre desde otro Pod. | 8 | — |
| 9 | `kubernetes-exponer-tu-app-ingress-y-gateway-api` Abrir tu app a internet: Ingress y Gateway API | Al terminar vas a poder elegir cómo exponer una app HTTP y escribir una HTTPRoute por dominio y camino. | 9 | — |
| 10 | `kubernetes-configmaps-configuracion-fuera-de-la-imagen` ConfigMaps: la configuración fuera de la imagen | Al terminar vas a poder crear un ConfigMap, pasarlo como variables o archivo y hacer que un cambio llegue a los Pods. | 8 | — |
| 11 | `kubernetes-secrets-datos-sensibles` Secrets: contraseñas y claves | Al terminar vas a poder pasar una contraseña a tu app con un Secret y explicar qué medidas lo protegen de verdad. | 8 | `kubernetes-configmap-y-secret` |

### Apps sanas y estables
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `kubernetes-probes-de-salud` Probes: ¿tu app está viva y lista? | Al terminar vas a poder configurar las tres probes y evitar que una falla pequeña se vuelva una caída total. | 8 | — |
| 13 | `kubernetes-requests-limits-y-qos` Requests, limits y clases de QoS | Al terminar vas a poder definir requests y limits y diagnosticar un OOMKilled o una app frenada por CPU. | 9 | `kubernetes-deployment-y-service` |
| 14 | `kubernetes-init-containers-sidecars-y-apagado` Init containers, sidecars y apagado ordenado | Al terminar vas a poder agregar un init container y un sidecar nativo, y configurar el apagado para que un rollout no corte peticiones. | 8 | — |

### Datos, tareas y escalado
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 15 | `kubernetes-volumenes-persistentes` Volúmenes: datos que sobreviven al Pod | Al terminar vas a poder pedir un disco con un PVC, montarlo y elegir sus opciones sin perder datos por accidente. | 8 | — |
| 16 | `kubernetes-statefulsets-identidad-y-datos` StatefulSets: réplicas con nombre y disco propios | Al terminar vas a poder diferenciar un StatefulSet de un Deployment y decidir si correr una base de datos en el clúster. | 8 | — |
| 17 | `kubernetes-daemonsets-jobs-y-cronjobs` DaemonSets, Jobs y CronJobs | Al terminar vas a poder elegir el objeto para un agente por nodo, una tarea única o una programada, y escribir un CronJob seguro. | 8 | — |
| 18 | `kubernetes-autoescalado-hpa-y-nodos` Autoescalado: más copias y más máquinas | Al terminar vas a poder configurar un HPA por CPU y combinarlo con el escalado de nodos y los PodDisruptionBudgets. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 19 | `kubernetes-helm-y-kustomize` Helm y Kustomize: un manifiesto, varios entornos | Al terminar vas a poder armar un overlay con Kustomize, instalar un chart con Helm y elegir la herramienta para cada caso. | 9 | — |
| 20 | `kubernetes-rbac-y-service-accounts` RBAC: quién puede hacer qué en el clúster | Al terminar vas a poder crear un Role y un RoleBinding de mínimo privilegio y comprobarlos con `kubectl auth can-i`. | 8 | — |
| 21 | `kubernetes-networkpolicies-denegar-por-defecto` NetworkPolicies: quién puede hablar con quién | Al terminar vas a poder denegar todo el tráfico entrante en un namespace y permitir solo frontend → API. | 8 | `kubernetes-networkpolicy-y-rbac` |
| 22 | `kubernetes-pod-security-y-securitycontext` Pod Security: contenedores con lo mínimo | Al terminar vas a poder escribir un `securityContext` que cumpla restricted y activarlo en un namespace sin romper lo que corre. | 9 | `kubernetes-pod-endurecido` |
| 23 | `kubernetes-diagnosticar-pods-que-fallan` Diagnosticar Pods que fallan | Al terminar vas a poder seguir un método para diagnosticar Pods y Services que fallan y reconocer los estados de error más comunes. | 9 | — |
| 24 | `kubernetes-produccion-validar-desplegar-y-observar` En producción: validar, desplegar y observar | Al terminar vas a poder diseñar el camino de un cambio desde el pull request hasta el clúster, con validación en CI, GitOps y observabilidad. | 9 | — |

## Ruta rápida
Si ya despliegas apps con Deployments, Services y ConfigMaps, empieza en `kubernetes-probes-de-salud`: desde ahí aparece lo que separa un clúster que «funciona» de uno listo para producción (probes, recursos, apagado ordenado, datos, escalado y seguridad).

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `kubernetes-arquitectura-y-control-plane` | Lecciones 1–4 (kubectl, namespaces y modo declarativo en la 3 y la 4) → redirige a `kubernetes-como-esta-hecho-un-cluster` |
| `kubernetes-pods-la-unidad-minima` | Lección 5; init containers, sidecars y SIGTERM en la 14 → redirige a `kubernetes-pods-y-labels` |
| `kubernetes-deployments-y-replicasets` | Lecciones 6 y 7 (PDB y topología en la 18 y la 24) → redirige a `kubernetes-deployments-y-replicas` |
| `kubernetes-services-y-dns` | Lección 8; NodePort y LoadBalancer en la 9 → redirige a `kubernetes-services-direccion-estable` |
| `kubernetes-ingress-y-gateway-api` | Lección 9 → redirige a `kubernetes-exponer-tu-app-ingress-y-gateway-api` |
| `kubernetes-configmaps-y-secrets` | Lecciones 10 y 11 → redirige a `kubernetes-configmaps-configuracion-fuera-de-la-imagen` |
| `kubernetes-probes-recursos-y-qos` | Lecciones 12 y 13 (LimitRange y ResourceQuota en la 13) → redirige a `kubernetes-probes-de-salud` |
| `kubernetes-almacenamiento-y-statefulsets` | Lecciones 15 y 16 → redirige a `kubernetes-volumenes-persistentes` |
| `kubernetes-daemonsets-jobs-y-autoescalado` | Lecciones 17 y 18 → redirige a `kubernetes-daemonsets-jobs-y-cronjobs` |
| `kubernetes-helm-y-kustomize` | Se mantiene el slug (mismo tema, reescrita); la validación en CI pasó a la 24 |
| `kubernetes-seguridad-rbac-networkpolicies-y-pod-security` | Lecciones 20, 21 y 22 → redirige a `kubernetes-rbac-y-service-accounts` |
| `kubernetes-observabilidad-y-troubleshooting` | Lecciones 23 y 24 → redirige a `kubernetes-diagnosticar-pods-que-fallan` |

## Fuera de alcance
- Instalar y operar el control plane a mano (kubeadm, backups de etcd, actualizar versiones del clúster): la lección 2 explica las piezas y recomienda servicios gestionados (EKS, GKE, AKS); las rutas de AWS, Azure y GCP cubren cada uno.
- Afinidades, taints y tolerations, y `topologySpreadConstraints` en detalle: se nombran donde aparecen (DaemonSets, StatefulSets, diagnóstico de Pending) sin práctica propia.
- Service mesh (Istio, Linkerd), escribir operadores y CustomResourceDefinitions propios: se nombran los operadores como forma de correr bases de datos; son temas de especialización.
- Estrategias avanzadas de despliegue (Argo Rollouts, Flagger) y el detalle de Argo CD o Flux: la lección 24 muestra el flujo GitOps; los pipelines completos están en GitHub Actions y en Docker, CI/CD y observabilidad.
- Prometheus, Grafana y OpenTelemetry en profundidad: se presentan en la lección 24; el detalle está en Docker, CI/CD y observabilidad.
- Detalles de versión que cambian rápido (internals de kube-proxy, IPVS/nftables, eBPF, redimensionar Pods en caliente): se explican los conceptos sin atarlos a una versión.
