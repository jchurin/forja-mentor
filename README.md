# Forja — mentor de ingeniería de software

Plataforma para aprender programación, tecnologías y diseño de sistemas con un roadmap personalizado,
planes de carrera, autoevaluaciones validadas y reportes de progreso.

## Arranque rápido (local)

Requisitos: Node.js 20.9 o superior (probado con Node 22 y 24).

```bash
npm install
npm run setup      # crea .env.local y la base de datos SQLite
npm run dev        # http://localhost:3000
```

O en un solo paso: `./start.sh`.

### Ejercicios de código (editor integrado)

- **JavaScript, TypeScript, SQL y ejercicios de configuración** (YAML, Dockerfile, Terraform, HTML/CSS…) funcionan sin
  instalar nada: corren en un sandbox WebAssembly dentro del servidor.
- **Python, Java, C#, C, C++, Go, Rust, PHP, Ruby, Kotlin, Swift, Dart y Bash** corren en contenedores Docker aislados.
  Con Docker Desktop abierto, construye las imágenes una vez (tarda varios minutos la primera vez):

  ```bash
  npm run runner:build                # todas
  npm run runner:build -- python java # solo algunas
  ```

  Si una imagen no está, el ejercicio lo indica en pantalla en lugar de fallar.

### Entrar sin configurar email

En local no hace falta SMTP: al pedir un enlace mágico, el enlace aparece en la consola del servidor y en
**http://localhost:3000/dev/mailbox** (bandeja de desarrollo, deshabilitada en producción).

### Habilitar "Continuar con Google"

1. En Google Cloud Console → *APIs y servicios → Credenciales* crea un **ID de cliente OAuth (Aplicación web)**.
2. URI de redirección autorizada: `http://localhost:3000/api/auth/google/callback` (y la de producción).
3. Copia los valores en `.env.local`: `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET`. Reinicia `npm run dev`.

## Qué incluye

| Área | Detalle |
|---|---|
| Landing | Propuesta, roadmap animado, catálogo, explicación de validación, FAQ, CTA |
| Aprender | Las **50 tecnologías más usadas** (Stack Overflow Survey 2025) + rutas de fundamentos, arquitectura y diseño de sistemas. Cada tecnología: 10–12 lecciones en 4 módulos (fundamentos → producción), banco de 20+ preguntas y 4–6 ejercicios de código. Catálogo con búsqueda y filtros. |
| Práctica | Editor integrado (CodeMirror) con resaltado para 20+ lenguajes, ejecución de tests visibles, envío con tests ocultos, borradores locales, atajos de teclado |
| Roadmap | 5 etapas (Aprendiz → Staff) con metas por habilidad y hábitos; muestra tu etapa real |
| Mentor | Asistente de 3 preguntas que arma una ruta ordenada con estimación de semanas; recomendaciones en el panel según tu brecha |
| Planes de carrera | 19 roles (frontend React/Angular/Vue, backend Node/Java/.NET/Python/Go/PHP/Ruby, full-stack, mobile, DevOps, cloud, datos, sistemas, arquitectura) con metas por habilidad |
| Autoevaluaciones | Te autoevalúas 1–5 y la plataforma valida con preguntas ponderadas por dificultad (corrección en servidor) |
| Reportes | Radar autoevaluación vs. validado, XP semanal, dominio por área, puntajes, progreso por ruta, historial, exportación JSON |
| Cuenta | Perfil, cerrar sesión en todos los dispositivos, descarga y eliminación de datos |

**Nivel por habilidad:** completar lecciones lleva hasta nivel 2; resolver todos los ejercicios (validados con tests
ocultos) hasta nivel 3; los niveles 4–5 solo se obtienen con la evaluación validada.

### Agregar o editar contenido

Lee `docs/CONTENT_GUIDE.md`. Después de editar, valida (ejecuta cada solución de referencia contra sus tests):

```bash
npx tsx scripts/validate-content.mts python   # una tecnología
npm run content:validate                      # todo
```

## Stack

Next.js 16 (App Router, Server Components y Server Actions) · React 19 · TypeScript estricto · Tailwind CSS 4 ·
libSQL/SQLite (archivo local o Turso) + Drizzle ORM · Arctic (OAuth Google con PKCE) · Zod · Playwright + axe-core.
Los gráficos son SVG renderizados en servidor (0 KB de JavaScript extra). Las fuentes se sirven localmente.

## Seguridad

El modelo de amenazas completo y los controles están en **`SECURITY.md`**. Resumen:

- **Sesiones** con token aleatorio de 256 bits; en la base solo se guarda su SHA-256. Cookie `httpOnly`, `SameSite=Lax`,
  `Secure` y prefijo `__Host-` bajo HTTPS. Expiración a 30 días con renovación deslizante. "Cerrar sesión en todos lados".
- **Magic links** de un solo uso, 15 minutos, hash en DB, consumo atómico. El GET solo muestra una confirmación:
  los escáneres de enlaces de los clientes de correo no pueden gastarlos. Sin enumeración de usuarios.
