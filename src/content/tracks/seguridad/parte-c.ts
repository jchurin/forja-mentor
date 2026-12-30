import type { Lesson } from "../../types";

/**
 * Parte C del temario guiado de Seguridad de aplicaciones: "Proteger los datos en el camino" y "En producción".
 * Ver docs/LESSON_GUIDE.md y docs/curriculum/seguridad.md.
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Proteger los datos en el camino ─────────────────────────────
  {
    slug: "seguridad-https-y-cifrado",
    title: "HTTPS y cifrado sin inventar nada",
    summary: "Qué protege HTTPS y qué no, cómo obligar al navegador a usarlo siempre, cuándo cifrar datos guardados y por qué no inventar tu propia criptografía.",
    skillId: "seguridad",
    level: "principiante",
    minutes: 7,
    module: "Proteger los datos en el camino",
    objective: "explicar qué protege HTTPS, cuándo cifrar datos guardados y por qué nunca conviene inventar tu propia criptografía.",
    blocks: [
      {
        type: "p",
        text: "Una clienta compra en tu tienda desde el wifi gratuito de un café. Entre su celular y tu servidor hay routers, el dueño del wifi y quizás alguien conectado a la misma red. Si la conexión no está protegida, cualquiera en el camino puede leer su contraseña o cambiar la página que ve.",
      },
      {
        type: "term",
        term: "Cifrar",
        definition: "transformar datos con una clave para que solo pueda leerlos quien tenga la clave correcta. Para cualquier otra persona, son un montón de símbolos sin sentido.",
      },
      {
        type: "term",
        term: "HTTPS",
        definition: "HTTP dentro de una conexión cifrada (TLS). Protege lo que viaja entre el navegador y tu servidor y prueba, con un certificado, que el navegador habla con el sitio real.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "HTTP sin cifrar es como mandar una postal: cualquiera que la toque en el camino puede leerla. HTTPS es un sobre cerrado con un sello que prueba quién lo envía. Ojo: el sobre protege el viaje, no lo que pasa con la carta cuando llega.",
      },
      { type: "h2", text: "HTTPS en todos lados, siempre" },
      {
        type: "p",
        text: "Hoy no hay excusa para no usar HTTPS en todo el sitio, no solo en el login: los certificados son gratuitos con servicios como Let's Encrypt y la mayoría de las plataformas de hosting los configuran solas. Falta un detalle: que el navegador nunca intente entrar sin cifrar.",
      },
      {
        type: "code",
        lang: "http",
        code: `Strict-Transport-Security: max-age=31536000; includeSubDomains`,
        caption: "HSTS: durante un año, este navegador solo usará HTTPS para tu dominio y sus subdominios.",
      },
      {
        type: "p",
        text: "Esa cabecera se llama **HSTS**. La primera vez que alguien visita tu sitio por HTTPS, el navegador la recuerda y, desde ahí, convierte solo cualquier enlace `http://` en `https://`. Así nadie puede forzar una primera conexión sin cifrar en el wifi del café.",
      },
      {
        type: "check",
        question: "Tu tienda usa HTTPS solo en la página de login y el resto va por HTTP «porque no tiene datos sensibles». ¿Qué problema hay?",
        options: [
          "Ninguno: lo único sensible es la contraseña, y esa ya viaja cifrada por HTTPS en la página de login.",
          "La cookie de sesión viaja en todas las páginas: por HTTP, cualquiera en la red puede copiarla o alterar las páginas.",
          "Que el sitio se ve más lento, porque el navegador cambia de HTTP a HTTPS cada vez que entras al login.",
        ],
        answer: 1,
        explanation: "Después del login, la sesión es tan valiosa como la contraseña y viaja en cada petición. Por eso las cookies llevan `Secure` y todo el sitio va por HTTPS.",
      },
      { type: "h2", text: "Datos guardados: cifrado en reposo" },
      {
        type: "p",
        text: "HTTPS protege el viaje. Los datos guardados en tu base, tus discos y tus copias de seguridad necesitan su propia protección. Las bases de datos gestionadas en la nube suelen ofrecer **cifrado en reposo**: si alguien se lleva el disco, no puede leerlo. Actívalo, también en las copias.",
      },
      {
        type: "p",
        text: "Para datos muy sensibles, como números de documento o datos médicos, a veces se cifra cada campo con una clave que vive en un servicio aparte, como AWS KMS. Así, ni quien accede a la base puede leerlos sin pedir permiso a ese servicio.",
      },
      {
        type: "compare",
        caption: "Qué herramienta para qué dato",
        columns: ["Herramienta", "Por qué"],
        rows: [
          { label: "Contraseñas", values: ["Hash lento (Argon2id)", "Nunca necesitas recuperarlas, solo comparar"] },
          { label: "Datos en tránsito", values: ["HTTPS con HSTS", "Protege todo lo que viaja"] },
          { label: "Discos y copias", values: ["Cifrado en reposo del proveedor", "Protege si se pierde o roba el soporte"] },
          { label: "Campos muy sensibles", values: ["Cifrado con clave en un servicio aparte", "Necesitas leerlos, pero solo con permiso"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca inventes tu propia criptografía: ni un algoritmo «casero», ni cambiar letras de lugar, ni Base64 (que no es cifrado: cualquiera lo revierte). Usa bibliotecas probadas y los servicios de tu plataforma. Los errores en criptografía no se notan hasta que es tarde.",
      },
      {
        type: "try",
        prompt: "Una app de recetas médicas guarda: el email del paciente, su contraseña, el nombre del medicamento y el número de su credencial del seguro médico. Para cada dato, ¿qué protección elegirías?",
        answer: "Email: cifrado en reposo de la base y HTTPS, porque necesitas leerlo para enviar avisos. Contraseña: hash con Argon2id. Medicamento y número de credencial del seguro médico: además del cifrado en reposo, conviene cifrar esos campos con una clave en un servicio aparte, porque son datos de salud. Y en todos los casos, solo los guardas si de verdad los necesitas.",
      },
      {
        type: "check",
        question: "Un compañero «oculta» los números de tarjeta guardándolos en Base64. ¿Qué tan protegidos están?",
        options: [
          "Muy protegidos: Base64 es un tipo de cifrado que solo se revierte con la clave del servidor.",
          "Nada: Base64 es solo otra forma de escribir los datos y cualquiera lo revierte sin clave.",
          "Protegidos, siempre que la base use HTTPS para las conexiones desde la aplicación.",
        ],
        answer: 1,
        explanation: "Base64 convierte datos a texto, pero no usa ninguna clave: decodificarlo es inmediato. Y lo más seguro con las tarjetas suele ser no guardarlas y dejárselas a tu proveedor de pagos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "HSTS es una de varias cabeceras que le dicen al navegador cómo protegerte. En la próxima lección vas a ver las demás, incluida la que más limita el daño de un XSS, y vas a entender por fin qué es CORS.",
      },
    ],
    keyTakeaways: [
      "HTTPS cifra lo que viaja y prueba que el navegador habla con el sitio real.",
      "Usa HTTPS en todo el sitio y HSTS para que el navegador nunca entre sin cifrar.",
      "Cifra los datos guardados y las copias; los campos muy sensibles, con una clave aparte.",
      "Nunca inventes criptografía: Base64 no es cifrado.",
    ],
  },
  {
    slug: "seguridad-cabeceras-csp-y-cors",
    title: "Cabeceras de seguridad, CSP y CORS",
    summary: "Las cabeceras que le piden al navegador que te proteja, cómo una CSP limita el daño de un XSS y qué hace realmente CORS (y qué no).",
    skillId: "seguridad",
    level: "intermedio",
    minutes: 9,
    module: "Proteger los datos en el camino",
    objective: "activar las cabeceras de seguridad básicas, leer una política CSP simple y configurar CORS sin abrir tu API a cualquiera.",
    blocks: [
      {
        type: "p",
        text: "Aunque escapes todo, algún día puede colarse un XSS en una pantalla vieja. Y tu tienda podría aparecer dentro de otro sitio, en un marco invisible, para engañar a tus clientes y que hagan clic donde no quieren. El navegador puede frenar mucho de esto, pero solo si se lo pides.",
      },
      {
        type: "term",
        term: "Cabecera de seguridad",
        definition: "una línea que tu servidor agrega a cada respuesta para pedirle al navegador una protección: no ejecutar scripts de fuera, no mostrarse dentro de otros sitios, usar siempre HTTPS.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las reglas que le das a una niñera: «solo abre la puerta a la abuela», «no salgan del barrio». Tu casa no cambia, pero la niñera actúa con esas reglas. Las cabeceras son las reglas que le das al navegador para cuidar tu página.",
      },
      { type: "h2", text: "CSP: una lista de quién puede ejecutar código" },
      {
        type: "term",
        term: "CSP (Content Security Policy)",
        definition: "una cabecera que le dice al navegador de qué lugares puede cargar scripts, estilos e imágenes tu página. Lo que no está en la lista, no se ejecuta.",
      },
      {
        type: "p",
        text: "Con una CSP estricta, aunque alguien logre meter un script en una reseña, el navegador se niega a ejecutarlo porque no viene de un lugar permitido. No reemplaza el escapado: es la red debajo del trapecista. En Express, la biblioteca `helmet` agrega esta y otras cabeceras de una vez:",
      },
      {
        type: "code",
        lang: "javascript",
        code: `import helmet from "helmet";
import cors from "cors";

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],                          // por defecto, solo tu dominio
      scriptSrc: ["'self'", "https://js.stripe.com"],  // scripts tuyos y del proveedor de pagos
      imgSrc: ["'self'", "https://imagenes.proveedor.com"],
    },
  },
}));

app.use("/api", cors({ origin: ["https://mitienda.com"], credentials: true }));`,
        caption: "`helmet` activa CSP, HSTS y otras cabeceras; `cors` dice qué sitios pueden leer tu API.",
      },
      {
        type: "p",
        text: "`'self'` significa «mi propio dominio». La política permite scripts solo de tu dominio y del proveedor de pagos, e imágenes de tu dominio y de tu proveedor de imágenes. Además de CSP, `helmet` agrega cabeceras que impiden mostrar tu sitio dentro de marcos ajenos y que el navegador adivine tipos de archivo.",
      },
      {
        type: "check",
        question: "Tu CSP permite scripts solo de `'self'`. Un atacante logra guardar un comentario que incluye un script desde `https://malicioso.com`. ¿Qué pasa en un navegador moderno?",
        options: [
          "El script se ejecuta, porque está dentro de tu página y la CSP solo controla las imágenes.",
          "El navegador bloquea el script, porque su origen no está en la lista permitida.",
          "La CSP borra el comentario de tu base de datos y le avisa al administrador del sitio.",
        ],
        answer: 1,
        explanation: "La CSP actúa en el navegador: no toca tu base ni arregla el fallo, pero impide que el script se ejecute. Por eso limita mucho el daño de un XSS. El fallo en sí hay que corregirlo igual.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si agregas una CSP a un sitio que ya existe, empieza con la cabecera `Content-Security-Policy-Report-Only`: el navegador te avisa qué bloquearía, sin bloquear nada. Cuando la lista esté completa, pasas a la versión que bloquea.",
      },
      { type: "h2", text: "CORS: lo que casi todos entienden al revés" },
      {
        type: "p",
        text: "Por defecto, el navegador no deja que el JavaScript de un sitio lea las respuestas de otro: es la **política del mismo origen**. Si tu frontend vive en `mitienda.com` y tu API en `api.mitienda.com`, el navegador bloquea las lecturas hasta que la API diga explícitamente «este sitio puede leerme».",
      },
      {
        type: "term",
        term: "CORS",
        definition: "un mecanismo con el que tu servidor le dice al navegador qué otros sitios pueden leer sus respuestas. Relaja una protección del navegador; no protege tu servidor.",
      },
      {
        type: "p",
        text: "CORS no impide que alguien llame a tu API: cualquier programa fuera del navegador ignora CORS por completo. Solo decide qué páginas web pueden leer tus respuestas usando las credenciales del usuario. Por eso abrirlo a todos, con cookies incluidas, es tan peligroso.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: ver un error de CORS en la consola y «arreglarlo» aceptando cualquier origen, o devolviendo como permitido el mismo origen que llega en la petición. Con `credentials: true`, eso deja que cualquier sitio lea los datos de tus usuarios con su sesión. Usa una lista fija de orígenes.",
      },
      {
        type: "try",
        prompt: "Tu API pública de horarios de autobuses no usa cookies ni datos de usuarios, y quieres que cualquier sitio pueda mostrarlos. Tu API de cuenta de usuario sí usa cookies. ¿Cómo configurarías CORS en cada una?",
        answer: "La de horarios puede permitir cualquier origen y sin credenciales: los datos son públicos y no hay sesión que aprovechar. La de cuenta, solo tu propio frontend en una lista fija y con credenciales. Lo importante es separar: abrir lo público no debe abrir también lo privado.",
      },
      {
        type: "check",
        question: "Un compañero dice: «Configuré CORS solo para nuestro frontend, así que nadie más puede llamar a la API». ¿Es cierto?",
        options: [
          "Sí: CORS bloquea cualquier petición que no venga del frontend, venga de un navegador, de un script o de una terminal.",
          "No: CORS solo decide qué páginas pueden leer las respuestas en un navegador. Un script o una terminal la llama igual.",
          "Sí, siempre que la API use HTTPS, porque así solo el frontend tiene el certificado para conectarse.",
        ],
        answer: 1,
        explanation: "CORS es una regla para navegadores. Herramientas como `curl` lo ignoran. La protección de la API sigue siendo verificar quién llama y qué puede hacer.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes la app protegida por dentro y en el navegador. El último módulo es sobre llevarla a producción sin abrir puertas nuevas, empezando por el error que más filtraciones causa: claves en el código.",
      },
    ],
    keyTakeaways: [
      "Las cabeceras de seguridad le piden al navegador protecciones extra; `helmet` agrega las básicas.",
      "Una CSP define de dónde se pueden cargar scripts y limita mucho el daño de un XSS.",
      "CORS relaja una protección del navegador; no impide que nadie llame a tu API.",
      "Con credenciales, configura CORS con una lista fija de orígenes, nunca con «cualquiera».",
    ],
  },
  // ───────────────────────────── En producción ─────────────────────────────
  {
    slug: "seguridad-secretos",
    title: "Secretos fuera del código",
    summary: "Dónde guardar claves y contraseñas para que no terminen en Git, cómo cargarlas de forma segura y qué hacer si una se filtra.",
    skillId: "seguridad",
    level: "principiante",
    minutes: 8,
    module: "En producción",
    objective: "guardar claves y contraseñas fuera del repositorio, cargarlas de forma segura y actuar bien si una se filtra.",
    blocks: [
      {
        type: "p",
        text: "Para probar rápido, alguien del equipo pega la clave del proveedor de pagos directamente en el código y sube el cambio a un repositorio público. Lo borra a los diez minutos. Al día siguiente, el proveedor avisa de cargos sospechosos hechos con esa clave.",
      },
      {
        type: "term",
        term: "Secreto",
        definition: "cualquier dato que da acceso a algo: contraseñas de bases de datos, claves de API, tokens, claves privadas o la clave con la que firmas tus JWT.",
      },
      {
        type: "p",
        text: "Hay programas que revisan los repositorios públicos todo el tiempo buscando claves, y las encuentran en minutos. Además, Git guarda la historia: borrar el archivo en un commit nuevo no borra la clave de los commits anteriores.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Pegar una clave en el código es como escribir la combinación de la caja fuerte en la puerta de la caja fuerte. No importa lo buena que sea la caja: cualquiera que vea la puerta la abre. Los secretos se guardan aparte de lo que protegen.",
      },
      { type: "h2", text: "Dónde viven los secretos" },
      {
        type: "list",
        items: [
          "**En tu compu:** en un archivo `.env` que está en `.gitignore`. En el repositorio va un `.env.example` con los nombres de las variables, sin valores.",
          "**En producción:** en el gestor de secretos de tu plataforma o tu nube (como AWS Secrets Manager o las variables secretas de tu hosting).",
          "**En la CI:** en los secretos cifrados de la plataforma, como los de GitHub Actions.",
        ],
      },
      {
        type: "term",
        term: "Variable de entorno",
        definition: "un valor que el sistema le pasa a tu programa al arrancar, fuera del código. Tu app la lee por su nombre, por ejemplo `DATABASE_URL`.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// config.ts: un solo lugar lee los secretos y falla al arrancar si falta alguno
function requerida(nombre: string): string {
  const valor = process.env[nombre];
  if (!valor) throw new Error(\`Falta la variable de entorno \${nombre}\`);
  return valor;
}

export const config = {
  databaseUrl: requerida("DATABASE_URL"),
  stripeKey: requerida("STRIPE_SECRET_KEY"),
  jwtSecret: requerida("JWT_SECRET"),
};`,
        caption: "Mejor que la app no arranque a que falle a las tres de la mañana con el primer pago.",
      },
      {
        type: "p",
        text: "`requerida` lee la variable y, si no existe, corta el arranque con un mensaje claro. El mensaje dice el **nombre** de la variable, nunca su valor. El resto del código importa `config` en lugar de leer `process.env` en cualquier lado, así sabes exactamente qué secretos usa tu app.",
      },
      {
        type: "check",
        question: "¿Cuál de estas prácticas filtra un secreto?",
        options: [
          "Guardar `DATABASE_URL` en un `.env` incluido en `.gitignore`, fuera del repositorio.",
          "Registrar en el log `\"Conectando con \" + config.databaseUrl` para depurar.",
          "Subir un `.env.example` con `DATABASE_URL=` vacío, para que otros sepan qué variable cargar.",
        ],
        answer: 1,
        explanation: "La dirección de la base suele incluir usuario y contraseña. Los logs los leen muchas personas y herramientas, y se guardan por meses. Los secretos no van a logs, mensajes de error ni direcciones web.",
      },
      { type: "h2", text: "Cuando un secreto se filtra" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Revócalo y genera uno nuevo** de inmediato, en el proveedor. Este es el paso que de verdad corta el acceso.",
          "**Actualiza** el nuevo valor en el gestor de secretos y reinicia lo que lo usa.",
          "**Revisa** los registros del proveedor para ver si alguien usó la clave vieja.",
          "**Recién después**, limpia el historial de Git si hace falta.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: borrar el commit, forzar el push y dar el tema por cerrado. Si la clave estuvo visible un minuto, considérala robada. Sin revocarla, sigue funcionando para quien la copió.",
      },
      {
        type: "try",
        prompt: "Una persona deja el equipo. Tenía acceso a las claves de producción de la base de datos y del proveedor de emails. ¿Qué harías y cómo podrías hacerlo más fácil la próxima vez?",
        answer: "Rotar esas claves: generar nuevas, actualizarlas en el gestor de secretos y revocar las viejas. Para la próxima: que cada persona y servicio tenga sus propias credenciales con el mínimo de permisos, que las claves vivan solo en el gestor (no en compus personales) y tener la rotación automatizada o al menos documentada.",
      },
      {
        type: "p",
        text: "Para que el accidente no pase, suma un detector de secretos como `gitleaks` en un hook antes de cada commit y en la CI. GitHub también puede bloquear un push cuando detecta una clave conocida. Son redes de seguridad baratas.",
      },
      {
        type: "check",
        question: "Tu app usa una sola clave de API con permisos de administrador para todo: leer pedidos, enviar emails y borrar cuentas. ¿Qué mejora tiene más impacto?",
        options: [
          "Hacer la clave más larga y cambiarla una vez por año, para que sea más difícil de adivinar.",
          "Crear claves separadas con el mínimo de permisos para cada servicio: una filtración expone solo eso.",
          "Guardarla en Base64 para que no se lea a simple vista si alguien abre el archivo de configuración.",
        ],
        answer: 1,
        explanation: "El mínimo privilegio limita el daño: si se filtra la clave del servicio de emails, el atacante no puede borrar cuentas. El largo ya no es el problema, y Base64 no protege nada.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código ya no guarda secretos. Pero el código que escribes es una parte chica del que ejecutas: el resto son dependencias de otras personas. En la próxima lección vas a ver cómo cuidarlas.",
      },
    ],
    keyTakeaways: [
      "Los secretos nunca van en el código ni en Git: borrar el commit no los borra de la historia.",
      "Usa `.env` fuera de Git en tu compu y un gestor de secretos en producción y CI.",
      "Si un secreto se filtra, lo primero es revocarlo y rotarlo.",
      "Cada servicio, su propia clave con el mínimo de permisos; y un detector de secretos en la CI.",
    ],
  },
  {
    slug: "seguridad-dependencias-y-cadena-de-suministro",
    title: "Dependencias y cadena de suministro",
    summary: "Por qué una vulnerabilidad en un paquete que instalaste es tuya, cómo auditar y actualizar dependencias y cómo evitar paquetes maliciosos.",
    skillId: "seguridad",
    level: "intermedio",
    minutes: 8,
    module: "En producción",
    objective: "auditar y actualizar las dependencias de un proyecto y evaluar si conviene sumar un paquete nuevo.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda tiene 25 dependencias en `package.json`. Pero si miras la carpeta `node_modules`, hay más de 800 paquetes: las dependencias de tus dependencias. Cualquiera de ellos corre con los mismos permisos que tu código, y puede leer tus variables de entorno.",
      },
      {
        type: "term",
        term: "Dependencia",
        definition: "código de otras personas que tu proyecto usa, como una biblioteca de fechas o un framework. Las que traen tus dependencias se llaman dependencias transitivas.",
      },
      {
        type: "term",
        term: "Cadena de suministro de software",
        definition: "todo lo que interviene para que tu app llegue a producción: paquetes, registros como npm, herramientas de compilación y la CI. Si una pieza está comprometida, tu app también.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un restaurante. Puedes cocinar impecable, pero si un proveedor te vende harina contaminada, tus clientes se enferman igual. Elegir proveedores confiables, revisar lo que llega y enterarte rápido de un lote malo es parte de cocinar bien.",
      },
      { type: "h2", text: "Dos riesgos distintos" },
      {
        type: "list",
        items: [
          "**Vulnerabilidades accidentales:** un paquete legítimo tiene un error de seguridad que alguien descubre y se publica. Se arregla actualizando.",
          "**Paquetes maliciosos:** alguien publica código dañino a propósito, con un nombre parecido a uno popular o tomando la cuenta de quien mantiene un paquete real.",
        ],
      },
      {
        type: "p",
        text: "El segundo caso dejó de ser raro: en 2025 hubo varios ataques en los que paquetes populares de npm publicaron versiones que robaban credenciales al instalarse. Por eso no alcanza con actualizar: también importa **qué** instalas y **cómo**.",
      },
      {
        type: "check",
        question: "Vas a instalar `expres` para un proyecto nuevo. El paquete existe, tiene pocas descargas y se publicó la semana pasada. ¿Qué es lo más probable?",
        options: [
          "Que sea una versión nueva y mejorada de Express, publicada con otro nombre para no romper los proyectos viejos.",
          "Que sea typosquatting: un paquete con un nombre casi igual a uno popular para que alguien lo instale por error.",
          "Que sea la versión de Express para desarrollo, la que se usa en tu computadora antes de pasar a producción.",
        ],
        answer: 1,
        explanation: "El paquete real se llama `express`. Los nombres con una letra de menos, pocas descargas y muy nuevos son la señal clásica de typosquatting. Revisa siempre el nombre exacto antes de instalar.",
      },
      { type: "h2", text: "Los hábitos que te cubren" },
      {
        type: "code",
        lang: "bash",
        code: `# En la CI: instalar exactamente lo que dice el lockfile
npm ci

# Ver vulnerabilidades conocidas en tus dependencias
npm audit

# Ver qué paquetes están desactualizados
npm outdated

# En Python, el equivalente para auditar
pip-audit`,
        caption: "Comandos de npm y de Python para auditar y mantener dependencias.",
      },
      {
        type: "term",
        term: "Lockfile",
        definition: "un archivo, como `package-lock.json`, que anota la versión exacta y la huella de cada paquete instalado, para que todos instalen exactamente lo mismo.",
      },
      {
        type: "p",
        text: "`npm ci` instala lo que dice el lockfile y falla si no coincide con `package.json`: nada de versiones nuevas por sorpresa en producción. `npm audit` compara tus versiones con una base de vulnerabilidades conocidas. `npm outdated` muestra qué está atrasado.",
      },
      {
        type: "list",
        items: [
          "**Versiona el lockfile** en Git, siempre.",
          "**Automatiza las actualizaciones** con Dependabot o Renovate, y deja que tus tests validen cada una.",
          "**Fija las acciones de la CI** por su commit exacto, no por una etiqueta que alguien puede mover.",
          "**Desconfía de los scripts de instalación:** algunos gestores, como pnpm, ya no los ejecutan por defecto para dependencias.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: correr `npm audit fix --force` para que desaparezcan los avisos. Puede saltar a versiones mayores que rompen tu app. Lee cada aviso: muchos no afectan a cómo usas el paquete, y los que sí, se actualizan con tests.",
      },
      {
        type: "try",
        prompt: "Necesitas formatear un número como moneda y encuentras un paquete con 3 dependencias propias, una persona a cargo y el último cambio hace cuatro años. ¿Lo instalarías? ¿Qué alternativa buscarías primero?",
        answer: "Probablemente no. Primero revisaría si el lenguaje ya lo resuelve: en JavaScript, `Intl.NumberFormat` formatea monedas sin instalar nada. Si hiciera falta un paquete, buscaría uno mantenido, con actividad reciente y pocas dependencias. Cada paquete que no agregas es un riesgo menos.",
      },
      {
        type: "check",
        question: "`npm audit` informa una vulnerabilidad crítica en un paquete que solo usas en tus tests. ¿Cómo la priorizarías?",
        options: [
          "Igual que si estuviera en producción: hay que frenar todo ya y no subir nada hasta resolverla.",
          "Ver si afecta cómo la usas: si no llega a producción suele ser menos urgente, pero conviene actualizar (la CI maneja secretos).",
          "Ignorarla para siempre, porque los tests no llegan a producción y lo que pasa en ellos no le importa a nadie.",
        ],
        answer: 1,
        explanation: "Prioriza según el uso real. Las dependencias de desarrollo no llegan a los usuarios, pero corren en las compus del equipo y en la CI, donde hay credenciales. No son urgentes como producción, ni irrelevantes.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Código y dependencias en orden. Pero una app segura puede quedar expuesta por cómo se configura en producción, o por lo que muestra cuando algo falla. De eso trata la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Tus dependencias, y las dependencias de ellas, corren con los mismos permisos que tu código.",
      "Hay dos riesgos: vulnerabilidades accidentales y paquetes maliciosos o typosquatting.",
      "Versiona el lockfile, usa `npm ci` en la CI y automatiza auditorías y actualizaciones.",
      "Antes de sumar un paquete, revisa si lo necesitas, su nombre exacto y si está mantenido.",
    ],
  },
  {
    slug: "seguridad-configuracion-y-errores",
    title: "Configuración segura y errores que no hablan de más",
    summary: "Los descuidos de configuración que más exponen apps en producción y cómo manejar errores sin revelar detalles internos, fallando de forma cerrada.",
    skillId: "seguridad",
    level: "intermedio",
    minutes: 7,
    module: "En producción",
    objective: "revisar la configuración de producción de una app y manejar errores sin revelar detalles internos y fallando de forma cerrada.",
    blocks: [
      {
        type: "p",
        text: "Un viernes, la tienda muestra un error en el checkout. En la pantalla aparece una página llena de texto: la consulta SQL que falló, la ruta de los archivos del servidor, la versión de la base de datos y parte de la configuración. Nadie atacó nada: la app se quedó en modo de desarrollo.",
      },
      {
        type: "term",
        term: "Modo de depuración",
        definition: "una configuración para desarrollar que muestra errores detallados y herramientas internas. Ayuda en tu compu; en producción, regala información a cualquiera.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una casa nueva donde dejaste puestas las llaves de la obra, el portón del garaje abierto y el plano pegado en la puerta. La casa está bien construida, pero quedó con la configuración de la obra. Antes de mudarte, hay que cerrar todo eso.",
      },
      { type: "h2", text: "La lista de control de producción" },
      {
        type: "list",
        items: [
          "Modo de depuración apagado (por ejemplo, `DEBUG = False` en Django o `NODE_ENV=production` en Node).",
          "Sin usuarios ni contraseñas por defecto, como `admin`/`admin` en paneles o bases de datos.",
          "Paneles de administración y documentación interna de la API no expuestos a todo internet.",
          "Almacenamiento de archivos privado por defecto y puertos de bases de datos cerrados al exterior.",
          "Funciones y rutas de ejemplo eliminadas; cabeceras de seguridad activas.",
        ],
      },
      {
        type: "check",
        question: "Un bot encuentra la base de datos de tu tienda accesible desde internet con el usuario y la contraseña que trae por defecto. ¿En qué categoría del OWASP Top 10 cae?",
        options: [
          "Inyección.",
          "Configuración insegura.",
          "Fallos en la cadena de suministro.",
        ],
        answer: 1,
        explanation: "No hay un error en tu código ni en una dependencia: el problema es cómo quedó configurado el sistema. Es de los errores más explotados por bots porque se encuentra con un simple escaneo.",
      },
      { type: "h2", text: "Errores que no hablan de más" },
      {
        type: "p",
        text: "Cuando algo falla, la persona necesita saber que falló y qué hacer. Tú necesitas todos los detalles para arreglarlo. La clave es separar: el detalle va al log y al usuario le llega un mensaje genérico con un código para rastrearlo.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `import { randomUUID } from "node:crypto";

// Manejador de errores de Express: va al final, después de todas las rutas
app.use((err, req, res, next) => {
  const idError = randomUUID();
  logger.error({ idError, err, ruta: req.path }, "Error no controlado");
  res.status(500).json({
    error: "Algo salió mal. Si el problema sigue, contáctanos con este código.",
    idError,
  });
});`,
        caption: "El detalle completo queda en el log; el usuario recibe un código para pedir ayuda.",
      },
      {
        type: "p",
        text: "Express reconoce este manejador porque recibe cuatro parámetros. Genera un identificador único, guarda el error completo en el log junto con ese identificador y responde un mensaje que no revela nada interno. Si un cliente llama a soporte con el código, encuentras el error exacto en segundos.",
      },
      {
        type: "term",
        term: "Fallar de forma cerrada",
        definition: "diseñar el código para que, si algo inesperado pasa, la respuesta sea negar el acceso o detener la acción, nunca permitirla por defecto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: un `try/catch` que, si el servicio de permisos no responde, devuelve `true` «para no molestar al usuario». Un atacante solo necesita hacer que ese servicio falle para pasar. Ante la duda, se niega.",
      },
      {
        type: "try",
        prompt: "Tu app consulta un servicio externo antifraude antes de aprobar cada pago. Un día ese servicio no responde. ¿Qué debería hacer tu app? Piensa en el riesgo de cada opción.",
        answer: "Fallar de forma cerrada sería no aprobar el pago automáticamente: dejarlo pendiente, avisar al cliente que se está revisando y alertar al equipo. Aprobar sin revisar abre la puerta al fraude justo cuando el control no funciona. Según el negocio, se puede decidir otra cosa, pero debe ser una decisión consciente, no un `catch` olvidado.",
      },
      {
        type: "check",
        question: "Ante un login fallido por un error interno de la base de datos, ¿qué respuesta es mejor?",
        options: [
          "Mostrar el mensaje de la base de datos tal cual, para que el usuario sepa exactamente qué pasó y lo reporte.",
          "Un mensaje genérico como «No pudimos iniciar tu sesión, prueba de nuevo», con el detalle guardado en el log.",
          "Dejar entrar al usuario sin revisar la contraseña, porque el error fue del sistema y no culpa suya.",
        ],
        answer: 1,
        explanation: "El mensaje de la base revela detalles internos, y dejar entrar ante un error es fallar abierto. El mensaje genérico con detalle en el log cumple las dos reglas de esta lección.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Acabas de mandar errores al log. Pero un log sirve para mucho más que depurar: es la forma de enterarte de que alguien está atacando tu app. En la próxima lección vas a ver qué registrar y cuándo alertar.",
      },
    ],
    keyTakeaways: [
      "Muchas brechas vienen de la configuración: depuración activa, claves por defecto, servicios expuestos.",
      "Revisa una lista de control antes de cada salida a producción.",
      "El detalle de un error va al log; el usuario recibe un mensaje genérico con un código.",
      "Ante un fallo inesperado, niega: falla de forma cerrada.",
    ],
  },
  {
    slug: "seguridad-logs-y-alertas",
    title: "Logs y alertas de seguridad",
    summary: "Qué eventos de seguridad registrar, qué datos nunca deben ir a un log y qué alertas configurar para enterarte de un ataque a tiempo.",
    skillId: "seguridad",
    level: "intermedio",
    minutes: 7,
    module: "En producción",
    objective: "decidir qué eventos de seguridad registrar, qué datos nunca deben ir a un log y qué alertas configurar.",
    blocks: [
      {
        type: "p",
        text: "Un cliente te escribe: «Alguien cambió el email de mi cuenta y compró con mi tarjeta». Vas a los logs para entender qué pasó y solo encuentras «GET /productos 200» repetido miles de veces. No sabes cuándo entró, desde dónde, ni si le pasó a alguien más.",
      },
      {
        type: "term",
        term: "Log",
        definition: "el registro que tu app va escribiendo de lo que pasa: peticiones, errores y eventos importantes, cada uno con la fecha y hora.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Los logs son las cámaras de seguridad de tu app. Una cámara que no graba la puerta principal no sirve, y una que graba pero nadie mira tampoco. Hace falta grabar lo importante y tener a alguien, o algo, que avise cuando pasa algo raro.",
      },
      { type: "h2", text: "Qué registrar (y qué no)" },
      {
        type: "list",
        items: [
          "Inicios de sesión exitosos y fallidos, y bloqueos por límite de intentos.",
          "Cambios de contraseña, email, segundo factor y permisos.",
          "Accesos denegados por control de acceso: muchos seguidos indican que alguien prueba.",
          "Acciones administrativas: devoluciones, cambios de precios, exportación de datos.",
        ],
      },
      {
        type: "p",
        text: "Cada evento debería decir **quién** (el id del usuario), **qué**, **cuándo**, **desde dónde** (la IP, es decir, la dirección de red de quien hizo la petición) y **el resultado**. Y hay datos que nunca van al log: contraseñas, tokens, cookies de sesión, números de tarjeta completos ni claves de API.",
      },
      {
        type: "code",
        lang: "javascript",
        code: `import pino from "pino";

const logger = pino({
  // estos campos se reemplazan por [Redacted] antes de escribirse
  redact: ["req.headers.authorization", "req.headers.cookie", "*.password", "*.token"],
});

logger.warn(
  { evento: "login_fallido", usuarioId: usuario?.id, ip: req.ip },
  "Inicio de sesión fallido",
);`,
        caption: "Logs estructurados con `pino`: cada evento es un objeto y los campos sensibles se ocultan solos.",
      },
      {
        type: "p",
        text: "`pino` escribe cada evento como un objeto JSON en lugar de una frase libre, así después puedes buscar todos los `login_fallido` de una IP. La opción `redact` oculta campos sensibles aunque alguien los mande al log por error.",
      },
      {
        type: "check",
        question: "Para depurar un problema de pagos, un compañero propone registrar el cuerpo completo de cada petición al checkout. ¿Qué riesgo hay?",
        options: [
          "Ninguno: más información siempre es mejor para depurar, y los logs solo los lee el equipo de desarrollo.",
          "El cuerpo puede incluir tarjetas, direcciones o tokens, y los logs los leen muchas personas y se guardan por años.",
          "Que los logs ocupen un poco más de espacio en disco y haya que pagar algo más por el almacenamiento.",
        ],
        answer: 1,
        explanation: "Los logs suelen estar mucho menos protegidos que la base de datos. Registrar todo «por las dudas» convierte tus logs en una copia sin cuidar de los datos sensibles.",
      },
      { type: "h2", text: "De los logs a las alertas" },
      {
        type: "p",
        text: "Nadie lee millones de líneas. Por eso se definen **alertas**: reglas que avisan a una persona cuando aparece un patrón sospechoso. Pocas y buenas: si suenan todo el día, el equipo deja de mirarlas.",
      },
      {
        type: "compare",
        caption: "Alertas útiles para empezar",
        columns: ["Qué la dispara", "Qué puede indicar"],
        rows: [
          { label: "Muchos logins fallidos", values: ["Picos por encima de lo normal", "Fuerza bruta o relleno de credenciales"] },
          { label: "Accesos denegados", values: ["Un mismo usuario con decenas de 404 o 403 seguidos", "Alguien probando ids ajenos (IDOR)"] },
          { label: "Cambios sensibles", values: ["Un usuario nuevo con rol de administrador", "Una cuenta comprometida o un abuso interno"] },
          { label: "Exportaciones", values: ["Descargas masivas de datos fuera de horario", "Robo de información"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si un atacante entra, lo primero que intenta es borrar sus huellas. Envía los logs a un servicio aparte, donde la app pueda escribir pero no borrar, y define cuánto tiempo se guardan y quién puede leerlos.",
      },
      {
        type: "try",
        prompt: "Revisa tu app de turnos (o una que conozcas): elige tres eventos que hoy no registra y que te ayudarían a investigar un robo de cuenta.",
        answer: "Por ejemplo: el cambio de email o de teléfono de la cuenta (con IP y dispositivo), el desactivado del segundo factor y los inicios de sesión desde un país o dispositivo nuevo. Con esos tres puedes reconstruir cuándo empezó el robo y avisar al usuario apenas pasa.",
      },
      {
        type: "check",
        question: "¿Cuál de estos eventos conviene que dispare una alerta inmediata a una persona?",
        options: [
          "Cada visita a la página de inicio, para saber en el momento cuánta gente entra.",
          "Que una cuenta reciba permisos de administrador fuera del proceso habitual.",
          "Cada producto agregado al carrito, así el equipo ve en tiempo real qué se vende.",
        ],
        answer: 1,
        explanation: "Un cambio de permisos de administrador es raro y muy sensible: si no fue planeado, alguien tiene que mirarlo ya. Las visitas y los carritos son actividad normal: registrar sí, alertar no.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los logs te ayudan a enterarte cuando algo pasa. Mejor aún es encontrar los problemas antes de que lleguen a producción. En la próxima lección vas a sumar pruebas de seguridad a tu flujo de trabajo.",
      },
    ],
    keyTakeaways: [
      "Registra los eventos de seguridad: logins, cambios sensibles, accesos denegados y acciones de administración.",
      "Cada evento dice quién, qué, cuándo, desde dónde y con qué resultado.",
      "Nunca registres contraseñas, tokens, cookies ni datos de tarjeta; usa logs estructurados con campos ocultos.",
      "Pocas alertas, bien elegidas, y logs guardados donde un atacante no pueda borrarlos.",
    ],
  },
  {
    slug: "seguridad-pruebas-de-seguridad",
    title: "Pruebas de seguridad en tu pipeline",
    summary: "Cómo escribir tests que verifican permisos y qué análisis automáticos sumar a la CI: código, dependencias, secretos y la app en ejecución.",
    skillId: "seguridad",
    level: "intermedio",
    minutes: 8,
    module: "En producción",
    objective: "escribir un test que verifique un permiso y elegir qué análisis automáticos (SAST, dependencias, secretos, DAST) sumar a tu CI.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo corrigió el IDOR de las facturas. Tres meses después, alguien reescribe esa ruta para hacerla más rápida y, sin darse cuenta, quita la comprobación del dueño. Los tests pasan, porque solo verificaban que la factura se mostrara. El error vuelve a producción.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el control técnico de un auto. No confías en que el conductor revise los frenos cada mañana: hay inspecciones fijas que lo hacen siempre igual. Las pruebas de seguridad automáticas son esas inspecciones: revisan lo mismo en cada cambio, aunque nadie se acuerde.",
      },
      { type: "h2", text: "Tests que verifican lo que no debe pasar" },
      {
        type: "p",
        text: "Los tests habituales comprueban que las cosas funcionan. Los de seguridad comprueban que lo prohibido **falla**: que Ana no ve la factura de Bruno, que un usuario común no entra al panel, que un token vencido se rechaza.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `import request from "supertest";
import { test, expect } from "vitest";
import { app } from "../src/app";
import { crearUsuarioConFactura, iniciarSesion } from "./ayudantes";

test("Ana no puede ver la factura de Bruno", async () => {
  const bruno = await crearUsuarioConFactura();
  const cookieDeAna = await iniciarSesion("ana@ejemplo.com");

  const res = await request(app)
    .get(\`/facturas/\${bruno.facturaId}\`)
    .set("Cookie", cookieDeAna);

  expect(res.status).toBe(404);
});`,
        caption: "Un test con Vitest y Supertest que falla si alguien vuelve a romper el control de acceso.",
      },
      {
        type: "p",
        text: "El test crea a Bruno con una factura, inicia sesión como Ana y pide la factura de Bruno con la cookie de Ana. Espera un `404`. Si mañana alguien quita la comprobación del dueño, la respuesta será `200` y la CI frena el cambio antes de llegar a producción.",
      },
      {
        type: "check",
        question: "¿Cuál de estos tests protege mejor contra que un usuario común borre productos?",
        options: [
          "Un test que verifica que un administrador puede borrar un producto y que ese producto desaparece de la lista pública.",
          "Uno que verifica que un usuario común recibe un error al intentar borrar un producto y que el producto sigue ahí.",
          "Un test que verifica que el botón «Borrar» no aparece en la pantalla cuando entra un usuario común.",
        ],
        answer: 1,
        explanation: "El primero prueba el camino feliz; el tercero, solo la pantalla, que se puede saltar. El segundo prueba la regla en el servidor y que no hubo efecto: justo lo que importa.",
      },
      { type: "h2", text: "Los análisis automáticos" },
      {
        type: "term",
        term: "SAST (análisis estático)",
        definition: "herramientas que leen tu código sin ejecutarlo y avisan de patrones peligrosos, como una consulta armada pegando textos. Ejemplos: Semgrep y CodeQL.",
      },
      {
        type: "term",
        term: "DAST (análisis dinámico)",
        definition: "herramientas que atacan tu app mientras corre, como lo haría alguien de afuera, y reportan lo que encuentran. Ejemplo: OWASP ZAP.",
      },
      {
        type: "compare",
        caption: "Qué revisa cada tipo de análisis y cuándo correrlo",
        columns: ["Qué encuentra", "Cuándo"],
        rows: [
          { label: "Tests de seguridad propios", values: ["Reglas de tu negocio: permisos, roles, límites", "En cada cambio"] },
          { label: "SAST", values: ["Patrones peligrosos en tu código", "En cada pull request"] },
          { label: "Dependencias", values: ["Paquetes con vulnerabilidades conocidas", "En cada cambio y a diario"] },
          { label: "Secretos", values: ["Claves pegadas en el código", "Antes del commit y en cada pull request"] },
          { label: "DAST", values: ["Fallos visibles desde afuera: cabeceras, errores, inyecciones", "Contra un entorno de pruebas, periódicamente"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: activar todas las herramientas a la vez, recibir 400 avisos y que el equipo los ignore. Empieza con pocas reglas y que bloqueen la CI solo los hallazgos graves. Ninguna herramienta entiende tu negocio: los IDOR casi siempre los encuentran tus propios tests, no un escáner.",
      },
      {
        type: "try",
        prompt: "Tu equipo tiene tiempo para sumar solo dos cosas a la CI este mes. La app es una API con usuarios, roles y pagos. ¿Cuáles elegirías y por qué?",
        answer: "Una opción razonable: tests de control de acceso para las rutas más sensibles (pagos, datos de usuarios, administración), porque cubren el riesgo número uno y ninguna herramienta lo detecta bien; y el análisis de dependencias y secretos, que se activa en minutos y frena dos de las causas más comunes de filtraciones. SAST y DAST pueden venir el mes siguiente.",
      },
      {
        type: "check",
        question: "Semgrep marca una consulta SQL como posible inyección, pero tú ves que usa parámetros correctamente. ¿Qué haces?",
        options: [
          "Desactivar Semgrep en todo el proyecto, porque una herramienta que se equivoca así genera más ruido que ayuda.",
          "Revisar con cuidado y, si de verdad es un falso positivo, marcarlo como tal en esa línea, con un comentario del porqué.",
          "Reescribir la consulta pegando los textos directamente en el SQL, para que la herramienta deje de quejarse.",
        ],
        answer: 1,
        explanation: "Las herramientas a veces se equivocan. Lo correcto es revisar, documentar el falso positivo y seguir: así el resto de las reglas siguen protegiendo y el equipo confía en los avisos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las pruebas encuentran errores en lo que ya construiste. La última lección va un paso antes: cómo detectar problemas cuando la funcionalidad todavía es solo una idea, pensando como un atacante.",
      },
    ],
    keyTakeaways: [
      "Los tests de seguridad comprueban que lo prohibido falla, no solo que lo permitido funciona.",
      "Un test de permisos evita que un error corregido vuelva sin que nadie lo note.",
      "SAST lee el código, DAST ataca la app en ejecución; dependencias y secretos se revisan en cada cambio.",
      "Empieza con pocas reglas útiles: muchos avisos ignorados no protegen a nadie.",
    ],
  },
  {
    slug: "seguridad-modelado-de-amenazas-y-defensa-en-profundidad",
    title: "Pensar como atacante: modelado de amenazas",
    summary: "Cómo revisar una funcionalidad antes de construirla con cuatro preguntas, y por qué varias capas de defensa protegen más que una muy buena.",
    skillId: "seguridad",
    level: "intermedio",
    minutes: 8,
    module: "En producción",
    objective: "hacer un modelado de amenazas ligero de una funcionalidad nueva y proponer varias capas de defensa independientes.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda va a lanzar «regala una tarjeta de regalo»: compras un código, se lo envías a alguien por email y esa persona lo usa en su compra. El código puede estar perfecto y la idea, igual, tener un agujero. ¿Y si alguien adivina códigos? ¿Y si los usa dos veces al mismo tiempo?",
      },
      {
        type: "p",
        text: "Estos problemas no son de código: son de diseño. Ningún test los encuentra si nadie los pensó. Por eso, antes de construir algo importante, conviene dedicar media hora a pensar como alguien que quiere romperlo.",
      },
      {
        type: "term",
        term: "Modelado de amenazas",
        definition: "revisar una funcionalidad, idealmente antes de construirla, para encontrar qué podría salir mal, quién podría aprovecharlo y qué hacer al respecto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es lo que hace alguien antes de dejar su casa sola en vacaciones: recorre las puertas y ventanas preguntándose por dónde entraría un ladrón. No necesita ser experto en robos: le alcanza con mirar su casa con otros ojos.",
      },
      { type: "h2", text: "Cuatro preguntas alcanzan" },
      {
        type: "list",
        ordered: true,
        items: [
          "**¿Qué estamos construyendo?** Un dibujo simple: quién usa qué, qué datos viajan y dónde se guardan.",
          "**¿Qué puede salir mal?** Recorre el dibujo con el OWASP Top 10 en la mano y con casos de abuso del negocio.",
          "**¿Qué vamos a hacer al respecto?** Para cada riesgo: evitarlo, reducirlo, aceptarlo conscientemente o pasárselo a otro (como un proveedor de pagos).",
          "**¿Lo hicimos bien?** Revisar que cada medida exista y tenga su test.",
        ],
      },
      {
        type: "check",
        question: "En el modelado de las tarjetas de regalo, alguien pregunta: «¿Qué pasa si dos personas usan el mismo código en el mismo segundo?». ¿Qué tipo de riesgo es?",
        options: [
          "Una inyección SQL, porque los dos usos del código llegan a la base de datos casi al mismo tiempo con datos del usuario.",
          "Uno de diseño: si la app revisa el saldo y lo descuenta en dos pasos separados, pasan los dos usos. Hay que descontar de forma atómica.",
          "Un problema de HTTPS, porque dos conexiones cifradas a la vez desde lugares distintos pueden mezclar sus datos.",
        ],
        answer: 1,
        explanation: "Es una condición de carrera, un riesgo de diseño. Se resuelve haciendo que revisar y descontar sea una sola operación, por ejemplo una actualización en la base que solo funciona si el saldo alcanza.",
      },
      { type: "h2", text: "Defensa en profundidad" },
      {
        type: "p",
        text: "Ningún control es perfecto. La **defensa en profundidad** consiste en apilar varias capas independientes, para que, si una falla, las demás sigan protegiendo. Es lo que fuiste armando en toda la ruta, aunque no lo llamaras así.",
      },
      {
        type: "diagram",
        caption: "Cada capa protege por su cuenta: si un atacante pasa una, todavía le quedan las de adentro.",
        layout: "nested",
        root: {
          label: "Tu app en producción",
          sub: "HTTPS, cabeceras, límites de intentos",
          children: [
            {
              label: "Cada petición",
              sub: "validación, autenticación, permisos",
              children: [
                {
                  label: "Los datos",
                  sub: "consultas parametrizadas, cifrado",
                  highlight: true,
                  children: [{ label: "Logs y alertas", sub: "para enterarte si algo falla" }],
                },
              ],
            },
          ],
        },
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para cada capa, pregúntate: «Si esta fallara, ¿qué me protege?». Si la respuesta es «nada», ahí falta una capa. Por ejemplo: si se cuela un XSS, la CSP y las cookies `HttpOnly` limitan el daño.",
      },
      {
        type: "try",
        prompt: "Haz un modelado rápido de las tarjetas de regalo. Para cada pregunta, escribe una o dos ideas: ¿qué construimos?, ¿qué puede salir mal?, ¿qué hacemos?",
        answer: "Qué construimos: un comprador paga, la app genera un código, lo envía por email y alguien lo canjea. Qué puede salir mal: adivinar códigos, canjear dos veces a la vez, ver el saldo de códigos ajenos, pagos con tarjetas robadas para comprar tarjetas de regalo. Qué hacemos: códigos largos y aleatorios, límite de intentos de canje, descuento atómico del saldo, control de que solo el dueño ve sus códigos, alertas por compras masivas y un test para cada regla.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Si algo sale mal a pesar de todo, ten un plan escrito antes de necesitarlo: quién decide, cómo se cortan los accesos, cómo se rotan las claves y cómo se avisa a los usuarios afectados. En muchos países, avisar a tiempo es además una obligación legal.",
      },
      {
        type: "check",
        question: "Un compañero dice: «Ya tenemos un firewall muy bueno, así que no hace falta validar en el servidor ni usar consultas parametrizadas». ¿Qué le responderías?",
        options: [
          "Tiene razón: una capa muy buena alcanza, y sumar más controles solo vuelve el código más lento y difícil de mantener.",
          "Que el firewall es una capa más: puede tener huecos o configurarse mal, y si falla, las otras capas protegen los datos.",
          "Que mejor quite el firewall y deje solo la validación, porque tener dos defensas para lo mismo es redundante.",
        ],
        answer: 1,
        explanation: "La defensa en profundidad no confía en una sola capa, por buena que sea. Cada capa cubre fallas distintas, y juntas hacen que un solo error no exponga todo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta. La seguridad no es una tarea que se marca como hecha: es un hábito en cada decisión. Para practicar, elige una app tuya y recórrela con la lista de esta ruta. Y si trabajas con modelos de lenguaje, sigue con la ruta de Evals, seguridad y LLMOps.",
      },
    ],
    keyTakeaways: [
      "Muchos riesgos son de diseño y se encuentran antes de escribir código, pensando como atacante.",
      "El modelado de amenazas son cuatro preguntas: qué construimos, qué puede salir mal, qué hacemos y si lo hicimos bien.",
      "La defensa en profundidad apila capas independientes para que un fallo no lo exponga todo.",
      "Ten un plan escrito para responder a un incidente antes de necesitarlo.",
    ],
  },
];

export default lessons;
