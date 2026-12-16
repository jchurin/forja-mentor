import type { Track } from "../types";

const track: Track = {
  slug: "seguridad",
  title: "Seguridad de aplicaciones",
  description:
    "Aprende a construir software seguro desde el diseño: las vulnerabilidades del OWASP Top 10, autenticación robusta, gestión de secretos y defensa en profundidad.",
  kind: "practicas",
  icon: "🔒",
  skillIds: ["seguridad"],
  lessons: [
    {
      slug: "owasp-top-10-explicado",
      title: "El OWASP Top 10 explicado",
      summary:
        "Conoce las categorías de vulnerabilidades web más críticas del OWASP Top 10, con ejemplos concretos y cómo prevenir cada una en tu código.",
      skillId: "seguridad",
      level: "intermedio",
      minutes: 18,
      blocks: [
        {
          type: "p",
          text: "El **OWASP Top 10** es una lista, elaborada por la comunidad de la fundación OWASP a partir de datos reales de vulnerabilidades, de los riesgos de seguridad más críticos en aplicaciones web. Se actualiza cada pocos años y sirve como punto de partida común para equipos de desarrollo, auditores y empresas. No es una lista exhaustiva, pero si tu aplicación se defiende bien de estas categorías, ya está por delante de muchas.",
        },
        {
          type: "p",
          text: "Los nombres y el orden exactos varían entre ediciones, pero las ideas de fondo se mantienen. Veamos las más importantes agrupadas por concepto.",
        },
        { type: "h2", text: "Control de acceso roto" },
        {
          type: "p",
          text: "Ocupa el primer puesto en las ediciones recientes. Ocurre cuando un usuario puede hacer o ver algo que no debería. El ejemplo clásico es cambiar un número en la URL, de `/facturas/1001` a `/facturas/1002`, y ver la factura de otra persona. A esto se le llama **IDOR** (referencia directa insegura a objetos).",
        },
        {
          type: "code",
          lang: "typescript",
          code: `// Vulnerable: confía en que el id pertenece al usuario
app.get("/facturas/:id", async (req, res) => {
  const factura = await db.facturas.buscar(req.params.id);
  res.json(factura);
});

// Seguro: comprueba la propiedad en el servidor
app.get("/facturas/:id", async (req, res) => {
  const factura = await db.facturas.buscar(req.params.id);
  if (!factura || factura.usuarioId !== req.usuario.id) {
    return res.status(404).end();
  }
  res.json(factura);
});`,
          caption: "La autorización se comprueba en el servidor, en cada petición y para cada recurso.",
        },
        {
          type: "p",
          text: "Ocultar un botón en la interfaz no es control de acceso: cualquiera puede enviar la petición directamente. Deniega por defecto y verifica los permisos en el backend.",
        },
        { type: "h2", text: "Inyección" },
        {
          type: "p",
          text: "Una inyección ocurre cuando datos del usuario se interpretan como **código o comandos**. La más conocida es la inyección SQL: si construyes una consulta concatenando texto, alguien puede escribir `' OR '1'='1` en un formulario y alterar la lógica de la consulta.",
        },
        {
          type: "code",
          lang: "python",
          code: `# Vulnerable: concatenación de texto
cursor.execute("SELECT * FROM usuarios WHERE email = '" + email + "'")

# Seguro: consulta parametrizada; el driver trata email solo como dato
cursor.execute("SELECT * FROM usuarios WHERE email = %s", (email,))`,
        },
        {
          type: "p",
          text: "El mismo principio aplica a comandos del sistema operativo, consultas LDAP o NoSQL. El **Cross-Site Scripting (XSS)**, que se incluye en esta categoría, es una inyección en el navegador: si muestras texto del usuario como HTML, puede inyectar scripts. La defensa es escapar la salida según el contexto; frameworks como React lo hacen por defecto, salvo que uses APIs que lo desactivan explícitamente.",
        },
        { type: "h2", text: "Fallos criptográficos" },
        {
          type: "p",
          text: "Exponer datos sensibles por no cifrarlos o por cifrarlos mal: tráfico sin HTTPS, contraseñas guardadas en texto plano o con hashes rápidos como MD5, o algoritmos y claves débiles. Usa TLS en todo, cifra los datos sensibles en reposo y nunca inventes tu propia criptografía: usa bibliotecas probadas.",
        },
        { type: "h2", text: "Diseño inseguro y mala configuración" },
        {
          type: "list",
          items: [
            "**Diseño inseguro**: fallos que ningún código perfecto arregla, como un flujo de recuperación de contraseña que se basa en preguntas cuya respuesta es pública. Se previene pensando en amenazas desde el diseño.",
            "**Configuración de seguridad incorrecta**: modos de depuración activos en producción, mensajes de error que muestran trazas internas, credenciales por defecto, buckets de almacenamiento públicos o cabeceras de seguridad ausentes.",
          ],
        },
        { type: "h2", text: "Componentes vulnerables y fallos de integridad" },
        {
          type: "p",
          text: "Tu aplicación incluye cientos de dependencias, y una vulnerabilidad en cualquiera de ellas es una vulnerabilidad tuya. A esto se suman los fallos de integridad: actualizaciones o paquetes que no se verifican, o pipelines de CI/CD que un atacante puede manipular. Mantén un inventario de dependencias, actualízalas con regularidad y verifica lo que instalas.",
        },
        { type: "h2", text: "Autenticación, registro y SSRF" },
        {
          type: "list",
          items: [
            "**Fallos de autenticación**: permitir contraseñas débiles, no limitar intentos de inicio de sesión o gestionar mal las sesiones. Lo verás a fondo en la siguiente lección.",
            "**Fallos de registro y monitorización**: si no registras eventos de seguridad, como inicios de sesión fallidos o cambios de permisos, un ataque puede durar meses sin que nadie lo note.",
            "**SSRF** (falsificación de peticiones del lado del servidor): tu servidor descarga una URL indicada por el usuario, y este la apunta a servicios internos, como el endpoint de metadatos de la nube. Valida y restringe los destinos permitidos.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Un hilo común recorre casi todo el Top 10: **nunca confíes en la entrada del usuario**. Todo lo que llega desde fuera (parámetros, cabeceras, cookies, archivos, respuestas de terceros) debe validarse en el servidor antes de usarlo.",
        },
      ],
      keyTakeaways: [
        "El OWASP Top 10 recoge las categorías de riesgo más críticas en aplicaciones web.",
        "El control de acceso se verifica en el servidor, en cada petición y para cada recurso.",
        "Las consultas parametrizadas y el escapado de salida previenen inyecciones SQL y XSS.",
        "Las dependencias, la configuración y el registro de eventos también son superficie de ataque.",
        "Nunca confíes en la entrada del usuario: valídala siempre en el servidor.",
      ],
    },
    {
      slug: "autenticacion-y-sesiones-seguras",
      title: "Autenticación y sesiones seguras",
      summary:
        "Aprende a almacenar contraseñas con hashes lentos, gestionar sesiones y cookies con seguridad, usar MFA y elegir bien entre sesiones y JWT.",
      skillId: "seguridad",
      level: "intermedio",
      minutes: 17,
      blocks: [
        {
          type: "p",
          text: "La **autenticación** responde a «¿quién eres?»; la **autorización**, a «¿qué puedes hacer?». Es fácil confundirlas, pero son problemas distintos y ambos deben resolverse bien. En esta lección nos centramos en la autenticación y en cómo mantener a una persona identificada de forma segura entre peticiones.",
        },
        { type: "h2", text: "Almacenar contraseñas correctamente" },
        {
          type: "p",
          text: "Nunca guardes contraseñas en texto plano ni cifradas de forma reversible. Guarda un **hash** generado con un algoritmo diseñado para contraseñas: **Argon2id**, **bcrypt** o **scrypt**. Estos algoritmos son deliberadamente lentos y costosos en memoria, de modo que probar miles de millones de combinaciones se vuelve inviable para un atacante que robe la base de datos.",
        },
        {
          type: "list",
          items: [
            "**No uses MD5, SHA-1 ni SHA-256 a secas.** Son rápidos, que es justo lo que no quieres aquí.",
            "**Usa una sal única por usuario.** Evita que dos contraseñas iguales produzcan el mismo hash y anula las tablas precalculadas. Las bibliotecas modernas la generan e incluyen automáticamente.",
            "**Ajusta el coste** para que cada verificación tarde una fracción de segundo en tu hardware, y revísalo con los años.",
          ],
        },
        {
          type: "code",
          lang: "typescript",
          code: `import argon2 from "argon2";

// Registro: guarda solo el hash (incluye la sal y los parámetros)
export async function registrar(email: string, password: string) {
  const hash = await argon2.hash(password, { type: argon2.argon2id });
  await db.usuarios.crear({ email, passwordHash: hash });
}

// Inicio de sesión
export async function verificarCredenciales(email: string, password: string) {
  const usuario = await db.usuarios.buscarPorEmail(email);
  if (!usuario) return null;
  const valido = await argon2.verify(usuario.passwordHash, password);
  return valido ? usuario : null;
}`,
          caption: "La biblioteca se encarga de la sal y de comparar en tiempo constante.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Responde con el mismo mensaje genérico, «Email o contraseña incorrectos», tanto si el usuario no existe como si la contraseña es errónea. Así no revelas qué emails están registrados. Lo mismo aplica a los flujos de recuperación de contraseña.",
        },
        { type: "h2", text: "Políticas de contraseñas y MFA" },
        {
          type: "p",
          text: "Las recomendaciones modernas priorizan la **longitud** sobre las reglas de complejidad: exige un mínimo razonable (por ejemplo, 8 caracteres como mínimo absoluto, mejor más), permite contraseñas largas y frases, y rechaza las que aparecen en listas de contraseñas filtradas. Obligar a cambiarlas periódicamente sin motivo suele empeorar la seguridad, porque la gente acaba usando variaciones predecibles.",
        },
        {
          type: "p",
          text: "La medida más eficaz es la **autenticación multifactor** (MFA): algo que sabes (contraseña) más algo que tienes (una app de códigos TOTP o una llave física). Las **passkeys** basadas en WebAuthn van un paso más allá: eliminan la contraseña y son resistentes al phishing, porque la credencial está ligada al dominio legítimo.",
        },
        { type: "h2", text: "Limitar ataques de fuerza bruta" },
        {
          type: "p",
          text: "Aplica **limitación de intentos** (rate limiting) por cuenta y por dirección IP en el inicio de sesión, el registro y la recuperación de contraseña. Retrasos progresivos o un CAPTCHA tras varios fallos frenan los ataques automatizados sin bloquear a los usuarios legítimos de forma permanente.",
        },
        { type: "h2", text: "Sesiones y cookies" },
        {
          type: "p",
          text: "Tras autenticar, el servidor necesita reconocer al usuario en las siguientes peticiones. El enfoque clásico es una **sesión**: el servidor genera un identificador aleatorio y largo, guarda los datos de la sesión en su lado y envía el identificador en una cookie. Esa cookie debe configurarse con cuidado:",
        },
        {
          type: "list",
          items: [
            "`HttpOnly`: JavaScript no puede leerla, lo que limita el daño de un XSS.",
            "`Secure`: solo viaja por HTTPS.",
            "`SameSite=Lax` o `Strict`: el navegador no la envía en la mayoría de peticiones originadas en otros sitios, lo que mitiga el CSRF.",
            "Una **caducidad** razonable, tanto por inactividad como absoluta.",
          ],
        },
        {
          type: "code",
          lang: "http",
          code: `Set-Cookie: sid=Xk29fQm...; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600`,
          caption: "Una cookie de sesión bien configurada.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "**Regenera el identificador de sesión al iniciar sesión** y al cambiar privilegios. Si reutilizas el identificador previo, un atacante que lo conociera de antemano quedaría autenticado (fijación de sesión). Y al cerrar sesión, invalídala en el servidor, no solo borrando la cookie.",
        },
        { type: "h2", text: "¿Sesiones o JWT?" },
        {
          type: "p",
          text: "Un **JWT** es un token firmado que contiene los datos del usuario, así que el servidor puede validarlo sin consultar una base de datos. Es útil entre servicios o en APIs sin estado, pero tiene un inconveniente importante: **no se puede revocar fácilmente** antes de que caduque. Si usas JWT, hazlos de vida corta, verifica siempre la firma y el algoritmo esperado, y no los guardes en `localStorage`, donde cualquier XSS puede robarlos. Para la mayoría de aplicaciones web tradicionales, las sesiones en servidor con cookies seguras son más simples y fáciles de revocar.",
        },
      ],
      keyTakeaways: [
        "Guarda las contraseñas con Argon2id, bcrypt o scrypt, nunca con hashes rápidos ni en texto plano.",
        "Prioriza la longitud, rechaza contraseñas filtradas y ofrece MFA o passkeys.",
        "Limita los intentos en inicio de sesión, registro y recuperación de contraseña.",
        "Usa cookies HttpOnly, Secure y SameSite, y regenera la sesión al iniciar sesión.",
        "Los JWT son difíciles de revocar: hazlos de vida corta o prefiere sesiones en servidor.",
      ],
    },
    {
      slug: "secretos-dependencias-y-defensa-en-profundidad",
      title: "Secretos, dependencias y defensa en profundidad",
      summary:
        "Aprende a gestionar secretos sin filtrarlos, mantener seguras tus dependencias y aplicar defensa en profundidad con varias capas de protección.",
      skillId: "seguridad",
      level: "intermedio",
      minutes: 15,
      blocks: [
        {
          type: "p",
          text: "Muchas brechas de seguridad no empiezan con un ataque sofisticado, sino con algo mundano: una clave de API subida a un repositorio público, una dependencia sin actualizar o un único control que, al fallar, deja todo expuesto. Esta lección cubre tres hábitos que evitan la mayoría de esos desastres.",
        },
        { type: "h2", text: "Gestión de secretos" },
        {
          type: "p",
          text: "Un **secreto** es cualquier dato que da acceso a algo: contraseñas de bases de datos, claves de API, tokens, claves privadas. La regla número uno es simple: **los secretos nunca van en el código fuente** ni en el historial de Git.",
        },
        {
          type: "list",
          items: [
            "En desarrollo, usa variables de entorno cargadas desde un archivo `.env` que esté en `.gitignore`. Incluye en el repositorio un `.env.example` con los nombres de las variables, sin valores reales.",
            "En producción, usa un gestor de secretos (los de tu proveedor de nube, Vault o los secretos cifrados de tu plataforma de CI) en lugar de archivos sueltos.",
            "Aplica el **mínimo privilegio**: cada servicio recibe solo los secretos y permisos que necesita.",
            "**Rota** los secretos periódicamente y siempre que alguien con acceso deje el equipo.",
            "No los escribas en logs, mensajes de error ni URLs.",
          ],
        },
        {
          type: "code",
          lang: "typescript",
          code: `// config.ts: falla al arrancar si falta un secreto, en vez de fallar más tarde
function requerida(nombre: string): string {
  const valor = process.env[nombre];
  if (!valor) {
    throw new Error("Falta la variable de entorno " + nombre);
  }
  return valor;
}

export const config = {
  databaseUrl: requerida("DATABASE_URL"),
  stripeKey: requerida("STRIPE_SECRET_KEY"),
};`,
          caption: "Centraliza la lectura de configuración y valida al arrancar.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si un secreto llega a un repositorio, considéralo comprometido aunque borres el commit enseguida: puede haber sido copiado en segundos, porque hay bots que rastrean repositorios públicos en busca de claves. Lo primero es **revocarlo y rotarlo**; limpiar el historial viene después.",
        },
        {
          type: "p",
          text: "Para evitar accidentes, activa herramientas de detección de secretos como gitleaks en un hook de pre-commit y en la CI, además del escaneo que ofrecen plataformas como GitHub.",
        },
        { type: "h2", text: "Seguridad de las dependencias" },
        {
          type: "p",
          text: "El código que escribes es una fracción pequeña del que ejecutas: el resto son dependencias, y dependencias de dependencias. Eso las convierte en un objetivo atractivo, tanto por vulnerabilidades accidentales como por ataques a la cadena de suministro: paquetes maliciosos con nombres parecidos a otros populares o cuentas de mantenedores comprometidas.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Instalar exactamente lo que dice el lockfile (ideal en CI)
npm ci

# Revisar vulnerabilidades conocidas
npm audit

# Ver qué está desactualizado
npm outdated

# En Python, una herramienta equivalente
pip-audit`,
        },
        {
          type: "list",
          items: [
            "**Versiona el lockfile** (`package-lock.json`, `poetry.lock`) para que todos instalen exactamente las mismas versiones.",
            "**Automatiza las actualizaciones** con herramientas como Dependabot o Renovate, y deja que la CI con tests valide cada una.",
            "**Piénsatelo antes de añadir una dependencia**: ¿está mantenida? ¿Cuántas dependencias trae consigo? ¿Realmente la necesitas para diez líneas de código?",
            "**Revisa el nombre** antes de instalar, para no caer en paquetes con erratas intencionadas (typosquatting).",
          ],
        },
        { type: "h2", text: "Defensa en profundidad" },
        {
          type: "p",
          text: "Ningún control de seguridad es perfecto. La **defensa en profundidad** consiste en apilar varias capas independientes, de modo que si una falla, las demás sigan protegiendo. Es como un castillo: muralla, foso, guardias y una cámara cerrada, no solo una puerta muy buena.",
        },
        {
          type: "list",
          items: [
            "**Validación de entrada** en el servidor, además de la del cliente.",
            "**Consultas parametrizadas** y escapado de salida contra inyecciones.",
            "**Cabeceras de seguridad** como Content-Security-Policy, que limita qué scripts puede ejecutar el navegador incluso si se cuela un XSS.",
            "**Mínimo privilegio** en todo: el usuario de la base de datos de la aplicación no necesita poder borrar tablas.",
            "**Segmentación de red**: la base de datos no debería ser accesible desde internet.",
            "**Cifrado** en tránsito y en reposo.",
            "**Registro, alertas y copias de seguridad** probadas, para detectar ataques y recuperarte de ellos.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Al diseñar una funcionalidad nueva, hazte tres preguntas: ¿qué podría salir mal?, ¿qué pasaría si esta capa de protección fallara? y ¿cómo me enteraría? Este modelado de amenazas ligero detecta muchos problemas antes de escribir una sola línea.",
        },
        {
          type: "p",
          text: "La seguridad no es una tarea que se marca como terminada, sino un hábito que acompaña cada decisión técnica. Las capas pequeñas y consistentes, aplicadas siempre, protegen mucho más que una gran medida aplicada una sola vez.",
        },
      ],
      keyTakeaways: [
        "Los secretos nunca van en el código ni en Git: usa variables de entorno y gestores de secretos.",
        "Un secreto filtrado se revoca y rota de inmediato, aunque borres el commit.",
        "Versiona el lockfile, audita y actualiza las dependencias de forma automatizada.",
        "La defensa en profundidad apila capas independientes para que un fallo no lo exponga todo.",
        "Aplica el mínimo privilegio a servicios, usuarios de base de datos y secretos.",
      ],
    },
  ],
};

export default track;
