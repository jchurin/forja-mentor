# Google Cloud desde cero

**Para quién:** personas que programan o están empezando y nunca usaron Google Cloud ni otra nube.  
**Al terminar vas a poder:** organizar proyectos y permisos de Google Cloud con mínimo privilegio y sin claves; desplegar una app en Cloud Run con su propia identidad, límites de escalado y secretos; elegir y conectar la base de datos, la mensajería y el almacenamiento adecuados para cada parte de una app; operar en producción con logs, alertas, despliegue continuo, costos controlados y guardarraíles.  
**Antes conviene:** Fundamentos de programación, HTTP y APIs y Docker (para las lecciones de Cloud Run).  
**Duración estimada:** 3 horas y 20 minutos (200 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `gcp-que-es-google-cloud-y-como-se-paga` Qué es Google Cloud y cómo se paga | Al terminar vas a poder explicar qué ofrece Google Cloud, qué es una cuenta de facturación y por qué crear un presupuesto con alertas el primer día. | 7 | — |
| 2 | `gcp-organizacion-carpetas-y-proyectos` Proyectos, carpetas y organización | Al terminar vas a poder ubicar un recurso en la jerarquía de Google Cloud y decidir cuántos proyectos crear para una app. | 8 | — |
| 3 | `gcp-regiones-zonas-y-recursos-globales` Regiones, zonas y recursos globales | Al terminar vas a poder elegir una región para un proyecto y decir si un recurso es zonal, regional o global. | 7 | — |
| 4 | `gcp-gcloud-cloud-shell-y-apis` gcloud, Cloud Shell y las APIs | Al terminar vas a poder usar `gcloud` para elegir proyecto y región, habilitar una API y cambiar de entorno sin equivocarte. | 8 | — |

### Quién puede hacer qué: IAM
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `gcp-iam-principales-roles-y-politicas` IAM: principales, roles y políticas | Al terminar vas a poder leer una política de IAM y decir quién puede hacer qué, y sobre qué recurso. | 8 | — |
| 6 | `gcp-cuentas-de-servicio-sin-claves` Cuentas de servicio: la identidad de tu app | Al terminar vas a poder crear una cuenta de servicio para una app y explicar por qué no hace falta una clave JSON para usarla. | 8 | — |
| 7 | `gcp-iam-minimo-privilegio` Mínimo privilegio en la práctica | Al terminar vas a poder limpiar una política de IAM con roles amplios y reemplazarlos por roles predefinidos, a grupos y sobre el recurso justo. | 9 | `gcp-politica-iam-sin-roles-basicos` |

### Guardar archivos: Cloud Storage
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 8 | `gcp-cloud-storage-buckets-clases-y-ciclo-de-vida` Cloud Storage: buckets, clases y ciclo de vida | Al terminar vas a poder crear un bucket en la ubicación correcta y diseñar reglas de ciclo de vida para archivos viejos y versiones. | 8 | — |
| 9 | `gcp-cloud-storage-acceso-seguro-y-urls-firmadas` Buckets privados y URLs firmadas | Al terminar vas a poder mantener un bucket privado y dar acceso temporal a un archivo con una URL firmada. | 8 | — |

### Redes
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 10 | `gcp-vpc-global-y-subredes` VPC: una red global con subredes regionales | Al terminar vas a poder diseñar una VPC en modo personalizado con subredes, salida por Cloud NAT y acceso privado a las APIs de Google. | 8 | — |
| 11 | `gcp-reglas-de-firewall` Reglas de firewall: quién entra y quién sale | Al terminar vas a poder leer y escribir reglas de firewall que dejen pasar solo el tráfico necesario, sin abrir SSH a internet. | 8 | — |
| 12 | `gcp-balanceador-de-carga-y-cloud-armor` Balanceador de carga y Cloud Armor | Al terminar vas a poder explicar el recorrido de una visita a través del balanceador global hasta tu app y por qué protegerlo con Cloud Armor. | 8 | — |

### Dónde corre tu app
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 13 | `gcp-cloud-run-tu-contenedor-en-una-url` Cloud Run: tu contenedor en una URL | Al terminar vas a poder desplegar un contenedor en Cloud Run desde Artifact Registry y explicar qué es una revisión. | 8 | — |
| 14 | `gcp-cloud-run-escalado-e-identidad` Cloud Run en serio: escalado, identidad y acceso | Al terminar vas a poder configurar un servicio de Cloud Run con su propia cuenta de servicio, sin acceso anónimo y con límites de escalado. | 9 | `gcp-gcloud-cloud-run-minimo-privilegio` |
| 15 | `gcp-cloud-run-functions-y-eventarc` Cloud Run functions y eventos | Al terminar vas a poder escribir una función que reaccione a un archivo nuevo en un bucket y explicar por qué debe ser idempotente. | 8 | — |
| 16 | `gcp-compute-engine-y-gke` Cuando Cloud Run no alcanza: Compute Engine y GKE | Al terminar vas a poder decidir entre Cloud Run, una VM de Compute Engine y GKE para un caso concreto. | 9 | — |

### Datos y mensajes
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `gcp-cloud-sql-base-relacional-gestionada` Cloud SQL: tu base relacional gestionada | Al terminar vas a poder crear una instancia de Cloud SQL segura y conectar tu app sin contraseña y sin agotar conexiones. | 9 | — |
| 18 | `gcp-firestore-spanner-y-como-elegir` Firestore, Spanner y cómo elegir base de datos | Al terminar vas a poder elegir entre Cloud SQL, Firestore, Spanner y otras opciones según cómo tu app lee y escribe datos. | 8 | — |
| 19 | `gcp-pub-sub-mensajeria-y-eventos` Pub/Sub: mensajes entre servicios | Al terminar vas a poder diseñar un tema con suscripciones, reintentos y cola de mensajes fallidos, y escribir un consumidor idempotente. | 9 | — |
| 20 | `gcp-bigquery-analitica-a-escala` BigQuery: analítica sin servidores | Al terminar vas a poder crear una tabla particionada y escribir consultas que lean solo lo necesario para no pagar de más. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `gcp-observabilidad-cloud-logging-y-monitoring` Saber qué pasa: logs, métricas y trazas | Al terminar vas a poder escribir logs estructurados, buscarlos en Cloud Logging y proponer una alerta útil para tu servicio. | 9 | — |
| 22 | `gcp-secret-manager-y-cloud-kms` Secretos y cifrado: Secret Manager y Cloud KMS | Al terminar vas a poder guardar un secreto en Secret Manager, dárselo a Cloud Run y cifrar un bucket con una clave propia. | 9 | `gcp-cloud-run-servicio-yaml`, `gcp-bucket-cmek-y-ciclo-de-vida` |
| 23 | `gcp-del-commit-a-produccion` Del commit a producción: Cloud Build, Terraform y despliegues sin claves | Al terminar vas a poder leer un pipeline de Cloud Build que prueba, construye y despliega, y explicar cómo se autentica sin claves. | 9 | `gcp-cloud-build-pipeline-seguro` |
| 24 | `gcp-costos-guardarrailes-y-errores-comunes` Costos, guardarraíles y errores típicos | Al terminar vas a poder encontrar de dónde sale un gasto inesperado, aplicar políticas de organización básicas y evitar los errores más comunes en producción. | 9 | — |

## Ruta rápida
Si ya usaste otra nube y entiendes qué son una región, un servidor y un bucket, empieza en `gcp-iam-principales-roles-y-politicas`: el modelo de permisos y las cuentas de servicio son lo que más cambia en Google Cloud, y el resto de la ruta se apoya en ellos. Repasa por encima `gcp-organizacion-carpetas-y-proyectos`, porque el proyecto es la unidad de todo.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `gcp-jerarquia-de-recursos-proyectos-y-regiones` | `gcp-organizacion-carpetas-y-proyectos` (más regiones en `gcp-regiones-zonas-y-recursos-globales` y gcloud en `gcp-gcloud-cloud-shell-y-apis`) |
| `gcp-iam-cuentas-de-servicio-y-workload-identity` | `gcp-cuentas-de-servicio-sin-claves` (más `gcp-iam-principales-roles-y-politicas` y `gcp-iam-minimo-privilegio`; Workload Identity Federation en `gcp-del-commit-a-produccion`) |
| `gcp-vpc-firewall-y-balanceo-de-carga` | `gcp-vpc-global-y-subredes` (más `gcp-reglas-de-firewall` y `gcp-balanceador-de-carga-y-cloud-armor`) |
| `gcp-cloud-run-y-cloud-run-functions` | `gcp-cloud-run-tu-contenedor-en-una-url` (más `gcp-cloud-run-escalado-e-identidad` y `gcp-cloud-run-functions-y-eventarc`) |
| `gcp-compute-engine-y-gke` | Mismo slug, reescrita |
| `gcp-cloud-storage-buckets-y-seguridad` | `gcp-cloud-storage-buckets-clases-y-ciclo-de-vida` (más `gcp-cloud-storage-acceso-seguro-y-urls-firmadas`) |
| `gcp-bases-de-datos-cloud-sql-spanner-y-firestore` | `gcp-cloud-sql-base-relacional-gestionada` (más `gcp-firestore-spanner-y-como-elegir`) |
| `gcp-bigquery-analitica-a-escala` | Mismo slug, reescrita |
| `gcp-pub-sub-mensajeria-y-eventos` | Mismo slug, reescrita |
| `gcp-observabilidad-cloud-logging-y-monitoring` | Mismo slug, reescrita |
| `gcp-seguridad-secret-manager-kms-y-security-command-center` | `gcp-secret-manager-y-cloud-kms` (políticas de organización y Security Command Center en `gcp-costos-guardarrailes-y-errores-comunes`) |
| `gcp-costos-iac-y-despliegue-en-produccion` | `gcp-del-commit-a-produccion` (costos en `gcp-costos-guardarrailes-y-errores-comunes`) |

## Fuera de alcance
Certificaciones; IA en Google Cloud (Vertex AI, Gemini), que se ven en las rutas de IA de Forja; redes híbridas avanzadas (Cloud VPN, Interconnect, Network Connectivity Center), VPC Service Controls y Shared VPC más allá de una mención; AlloyDB, Bigtable y Memorystore en detalle; Kubernetes a fondo (ruta de Kubernetes) y Terraform a fondo (ruta de Terraform); Cloud Deploy y Binary Authorization, que solo se mencionan. Las pruebas de la app en sí se ven en la ruta de Testing; acá se cubren los emuladores, las pruebas en el pipeline y los despliegues graduales.
