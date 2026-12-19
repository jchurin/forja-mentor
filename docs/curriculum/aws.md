# AWS desde cero

**Para quién:** personas que programan o están empezando y nunca usaron AWS ni otra nube.  
**Al terminar vas a poder:** explicar cómo se organiza AWS y cómo se cobra; proteger una cuenta y dar permisos con mínimo privilegio; elegir entre servidores, contenedores y serverless para una app; diseñar una red con subredes públicas y privadas y una base de datos gestionada; operar con costos, observabilidad e infraestructura como código.  
**Antes conviene:** Fundamentos de programación y HTTP y APIs.  
**Duración estimada:** 3.5 horas (208 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `aws-que-es-la-nube` Qué es la nube (y por qué existe) | Al terminar vas a poder explicar con tus palabras qué es la nube y por qué una empresa la usaría en lugar de comprar sus propias computadoras. | 6 | — |
| 2 | `aws-que-es-aws-y-como-se-paga` Qué es AWS y cómo se paga | Al terminar vas a poder explicar qué tipo de cosas ofrece AWS y leer, en palabras, de dónde sale cada línea de una factura. | 7 | — |
| 3 | `aws-regiones-y-zonas-de-disponibilidad` Regiones y zonas de disponibilidad | Al terminar vas a poder elegir una región de AWS para un proyecto y explicar por qué conviene repartir tu app en al menos dos zonas de disponibilidad. | 7 | — |
| 4 | `aws-tu-cuenta-segura-desde-el-dia-uno` Tu cuenta segura desde el primer día | Al terminar vas a poder dejar una cuenta nueva de AWS protegida con verificación en dos pasos, una identidad de uso diario y una alerta de gastos por email. | 8 | — |

### Quién puede hacer qué: IAM
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `aws-iam-usuarios-grupos-y-politicas` IAM: usuarios, grupos y políticas | Al terminar vas a poder explicar la diferencia entre una identidad y una política, y organizar los permisos de un equipo pequeño con grupos. | 7 | — |
| 6 | `aws-iam-leer-una-politica` Cómo leer una política de permisos | Al terminar vas a poder leer una política de IAM corta y decir con tus palabras qué permite, sobre qué y si es demasiado amplia. | 9 | `aws-politica-solo-lectura-s3` |
| 7 | `aws-iam-roles-permisos-prestados` Roles: permisos prestados | Al terminar vas a poder explicar qué es un rol y decidir cuándo usar un rol en lugar de una clave de acceso. | 7 | — |
| 8 | `aws-iam-minimo-privilegio` Mínimo privilegio en la práctica | Al terminar vas a poder convertir una política demasiado amplia en una que permita solo las acciones y los recursos que la app necesita. | 8 | `aws-politica-iam-minimo-privilegio` |

### Guardar archivos: S3
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `aws-s3-buckets-y-objetos` S3: buckets y objetos | Al terminar vas a poder explicar cómo se organizan los archivos en S3 y decidir qué partes de una app conviene guardar ahí. | 7 | — |
| 10 | `aws-s3-privado-por-defecto` S3 es privado por defecto (y así debe quedar) | Al terminar vas a poder mantener un bucket privado y compartir un archivo puntual de forma segura con una URL prefirmada. | 8 | `aws-politica-de-bucket-segura` |
| 11 | `aws-s3-clases-y-ciclo-de-vida` Clases de almacenamiento y ciclo de vida | Al terminar vas a poder elegir una clase de almacenamiento según cuánto se lee un archivo y diseñar una regla de ciclo de vida para archivos viejos. | 7 | — |

### Servidores y redes
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 12 | `aws-ec2-tu-primer-servidor` EC2: tu primer servidor en la nube | Al terminar vas a poder elegir el tamaño, el sistema operativo y la zona de un servidor en AWS, y decidir cuándo detenerlo y cuándo eliminarlo. | 8 | — |
| 13 | `aws-security-groups-el-firewall` Security groups: el portero de tu servidor | Al terminar vas a poder leer y escribir las reglas de un security group para un servidor web, permitiendo solo las conexiones necesarias. | 8 | `aws-security-group-web` |
| 14 | `aws-vpc-tu-red-privada` VPC: tu red privada dentro de AWS | Al terminar vas a poder explicar qué es una VPC, qué hace el internet gateway y por qué cada cuenta ya trae una VPC por defecto. | 7 | — |
| 15 | `aws-subredes-publicas-y-privadas` Subredes públicas y privadas | Al terminar vas a poder decidir en qué subred va cada parte de una app y explicar qué hace que una subred sea pública o privada. | 8 | — |
| 16 | `aws-balanceador-y-auto-scaling` Balanceador de carga y Auto Scaling | Al terminar vas a poder explicar cómo un balanceador de carga reparte visitas entre servidores en dos zonas y configurar en palabras un grupo de Auto Scaling para un pico semanal. | 8 | — |

### Bases de datos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `aws-rds-bases-relacionales-gestionadas` RDS: bases de datos sin administrarlas tú | Al terminar vas a poder decidir entre instalar una base de datos en EC2 o usar RDS, y ubicarla de forma segura dentro de tu VPC. | 8 | — |
| 18 | `aws-dynamodb-y-cuando-elegirla` DynamoDB y cuándo elegirla | Al terminar vas a poder elegir entre RDS y DynamoDB para un caso concreto y proponer una clave de partición simple para una tabla. | 8 | — |

### Serverless y contenedores
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 19 | `aws-lambda-codigo-sin-servidores` Lambda: tu código sin administrar servidores | Al terminar vas a poder leer una función Lambda corta, explicar qué evento la activa y decidir si Lambda conviene para un caso concreto. | 8 | — |
| 20 | `aws-api-gateway-tu-primera-api` API Gateway: tu primera API | Al terminar vas a poder explicar el recorrido de un pedido a través de API Gateway, Lambda y DynamoDB, y nombrar dos formas de proteger una API. | 8 | — |
| 21 | `aws-colas-y-eventos` Colas y eventos: SQS, SNS y EventBridge | Al terminar vas a poder decidir si una tarea de tu app conviene mandarla a una cola (SQS), a un aviso para muchos (SNS) o a una regla de eventos (EventBridge). | 8 | `aws-sam-lambda-con-cola-y-dlq` |
| 22 | `aws-contenedores-ecs-y-fargate` Contenedores en AWS: ECS y Fargate | Al terminar vas a poder elegir entre Lambda, Fargate y EC2 para una app concreta y explicar qué hace ECS con tus contenedores. | 8 | `aws-task-definition-fargate-segura` |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 23 | `aws-observabilidad-cloudwatch-y-cloudtrail` Saber qué pasa: CloudWatch y CloudTrail | Al terminar vas a poder decidir si un problema se investiga con los logs, las métricas o CloudTrail, y describir una alarma útil para tu app. | 7 | — |
| 24 | `aws-secretos-y-cifrado` Secretos y cifrado: Secrets Manager y KMS | Al terminar vas a poder explicar dónde guardar la contraseña de tu base de datos y decidir qué datos de tu app conviene cifrar con KMS. | 8 | — |
| 25 | `aws-infraestructura-como-codigo` Infraestructura como código | Al terminar vas a poder leer una plantilla corta de CloudFormation y explicar cómo desplegarla desde GitHub Actions sin guardar claves de AWS. | 9 | `aws-cloudformation-bucket-seguro`, `aws-politica-de-confianza-oidc` |
| 26 | `aws-costos-sin-sorpresas` Costos sin sorpresas | Al terminar vas a poder encontrar qué servicio genera un gasto inesperado y aplicar una lista de control para que no vuelva a pasar. | 7 | — |
| 27 | `aws-arquitectura-de-una-app-completa` Todo junto: la arquitectura de una app real | Al terminar vas a poder dibujar y explicar la arquitectura completa de una app web en AWS, diciendo para qué está cada pieza. | 9 | — |

## Ruta rápida
Si ya usaste la consola de AWS y entiendes regiones, cuentas y usuarios de IAM, puedes empezar directamente por permisos de mínimo privilegio. Empieza en `aws-iam-minimo-privilegio`.

## De la versión anterior
Esta ruta se escribió directamente en formato guiado (piloto de diciembre de 2026); la versión clásica nunca se publicó, así que no hay redirecciones.

## Fuera de alcance
Certificaciones, servicios de datos y analítica (Redshift, EMR, Glue), machine learning en AWS (SageMaker, Bedrock) y redes híbridas (Direct Connect, VPN). Kubernetes se ve en la ruta de Kubernetes y Terraform en la suya.
