import type { Lesson } from "../../types";

/**
 * AWS (formato guiado), parte A: Primeros pasos (sin las lecciones modelo), IAM y S3.
 * Ver docs/LESSON_GUIDE.md.
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Primeros pasos ─────────────────────────────
  {
    slug: "aws-que-es-aws-y-como-se-paga",
    title: "Qué es AWS y cómo se paga",
    summary: "AWS como una caja de herramientas: los cuatro tipos de servicios básicos, cómo se usan y cómo se cobran, sin sorpresas en la factura.",
    skillId: "aws",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué tipo de cosas ofrece AWS y leer, en palabras, de dónde sale cada línea de una factura.",
    blocks: [
      {
        type: "p",
        text: "Ya sabes que la nube es alquilar computadoras de otra empresa. Ahora entras a la página de AWS para subir tu app de turnos y te encuentras con cientos de servicios de nombres raros. La primera reacción es pensar: «nunca voy a entender todo esto».",
      },
      {
        type: "p",
        text: "La buena noticia: no necesitas conocerlos todos. Para empezar, alcanza con entender qué tipo de cosas ofrece AWS y cómo te cobra.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en AWS como una enorme caja de herramientas, o una caja de bloques para armar. Cada pieza hace una sola cosa: una guarda archivos, otra ejecuta tu app, otra conecta todo. Tú eliges las piezas que necesitas y las combinas. La diferencia con los bloques de juguete: cada pieza se cobra según cuánto la usas.",
      },
      {
        type: "term",
        term: "Servicio",
        definition: "cada una de las piezas que ofrece AWS, con su propio nombre y su propio precio. Por ejemplo, un servicio para alquilar servidores o uno para guardar archivos.",
      },
      { type: "h2", text: "Las cuatro piezas básicas" },
      {
        type: "p",
        text: "Casi cualquier app necesita cuatro cosas: algo que la ejecute, un lugar para sus archivos, otro para sus datos ordenados y una red que conecte todo. AWS tiene un servicio principal para cada una. No memorices los nombres: cada uno tendrá sus propias lecciones.",
      },
      {
        type: "compare",
        caption: "Los cuatro tipos de servicios que vas a usar desde el principio",
        columns: ["Para qué sirve", "Ejemplo en AWS"],
        rows: [
          { label: "Computar", values: ["Ejecutar tu app: el «cerebro» que responde a cada usuario", "Amazon EC2: servidores que alquilas"] },
          { label: "Guardar archivos", values: ["Fotos, videos, PDF, copias de seguridad", "Amazon S3: un almacén de archivos"] },
          { label: "Bases de datos", values: ["Datos ordenados: usuarios, pedidos, turnos", "Amazon RDS: bases de datos que AWS mantiene por ti"] },
          { label: "Redes", values: ["Conectar las piezas y decidir qué se ve desde internet", "Amazon VPC: tu red privada dentro de AWS"] },
        ],
      },
      {
        type: "check",
        question: "Una app de delivery quiere guardar las fotos de los platos que suben los restaurantes. ¿Qué tipo de servicio necesita?",
        options: [
          "Computar, porque las fotos se muestran dentro de la app.",
          "Guardar archivos, porque cada foto es un archivo.",
          "Bases de datos, porque es información de la app.",
          "Redes, porque las fotos viajan por internet.",
        ],
        answer: 1,
        explanation: "Una foto es un archivo, así que va a un servicio de archivos como S3. La base de datos es para datos ordenados (qué restaurante, qué precio, qué pedido), no para guardar imágenes enteras.",
      },
      { type: "h2", text: "Dos formas de usar AWS" },
      {
        type: "term",
        term: "Consola de AWS",
        definition: "la página web de AWS donde entras con tu usuario y manejas todo con clics: creas servidores, ves tus archivos, revisas cuánto gastas.",
      },
      {
        type: "p",
        text: "La consola es ideal para aprender, porque ves todo. La otra forma es la **línea de comandos**: escribes órdenes de texto en una ventana, como `aws s3 ls`, en lugar de hacer clic. Es más rápida para tareas repetidas. Por ahora, con la consola alcanza.",
      },
      { type: "h2", text: "Cómo te cobra AWS" },
      {
        type: "term",
        term: "Pago por uso",
        definition: "forma de cobro sin cuota fija: pagas cada servicio según cuánto lo usaste en el mes, como la luz o el agua.",
      },
      {
        type: "p",
        text: "Cada servicio se mide de una manera distinta. Casi todo cae en alguna de estas tres formas:",
      },
      {
        type: "list",
        items: [
          "**Por tiempo encendido:** un servidor se cobra por hora o por segundo mientras está prendido, lo uses o no.",
          "**Por espacio guardado:** los archivos se cobran por gigabyte (GB) al mes, la misma unidad que ves en tu celular.",
          "**Por pedido:** algunos servicios cobran cada vez que alguien les pide algo, por ejemplo, cada vez que se descarga una foto.",
        ],
      },
      {
        type: "p",
        text: "Así, la factura mensual de tu app de turnos diría algo como: «tu servidor estuvo encendido todas las horas del mes», «guardaste tantos GB de fotos», «recibiste tantos pedidos». Cada línea es uso multiplicado por el precio de ese servicio.",
      },
      {
        type: "try",
        prompt: "Tu app tiene un servidor de pruebas y un lugar con fotos de los locales. Este mes decides apagar el servidor de pruebas todas las noches. ¿Qué línea de la factura baja y cuál queda igual?",
        answer: "Baja la línea del servidor: se cobra por tiempo encendido y ahora está prendido menos horas. La línea de las fotos queda igual, porque se cobra por espacio guardado y las fotos siguen ahí aunque el servidor esté apagado.",
      },
      {
        type: "check",
        question: "Creaste un servidor para probar algo, lo usaste un solo día y te olvidaste de apagarlo durante todo el mes. ¿Qué pagas?",
        options: [
          "Solo el día que lo usaste, porque AWS mide el uso real del servidor.",
          "Todas las horas que estuvo encendido, aunque no lo usaras.",
          "Nada, porque AWS apaga solo lo que no se usa después de unas horas.",
        ],
        answer: 1,
        explanation: "Los servidores se cobran por tiempo encendido, no por si alguien los usó. AWS no apaga nada por ti. Por eso es tan importante apagar o borrar lo que ya no necesitas.",
      },
      { type: "h2", text: "La capa gratuita" },
      {
        type: "term",
        term: "Capa gratuita (Free Tier)",
        definition: "un programa de AWS que te deja probar algunos servicios sin costo, o con créditos de regalo, dentro de ciertos límites.",
      },
      {
        type: "p",
        text: "La capa gratuita es perfecta para aprender, pero sus condiciones cambiaron varias veces y pueden volver a cambiar: qué incluye, por cuánto tiempo y con qué límites. No confíes en lo que leíste en un blog viejo. Antes de crear algo, revisa la página oficial de la capa gratuita y la página de precios del servicio.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "«Gratis» no significa «sin riesgo». Para abrir una cuenta AWS te pide una tarjeta, y todo lo que quede fuera de la capa gratuita se cobra. El error típico es crear algo grande «para probar» y olvidarlo encendido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Cada vez que creas un servicio, AWS te pregunta en qué lugar del mundo quieres que esté. En la próxima lección vas a ver qué son las regiones y las zonas de disponibilidad, y cómo elegir bien.",
      },
    ],
    keyTakeaways: [
      "AWS es un catálogo de servicios, piezas que combinas para armar tu app.",
      "Los cuatro tipos básicos son computar, guardar archivos, bases de datos y redes.",
      "Pagas por uso: por tiempo encendido, por espacio guardado y por pedidos.",
      "La capa gratuita existe, pero sus condiciones cambian: revisa siempre la página oficial.",
    ],
  },

  {
    slug: "aws-tu-cuenta-segura-desde-el-dia-uno",
    title: "Tu cuenta segura desde el primer día",
    summary: "Protege tu cuenta de AWS antes de crear nada: el usuario raíz, la verificación en dos pasos, un usuario para el día a día y una alerta de gastos.",
    skillId: "aws",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "dejar una cuenta nueva de AWS protegida con verificación en dos pasos, una identidad de uso diario y una alerta de gastos por email.",
    blocks: [
      {
        type: "p",
        text: "Imagina esta historia: alguien abre su cuenta de AWS con una contraseña fácil y la usa para todo. Un día esa contraseña se filtra. En pocas horas, un desconocido enciende decenas de servidores potentes para su propio negocio. A fin de mes llega una factura enorme a nombre de la víctima.",
      },
      {
        type: "p",
        text: "Esto les pasa a principiantes todos los años, y casi siempre se evita con tres pasos que llevan menos de media hora. Hazlos antes de crear cualquier cosa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Cuando abres tu cuenta, recibes una **llave maestra**: abre todas las puertas del edificio, incluida la oficina donde se paga. No sales con la llave maestra para comprar pan. La guardas en una caja fuerte y usas una llave común para el día a día.",
      },
      {
        type: "term",
        term: "Usuario raíz (root)",
        definition: "la identidad que se crea con el email y la contraseña con que abriste la cuenta. Puede hacer absolutamente todo, incluso cerrar la cuenta, y nada lo limita.",
      },
      { type: "h2", text: "Paso 1: protege la llave maestra" },
      {
        type: "term",
        term: "MFA (verificación en dos pasos)",
        definition: "un segundo control al entrar: además de la contraseña, escribes un código que aparece en una app de tu celular, o usas una llave de seguridad física.",
      },
      {
        type: "p",
        text: "Para activarla, entra a la consola con el usuario raíz, haz clic en el nombre de tu cuenta arriba a la derecha y abre **Credenciales de seguridad**. Ahí eliges **Asignar MFA**, escaneas con una app de autenticación el código que te muestra AWS y escribes dos códigos seguidos para confirmar.",
      },
      {
        type: "check",
        question: "Alguien consigue la contraseña de tu usuario raíz, pero tienes MFA activado. ¿Qué pasa cuando intenta entrar?",
        options: [
          "Entra igual, porque la contraseña es lo único que importa para el usuario raíz.",
          "No puede entrar, porque le falta el código que solo aparece en tu celular.",
          "AWS cierra tu cuenta automáticamente para protegerte del intento de acceso.",
        ],
        answer: 1,
        explanation: "Ese es el objetivo del MFA: con la contraseña sola no alcanza. El atacante también necesitaría tu celular o tu llave física. Igual conviene cambiar la contraseña cuanto antes.",
      },
      { type: "h2", text: "Paso 2: una alarma para tu bolsillo" },
      {
        type: "term",
        term: "AWS Budgets",
        definition: "el servicio de AWS para fijar un presupuesto: tú dices cuánto quieres gastar por mes y AWS te avisa por email si te acercas o te pasas.",
      },
      {
        type: "p",
        text: "Como ya estás dentro con el usuario raíz, aprovecha y crea tu presupuesto ahora. Es configuración que haces una sola vez:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "En el buscador de arriba de la consola escribe «Budgets» y abre **AWS Budgets**.",
          "Haz clic en **Crear presupuesto** y elige la plantilla de presupuesto de gasto mensual.",
          "Escribe el monto máximo que estás dispuesto a gastar en un mes; para aprender, un monto chico.",
          "Escribe el email donde quieres recibir los avisos y confirma con **Crear presupuesto**.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un presupuesto **avisa, no frena**. AWS no apaga nada cuando te pasas. Además, los gastos se actualizan con algunas horas de retraso. Cuando llegue un aviso, entra y busca qué quedó encendido.",
      },
      {
        type: "check",
        question: "Te llega el email de AWS Budgets: este mes ya superaste tu presupuesto. ¿Qué pasa con el servidor que olvidaste encendido?",
        options: [
          "AWS lo apaga solo al llegar al límite del presupuesto que configuraste.",
          "Sigue encendido y cobrándose hasta que tú lo apagues o lo borres.",
          "Queda en pausa hasta el mes siguiente, sin cobrarse.",
        ],
        answer: 1,
        explanation: "El presupuesto es una alarma, no un freno. Sirve para que te enteres a tiempo; apagar o borrar lo que sobra sigue siendo tu tarea.",
      },
      { type: "h2", text: "Paso 3: una identidad para el día a día" },
      {
        type: "p",
        text: "Ahora creas tu «llave común»: una identidad de administrador con tu nombre, que usarás todos los días. AWS recomienda crearla con un servicio llamado **IAM Identity Center**. No te preocupes por los detalles: en el próximo módulo vas a entender qué es IAM y cómo funcionan los permisos.",
      },
      {
        type: "diagram",
        caption: "Una sola cuenta, dos identidades: la llave maestra queda guardada y trabajas con tu administrador.",
        layout: "nested",
        root: {
          label: "Tu cuenta de AWS",
          children: [
            { label: "Usuario raíz", sub: "con MFA, guardado bajo llave" },
            { label: "Tu administrador", sub: "con MFA, para el día a día", highlight: true },
          ],
        },
      },
      {
        type: "p",
        text: "Desde ese momento, cierras sesión del usuario raíz y entras siempre con tu administrador. Al raíz solo vuelves para unas pocas tareas especiales, como cerrar la cuenta o cambiar ciertos datos de pago.",
      },
      { type: "h2", text: "El error más caro: claves pegadas en el código" },
      {
        type: "term",
        term: "Clave de acceso (access key)",
        definition: "un par de textos, un identificador y un secreto, que permite a un programa usar tu cuenta sin contraseña ni MFA.",
      },
      {
        type: "p",
        text: "El error típico: alguien crea una clave de acceso, la pega en el código de su app y sube ese código a GitHub, un sitio donde la gente publica sus proyectos. Hay programas que revisan GitHub todo el tiempo buscando claves. Si la encuentran, pueden usar tu cuenta en minutos, y el MFA no los detiene.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca crees claves de acceso para el usuario raíz. Nunca pegues claves en el código ni las subas a internet. Si una clave se filtra, desactívala de inmediato desde la consola. En el módulo de IAM vas a ver una forma más segura de dar permisos a un programa.",
      },
      {
        type: "try",
        prompt: "Escribe, en orden, las tres cosas que harías hoy si abrieras una cuenta nueva de AWS. Después revisa si te faltó alguna.",
        answer: "1) Activar MFA en el usuario raíz. 2) Crear un presupuesto mensual con aviso por email en AWS Budgets. 3) Crear una identidad de administrador para el día a día (con MFA) y dejar de usar el raíz. Y una regla para siempre: nada de claves de acceso en el código.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu cuenta ya está protegida. Pero cuando sumes compañeros o programas que usen AWS, vas a necesitar decidir quién puede hacer qué. De eso se encarga IAM, y es el tema del próximo módulo.",
      },
    ],
    keyTakeaways: [
      "El usuario raíz es la llave maestra: protégelo con MFA y no lo uses para el día a día.",
      "Crea un presupuesto en AWS Budgets: te avisa por email, pero no apaga nada.",
      "Trabaja con una identidad de administrador propia; AWS recomienda IAM Identity Center.",
      "Nunca pegues claves de acceso en el código ni las subas a GitHub.",
    ],
  },

  // ───────────────────────── Quién puede hacer qué: IAM ─────────────────────────
  {
    slug: "aws-iam-usuarios-grupos-y-politicas",
    title: "IAM: usuarios, grupos y políticas",
    summary: "Cómo decide AWS quién puede hacer qué: identidades, políticas y grupos, explicados con la recepción de seguridad de un edificio.",
    skillId: "aws",
    level: "principiante",
    minutes: 7,
    module: "Quién puede hacer qué: IAM",
    objective: "explicar la diferencia entre una identidad y una política, y organizar los permisos de un equipo pequeño con grupos.",
    blocks: [
      {
        type: "p",
        text: "Tu app de turnos crece. Contratas a dos programadores y a una contadora que necesita ver la factura de AWS. ¿Les pasas a todos tu usuario de administrador? Mala idea: cualquiera podría borrar todo por error, y no sabrías quién hizo qué.",
      },
      {
        type: "p",
        text: "Lo que necesitas es que cada persona entre con su propia identidad y pueda hacer solo lo que le corresponde. Los programadores, trabajar con servidores; la contadora, mirar gastos sin tocar nada más.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la recepción de seguridad de un edificio de oficinas. Cada persona tiene su credencial, que dice quién es. Y la recepción tiene una lista que dice a qué pisos puede entrar cada una. Cada vez que alguien se acerca a una puerta, se revisa la lista.",
      },
      {
        type: "term",
        term: "IAM",
        definition: "el servicio de AWS que decide quién puede hacer qué dentro de tu cuenta. Su nombre viene del inglés: gestión de identidades y accesos.",
      },
      { type: "h2", text: "Quién eres y qué puedes hacer" },
      {
        type: "p",
        text: "IAM separa dos preguntas. La primera es «¿quién eres?», y se responde con una identidad. La segunda es «¿qué puedes hacer?», y se responde con reglas escritas, que se llaman políticas.",
      },
      {
        type: "term",
        term: "Usuario de IAM",
        definition: "una identidad dentro de tu cuenta, para una persona o un programa, con su propio nombre y su propia forma de entrar.",
      },
      {
        type: "term",
        term: "Política",
        definition: "un documento con reglas del tipo «esta identidad puede hacer tal acción sobre tal cosa». Se le asigna a una identidad.",
      },
      {
        type: "diagram",
        caption: "Cada pedido pasa por IAM: primero identifica quién lo hace y después busca una regla que lo permita.",
        layout: "flow",
        nodes: [
          { label: "Lucía pide algo", sub: "por ejemplo, ver un archivo" },
          { label: "¿Quién es?", sub: "IAM revisa su identidad" },
          { label: "¿Qué reglas tiene?", sub: "IAM lee sus políticas", highlight: true },
          { label: "Permitido o denegado", sub: "según lo que digan las reglas" },
        ],
      },
      { type: "h2", text: "Todo está prohibido hasta que se permita" },
      {
        type: "p",
        text: "Esta es la regla más importante de IAM: una identidad nueva, sin políticas, no puede hacer nada. Ni siquiera ver la lista de servidores. Cada permiso hay que darlo a propósito, con una política que lo diga.",
      },
      {
        type: "check",
        question: "Creas el usuario de IAM `luis` y no le asignas ninguna política. Luis entra a la consola e intenta ver los archivos guardados en la cuenta. ¿Qué pasa?",
        options: [
          "Los ve, pero no puede cambiarlos ni borrarlos.",
          "Puede hacer todo, porque es un usuario creado dentro de tu cuenta.",
          "AWS le niega el acceso, porque ninguna política se lo permite.",
        ],
        answer: 2,
        explanation: "En IAM todo está denegado por defecto. Pertenecer a la cuenta no da ningún permiso: sin una política que lo permita, Luis no puede ni mirar.",
      },
      { type: "h2", text: "Grupos: permisos por puesto, no por persona" },
      {
        type: "term",
        term: "Grupo",
        definition: "un conjunto de usuarios que comparten las mismas políticas, por ejemplo «Desarrolladores» o «Contabilidad».",
      },
      {
        type: "p",
        text: "Podrías asignar políticas a cada persona, una por una. Con dos personas funciona; con veinte, es un caos. Lo habitual es asignar las políticas al grupo y meter a cada persona en el grupo que le corresponde según su puesto.",
      },
      {
        type: "compare",
        caption: "Dar permisos persona por persona frente a darlos por grupo",
        columns: ["Persona por persona", "Por grupo"],
        rows: [
          { label: "Llega alguien nuevo", values: ["Copias sus permisos a mano", "Lo agregas al grupo y listo"] },
          { label: "Cambia una regla", values: ["La cambias en cada persona", "La cambias una vez en el grupo"] },
          { label: "Alguien se va o cambia de puesto", values: ["Revisas qué tenía, uno por uno", "Lo sacas del grupo"] },
          { label: "Riesgo de olvidos", values: ["Alto: quedan permisos viejos", "Bajo: todos tienen lo mismo"] },
        ],
      },
      {
        type: "try",
        prompt: "Tu equipo tiene tres programadores, una contadora y una diseñadora que solo sube imágenes. ¿Qué grupos crearías y qué podría hacer cada uno?",
        answer: "Una buena respuesta: «Desarrolladores» (trabajar con servidores y bases de datos), «Contabilidad» (solo ver facturas y gastos) y «Diseño» (solo subir imágenes al lugar donde se guardan). Cada persona va a un grupo, y los permisos se piensan por puesto, no por nombre.",
      },
      {
        type: "callout",
        tone: "info",
        text: "En la lección anterior viste IAM Identity Center, la forma recomendada de dar acceso a personas. Usa otros nombres en algunas pantallas, pero la idea es la misma: identidades, grupos y reglas que dicen qué puede hacer cada uno.",
      },
      {
        type: "check",
        question: "Martín pasa del equipo de programación al de contabilidad. ¿Qué es lo más correcto?",
        options: [
          "Dejarlo en «Desarrolladores» y además agregarlo a «Contabilidad», por si necesita algo.",
          "Sacarlo de «Desarrolladores» y agregarlo a «Contabilidad».",
          "Borrar su usuario y pedirle que use el de otra persona de contabilidad.",
        ],
        answer: 1,
        explanation: "Cambiar de grupo actualiza todos sus permisos de una vez. Dejarlo en los dos le da permisos que ya no necesita, y compartir usuarios impide saber quién hizo cada cosa.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes que las políticas son las reglas. En la próxima lección vas a abrir una por dentro y leerla línea por línea, para entender exactamente qué permite.",
      },
    ],
    keyTakeaways: [
      "IAM decide quién puede hacer qué dentro de tu cuenta de AWS.",
      "Las identidades dicen quién eres; las políticas dicen qué puedes hacer.",
      "Todo está denegado por defecto: cada permiso se da a propósito con una política.",
      "Asigna políticas a grupos por puesto, no a cada persona por separado.",
    ],
  },

  {
    slug: "aws-iam-leer-una-politica",
    title: "Cómo leer una política de permisos",
    summary: "Lee una política de IAM línea por línea: Version, Statement, Effect, Action y Resource, el peligro del asterisco y por qué un Deny siempre gana.",
    skillId: "aws",
    level: "principiante",
    minutes: 9,
    module: "Quién puede hacer qué: IAM",
    objective: "leer una política de IAM corta y decir con tus palabras qué permite, sobre qué y si es demasiado amplia.",
    blocks: [
      {
        type: "p",
        text: "Una compañera te manda un mensaje: «Le puse esta política al servidor, ¿está bien?». Abres el archivo y ves llaves, corchetes y comillas. Parece un idioma extraño, pero tiene muy pocas palabras. En esta lección vas a aprender a leerlo.",
      },
      {
        type: "term",
        term: "JSON",
        definition: "un formato de texto para escribir datos ordenados. Usa pares «nombre»: valor, llaves `{ }` para agrupar y corchetes `[ ]` para listas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una política es como una autorización escrita en un formulario con casillas fijas: «Se **permite** (efecto) **retirar paquetes** (acción) del **casillero 12** (recurso)». Siempre son las mismas casillas; lo que cambia es lo que escribes en cada una.",
      },
      {
        type: "term",
        term: "Bucket",
        definition: "en Amazon S3, el contenedor principal donde guardas archivos, con un nombre propio. A los archivos que guardas en él se les llama objetos. Lo vas a ver a fondo en el módulo de S3.",
      },
      { type: "h2", text: "Una política, línea por línea" },
      {
        type: "code",
        lang: "json",
        caption: "Permite leer los objetos del bucket facturas-de-mi-tienda",
        code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::facturas-de-mi-tienda/*"
    }
  ]
}`,
      },
      {
        type: "list",
        items: [
          "`Version`: la versión del idioma de las políticas. Siempre va `2012-10-17`, tal cual; no es la fecha de hoy.",
          "`Statement`: la lista de reglas. Esta tiene una sola, entre llaves.",
          "`Effect`: qué hace la regla. `Allow` es permitir; `Deny` es negar.",
          "`Action`: qué se puede hacer, con el formato `servicio:acción`. `s3:GetObject` es leer o descargar un objeto de S3.",
          "`Resource`: sobre qué cosa exacta se aplica la regla.",
        ],
      },
      {
        type: "term",
        term: "ARN",
        definition: "el «nombre completo» único de cualquier cosa en AWS, como una dirección postal. Empieza con `arn:aws:` y sigue con el servicio y el nombre del recurso.",
      },
      {
        type: "p",
        text: "En el ejemplo, `arn:aws:s3:::facturas-de-mi-tienda/*` significa «todos los objetos del bucket `facturas-de-mi-tienda`». Los tres dos puntos seguidos no son un error: en S3 esos espacios quedan vacíos porque el nombre del bucket ya alcanza para identificarlo.",
      },
      {
        type: "check",
        question: "¿Qué permite exactamente la política del ejemplo?",
        options: [
          "Leer y borrar objetos del bucket `facturas-de-mi-tienda`.",
          "Leer objetos del bucket `facturas-de-mi-tienda`, y nada más.",
          "Leer objetos de cualquier bucket de la cuenta, incluido `facturas-de-mi-tienda`.",
          "Crear el bucket `facturas-de-mi-tienda`.",
        ],
        answer: 1,
        explanation: "La única acción es `s3:GetObject` (leer) y el único recurso son los objetos de ese bucket. Borrar o crear serían otras acciones, y otros buckets serían otros recursos. Recuerda: lo que no está permitido, está denegado.",
      },
      { type: "h2", text: "Ver la lista no es lo mismo que abrir un archivo" },
      {
        type: "p",
        text: "Con esa política puedes descargar una factura si sabes su nombre, pero no puedes ver la lista de facturas. Listar es otra acción, `s3:ListBucket`, y se aplica al bucket mismo, no a sus objetos. Por eso su ARN no lleva `/*` al final.",
      },
      {
        type: "compare",
        caption: "Dos acciones de S3 y el recurso que corresponde a cada una",
        columns: ["Acción", "Recurso"],
        rows: [
          { label: "Ver la lista de archivos", values: ["`s3:ListBucket`", "`arn:aws:s3:::facturas-de-mi-tienda` (el bucket)"] },
          { label: "Abrir o descargar un archivo", values: ["`s3:GetObject`", "`arn:aws:s3:::facturas-de-mi-tienda/*` (sus objetos)"] },
        ],
      },
      { type: "h2", text: "El asterisco: un comodín peligroso" },
      {
        type: "p",
        text: "El `*` significa «cualquier cosa». Al final de un ARN, como en `facturas-de-mi-tienda/*`, es útil: quiere decir «todos los objetos de este bucket». El problema aparece cuando se usa de más: `s3:*` es cualquier acción de S3, borrar incluido, y `\"Resource\": \"*\"` es cualquier recurso de la cuenta.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si ves `\"Action\": \"*\"` junto a `\"Resource\": \"*\"`, esa política es una llave maestra: permite hacer cualquier cosa sobre cualquier cosa. Es el error de principiante más común «para que funcione rápido».",
      },
      {
        type: "try",
        prompt: "Lee esta regla y di qué permite: `\"Effect\": \"Allow\"`, `\"Action\": \"s3:*\"`, `\"Resource\": \"arn:aws:s3:::facturas-de-mi-tienda/*\"`.",
        answer: "Permite cualquier acción de S3 sobre los objetos de ese bucket: leer, pero también sobrescribir y borrar facturas. No da acceso a otros buckets. Si solo hacía falta leer, lo correcto sería `s3:GetObject`.",
      },
      { type: "h2", text: "Cuando una regla dice que no: Deny gana" },
      {
        type: "p",
        text: "Una identidad puede tener varias políticas a la vez, por ejemplo una propia y otra de su grupo. AWS las junta todas y decide siguiendo siempre el mismo orden:",
      },
      {
        type: "diagram",
        caption: "Un Deny que aplica gana siempre, aunque otra política diga Allow.",
        layout: "flow",
        nodes: [
          { label: "Llega un pedido" },
          { label: "¿Algún Deny aplica?", sub: "si sí: denegado", highlight: true },
          { label: "¿Algún Allow aplica?", sub: "si sí: permitido" },
          { label: "Ninguno aplica", sub: "denegado por defecto" },
        ],
      },
      {
        type: "check",
        question: "El grupo de Ana le permite `s3:*` sobre los objetos de un bucket. Otra política le niega (`Deny`) `s3:DeleteObject`, la acción de borrar objetos, sobre ese mismo bucket. ¿Puede Ana borrar un archivo?",
        options: [
          "Sí, porque `s3:*` incluye borrar y es la política más amplia de las dos.",
          "No, porque un Deny que aplica gana sobre cualquier Allow.",
          "Depende de cuál de las dos políticas se creó primero.",
        ],
        answer: 1,
        explanation: "El orden en que se crearon no importa. Si un Deny aplica al pedido, el pedido se rechaza, aunque otra política lo permita. Ana puede leer y subir, pero no borrar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes leer una política. Al terminar, practica escribiendo una que solo permita listar un bucket y leer sus objetos. En la próxima lección vas a ver cómo darle permisos a un servidor sin guardar claves en él: los roles.",
      },
    ],
    keyTakeaways: [
      "Una regla tiene Effect (permitir o negar), Action (qué se hace) y Resource (sobre qué).",
      "El ARN es el nombre completo de un recurso; el `/*` final apunta a los objetos de un bucket.",
      "El `*` en Action o Resource abre todo: úsalo con muchísimo cuidado.",
      "Un Deny que aplica gana siempre; si nada lo permite, está denegado.",
    ],
    practice: ["aws-politica-solo-lectura-s3"],
  },

  {
    slug: "aws-iam-roles-permisos-prestados",
    title: "Roles: permisos prestados",
    summary: "Qué es un rol de IAM y por qué es más seguro que una clave de acceso: credenciales temporales para servidores y personas, sin claves guardadas.",
    skillId: "aws",
    level: "principiante",
    minutes: 7,
    module: "Quién puede hacer qué: IAM",
    objective: "explicar qué es un rol y decidir cuándo usar un rol en lugar de una clave de acceso.",
    blocks: [
      {
        type: "p",
        text: "Tu app de turnos corre en un servidor de AWS y necesita leer las fotos de los locales guardadas en S3. La primera idea suele ser: «creo un usuario de IAM, le genero una clave de acceso y la pego en el servidor». Funciona. Pero ¿qué pasa si alguien copia esa clave?",
      },
      {
        type: "p",
        text: "Una clave de acceso sirve para siempre, hasta que alguien la borre a mano. Si se filtra hoy, quien la tenga puede usarla dentro de un año. Lo ideal sería que el servidor tenga permisos sin guardar ninguna clave permanente.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una tarjeta de visitante. En la recepción te prestan una tarjeta que abre ciertos pisos y vence al final del día. No es tuya y no sirve mañana. Un rol funciona igual, con una diferencia: AWS renueva la tarjeta sola mientras el servidor la siga necesitando.",
      },
      {
        type: "term",
        term: "Rol",
        definition: "una identidad de IAM sin contraseña ni clave propia. Tiene políticas como cualquier identidad, pero alguien la «toma prestada» por un rato para usar esos permisos.",
      },
      {
        type: "term",
        term: "Credenciales temporales",
        definition: "permisos que AWS entrega al usar un rol y que vencen solos después de un tiempo corto. Si alguien las roba, le duran poco.",
      },
      { type: "h2", text: "Cómo funciona con un servidor" },
      {
        type: "diagram",
        caption: "El servidor nunca guarda una clave permanente: recibe credenciales que vencen y se renuevan solas.",
        layout: "flow",
        nodes: [
          { label: "Creas el rol", sub: "«lector-de-fotos» con su política" },
          { label: "Lo asignas al servidor" },
          { label: "El servidor pide credenciales", sub: "a AWS, sin clave guardada" },
          { label: "AWS entrega credenciales", sub: "que vencen pronto", highlight: true },
          { label: "Se renuevan solas", sub: "mientras el rol siga asignado" },
        ],
      },
      {
        type: "p",
        text: "Tu código no contiene ninguna clave. Las bibliotecas oficiales de AWS para programar buscan solas las credenciales del rol y las renuevan antes de que venzan. Para tu app es transparente: pide leer una foto y AWS revisa la política del rol, como viste en la lección anterior.",
      },
      {
        type: "check",
        question: "Un atacante logra copiar las credenciales que estaba usando tu servidor con un rol. ¿Por qué es menos grave que si copiara una clave de acceso?",
        options: [
          "Porque las credenciales de un rol no permiten hacer nada fuera del servidor que las usa.",
          "Porque vencen solas en poco tiempo, mientras que una clave de acceso sirve hasta que la borres.",
          "Porque AWS detecta el robo y bloquea al atacante automáticamente al primer uso.",
        ],
        answer: 1,
        explanation: "Las credenciales de un rol sí dan los permisos del rol, pero por poco tiempo. Una clave de acceso robada sirve indefinidamente. Igual conviene que el rol tenga solo los permisos justos, para que el daño posible sea chico.",
      },
      { type: "h2", text: "Quién puede usar un rol" },
      {
        type: "p",
        text: "Un rol tiene dos partes. La primera es qué puede hacer: sus políticas, iguales a las que ya sabes leer. La segunda es quién puede tomarlo prestado, y eso se escribe en otra política.",
      },
      {
        type: "term",
        term: "Política de confianza",
        definition: "la política de un rol que dice quién puede usarlo, por ejemplo «los servidores de esta cuenta» o «las personas del grupo de soporte».",
      },
      {
        type: "p",
        text: "Los roles no son solo para servidores. Una persona también puede tomar un rol por un rato para una tarea delicada y después volver a sus permisos normales. De hecho, IAM Identity Center usa roles por detrás cuando entras a tu cuenta.",
      },
      {
        type: "compare",
        caption: "Clave de acceso frente a rol",
        columns: ["Clave de acceso", "Rol"],
        rows: [
          { label: "Dónde vive", values: ["Copiada en archivos o en el código", "En AWS; no se copia a ningún lado"] },
          { label: "Cuánto dura", values: ["Hasta que la borres", "Poco tiempo, y se renueva sola"] },
          { label: "Si se filtra", values: ["Sirve hasta que alguien se dé cuenta", "Deja de servir al vencer"] },
          { label: "Mantenimiento", values: ["Tienes que cambiarla cada cierto tiempo", "AWS se encarga"] },
        ],
      },
      {
        type: "try",
        prompt: "Un compañero quiere pegar una clave de acceso en un servidor para que suba copias de seguridad a S3 cada noche. Escribe en dos frases qué le propondrías y por qué.",
        answer: "Le propondría crear un rol con permiso solo para subir archivos a ese bucket y asignárselo al servidor. Así no hay ninguna clave guardada que se pueda filtrar, y las credenciales que usa el servidor vencen y se renuevan solas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: crear el rol y darle permisos de administrador «para que funcione». Un rol con todos los permisos sigue siendo peligroso, aunque sus credenciales venzan. En la próxima lección vas a ver cómo darle solo lo justo.",
      },
      {
        type: "check",
        question: "Tu servidor necesita leer archivos de un bucket. ¿Cuál es la opción más segura?",
        options: [
          "Pegar en el servidor la clave de acceso de tu usuario administrador.",
          "Crear un usuario de IAM solo para el servidor y guardar su clave en un archivo.",
          "Asignar al servidor un rol con permiso para leer solo ese bucket.",
        ],
        answer: 2,
        explanation: "El rol evita guardar claves permanentes y limita los permisos a lo necesario. Un usuario propio para el servidor es mejor que usar el tuyo, pero su clave igual puede filtrarse y servir para siempre.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes la herramienta correcta para dar permisos. Falta la otra mitad: decidir cuántos permisos dar. En la próxima lección vas a aplicar el principio de mínimo privilegio.",
      },
    ],
    keyTakeaways: [
      "Un rol es una identidad que se toma prestada, sin contraseña ni clave propia.",
      "Al usar un rol, AWS entrega credenciales temporales que vencen y se renuevan solas.",
      "Para servidores y programas, un rol es más seguro que una clave de acceso pegada.",
      "La política de confianza dice quién puede usar el rol; sus otras políticas, qué puede hacer.",
    ],
  },

  {
    slug: "aws-iam-minimo-privilegio",
    title: "Mínimo privilegio en la práctica",
    summary: "Da solo los permisos necesarios: cómo pasar de una política demasiado amplia a una precisa, empezar con poco y revisar con IAM Access Analyzer.",
    skillId: "aws",
    level: "principiante",
    minutes: 8,
    module: "Quién puede hacer qué: IAM",
    objective: "convertir una política demasiado amplia en una que permita solo las acciones y los recursos que la app necesita.",
    blocks: [
      {
        type: "p",
        text: "Repaso rápido: en AWS, IAM decide quién puede hacer qué, y las identidades (usuarios, grupos y roles) reciben políticas en JSON que permiten o niegan acciones sobre recursos. Todo está prohibido salvo que una política lo permita, y un Deny siempre gana.",
      },
      {
        type: "p",
        text: "Ahora, la situación de siempre: es lunes, tu app necesita leer reportes de un bucket y no funciona. Con apuro, le das al rol permisos de administrador «por ahora». Funciona. Meses después sigue igual, y un error en el código o un atacante podría borrar todo lo que hay en la cuenta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Si contratas a alguien para pasear a tu perro, le das la llave de la puerta de entrada, no la de tu caja fuerte ni la clave del banco. No es desconfianza: si pierde la llave, lo peor que puede pasar es poco. Con los permisos pasa lo mismo.",
      },
      {
        type: "term",
        term: "Mínimo privilegio",
        definition: "el principio de dar a cada identidad solo los permisos que necesita para su tarea, sobre los recursos exactos, y nada más.",
      },
      { type: "h2", text: "De una política amplia a una precisa" },
      {
        type: "p",
        text: "Para achicar una política, responde dos preguntas sobre la tarea real. ¿Qué acciones hace la app? ¿Sobre qué recursos exactos? Por ejemplo: «lee los reportes de la carpeta `mensuales/` del bucket `reportes-de-ventas`». Esa frase ya es casi la política.",
      },
      {
        type: "compare",
        caption: "La misma necesidad, antes y después de aplicar mínimo privilegio",
        columns: ["Política amplia", "Política precisa"],
        rows: [
          { label: "Action", values: ["`*` (cualquier acción)", "`s3:GetObject` (solo leer)"] },
          { label: "Resource", values: ["`*` (cualquier recurso)", "`arn:aws:s3:::reportes-de-ventas/mensuales/*`"] },
          { label: "Si hay un error en el código", values: ["Puede borrar o cambiar cualquier cosa", "Como mucho, lee un reporte"] },
          { label: "Si roban las credenciales", values: ["Control total de la cuenta", "Acceso a los reportes mensuales"] },
        ],
      },
      {
        type: "code",
        lang: "json",
        caption: "La política precisa: solo leer los reportes mensuales",
        code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::reportes-de-ventas/mensuales/*"
    }
  ]
}`,
      },
      {
        type: "check",
        question: "Una app solo necesita leer los archivos de `reportes-de-ventas/mensuales/`. ¿Qué regla es la más precisa?",
        options: [
          "`s3:*` sobre `arn:aws:s3:::reportes-de-ventas/*`",
          "`s3:GetObject` sobre `*`",
          "`s3:GetObject` sobre `arn:aws:s3:::reportes-de-ventas/mensuales/*`",
          "`*` sobre `arn:aws:s3:::reportes-de-ventas/mensuales/*`",
        ],
        answer: 2,
        explanation: "Es la única que limita las dos cosas: la acción (solo leer) y el recurso (solo esa carpeta). Las otras dejan abierto algo: borrar, cualquier bucket o cualquier acción.",
      },
      { type: "h2", text: "Empieza con poco y agrega" },
      {
        type: "p",
        text: "Es mucho más fácil agregar un permiso que descubrir cuál sobra. Por eso conviene empezar con lo mínimo y sumar solo cuando haga falta. Cuando falta un permiso, AWS responde con un error de acceso denegado (`AccessDenied`) que suele decir qué acción se intentó.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Escribe la política con las acciones y recursos que crees necesarios.",
          "Prueba la app.",
          "Si aparece un acceso denegado, lee qué acción y qué recurso faltaron.",
          "Agrega solo esa acción, sobre ese recurso, y vuelve a probar.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuando aparece el tercer error seguido, la tentación es poner `*` «y listo». No lo hagas: lee el mensaje, agrega la acción que falta y sigue. Ese `*` temporal suele quedarse para siempre.",
      },
      {
        type: "try",
        prompt: "Un rol tiene `s3:*` sobre `arn:aws:s3:::fotos-turnos/*`. La app solo muestra fotos y permite subir fotos nuevas. ¿Qué acciones pondrías en su lugar?",
        answer: "`s3:GetObject` para leer las fotos y `s3:PutObject` para subirlas, sobre el mismo recurso. Así la app ya no puede borrar fotos ni cambiar otras configuraciones del bucket.",
      },
      { type: "h2", text: "Revisa con IAM Access Analyzer" },
      {
        type: "term",
        term: "IAM Access Analyzer",
        definition: "un servicio de AWS que revisa tus permisos y te avisa de problemas, por ejemplo recursos abiertos a otras cuentas o permisos que nadie usa.",
      },
      {
        type: "p",
        text: "Los permisos se acumulan con el tiempo: proyectos que terminaron, personas que cambiaron de puesto. Revisar cada cierto tiempo con IAM Access Analyzer te ayuda a encontrar lo que sobra. Algunas de sus funciones tienen costo, así que revisa su página de precios antes de activarlas.",
      },
      {
        type: "check",
        question: "Tu app falla con `AccessDenied` al intentar subir un archivo con `s3:PutObject` a un bucket. ¿Qué haces?",
        options: [
          "Cambias la acción a `s3:*` para no tener más errores.",
          "Agregas `s3:PutObject` solo sobre los objetos de ese bucket.",
          "Le das al rol permisos de administrador mientras investigas.",
        ],
        answer: 1,
        explanation: "El error te dice exactamente qué falta. Agregar solo esa acción sobre ese recurso resuelve el problema sin abrir nada más. Las otras opciones «funcionan», pero dejan la puerta abierta.",
      },
      {
        type: "callout",
        tone: "info",
        text: "El ejercicio de práctica menciona Lambda (un servicio que ejecuta código sin que administres un servidor) y DynamoDB (una base de datos de AWS). Los verás más adelante; para el ejercicio, solo importa qué necesita leer y escribir la función.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes decidir quién puede hacer qué, y con cuántos permisos. En el próximo módulo vas a conocer S3, el servicio donde viven los buckets que mencionamos tantas veces.",
      },
    ],
    keyTakeaways: [
      "Mínimo privilegio: solo las acciones necesarias, sobre los recursos exactos.",
      "Describe la tarea en una frase («lee X de Y»); esa frase es casi la política.",
      "Empieza con poco y agrega cada permiso que falte leyendo el error `AccessDenied`.",
      "Revisa cada cierto tiempo los permisos de más, por ejemplo con IAM Access Analyzer.",
    ],
    practice: ["aws-politica-iam-minimo-privilegio"],
  },

  // ───────────────────────────── Guardar archivos: S3 ─────────────────────────────
  {
    slug: "aws-s3-buckets-y-objetos",
    title: "S3: buckets y objetos",
    summary: "Qué es Amazon S3, cómo se organizan los archivos en buckets y objetos, por qué las carpetas son solo nombres y para qué se usa en la vida real.",
    skillId: "aws",
    level: "principiante",
    minutes: 7,
    module: "Guardar archivos: S3",
    objective: "explicar cómo se organizan los archivos en S3 y decidir qué partes de una app conviene guardar ahí.",
    blocks: [
      {
        type: "p",
        text: "En tu app de turnos, cada peluquería sube fotos de su local, y cada mes generas un PDF con sus reservas. ¿Dónde guardas todo eso? Si lo guardas en el disco del servidor, el disco se llena y, si el servidor se rompe, pierdes las fotos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina un disco gigante, sin límite de espacio, que nunca se llena y no depende de ningún servidor. Ahí guardas cada archivo con un nombre completo. Lo curioso: las «carpetas» no existen de verdad; son parte del nombre de cada archivo, como una etiqueta.",
      },
      {
        type: "term",
        term: "Amazon S3",
        definition: "el servicio de AWS para guardar archivos de cualquier tipo y tamaño. Guarda copias en varios lugares para que no se pierdan, y se accede por internet.",
      },
      {
        type: "term",
        term: "Objeto",
        definition: "cada archivo guardado en S3: una foto, un PDF, un video. Incluye el contenido y algunos datos sobre él, como su tamaño o su tipo.",
      },
      { type: "h2", text: "Buckets y claves" },
      {
        type: "p",
        text: "Ya conociste la palabra **bucket** en el módulo de IAM: es el contenedor principal donde guardas objetos. Puedes tener varios buckets, por ejemplo uno para las fotos y otro para las copias de seguridad. Dentro de cada bucket, cada objeto se identifica por su clave.",
      },
      {
        type: "term",
        term: "Clave (key)",
        definition: "el nombre completo de un objeto dentro de su bucket, por ejemplo `locales/peluqueria-sol/frente.jpg`. No puede haber dos objetos con la misma clave en un bucket.",
      },
      {
        type: "diagram",
        caption: "Un bucket guarda objetos; cada objeto se encuentra por su clave, que incluye las «carpetas».",
        layout: "nested",
        root: {
          label: "Bucket «turnos-archivos»",
          sub: "en la región sa-east-1",
          children: [
            { label: "locales/peluqueria-sol/frente.jpg", sub: "objeto: una foto", highlight: true },
            { label: "locales/peluqueria-sol/interior.jpg", sub: "objeto: otra foto" },
            { label: "reportes/2026-11.pdf", sub: "objeto: un PDF" },
          ],
        },
      },
      {
        type: "p",
        text: "Dos reglas sobre los nombres de los buckets. Primero, cada nombre es único en el mundo, entre todas las cuentas de AWS, no solo en la tuya. Segundo, va en minúsculas, sin espacios, con letras, números y guiones. Además, cada bucket vive en la región que elijas al crearlo.",
      },
      {
        type: "check",
        question: "Intentas crear un bucket llamado `fotos` y AWS te dice que ese nombre ya existe, aunque tú no tienes ningún bucket. ¿Por qué?",
        options: [
          "Porque los nombres de bucket son únicos en todo el mundo y otra cuenta ya lo usa.",
          "Porque `fotos` es una palabra reservada de AWS y no se puede usar como nombre.",
          "Porque antes tienes que borrar los objetos que quedaron de un bucket anterior con ese nombre.",
        ],
        answer: 0,
        explanation: "Los nombres de bucket se comparten entre todas las cuentas de AWS del mundo. Un nombre corto y común casi seguro ya está tomado. Usa algo propio, como `turnos-fotos-locales`.",
      },
      { type: "h2", text: "Las carpetas son parte del nombre" },
      {
        type: "term",
        term: "Prefijo",
        definition: "el comienzo de la clave de un objeto, como `locales/peluqueria-sol/`. La consola lo muestra como si fuera una carpeta.",
      },
      {
        type: "p",
        text: "Cuando en la consola ves una carpeta `locales`, en realidad estás viendo todos los objetos cuya clave empieza con `locales/`. Es una forma cómoda de mostrar los nombres agrupados. Esto importa porque los permisos y las reglas automáticas de S3 se aplican por prefijo, como viste con `mensuales/*`.",
      },
      {
        type: "check",
        question: "En un bucket hay dos objetos: `fotos/a.jpg` y `fotos/b.jpg`. En la consola ves una carpeta `fotos`. ¿Qué es realmente esa carpeta?",
        options: [
          "Un objeto especial que contiene a los otros dos, como un directorio.",
          "Otro bucket dentro del bucket.",
          "El prefijo que comparten las claves de esos dos objetos.",
        ],
        answer: 2,
        explanation: "En S3 todo es plano: hay objetos con claves. La consola agrupa las claves que empiezan igual y las muestra como carpetas para que sea más fácil navegar.",
      },
      { type: "h2", text: "Para qué se usa S3 en la vida real" },
      {
        type: "list",
        items: [
          "**Archivos de los usuarios:** fotos de perfil, documentos, audios.",
          "**Copias de seguridad:** de bases de datos o de servidores.",
          "**Sitios web estáticos:** páginas hechas solo de archivos que el navegador muestra tal cual, sin un programa que las arme.",
          "**Datos para analizar:** archivos grandes que después procesan otros servicios.",
        ],
      },
      {
        type: "try",
        prompt: "Piensa en una tienda online. ¿Qué cosas guardarías en S3 y cuáles en una base de datos?",
        answer: "En S3: las fotos de los productos, las facturas en PDF y los videos. En una base de datos: los datos ordenados, como nombres de clientes, precios, stock y pedidos. Una pista: si es un archivo entero que se descarga, suele ir a S3.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "S3 no es un disco que «enchufas» al servidor. Tu app le pide los archivos a S3 por internet. Pagas por GB guardado al mes y por pedidos, como viste en la lección sobre cómo se paga.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Guardar archivos es fácil. Lo que de verdad importa es que nadie que no deba pueda verlos. En la próxima lección vas a ver por qué S3 es privado por defecto y cómo mantenerlo así.",
      },
    ],
    keyTakeaways: [
      "S3 guarda archivos (objetos) dentro de contenedores llamados buckets.",
      "Cada objeto se identifica por su clave; las «carpetas» son prefijos de esa clave.",
      "Los nombres de bucket son únicos en todo el mundo y cada bucket vive en una región.",
      "S3 se usa para archivos de usuarios, copias de seguridad y sitios web estáticos.",
    ],
  },

  {
    slug: "aws-s3-privado-por-defecto",
    title: "S3 es privado por defecto (y así debe quedar)",
    summary: "Por qué tus buckets nacen privados, cómo te protege el bloqueo de acceso público y cómo compartir un archivo sin abrir nada: la URL prefirmada.",
    skillId: "aws",
    level: "principiante",
    minutes: 8,
    module: "Guardar archivos: S3",
    objective: "mantener un bucket privado y compartir un archivo puntual de forma segura con una URL prefirmada.",
    blocks: [
      {
        type: "p",
        text: "Una historia que se repite: en una empresa, alguien necesita pasarle un archivo a un proveedor. Para hacerlo rápido, deja el bucket público «solo por hoy». Se olvida. Meses después, un programa que recorre internet buscando buckets abiertos lo encuentra, con datos de miles de clientes: nombres, direcciones, documentos.",
      },
      {
        type: "p",
        text: "Al poco tiempo, el caso sale en las noticias. La empresa pierde la confianza de sus clientes y puede enfrentar multas. Esto pasó en la vida real muchas veces. La buena noticia: evitarlo es sencillo si entiendes dos cosas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un bucket es como una caja de seguridad en un banco: por defecto, solo entran tú y quien tú autorices. Hacerlo público es como sacar la caja a la calle, abierta, para que cualquiera que pase mire adentro.",
      },
      { type: "h2", text: "Privado desde que nace" },
      {
        type: "p",
        text: "Cuando creas un bucket, nadie de internet puede ver lo que hay adentro. Solo las identidades de tu cuenta con una política que lo permita, como las que ya sabes leer. Para que algo quede público, alguien tiene que cambiar la configuración a propósito.",
      },
      {
        type: "term",
        term: "Bloqueo de acceso público",
        definition: "un interruptor de seguridad de S3 (Block Public Access) que impide que un bucket o sus objetos queden abiertos a internet, aunque alguien escriba una regla que lo permita. Viene activado en los buckets nuevos.",
      },
      {
        type: "term",
        term: "Política de bucket",
        definition: "una política en JSON, como las de IAM, pero pegada al bucket mismo. Dice quién puede entrar, incluidas otras cuentas o cualquier persona de internet.",
      },
      {
        type: "p",
        text: "Las filtraciones suelen necesitar dos errores juntos: desactivar el bloqueo de acceso público y escribir una política de bucket que permita la entrada a cualquiera. En esas políticas, una línea `\"Principal\"` dice para quién es la regla, y `\"Principal\": \"*\"` significa «para todo el mundo».",
      },
      {
        type: "check",
        question: "Un bucket tiene activado el bloqueo de acceso público. Alguien le agrega una política de bucket con `\"Principal\": \"*\"` que permite leer todo. ¿Qué pasa?",
        options: [
          "El bucket queda público, porque la política más nueva reemplaza al bloqueo.",
          "El bloqueo de acceso público impide que esa regla abra el bucket a internet.",
          "AWS borra la política al instante y le avisa por correo al dueño de la cuenta.",
        ],
        answer: 1,
        explanation: "Para eso existe el bloqueo: es una red de seguridad que frena el acceso público aunque alguien escriba una regla que lo permita. Por eso conviene no desactivarlo nunca en buckets con datos privados.",
      },
      { type: "h2", text: "Compartir un archivo sin abrir el bucket" },
      {
        type: "p",
        text: "Volvamos al proveedor que necesitaba un archivo. ¿Cómo se lo pasas sin abrir el bucket? Con un enlace especial que sirve para un solo archivo y por poco tiempo.",
      },
      {
        type: "term",
        term: "URL prefirmada",
        definition: "un enlace a un objeto de S3 que lleva una firma de seguridad y una fecha de vencimiento. Quien lo tenga puede descargar ese archivo hasta que venza, sin tener cuenta de AWS.",
      },
      {
        type: "diagram",
        caption: "El bucket nunca se abre: solo existe un enlace a un archivo, y ese enlace vence.",
        layout: "flow",
        nodes: [
          { label: "Pides el enlace", sub: "con tu identidad y tus permisos" },
          { label: "AWS lo firma", sub: "para un archivo, con vencimiento", highlight: true },
          { label: "Lo envías al proveedor" },
          { label: "El proveedor descarga" },
          { label: "El enlace vence", sub: "y deja de funcionar" },
        ],
      },
      {
        type: "p",
        text: "Una forma de crearlo es con la línea de comandos que viste en la primera lección. Este comando genera un enlace para un contrato, válido por 3600 segundos, es decir, una hora. La parte `s3://` indica el bucket y, después de la barra, la clave del objeto:",
      },
      {
        type: "code",
        lang: "bash",
        caption: "Genera una URL prefirmada que vence en una hora",
        code: `# aws s3 presign <bucket y clave del objeto> --expires-in <segundos>
aws s3 presign s3://contratos-de-mi-tienda/proveedores/contrato.pdf --expires-in 3600`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cualquiera que tenga el enlace puede descargar el archivo mientras no venza. No lo publiques en redes ni en un chat abierto, y elige el vencimiento más corto que sirva.",
      },
      {
        type: "try",
        prompt: "Tu contadora necesita descargar tres facturas en PDF esta semana. Tus buckets son privados. ¿Qué haces?",
        answer: "Generas una URL prefirmada para cada factura, con un vencimiento de unos pocos días, y se las envías por un canal privado. El bucket sigue privado y, al vencer, los enlaces dejan de servir.",
      },
      {
        type: "check",
        question: "Un compañero propone: «Desactivo el bloqueo de acceso público, el proveedor descarga el archivo y mañana lo vuelvo a activar». ¿Qué le respondes?",
        options: [
          "Está bien, siempre que se acuerde de volver a activarlo mañana a primera hora.",
          "Mejor dejar el bloqueo activo y enviarle una URL prefirmada para ese archivo.",
          "Mejor hacer público solo ese bucket para siempre, así no hay que acordarse.",
        ],
        answer: 1,
        explanation: "La URL prefirmada comparte un solo archivo, por poco tiempo, sin tocar la seguridad del bucket. Abrir «solo por hoy» es exactamente como empiezan muchas filtraciones.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En la próxima lección vas a ver cómo pagar menos por archivos viejos. Si quieres practicar, hay un ejercicio que escribe una política de bucket segura; es más avanzado y usa ideas como el cifrado (guardar los datos de forma que no se puedan leer sin una llave), que verás más adelante, así que puedes dejarlo para después.",
      },
    ],
    keyTakeaways: [
      "Los buckets nacen privados; volverlos públicos requiere cambiar la configuración a propósito.",
      "El bloqueo de acceso público frena reglas que abran el bucket a internet: no lo desactives.",
      "Las filtraciones suelen empezar con un bucket abierto «solo por hoy».",
      "Para compartir un archivo puntual, usa una URL prefirmada con vencimiento corto.",
    ],
    practice: ["aws-politica-de-bucket-segura"],
  },

  {
    slug: "aws-s3-clases-y-ciclo-de-vida",
    title: "Clases de almacenamiento y ciclo de vida",
    summary: "Paga menos por archivos que casi no lees: las clases Standard, Standard-IA y Glacier, y reglas que mueven o borran archivos viejos solas.",
    skillId: "aws",
    level: "principiante",
    minutes: 7,
    module: "Guardar archivos: S3",
    objective: "elegir una clase de almacenamiento según cuánto se lee un archivo y diseñar una regla de ciclo de vida para archivos viejos.",
    blocks: [
      {
        type: "p",
        text: "Tu app de turnos guarda cada día un archivo con lo que pasó: quién entró, qué errores hubo. Al año tienes cientos de archivos que casi nadie abre. Sin embargo, pagas por cada GB de esos archivos viejos lo mismo que por las fotos que se ven todo el día.",
      },
      {
        type: "term",
        term: "Log",
        definition: "un archivo de registro donde una app anota lo que va pasando: cada pedido, cada error, cada inicio de sesión. Sirve para investigar problemas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en tu ropa. La que usas todos los días está en el armario, a mano. Los abrigos de invierno los guardas en un depósito alquilado: el espacio es más barato, pero ir a buscarlos lleva tiempo y a veces cuesta un extra. S3 tiene «armarios» y «depósitos» para tus archivos.",
      },
      {
        type: "term",
        term: "Clase de almacenamiento",
        definition: "la forma en que S3 guarda un objeto, que define cuánto cuesta guardarlo, cuánto cuesta leerlo y qué tan rápido lo recuperas.",
      },
      { type: "h2", text: "Tres clases para empezar" },
      {
        type: "p",
        text: "S3 tiene varias clases, pero con tres entiendes la idea. La regla general: cuanto más barato es guardar, más caro o más lento es leer. Los precios exactos cambian según la región, así que compáralos en la página de precios de S3.",
      },
      {
        type: "compare",
        caption: "Las tres clases más usadas, en términos relativos",
        columns: ["Standard", "Standard-IA", "Glacier"],
        rows: [
          { label: "Costo por guardar", values: ["El más alto", "Menor", "El más bajo"] },
          { label: "Costo por leer", values: ["Sin cargo extra por recuperar", "Cobra un extra cada vez que lees", "Cobra por recuperar"] },
          { label: "Velocidad", values: ["Inmediata", "Inmediata", "De inmediata a horas, según la variante"] },
          { label: "Cuándo usarla", values: ["Archivos que se leen seguido", "Archivos que se leen poco, pero se necesitan rápido", "Archivos que casi nunca se leen, como archivos históricos"] },
        ],
      },
      {
        type: "p",
        text: "IA viene del inglés y significa «acceso poco frecuente». Glacier, en realidad, es una familia de clases: cuanto más barata es la variante, más tarda en devolverte un archivo, desde milisegundos hasta varias horas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: mover todo a la clase más barata. Standard-IA y Glacier cobran por leer y te cobran como mínimo una cantidad de días, aunque borres el archivo antes. Para archivos que se leen seguido, terminan saliendo más caros.",
      },
      {
        type: "check",
        question: "Guardas copias de seguridad mensuales que, por ley, debes conservar varios años. Casi nunca las abres y, si un día las necesitas, puedes esperar unas horas. ¿Qué clase conviene?",
        options: [
          "Standard, porque es la más rápida si un día hay que recuperarlas.",
          "Standard-IA, porque se leen poco y se pueden abrir al instante.",
          "Glacier, porque casi nunca se leen y puedes esperar.",
        ],
        answer: 2,
        explanation: "Es el caso ideal para Glacier: se guarda mucho tiempo, se lee casi nunca y no importa esperar. Standard-IA sirve cuando lees poco pero necesitas el archivo al instante.",
      },
      { type: "h2", text: "Reglas que trabajan solas" },
      {
        type: "p",
        text: "No tienes que mover cada archivo a mano. S3 puede hacerlo por ti según la edad de cada objeto.",
      },
      {
        type: "term",
        term: "Regla de ciclo de vida",
        definition: "una instrucción que configuras en un bucket para que S3 cambie la clase de los objetos o los borre cuando cumplen cierta cantidad de días.",
      },
      {
        type: "diagram",
        caption: "Una regla para los logs: cada archivo baja de clase a medida que envejece y al final se borra solo.",
        layout: "flow",
        nodes: [
          { label: "Día 0", sub: "el log nace en Standard" },
          { label: "A los 30 días", sub: "pasa a Standard-IA" },
          { label: "A los 90 días", sub: "pasa a Glacier", highlight: true },
          { label: "Al año", sub: "S3 lo borra" },
        ],
      },
      {
        type: "p",
        text: "Los días de la regla los eliges tú según tu caso. La configuras una vez y S3 la aplica sola todos los días. Además, puedes limitarla a un prefijo, como `logs/`, para que no toque el resto del bucket.",
      },
      {
        type: "try",
        prompt: "Tu app guarda en `facturas/` el PDF mensual de cada cliente. Los clientes los descargan sobre todo el primer mes, y la ley te pide conservarlos varios años. Diseña una regla en palabras.",
        answer: "Una buena respuesta: aplicar la regla solo al prefijo `facturas/`; dejarlas en Standard el primer mes; pasarlas a Standard-IA después, por si alguien descarga una vieja; pasarlas a Glacier cuando ya casi nadie las pide; y borrarlas recién cuando termine el plazo que exige la ley.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si no sabes cuánto se va a leer un archivo, existe la clase S3 Intelligent-Tiering, que mueve cada objeto entre niveles según el uso real. Cobra un pequeño extra por vigilar los objetos; revisa la página de precios para ver si te conviene.",
      },
      {
        type: "check",
        question: "Creas una regla que borra objetos a los 30 días y, por error, la aplicas a todo el bucket, donde también están las fotos de los locales. ¿Qué debiste hacer?",
        options: [
          "Aplicarla solo al prefijo `logs/`, donde están los archivos que sí quieres borrar.",
          "Poner 300 días en lugar de 30, así las fotos tardan mucho más en borrarse.",
          "No usar reglas de ciclo de vida y borrar los logs a mano desde la consola cada mes.",
        ],
        answer: 0,
        explanation: "Limitar la regla al prefijo correcto hace que solo afecte a los logs. Cambiar los días solo retrasa el problema, y borrar a mano es justo el trabajo que la regla te ahorra.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes guardar archivos, protegerlos y pagar menos por los viejos. En el próximo módulo vas a encender tu primer servidor en AWS y ver cómo se conecta a internet de forma segura.",
      },
    ],
    keyTakeaways: [
      "Cada clase de almacenamiento equilibra costo por guardar, costo por leer y velocidad.",
      "Standard para lo que se lee seguido, Standard-IA para lo que se lee poco y Glacier para archivo.",
      "Las clases baratas cobran por leer y por un mínimo de días: no son para todo.",
      "Una regla de ciclo de vida mueve o borra archivos viejos sola; limítala a un prefijo.",
    ],
  },
];

export default lessons;
