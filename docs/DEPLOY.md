# Deploy estándar (Railway)

Receta común para los proyectos de `~/Documents/Projects`: una app Next.js en un contenedor,
con la base SQLite/libSQL en un volumen persistente. Sin servidores que administrar.

## Qué tiene que tener el proyecto

| Pieza | Para qué | En Forja |
|---|---|---|
| `Dockerfile` multi-etapa | Imagen reproducible; corre como usuario sin privilegios | `Dockerfile` |
| `docker-entrypoint.sh` | Railway monta los volúmenes como root: ajusta el dueño de `/data` y baja a `node` con `setpriv` | `docker-entrypoint.sh` |
| `.dockerignore` | No subir `node_modules`, `.next`, `data/`, `.env*` | `.dockerignore` |
| Chequeo de salud | Railway espera a que responda antes de mandar tráfico | `GET /api/salud` (consulta la base) |
| Base en volumen | Los datos sobreviven a cada deploy | `DATABASE_URL=file:/data/forja.db`, volumen en `/data` |
| Migraciones al arrancar | Sin pasos manuales | `src/instrumentation.ts` |
| Backup diario | Copia consistente con `VACUUM INTO`, últimas 7 | `src/db/backup.ts` → `/data/backups/` |
| URL pública automática | Links de email, CSRF, SEO | `RAILWAY_PUBLIC_DOMAIN` (o `APP_URL` con dominio propio) |

## Configuración del servicio en Railway

- **Fuente:** repo de GitHub, rama `main` (deploy en cada push).
- **Build:** Dockerfile.
- **Healthcheck:** `/api/salud`, timeout 120 s.
- **Restart policy:** `ON_FAILURE`, 5 reintentos.
- **Overlap:** 0 s. Con SQLite nunca deben correr dos instancias escribiendo el mismo archivo.
- **Réplicas:** 1 (un volumen se monta en una sola instancia).
- **Volumen:** montado en `/data`.
- **Dominio:** el generado `*.up.railway.app`; uno propio se agrega con un CNAME y un TXT.

## Variables

| Variable | Valor | Quién la carga |
|---|---|---|
| `DATABASE_URL` | `file:/data/forja.db` | ya está en la imagen |
| `RUNNER_DOCKER` | `0` (online no hay Docker para Python, Java, etc.) | ya está en la imagen |
| `AUDIT_SALT` | texto aleatorio largo | Claude (generado) |
| `SMTP_URL`, `EMAIL_FROM` | proveedor de email para los magic links | **Juan, en el panel** (es un secreto) |
| `APP_URL` | solo con dominio propio | Juan |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | opcional | Juan |

Sin SMTP el sitio funciona (lecciones, rutas y roadmap son públicos), pero no se puede iniciar
sesión por email: el formulario muestra "No pudimos enviar el email".

## Probar la imagen localmente

```bash
docker build -t forja .
docker run --rm -p 3000:3000 -v forja-data:/data -e APP_URL=http://localhost:3000 forja
curl localhost:3000/api/salud   # {"ok":true}
```

## Para un proyecto nuevo

1. Copiar `Dockerfile` y `.dockerignore`, y ajustar lo que se copia en la etapa final.
2. Agregar `/api/salud`, migraciones al arrancar y backup diario.
3. Leer la URL pública con `RAILWAY_PUBLIC_DOMAIN` si no hay `APP_URL`.
4. En Railway: servicio desde GitHub, volumen en `/data`, la configuración de arriba y las variables.
