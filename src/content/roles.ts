export interface CareerRole {
  id: string;
  title: string;
  /** Agrupación para la interfaz */
  area: "Frontend" | "Backend" | "Full-stack" | "Mobile" | "Infraestructura" | "Datos" | "Sistemas" | "Arquitectura" | "IA";
  description: string;
  skills: { skillId: string; level: number }[];
}

const s = (skillId: string, level: number) => ({ skillId, level });

/** Planes de carrera: cada rol fija un nivel objetivo (1–5) por habilidad. */
export const careerRoles: CareerRole[] = [
  { id: "frontend", area: "Frontend", title: "Frontend Developer (React)", description: "Interfaces rápidas, accesibles y mantenibles con React y Next.js.",
    skills: [s("html-css", 3), s("javascript", 4), s("typescript", 3), s("react", 4), s("nextjs", 3), s("tailwind", 3), s("testing", 3), s("git", 3), s("seguridad", 2)] },
  { id: "frontend-angular", area: "Frontend", title: "Frontend Developer (Angular)", description: "Aplicaciones empresariales robustas con Angular y TypeScript.",
    skills: [s("html-css", 3), s("javascript", 3), s("typescript", 4), s("angular", 4), s("testing", 3), s("git", 3), s("apis", 2)] },
  { id: "frontend-vue", area: "Frontend", title: "Frontend Developer (Vue / Svelte)", description: "Interfaces reactivas con Vue o Svelte.",
    skills: [s("html-css", 3), s("javascript", 4), s("typescript", 3), s("vue", 4), s("svelte", 2), s("tailwind", 3), s("testing", 3), s("git", 3)] },
  { id: "backend-node", area: "Backend", title: "Backend Developer (Node.js)", description: "APIs y servicios en JavaScript/TypeScript.",
    skills: [s("javascript", 4), s("typescript", 3), s("nodejs", 4), s("express", 3), s("nestjs", 2), s("postgresql", 3), s("redis", 2), s("docker", 3), s("apis", 4), s("testing", 3), s("seguridad", 3)] },
  { id: "backend-java", area: "Backend", title: "Backend Developer (Java / Spring)", description: "Servicios empresariales con Java y Spring Boot.",
    skills: [s("java", 4), s("spring", 4), s("sql", 3), s("postgresql", 3), s("docker", 3), s("kubernetes", 2), s("apis", 4), s("testing", 3), s("seguridad", 3)] },
  { id: "backend-dotnet", area: "Backend", title: "Backend Developer (.NET)", description: "APIs y servicios con C# y ASP.NET Core.",
    skills: [s("csharp", 4), s("aspnet", 4), s("sql", 3), s("sqlserver", 3), s("azure", 2), s("docker", 3), s("apis", 4), s("testing", 3), s("seguridad", 3)] },
  { id: "backend-python", area: "Backend", title: "Backend Developer (Python)", description: "Servicios y APIs con Django, FastAPI o Flask.",
    skills: [s("python", 4), s("django", 3), s("fastapi", 3), s("flask", 2), s("postgresql", 3), s("redis", 2), s("docker", 3), s("apis", 4), s("testing", 3), s("seguridad", 3)] },
  { id: "backend-go", area: "Backend", title: "Backend Developer (Go)", description: "Servicios de alto rendimiento y cloud-native con Go.",
    skills: [s("go", 4), s("postgresql", 3), s("redis", 3), s("docker", 3), s("kubernetes", 3), s("apis", 4), s("testing", 3), s("diseno-sistemas", 3)] },
  { id: "backend-php", area: "Backend", title: "Backend Developer (PHP / Laravel)", description: "Aplicaciones web con PHP moderno y Laravel.",
    skills: [s("php", 4), s("laravel", 4), s("mysql", 3), s("redis", 2), s("docker", 2), s("apis", 3), s("testing", 3), s("seguridad", 3)] },
  { id: "backend-ruby", area: "Backend", title: "Backend Developer (Ruby)", description: "Productos web con Ruby y su ecosistema.",
    skills: [s("ruby", 4), s("postgresql", 3), s("redis", 2), s("docker", 2), s("apis", 3), s("testing", 3), s("git", 3)] },
  { id: "fullstack", area: "Full-stack", title: "Full-stack Developer (TypeScript)", description: "De la base de datos al navegador con un solo lenguaje.",
    skills: [s("html-css", 3), s("javascript", 4), s("typescript", 4), s("react", 3), s("nextjs", 3), s("nodejs", 3), s("postgresql", 3), s("docker", 2), s("apis", 3), s("testing", 3)] },
  { id: "mobile-android", area: "Mobile", title: "Android Developer (Kotlin)", description: "Apps nativas para Android.",
    skills: [s("kotlin", 4), s("java", 2), s("sqlite", 2), s("apis", 3), s("git", 3), s("testing", 3), s("seguridad", 2)] },
  { id: "mobile-ios", area: "Mobile", title: "iOS Developer (Swift)", description: "Apps nativas para iPhone y iPad.",
    skills: [s("swift", 4), s("sqlite", 2), s("apis", 3), s("git", 3), s("testing", 3), s("seguridad", 2)] },
  { id: "mobile-cross", area: "Mobile", title: "Mobile multiplataforma", description: "Una base de código para iOS y Android con Flutter o React Native.",
    skills: [s("dart", 3), s("flutter", 4), s("javascript", 3), s("react-native", 3), s("apis", 3), s("testing", 3), s("git", 3)] },
  { id: "devops", area: "Infraestructura", title: "DevOps / Platform Engineer", description: "Automatización, contenedores, pipelines y confiabilidad.",
    skills: [s("linux", 4), s("bash", 4), s("git", 4), s("docker", 4), s("kubernetes", 4), s("terraform", 3), s("github-actions", 4), s("aws", 3), s("devops", 4), s("seguridad", 3)] },
  { id: "cloud", area: "Infraestructura", title: "Cloud Engineer", description: "Arquitecturas en AWS, Azure y Google Cloud con infraestructura como código.",
    skills: [s("aws", 4), s("azure", 3), s("gcp", 3), s("terraform", 4), s("kubernetes", 3), s("linux", 3), s("diseno-sistemas", 3), s("seguridad", 3)] },
  { id: "datos", area: "Datos", title: "Data / Backend de datos", description: "Modelado, consultas y procesamiento de datos.",
    skills: [s("python", 4), s("sql", 4), s("postgresql", 3), s("mongodb", 2), s("elasticsearch", 2), s("redis", 2), s("algoritmos", 3), s("estructuras-datos", 3)] },
  { id: "sistemas", area: "Sistemas", title: "Ingeniería de sistemas (C / C++ / Rust)", description: "Software de bajo nivel, rendimiento y sistemas embebidos.",
    skills: [s("c", 4), s("cpp", 4), s("rust", 3), s("linux", 3), s("algoritmos", 4), s("estructuras-datos", 4), s("bash", 2), s("git", 3), s("testing", 3), s("seguridad", 3)] },
  { id: "mainframe", area: "Sistemas", title: "Desarrollador/a Mainframe (COBOL)", description: "Mantener y modernizar los sistemas centrales de bancos, seguros y gobiernos: COBOL, batch, DB2 y su integración con APIs.",
    skills: [s("cobol", 4), s("sql", 4), s("programacion", 3), s("testing", 3), s("git", 3), s("java", 2), s("apis", 2), s("linux", 2), s("seguridad", 2)] },
  { id: "ai-engineer", area: "IA", title: "AI Software Engineer", description: "Productos con modelos de lenguaje: integración de LLMs, RAG, agentes y evaluación en producción.",
    skills: [s("python", 4), s("typescript", 3), s("apis", 4), s("llm-apps", 4), s("rag", 4), s("ai-agents", 3), s("llm-evals", 4), s("postgresql", 3), s("docker", 3), s("testing", 3), s("seguridad", 3)] },
  { id: "arquitecto", area: "Arquitectura", title: "Senior / Arquitecto/a de software", description: "Diseño de sistemas escalables y decisiones de largo plazo.",
    skills: [s("arquitectura", 4), s("diseno-sistemas", 4), s("seguridad", 3), s("devops", 3), s("kubernetes", 3), s("testing", 4), s("postgresql", 3), s("redis", 3)] },
];

export const roleById = new Map(careerRoles.map((r) => [r.id, r]));
