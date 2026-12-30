import type { Lesson } from "../../types";

/**
 * Parte B del track de AWS (formato guiado): servidores y redes, bases de datos, serverless.
 * Ver docs/LESSON_GUIDE.md y las lecciones modelo en ./modelo.ts.
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Servidores y redes ─────────────────────────────
  {
    slug: "aws-ec2-tu-primer-servidor",
    title: "EC2: tu primer servidor en la nube",
    summary: "Alquila tu primera computadora en AWS: cómo elegir su tamaño y su sistema operativo, cuánto se paga y la diferencia entre detenerla y eliminarla.",
    skillId: "aws",
    level: "principiante",
    minutes: 8,
    module: "Servidores y redes",
    objective: "elegir el tamaño, el sistema operativo y la zona de un servidor en AWS, y decidir cuándo detenerlo y cuándo eliminarlo.",
    blocks: [
      {
        type: "p",
        text: "Volvamos a tu app de turnos para peluquerías. Ya sabes que necesita un servidor: una computadora prendida todo el tiempo para atender a quien entra. También sabes que en la nube no compras esa computadora, la alquilas. La pregunta ahora es práctica: ¿cómo se alquila una computadora en AWS?",
      },
      {
        type: "p",
        text: "El servicio para eso se llama **EC2**. Entras a la consola, eliges unas pocas opciones y en un par de minutos tienes una computadora encendida en un centro de datos de AWS, lista para instalarle tu app.",
      },
      {
        type: "term",
        term: "Instancia",
        definition: "una computadora que alquilas en EC2. Funciona como una computadora normal, con procesador, memoria y disco, pero vive en un centro de datos de AWS y la usas por internet.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como alquilar un auto. Eliges el modelo según lo que necesitas (un compacto para la ciudad, una camioneta para mudarte), pagas por el tiempo que lo tienes y, cuando ya no lo necesitas, lo devuelves. La diferencia: aquí el «auto» se entrega en minutos y se cobra por segundos de uso.",
      },
      { type: "h2", text: "Tres decisiones al crear una instancia" },
      {
        type: "p",
        text: "**Primera: el tamaño.** AWS ofrece muchos tamaños, como las tallas de una camiseta. Una instancia chica tiene poca memoria y poco procesador, y es barata. Una grande aguanta mucho más trabajo y cuesta bastante más. Cada combinación tiene un nombre, como `t3.micro` o `m7g.large`.",
      },
      {
        type: "term",
        term: "Tipo de instancia",
        definition: "el «modelo» de computadora que eliges. En `t3.micro`, la `t` es la familia (para uso general y liviano), el `3` es la generación y `micro` es la talla.",
      },
      {
        type: "p",
        text: "**Segunda: el sistema operativo.** Igual que tu computadora trae Windows o macOS, la instancia necesita uno. En servidores lo más común es Linux, que es gratuito. No lo instalas tú desde cero: eliges una imagen ya preparada y AWS la copia en el disco de tu instancia.",
      },
      {
        type: "term",
        term: "AMI (imagen de máquina)",
        definition: "una plantilla con el sistema operativo y, a veces, programas ya instalados. Es el punto de partida del disco de tu instancia, como una foto del disco de otra computadora.",
      },
      {
        type: "p",
        text: "**Tercera: dónde vive.** Eliges la región, por ejemplo São Paulo (`sa-east-1`), y dentro de ella una zona de disponibilidad. Tu instancia queda físicamente en esa zona. Si esa zona tiene un problema, tu instancia lo sufre; por eso más adelante vas a repartir tu app en dos zonas.",
      },
      {
        type: "check",
        question: "Quieres probar tu app de turnos con tres amigos durante una tarde. ¿Qué instancia tiene más sentido?",
        options: [
          "La más grande que exista, para que nunca vaya lenta aunque sean pocos usuarios.",
          "Una chica, como `t3.micro`, porque el uso es mínimo y se paga mucho menos.",
          "Ninguna: para probar con amigos hay que comprar un servidor propio.",
        ],
        answer: 1,
        explanation: "Para una prueba con pocas personas, una talla chica sobra. Elegir la más grande «por las dudas» es pagar capacidad que nadie usa. Si después hace falta, puedes cambiar a una talla mayor.",
      },
      { type: "h2", text: "Cuánto se paga y cómo no pagar de más" },
      {
        type: "p",
        text: "Una instancia se cobra por el tiempo que está encendida, y en muchos casos ese tiempo se mide en segundos. Cuanto más grande la talla, más cuesta cada hora. Los precios cambian según la región y el tipo, así que consúltalos siempre en la página oficial de precios de EC2.",
      },
      {
        type: "p",
        text: "Cuando no la usas, tienes dos opciones que suenan parecido pero son muy distintas: **detener** y **terminar**. Detener es como apagar tu computadora: los archivos quedan guardados y la puedes volver a encender. Terminar es devolverla para siempre.",
      },
      {
        type: "compare",
        caption: "Detener una instancia frente a terminarla",
        columns: ["Detener (stop)", "Terminar (terminate)"],
        rows: [
          { label: "Qué pasa", values: ["Se apaga, como cerrar la tapa de la laptop", "Se elimina para siempre"] },
          { label: "Tus archivos", values: ["Quedan en el disco", "Normalmente se borran con ella"] },
          { label: "Qué sigues pagando", values: ["Solo el disco guardado, que es poco", "Nada de esa instancia"] },
          { label: "Se puede deshacer", values: ["Sí: la vuelves a encender", "No"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Terminar una instancia la borra junto con su disco y no hay papelera. Antes de terminar, asegúrate de que no hay nada adentro que necesites. Y el error contrario también es típico: dejar instancias encendidas «para después» y encontrarlas en la factura a fin de mes.",
      },
      {
        type: "try",
        prompt: "Usas un servidor para practicar solo los fines de semana y quieres conservar lo que instalaste. ¿Qué haces el domingo a la noche: detener o terminar? ¿Qué vas a seguir pagando durante la semana?",
        answer: "Detener. Así conservas todo lo instalado y no pagas el tiempo de procesador durante la semana. Sigues pagando el disco guardado, que es mucho más barato que tener la instancia encendida. Si terminaras, perderías todo.",
      },
      { type: "h2", text: "Conectarte a tu instancia" },
      {
        type: "p",
        text: "Una instancia no tiene pantalla ni teclado: la manejas a distancia, escribiendo comandos. La forma más simple es desde la propia consola de AWS, que abre una ventana de comandos en tu navegador. La otra es desde un programa en tu computadora, usando un archivo especial que te identifica.",
      },
      {
        type: "term",
        term: "Par de claves",
        definition: "dos archivos que funcionan como llave y cerradura. AWS guarda la cerradura en la instancia y tú descargas la llave. Si pierdes la llave, AWS no te puede dar una copia.",
      },
      {
        type: "check",
        question: "Detuviste tu instancia el viernes. El lunes la vuelves a encender. ¿Qué encuentras?",
        options: [
          "Una instancia vacía, porque detenerla borra el disco y los programas instalados.",
          "Tu instancia con los programas y archivos que tenías el viernes.",
          "Nada: una instancia detenida se elimina sola a las 48 horas.",
        ],
        answer: 1,
        explanation: "Detener es como apagar: el disco se conserva y todo sigue ahí al encender. Lo que borra la instancia y su disco es terminarla, no detenerla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu instancia ya existe, pero ¿quién puede hablar con ella? Por defecto, casi nadie. En la próxima lección vas a conocer al «portero» que decide qué conexiones entran y cuáles no: el security group.",
      },
    ],
    keyTakeaways: [
      "Una instancia de EC2 es una computadora que alquilas en AWS y usas por internet.",
      "Al crearla eliges el tipo (su talla), la AMI (su sistema operativo) y la zona donde vive.",
      "Se paga por el tiempo encendida: detenla si no la usas y elige la talla que realmente necesitas.",
      "Detener la apaga y conserva el disco; terminar la elimina para siempre.",
    ],
  },
  {
    slug: "aws-security-groups-el-firewall",
    title: "Security groups: el portero de tu servidor",
    summary: "Decide quién puede conectarse a tu servidor: reglas de entrada y salida, puertos como el 443 y el 22, y el error típico de dejar SSH abierto al mundo.",
    skillId: "aws",
    level: "principiante",
    minutes: 8,
    module: "Servidores y redes",
    objective: "leer y escribir las reglas de un security group para un servidor web, permitiendo solo las conexiones necesarias.",
    blocks: [
      {
        type: "p",
        text: "Tu instancia está encendida en São Paulo y tu app de turnos ya corre adentro. Quieres que cualquier persona pueda abrir la página. Pero también quieres que solo tú puedas entrar a administrar el servidor. ¿Cómo le dices a AWS quién puede pasar y quién no?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el portero de un edificio con una lista. «Los clientes pueden subir a la tienda del primer piso. Solo el administrador puede entrar a la sala de máquinas.» Si alguien no está en la lista, no pasa. El security group es ese portero, y la lista son sus reglas.",
      },
      {
        type: "term",
        term: "Security group",
        definition: "un conjunto de reglas que AWS revisa antes de dejar pasar una conexión hacia tu instancia. Lo que no está permitido en una regla, se bloquea.",
      },
      { type: "h2", text: "Las direcciones y las puertas" },
      {
        type: "p",
        text: "Para escribir reglas necesitas dos ideas. La primera: cada computadora conectada a internet tiene una dirección, como la dirección de una casa. La segunda: un servidor tiene muchas «puertas» numeradas, y cada servicio atiende detrás de una puerta distinta.",
      },
      {
        type: "term",
        term: "Dirección IP",
        definition: "el número que identifica a una computadora en una red, como `203.0.113.25`. Es la «dirección postal» a la que llegan y de la que salen las conexiones.",
      },
      {
        type: "term",
        term: "Puerto",
        definition: "un número de «puerta» dentro de un servidor. Cada servicio escucha en una: las páginas web seguras (las que empiezan con `https`) usan el 443.",
      },
      {
        type: "term",
        term: "SSH",
        definition: "la forma estándar de conectarte a un servidor Linux desde tu computadora para escribir comandos, usando tu par de claves. Usa el puerto 22.",
      },
      {
        type: "p",
        text: "Cada regla dice tres cosas: qué tipo de conexión, por qué puerto y desde qué direcciones. Para las direcciones se usa una notación con barra. `0.0.0.0/0` significa «desde cualquier dirección del mundo». Una dirección con `/32` al final, como `203.0.113.25/32`, significa «solo desde esta dirección exacta».",
      },
      {
        type: "check",
        question: "Ves esta regla de entrada: puerto 443, origen `0.0.0.0/0`. ¿Qué significa?",
        options: [
          "Que nadie puede entrar por el puerto 443 hasta que agregues una dirección.",
          "Que cualquier persona en internet puede abrir la página web segura del servidor.",
          "Que solo puede entrar la computadora con la dirección 0.0.0.0, que es la del propio servidor.",
        ],
        answer: 1,
        explanation: "`0.0.0.0/0` es la forma de decir «todas las direcciones». Para un sitio web público eso es justo lo que quieres en el puerto 443: que cualquiera pueda visitarlo.",
      },
      { type: "h2", text: "Reglas de entrada y de salida" },
      {
        type: "p",
        text: "Un security group tiene dos listas. Las **reglas de entrada** controlan quién puede iniciar una conexión hacia tu servidor. Las **reglas de salida** controlan a dónde puede conectarse tu servidor, por ejemplo para descargar actualizaciones.",
      },
      {
        type: "compare",
        caption: "Cómo viene un security group nuevo y qué cambias tú",
        columns: ["Entrada", "Salida"],
        rows: [
          { label: "Al crearlo", values: ["Todo bloqueado", "Todo permitido"] },
          { label: "Qué sueles agregar", values: ["Las puertas que tu app necesita", "Casi nunca hace falta cambiarla al empezar"] },
          { label: "Pregunta que responde", values: ["¿Quién puede hablarle a mi servidor?", "¿Con quién puede hablar mi servidor?"] },
        ],
      },
      {
        type: "p",
        text: "Un detalle útil: el security group recuerda las conversaciones. Si permites que un visitante entre por el 443, la respuesta de tu servidor a ese visitante sale sola, sin que tengas que crear una regla de salida para ella.",
      },
      { type: "h2", text: "Las reglas de un servidor web típico" },
      {
        type: "list",
        items: [
          "Entrada, puerto 443, desde `0.0.0.0/0`: la página web, abierta a todos.",
          "Entrada, puerto 22 (SSH), desde tu dirección con `/32`: la administración, solo para ti.",
          "Salida: lo que viene por defecto, para que el servidor pueda actualizarse.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: abrir el puerto 22 a `0.0.0.0/0` «para que funcione rápido». En minutos empiezan a llegar programas automáticos de todo el mundo probando contraseñas y claves. Abre SSH solo a tu dirección, o usa la conexión desde la consola de AWS y no abras el 22.",
      },
      {
        type: "try",
        prompt: "Tu compañera de equipo trabaja desde su casa y también necesita entrar por SSH al servidor. ¿Qué regla agregarías, sin abrir el puerto 22 a todo el mundo?",
        answer: "Una segunda regla de entrada en el puerto 22 con su dirección IP y `/32` al final. Así entran solo ustedes dos. Si su dirección cambia seguido, una alternativa es que use la conexión desde la consola de AWS con su propio usuario de IAM.",
      },
      {
        type: "check",
        question: "Tu servidor web tiene una regla de entrada en el 443 desde `0.0.0.0/0` y ninguna regla para el puerto 22. Intentas conectarte por SSH desde tu casa. ¿Qué pasa?",
        options: [
          "Entras sin problema, porque el 443 ya está abierto y SSH usa el mismo camino.",
          "La conexión se bloquea: lo que no está permitido en una regla de entrada, no pasa.",
          "Entras, porque las reglas de salida permiten todo y la respuesta puede volver.",
        ],
        answer: 1,
        explanation: "Cada puerto necesita su propia regla. Abrir el 443 no abre el 22. Y las reglas de salida no sirven para esto: controlan las conexiones que inicia tu servidor, no las que llegan.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El security group protege a cada servidor. Pero esos servidores viven dentro de una red que también puedes diseñar. En la próxima lección vas a conocer la VPC: tu red privada dentro de AWS.",
      },
    ],
    keyTakeaways: [
      "Un security group es la lista de reglas que decide qué conexiones llegan a tu instancia.",
      "Cada regla indica un puerto y un origen: `0.0.0.0/0` es todo el mundo y `/32` es una sola dirección.",
      "Al crearlo, la entrada está bloqueada y la salida permitida; las respuestas salen solas.",
      "Abre el 443 a todos si es un sitio web, pero nunca el 22 (SSH) a todo el mundo.",
    ],
    practice: ["aws-security-group-web"],
  },
  {
    slug: "aws-vpc-tu-red-privada",
    title: "VPC: tu red privada dentro de AWS",
    summary: "Qué es una VPC, por qué tus servidores viven dentro de una, cómo entra internet por el internet gateway y qué es el rango de direcciones internas.",
    skillId: "aws",
    level: "principiante",
    minutes: 7,
    module: "Servidores y redes",
    objective: "explicar qué es una VPC, qué hace el internet gateway y por qué cada cuenta ya trae una VPC por defecto.",
    blocks: [
      {
        type: "p",
        text: "En AWS hay millones de servidores de miles de empresas, todos en los mismos centros de datos. Entonces, ¿qué impide que el servidor de otra empresa vea el tuyo? ¿Y cómo hablan entre sí tu servidor web y tu base de datos (el programa donde tu app guarda su información) sin pasar por internet?",
      },
      {
        type: "p",
        text: "La respuesta es que cada cuenta arma su propia red, aislada de las demás. Tus servidores viven dentro de ella. Nadie de afuera puede entrar, salvo por la puerta que tú abras.",
      },
      {
        type: "term",
        term: "VPC",
        definition: "tu red privada dentro de AWS: un espacio aislado donde viven tus servidores y donde tú decides qué se conecta con qué y qué tiene salida a internet.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio de oficinas que es solo de tu empresa. Adentro hay varios pisos, y la gente de un piso puede ir a otro por los pasillos internos. Hacia la calle hay una sola entrada principal, con recepción. Si el edificio no tuviera esa entrada, nadie de afuera podría llegar.",
      },
      { type: "h2", text: "Las partes del edificio" },
      {
        type: "p",
        text: "En esa analogía, el edificio es la VPC y los pisos son divisiones internas que vas a conocer en la próxima lección como subredes. Falta la entrada principal: lo que conecta tu red con internet.",
      },
      {
        type: "term",
        term: "Internet gateway",
        definition: "la puerta que conecta tu VPC con internet. Sin ella, nada de lo que hay adentro puede recibir visitas desde internet ni salir a internet.",
      },
      {
        type: "p",
        text: "Dentro del edificio, cada oficina tiene un número interno. En la VPC pasa lo mismo: cada servidor recibe una dirección IP que solo vale adentro. Tu servidor web usa esa dirección para hablar con tu base de datos sin salir a la calle.",
      },
      {
        type: "term",
        term: "Dirección IP privada",
        definition: "una dirección que solo funciona dentro de tu VPC, como el número de interno de una oficina. Desde internet no se puede llegar a ella.",
      },
      {
        type: "diagram",
        caption: "La VPC es tu edificio: el internet gateway es la única entrada desde internet y adentro los servidores se hablan con direcciones privadas.",
        layout: "nested",
        root: {
          label: "VPC de tu app",
          sub: "red privada en sa-east-1",
          children: [
            { label: "Internet gateway", sub: "la entrada desde internet", highlight: true },
            { label: "Servidor web", sub: "IP privada 10.0.1.15" },
            { label: "Base de datos", sub: "IP privada 10.0.2.30" },
          ],
        },
      },
      {
        type: "check",
        question: "Creas una VPC nueva, pones un servidor adentro y no agregas un internet gateway. Un cliente intenta abrir tu página desde su celular. ¿Qué pasa?",
        options: [
          "La página carga, porque los servidores de AWS siempre están en internet.",
          "No carga: sin internet gateway, la VPC no tiene entrada desde internet.",
          "Carga solo si el cliente está en la misma región.",
        ],
        answer: 1,
        explanation: "El edificio sin puerta a la calle: adentro todo funciona, pero desde afuera nadie llega. Para recibir visitas desde internet, la VPC necesita un internet gateway.",
      },
      { type: "h2", text: "El rango de direcciones internas" },
      {
        type: "p",
        text: "Al crear una VPC, AWS te pide un rango: la lista de direcciones privadas que vas a poder repartir entre tus servidores. Se escribe con la misma notación de barra que viste en los security groups, por ejemplo `10.0.0.0/16`.",
      },
      {
        type: "term",
        term: "Bloque CIDR",
        definition: "la forma de escribir un rango de direcciones con una barra. En `10.0.0.0/16` caben unas 65.000 direcciones; cuanto más chico el número después de la barra, más grande el rango.",
      },
      {
        type: "p",
        text: "No necesitas hacer cálculos para empezar. Quédate con esto: el rango tiene que ser lo bastante grande para todo lo que vas a crear, y conviene que no se repita con el de otras redes que algún día quieras conectar, como la de tu oficina.",
      },
      {
        type: "try",
        prompt: "Abre la consola de AWS, entra al servicio VPC y mira la región que tienes seleccionada. ¿Ya hay una VPC creada, aunque nunca hiciste una? ¿Qué rango de direcciones tiene?",
        answer: "Sí: cada cuenta trae una VPC por defecto en cada región, ya conectada a internet con su internet gateway. Suele tener el rango `172.31.0.0/16`. Por eso tu primera instancia funcionó sin que configuraras ninguna red: AWS la puso en esa VPC.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "La VPC por defecto es cómoda para practicar, pero todos sus «pisos» tienen salida a la calle: lo que pongas ahí puede quedar expuesto a internet con poco esfuerzo. Para una app real, lo habitual es crear tu propia VPC y decidir piso por piso qué queda expuesto y qué no.",
      },
      {
        type: "check",
        question: "Tu servidor web y tu base de datos están en la misma VPC. ¿Cómo se comunican lo más seguro posible?",
        options: [
          "Por internet, usando las direcciones públicas de cada uno.",
          "Por dentro de la VPC, usando sus direcciones IP privadas.",
          "No pueden comunicarse: cada servidor necesita su propia VPC.",
        ],
        answer: 1,
        explanation: "Dentro del mismo edificio no hace falta salir a la calle. Usar las direcciones privadas mantiene el tráfico dentro de tu red, lejos de internet.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes el edificio y su entrada. Ahora toca dividirlo en pisos: unos con acceso desde la calle para el servidor web y otros cerrados para la base de datos. Eso son las subredes públicas y privadas.",
      },
    ],
    keyTakeaways: [
      "Una VPC es tu red privada en AWS, aislada de las redes de otras cuentas.",
      "El internet gateway es la puerta entre tu VPC e internet; sin él no entra ni sale nada.",
      "Adentro, los servidores se hablan con direcciones IP privadas, que solo valen en tu VPC.",
      "El bloque CIDR es el rango de direcciones internas; cada cuenta trae una VPC por defecto por región.",
    ],
  },
  {
    slug: "aws-subredes-publicas-y-privadas",
    title: "Subredes públicas y privadas",
    summary: "Divide tu VPC en subredes: qué hace pública o privada a una, dónde poner el servidor web y la base de datos, y para qué sirve un NAT gateway.",
    skillId: "aws",
    level: "principiante",
    minutes: 8,
    module: "Servidores y redes",
    objective: "decidir en qué subred va cada parte de una app y explicar qué hace que una subred sea pública o privada.",
    blocks: [
      {
        type: "p",
        text: "Tu app de turnos tiene dos partes: el servidor web, que los clientes visitan, y la base de datos, donde guardas los nombres y teléfonos de todos. El servidor web tiene que estar al alcance de internet. La base de datos, no: nadie de afuera debería poder siquiera intentar conectarse a ella.",
      },
      {
        type: "p",
        text: "Si las dos viven en la misma VPC, ¿cómo logras que una sea accesible y la otra no? Dividiendo la VPC en partes con reglas distintas, como los pisos del edificio.",
      },
      {
        type: "term",
        term: "Subred",
        definition: "un pedazo del rango de direcciones de tu VPC, ubicado en una sola zona de disponibilidad. Cada servidor que creas va dentro de una subred.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "En el edificio, la planta baja da a la calle: tiene la recepción y recibe visitas. Los pisos de arriba no tienen puerta a la calle; solo se llega a ellos por dentro. La planta baja es una subred pública. Los pisos de arriba, subredes privadas.",
      },
      { type: "h2", text: "Qué hace pública a una subred" },
      {
        type: "p",
        text: "Una subred no es pública porque la llames así. Lo es por su camino hacia afuera. Cada subred tiene una lista que indica a dónde se envía cada conexión. Si esa lista tiene un camino hacia el internet gateway, la subred es pública. Si no lo tiene, es privada.",
      },
      {
        type: "term",
        term: "Tabla de rutas",
        definition: "la lista de caminos de una subred: «para ir a tal destino, sal por tal puerta». Es como el cartel del ascensor que dice a dónde lleva cada botón.",
      },
      {
        type: "compare",
        caption: "Subred pública frente a subred privada",
        columns: ["Pública", "Privada"],
        rows: [
          { label: "Camino al internet gateway", values: ["Sí, en su tabla de rutas", "No"] },
          { label: "Se puede llegar desde internet", values: ["Sí, si el security group lo permite", "No"] },
          { label: "Qué se pone ahí", values: ["Lo que debe recibir visitas, como el servidor web", "Lo que guarda datos, como la base de datos"] },
        ],
      },
      {
        type: "check",
        question: "Creaste una subred y la llamaste «publica-a», pero su tabla de rutas no tiene ningún camino al internet gateway. ¿Qué es realmente?",
        options: [
          "Pública, porque así se llama y AWS usa el nombre para decidir las rutas.",
          "Privada: lo que la hace pública es la ruta al internet gateway, no el nombre.",
          "Pública solo para los servidores que tengan una dirección IP privada asignada en la subred.",
        ],
        answer: 1,
        explanation: "El nombre es solo una etiqueta para ti. AWS mira la tabla de rutas: sin camino al internet gateway, desde internet no se llega a esa subred.",
      },
      { type: "h2", text: "El diseño clásico: dos zonas, dos tipos de subred" },
      {
        type: "p",
        text: "Como cada subred vive en una sola zona de disponibilidad, y ya sabes que conviene usar al menos dos zonas, el diseño habitual tiene cuatro subredes: una pública y una privada en cada zona.",
      },
      {
        type: "diagram",
        caption: "Una VPC con dos zonas. En cada zona, el servidor web va en la subred pública y la base de datos en la privada.",
        layout: "nested",
        root: {
          label: "VPC de tu app",
          sub: "sa-east-1",
          children: [
            {
              label: "Zona sa-east-1a",
              children: [
                { label: "Subred pública", sub: "servidor web", highlight: true },
                { label: "Subred privada", sub: "base de datos" },
              ],
            },
            {
              label: "Zona sa-east-1b",
              children: [
                { label: "Subred pública", sub: "servidor web", highlight: true },
                { label: "Subred privada", sub: "base de datos (copia)" },
              ],
            },
          ],
        },
      },
      { type: "h2", text: "Salir sin dejar entrar: el NAT gateway" },
      {
        type: "p",
        text: "Hay un problema. A veces un servidor en una subred privada necesita salir a internet, por ejemplo para descargar actualizaciones de seguridad. Pero no quieres que nadie pueda entrar desde afuera. Para eso existe una salida especial.",
      },
      {
        type: "term",
        term: "NAT gateway",
        definition: "una «salida sin entrada»: deja que los servidores de una subred privada inicien conexiones hacia internet, pero no permite que nadie de internet inicie una conexión hacia ellos.",
      },
      {
        type: "p",
        text: "El NAT gateway se coloca en una subred pública, y la tabla de rutas de la subred privada envía hacia él todo lo que va a internet. Es como una puerta de servicio que solo abre hacia afuera.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El NAT gateway no es gratis: cobra por cada hora que existe y por los datos que pasan por él, aunque casi no lo uses. Es uno de los gastos sorpresa más comunes al practicar. Si estás aprendiendo, bórralo al terminar y revisa su precio en la página oficial de AWS.",
      },
      {
        type: "try",
        prompt: "Tienes tres piezas: el servidor web de tu tienda, la base de datos de pedidos y un programa interno que, cada noche, descarga cotizaciones de una página externa. ¿En qué tipo de subred pones cada una? ¿Cuál necesita NAT gateway?",
        answer: "El servidor web, en una subred pública, porque recibe visitas. La base de datos, en una privada, sin salida a internet. El programa nocturno, en una privada con ruta a un NAT gateway: necesita salir a descargar, pero nadie tiene por qué entrar a él.",
      },
      {
        type: "check",
        question: "Un servidor en una subred privada tiene ruta a un NAT gateway. Alguien en internet intenta conectarse directamente a ese servidor. ¿Qué pasa?",
        options: [
          "Se conecta, porque el NAT gateway conecta la subred con internet en los dos sentidos.",
          "No puede: el NAT gateway solo deja salir conexiones que inicia el servidor, no entrar.",
          "Se conecta solo si conoce la dirección IP privada del servidor dentro de la VPC.",
        ],
        answer: 1,
        explanation: "Esa es la gracia del NAT gateway: salida sin entrada. El servidor puede descargar actualizaciones, pero nadie de afuera puede iniciar una conexión hacia él.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ahora tienes servidores web en dos zonas. Pero tus clientes escriben una sola dirección en el navegador. ¿Quién decide a qué servidor va cada visita y qué pasa los sábados, cuando llega mucha más gente? Eso resuelven el balanceador de carga y Auto Scaling.",
      },
    ],
    keyTakeaways: [
      "Una subred es una parte de tu VPC que vive en una sola zona de disponibilidad.",
      "Es pública si su tabla de rutas tiene camino al internet gateway; si no, es privada.",
      "El servidor web va en subredes públicas; la base de datos, en privadas.",
      "El NAT gateway da salida sin entrada a las subredes privadas, y cuesta dinero aunque no lo uses.",
    ],
  },
  {
    slug: "aws-balanceador-y-auto-scaling",
    title: "Balanceador de carga y Auto Scaling",
    summary: "Reparte las visitas entre varios servidores con un balanceador de carga y deja que Auto Scaling sume o quite servidores según la demanda.",
    skillId: "aws",
    level: "principiante",
    minutes: 8,
    module: "Servidores y redes",
    objective: "explicar cómo un balanceador de carga reparte visitas entre servidores en dos zonas y configurar en palabras un grupo de Auto Scaling para un pico semanal.",
    blocks: [
      {
        type: "p",
        text: "¿Te acuerdas de tu app de turnos? Tiene 200 usuarios de lunes a viernes y 5.000 los sábados. Ya tienes servidores web en dos zonas, pero tus clientes escriben una sola dirección. Alguien tiene que repartir las visitas, y alguien tiene que sumar servidores el sábado y quitarlos el lunes.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la persona que recibe a los clientes en un restaurante. No cocina ni sirve: mira qué mesas y meseros están libres y reparte a cada grupo para que nadie espere de más. Si un mesero se enferma, deja de mandarle mesas. El balanceador de carga hace eso con las visitas.",
      },
      {
        type: "term",
        term: "Balanceador de carga",
        definition: "un servicio que recibe todas las visitas en una sola dirección y las reparte entre varios servidores, para que ninguno se sature.",
      },
      { type: "h2", text: "Cómo reparte el balanceador" },
      {
        type: "p",
        text: "El balanceador vive en tus subredes públicas, en las dos zonas, y es lo único que recibe visitas desde internet. Detrás de él están tus servidores. Como ya no los visita nadie directamente, pueden ir en subredes privadas, protegidos.",
      },
      {
        type: "diagram",
        caption: "Todas las visitas llegan a una sola dirección: el balanceador. Él decide a qué servidor sano enviar cada una.",
        layout: "flow",
        nodes: [
          { label: "Usuarios", sub: "abren tu app desde el celular" },
          { label: "Balanceador de carga", sub: "una sola dirección pública", highlight: true },
          { label: "Servidores en 2 zonas", sub: "sa-east-1a y sa-east-1b" },
        ],
      },
      {
        type: "p",
        text: "¿Y cómo sabe el balanceador que un servidor está bien? Le pregunta, una y otra vez, cada pocos segundos. Si un servidor deja de responder, el balanceador deja de mandarle visitas hasta que se recupere.",
      },
      {
        type: "term",
        term: "Chequeo de salud",
        definition: "una pregunta automática que el balanceador hace a cada servidor, por ejemplo pedirle una página. Si no responde bien varias veces seguidas, lo marca como enfermo y no le envía visitas.",
      },
      {
        type: "check",
        question: "Tienes cuatro servidores detrás de un balanceador. Uno se cuelga y deja de responder los chequeos de salud. ¿Qué ven tus usuarios?",
        options: [
          "Uno de cada cuatro usuarios ve un error, porque el balanceador sigue repartiendo entre los cuatro.",
          "La app sigue funcionando: el balanceador reparte las visitas entre los tres servidores sanos.",
          "La app se cae por completo hasta que arregles o reemplaces el servidor que se colgó.",
        ],
        answer: 1,
        explanation: "Para eso están los chequeos de salud: el balanceador detecta al servidor enfermo y deja de enviarle visitas. Los usuarios ni se enteran.",
      },
      { type: "h2", text: "Auto Scaling: más servidores cuando hace falta" },
      {
        type: "p",
        text: "El balanceador reparte, pero no crea servidores. Si el sábado llegan 5.000 personas y tienes solo dos servidores, los dos se saturan. Necesitas algo que agregue servidores cuando sube la demanda y los quite cuando baja.",
      },
      {
        type: "term",
        term: "Auto Scaling",
        definition: "un servicio que crea o elimina instancias automáticamente según la demanda, siguiendo reglas que tú defines, como «si los servidores están muy ocupados, agrega uno».",
      },
      {
        type: "p",
        text: "Para usarlo, creas un grupo de Auto Scaling y le das tres números, además de una plantilla que dice cómo crear cada servidor (tipo de instancia, AMI, security group):",
      },
      {
        type: "list",
        items: [
          "**Mínimo:** cuántos servidores tiene que haber siempre, aunque no haya nadie.",
          "**Deseado:** cuántos quieres ahora; Auto Scaling lo ajusta según la demanda.",
          "**Máximo:** el tope, para que un pico enorme no se convierta en una factura enorme.",
        ],
      },
      {
        type: "compare",
        caption: "Tu app de turnos con Auto Scaling a lo largo de la semana",
        columns: ["Lunes a viernes", "Sábado"],
        rows: [
          { label: "Usuarios", values: ["Unos 200", "Unos 5.000"] },
          { label: "Servidores", values: ["2, uno por zona (el mínimo)", "Los que haga falta, sin pasar el máximo"] },
          { label: "Qué pagas", values: ["Solo 2 servidores", "Más servidores, solo durante el pico"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: poner el mínimo en 1. Si ese único servidor o su zona fallan, tu app se cae mientras Auto Scaling crea otro. Con un mínimo de 2, repartidos en dos zonas, siempre queda uno en pie. Y pon siempre un máximo razonable.",
      },
      {
        type: "try",
        prompt: "Una app de delivery tiene poca actividad a la mañana y un pico enorme entre las 20 y las 22. Configura en palabras su grupo de Auto Scaling: ¿qué mínimo pondrías y por qué? ¿Para qué te sirve el máximo?",
        answer: "Un mínimo de 2, uno en cada zona, para resistir la falla de una zona incluso de mañana. Un máximo que alcance para el pico de la noche, pero con un tope: si algo sale mal, como un error que crea servidores sin parar, el máximo limita cuánto puedes gastar.",
      },
      {
        type: "check",
        question: "Es sábado a la tarde y Auto Scaling acaba de crear tres servidores nuevos. ¿Cómo empiezan a recibir visitas?",
        options: [
          "Tienes que cambiar la dirección de tu app para que apunte también a ellos.",
          "Se suman al balanceador y, cuando pasan los chequeos de salud, empiezan a recibir visitas.",
          "No reciben visitas hasta el lunes, cuando el balanceador se reinicia y lee la lista nueva.",
        ],
        answer: 1,
        explanation: "Por eso estos dos servicios se usan juntos: Auto Scaling crea servidores, los registra en el balanceador, y este empieza a enviarles visitas en cuanto están sanos. Los usuarios siguen usando la misma dirección.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus servidores ya resisten fallas y picos. Pero los datos de tu app, como los turnos y los clientes, necesitan un lugar seguro donde guardarse. En el próximo módulo vas a conocer las bases de datos en AWS, empezando por RDS.",
      },
    ],
    keyTakeaways: [
      "El balanceador de carga recibe todas las visitas en una sola dirección y las reparte entre servidores.",
      "Con los chequeos de salud, deja de enviar visitas a los servidores que no responden.",
      "Auto Scaling suma servidores cuando sube la demanda y los quita cuando baja, entre un mínimo y un máximo.",
      "Usa un mínimo de 2 servidores en dos zonas y pon siempre un máximo para cuidar la factura.",
    ],
  },

  // ───────────────────────────── Bases de datos ─────────────────────────────
  {
    slug: "aws-rds-bases-relacionales-gestionadas",
    title: "RDS: bases de datos sin administrarlas tú",
    summary: "Qué significa que una base de datos sea gestionada, en qué se diferencia RDS de instalarla tú en EC2 y por qué usar Multi-AZ y una subred privada.",
    skillId: "aws",
    level: "principiante",
    minutes: 8,
    module: "Bases de datos",
    objective: "decidir entre instalar una base de datos en EC2 o usar RDS, y ubicarla de forma segura dentro de tu VPC.",
    blocks: [
      {
        type: "p",
        text: "Tu app de turnos necesita guardar clientes, peluquerías y reservas, y no perder nada nunca. Podrías crear una instancia de EC2 e instalarle una base de datos. Pero entonces alguien tiene que hacer copias de seguridad todos los días, instalar actualizaciones y reaccionar si el servidor se rompe a las tres de la mañana. Ese alguien serías tú.",
      },
      {
        type: "term",
        term: "Base de datos relacional",
        definition: "un programa que guarda la información en tablas con filas y columnas, como hojas de cálculo conectadas entre sí: una tabla de clientes, otra de turnos, y cada turno apunta a su cliente.",
      },
      {
        type: "p",
        text: "Las más conocidas son PostgreSQL y MySQL, y se consultan con un lenguaje llamado SQL. No necesitas saberlo para esta lección: lo importante es quién se encarga de mantenerla funcionando.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en tener auto propio frente a usar un servicio con chofer. Con auto propio, el cambio de aceite, el seguro y las reparaciones son tu problema. Con chofer, tú solo dices a dónde vas. RDS es la base de datos con chofer: tú usas los datos y AWS se ocupa del mantenimiento.",
      },
      {
        type: "term",
        term: "Servicio gestionado",
        definition: "un servicio donde AWS hace las tareas de mantenimiento por ti: actualizar, hacer copias de seguridad y reemplazar lo que se rompe. Tú te ocupas de usarlo y configurarlo.",
      },
      { type: "h2", text: "Qué hace RDS por ti" },
      {
        type: "p",
        text: "**RDS** es el servicio de bases de datos relacionales gestionadas de AWS. Eliges el motor (por ejemplo, PostgreSQL), el tamaño y el espacio, y en unos minutos tienes la base lista para conectarte. Por debajo hay servidores, pero tú nunca entras a ellos.",
      },
      {
        type: "compare",
        caption: "Instalar la base de datos tú mismo en EC2 frente a usar RDS",
        columns: ["En EC2, la instalas tú", "RDS, gestionada"],
        rows: [
          { label: "Copias de seguridad", values: ["Las programas y revisas tú", "Automáticas, con días de retención que eliges"] },
          { label: "Actualizaciones y parches", values: ["Los instalas tú", "AWS los aplica en un horario que eliges"] },
          { label: "Si falla el servidor", values: ["Lo detectas y lo reparas tú", "Puede pasar sola a una copia en otra zona"] },
          { label: "Control total", values: ["Sí, puedes tocar todo", "Menos: algunas opciones no se pueden cambiar"] },
          { label: "Costo", values: ["Suele ser menor en la factura", "Algo mayor, pero ahorras horas de trabajo"] },
        ],
      },
      {
        type: "check",
        question: "Eres la única persona técnica en un emprendimiento chico y no quieres pasar los fines de semana cuidando servidores. ¿Qué te conviene para la base de datos?",
        options: [
          "Instalarla en EC2, porque así es más barata y aprendes más sobre cómo funciona.",
          "Usar RDS, porque las copias, las actualizaciones y las fallas las resuelve AWS.",
          "Guardar los datos en un archivo dentro del servidor web, para no tener otra pieza.",
        ],
        answer: 1,
        explanation: "En un equipo chico, tu tiempo es lo más caro. RDS cuesta algo más en la factura, pero te ahorra el trabajo de mantenimiento y el riesgo de olvidarte una copia de seguridad.",
      },
      { type: "h2", text: "Multi-AZ: una copia lista en otra zona" },
      {
        type: "p",
        text: "Ya sabes que una zona de disponibilidad puede fallar. Si tu base de datos vive en una sola zona y esa zona cae, tu app se queda sin datos. RDS tiene una opción para eso.",
      },
      {
        type: "term",
        term: "Multi-AZ",
        definition: "una opción de RDS que mantiene una copia exacta de tu base de datos en otra zona de disponibilidad. Si la principal falla, RDS pasa a la copia automáticamente en poco tiempo.",
      },
      {
        type: "p",
        text: "Ese cambio automático a la copia se llama **failover**. Tu app sigue usando la misma dirección para conectarse; RDS se encarga de que esa dirección apunte a la base que está funcionando. Multi-AZ cuesta más, porque pagas la copia, pero para datos reales vale la pena.",
      },
      { type: "h2", text: "Dónde va: en una subred privada" },
      {
        type: "p",
        text: "Tu base de datos nunca debería ser accesible desde internet. Por eso va en las subredes privadas, una en cada zona. Además, su security group acepta conexiones solo por el puerto de la base (5432 para PostgreSQL) y solo desde el security group de tus servidores web. Una regla puede usar otro security group como origen: significa «cualquier servidor que tenga ese security group».",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: marcar la base de datos como «accesible públicamente» y abrir su puerto a `0.0.0.0/0` para conectarse desde casa. Así quedan expuestos los datos de todos tus clientes. Si necesitas entrar, hazlo desde un servidor dentro de la VPC, nunca abriendo la base al mundo.",
      },
      {
        type: "try",
        prompt: "Escribe en palabras la regla de entrada del security group de tu base de datos PostgreSQL. ¿Qué puerto abres y desde dónde?",
        answer: "Entrada, puerto 5432, con origen en el security group de los servidores web (no una dirección IP ni `0.0.0.0/0`). Así, solo los servidores de tu app pueden hablar con la base, aunque Auto Scaling cree servidores nuevos con direcciones nuevas.",
      },
      {
        type: "check",
        question: "Tu base RDS tiene Multi-AZ en `sa-east-1a` y `sa-east-1b`. Se corta la luz en la zona `sa-east-1a`, donde está la principal. ¿Qué pasa?",
        options: [
          "Pierdes los datos del día, porque la copia se actualiza una vez por semana.",
          "RDS pasa a la copia de `sa-east-1b` y tu app sigue con la misma dirección de conexión.",
          "Tienes que cambiar a mano la dirección de la base de datos en tu app para que use la copia.",
        ],
        answer: 1,
        explanation: "Con Multi-AZ, la copia se mantiene al día todo el tiempo y el cambio es automático. Puede haber una breve interrupción mientras ocurre, pero no pierdes los datos ni tocas tu app.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las bases relacionales son excelentes para datos con muchas relaciones, como clientes y turnos. Pero no son la única opción. En la próxima lección vas a conocer DynamoDB, una base de datos muy distinta, y a decidir cuándo elegir cada una.",
      },
    ],
    keyTakeaways: [
      "Una base de datos relacional guarda la información en tablas con filas y columnas conectadas.",
      "RDS es gestionada: AWS hace copias, actualizaciones y reemplazos; tú usas los datos.",
      "Multi-AZ mantiene una copia en otra zona y cambia a ella sola si la principal falla.",
      "La base va en subredes privadas y solo acepta conexiones del security group de tus servidores.",
    ],
  },
  {
    slug: "aws-dynamodb-y-cuando-elegirla",
    title: "DynamoDB y cuándo elegirla",
    summary: "Cómo guarda los datos DynamoDB, por qué se diseña pensando en cómo vas a buscarlos y cómo decidir entre DynamoDB y RDS para tu proyecto.",
    skillId: "aws",
    level: "principiante",
    minutes: 8,
    module: "Bases de datos",
    objective: "elegir entre RDS y DynamoDB para un caso concreto y proponer una clave de partición simple para una tabla.",
    blocks: [
      {
        type: "p",
        text: "Imagina una tienda online en pleno evento de ofertas. Miles de personas agregan productos a su carrito a la vez. Cada vez que alguien abre el carrito, la app necesita una sola cosa: «dame el carrito de esta persona», y lo necesita al instante.",
      },
      {
        type: "p",
        text: "Para eso no hacen falta tablas conectadas ni consultas complicadas. Hace falta buscar algo por su identificador y traerlo rapidísimo, sin importar cuánta gente esté comprando. Ese es el terreno de **DynamoDB**.",
      },
      {
        type: "term",
        term: "DynamoDB",
        definition: "una base de datos de AWS que guarda cada dato junto a una clave para encontrarlo. Responde muy rápido aunque tenga muchísimos datos, y no tienes que elegir ni cuidar servidores.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los casilleros de un gimnasio. Cada casillero tiene un número y adentro hay lo que sea: una mochila, unas zapatillas. Si sabes el número, lo abres al instante. Lo que no puedes hacer rápido es preguntar «¿qué casilleros tienen zapatillas rojas?»: tendrías que abrirlos todos.",
      },
      { type: "h2", text: "Clave y valor" },
      {
        type: "term",
        term: "Clave-valor",
        definition: "una forma de guardar datos donde cada elemento tiene una clave única (el número del casillero) y un valor (lo que hay adentro), que puede tener varios campos.",
      },
      {
        type: "p",
        text: "En DynamoDB, cada elemento de una tabla se llama **ítem**. Un ítem del carrito podría tener estos campos: el identificador de la persona, la lista de productos y la fecha de la última modificación. No todos los ítems necesitan tener los mismos campos.",
      },
      {
        type: "code",
        lang: "json",
        code: '{\n  "usuarioId": "u-1842",\n  "productos": ["zapatillas-42", "medias-pack-3"],\n  "actualizado": "2026-11-28T20:15:00Z"\n}',
        caption: "Un ítem de la tabla Carritos. `usuarioId` es la clave para encontrarlo.",
      },
      {
        type: "check",
        question: "En la tabla Carritos, la app pide: «dame el carrito de `u-1842`». ¿Por qué DynamoDB lo responde tan rápido?",
        options: [
          "Porque revisa todos los carritos muy rápido, uno por uno.",
          "Porque va directo al ítem usando su clave, como abrir un casillero por su número.",
          "Porque guarda una copia de cada carrito en el celular del usuario y la lee desde ahí.",
        ],
        answer: 1,
        explanation: "La clave le dice a DynamoDB exactamente dónde está el ítem. No necesita revisar los demás, por eso tarda lo mismo con mil carritos o con millones.",
      },
      { type: "h2", text: "Primero piensa cómo vas a buscar" },
      {
        type: "p",
        text: "Con una base relacional, primero ordenas los datos en tablas y después inventas cualquier consulta. Con DynamoDB es al revés: primero piensas qué preguntas va a hacer tu app y después eliges la clave para que esas preguntas sean rápidas.",
      },
      {
        type: "term",
        term: "Patrón de acceso",
        definition: "una pregunta concreta que tu app le hace a la base una y otra vez, como «dame el carrito de este usuario» o «dame la sesión con este código».",
      },
      {
        type: "term",
        term: "Clave de partición",
        definition: "el campo que DynamoDB usa para encontrar cada ítem, como el número del casillero. Lo eliges al crear la tabla y conviene que sea justo el dato por el que vas a buscar.",
      },
      {
        type: "try",
        prompt: "Tu app guarda las sesiones de los usuarios: cada vez que alguien abre una página, la app busca su sesión por el código guardado en el navegador. ¿Qué campo elegirías como clave de partición de la tabla Sesiones?",
        answer: "El código de la sesión. El patrón de acceso es «dame la sesión con este código», así que esa debe ser la clave. Si eligieras el nombre del usuario, no podrías encontrar la sesión de forma directa a partir del código.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: crear la tabla sin pensar en las búsquedas y después necesitar preguntas como «todos los pedidos de mayo de más de cierto monto». DynamoDB puede hacerlo revisando la tabla entera, pero es lento y caro. Si tu app vive de ese tipo de preguntas, probablemente te convenga RDS.",
      },
      { type: "h2", text: "¿RDS o DynamoDB?" },
      {
        type: "compare",
        caption: "Cómo decidir entre RDS y DynamoDB",
        columns: ["RDS (relacional)", "DynamoDB"],
        rows: [
          { label: "Forma de los datos", values: ["Tablas conectadas: clientes, turnos, pagos", "Ítems sueltos buscados por su clave"] },
          { label: "Preguntas", values: ["Cualquiera, incluso nuevas e inesperadas", "Las que planeaste al elegir la clave"] },
          { label: "Mucho tráfico de golpe", values: ["Hay que elegir bien el tamaño", "Lo absorbe sin que elijas servidores"] },
          { label: "Ejemplos típicos", values: ["Reservas, facturación, inventario", "Carritos, sesiones, preferencias"] },
        ],
      },
      {
        type: "p",
        text: "Una regla práctica: si tus datos tienen muchas relaciones y vas a necesitar preguntas variadas, elige RDS. Si sabes exactamente cómo vas a buscar y necesitas velocidad con mucho tráfico, elige DynamoDB. Muchas apps usan las dos, cada una para lo suyo.",
      },
      {
        type: "check",
        question: "Un banco digital necesita guardar cuentas, movimientos y transferencias entre cuentas, y su equipo de análisis quiere hacer reportes nuevos cada mes. ¿Qué elegirías como base principal?",
        options: [
          "DynamoDB, porque es la más rápida y escala sola cuando crecen los movimientos.",
          "RDS, porque los datos están muy relacionados y las preguntas cambian seguido.",
          "Ninguna: los bancos solo pueden usar servidores propios por regulación.",
        ],
        answer: 1,
        explanation: "Cuentas, movimientos y transferencias se conectan entre sí, y los reportes nuevos son preguntas que nadie planeó. Ese es el terreno de una base relacional. DynamoDB es rápida, pero solo para las búsquedas que diseñaste de antemano.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "DynamoDB tiene algo que vas a ver mucho en el próximo módulo: no administras servidores. En la próxima lección vas a llevar esa idea a tu propio código con Lambda.",
      },
    ],
    keyTakeaways: [
      "DynamoDB guarda ítems junto a una clave y los encuentra muy rápido, sin que cuides servidores.",
      "Se diseña al revés que una relacional: primero los patrones de acceso, después la clave.",
      "La clave de partición debe ser el dato por el que tu app busca, como el usuario o el código de sesión.",
      "Datos muy relacionados y preguntas variadas: RDS. Búsquedas conocidas con mucho tráfico: DynamoDB.",
    ],
  },

  // ───────────────────────────── Serverless y contenedores ─────────────────────────────
  {
    slug: "aws-lambda-codigo-sin-servidores",
    title: "Lambda: tu código sin administrar servidores",
    summary: "Ejecuta tu código solo cuando pasa algo, sin servidores que cuidar: qué es serverless, cómo funciona Lambda, cuánto se paga y cuándo no conviene.",
    skillId: "aws",
    level: "principiante",
    minutes: 8,
    module: "Serverless y contenedores",
    objective: "leer una función Lambda corta, explicar qué evento la activa y decidir si Lambda conviene para un caso concreto.",
    blocks: [
      {
        type: "p",
        text: "Tu app de turnos deja que cada peluquería suba la foto de su local. Las fotos llegan pesadas, y quieres crear una versión chica para mostrar en el listado. Esto pasa unas pocas veces por día. ¿Vale la pena tener un servidor encendido las 24 horas solo para eso?",
      },
      {
        type: "p",
        text: "Pagarías un servidor casi siempre ocioso y, encima, tendrías que actualizarlo y vigilarlo. Lo ideal sería decir: «cuando llegue una foto nueva, ejecuta este código», y no pensar en nada más.",
      },
      {
        type: "term",
        term: "Serverless",
        definition: "«sin servidores», aunque los servidores existen: los maneja AWS. Tú solo subes tu código y AWS lo ejecuta cuando hace falta, en la cantidad de máquinas que haga falta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en llamar un taxi en lugar de tener auto. No pagas cochera, seguro ni mantenimiento: pides el viaje cuando lo necesitas y pagas ese viaje. El auto existe, pero no es tu problema. La analogía tiene un límite: un taxi sirve para trayectos, no para quedarte en él todo el día.",
      },
      { type: "h2", text: "Cómo funciona Lambda" },
      {
        type: "p",
        text: "**Lambda** es el servicio serverless de AWS para ejecutar código. Escribes una función, eliges el lenguaje (por ejemplo, Python o Node.js) y le dices qué debe activarla. Cuando eso ocurre, AWS prepara una máquina, ejecuta tu función y listo.",
      },
      {
        type: "term",
        term: "Evento",
        definition: "algo que pasa y activa tu función: un archivo nuevo en un bucket de S3, un pedido desde una app, un horario («todos los días a las 8»). Llega a tu código con los datos de lo que ocurrió.",
      },
      {
        type: "diagram",
        caption: "Nadie enciende un servidor: la foto nueva en S3 es el evento que hace que Lambda ejecute tu código.",
        layout: "flow",
        nodes: [
          { label: "Foto nueva en S3", sub: "el evento" },
          { label: "Lambda ejecuta tu función", sub: "solo durante unos segundos", highlight: true },
          { label: "Versión chica guardada", sub: "en otro bucket de S3" },
        ],
      },
      {
        type: "check",
        question: "Tu función Lambda se activa cuando llega una foto nueva. Un martes nadie sube fotos. ¿Cuánto pagas por ejecuciones ese día?",
        options: [
          "Lo mismo que cualquier otro día, porque la función está siempre encendida.",
          "Nada por ejecuciones: si no hay eventos, la función no se ejecuta y no se cobra.",
          "El precio de una instancia de EC2 chica, que es lo que Lambda reserva para tu función.",
        ],
        answer: 1,
        explanation: "Con Lambda pagas por cada ejecución y por cuánto dura, no por tener algo encendido. Sin eventos, no hay ejecuciones que pagar.",
      },
      { type: "h2", text: "Una función por dentro" },
      {
        type: "p",
        text: "Toda función Lambda tiene un punto de entrada: la parte del código que AWS llama cada vez que llega un evento. Mira este ejemplo en Python, que recibe un nombre y devuelve un saludo.",
      },
      {
        type: "term",
        term: "Handler",
        definition: "la función de tu código que Lambda ejecuta cuando llega un evento. Recibe los datos del evento y devuelve una respuesta.",
      },
      {
        type: "code",
        lang: "python",
        code: 'def lambda_handler(event, context):\n    # event trae los datos de lo que ocurrió\n    nombre = event.get("nombre", "visitante")\n    # armamos el saludo con ese nombre\n    saludo = f"Hola, {nombre}"\n    # lo que devuelves es la respuesta de la función\n    return {"mensaje": saludo}',
        caption: "Un handler mínimo en Python.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "`def lambda_handler(event, context):` define el handler. `event` trae los datos del evento; `context` trae información de la ejecución, que aquí no usamos.",
          "`event.get(\"nombre\", \"visitante\")` busca el campo `nombre` en el evento. Si no viene, usa «visitante».",
          "`f\"Hola, {nombre}\"` arma un texto metiendo el nombre adentro.",
          "`return` entrega la respuesta. Con el evento `{\"nombre\": \"Ana\"}`, la función devuelve `{\"mensaje\": \"Hola, Ana\"}`.",
        ],
      },
      {
        type: "try",
        prompt: "Si la función recibe el evento `{\"ciudad\": \"Lima\"}`, sin el campo `nombre`, ¿qué devuelve? ¿Qué línea cambiarías para que salude por ciudad?",
        answer: "Devuelve `{\"mensaje\": \"Hola, visitante\"}`, porque `nombre` no viene y se usa el valor por defecto. Para saludar por ciudad, cambia la tercera línea por algo como `nombre = event.get(\"ciudad\", \"visitante\")`.",
      },
      { type: "h2", text: "Cuánto cuesta y cuándo no usarla" },
      {
        type: "p",
        text: "Lambda cobra por la cantidad de ejecuciones y por cuánto tiempo dura cada una, según la memoria que le asignes. Para tareas cortas y esporádicas suele ser muy barata, y AWS suele incluir cierto uso gratuito cada mes. Revisa las cifras en la página oficial de precios.",
      },
      {
        type: "list",
        items: [
          "**Tareas largas:** cada ejecución tiene un tiempo máximo de unos pocos minutos. Procesar un video de dos horas no entra.",
          "**Tráfico alto y constante:** si tu código trabaja sin parar todo el día, un servidor siempre encendido puede salir más barato.",
          "**Respuestas siempre instantáneas:** la primera ejecución después de un rato sin uso puede tardar un poco más.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: una función que se activa cuando llega un archivo a un bucket y guarda su resultado en el mismo bucket. Cada resultado nuevo vuelve a activar la función, que crea otro, y otro más: un bucle que puede generar una factura enorme. Guarda los resultados en otro bucket.",
      },
      {
        type: "check",
        question: "¿Para cuál de estas tareas Lambda es una buena opción?",
        options: [
          "Convertir a otro formato una película de tres horas en una sola ejecución.",
          "Mandar un correo de bienvenida cada vez que alguien se registra en tu app.",
          "Un programa que procesa datos sin parar, las 24 horas, con mucha carga.",
        ],
        answer: 1,
        explanation: "El correo de bienvenida es corto y ocurre por un evento (un registro nuevo): justo lo que Lambda hace bien. La película excede el tiempo máximo, y el trabajo continuo suele ser más barato en un servidor.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta ahora tu función se activa con archivos en S3. Pero ¿cómo hace una app en el celular para llamarla por internet? En la próxima lección vas a crear tu primera API con API Gateway.",
      },
    ],
    keyTakeaways: [
      "Serverless significa que los servidores existen, pero los administra AWS, no tú.",
      "Lambda ejecuta tu handler cada vez que ocurre un evento, como un archivo nuevo en S3.",
      "Pagas por ejecución y duración: sin eventos, no pagas ejecuciones.",
      "No conviene para tareas largas ni para trabajo pesado y continuo todo el día.",
    ],
  },
  {
    slug: "aws-api-gateway-tu-primera-api",
    title: "API Gateway: tu primera API",
    summary: "Qué es una API, cómo API Gateway recibe pedidos y se los pasa a Lambda, y cómo proteger tu API con autenticación y límites de pedidos.",
    skillId: "aws",
    level: "principiante",
    minutes: 8,
    module: "Serverless y contenedores",
    objective: "explicar el recorrido de un pedido a través de API Gateway, Lambda y DynamoDB, y nombrar dos formas de proteger una API.",
    blocks: [
      {
        type: "p",
        text: "Quieres lanzar la app de turnos también para celular. La app tiene que pedir los turnos libres de una peluquería y reservar uno. Pero la app no puede entrar directamente a tu base de datos: sería como darle a cualquiera la llave de tu depósito. Necesitas un intermediario que reciba pedidos ordenados y los responda.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un mesero. No entras a la cocina: miras el menú, le haces tu pedido y él te trae el plato. La cocina puede cambiar de cocinero sin que te enteres. Una API es ese mesero: tu app pide algo de una lista de opciones y recibe una respuesta, sin ver cómo se prepara.",
      },
      {
        type: "term",
        term: "API",
        definition: "una lista de pedidos que un programa acepta de otros programas, con reglas claras sobre qué enviar y qué vas a recibir. Es el «menú» de tu sistema.",
      },
      { type: "h2", text: "Los pedidos de una API" },
      {
        type: "p",
        text: "Cada opción del menú tiene una dirección y una acción. La acción `GET` significa «quiero leer algo» y `POST` significa «quiero enviar algo nuevo». Así, `GET /turnos` podría devolver los turnos libres y `POST /reservas` podría crear una reserva.",
      },
      {
        type: "term",
        term: "Endpoint",
        definition: "cada opción del menú de una API: una acción más una dirección, como `GET /turnos`. Tu app llama a un endpoint y recibe una respuesta.",
      },
      {
        type: "check",
        question: "Tu app del celular quiere reservar un turno para el sábado a las 10. ¿Qué endpoint tiene más sentido?",
        options: [
          "`GET /turnos`, porque los turnos se leen.",
          "`POST /reservas`, porque se está enviando algo nuevo para guardar.",
          "Ninguno: la app debería escribir directamente en la base de datos.",
        ],
        answer: 1,
        explanation: "Reservar es enviar información nueva, así que corresponde un `POST`. `GET /turnos` sirve para ver qué hay libre antes de reservar. Y la app nunca debería tocar la base directamente: para eso está la API.",
      },
      { type: "h2", text: "API Gateway: la puerta de entrada" },
      {
        type: "term",
        term: "API Gateway",
        definition: "el servicio de AWS que recibe los pedidos a tu API desde internet, revisa que estén permitidos y se los pasa al código que los resuelve, como una función Lambda.",
      },
      {
        type: "p",
        text: "En API Gateway defines tus endpoints y, para cada uno, qué función Lambda lo atiende. Cuando llega un pedido, API Gateway se lo entrega a Lambda como evento. La función hace su trabajo, por ejemplo leer o guardar en DynamoDB, y devuelve el resultado, que vuelve a la app.",
      },
      {
        type: "diagram",
        caption: "El recorrido de una reserva: API Gateway recibe el pedido, Lambda lo resuelve guardando en DynamoDB y la respuesta vuelve a la app.",
        layout: "flow",
        nodes: [
          { label: "App en el celular", sub: "POST /reservas" },
          { label: "API Gateway", sub: "recibe y revisa el pedido", highlight: true },
          { label: "Lambda", sub: "valida y arma la reserva" },
          { label: "DynamoDB", sub: "guarda la reserva" },
          { label: "Respuesta", sub: "«Reserva confirmada»" },
        ],
      },
      {
        type: "p",
        text: "Fíjate que en todo el recorrido no hay ningún servidor tuyo encendido. Si a las tres de la mañana nadie usa la app, no se ejecuta nada. Si el sábado llegan miles de pedidos, API Gateway y Lambda crecen solos.",
      },
      {
        type: "try",
        prompt: "Describe con tus palabras qué pasa, paso por paso, cuando alguien abre la app y ve los turnos libres de su peluquería. Usa el endpoint `GET /turnos`.",
        answer: "1) La app envía `GET /turnos` a la dirección de tu API. 2) API Gateway recibe el pedido, revisa que esté permitido y activa la función Lambda de ese endpoint. 3) Lambda busca en DynamoDB los turnos de esa peluquería. 4) Lambda devuelve la lista, API Gateway se la entrega a la app y la app la muestra.",
      },
      { type: "h2", text: "Proteger tu API" },
      {
        type: "p",
        text: "Tu API está en internet, así que cualquiera puede intentar llamarla. API Gateway te ayuda con dos protecciones, y conviene activarlas desde el primer día:",
      },
      {
        type: "list",
        items: [
          "**Autenticación:** API Gateway puede exigir que cada pedido traiga una credencial válida, como la sesión del usuario, y rechazar los que no la tengan antes de despertar a Lambda.",
          "**Límite de pedidos:** puedes fijar cuántos pedidos por segundo aceptas. Los que pasan ese límite se rechazan con un aviso.",
        ],
      },
      {
        type: "term",
        term: "Throttling",
        definition: "limitar la cantidad de pedidos que acepta tu API en un período. Protege a tu sistema de que alguien lo sature, por error o a propósito, y protege tu factura.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: dejar un endpoint como `POST /reservas` sin autenticación «porque la app es chica». Cualquiera que descubra la dirección puede llenar tu agenda de reservas falsas, y cada pedido ejecuta tu función y suma en la factura.",
      },
      {
        type: "check",
        question: "Un programa automático empieza a enviar miles de pedidos por segundo a tu `GET /turnos`. ¿Qué protección de API Gateway lo frena primero?",
        options: [
          "El security group de tu base de datos, que bloquea las IPs con demasiados pedidos.",
          "El throttling: los pedidos que superan el límite se rechazan antes de llegar a Lambda.",
          "Multi-AZ, porque reparte los pedidos en dos zonas y ninguna llega a saturarse.",
        ],
        answer: 1,
        explanation: "El throttling limita cuántos pedidos aceptas por segundo y rechaza el resto en la puerta. Así no se ejecuta tu función por cada pedido abusivo y tu factura no se dispara.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu API responde en el momento. Pero algunas tareas no necesitan respuesta inmediata, como enviar el correo de confirmación de una reserva. En la próxima lección vas a ver cómo las colas y los eventos te ayudan a hacer el trabajo pesado en segundo plano.",
      },
    ],
    keyTakeaways: [
      "Una API es el menú de pedidos que tu sistema acepta; cada opción es un endpoint, como `GET /turnos`.",
      "API Gateway recibe los pedidos desde internet y se los pasa a Lambda, que puede leer o guardar en DynamoDB.",
      "Con API Gateway y Lambda no tienes servidores encendidos: pagas por pedido y crece solo.",
      "Protege tu API con autenticación y con throttling desde el primer día.",
    ],
  },
];

export default lessons;
