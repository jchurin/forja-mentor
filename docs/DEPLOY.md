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
| `RUNNER_DOCKER` | `0` (online no hay Docker para Java, Go, etc.; Python corre en WebAssembly) | ya está en la imagen |
| `AUDIT_SALT` | texto aleatorio largo | Claude (generado) |
| `APP_URL` | solo con dominio propio | Juan |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | opcional | Juan |
| `ADMIN_EMAILS` | emails con acceso a `/app/admin`, separados por coma | Claude |
| `DONATE_CAFECITO_URL` / `DONATE_GITHUB_URL` | enlaces https de Cafecito y GitHub Sponsors; sin ellos no se muestran botones | Juan |
| `BACKUP_S3_ENDPOINT`, `BACKUP_S3_BUCKET`, `BACKUP_S3_REGION`, `BACKUP_S3_ACCESS_KEY_ID`, `BACKUP_S3_SECRET_ACCESS_KEY` | referencias al bucket `forja-backups` (`${{forja-backups.ENDPOINT}}`, etc.) | Claude |
| `MP_ACCESS_TOKEN` | Access Token de **producción** de tu aplicación de Mercado Pago (Tus integraciones → la app → Credenciales de producción). Sin él la tienda muestra "Próximamente" | Juan |
| `MP_WEBHOOK_SECRET` | Clave secreta de las notificaciones Webhooks de esa app (Webhooks → Configurar notificaciones → URL `https://<dominio>/api/pagos/mercadopago`, evento **Pagos**) | Juan |
| `BACKUP_KEY` | 32 bytes en base64 (`openssl rand -base64 32`) para cifrar las copias. Guardarla también fuera de Railway: sin ella las copias no se pueden abrir | Claude |

Copias fuera del volumen: cada copia diaria se comprime, se cifra (AES-256-GCM) y se sube al bucket
como `backups/forja-AAAA-MM-DD.db.gz.enc`; se conservan 14. Para restaurar una:
`BACKUP_KEY=... node scripts/restore-backup.mjs forja-AAAA-MM-DD.db.gz.enc forja.db`.

No hace falta SMTP: Railway bloquea el SMTP saliente en los planes Free, Trial y Hobby, por eso
las cuentas son con email y contraseña.

La app de Android usa además `ANDROID_PACKAGE_NAME`, `ANDROID_CERT_SHA256` y
`GOOGLE_PLAY_SERVICE_ACCOUNT`; ver [ANDROID.md](ANDROID.md).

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
