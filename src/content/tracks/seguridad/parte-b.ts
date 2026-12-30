import type { Lesson } from "../../types";

/**
 * Parte B del temario guiado de Seguridad de aplicaciones: resto de "Quién eres: autenticación" y
 * "Qué puedes hacer: autorización y peticiones ajenas". Ver docs/LESSON_GUIDE.md y docs/curriculum/seguridad.md.
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Quién eres: autenticación ─────────────────────────────
  {
    slug: "seguridad-contrasenas-fuertes-y-limite-de-intentos",
    title: "Contraseñas fuertes y límite de intentos",
    summary: "Qué pedirles a las contraseñas según las guías actuales y cómo frenar a los bots que prueban contraseñas con límites de intentos.",
    skillId: "seguridad",
    level: "principiante",
    minutes: 8,
    module: "Quién eres: autenticación",
    objective: "definir una política de contraseñas moderna y frenar ataques de fuerza bruta con límites de intentos y mensajes genéricos.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda ya guarda bien las contraseñas. Pero en los registros ves algo raro: miles de intentos de inicio de sesión por hora, con emails reales de tus clientes y contraseñas como `123456` o `Panaderia2026`. Alguien está probando, y si una coincide, entra.",
      },
      {
        type: "term",
        term: "Fuerza bruta",
        definition: "probar muchas contraseñas, una tras otra y de forma automática, hasta acertar.",
      },
      {
        type: "term",
        term: "Credential stuffing (relleno de credenciales)",
        definition: "probar en tu app pares de email y contraseña robados de otros sitios, aprovechando que mucha gente repite la misma contraseña.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un candado de bicicleta con tres números. Con tiempo, cualquiera prueba las mil combinaciones. Si el candado se trabara un rato después de cinco intentos fallidos, probarlas todas llevaría años. Eso es un límite de intentos.",
      },
      { type: "h2", text: "Qué pedirle a una contraseña" },
      {
        type: "p",
        text: "Durante años se pidió «una mayúscula, un número y un símbolo» y cambiar la contraseña cada tres meses. El resultado fueron contraseñas como `Verano2026!`, fáciles de adivinar. Las guías actuales, como las del NIST de Estados Unidos, recomiendan otra cosa:",
      },
      {
        type: "list",
        items: [
          "**Largo antes que complejidad:** al menos 15 caracteres si la contraseña es lo único que protege la cuenta; 8 como mínimo absoluto si además hay un segundo factor.",
          "**Permitir contraseñas largas** (64 caracteres o más), espacios y frases como «mi gato come pan los domingos».",
          "**Rechazar contraseñas conocidas:** las de listas filtradas y las obvias, como el nombre de tu app.",
          "**No obligar a cambiarlas** cada cierto tiempo, salvo que haya señales de que se filtró.",
        ],
      },
      {
        type: "check",
        question: "¿Cuál de estas políticas protege mejor a tus usuarios?",
        options: [
          "Mínimo 8 caracteres, con una mayúscula, un número y un símbolo, y cambio obligatorio cada 90 días.",
          "Mínimo 15 caracteres, frases permitidas y rechazo de contraseñas que aparecen en filtraciones conocidas.",
          "Exactamente 12 caracteres, solo letras y números, para que todas las contraseñas tengan la misma fuerza.",
        ],
        answer: 1,
        explanation: "El largo es lo que más dificulta adivinar, y rechazar contraseñas filtradas frena el relleno de credenciales. Las reglas de símbolos y los cambios forzados llevan a patrones predecibles como `Verano2026!`.",
      },
      { type: "h2", text: "Frenar los intentos" },
      {
        type: "p",
        text: "Aunque las contraseñas sean buenas, no quieres que un bot pruebe sin límite. Por eso se aplica **limitación de intentos** en el inicio de sesión, el registro y la recuperación de contraseña: las tres puertas que más se atacan.",
      },
      {
        type: "term",
        term: "Rate limiting (limitación de intentos)",
        definition: "poner un tope a cuántas peticiones acepta tu app en un tiempo dado, por ejemplo cinco intentos de inicio de sesión cada quince minutos.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `import { rateLimit } from "express-rate-limit";

const limiteLogin = rateLimit({
  windowMs: 15 * 60 * 1000, // ventana de 15 minutos
  limit: 5,                 // como máximo 5 intentos en esa ventana
  message: { error: "Demasiados intentos. Prueba de nuevo más tarde." },
});

app.post("/login", limiteLogin, iniciarSesion);
app.post("/recuperar-clave", limiteLogin, enviarEnlaceDeRecuperacion);`,
        caption: "El limitador se pone delante de las rutas sensibles: si se pasa el tope, responde 429.",
      },
      {
        type: "p",
        text: "`rateLimit` cuenta las peticiones de cada cliente, por defecto según su dirección IP. Si alguien supera 5 intentos en 15 minutos, recibe un `429` (demasiadas peticiones) sin llegar a tu código. Conviene sumar un segundo límite **por cuenta**, porque los bots reparten los intentos entre miles de direcciones.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No bloquees una cuenta para siempre después de unos fallos: cualquiera podría bloquear a otra persona a propósito escribiendo mal su contraseña. Mejor usar esperas que crecen con cada fallo, un CAPTCHA o un aviso por email al dueño de la cuenta.",
      },
      { type: "h2", text: "Mensajes que no ayudan al atacante" },
      {
        type: "p",
        text: "Si tu app dice «ese email no existe» o «contraseña incorrecta», le confirma a un atacante qué emails están registrados. Responde siempre lo mismo: «Email o contraseña incorrectos». En la recuperación pasa igual: «Si el email está registrado, te enviamos un enlace».",
      },
      {
        type: "try",
        prompt: "Tu formulario de registro dice «Ese email ya tiene una cuenta» cuando alguien intenta registrarse con un email existente. ¿Qué riesgo ves y cómo lo resolverías sin arruinar la experiencia?",
        answer: "Permite averiguar quién tiene cuenta en tu app, algo sensible si la app es, por ejemplo, de salud. Una solución: mostrar siempre «Te enviamos un email para continuar» y, por email, avisar al dueño real que ya tiene una cuenta (con un enlace para entrar o recuperar la contraseña). Así el mensaje en pantalla no revela nada.",
      },
      {
        type: "check",
        question: "Ves 20.000 intentos fallidos en una hora, cada uno desde una dirección IP distinta y contra cuentas distintas. ¿Qué defensa ayuda más?",
        options: [
          "Un límite de 5 intentos por dirección IP, porque es el que ya tienes y frena a cualquier atacante que insista mucho.",
          "Rechazar contraseñas filtradas, ofrecer un segundo factor y sumar límites por cuenta y señales como un CAPTCHA.",
          "Mostrar «ese email no existe» cuando corresponda, para que los bots se den cuenta y se rindan antes.",
        ],
        answer: 1,
        explanation: "Con una IP distinta en cada intento, el límite por IP casi no actúa: es un relleno de credenciales distribuido. Lo que más ayuda es que las contraseñas filtradas no sirvan y que haya un segundo factor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las contraseñas tienen un límite: si alguien la roba, entra. La forma más eficaz de protegerse contra eso es pedir algo más que la contraseña. Eso es la verificación en dos pasos, y su versión más moderna, las passkeys.",
      },
    ],
    keyTakeaways: [
      "Largo antes que complejidad: frases permitidas y rechazo de contraseñas filtradas.",
      "No obligues a cambiar contraseñas periódicamente sin motivo.",
      "Limita los intentos en inicio de sesión, registro y recuperación, por IP y por cuenta.",
      "Responde siempre con mensajes genéricos que no revelen qué emails existen.",
    ],
  },
  {
    slug: "seguridad-mfa-y-passkeys",
    title: "Verificación en dos pasos y passkeys",
    summary: "Por qué pedir algo más que la contraseña frena la mayoría de los robos de cuentas, qué tipos de segundo factor existen y qué cambia con las passkeys.",
    skillId: "seguridad",
    level: "principiante",
    minutes: 8,
    module: "Quién eres: autenticación",
    objective: "elegir entre SMS, app de códigos, llave física y passkeys según el riesgo, y explicar por qué una passkey resiste el phishing.",
    blocks: [
      {
        type: "p",
        text: "Una clienta de tu tienda recibe un email que parece tuyo: «Tu pedido tiene un problema, entra aquí». La página es una copia perfecta de tu login, pero en otro dominio. Escribe su contraseña y, minutos después, alguien compra con su tarjeta guardada.",
      },
      {
        type: "term",
        term: "Phishing",
        definition: "engañar a alguien con un mensaje o una página falsa para que entregue su contraseña, un código u otro dato, creyendo que se lo da al sitio real.",
      },
      {
        type: "p",
        text: "Ninguna regla de contraseñas evita esto: la clienta la entregó ella misma. Por eso se agrega un segundo paso que no depende solo de algo que se sabe.",
      },
      {
        type: "term",
        term: "MFA (autenticación multifactor)",
        definition: "pedir dos o más pruebas de tipos distintos para iniciar sesión: algo que sabes (una contraseña), algo que tienes (tu celular, una llave) o algo que eres (tu huella).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el cajero automático: necesitas la tarjeta y el PIN. Si alguien ve tu PIN, no le sirve sin la tarjeta; si te roba la tarjeta, no le sirve sin el PIN. Cada factor cubre la debilidad del otro.",
      },
      { type: "h2", text: "No todos los segundos factores valen lo mismo" },
      {
        type: "compare",
        caption: "Tipos de segundo factor, de más débil a más fuerte",
        columns: ["Cómo funciona", "Punto débil"],
        rows: [
          { label: "Código por SMS", values: ["Te llega un código al celular", "Pueden duplicar tu chip o interceptar el mensaje; y el código se puede entregar en una página falsa"] },
          { label: "App de códigos (TOTP)", values: ["Una app genera un código nuevo cada 30 segundos", "La persona igual puede escribir el código en una página falsa"] },
          { label: "Notificación en el celular", values: ["Apruebas el inicio de sesión con un toque", "Si llegan muchas, alguien puede aprobar por cansancio"] },
          { label: "Llave física o passkey", values: ["El dispositivo firma un desafío ligado al dominio real", "Muy difícil de engañar con phishing"] },
        ],
      },
      {
        type: "term",
        term: "TOTP",
        definition: "códigos de un solo uso que cambian cada pocos segundos, generados por una app como Google Authenticator a partir de un secreto que comparten tu app y el celular.",
      },
      {
        type: "check",
        question: "Tu app de finanzas personales ofrece MFA solo por SMS. Un usuario pregunta qué opción más segura podrías sumar. ¿Qué le dirías?",
        options: [
          "Ninguna: el SMS es lo más seguro porque el código llega solo al número de teléfono del usuario.",
          "Una app de códigos (TOTP) y, mejor aún, passkeys o llaves físicas, que resisten el phishing.",
          "Pedir dos contraseñas distintas en lugar de una, así el atacante tendría que adivinar las dos.",
        ],
        answer: 1,
        explanation: "El SMS es mejor que nada, pero es el más débil. Dos contraseñas siguen siendo «algo que sabes»: no son dos factores distintos. Las passkeys son las que mejor resisten el engaño.",
      },
      { type: "h2", text: "Passkeys: sin contraseña y sin phishing" },
      {
        type: "p",
        text: "Una **passkey** reemplaza a la contraseña. Al crearla, tu celular o tu computadora generan un par de claves: una privada, que nunca sale del dispositivo, y una pública, que se guarda en tu servidor. Para entrar, la persona desbloquea el dispositivo con su huella, su cara o su PIN.",
      },
      {
        type: "diagram",
        caption: "El servidor envía un desafío; el dispositivo lo firma solo si el dominio es el real. La clave privada nunca viaja.",
        layout: "flow",
        nodes: [
          { label: "Servidor", sub: "envía un desafío aleatorio" },
          { label: "Navegador", sub: "revisa el dominio real" },
          { label: "Dispositivo", sub: "firma con la clave privada", highlight: true },
          { label: "Servidor", sub: "verifica con la clave pública" },
        ],
      },
      {
        type: "p",
        text: "La clave está ligada al dominio de tu app. Si la clienta del inicio entrara a la página falsa, su dispositivo no encontraría una passkey para ese dominio y no firmaría nada. No hay nada que «entregar» por error. Las passkeys se basan en un estándar llamado **WebAuthn**.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "No implementes WebAuthn a mano: usa una biblioteca mantenida o tu proveedor de autenticación. Y piensa la recuperación desde el principio: ¿qué pasa si alguien pierde su celular? Permitir varias passkeys por cuenta y códigos de recuperación evita que la gente quede afuera.",
      },
      {
        type: "try",
        prompt: "Vas a sumar MFA a un panel de administración interno donde cinco personas manejan precios y devoluciones. ¿Qué opción elegirías y qué harías si alguien pierde su dispositivo?",
        answer: "Para pocas personas con mucho poder, conviene lo más fuerte: passkeys o llaves físicas, obligatorias. Para la pérdida: cada persona registra al menos dos (por ejemplo, el celular y una llave guardada), y la recuperación pasa por otra persona del equipo que verifica la identidad, no por un simple email.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El punto débil de muchas apps no es el login, sino la recuperación. Si para desactivar el segundo factor alcanza con responder una pregunta como «¿cuál es tu color favorito?», el MFA no sirve. La recuperación debe ser tan segura como la entrada.",
      },
      {
        type: "check",
        question: "Un atacante arma una copia de tu login y engaña a un usuario que tiene una passkey registrada. ¿Qué pasa?",
        options: [
          "El usuario le entrega la passkey sin darse cuenta, como pasaría con una contraseña escrita en la copia.",
          "El dispositivo no firma para un dominio distinto del real, así que el atacante no obtiene nada útil.",
          "La passkey solo protege si además hay un código por SMS; sin eso, el atacante entra igual.",
        ],
        answer: 1,
        explanation: "La passkey está atada al dominio con el que se creó y la clave privada nunca sale del dispositivo. Por eso se dice que es resistente al phishing.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cómo comprobar quién es alguien. Pero tu app no puede pedir la contraseña en cada clic. En la próxima lección vas a ver cómo recuerda tu servidor quién inició sesión: las sesiones y las cookies.",
      },
    ],
    keyTakeaways: [
      "El phishing roba contraseñas sin romper nada: por eso hace falta un segundo factor.",
      "MFA combina factores de tipos distintos: algo que sabes, algo que tienes, algo que eres.",
      "El SMS es el factor más débil; las passkeys y llaves físicas resisten el phishing.",
      "La recuperación de cuenta debe ser tan segura como el inicio de sesión.",
    ],
  },
  {
    slug: "seguridad-sesiones-y-cookies",
    title: "Sesiones y cookies seguras",
    summary: "Cómo recuerda tu servidor quién inició sesión, cómo configurar la cookie de sesión y cuándo regenerar o invalidar la sesión.",
    skillId: "seguridad",
    level: "intermedio",
    minutes: 8,
    module: "Quién eres: autenticación",
    objective: "configurar una cookie de sesión con `HttpOnly`, `Secure` y `SameSite`, y regenerar e invalidar la sesión en el momento correcto.",
    blocks: [
      {
        type: "p",
        text: "HTTP no tiene memoria: cada petición llega sola, sin recordar las anteriores. Si tu tienda pidiera la contraseña en cada página, nadie compraría. Necesitas que, después del login, el servidor reconozca a la persona en cada clic. Y ese «reconocimiento» es justo lo que un atacante quiere robar.",
      },
      {
        type: "term",
        term: "Sesión",
        definition: "el registro que guarda el servidor de que una persona inició sesión, identificado por un número aleatorio y largo que solo conocen el servidor y su navegador.",
      },
      {
        type: "term",
        term: "Cookie",
        definition: "un dato pequeño que el servidor le pide al navegador que guarde y que el navegador envía de vuelta, solo, en cada petición a ese sitio.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el guardarropa de un teatro. Dejas tu abrigo y te dan un número. El número no dice nada de ti, pero quien lo tenga se lleva el abrigo. El identificador de sesión es ese número: si alguien lo copia, se hace pasar por ti.",
      },
      { type: "h2", text: "La cookie de sesión bien configurada" },
      {
        type: "p",
        text: "El identificador viaja en una cookie, y la cookie tiene atributos que le dicen al navegador cómo cuidarla. Una cookie de sesión segura se ve así:",
      },
      {
        type: "code",
        lang: "http",
        code: `Set-Cookie: sid=Xk29fQm7...; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600`,
        caption: "La cabecera que envía el servidor después de un login correcto.",
      },
      {
        type: "list",
        items: [
          "`HttpOnly`: el JavaScript de la página no puede leerla. Si se cuela un XSS, no puede robar la sesión.",
          "`Secure`: solo viaja por HTTPS, nunca por una conexión sin cifrar.",
          "`SameSite=Lax`: el navegador no la envía en la mayoría de las peticiones que nacen en otros sitios.",
          "`Max-Age`: vence sola, en este caso en una hora.",
        ],
      },
      {
        type: "check",
        question: "Un atacante logra un XSS en tu tienda e intenta leer `document.cookie` para robar la sesión. La cookie tiene `HttpOnly`. ¿Qué pasa?",
        options: [
          "Obtiene la cookie igual, porque el código del atacante corre dentro de tu página y tiene sus mismos permisos.",
          "No puede leerla: `HttpOnly` la oculta al JavaScript, aunque el navegador la sigue enviando en las peticiones.",
          "La cookie se borra automáticamente al detectar el ataque, y el usuario tiene que volver a iniciar sesión.",
        ],
        answer: 1,
        explanation: "`HttpOnly` impide leerla desde JavaScript. No arregla el XSS, que sigue siendo grave, pero evita que el atacante se lleve la sesión para usarla desde su propia computadora.",
      },
      { type: "h2", text: "Regenerar e invalidar en el momento justo" },
      {
        type: "p",
        text: "Hay dos momentos críticos. Al **iniciar sesión**, crea un identificador nuevo: si reutilizas el que la persona tenía antes de entrar, alguien que lo conociera quedaría autenticado. Al **cerrar sesión**, borra la sesión en el servidor, no solo la cookie del navegador.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `app.post("/login", limiteLogin, async (req, res, next) => {
  const usuario = await verificarCredenciales(req.body.email, req.body.password);
  if (!usuario) return res.status(401).json({ error: "Email o contraseña incorrectos" });

  req.session.regenerate((err) => {   // identificador nuevo tras el login
    if (err) return next(err);
    req.session.usuarioId = usuario.id;
    res.json({ ok: true });
  });
});

app.post("/logout", (req, res, next) => {
  req.session.destroy((err) => (err ? next(err) : res.clearCookie("sid").end()));
});`,
        caption: "Con `express-session`: `regenerate` al entrar y `destroy` al salir.",
      },
      {
        type: "p",
        text: "`regenerate` descarta la sesión vieja y crea una con un identificador nuevo; recién ahí se guarda el `usuarioId`. `destroy` elimina la sesión del servidor, así que, aunque alguien tuviera copiada la cookie, ya no sirve. Lo mismo vale al cambiar la contraseña o los permisos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: guardar sesiones en la memoria del proceso. Funciona en tu compu, pero se pierden al reiniciar y no se comparten si tienes dos servidores. En producción se guardan en un almacén como Redis o tu base de datos.",
      },
      {
        type: "try",
        prompt: "Una persona cambia su contraseña porque sospecha que alguien entró a su cuenta. ¿Qué debería pasar con las sesiones abiertas en otros dispositivos?",
        answer: "Deberían cerrarse todas, salvo, quizás, la actual. Si el intruso tenía una sesión abierta, cambiar la contraseña no lo saca si su sesión sigue viva. Por eso conviene guardar las sesiones asociadas al usuario para poder invalidarlas juntas, y ofrecer «cerrar sesión en todos los dispositivos».",
      },
      {
        type: "check",
        question: "¿Qué combinación de vencimientos es más razonable para una app bancaria?",
        options: [
          "Una sesión que nunca vence, para que el usuario no tenga que volver a entrar, y un aviso por email en cada acceso.",
          "Vencimiento por inactividad (minutos sin uso) y un vencimiento máximo absoluto, aunque la persona siga activa.",
          "Solo vencimiento por inactividad, con un máximo de un año para que nadie tenga que volver a entrar seguido.",
        ],
        answer: 1,
        explanation: "La inactividad cubre la computadora que quedó abierta; el máximo absoluto limita cuánto sirve una sesión robada. Cuánto dura cada uno depende del riesgo: un banco elige tiempos cortos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las sesiones guardan el estado en tu servidor. Existe otra forma muy popular, sobre todo en APIs: los tokens JWT, que llevan la información adentro. Tienen ventajas y trampas que conviene conocer antes de elegirlos.",
      },
    ],
    keyTakeaways: [
      "Una sesión es un identificador aleatorio que el servidor asocia a quien inició sesión.",
      "La cookie de sesión va con `HttpOnly`, `Secure`, `SameSite` y un vencimiento.",
      "Regenera el identificador al iniciar sesión y destruye la sesión en el servidor al salir.",
      "En producción, guarda las sesiones en un almacén compartido, no en la memoria del proceso.",
    ],
  },
  {
    slug: "seguridad-jwt-sin-sustos",
    title: "Tokens JWT sin sustos",
    summary: "Qué es un JWT, cuándo conviene frente a las sesiones y cómo verificarlo bien: algoritmo fijo, emisor, audiencia y vencimiento corto.",
    skillId: "seguridad",
    level: "intermedio",
    minutes: 8,
    module: "Quién eres: autenticación",
    objective: "decidir entre sesiones y JWT para un caso concreto y verificar un JWT fijando algoritmo, emisor, audiencia y vencimiento.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda crece: ahora tiene una app de celular y varios servicios internos que necesitan saber quién es el usuario. Alguien del equipo propone: «Usemos JWT, así no hay que consultar la base de sesiones en cada petición». Es una buena idea en algunos casos y una fuente de errores en otros.",
      },
      {
        type: "term",
        term: "JWT (JSON Web Token)",
        definition: "un texto que lleva datos, como el identificador del usuario y cuándo vence, más una firma que prueba que los creó tu servidor y que nadie los cambió.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un JWT es como una pulsera de un festival: dice «acceso general, válida hasta el domingo» y tiene un sello difícil de falsificar. El guardia mira la pulsera sin llamar a nadie. La trampa: si alguien la roba, sirve hasta el domingo, porque el guardia no tiene una lista de pulseras canceladas.",
      },
      { type: "h2", text: "Firmado no es lo mismo que secreto" },
      {
        type: "p",
        text: "Un JWT tiene tres partes separadas por puntos: un encabezado, los datos y la firma. Los datos solo están codificados en un formato de texto (Base64URL) que cualquiera revierte sin clave: no están cifrados, así que quien tenga el token puede leerlos. La firma no los oculta; solo garantiza que no se modificaron.",
      },
      {
        type: "check",
        question: "Un compañero quiere guardar el número de documento y el saldo del usuario dentro del JWT «porque está firmado». ¿Qué le dirías?",
        options: [
          "Está bien: la firma impide que alguien lea los datos, porque el contenido del token queda cifrado.",
          "No conviene: cualquiera con el token puede leer su contenido. La firma solo evita que lo cambien.",
          "Está bien si el token dura poco, porque al vencer los datos de adentro dejan de poder leerse.",
        ],
        answer: 1,
        explanation: "Firmar no es cifrar. El contenido de un JWT se decodifica en segundos con cualquier herramienta. Pon solo lo mínimo, como el identificador del usuario.",
      },
      { type: "h2", text: "Verificar sin dejar puertas abiertas" },
      {
        type: "p",
        text: "Cada vez que recibes un JWT, hay que verificarlo por completo. Los errores clásicos son aceptar el algoritmo que dice el propio token, no revisar para quién se emitió o no controlar el vencimiento. En Node.js, la biblioteca `jose` lo hace todo en una llamada:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import { SignJWT, jwtVerify } from "jose";

const clave = new TextEncoder().encode(process.env.JWT_SECRET);

// Emitir: datos mínimos y vida corta
const token = await new SignJWT({ sub: usuario.id })
  .setProtectedHeader({ alg: "HS256" })
  .setIssuer("https://api.mitienda.com")
  .setAudience("mitienda-app")
  .setExpirationTime("15m")
  .sign(clave);

// Verificar: algoritmo, emisor y audiencia fijos; el vencimiento se revisa solo
const { payload } = await jwtVerify(token, clave, {
  algorithms: ["HS256"], issuer: "https://api.mitienda.com", audience: "mitienda-app",
});`,
        caption: "Si algo no coincide o el token venció, `jwtVerify` lanza un error y la petición se rechaza.",
      },
      {
        type: "p",
        text: "`sub` es el identificador del usuario. El emisor (`issuer`) dice quién creó el token y la audiencia (`audience`), para quién es. `HS256` es un algoritmo de firma que usa una sola clave secreta para firmar y verificar. Fijar `algorithms` evita que alguien envíe un token que diga «no tengo firma» o use otro algoritmo. `jwtVerify` también rechaza tokens vencidos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "No guardes el JWT en `localStorage`: cualquier XSS puede leerlo y llevárselo. En apps web, guárdalo en una cookie `HttpOnly`, igual que una sesión. Y la clave de firma es un secreto: si se filtra, cualquiera puede fabricar tokens válidos.",
      },
      { type: "h2", text: "¿Sesión o JWT?" },
      {
        type: "compare",
        caption: "Elegir según el caso, no por moda",
        columns: ["Sesión en el servidor", "JWT"],
        rows: [
          { label: "Dónde vive el estado", values: ["En tu almacén de sesiones", "Dentro del token"] },
          { label: "Cerrar sesión ya mismo", values: ["Fácil: borras la sesión", "Difícil: vale hasta que vence"] },
          { label: "Varios servicios lo validan", values: ["Todos consultan el almacén", "Cada uno verifica la firma solo"] },
          { label: "Buena opción para", values: ["Una app web tradicional", "APIs entre servicios, apps móviles con vida corta"] },
        ],
      },
      {
        type: "p",
        text: "Si usas JWT, la forma habitual es combinar un token de acceso muy corto, de minutos, con un **token de refresco** guardado en el servidor, que sí puedes revocar. Así, al cerrar sesión, el daño posible dura como mucho unos minutos.",
      },
      {
        type: "try",
        prompt: "Una app web clásica de turnos médicos, con un solo servidor, necesita que soporte pueda cerrar la sesión de un paciente al instante. ¿Sesión o JWT? ¿Por qué?",
        answer: "Sesión en el servidor. Con un solo servidor, consultar el almacén no cuesta nada, y cerrar una sesión al instante es tan simple como borrarla. Con JWT tendrías que armar una lista de tokens revocados, que es justo la consulta que querías evitar.",
      },
      {
        type: "check",
        question: "Un usuario reporta que le robaron el celular. Tu API usa JWT de acceso que duran 30 días y no tiene tokens de refresco. ¿Cuál es el problema?",
        options: [
          "Ninguno: el JWT está firmado, así que el ladrón no puede usarlo desde otro celular ni otra app.",
          "El ladrón puede usar el token hasta que venza, en 30 días, y no tienes forma simple de anularlo.",
          "El token se invalida solo al cambiar de red, así que el ladrón no puede usarlo fuera del wifi del usuario.",
        ],
        answer: 1,
        explanation: "La firma prueba que el token es auténtico, no que lo usa su dueño. Por eso los tokens de acceso duran poco y la revocación se hace sobre el token de refresco.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con esto cierras el módulo de autenticación: ya sabes cómo comprobar quién es alguien y recordarlo. Ahora viene la pregunta que más errores causa en el mundo real: qué puede hacer cada persona.",
      },
    ],
    keyTakeaways: [
      "Un JWT lleva datos firmados: cualquiera los puede leer, nadie los puede cambiar sin la clave.",
      "Verifica siempre el algoritmo, el emisor, la audiencia y el vencimiento.",
      "Un JWT no se revoca fácilmente: hazlo de vida corta y combínalo con un token de refresco.",
      "Para una app web tradicional, una sesión en el servidor suele ser más simple y segura.",
    ],
  },
  // ───────────────────────────── Qué puedes hacer: autorización y peticiones ajenas ─────────────────────────────
  {
    slug: "seguridad-control-de-acceso",
    title: "Control de acceso: el error número uno",
    summary: "Por qué ocultar un botón no protege nada, cómo se aprovecha un IDOR y cómo verificar en el servidor que cada recurso pertenece a quien lo pide.",
    skillId: "seguridad",
    level: "intermedio",
    minutes: 8,
    module: "Qué puedes hacer: autorización y peticiones ajenas",
    objective: "encontrar un IDOR en una ruta y corregirlo verificando en el servidor que el recurso pertenece a quien lo pide.",
    blocks: [
      {
        type: "p",
        text: "En tu tienda, cada cliente ve su factura en `/facturas/1001`. Un cliente curioso cambia el número a `1002` y aparece la factura de otra persona, con su nombre, dirección y lo que compró. Nadie robó una contraseña: la app simplemente no preguntó si esa factura era suya.",
      },
      {
        type: "term",
        term: "Control de acceso",
        definition: "las reglas que deciden, en cada petición, si quien la hace puede ver o cambiar ese recurso concreto. Es la autorización puesta en práctica.",
      },
      {
        type: "term",
        term: "IDOR (referencia directa insegura a objetos)",
        definition: "un error en el que la app usa el identificador que envía el usuario para buscar algo, sin comprobar que tiene permiso sobre eso.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio donde la tarjeta de entrada abre la puerta principal. Eso es autenticación. Pero si con esa tarjeta puedes abrir cualquier departamento, el edificio no tiene control de acceso. Cada puerta tiene que preguntar: «¿esta tarjeta es de aquí?».",
      },
      { type: "h2", text: "Comprobar la propiedad en el servidor" },
      {
        type: "p",
        text: "El control de acceso roto encabeza el OWASP Top 10 porque es fácil de olvidar: el código funciona perfecto para el usuario honesto. La corrección es siempre la misma: antes de devolver o cambiar algo, verificar en el servidor que pertenece a quien lo pide.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// Vulnerable: confía en que el id pertenece al usuario
app.get("/facturas/:id", async (req, res) => {
  const factura = await db.facturas.buscar(req.params.id);
  res.json(factura);
});

// Seguro: busca por id Y por dueño, en el servidor
app.get("/facturas/:id", async (req, res) => {
  const factura = await db.facturas.buscarUna({ id: req.params.id, usuarioId: req.usuario.id });
  if (!factura) return res.status(404).end();
  res.json(factura);
});`,
        caption: "`req.usuario` sale de la sesión, nunca de la petición.",
      },
      {
        type: "p",
        text: "En la versión segura, la búsqueda incluye al dueño: si la factura no es del usuario de la sesión, no se encuentra. Se responde `404` (no existe) en lugar de `403` (prohibido) para no confirmar que esa factura existe.",
      },
      {
        type: "check",
        question: "Tu equipo cambió los ids de las facturas de números (`1001`) a identificadores aleatorios largos. ¿Ya no hace falta comprobar el dueño?",
        options: [
          "Correcto: si nadie puede adivinar el id, nadie puede pedir una factura ajena, y comprobar el dueño sobra.",
          "Sí hace falta: los ids se filtran en enlaces, historiales y logs. Que sean difíciles de adivinar es una capa extra.",
          "Solo hace falta para usuarios no registrados, porque los registrados ya pasaron por el inicio de sesión.",
        ],
        answer: 1,
        explanation: "Los identificadores aleatorios dificultan adivinar, pero no son permisos. El control real es preguntar en cada petición si el recurso es de quien lo pide.",
      },
      { type: "h2", text: "Reglas que sirven en cualquier app" },
      {
        type: "list",
        items: [
          "**Negar por defecto:** cada ruta nueva empieza cerrada y abres lo necesario, no al revés.",
          "**Ocultar no es proteger:** quitar el botón «Eliminar» de la pantalla no impide que alguien envíe la petición.",
          "**Centralizar la decisión:** una función o middleware de permisos, no un `if` distinto copiado en cada ruta.",
          "**Revisar también lo que se cambia:** editar, borrar y exportar necesitan el mismo control que ver.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: revisar el permiso al mostrar una lista, pero no en la ruta que trae el detalle o en la que lo borra. Los atacantes no navegan tu app por los botones: prueban cada ruta de la API directamente.",
      },
      {
        type: "try",
        prompt: "Una app de gestión para clínicas tiene roles de recepción, médico y administración. Un médico solo debe ver a sus propios pacientes. ¿Qué dos comprobaciones haría el servidor al pedir `GET /pacientes/:id`?",
        answer: "Primero, que el rol tenga permiso para ver pacientes (recepción y administración quizás sí, con otros datos). Segundo, que ese paciente concreto esté asignado a ese médico. La primera revisa el tipo de acción; la segunda, el recurso puntual. Olvidar la segunda es exactamente un IDOR.",
      },
      {
        type: "check",
        question: "Una ruta `PATCH /usuarios/:id` permite editar el perfil y acepta cualquier campo del cuerpo, incluido `rol`. ¿Cuál es el riesgo principal?",
        options: [
          "Ninguno, si la ruta exige iniciar sesión, porque solo los usuarios registrados y confiables pueden llegar a llamarla.",
          "Un usuario puede enviar `rol: \"admin\"` y darse permisos, y editar perfiles ajenos si no se comprueba el `id`.",
          "Que el perfil quede con datos mal formateados si alguien manda campos que el frontend no conoce.",
        ],
        answer: 1,
        explanation: "Son dos fallos de control de acceso: no verificar que el `id` sea el propio y aceptar campos que el usuario no debería poder cambiar. Un esquema con solo los campos editables y la comprobación del dueño cierran ambos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora el atacante usaba su propia cuenta. En la próxima lección vas a ver algo más sutil: un sitio ajeno que hace que el navegador de tu usuario envíe peticiones a tu app con su sesión, sin que él lo sepa.",
      },
    ],
    keyTakeaways: [
      "El control de acceso decide, en cada petición, si alguien puede usar ese recurso concreto.",
      "Un IDOR ocurre cuando la app usa el id que envía el usuario sin comprobar el permiso.",
      "Busca por id y por dueño en el servidor; ocultar botones o ids no es proteger.",
      "Niega por defecto y centraliza las decisiones de permisos.",
    ],
  },
  {
    slug: "seguridad-csrf",
    title: "CSRF: peticiones que el usuario no quiso hacer",
    summary: "Cómo otro sitio puede aprovechar la sesión de tu usuario para enviar peticiones a tu app, y cómo frenarlo con SameSite, el origen y tokens.",
    skillId: "seguridad",
    level: "intermedio",
    minutes: 8,
    module: "Qué puedes hacer: autorización y peticiones ajenas",
    objective: "explicar cómo otro sitio puede usar la sesión de tu usuario y protegerte con `SameSite`, verificación de origen y tokens.",
    blocks: [
      {
        type: "p",
        text: "Una clienta tiene la sesión abierta en tu tienda. En otra pestaña entra a un blog de recetas. Ese blog tiene, escondido, un formulario que se envía solo a `https://mitienda.com/cuenta/email` con un email nuevo. Su navegador agrega la cookie de sesión, como siempre, y tu servidor cambia el email de la cuenta.",
      },
      {
        type: "term",
        term: "CSRF (falsificación de petición entre sitios)",
        definition: "un ataque en el que un sitio ajeno hace que el navegador de tu usuario envíe una petición a tu app, aprovechando que el navegador agrega solo la cookie de sesión.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina que tu banco acepta cualquier carta firmada con tu sello, y dejas el sello sobre el escritorio. Alguien escribe una carta pidiendo una transferencia y la sella con tu sello mientras no miras. El banco ve el sello correcto y obedece. La cookie es ese sello.",
      },
      { type: "h2", text: "Por qué funciona" },
      {
        type: "p",
        text: "El ataque no roba la cookie: ni siquiera la ve. Solo aprovecha que el navegador la envía en cada petición a tu dominio, venga de donde venga. Tu servidor recibe una petición con una sesión válida y no tiene forma de saber que la clienta no hizo clic en nada.",
      },
      {
        type: "diagram",
        caption: "El sitio malicioso dispara la petición, pero quien la envía con la cookie es el navegador de la clienta.",
        layout: "flow",
        nodes: [
          { label: "Blog malicioso", sub: "formulario oculto" },
          { label: "Navegador de la clienta", sub: "agrega la cookie de sesión", highlight: true },
          { label: "Tu servidor", sub: "ve una sesión válida" },
          { label: "Email cambiado", sub: "sin que ella lo pidiera" },
        ],
      },
      {
        type: "check",
        question: "¿Cuál de estas rutas está más expuesta a CSRF si no tiene protección?",
        options: [
          "`GET /productos`, que muestra el catálogo público a cualquier visitante.",
          "`POST /cuenta/email`, que cambia el email de quien tiene la sesión abierta.",
          "`GET /ayuda`, una página de preguntas frecuentes que cualquiera puede abrir.",
        ],
        answer: 1,
        explanation: "CSRF importa en acciones que cambian algo con la sesión del usuario. Ver el catálogo o la ayuda no le sirve de nada al atacante: no puede leer la respuesta, solo provocar la acción.",
      },
      { type: "h2", text: "Las tres defensas" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Cookies con `SameSite=Lax` o `Strict`:** el navegador no envía la cookie en formularios que nacen en otros sitios.",
          "**Revisar el origen:** en peticiones que cambian algo, el servidor comprueba la cabecera `Origin` y rechaza las que vienen de sitios ajenos.",
          "**Token anti-CSRF:** un valor secreto que tu página incluye en cada formulario y que un sitio ajeno no puede conocer.",
        ],
      },
      {
        type: "term",
        term: "Cabecera Origin",
        definition: "un dato que el navegador agrega solo a muchas peticiones e indica desde qué sitio se originaron. La página no puede falsificarla.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `const ORIGENES_PERMITIDOS = new Set(["https://mitienda.com"]);
const METODOS_SEGUROS = new Set(["GET", "HEAD", "OPTIONS"]);

app.use((req, res, next) => {
  if (METODOS_SEGUROS.has(req.method)) return next();
  const origen = req.get("Origin");
  if (!origen || !ORIGENES_PERMITIDOS.has(origen)) {
    return res.status(403).json({ error: "Origen no permitido" });
  }
  next();
});`,
        caption: "Un middleware que rechaza peticiones que cambian datos si no vienen de tu propio sitio.",
      },
      {
        type: "p",
        text: "El middleware deja pasar los métodos que solo leen. Para el resto, toma `Origin` y la compara con tu lista. Si falta o es otra, responde `403`. Muchos frameworks, como Django, Rails o Laravel, ya traen tokens anti-CSRF activados: no los desactives para «que funcione».",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar `GET` para acciones que cambian algo, como `/carrito/vaciar`. Las protecciones suelen dejar pasar los `GET`, y una simple imagen en otro sitio puede dispararlo. Todo lo que cambia datos va por `POST`, `PUT`, `PATCH` o `DELETE`.",
      },
      {
        type: "try",
        prompt: "Tu API la usa solo una app de celular, que envía el token en la cabecera `Authorization` y no usa cookies. ¿Está expuesta a CSRF? Piensa qué hace el navegador con las cookies y qué hace con esa cabecera.",
        answer: "Casi no: el CSRF depende de que el navegador agregue solo la credencial. Una cookie se agrega sola; la cabecera `Authorization`, no: la tiene que poner tu código. Un sitio ajeno no conoce el token, así que no puede incluirlo. El riesgo vuelve si algún día la API también acepta cookies.",
      },
      {
        type: "check",
        question: "Tu cookie de sesión ya tiene `SameSite=Lax`. Un compañero propone quitar la verificación de origen porque «sobra». ¿Qué opinas?",
        options: [
          "Tiene razón: `SameSite` cubre todos los casos en todos los navegadores, así que la verificación de origen sobra.",
          "Conviene mantener las dos: `SameSite` depende del navegador y tiene excepciones; la verificación de origen es otra capa.",
          "Mejor quitar `SameSite` y dejar solo la verificación de origen, porque usar las dos a la vez hace que se pisen entre sí.",
        ],
        answer: 1,
        explanation: "Cada defensa tiene huecos distintos: navegadores viejos, subdominios propios comprometidos, configuraciones raras. Sumar capas independientes es la idea de defensa en profundidad que verás al final.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En el CSRF, un sitio ajeno manda a tu usuario a hacer algo. En la próxima lección es al revés: alguien logra que tu propio servidor haga peticiones a donde no debería, incluso dentro de tu red.",
      },
    ],
    keyTakeaways: [
      "CSRF aprovecha que el navegador envía la cookie de sesión aunque la petición nazca en otro sitio.",
      "Afecta a acciones que cambian datos: nunca uses `GET` para eso.",
      "Defensas: `SameSite`, verificar la cabecera `Origin` y tokens anti-CSRF del framework.",
      "Las APIs que usan tokens en cabeceras, sin cookies, están mucho menos expuestas.",
    ],
  },
  {
    slug: "seguridad-ssrf",
    title: "SSRF: cuando tu servidor descarga lo que le piden",
    summary: "Cómo una función inocente como «importar foto desde un enlace» puede abrir tu red interna, y cómo limitarla con una lista de destinos permitidos.",
    skillId: "seguridad",
    level: "intermedio",
    minutes: 7,
    module: "Qué puedes hacer: autorización y peticiones ajenas",
    objective: "detectar una funcionalidad expuesta a SSRF y limitarla con una lista de destinos permitidos.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda suma una función cómoda: «pega el enlace de la foto de tu producto y la importamos». Tu servidor descarga lo que esté en esa dirección. Alguien pega `http://169.254.169.254/latest/meta-data/` y tu servidor, obediente, devuelve información interna de tu servidor en la nube.",
      },
      {
        type: "term",
        term: "SSRF (falsificación de peticiones del lado del servidor)",
        definition: "un ataque en el que alguien logra que tu servidor haga peticiones a direcciones elegidas por él, normalmente lugares internos a los que no tendría acceso desde afuera.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina a un empleado de recepción que atiende a cualquiera que llama y le pide: «¿me lees lo que dice el cajón tal?». Desde afuera nadie entra al edificio, pero el recepcionista sí puede abrir cajones. Si lee cualquier cajón que le nombren, el edificio está expuesto.",
      },
      { type: "h2", text: "Por qué es tan peligroso" },
      {
        type: "p",
        text: "Tu servidor está dentro de tu red. Desde ahí puede hablar con bases de datos, paneles internos y servicios de la nube que no están expuestos a internet. Si un usuario controla a qué dirección se conecta tu servidor, usa tu servidor como puerta de entrada a todo eso.",
      },
      {
        type: "term",
        term: "Servicio de metadatos",
        definition: "una dirección interna que los proveedores de nube dan a cada servidor para que consulte datos sobre sí mismo, a veces incluidas credenciales temporales.",
      },
      {
        type: "check",
        question: "¿Cuál de estas funciones está expuesta a SSRF?",
        options: [
          "Un formulario donde el usuario sube un archivo desde su computadora y el servidor lo guarda en su propio disco.",
          "Una «vista previa de enlaces» que, al pegar una dirección en el chat, hace que el servidor la descargue.",
          "Un botón que descarga un PDF generado por tu servidor con los datos de la factura del usuario.",
        ],
        answer: 1,
        explanation: "La vista previa hace que tu servidor visite una dirección elegida por el usuario. Es el patrón exacto del SSRF. Subir un archivo o descargar un PDF propio no hacen que el servidor se conecte a donde diga alguien.",
      },
      { type: "h2", text: "Limitar los destinos" },
      {
        type: "p",
        text: "La defensa más fuerte es una **lista de destinos permitidos**: en lugar de intentar adivinar qué direcciones son peligrosas, defines a cuáles puede conectarse tu servidor y rechazas el resto.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `const DOMINIOS_PERMITIDOS = new Set(["imagenes.proveedor.com", "cdn.socio.com"]);

async function importarImagen(direccion: string) {
  const url = new URL(direccion); // lanza un error si no es una dirección válida
  if (url.protocol !== "https:" || !DOMINIOS_PERMITIDOS.has(url.hostname)) {
    throw new Error("Destino no permitido");
  }
  // redirect: "error" impide que el destino te redirija a otro lugar
  return fetch(url, { redirect: "error", signal: AbortSignal.timeout(5000) });
}`,
        caption: "Solo HTTPS, solo dominios de la lista, sin seguir redirecciones y con tiempo límite.",
      },
      {
        type: "p",
        text: "`new URL` analiza la dirección de forma confiable, sin buscar textos a mano. Se exige `https:` y un dominio de la lista. `redirect: \"error\"` evita que un destino permitido te mande a otro lado, y `AbortSignal.timeout` corta la descarga si tarda demasiado.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: bloquear solo `localhost` y `127.0.0.1`. Hay decenas de formas de escribir una dirección interna, y un dominio público puede apuntar a una IP privada. Si de verdad necesitas aceptar cualquier dominio, resuelve la IP, rechaza rangos privados y conecta a esa misma IP, idealmente desde un servicio aislado de tu red.",
      },
      {
        type: "try",
        prompt: "Tu app permite configurar un «webhook»: una dirección a la que tu servidor avisa cada vez que se vende algo. No puedes usar una lista fija, porque cada cliente pone la suya. ¿Qué capas agregarías?",
        answer: "Exigir HTTPS; resolver el dominio y rechazar IPs privadas, locales y de metadatos; no seguir redirecciones; poner tiempo límite y tamaño máximo de respuesta; y enviar los webhooks desde un servicio separado, sin acceso a tu red interna ni credenciales. En la nube, además, activar la versión protegida del servicio de metadatos (en AWS, IMDSv2).",
      },
      {
        type: "check",
        question: "Un atacante pasa `https://imagenes.proveedor.com/foto.jpg`, que está en tu lista, pero ese servidor responde con una redirección a una dirección interna. Con el código de arriba, ¿qué pasa?",
        options: [
          "Tu servidor sigue la redirección y descarga la dirección interna sin darse cuenta.",
          "La petición falla, porque `redirect: \"error\"` no sigue redirecciones.",
          "La lista permitida se actualiza sola con la nueva dirección de la redirección.",
        ],
        answer: 1,
        explanation: "Por defecto, `fetch` sigue redirecciones, y ese es un truco clásico para saltar listas permitidas. Con `redirect: \"error\"` la petición se corta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Cierras así el módulo de autorización. Ahora toca proteger los datos mientras viajan y mientras están guardados, empezando por algo que ves en cada sitio: el candado de HTTPS.",
      },
    ],
    keyTakeaways: [
      "SSRF es lograr que tu servidor se conecte a direcciones elegidas por un atacante.",
      "Es peligroso porque tu servidor alcanza servicios internos y de metadatos de la nube.",
      "La mejor defensa es una lista de destinos permitidos, sin seguir redirecciones.",
      "Si debes aceptar cualquier destino, rechaza IPs privadas y aísla el servicio que hace las peticiones.",
    ],
  },
];

export default lessons;
