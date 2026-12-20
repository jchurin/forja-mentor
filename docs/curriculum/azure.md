# Microsoft Azure desde cero

**Para quién:** personas que programan (o están empezando) y nunca usaron Azure ni otra nube, o que entran al portal y copian comandos sin entender qué crean.  
**Al terminar vas a poder:** ubicar cualquier recurso en la jerarquía de Azure y manejarlo con la CLI `az`; dar permisos con RBAC e identidades administradas, sin contraseñas ni claves en el código; guardar archivos y datos de forma segura (Storage, Azure SQL, Cosmos DB) dentro de una red privada; elegir dónde corre una app (VM, App Service, Functions, Container Apps o AKS) y conectar sus partes con mensajería; operar en producción con observabilidad, Key Vault, Bicep, Azure Policy y presupuestos.  
**Antes conviene:** Fundamentos de programación y HTTP y APIs. Linux y Docker ayudan en las lecciones de máquinas virtuales y contenedores.  
**Duración estimada:** 3 horas y 21 minutos (201 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `azure-que-es-azure-y-como-se-paga` Qué es Azure y cómo se paga | Al terminar vas a poder explicar qué tipo de servicios ofrece Azure, cómo se cobra cada uno y por qué crear un presupuesto con alertas el primer día. | 7 | — |
| 2 | `azure-tenants-suscripciones-y-grupos-de-recursos` Cómo se organiza todo: tenant, suscripciones y grupos de recursos | Al terminar vas a poder ubicar un recurso en la jerarquía de Azure y decidir en qué grupo de recursos va cada parte de una app. | 8 | — |
| 3 | `azure-regiones-y-zonas-de-disponibilidad` Regiones y zonas de disponibilidad | Al terminar vas a poder elegir una región para un proyecto y explicar la diferencia entre un recurso zonal y uno redundante por zona. | 7 | — |
| 4 | `azure-cli-y-resource-manager` La CLI `az` y Azure Resource Manager | Al terminar vas a poder iniciar sesión, elegir suscripción, crear y consultar recursos con `az`, y proteger lo crítico con un bloqueo. | 8 | — |

### Quién puede hacer qué
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `azure-entra-id-y-rbac` Entra ID y RBAC: quién eres y qué puedes hacer | Al terminar vas a poder distinguir autenticación de autorización y armar una asignación de rol con principal, rol y alcance. | 9 | — |
| 6 | `azure-identidades-administradas` Identidades administradas: apps sin contraseñas | Al terminar vas a poder conectar una app a un servicio de Azure con una identidad administrada y `DefaultAzureCredential`, sin guardar claves. | 8 | — |
| 7 | `azure-roles-personalizados-y-minimo-privilegio` Roles personalizados y mínimo privilegio | Al terminar vas a poder escribir un rol personalizado con solo las acciones necesarias y detectar uno que permite escalar privilegios. | 8 | `azure-rol-personalizado-minimo` |

### Guardar archivos: Azure Storage
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 8 | `azure-storage-cuentas-y-blobs` Azure Storage: cuentas, contenedores y blobs | Al terminar vas a poder crear una cuenta de almacenamiento, elegir su redundancia y subir un archivo con tu identidad. | 8 | — |
| 9 | `azure-storage-acceso-seguro` Acceso seguro a Storage: Entra ID, claves y SAS | Al terminar vas a poder elegir cómo autorizar el acceso a tus blobs y compartir un archivo puntual con una SAS de corta duración. | 8 | `azure-cli-storage-seguro` |
| 10 | `azure-storage-niveles-y-ciclo-de-vida` Niveles de acceso, ciclo de vida y protección de datos | Al terminar vas a poder elegir un nivel de acceso según cuánto se lee un archivo, escribir una regla de ciclo de vida y activar versionado y borrado suave. | 8 | — |

### Redes privadas
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 11 | `azure-vnet-y-subredes` VNet y subredes: tu red privada | Al terminar vas a poder planificar el rango de una VNet y sus subredes sin solapamientos, y explicar qué hace el peering. | 8 | — |
| 12 | `azure-nsg-reglas-de-red` NSG: las reglas de quién entra y quién no | Al terminar vas a poder leer y escribir las reglas de un NSG para un servidor web sin abrir SSH ni RDP a internet. | 8 | — |
| 13 | `azure-private-endpoints-y-dns-privado` Private Endpoints: servicios sin puerta a internet | Al terminar vas a poder explicar el recorrido de una conexión por un Private Endpoint y por qué sin su zona DNS privada no funciona. | 8 | — |

### Dónde corre tu app
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 14 | `azure-maquinas-virtuales-y-opciones-de-computo` Máquinas virtuales y el abanico de opciones de cómputo | Al terminar vas a poder elegir entre una VM, App Service, Functions o contenedores para un caso concreto y crear una VM sin IP pública. | 8 | — |
| 15 | `azure-app-service-tu-web-app` App Service: publicar tu web app | Al terminar vas a poder crear una web app con configuración segura y publicar una versión nueva sin cortes usando slots. | 9 | — |
| 16 | `azure-functions-codigo-por-eventos` Azure Functions: código que reacciona a eventos | Al terminar vas a poder leer una función con su trigger, escribir un handler idempotente y elegir el plan adecuado. | 8 | — |
| 17 | `azure-contenedores-acr-container-apps-y-aks` Contenedores: Container Registry, Container Apps y AKS | Al terminar vas a poder publicar una imagen en ACR, desplegarla en Container Apps y decidir cuándo hace falta AKS. | 9 | — |

### Datos y mensajes
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 18 | `azure-sql-y-postgresql-gestionados` Bases relacionales gestionadas: Azure SQL y PostgreSQL | Al terminar vas a poder elegir una base relacional gestionada, conectarle tu app sin contraseña y explicar cómo se recupera de un error. | 9 | — |
| 19 | `azure-cosmos-db-y-clave-de-particion` Cosmos DB y la clave de partición | Al terminar vas a poder decidir si un caso pide Cosmos DB, proponer una buena clave de partición y elegir un nivel de consistencia. | 9 | — |
| 20 | `azure-mensajeria-service-bus-event-grid-y-event-hubs` Mensajería: Service Bus, Event Grid y Event Hubs | Al terminar vas a poder elegir el servicio de mensajería adecuado para un caso y procesar mensajes de Service Bus de forma idempotente. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 21 | `azure-monitor-logs-kql-y-alertas` Observabilidad: Azure Monitor, KQL y alertas | Al terminar vas a poder enviar los logs de un recurso a Log Analytics, escribir una consulta KQL corta y definir una alerta útil. | 9 | — |
| 22 | `azure-key-vault-y-defender-for-cloud` Secretos y postura de seguridad: Key Vault y Defender for Cloud | Al terminar vas a poder guardar y usar un secreto desde Key Vault sin copiarlo, y priorizar los errores de seguridad más comunes. | 9 | — |
| 23 | `azure-bicep-infraestructura-como-codigo` Infraestructura como código con Bicep | Al terminar vas a poder leer un archivo Bicep, revisar sus cambios con `what-if` y desplegarlo desde GitHub Actions sin secretos guardados. | 10 | `azure-arm-app-service-segura`, `azure-bicep-storage-private-endpoint` |
| 24 | `azure-policy-y-costos` Gobierno y costos: Azure Policy y presupuestos | Al terminar vas a poder escribir una política que bloquee configuraciones no permitidas, desplegarla sin romper a otros equipos y controlar el gasto con etiquetas y presupuestos. | 9 | `azure-policy-storage-https-tls` |

## Ruta rápida
Si ya usaste otra nube (AWS o Google Cloud) o el portal de Azure y entiendes suscripciones, grupos de recursos y regiones, empieza en `azure-entra-id-y-rbac`: el modelo de permisos de Azure (rol + principal + alcance, plano de control frente a plano de datos) es lo que más cambia respecto de otras nubes y todo lo demás se apoya en él.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `azure-suscripciones-grupos-de-recursos-y-regiones` | `azure-tenants-suscripciones-y-grupos-de-recursos` (más `azure-regiones-y-zonas-de-disponibilidad` y `azure-cli-y-resource-manager`) |
| `azure-entra-id-rbac-e-identidades-administradas` | `azure-entra-id-y-rbac` (más `azure-identidades-administradas` y `azure-roles-personalizados-y-minimo-privilegio`) |
| `azure-redes-vnet-nsg-y-private-link` | `azure-vnet-y-subredes` (más `azure-nsg-reglas-de-red` y `azure-private-endpoints-y-dns-privado`) |
| `azure-computo-vms-app-service-y-functions` | `azure-maquinas-virtuales-y-opciones-de-computo` (más `azure-app-service-tu-web-app` y `azure-functions-codigo-por-eventos`) |
| `azure-contenedores-container-apps-y-aks` | `azure-contenedores-acr-container-apps-y-aks` |
| `azure-storage-blobs-colas-y-seguridad` | `azure-storage-cuentas-y-blobs` (más `azure-storage-acceso-seguro` y `azure-storage-niveles-y-ciclo-de-vida`) |
| `azure-bases-de-datos-azure-sql-y-cosmos-db` | `azure-sql-y-postgresql-gestionados` (más `azure-cosmos-db-y-clave-de-particion`) |
| `azure-mensajeria-service-bus-y-event-grid` | `azure-mensajeria-service-bus-event-grid-y-event-hubs` |
| `azure-infraestructura-como-codigo-bicep-y-arm` | `azure-bicep-infraestructura-como-codigo` |
| `azure-monitor-application-insights-y-kql` | `azure-monitor-logs-kql-y-alertas` |
| `azure-seguridad-key-vault-y-defender-for-cloud` | `azure-key-vault-y-defender-for-cloud` |
| `azure-gobierno-azure-policy-y-costos` | `azure-policy-y-costos` |

## Fuera de alcance
Certificaciones (AZ-900, AZ-104, AZ-204), redes híbridas a fondo (VPN, ExpressRoute, Virtual WAN, Azure Firewall), landing zones empresariales completas del Cloud Adoption Framework (se presentan en una frase), servicios de datos y analítica (Synapse, Fabric, Data Factory), Azure OpenAI y Azure AI Foundry, Azure DevOps Pipelines (se usa GitHub Actions) y Microsoft Sentinel. Kubernetes a fondo se ve en la ruta de Kubernetes, Terraform en la suya y GitHub Actions en la suya; las apps con modelos de lenguaje, en las rutas de IA.
