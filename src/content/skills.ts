import type { Skill } from "./types";

/**
 * Habilidades de la plataforma.
 * - 9 conceptos transversales (fundamentos, prácticas, arquitectura).
 * - 50 tecnologías más usadas en ingeniería de software, seleccionadas a partir de la
 *   Stack Overflow Developer Survey 2025 (lenguajes, frameworks web, bases de datos y
 *   herramientas de cloud/infra), agrupadas por área.
 */
export const skills: Skill[] = [
  // ── Conceptos ─────────────────────────────────────────────
  { id: "programacion", kind: "concepto", name: "Fundamentos de programación", category: "fundamentos", description: "Variables, control de flujo, funciones, tipos y modelos mentales para pensar como programador." },
  { id: "estructuras-datos", kind: "concepto", name: "Estructuras de datos", category: "fundamentos", description: "Arrays, listas, pilas, colas, hash maps, árboles y grafos: cuándo usar cada una." },
  { id: "algoritmos", kind: "concepto", name: "Algoritmos y complejidad", category: "fundamentos", description: "Big O, búsqueda, ordenamiento, recursión y técnicas de resolución de problemas." },
  { id: "testing", kind: "concepto", name: "Testing", category: "practicas", description: "Tests unitarios, de integración y e2e; pirámide de testing y TDD." },
  { id: "seguridad", kind: "concepto", name: "Seguridad de aplicaciones", category: "practicas", description: "OWASP Top 10, autenticación segura, manejo de secretos y defensa en profundidad." },
  { id: "apis", kind: "concepto", name: "HTTP y APIs", category: "backend", description: "Protocolo HTTP, diseño de APIs REST, autenticación y versionado." },
  { id: "devops", kind: "concepto", name: "DevOps, CI/CD y observabilidad", category: "devops", description: "Integración y entrega continua, observabilidad y cultura DevOps." },
  { id: "arquitectura", kind: "concepto", name: "Arquitectura de software", category: "arquitectura", description: "Principios SOLID, capas, patrones de diseño y arquitectura limpia." },
  // ── Ingeniería de IA ─────────────────────────────────────
  { id: "llm-apps", kind: "concepto", name: "LLMs en aplicaciones", category: "ia", description: "Cómo funcionan los modelos de lenguaje y cómo integrarlos en un producto: APIs, tokens y costos, prompts, salida estructurada, streaming y uso de herramientas." },
  { id: "rag", kind: "concepto", name: "RAG y búsqueda semántica", category: "ia", description: "Embeddings, fragmentación de documentos, bases vectoriales, búsqueda híbrida y re-ranking para responder con tus propios datos." },
  { id: "ai-agents", kind: "concepto", name: "Agentes de IA", category: "ia", description: "El ciclo de un agente, herramientas y MCP, manejo de contexto, planificación, límites y supervisión humana." },
  { id: "llm-evals", kind: "concepto", name: "Evals, seguridad y LLMOps", category: "ia", description: "Medir la calidad de un sistema con LLMs, prevenir inyección de prompts y fugas de datos, y operar con costos y latencia bajo control." },
  { id: "diseno-sistemas", kind: "concepto", name: "Diseño de sistemas", category: "arquitectura", description: "Escalabilidad, caché, colas, bases de datos distribuidas y trade-offs de diseño." },

  // ── Lenguajes (17) ────────────────────────────────────────
  { id: "javascript", kind: "tecnologia", name: "JavaScript", category: "lenguajes", description: "El lenguaje de la web: tipos, closures, asincronía, módulos, el event loop y el ecosistema." },
  { id: "html-css", kind: "tecnologia", name: "HTML y CSS", category: "frontend", description: "Marcado semántico, accesibilidad, layout con Flexbox y Grid, diseño responsive y rendimiento." },
  { id: "sql", kind: "tecnologia", name: "SQL", category: "datos", description: "Consultas, joins, agregaciones, subconsultas, CTEs, funciones de ventana y modelado." },
  { id: "python", kind: "tecnologia", name: "Python", category: "lenguajes", description: "Sintaxis, colecciones, POO, módulos, typing, asincronía, testing y empaquetado." },
  { id: "bash", kind: "tecnologia", name: "Bash y Shell", category: "lenguajes", description: "Scripting en la terminal: pipes, redirecciones, variables, control de flujo y automatización." },
  { id: "typescript", kind: "tecnologia", name: "TypeScript", category: "lenguajes", description: "Tipado estático sobre JavaScript: genéricos, narrowing, tipos avanzados y configuración." },
  { id: "java", kind: "tecnologia", name: "Java", category: "lenguajes", description: "POO, colecciones, genéricos, streams, concurrencia, la JVM y herramientas de build." },
  { id: "csharp", kind: "tecnologia", name: "C#", category: "lenguajes", description: "Tipos, LINQ, async/await, genéricos, records, pattern matching y el runtime .NET." },
  { id: "cpp", kind: "tecnologia", name: "C++", category: "lenguajes", description: "Memoria, RAII, punteros inteligentes, STL, templates, move semantics y C++ moderno." },
  { id: "c", kind: "tecnologia", name: "C", category: "lenguajes", description: "Punteros, memoria manual, estructuras, el preprocesador y programación de sistemas." },
  { id: "cobol", kind: "tecnologia", name: "COBOL", category: "lenguajes", description: "El lenguaje de bancos, seguros y gobiernos: datos con PIC, decimales exactos, archivos, procesos batch, JCL, CICS y DB2, y modernización." },
  { id: "php", kind: "tecnologia", name: "PHP", category: "lenguajes", description: "PHP moderno: tipos, POO, Composer, PSR, seguridad web y rendimiento." },
  { id: "go", kind: "tecnologia", name: "Go", category: "lenguajes", description: "Tipos, interfaces, goroutines, canales, manejo de errores, módulos y servicios HTTP." },
  { id: "rust", kind: "tecnologia", name: "Rust", category: "lenguajes", description: "Ownership, borrowing, lifetimes, traits, manejo de errores, concurrencia segura y Cargo." },
  { id: "kotlin", kind: "tecnologia", name: "Kotlin", category: "lenguajes", description: "Null safety, data classes, funciones de extensión, colecciones y coroutines." },
  { id: "ruby", kind: "tecnologia", name: "Ruby", category: "lenguajes", description: "Objetos, bloques, módulos, metaprogramación y el ecosistema de gems." },
  { id: "swift", kind: "tecnologia", name: "Swift", category: "lenguajes", description: "Optionals, structs y clases, protocolos, genéricos, concurrencia y gestión de memoria." },
  { id: "dart", kind: "tecnologia", name: "Dart", category: "lenguajes", description: "Tipos y null safety, clases, colecciones, async con Futures y Streams." },

  // ── Frontend (6) ──────────────────────────────────────────
  { id: "react", kind: "tecnologia", name: "React", category: "frontend", description: "Componentes, estado, efectos, hooks, composición, rendimiento y Server Components." },
  { id: "nextjs", kind: "tecnologia", name: "Next.js", category: "frontend", description: "App Router, renderizado en servidor, data fetching, caché, rutas, middleware y despliegue." },
  { id: "angular", kind: "tecnologia", name: "Angular", category: "frontend", description: "Componentes, signals, inyección de dependencias, routing, formularios y RxJS." },
  { id: "vue", kind: "tecnologia", name: "Vue.js", category: "frontend", description: "Reactividad, Composition API, componentes, Pinia, Vue Router y rendimiento." },
  { id: "svelte", kind: "tecnologia", name: "Svelte", category: "frontend", description: "Runes y reactividad compilada, componentes, stores y SvelteKit." },
  { id: "tailwind", kind: "tecnologia", name: "Tailwind CSS", category: "frontend", description: "Utilidades, diseño responsive, estados, temas, componentes y configuración." },

  // ── Backend (10) ──────────────────────────────────────────
  { id: "nodejs", kind: "tecnologia", name: "Node.js", category: "backend", description: "Runtime, event loop, módulos, streams, HTTP, workers y buenas prácticas en producción." },
  { id: "express", kind: "tecnologia", name: "Express", category: "backend", description: "Routing, middleware, manejo de errores, validación, seguridad y estructura de APIs." },
  { id: "nestjs", kind: "tecnologia", name: "NestJS", category: "backend", description: "Módulos, controladores, providers, inyección de dependencias, pipes, guards y testing." },
  { id: "aspnet", kind: "tecnologia", name: "ASP.NET Core", category: "backend", description: "Minimal APIs y MVC, middleware, DI, configuración, EF Core, autenticación y despliegue." },
  { id: "spring", kind: "tecnologia", name: "Spring Boot", category: "backend", description: "Inyección de dependencias, REST, Spring Data JPA, seguridad, configuración y testing." },
  { id: "django", kind: "tecnologia", name: "Django", category: "backend", description: "Modelos y ORM, vistas, plantillas, formularios, admin, autenticación y Django REST Framework." },
  { id: "fastapi", kind: "tecnologia", name: "FastAPI", category: "backend", description: "Rutas tipadas, Pydantic, dependencias, async, seguridad y documentación automática." },
  { id: "flask", kind: "tecnologia", name: "Flask", category: "backend", description: "Rutas, blueprints, plantillas, extensiones, configuración y APIs ligeras." },
  { id: "laravel", kind: "tecnologia", name: "Laravel", category: "backend", description: "Routing, Eloquent, Blade, colas, autenticación, validación y testing." },

  // ── Mobile (2) ────────────────────────────────────────────
  { id: "flutter", kind: "tecnologia", name: "Flutter", category: "mobile", description: "Widgets, layout, estado, navegación, async y arquitectura de apps multiplataforma." },
  { id: "react-native", kind: "tecnologia", name: "React Native", category: "mobile", description: "Componentes nativos, estilos, navegación, estado, APIs del dispositivo y rendimiento." },

  // ── Bases de datos (7) ────────────────────────────────────
  { id: "postgresql", kind: "tecnologia", name: "PostgreSQL", category: "datos", description: "Tipos, índices, transacciones, MVCC, JSONB, planes de ejecución y operación." },
  { id: "mysql", kind: "tecnologia", name: "MySQL", category: "datos", description: "InnoDB, índices, transacciones, replicación, optimización de consultas y operación." },
  { id: "sqlite", kind: "tecnologia", name: "SQLite", category: "datos", description: "Base de datos embebida: tipos dinámicos, WAL, índices, FTS y uso en apps." },
  { id: "sqlserver", kind: "tecnologia", name: "SQL Server", category: "datos", description: "T-SQL, índices, planes de ejecución, transacciones, seguridad y alta disponibilidad." },
  { id: "mongodb", kind: "tecnologia", name: "MongoDB", category: "datos", description: "Documentos, modelado, consultas, índices, aggregation pipeline, replicación y sharding." },
  { id: "redis", kind: "tecnologia", name: "Redis", category: "datos", description: "Estructuras de datos, caché, expiración, pub/sub, streams, persistencia y patrones." },
  { id: "elasticsearch", kind: "tecnologia", name: "Elasticsearch", category: "datos", description: "Índices, mappings, análisis de texto, Query DSL, agregaciones y operación del clúster." },

  // ── DevOps y Cloud (9) ────────────────────────────────────
  { id: "git", kind: "tecnologia", name: "Git", category: "devops", description: "Modelo de Git, ramas, merge y rebase, historia, colaboración y recuperación de errores." },
  { id: "linux", kind: "tecnologia", name: "Linux", category: "devops", description: "Sistema de archivos, permisos, procesos, redes, systemd, logs y administración." },
  { id: "docker", kind: "tecnologia", name: "Docker", category: "devops", description: "Imágenes, contenedores, Dockerfile, volúmenes, redes, Compose y seguridad de contenedores." },
  { id: "kubernetes", kind: "tecnologia", name: "Kubernetes", category: "devops", description: "Pods, Deployments, Services, configuración, almacenamiento, escalado y seguridad." },
  { id: "terraform", kind: "tecnologia", name: "Terraform", category: "devops", description: "Infraestructura como código: providers, recursos, estado, módulos y buenas prácticas." },
  { id: "github-actions", kind: "tecnologia", name: "GitHub Actions", category: "devops", description: "Workflows, jobs, matrices, caché, secretos, despliegues y seguridad de pipelines." },
  { id: "aws", kind: "tecnologia", name: "AWS", category: "cloud", description: "IAM, EC2, S3, VPC, RDS, Lambda, mensajería, observabilidad y arquitectura bien diseñada." },
  { id: "azure", kind: "tecnologia", name: "Microsoft Azure", category: "cloud", description: "Entra ID, App Service, Functions, Storage, redes, bases de datos y gobierno." },
  { id: "gcp", kind: "tecnologia", name: "Google Cloud", category: "cloud", description: "IAM, Compute Engine, Cloud Run, GKE, Cloud Storage, BigQuery y Pub/Sub." },
];

export const skillById = new Map(skills.map((s) => [s.id, s]));
export const technologies = skills.filter((s) => s.kind === "tecnologia");

export const categoryLabels: Record<Skill["category"], string> = {
  fundamentos: "Fundamentos",
  lenguajes: "Lenguajes",
  frontend: "Frontend",
  backend: "Backend",
  mobile: "Mobile",
  datos: "Bases de datos",
  devops: "DevOps",
  cloud: "Cloud",
  arquitectura: "Arquitectura",
  practicas: "Prácticas",
  ia: "Inteligencia artificial",
};
