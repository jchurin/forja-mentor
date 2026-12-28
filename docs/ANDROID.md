# App de Android

La app es una Trusted Web Activity (TWA): un contenedor de Android que abre
https://forja-mentor.up.railway.app a pantalla completa, sin barra de navegador.
Todo el contenido y la lógica siguen en el servidor web; no hay una API aparte.

- Código: `android/` (paquete `app.forja.mentor`).
- Compilación: `.github/workflows/android.yml` genera un `.apk` de prueba y el
  `.aab` firmado para Play en cada PR y en cada push a `main` que toque `android/`.
  Los archivos quedan 30 días como artefacto del run (“forja-android-N”).
- Dentro de la app las gemas se compran con Google Play Billing (Digital Goods
  API). En la web se sigue usando Mercado Pago. Las dos compras van al mismo
  saldo de gemas (`gem_ledger`).

## Cómo funciona el cobro con Google Play

1. La tienda detecta que está dentro de la app (cookie `forja_app=android`, que se
   pone al abrir `/app?app=android`) y muestra los packs de Play con su precio local.
2. La compra la hace Google Play. La página envía el `purchaseToken` a
   `POST /api/pagos/google` (mismo origen, sesión, límite de 30 por hora).
3. El servidor consulta la compra en la API `androidpublisher` con una cuenta de
   servicio, la registra en `gem_orders` (`gp:<orderId>`, única), acredita las gemas
   una sola vez y la consume para que se pueda volver a comprar.
   Un mismo pedido nunca se acredita a dos cuentas.
4. Cada 6 horas se revisan los reembolsos (Voided Purchases API) y se descuentan
   las gemas.
5. Las compras que quedaron sin confirmar (la app se cerró a mitad de camino) se
   recuperan al volver a abrir la tienda.

## Variables

Railway (servicio web):

| Variable | Qué es |
|---|---|
| `ANDROID_PACKAGE_NAME` | Opcional. Por defecto `app.forja.mentor`. |
| `ANDROID_CERT_SHA256` | Huella SHA-256 del certificado de firma de la app en Play (“App signing key”). Si hay varias, separadas por coma. Sin esto la app muestra la barra del navegador. |
| `GOOGLE_PLAY_SERVICE_ACCOUNT` | JSON de la cuenta de servicio de Google Cloud (tal cual o en base64). Sin esto la tienda de la app no vende. |

GitHub (Settings → Secrets and variables → Actions):

| Secreto | Qué es |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | La clave de subida (`upload.jks`) en base64. |
| `ANDROID_KEYSTORE_PASSWORD` | Contraseña del keystore. |
| `ANDROID_KEY_ALIAS` | Alias de la clave (por ejemplo `upload`). |
| `ANDROID_KEY_PASSWORD` | Contraseña de la clave. |

Sin estos secretos el `.aab` sale sin firmar y Play no lo acepta.

## Pasos para publicar

1. **Clave de subida** (una vez, en tu computadora; guardala en un lugar seguro):
   ```sh
   keytool -genkeypair -v -keystore upload.jks -alias upload \
     -keyalg RSA -keysize 2048 -validity 10000
   base64 -i upload.jks | pbcopy   # macOS: copia el base64 para el secreto
   ```
   Cargá los cuatro secretos en GitHub y volvé a correr el workflow “android”.
2. **Cuenta de Play Console** (US$25, pago único). Si es una cuenta personal nueva,
   Google pide una prueba cerrada con al menos 12 testers durante 14 días seguidos
   antes de publicar en producción. Una cuenta de organización no tiene ese requisito
   (pide número D-U-N-S).
3. **Crear la app** `app.forja.mentor` y subir el `.aab` a la prueba interna.
   Activar “Play App Signing”.
4. **Huella para assetlinks:** Play Console → Configuración → Integridad de la app →
   Firma de apps → “SHA-256 del certificado de la clave de firma”. Copiarla en
   `ANDROID_CERT_SHA256` en Railway. Comprobar
   `https://forja-mentor.up.railway.app/.well-known/assetlinks.json`.
5. **Productos integrados** (Monetizar → Productos → Productos integrados), uno por pack:
   `gemas_300`, `gemas_1000`, `gemas_2500`, con precio en cada país.
   Los IDs tienen que ser exactamente esos.
6. **Cuenta de servicio:** en Google Cloud, crear una cuenta de servicio y una clave
   JSON; habilitar “Google Play Android Developer API”. En Play Console → Usuarios y
   permisos, invitar el email de la cuenta de servicio con permiso para ver datos
   financieros y gestionar pedidos. Cargar el JSON en `GOOGLE_PLAY_SERVICE_ACCOUNT`.
7. **Testers de licencia** (Configuración → Pruebas de licencias): agregar tu email
   para probar compras sin cobro real.
8. Ficha de la tienda: ícono `android/play-store-icon.png` (512 px), capturas,
   política de privacidad (`/privacidad`) y el formulario de seguridad de datos.
