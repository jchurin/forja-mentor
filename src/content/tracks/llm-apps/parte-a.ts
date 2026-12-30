import type { Lesson } from "../../types";

/** LLMs en aplicaciones — parte A: cómo funciona un modelo y tu primera integración. */
const lessons: Lesson[] = [
  {
    slug: "llm-apps-que-es-un-modelo-de-lenguaje",
    title: "Qué es un modelo de lenguaje (y cómo escribe)",
    summary: "Qué hace por dentro un modelo de lenguaje: predice el siguiente fragmento de texto, uno por vez, y así arma respuestas completas.",
    skillId: "llm-apps",
    level: "principiante",
    minutes: 7,
    module: "Cómo funciona un modelo de lenguaje",
    objective: "explicar con tus palabras cómo un modelo de lenguaje genera una respuesta y qué consecuencias tiene eso para tu app.",
    blocks: [
      {
        type: "p",
        text: "Tu jefa te pide agregar a la tienda online un botón que resuma las reseñas de cada producto. Alguien propone «usar IA». Antes de escribir una línea de código, conviene entender qué es exactamente eso que vas a llamar, porque explica casi todo lo que te va a pasar después: aciertos, errores raros y costos.",
      },
      {
        type: "term",
        term: "Modelo de lenguaje (LLM)",
        definition: "un programa entrenado con enormes cantidades de texto que, dado un texto de entrada, calcula cuál es la continuación más probable. LLM viene del inglés «large language model».",
      },
      { type: "h2", text: "Una idea simple: adivinar lo que sigue" },
      {
        type: "p",
        text: "Un modelo de lenguaje hace una sola cosa: mira un texto y estima qué fragmento viene a continuación. Elige uno, lo agrega al final y vuelve a empezar con el texto un poco más largo. Repite eso cientos de veces y el resultado es un párrafo, un resumen o un programa.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en el autocompletado del teclado de tu celular, pero muchísimo más entrenado. El del celular sugiere la próxima palabra de un mensaje; un LLM hace lo mismo con tanta práctica que puede continuar una carta, una receta o una función en TypeScript. Donde la analogía se rompe: el LLM tiene en cuenta todo el texto anterior, no solo las últimas palabras.",
      },
      {
        type: "diagram",
        caption: "El modelo genera de a un fragmento: cada uno se agrega al texto y vuelve a entrar como entrada del paso siguiente.",
        layout: "flow",
        nodes: [
          { label: "Tu texto", sub: "«Resume estas reseñas:…»" },
          { label: "Modelo", sub: "calcula probabilidades", highlight: true },
          { label: "Elige un fragmento", sub: "«Los»" },
          { label: "Lo agrega y repite", sub: "«Los clientes…»" },
        ],
      },
      {
        type: "check",
        question: "Tu compañero dice: «el modelo busca la respuesta en una base de datos y te la devuelve». ¿Qué le contestarías?",
        options: [
          "Tiene razón: el modelo consulta internet en cada pedido y copia la mejor respuesta que encuentra.",
          "No es así: el modelo genera el texto fragmento a fragmento con lo que aprendió al entrenarse.",
          "Tiene razón a medias: busca en una base de datos interna y luego resume lo que encontró.",
        ],
        answer: 1,
        explanation: "Por defecto, el modelo no consulta nada: genera texto con lo que aprendió durante el entrenamiento. Conectarlo con datos o búsquedas es algo que agregas tú (lo verás en la lección de herramientas y en la ruta de RAG, que enseña a responder con tus propios documentos).",
      },
      { type: "h2", text: "Entrenamiento: dónde aprendió lo que sabe" },
      {
        type: "p",
        text: "Para llegar a predecir bien, el modelo se entrenó leyendo una cantidad gigantesca de texto: libros, sitios web, código. Después, los proveedores lo ajustan para que siga instrucciones y converse de forma útil y segura. Ese proceso cuesta muchísimo y lo hacen pocas empresas; tú vas a usar modelos ya entrenados.",
      },
      {
        type: "term",
        term: "Fecha de corte",
        definition: "el momento hasta el cual llegan los datos con los que se entrenó un modelo. De lo que pasó después no sabe nada, salvo que tú se lo cuentes en el texto que le envías.",
      },
      {
        type: "list",
        items: [
          "**No piensa como una persona:** produce el texto que estadísticamente encaja mejor.",
          "**No se actualiza solo:** no aprende de tus conversaciones mientras lo usas.",
          "**No tiene memoria entre llamadas:** cada pedido empieza de cero (lo verás en detalle más adelante).",
        ],
      },
      {
        type: "try",
        prompt: "El resumidor de reseñas tiene que mencionar un producto que se lanzó la semana pasada. ¿El modelo lo conoce? ¿Qué harías para que el resumen sea correcto?",
        answer: "Casi seguro no lo conoce: es posterior a su fecha de corte. Pero no hace falta que lo conozca: le envías las reseñas en el mismo pedido y le pides que resuma solo ese texto. El modelo trabaja muy bien con información que le das en el momento.",
      },
      { type: "h2", text: "Lo que esto significa para tu app" },
      {
        type: "p",
        text: "Como cada respuesta se arma eligiendo fragmentos probables, la misma pregunta puede dar respuestas distintas, y una respuesta puede sonar segura y estar mal. No es un defecto que se arregla con una actualización: es parte de cómo funciona. Tu código tiene que estar preparado para ambas cosas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico al empezar: tratar al modelo como una función normal que siempre devuelve lo mismo y siempre acierta. Diseña desde el primer día para respuestas variables y verificables.",
      },
      {
        type: "check",
        question: "Ejecutas dos veces el resumidor sobre las mismas reseñas y obtienes dos textos con distinta redacción. ¿Qué indica?",
        options: [
          "Que hay un bug en tu código, porque la misma entrada siempre debería dar el mismo texto.",
          "Que el modelo está roto o saturado y conviene cambiar de proveedor cuanto antes.",
          "Que es normal: el modelo elige fragmentos probables y puede tomar caminos distintos.",
        ],
        answer: 2,
        explanation: "La variación es esperable en un sistema que elige entre continuaciones probables. Más adelante verás cómo reducirla con la temperatura y cómo pedir formatos fijos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hablamos de «fragmentos» de texto. Tienen nombre propio, se cuentan, se pagan y tienen un límite. En la próxima lección vas a ver qué son los tokens y la ventana de contexto.",
      },
    ],
    keyTakeaways: [
      "Un LLM genera texto prediciendo el siguiente fragmento, uno por vez, a partir de todo lo anterior.",
      "Sabe lo que aprendió al entrenarse, hasta su fecha de corte; lo nuevo se lo das en el pedido.",
      "No tiene memoria entre llamadas ni aprende de tus conversaciones.",
      "Sus respuestas varían y pueden sonar seguras estando mal: diseña tu app para eso.",
    ],
  },
  {
    slug: "llm-apps-tokens-y-ventana-de-contexto",
    title: "Tokens y ventana de contexto",
    summary: "Qué es un token, cómo estimar cuántos usa un texto y qué pasa cuando una conversación no entra en la ventana de contexto del modelo.",
    skillId: "llm-apps",
    level: "principiante",
    minutes: 7,
    module: "Cómo funciona un modelo de lenguaje",
    objective: "estimar cuántos tokens usa un texto y decidir qué hacer cuando la información no entra en la ventana de contexto.",
    blocks: [
      {
        type: "p",
        text: "Tu resumidor funciona con un producto de 20 reseñas. Lo pruebas con el más vendido, que tiene 8.000, y la API responde con un error. Nada cambió en tu código: cambió el tamaño del texto. Para entender por qué, necesitas dos ideas: tokens y ventana de contexto.",
      },
      {
        type: "term",
        term: "Token",
        definition: "el fragmento de texto con el que trabaja el modelo. Puede ser una palabra corta, un pedazo de palabra, un signo o un espacio. Los modelos leen, escriben y cobran en tokens.",
      },
      { type: "h2", text: "Cómo se corta un texto en tokens" },
      {
        type: "p",
        text: "Antes de entrar al modelo, el texto pasa por un **tokenizador**, que lo divide en tokens y les asigna un número. Las palabras frecuentes suelen ser un solo token; las raras o largas se parten en varios. Cada modelo tiene su propio tokenizador, así que el mismo texto puede dar cantidades distintas según el proveedor.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en piezas de un juego de construcción. Las piezas comunes vienen armadas («casa»), y las palabras raras se arman con varias piezas chicas («des-ped-ida»). El modelo solo ve piezas, nunca letras sueltas: por eso a veces se equivoca al contar letras de una palabra.",
      },
      {
        type: "p",
        text: "Para estimar sin el tokenizador real, una regla práctica es que en inglés un token equivale a unos cuatro caracteres. En español suele hacer falta algo más de tokens para el mismo texto. Es una estimación para planificar: el número exacto lo devuelve la API en cada respuesta.",
      },
      {
        type: "check",
        question: "Estimas el costo de tu función contando palabras. Al lanzarla, la cantidad de tokens facturados es mayor de lo que calculaste. ¿Cuál es la explicación más probable?",
        options: [
          "Que el proveedor cobra de más por error, y conviene reclamar la diferencia con tu propio conteo.",
          "Que un token no es una palabra: muchas palabras se parten en varios tokens, y cuentan signos y espacios.",
          "Que los tokens solo se cuentan en la respuesta, y las respuestas salieron más largas de lo previsto.",
        ],
        answer: 1,
        explanation: "Tokens y palabras no son lo mismo. Además, se cuentan tanto los tokens que envías como los que el modelo genera. Usa el conteo que devuelve la API como fuente de verdad.",
      },
      { type: "h2", text: "La ventana de contexto: el límite de lo que cabe" },
      {
        type: "term",
        term: "Ventana de contexto",
        definition: "la cantidad máxima de tokens que el modelo puede considerar en un pedido, sumando lo que envías y lo que genera. Lo que no entra, no existe para el modelo.",
      },
      {
        type: "p",
        text: "Las ventanas de los modelos actuales son grandes y varían mucho entre modelos; el número exacto está en la documentación de cada proveedor. Pero «grande» no significa «infinito», y llenarla tiene consecuencias aunque quepa todo.",
      },
      {
        type: "compare",
        caption: "Qué pasa según cuánto envías",
        columns: ["Contexto justo", "Contexto lleno"],
        rows: [
          { label: "Costo", values: ["Pagas solo lo necesario", "Pagas todos los tokens, aunque no aporten"] },
          { label: "Velocidad", values: ["Responde antes", "Tarda más en procesar la entrada"] },
          { label: "Calidad", values: ["El modelo se enfoca en lo importante", "Puede pasar por alto detalles en medio de tanto texto"] },
        ],
      },
      {
        type: "try",
        prompt: "Tus 8.000 reseñas no entran en un solo pedido. Propón dos maneras de resolverlo sin cambiar de modelo.",
        answer: "Algunas opciones: 1) Resumir por partes: divides las reseñas en grupos, resumes cada grupo y luego resumes los resúmenes. 2) Seleccionar: envías una muestra representativa o las reseñas más recientes y útiles. 3) Preprocesar con código: contar estrellas o temas frecuentes sin el modelo y enviarle solo eso. Buscar automáticamente los fragmentos más relevantes para cada pregunta se llama RAG y tiene su propia ruta en Forja.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El límite incluye la respuesta. Si llenas la ventana con la entrada, al modelo no le queda espacio para contestar, y la respuesta sale cortada o la API rechaza el pedido.",
      },
      {
        type: "check",
        question: "Un chat de soporte anda bien los primeros minutos, pero en conversaciones muy largas empieza a fallar. ¿Por qué?",
        options: [
          "Porque el historial crece en cada turno y en algún momento ya no entra en la ventana de contexto.",
          "Porque el modelo se cansa después de muchas respuestas y empieza a contestar con menos cuidado.",
          "Porque la API limita la cantidad de preguntas por usuario y empieza a cortar las conversaciones largas.",
          "Porque el modelo borra su memoria cada diez mensajes y pierde lo que se habló antes.",
        ],
        answer: 0,
        explanation: "Como verás pronto, en cada turno reenvías todo el historial. Si no lo recortas o resumes, termina superando la ventana. El modelo no se cansa: solo tiene un límite de tokens por pedido.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes que el modelo trabaja con tokens probables. Eso explica uno de sus problemas más famosos: responder con total seguridad algo que no es cierto. Lo vemos en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "El modelo trabaja con tokens: fragmentos de texto que no coinciden exactamente con palabras.",
      "Pagas por los tokens que envías y por los que genera; la API te devuelve el conteo real.",
      "La ventana de contexto limita entrada más salida; lo que no entra no existe para el modelo.",
      "Enviar menos y mejor suele dar respuestas más baratas, rápidas y precisas.",
    ],
  },
  {
    slug: "llm-apps-por-que-alucina",
    title: "Por qué un modelo inventa cosas",
    summary: "Qué es una alucinación, por qué aparece en un sistema que predice texto probable y qué puedes hacer en tu app para reducirla y detectarla.",
    skillId: "llm-apps",
    level: "principiante",
    minutes: 7,
    module: "Cómo funciona un modelo de lenguaje",
    objective: "reconocer en qué tareas es probable que un modelo invente datos y aplicar medidas concretas para reducir el riesgo.",
    blocks: [
      {
        type: "p",
        text: "Un banco prueba un asistente que responde dudas de clientes. Alguien pregunta por la comisión de una tarjeta y el asistente responde con un porcentaje preciso, bien redactado y falso. Nadie programó ese número: el modelo lo generó. Entender por qué pasa te ayuda a decidir dónde usar IA y dónde no.",
      },
      {
        type: "term",
        term: "Alucinación",
        definition: "una respuesta del modelo que suena convincente pero es falsa o no está respaldada por la información que tenía: datos, citas, nombres o funciones de código que no existen.",
      },
      { type: "h2", text: "Probable no es lo mismo que verdadero" },
      {
        type: "p",
        text: "Recuerda que el modelo elige la continuación más probable. Después de «la comisión de la tarjeta es del», lo más probable es un número con forma de porcentaje. El modelo no tiene un mecanismo interno que diga «no sé este dato, mejor me detengo», salvo que lo hayan entrenado para eso, y aun así no es perfecto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un estudiante que estudió muchísimo pero no puede consultar apuntes en el examen. Si le preguntas algo que no sabe, en vez de dejar en blanco escribe la respuesta que «suena» correcta. A veces acierta. Darle los apuntes (el contexto) reduce mucho el problema, aunque no lo elimina.",
      },
      {
        type: "list",
        items: [
          "**Datos muy específicos:** cifras, fechas, precios, citas textuales.",
          "**Temas poco frecuentes** o posteriores a su fecha de corte.",
          "**Preguntas sobre tu negocio** que no le diste en el pedido.",
          "**Referencias exactas:** enlaces, nombres de funciones de una librería poco conocida.",
        ],
      },
      {
        type: "check",
        question: "¿En cuál de estas tareas es más probable una alucinación?",
        options: [
          "Reescribir en tono amable un mensaje que le envías, sin cambiar nada de lo que dice.",
          "Clasificar una reseña que le envías como positiva o negativa según su contenido.",
          "Decir el horario de atención de tu sucursal de Rosario sin darle esa información.",
        ],
        answer: 2,
        explanation: "En las dos primeras, todo lo necesario está en el pedido. En la tercera, el modelo no tiene el dato y va a generar un horario «probable». Lo que el modelo transforma es más confiable que lo que tiene que recordar.",
      },
      { type: "h2", text: "Cómo reducirlas en tu app" },
      {
        type: "p",
        text: "No hay una configuración que elimine las alucinaciones, pero sí un conjunto de prácticas que las vuelven raras y detectables. La más importante es cambiar la tarea: en vez de pedirle al modelo que **recuerde**, pídele que **trabaje sobre datos que tú le das**.",
      },
      {
        type: "compare",
        caption: "Misma necesidad, dos diseños",
        columns: ["Diseño frágil", "Diseño robusto"],
        rows: [
          { label: "Datos", values: ["«¿Cuál es la comisión de la tarjeta Oro?»", "Le envías la tabla oficial de comisiones"] },
          { label: "Instrucción", values: ["Responde siempre", "Si el dato no está en la tabla, di que no lo sabes"] },
          { label: "Verificación", values: ["Se muestra tal cual", "El código comprueba que el número aparece en la tabla"] },
          { label: "Para el usuario", values: ["Respuesta sin fuente", "Respuesta con la fuente a la vista"] },
        ],
      },
      {
        type: "try",
        prompt: "Escribe en una frase la instrucción que le agregarías al asistente del banco para reducir respuestas inventadas.",
        answer: "Por ejemplo: «Responde solo con la información de las tablas que te envío. Si la respuesta no está ahí, di que no tienes ese dato y ofrece derivar a un asesor». Ayuda, pero no alcanza sola: también conviene verificar con código y mostrar la fuente.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En temas de dinero, salud o leyes, una respuesta inventada puede causar daño real. Ahí el modelo nunca debería ser la única fuente: usa datos oficiales, verificación automática y, si hace falta, una persona que revise.",
      },
      {
        type: "check",
        question: "Tu asistente de código sugiere usar `fecha.formatearBonito()` de una librería, y esa función no existe. ¿Qué medida atrapa este error antes de que llegue a producción?",
        options: [
          "Pedirle al modelo en el prompt que esté más seguro antes de sugerir funciones.",
          "Compilar y correr los tests: el código inventado falla al ejecutarse.",
          "Subir la temperatura para que pruebe otras opciones y elija la más probable.",
        ],
        answer: 1,
        explanation: "La verificación externa es la defensa más fuerte. Con código, el compilador y los tests detectan funciones inventadas. Pedirle al modelo «más seguridad» no le da información que no tiene.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Mencionamos la temperatura de pasada. Es uno de los parámetros con los que controlas cuánto «se arriesga» el modelo al elegir cada token. Lo vemos en la próxima lección, junto con los otros parámetros que vas a usar a diario.",
      },
    ],
    keyTakeaways: [
      "El modelo genera lo probable, no lo verdadero: por eso puede inventar con total seguridad.",
      "Es más confiable transformando datos que le das que recordando datos de memoria.",
      "Reduce alucinaciones con contexto, instrucciones de «no sé», verificación con código y fuentes visibles.",
      "En temas sensibles, el modelo nunca es la única fuente de verdad.",
    ],
  },
  {
    slug: "llm-apps-temperatura-y-parametros",
    title: "Temperatura y otros parámetros",
    summary: "Cómo controlar la generación con temperatura, límite de tokens de salida y secuencias de corte, y qué valores conviene usar según la tarea.",
    skillId: "llm-apps",
    level: "principiante",
    minutes: 7,
    module: "Cómo funciona un modelo de lenguaje",
    objective: "elegir la temperatura y el límite de salida adecuados para una tarea y explicar qué cambia con cada uno.",
    blocks: [
      {
        type: "p",
        text: "En una app de delivery usas un modelo para dos cosas: clasificar reclamos en categorías fijas y proponer nombres creativos para promociones. Con la misma configuración, la clasificación a veces cambia entre ejecuciones y los nombres salen repetitivos. El problema no es el prompt: son los parámetros.",
      },
      {
        type: "term",
        term: "Temperatura",
        definition: "un número que controla cuánto se arriesga el modelo al elegir cada token. Baja: casi siempre elige el más probable. Alta: elige con más frecuencia opciones menos probables.",
      },
      { type: "h2", text: "Cómo funciona la temperatura" },
      {
        type: "p",
        text: "En cada paso, el modelo tiene una lista de tokens posibles, cada uno con su probabilidad. La temperatura modifica esa lista antes de elegir: baja concentra la elección en los primeros puestos; alta reparte las chances entre más candidatos. No hace al modelo más inteligente ni más tonto: cambia cuánto varía.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en pedir en tu restaurante de siempre. Con temperatura baja, pides el plato de siempre: predecible y seguro. Con temperatura alta, a veces pruebas algo nuevo de la carta: puede ser una gran sorpresa o un error. Para el pedido de la oficina conviene lo predecible; para una cena especial, la sorpresa.",
      },
      {
        type: "compare",
        caption: "Qué temperatura usar según la tarea",
        columns: ["Baja", "Media o alta"],
        rows: [
          { label: "Tareas típicas", values: ["Clasificar, extraer datos, responder con datos dados", "Ideas, nombres, textos creativos, variantes"] },
          { label: "Qué buscas", values: ["Consistencia", "Variedad"] },
          { label: "Riesgo", values: ["Respuestas algo repetitivas", "Respuestas menos precisas o fuera de tema"] },
        ],
      },
      {
        type: "check",
        question: "Para clasificar reclamos en «demora», «producto equivocado» u «otro», ¿qué temperatura conviene?",
        options: [
          "Alta, para que el modelo considere más categorías.",
          "Baja, porque buscas la misma respuesta para el mismo reclamo.",
          "No importa: la temperatura solo afecta textos largos, no una sola etiqueta.",
        ],
        answer: 1,
        explanation: "En clasificación quieres consistencia. Una temperatura alta puede hacer que el mismo reclamo caiga en categorías distintas según el día, lo que complica métricas y pruebas.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Temperatura baja no garantiza respuestas idénticas siempre: hay pequeñas variaciones por cómo se calcula en los servidores. Si necesitas exactitud, valida la salida; no dependas de que sea igual byte a byte. Además, algunos modelos (por ejemplo, los que razonan antes de responder) ignoran o fijan la temperatura: revisa la documentación del modelo que uses.",
      },
      { type: "h2", text: "Otros parámetros que vas a usar" },
      {
        type: "term",
        term: "Límite de tokens de salida",
        definition: "el máximo de tokens que el modelo puede generar en esa respuesta. Si lo alcanza, se detiene en seco, aunque esté a mitad de una frase.",
      },
      {
        type: "list",
        items: [
          "**Límite de salida:** protege tu costo y tu latencia. Si es muy bajo, la respuesta sale cortada.",
          "**Secuencias de corte:** textos que, si aparecen, hacen que el modelo se detenga ahí.",
          "**Top-p y similares:** otra forma de limitar entre qué tokens elige. En general, ajusta temperatura o top-p, no los dos.",
        ],
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Parámetros típicos en el cuerpo del pedido (los nombres exactos cambian según el proveedor)",
        code: `const pedido = {
  model: "nombre-del-modelo",   // lo eliges en la documentación del proveedor
  max_tokens: 300,              // límite de salida: corta costo y latencia
  temperature: 0.2,             // baja: clasificación consistente
  stop_sequences: ["###"],      // se detiene si escribe ###
  messages: [{ role: "user", content: "Clasifica este reclamo: ..." }],
};`,
      },
      {
        type: "p",
        text: "En el ejemplo, `max_tokens` evita que una respuesta larga te cueste de más, `temperature` baja da consistencia y `stop_sequences` corta la respuesta si el modelo escribe un separador. Cada proveedor llama a estos campos de forma un poco distinta, pero los conceptos son los mismos.",
      },
      {
        type: "try",
        prompt: "Configuras `max_tokens: 50` para resumir artículos largos y muchos resúmenes terminan a mitad de frase. ¿Qué pasó y qué harías?",
        answer: "El modelo alcanzó el límite y se detuvo en seco. Puedes subir el límite y, además, pedir en el prompt un largo concreto («en 3 frases»). En la próxima lección verás que la respuesta indica por qué se detuvo, así tu código detecta cortes así.",
      },
      {
        type: "check",
        question: "¿Qué combinación es más razonable para generar cinco nombres originales para una promoción de verano?",
        options: [
          "Temperatura alta y un límite de salida acorde a cinco nombres cortos.",
          "Temperatura baja y un límite de salida muy grande, por las dudas.",
          "Temperatura alta y sin límite de salida, para no cortar la creatividad.",
        ],
        answer: 0,
        explanation: "Para ideas quieres variedad (temperatura más alta). El límite de salida no limita la creatividad: solo evita respuestas innecesariamente largas que pagas igual.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conoces las piezas: tokens, contexto y parámetros. Ahora toca usarlas de verdad: en la próxima lección haces tu primera llamada a un modelo por API y lees su respuesta.",
      },
    ],
    keyTakeaways: [
      "La temperatura controla cuánto varía la elección de tokens, no la inteligencia del modelo.",
      "Baja para clasificar y extraer; más alta para ideas y textos creativos.",
      "El límite de tokens de salida protege costo y latencia, pero si es bajo corta respuestas.",
      "Los nombres de los parámetros cambian entre proveedores; los conceptos son los mismos.",
    ],
  },
  {
    slug: "llm-apps-llamar-a-un-modelo-por-api",
    title: "Llamar a un modelo por API",
    summary: "Tu primera llamada a un modelo con fetch: qué se envía, qué devuelve la API y cómo leer el texto, el motivo de corte y el uso de tokens.",
    skillId: "llm-apps",
    level: "principiante",
    minutes: 8,
    module: "Tu primera integración",
    objective: "hacer una llamada a un modelo por HTTP y leer de la respuesta el texto, el motivo de corte y los tokens usados.",
    blocks: [
      {
        type: "p",
        text: "Ya decidiste usar un modelo para resumir reseñas. Los proveedores de modelos no te dan un programa para instalar: te dan una API. Tu backend le envía un pedido HTTP con el texto y recibe la respuesta en JSON, igual que con cualquier otro servicio externo, como una pasarela de pagos.",
      },
      {
        type: "term",
        term: "Clave de API",
        definition: "una contraseña larga que te da el proveedor para identificar a tu cuenta en cada pedido. Quien la tenga puede usar (y gastar) tu cuenta.",
      },
      { type: "h2", text: "El pedido: mensajes y parámetros" },
      {
        type: "p",
        text: "La mayoría de las APIs de modelos usan un formato de **mensajes**: una lista donde cada elemento tiene un rol (quién habla) y un contenido. En el caso más simple envías un único mensaje con rol `user`. El ejemplo usa `fetch` contra una API genérica: cada proveedor y cada SDK cambian nombres de campos y encabezados, pero la forma es esta.",
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Una llamada mínima (URL y campos ilustrativos; revisa los de tu proveedor)",
        code: `const res = await fetch("https://api.proveedor-ejemplo.com/v1/messages", {
  method: "POST",
  headers: {
    "content-type": "application/json",
    authorization: \`Bearer \${process.env.LLM_API_KEY}\`, // la clave vive en el servidor
  },
  body: JSON.stringify({
    model: "nombre-del-modelo",
    max_tokens: 400,
    messages: [{ role: "user", content: "Resume en 2 frases: " + resenas }],
  }),
});
if (!res.ok) throw new Error(\`Error del proveedor: \${res.status}\`);
const data = await res.json();`,
      },
      {
        type: "p",
        text: "Línea por línea: haces un `POST` a la URL del proveedor; en los encabezados va la clave, leída de una variable de entorno; en el cuerpo, el modelo, el límite de salida y los mensajes. Si el estado HTTP no es exitoso, lanzas un error. Si todo va bien, conviertes la respuesta a un objeto.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en mandar un pedido por una app de delivery: indicas el restaurante (el modelo), lo que quieres (los mensajes) y un tope de gasto (el límite de tokens). El pedido viaja con tu cuenta (la clave). Lo que vuelve no es solo la comida: también trae el ticket con lo que te cobraron.",
      },
      {
        type: "check",
        question: "Cambias de proveedor y tu llamada deja de funcionar aunque el código «es el mismo». ¿Qué es lo primero que revisarías?",
        options: [
          "Los nombres de los campos, la URL y los encabezados de autenticación del nuevo proveedor.",
          "Que el modelo nuevo entienda español igual de bien, porque cambia el idioma de entrenamiento.",
          "Que tu servidor tenga más memoria, porque el proveedor nuevo devuelve respuestas más pesadas.",
        ],
        answer: 0,
        explanation: "El concepto (mensajes, rol, límite de salida) es el mismo, pero cada API define sus propios nombres y encabezados. Por eso conviene aislar la llamada en una sola función de tu código.",
      },
      { type: "h2", text: "La respuesta: más que texto" },
      {
        type: "p",
        text: "La respuesta trae el texto generado, pero también datos que tu código necesita: por qué se detuvo el modelo y cuántos tokens usaste. La forma exacta cambia según la API; una respuesta típica se parece a esto:",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// Forma típica (simplificada) de la respuesta
// { content: [{ type: "text", text: "Los clientes valoran..." }],
//   stop_reason: "end_turn",            // terminó por su cuenta
//   usage: { input_tokens: 1830, output_tokens: 62 } }

const texto = data.content.filter((b) => b.type === "text").map((b) => b.text).join("");
if (data.stop_reason === "max_tokens") console.warn("Respuesta cortada por el límite");
console.log(texto, data.usage);`,
      },
      {
        type: "term",
        term: "Motivo de corte",
        definition: "el campo que indica por qué el modelo dejó de generar: terminó su respuesta, alcanzó el límite de tokens, encontró una secuencia de corte o quiere usar una herramienta.",
      },
      {
        type: "list",
        items: [
          "**Contenido:** suele venir como lista de bloques; juntas los de tipo texto.",
          "**Motivo de corte:** si es por límite de tokens, la respuesta está incompleta.",
          "**Uso:** tokens de entrada y de salida. Guárdalos: son tu costo real.",
        ],
      },
      {
        type: "try",
        prompt: "Tu función devuelve solo `texto`. ¿Qué dos datos de la respuesta agregarías a tus logs y para qué te sirven?",
        answer: "El uso de tokens (para saber cuánto cuesta cada pedido y detectar abusos o prompts que crecieron) y el motivo de corte (para detectar respuestas cortadas). También conviene guardar el modelo usado y cuánto tardó la llamada.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca escribas la clave directamente en el código ni la subas al repositorio. Léela de una variable de entorno o de un gestor de secretos. Si se filtra, revócala de inmediato en el panel del proveedor.",
      },
      {
        type: "check",
        question: "Tu resumidor muestra a veces textos que terminan en «Los clientes destacan que el». ¿Qué revisa tu código para detectarlo?",
        options: [
          "Que el estado HTTP sea 200, porque un error del proveedor llega con otro código.",
          "Que el texto tenga más de 10 palabras, porque un resumen tan corto seguro está incompleto.",
          "Que el motivo de corte no indique que se alcanzó el límite de tokens.",
        ],
        answer: 2,
        explanation: "Una respuesta cortada llega con estado HTTP 200: técnicamente, el pedido salió bien. El motivo de corte es lo que te dice que el modelo se quedó sin espacio.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Enviaste un mensaje y recibiste uno. Pero un chat tiene muchos turnos y tu app necesita darle al modelo instrucciones fijas. En la próxima lección vas a ver el rol de sistema y cómo se arma una conversación.",
      },
    ],
    keyTakeaways: [
      "Llamar a un modelo es un pedido HTTP: envías mensajes y parámetros, recibes JSON.",
      "Cada proveedor cambia nombres de campos; aísla la llamada en una función de tu código.",
      "Lee siempre el motivo de corte y el uso de tokens, no solo el texto.",
      "La clave de API vive en el servidor, en una variable de entorno, nunca en el código.",
    ],
  },
  {
    slug: "llm-apps-rol-de-sistema-y-conversaciones",
    title: "Rol de sistema y conversaciones",
    summary: "Cómo dar instrucciones fijas con el rol de sistema y cómo mantener una conversación si el modelo no recuerda nada entre llamadas.",
    skillId: "llm-apps",
    level: "principiante",
    minutes: 8,
    module: "Tu primera integración",
    objective: "armar la lista de mensajes de una conversación con un mensaje de sistema y recortar el historial cuando crece demasiado.",
    blocks: [
      {
        type: "p",
        text: "Construyes un chat de soporte para una app de turnos médicos. El usuario escribe «quiero cambiar mi turno» y el modelo responde bien. Luego escribe «para el jueves» y el modelo contesta «¿qué quieres hacer el jueves?». Se «olvidó» del mensaje anterior. No es un error del modelo: es cómo funcionan las APIs.",
      },
      { type: "h2", text: "El modelo no recuerda: tú le reenvías todo" },
      {
        type: "term",
        term: "Sin estado",
        definition: "que no guarda nada entre un pedido y el siguiente. Cada llamada al modelo empieza de cero y solo sabe lo que viene en ese pedido.",
      },
      {
        type: "p",
        text: "Para que el modelo «recuerde», en cada turno le envías la conversación completa: los mensajes del usuario y las respuestas anteriores del modelo, con rol `assistant`. Tu backend guarda el historial, por ejemplo en una base de datos, y lo agrega al pedido cada vez.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un operador de call center que cambia en cada llamada. Para que el nuevo operador no te haga repetir todo, alguien le pasa la ficha con lo hablado hasta ahora. El modelo es ese operador nuevo, y tu backend es quien le pasa la ficha cada vez.",
      },
      {
        type: "check",
        question: "El chat de turnos responde «¿qué quieres hacer el jueves?». ¿Cuál es la causa más probable en tu código?",
        options: [
          "La temperatura está demasiado baja y el modelo repite una pregunta genérica.",
          "Solo envías el último mensaje del usuario, sin el historial de la conversación.",
          "El modelo no entiende los días de la semana si no le pasas un calendario con las fechas.",
        ],
        answer: 1,
        explanation: "Si no reenvías los turnos anteriores, el modelo solo ve «para el jueves». Agregar el historial al pedido resuelve el problema.",
      },
      { type: "h2", text: "El rol de sistema: las reglas de tu app" },
      {
        type: "term",
        term: "Mensaje de sistema",
        definition: "instrucciones para el modelo que define tu app, no el usuario: quién es, qué puede hacer, en qué tono responde y qué debe evitar. Tiene más peso que los mensajes del usuario.",
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Una conversación con instrucciones de sistema (algunas APIs lo envían en un campo aparte)",
        code: `const system =
  "Eres el asistente de TurnosYa. Ayudas a pedir, cambiar y cancelar turnos. " +
  "Responde en español, en 2 o 3 frases. No des consejos médicos.";

const messages = [
  { role: "user", content: "Quiero cambiar mi turno" },
  { role: "assistant", content: "Claro. ¿Para qué día te gustaría?" },
  { role: "user", content: "Para el jueves" },
];

const body = { model: "nombre-del-modelo", max_tokens: 300, system, messages };`,
      },
      {
        type: "p",
        text: "Aquí el sistema fija el propósito, el idioma, el largo y un límite claro. Los mensajes alternan entre usuario y asistente, y el último es la pregunta nueva. Según el proveedor, el sistema va en un campo `system` o como primer mensaje con rol `system`: la idea es la misma.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El mensaje de sistema guía, no blinda. Un usuario insistente puede intentar que el modelo ignore tus reglas. Las reglas críticas (quién puede cancelar qué turno) se aplican en tu código, no solo en el prompt. Esto se profundiza en la ruta de evals y seguridad.",
      },
      { type: "h2", text: "Cuando el historial crece demasiado" },
      {
        type: "p",
        text: "Cada turno agrega mensajes, y reenviarlos todos cuesta tokens y tiempo. Tarde o temprano el historial no entra en la ventana de contexto. Hay dos estrategias simples: quedarte con los mensajes más recientes que entren en un presupuesto de tokens, o resumir los turnos viejos en un mensaje corto.",
      },
      {
        type: "diagram",
        caption: "Al recortar, el sistema siempre se queda; los turnos más viejos salen primero.",
        layout: "nested",
        root: {
          label: "Pedido al modelo",
          children: [
            { label: "Sistema", sub: "siempre va", highlight: true },
            { label: "Turnos viejos", sub: "se recortan o se resumen" },
            { label: "Turnos recientes", sub: "entran mientras haya presupuesto", highlight: true },
          ],
        },
      },
      {
        type: "try",
        prompt: "Al recortar el historial, te queda como primer mensaje uno con rol `assistant`. ¿Por qué podría ser un problema y qué harías?",
        answer: "Varias APIs exigen que la conversación empiece con un mensaje del usuario y que los roles alternen. Además, una respuesta sin su pregunta confunde al modelo. Lo más simple es descartar también ese mensaje y empezar en el primer `user` que quedó.",
      },
      {
        type: "check",
        question: "Un usuario chatea durante una hora con el asistente. ¿Qué estrategia mantiene el costo bajo control sin perder las reglas de la app?",
        options: [
          "Enviar siempre el historial completo, porque la ventana de contexto es grande y alcanza.",
          "Borrar el mensaje de sistema cuando la conversación se alarga, porque ocupa muchos tokens.",
          "Mantener el sistema y los turnos más recientes que entren en un presupuesto de tokens.",
        ],
        answer: 2,
        explanation: "El sistema contiene las reglas de tu app y siempre debe ir. Lo que se recorta son los turnos viejos. Enviar todo funciona hasta que deja de entrar y, mientras tanto, cuesta cada vez más.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hablamos varias veces de costo y tiempo. Antes de lanzar una función con IA conviene estimar cuánto va a costar y cuánto va a tardar. Eso es lo que verás en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Las APIs de modelos no tienen estado: en cada turno reenvías la conversación.",
      "El mensaje de sistema define las reglas de tu app; las críticas se aplican también en tu código.",
      "Recorta el historial: conserva el sistema y los turnos recientes que entren en el presupuesto.",
      "Después de recortar, la conversación debería empezar con un mensaje del usuario.",
    ],
    practice: ["llm-apps-recortar-historial"],
  },
  {
    slug: "llm-apps-costos-y-latencia",
    title: "Costos y latencia",
    summary: "Cómo se calcula lo que pagas por un modelo, por qué la salida suele costar más que la entrada y de qué depende que una respuesta tarde.",
    skillId: "llm-apps",
    level: "principiante",
    minutes: 7,
    module: "Tu primera integración",
    objective: "estimar el costo mensual y el tiempo de respuesta de una función con IA antes de lanzarla.",
    blocks: [
      {
        type: "p",
        text: "Tu resumidor de reseñas funciona y lo quieren mostrar en todas las páginas de producto. Alguien pregunta: «¿cuánto nos va a costar por mes?» y «¿la página va a cargar más lenta?». Con lo que ya sabes de tokens, puedes responder ambas antes de lanzar.",
      },
      { type: "h2", text: "Cómo se cobra: tokens de entrada y de salida" },
      {
        type: "p",
        text: "Los proveedores cobran por tokens, con un precio para los tokens de entrada (lo que envías) y otro para los de salida (lo que genera el modelo). En general, la salida es varias veces más cara que la entrada, y los modelos más capaces cuestan más que los livianos. Los precios cambian seguido: consúltalos en la página del proveedor.",
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Estimar el costo de un pedido (precios por millón de tokens, de tu proveedor)",
        code: `function costoPedido(uso, precio) {
  const entrada = (uso.input_tokens / 1_000_000) * precio.entradaPorMillon;
  const salida = (uso.output_tokens / 1_000_000) * precio.salidaPorMillon;
  return entrada + salida;
}
// costo mensual ≈ costoPedido(usoPromedio, precio) * pedidosPorMes`,
      },
      {
        type: "p",
        text: "La función toma el uso que devuelve la API y los precios publicados, que suelen expresarse por millón de tokens. Con el uso promedio de unos pedidos de prueba y la cantidad de pedidos esperada, obtienes una estimación mensual razonable.",
      },
      {
        type: "check",
        question: "Tu función envía 2.000 tokens y recibe 50. Otra envía 200 y recibe 1.000. Si la salida cuesta bastante más que la entrada, ¿qué puedes decir?",
        options: [
          "Siempre cuesta más la primera, porque tiene más tokens en total y se cobra por cada uno.",
          "Puede costar más la segunda, porque genera muchos más tokens de salida, que son los caros.",
          "Cuestan exactamente lo mismo, porque el precio depende de la cantidad de pedidos, no de tokens.",
        ],
        answer: 1,
        explanation: "No alcanza con sumar tokens: importa cuántos son de salida. Pedir respuestas más cortas es una de las palancas de ahorro más efectivas.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "La palanca más grande suele ser no llamar al modelo cuando no hace falta. Si el resumen de un producto cambia solo cuando llegan reseñas nuevas, genéralo una vez, guárdalo y muéstralo mil veces, en lugar de generarlo en cada visita.",
      },
      { type: "h2", text: "Latencia: por qué tarda" },
      {
        type: "term",
        term: "Latencia",
        definition: "el tiempo que pasa entre que envías el pedido y recibes la respuesta. Con modelos se mide en dos partes: cuánto tarda en llegar el primer token y cuánto tarda la respuesta completa.",
      },
      {
        type: "p",
        text: "El modelo primero procesa toda la entrada (más entrada, más espera inicial) y luego genera la salida token a token. Por eso las respuestas largas tardan más: el tiempo crece con la cantidad de tokens de salida. También influyen el tamaño del modelo y la carga del proveedor en ese momento.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una panadería: primero el panadero lee tu pedido completo (procesar la entrada) y después te va entregando los panes de a uno (generar la salida). Un pedido largo tarda en leerse; muchos panes tardan en entregarse.",
      },
      {
        type: "compare",
        caption: "Palancas para bajar costo y latencia",
        columns: ["Baja el costo", "Baja la latencia"],
        rows: [
          { label: "Respuestas más cortas", values: ["Sí, mucho", "Sí, mucho"] },
          { label: "Menos contexto", values: ["Sí", "Sí, la espera inicial"] },
          { label: "Modelo más liviano", values: ["Sí", "Suele ser más rápido"] },
          { label: "Guardar resultados", values: ["Sí: no vuelves a pagar", "Sí: respondes al instante"] },
        ],
      },
      {
        type: "try",
        prompt: "Tienes 50.000 productos y cada uno recibe en promedio 3 reseñas nuevas por mes. ¿Generarías el resumen en cada visita o de otra forma? ¿Qué te ahorra?",
        answer: "De otra forma: regenera el resumen solo cuando llegan reseñas nuevas (o una vez por día como máximo) y guárdalo. Pagas unas pocas llamadas por producto al mes en lugar de una por visita, y la página carga sin esperar al modelo.",
      },
      {
        type: "check",
        question: "La página de producto tarda varios segundos en cargar porque espera al modelo. ¿Cuál es la mejora con más impacto?",
        options: [
          "Subir la temperatura, para que el modelo genere el resumen más rápido.",
          "Agregar más reseñas al pedido para que el resumen sea mejor y no haga falta regenerarlo.",
          "Generar el resumen por adelantado y guardarlo, para que la página no espere al modelo.",
          "Cambiar el estado HTTP de la respuesta.",
        ],
        answer: 2,
        explanation: "Si el contenido no depende del usuario, la mejor latencia es cero: lo generas antes y lo sirves guardado. Agregar más contexto, en cambio, aumenta la espera.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El costo tiene un riesgo extra: si tu clave cae en malas manos, otros gastan por ti. En la próxima lección vas a ver por qué la llamada al modelo siempre pasa por tu servidor.",
      },
    ],
    keyTakeaways: [
      "Pagas por tokens de entrada y de salida; la salida suele ser la parte más cara.",
      "Estima el costo con el uso real de pedidos de prueba y los precios vigentes del proveedor.",
      "La latencia crece con la entrada y, sobre todo, con la cantidad de tokens generados.",
      "La mejor optimización suele ser no llamar al modelo: guarda resultados que no cambian.",
    ],
    practice: ["llm-apps-estimar-costo"],
  },
  {
    slug: "llm-apps-claves-y-backend",
    title: "La clave en el servidor, nunca en el navegador",
    summary: "Por qué las llamadas al modelo pasan por tu backend, cómo proteger la clave de API y cómo limitar el uso por usuario para evitar abusos y facturas enormes.",
    skillId: "llm-apps",
    level: "principiante",
    minutes: 7,
    module: "Tu primera integración",
    objective: "diseñar un endpoint propio que llame al modelo sin exponer la clave y que limite cuánto puede usar cada usuario.",
    blocks: [
      {
        type: "p",
        text: "Una desarrolladora quiere ahorrar tiempo y llama al modelo directo desde el JavaScript de su página, con la clave en el código. Funciona. A los tres días, la factura es enorme: alguien abrió las herramientas del navegador, copió la clave y la usó para su propio proyecto. Esto pasa más de lo que parece.",
      },
      { type: "h2", text: "Todo lo que está en el navegador es público" },
      {
        type: "p",
        text: "El código que corre en el navegador lo descarga cada visitante, y cualquiera puede leerlo. Da igual que esté minificado o escondido en una variable: una clave que viaja al navegador ya no es secreta. Lo mismo vale para apps móviles: el archivo de la app se puede inspeccionar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la tarjeta de crédito de la empresa. No se la das a cada cliente que entra para que se cobre solo: el cliente le pide al cajero, y el cajero usa la tarjeta detrás del mostrador. Tu backend es el cajero; la clave, la tarjeta.",
      },
      {
        type: "term",
        term: "Proxy de backend",
        definition: "un endpoint de tu propio servidor que recibe el pedido del usuario, decide si lo permite, llama al modelo con tu clave y devuelve solo lo necesario.",
      },
      {
        type: "diagram",
        caption: "El navegador habla con tu servidor; solo tu servidor conoce la clave y habla con el proveedor.",
        layout: "flow",
        nodes: [
          { label: "Navegador", sub: "sin clave" },
          { label: "Tu endpoint", sub: "autentica y limita", highlight: true },
          { label: "Proveedor del modelo", sub: "recibe tu clave" },
        ],
      },
      {
        type: "check",
        question: "Un compañero propone guardar la clave en el código del frontend, pero «ofuscada» para que no se lea fácil. ¿Qué le respondes?",
        options: [
          "Es suficiente si además usas HTTPS, porque así nadie puede ver ni copiar la clave en el camino.",
          "No sirve: el navegador necesita la clave real para usarla, así que cualquiera puede sacarla.",
          "Es suficiente si cambias la clave una vez por mes, así una clave robada dura poco.",
        ],
        answer: 1,
        explanation: "Si el navegador puede usarla, un atacante también. HTTPS protege el viaje, no el contenido que recibe el navegador. La clave tiene que quedarse en el servidor.",
      },
      { type: "h2", text: "Tu endpoint: no solo esconde la clave" },
      {
        type: "p",
        text: "El proxy es además el lugar donde controlas el uso. Un endpoint abierto que llama al modelo es una invitación a que alguien lo use gratis para lo que quiera. Por eso tu endpoint hace más que reenviar:",
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Esqueleto de un endpoint que resume reseñas (estilo Express)",
        code: `app.post("/api/resumir", requiereLogin, async (req, res) => {
  const { productoId } = req.body;
  if (!(await limitador.permitir(req.user.id))) {
    return res.status(429).json({ error: "Probaste muchas veces. Espera un minuto." });
  }
  const resenas = await db.resenasDe(productoId);     // los datos los eliges tú
  const resumen = await resumirConModelo(resenas);     // aquí se usa la clave
  res.json({ resumen });
});`,
      },
      {
        type: "list",
        items: [
          "**Autentica:** solo usuarios logueados pueden usarlo.",
          "**Limita:** cada usuario tiene un máximo de pedidos por minuto o por día.",
          "**Decide el prompt:** el usuario envía un id de producto, no un prompt libre.",
          "**Pone topes:** límite de salida y de tamaño de entrada en cada llamada.",
        ],
      },
      {
        type: "term",
        term: "Límite de uso (rate limit)",
        definition: "una regla que define cuántos pedidos puede hacer alguien en un período. Si la supera, se rechaza con el estado HTTP 429 hasta que pase el tiempo.",
      },
      {
        type: "try",
        prompt: "Tu endpoint recibe `{ prompt: \"...\" }` directamente del navegador y se lo pasa al modelo. ¿Qué riesgo ves y cómo lo reducirías?",
        answer: "Cualquiera puede usar tu endpoint como un acceso gratuito al modelo, para cualquier cosa, pagado por ti. Mejor recibir datos acotados (un id de producto, un texto con largo máximo) y armar el prompt en el servidor. Suma autenticación, límites por usuario y una alerta de gasto en el panel del proveedor.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Configura en el panel del proveedor un límite o alerta de gasto mensual y usa claves distintas para desarrollo y producción. Si una clave se filtra, el daño queda acotado y puedes revocarla sin tirar abajo todo.",
      },
      {
        type: "check",
        question: "¿Cuál de estas medidas protege mejor tu factura si un bot descubre tu endpoint?",
        options: [
          "Un límite de pedidos por usuario autenticado y un tope de gasto en el proveedor.",
          "Usar un modelo más caro y lento, para que al bot le salga demasiado costoso insistir.",
          "Esconder la URL del endpoint con un nombre raro, para que el bot no la encuentre.",
        ],
        answer: 0,
        explanation: "Los límites por usuario frenan el abuso y el tope de gasto pone un techo a lo peor que puede pasar. Una URL rara se descubre mirando el tráfico del navegador.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu integración ya es segura y sabes cuánto cuesta. Ahora toca la otra mitad del trabajo: que el modelo haga exactamente lo que necesitas. El próximo módulo trata de escribir buenos prompts, empezando por instrucciones claras.",
      },
    ],
    keyTakeaways: [
      "Una clave que llega al navegador o a una app móvil deja de ser secreta.",
      "Llama al modelo siempre desde tu backend, con un endpoint propio.",
      "Ese endpoint autentica, limita el uso por usuario y arma el prompt en el servidor.",
      "Pon topes de gasto en el proveedor y separa claves de desarrollo y producción.",
    ],
  },
];

export default lessons;
