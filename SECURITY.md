# Seguridad de Forja — modelo de amenazas y controles

## Activos
Cuentas y sesiones · datos de progreso · soluciones y tests ocultos de los ejercicios · el host donde corre el código
de los usuarios · disponibilidad del servicio.

## Amenazas y controles

| Amenaza | Controles |
|---|---|
| **Ejecución de código malicioso (RCE / escape del sandbox)** | JS/TS/SQL: QuickJS y SQLite compilados a WebAssembly (sin acceso al host), en un proceso Node hijo con **entorno vacío** y el **modelo de permisos** (`--permission`: solo lectura de `node_modules` y `runner/`, sin escritura, sin `child_process`, sin workers ni addons), heap limitado y `SIGKILL` por tiempo. Otros lenguajes: contenedor Docker **sin red** (`--network none`), raíz de **solo lectura**, `/tmp` en memoria con tope, usuario `65534`, `--cap-drop ALL`, `no-new-privileges`, `--pids-limit`, memoria/CPU/`ulimit` acotados, `--ipc none`, sin logs persistentes, `docker kill` por tiempo total, gVisor opcional (`RUNNER_RUNTIME=runsc`). El código viaja por stdin dentro de un tar: nunca se interpola en comandos del host. |
| **Python online (Pyodide)** | CPython en WebAssembly dentro del mismo proceso aislado (sin entorno, modelo de permisos de Node: sin escritura, procesos hijos, workers ni addons), más `--disallow-code-generation-from-strings` (aunque el código llegue a un objeto de JavaScript no puede crear funciones), borrado de `process`, `fetch` y afines tras la carga, módulos puente (`js`, `pyodide*`) anulados, tope de memoria por RSS (448 MB) y de tiempo, y los tests ocultos en un proceso separado para que su entrada no llegue nunca a una salida visible. Riesgo residual: el modelo de permisos de Node 22 no restringe la red; la defensa es que el código no puede ejecutar JavaScript nuevo ni alcanzar APIs de red. |
| **Recuperación de cuenta** | Sin email: 10 códigos de un solo uso de 80 bits, guardados como SHA-256; generarlos pide la contraseña actual; uso atómico; límite por IP y por email; mismo mensaje exista o no la cuenta; al recuperar se cierran todas las sesiones. |
| **Pagos (Mercado Pago)** | Checkout Pro: Forja nunca ve datos de tarjeta. El webhook verifica la firma HMAC-SHA256 (`x-signature`, ventana de 10 min) y luego consulta el pago a la API con el token; solo acredita si el estado es aprobado y el monto y la moneda coinciden con la orden. Acreditación idempotente (índice único por pago en el libro de gemas); devoluciones y contracargos descuentan las gemas. |
| **Gemas y premios** | Libro de movimientos de solo inserción; cada premio tiene una clave única (desafío del día, nivel de logro, semana de liga). Canje de XP y compra de protectores con condiciones en el `UPDATE`/transacción para que dos pedidos simultáneos no gasten dos veces. |
| **Analítica** | Solo contadores diarios por página; sin cookies, IP ni usuario; respeta DNT/GPC; eventos validados contra el contenido; endpoint con la misma defensa CSRF. Comentarios de lecciones con tope de 500 caracteres y escapados al mostrarse. |
| **Agotamiento de recursos (DoS)** | Rate limit por usuario (ejecutar 20/min, enviar 6/min), cola con concurrencia máxima (`RUNNER_CONCURRENCY`), tope de 64 KB de código y de salida, tope de cuerpo HTTP, timeouts por test y totales, límites de filas en SQL. |
| **Trampa en la evaluación** | Tests ocultos y soluciones solo en el servidor (`server-only`); la comparación de resultados ocurre en el host (el sandbox solo devuelve salidas); de los tests ocultos se informa solo aprobado/fallado (ni entradas ni errores, para que no se filtren por mensajes de excepción); intentos de quiz de un solo envío, con expiración y sin "reroll" de preguntas. |
| **Robo/secuestro de sesión** | Token de 256 bits, guardado como SHA-256; cookie `HttpOnly`, `SameSite=Lax`, `Secure` + prefijo `__Host-` bajo HTTPS; rotación en cada login; "cerrar sesión en todos los dispositivos". |
| **Contraseñas** | scrypt (N=2^15, r=8, p=3) con sal aleatoria y comparación en tiempo constante; mínimo 10 caracteres, sin el email ni contraseñas comunes; mismo mensaje y tiempo exista o no la cuenta; rate limit por IP y por email; el registro nunca pisa una cuenta existente; cambiarla cierra las demás sesiones; el hash nunca sale de la capa de auth. |
| **OAuth** | `state` + PKCE, comparación en tiempo constante, `email_verified` obligatorio, cookies temporales `HttpOnly`. |
| **CSRF** | Server Actions validan `Origin`; endpoints JSON exigen `Origin` igual a `APP_URL`, `Sec-Fetch-Site: same-origin` y `Content-Type: application/json`; cookies `SameSite=Lax`. |
| **XSS** | React escapa todo; el contenido de lecciones se renderiza sin HTML crudo; JSON-LD escapa `<`; CSP estricta con nonce por request y `strict-dynamic`, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`. |
| **IDOR / control de acceso** | Toda consulta filtra por `userId`; verificación de propiedad en planes y evaluaciones; ids no secuenciales. |
| **Inyección SQL** | Drizzle con consultas parametrizadas. El SQL del usuario corre solo en la base WASM en memoria del sandbox. |
| **Open redirect** | `safeRedirect` solo admite rutas internas. |
| **Clickjacking / aislamiento** | `X-Frame-Options: DENY`, `frame-ancestors 'none'`, COOP/CORP same-origin, `Origin-Agent-Cluster`. |
| **Datos en reposo** | Base SQLite con permisos `0600`, `secure_delete`, `trusted_schema=OFF`; IP en auditoría solo como hash con sal. |
| **Cadena de suministro** | `package-lock.json`, `npm audit` sin vulnerabilidades (`npm run security:audit`), imágenes del runner con versiones fijas. |
| **Detección** | Registro de auditoría (`audit_log`): logins, logout global, rate limits, CSRF bloqueados, envíos, exportación y borrado de cuenta. Retención de 180 días. |

### Compras en la app de Android (Google Play)

- El cliente nunca acredita gemas: el servidor verifica cada `purchaseToken` contra la
  API `androidpublisher` con una cuenta de servicio (JWT RS256, token en memoria).
- Idempotencia por índice único en `gem_orders.payment_id` (`gp:<orderId>`) y en el
  ledger; un pedido ya acreditado a otra cuenta se rechaza (`other-account`).
- Pendientes (`purchaseState=2`) no acreditan; anulados se ignoran; los reembolsos
  se revierten cada 6 h con la Voided Purchases API.
- `POST /api/pagos/google`: mismo origen, sesión obligatoria, 30 por hora, cuerpo
  máximo 4 KB, formato de token y SKU validados contra una lista fija.
- `assetlinks.json` solo lista huellas con formato válido; la clave de subida vive
  únicamente en secretos de GitHub y se borra del runner al terminar.
- El service worker solo guarda la página sin conexión y un ícono: nunca datos de
  la cuenta.

## Riesgos residuales y recomendaciones de despliegue
- El servidor web habla con el daemon de Docker. En producción corre el ejecutor en **otro host/VM** dedicado
  (o con gVisor/Firecracker) y sin credenciales de la app; la app ya no hereda su entorno al CLI de Docker.
- Activa `TRUST_PROXY=1` solo detrás de un proxy confiable que fije `X-Forwarded-For`.
- Define `AUDIT_SALT` y `APP_URL` con HTTPS (habilita HSTS, `__Host-` y `upgrade-insecure-requests`).
- Revisa periódicamente `audit_log` y actualiza las imágenes del runner (`npm run runner:build`).

## Reporte de vulnerabilidades
`security@forja.dev` · `/.well-known/security.txt`.