- **Google OAuth** con `state` + PKCE, comparación en tiempo constante y exigencia de `email_verified`.
- **Rate limiting** persistente por IP y por email (magic links), por usuario (evaluaciones).
- **CSP estricta con nonce** por request y `strict-dynamic`, `frame-ancestors 'none'`, `object-src 'none'`;
  además `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP y HSTS (bajo HTTPS).
- **Autorización** en cada Server Action y consulta (filtros por `userId`, sin IDOR). Validación de entrada con Zod.
- **Sin open redirects** (`next` solo admite rutas internas). Sin HTML crudo del usuario: React escapa todo y el
  contenido de lecciones usa un renderizador propio sin `dangerouslySetInnerHTML`.
- **Las respuestas correctas nunca llegan al navegador** (`server-only`); los intentos no se pueden reenviar ni "rerollear".
- Errores sin detalles internos, `poweredByHeader` desactivado, `npm audit` sin vulnerabilidades.
- **Ejecución de código aislada**: WebAssembly en proceso hijo sin entorno y con el modelo de permisos de Node; contenedores
  sin red, de solo lectura, sin privilegios y con límites de CPU/memoria/procesos/tiempo; tests ocultos y soluciones
  nunca salen del servidor; rate limit y cola de ejecución.
- Registro de auditoría de eventos de seguridad, `/.well-known/security.txt`, base de datos con permisos `0600`.

## SEO

Metadatos por página (título, descripción, canonical, Open Graph, Twitter), imagen OG generada, `sitemap.xml` con
todas las lecciones, `robots.txt` que excluye áreas privadas, JSON-LD (`WebSite`, `EducationalOrganization`,
`FAQPage`, `Course`, `LearningResource`, `BreadcrumbList`, `ItemList`), HTML semántico, `lang="es"`, URLs en español
y contenido indexable renderizado en servidor.

Antes de desplegar define `APP_URL` con el dominio real (se usa en canonical, sitemap y OG).

## Tests end-to-end

```bash
npx playwright install chromium   # una sola vez
npm run test:e2e                  # compila, levanta el servidor en :3100 y corre todo
npm run test:e2e:ui               # modo interactivo
```

Cubre landing, SEO técnico, auth (magic link, un solo uso, next, Google), seguridad (headers, CSP, IDOR,
open redirect, rate limit, XSS, cookies, enumeración), aprendizaje y progreso, roadmap, mentor, planes,
evaluaciones, reportes y exportación, perfil y eliminación de cuenta, accesibilidad WCAG 2.2 AA con axe
(claro y oscuro) y responsive, en **desktop (1440px), tablet (820px) y móvil (Pixel 7)**.

## Producción

### Railway (estándar)

Ver [`docs/DEPLOY.md`](docs/DEPLOY.md): contenedor con `Dockerfile`, base SQLite en un volumen en `/data`,
chequeo de salud en `/api/salud` y backup diario.

### Vercel (alternativa)

Vercel ejecuta la app como funciones serverless: su disco es de solo lectura y se borra en cada
instancia, así que **la base no puede ser un archivo**. Se usa una base libSQL remota (Turso):

1. En el proyecto de Vercel: **Storage → Create/Connect → Turso** (Marketplace). La integración
   crea `TURSO_DATABASE_URL` y `TURSO_AUTH_TOKEN`, que Forja lee directamente.
   Alternativa: crea la base en turso.tech y carga `DATABASE_URL` (`libsql://…`) y `DATABASE_AUTH_TOKEN`.
2. **Settings → Environment Variables** (Production):
   - `SMTP_URL` y `EMAIL_FROM`: sin SMTP no se pueden enviar los magic links (cualquier proveedor con
     SMTP sirve, por ejemplo Resend: `smtps://resend:<API_KEY>@smtp.resend.com:465`).
   - `APP_URL`: opcional; si no está, se usa el dominio de producción del proyecto. Defínela si usas un dominio propio.
   - `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`: opcional. Redirect URI: `${APP_URL}/api/auth/google/callback`.
   - `AUDIT_SALT`: un valor aleatorio largo.
3. **Redeploy.** Las tablas se crean solas en el primer arranque (o con `DATABASE_URL=… DATABASE_AUTH_TOKEN=… npm run db:migrate`).

Si falta la base remota, el log de la función lo dice explícitamente
(`Falta la base de datos remota…`). Los ejercicios de JavaScript, TypeScript, SQL y configuración
funcionan en Vercel (sandbox WASM); los de lenguajes que necesitan Docker (Python, Java, Go, etc.)
muestran un aviso: para habilitarlos hace falta un runner en un servidor aparte con Docker y gVisor.

### Servidor propio (VPS, Fly.io)

```bash
npm run build && npm start
```

Variables: `APP_URL` (https), `SMTP_URL`, `EMAIL_FROM`, `DATABASE_URL` (`file:/ruta/en/volumen/forja.db`
o Turso), opcionalmente Google OAuth. Detrás de un proxy confiable, `TRUST_PROXY=1` para que el
rate limit use la IP real. Aquí sí funciona el runner Docker para todos los lenguajes.

## Estructura

```
src/
  app/(site)      páginas públicas: landing, aprender, roadmap, mentor
  app/(auth)      login, verificación de magic link, server actions de auth
  app/app         panel privado: inicio, plan, evaluaciones, reportes, perfil
  app/api         OAuth de Google y exportación de datos
  actions/        server actions (progreso, planes, evaluaciones, perfil)
  auth/           sesiones, magic links, Google, email
  content/        lecciones, roadmap, roles y banco de preguntas (server-only)
  server/         lógica de dominio: progreso, niveles, mentor
  proxy.ts        CSP con nonce y protección optimista de /app
drizzle/          migraciones SQL
e2e/              tests Playwright
```
