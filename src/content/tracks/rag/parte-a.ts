import type { Lesson } from "../../types";

/** RAG y búsqueda semántica — Primeros pasos y Preparar los documentos (lecciones 1–7). */
const lessons: Lesson[] = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "rag-por-que-rag",
    title: "Por qué tu modelo no conoce tus datos",
    summary: "Qué problema resuelve RAG: datos privados, información que cambia y respuestas con fuentes que alguien puede verificar.",
    skillId: "rag",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar las tres razones para usar RAG (datos privados, datos actualizados y citas) con un caso de tu trabajo.",
    blocks: [
      {
        type: "p",
        text: "Trabajas en una tienda online. El equipo de soporte quiere un asistente que conteste preguntas como «¿puedo devolver un producto en oferta?». Conectas un modelo de lenguaje, le haces la pregunta y responde con seguridad: «Sí, tienes 30 días». El problema es que tu política dice 10 días, y cambió la semana pasada.",
      },
      {
        type: "term",
        term: "Modelo de lenguaje (LLM)",
        definition: "un programa entrenado con muchísimo texto que, dada una entrada, escribe la continuación más probable. Así responde preguntas, resume o redacta.",
      },
      {
        type: "p",
        text: "El modelo no mintió a propósito. Simplemente nunca leyó tu política. Aprendió de texto público hasta cierta fecha y, cuando no sabe algo, tiende a completar con lo que suena razonable. En la ruta *LLMs en aplicaciones* se ve en detalle cómo funciona; acá alcanza con esta idea.",
      },
      {
        type: "term",
        term: "Alucinación",
        definition: "cuando el modelo inventa un dato con total seguridad, por ejemplo un plazo, un precio o una cita que no existe.",
      },
      { type: "h2", text: "Tres cosas que el modelo no puede saber solo" },
      {
        type: "list",
        items: [
          "**Datos privados:** tus manuales, tickets, contratos o catálogo nunca estuvieron en su entrenamiento.",
          "**Datos actualizados:** lo que pasó después de su fecha de corte, o lo que cambió ayer en tu empresa.",
          "**De dónde sale cada dato:** aunque acierte, no puede mostrarte en qué documento lo leyó.",
        ],
      },
      {
        type: "check",
        question: "Un banco quiere un asistente que responda sobre las tasas de sus préstamos, que cambian cada mes. ¿Cuál es el problema principal de preguntarle directamente al modelo?",
        options: [
          "Que el modelo no sabe hacer cuentas con porcentajes y va a calcular mal las cuotas.",
          "Que el modelo no conoce las tasas actuales del banco y puede inventar una que suene creíble.",
          "Que los modelos no pueden hablar de temas financieros por las reglas de seguridad del proveedor.",
        ],
        answer: 1,
        explanation: "Las tasas son datos privados y cambian seguido: el modelo nunca los vio. El riesgo no es que no responda, sino que responda algo falso con seguridad.",
      },
      { type: "h2", text: "La idea: buscar primero, responder después" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un examen a libro abierto. En vez de pedirle al estudiante que recuerde todo, le das las páginas justas del libro y le pides que responda usando esas páginas. RAG hace eso con el modelo. Dónde se rompe la analogía: el modelo no «aprende» lo que lee; al terminar la respuesta lo olvida.",
      },
      {
        type: "term",
        term: "RAG (Retrieval-Augmented Generation)",
        definition: "«generación aumentada con recuperación»: antes de pedirle la respuesta al modelo, buscas en tus documentos los fragmentos relevantes y se los das junto con la pregunta.",
      },
      {
        type: "code",
        lang: "typescript",
        caption: "La idea de RAG en cuatro líneas (las funciones se construyen a lo largo de la ruta)",
        code: `async function responder(pregunta: string) {
  const fragmentos = await buscarEnMisDocumentos(pregunta); // 1. recuperar
  const prompt = armarPrompt(pregunta, fragmentos);        // 2. aumentar
  return await llamarAlModelo(prompt);                     // 3. generar
}`,
      },
      {
        type: "p",
        text: "Las tres palabras del nombre son los tres pasos: **recuperar** (buscar), **aumentar** (sumar lo encontrado al pedido) y **generar** (que el modelo escriba). Cada paso tiene sus lecciones en esta ruta, porque en cada uno hay decisiones que cambian mucho la calidad.",
      },
      {
        type: "compare",
        caption: "Preguntarle al modelo solo frente a usar RAG",
        columns: ["Modelo solo", "Con RAG"],
        rows: [
          { label: "Conoce tus documentos", values: ["No", "Sí, los que recuperas en cada pregunta"] },
          { label: "Si cambia una política", values: ["Sigue respondiendo lo viejo", "Actualizas el documento y listo"] },
          { label: "Puede mostrar la fuente", values: ["No", "Sí: el fragmento que usó"] },
          { label: "Si no hay información", values: ["Suele inventar", "Puede decir «no lo encuentro»"] },
        ],
      },
      {
        type: "try",
        prompt: "Piensa en tu trabajo o en una app que uses. Escribe una pregunta que un modelo solo respondería mal y explica cuál de las tres razones (privado, actualizado, fuente) la hace difícil.",
        answer: "Ejemplos: «¿cuál es el horario de la sucursal Palermo?» (dato privado y que cambia); «¿qué dice la cláusula 7 de mi contrato?» (privado y necesitas la fuente exacta); «¿qué incidentes hubo ayer en producción?» (actualizado). Si tu pregunta depende de algo que no es público o que cambia seguido, es candidata a RAG.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "RAG reduce las alucinaciones, no las elimina. Si la búsqueda trae el fragmento equivocado, el modelo responde con seguridad sobre información equivocada. Por eso la mitad de esta ruta trata sobre buscar bien y medir la búsqueda.",
      },
      {
        type: "check",
        question: "Tu asistente con RAG respondió mal sobre el plazo de devolución. Revisas y ves que la búsqueda trajo la política de 2023 en lugar de la actual. ¿Dónde está el problema?",
        options: [
          "En el modelo: hay que cambiarlo por uno más grande que distinga mejor las fechas.",
          "En la recuperación: el sistema buscó y entregó un documento desactualizado.",
          "En RAG en general: no sirve para políticas que cambian, solo para documentos fijos.",
        ],
        answer: 1,
        explanation: "El modelo hizo bien su parte: respondió con lo que le dieron. La falla está en qué se recuperó. Mantener el índice actualizado es parte del trabajo, y lo vas a ver en el pipeline de indexación.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes por qué existe RAG. En la próxima lección vas a seguir el recorrido completo de una pregunta, desde que el usuario la escribe hasta que recibe la respuesta con su fuente, para tener el mapa antes de entrar en cada pieza.",
      },
    ],
    keyTakeaways: [
      "Un modelo de lenguaje no conoce tus datos privados ni lo que cambió después de su entrenamiento.",
      "Cuando no sabe algo, puede inventarlo con seguridad: eso es una alucinación.",
      "RAG busca primero los fragmentos relevantes y se los da al modelo junto con la pregunta.",
      "Si la búsqueda trae información equivocada, la respuesta también lo será: buscar bien es la mitad del trabajo.",
    ],
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "rag-el-recorrido-de-una-pregunta",
    title: "El recorrido de una pregunta",
    summary: "El mapa de un sistema RAG: la fase de indexación, que prepara tus documentos, y la fase de consulta, que responde cada pregunta.",
    skillId: "rag",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "dibujar las dos fases de un sistema RAG, indexar y consultar, y decir qué pasa en cada paso.",
    blocks: [
      {
        type: "p",
        text: "Tienes 2.000 documentos de ayuda y un usuario pregunta «¿cómo cambio mi tarjeta de débito?». No puedes mandarle los 2.000 documentos al modelo en cada pregunta: sería lentísimo, carísimo y el modelo se perdería. Necesitas encontrar en milisegundos los tres o cuatro párrafos que importan.",
      },
      {
        type: "p",
        text: "La solución es separar el trabajo en dos momentos. Una parte se hace **antes**, una vez, cuando llegan o cambian los documentos. La otra se hace **en cada pregunta**, y tiene que ser rápida.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una biblioteca. Antes de que llegue nadie, alguien clasifica cada libro y arma el fichero. Cuando llega un lector, el bibliotecario no lee todos los libros: usa el fichero, trae los tres que sirven y le marca las páginas. La clasificación es la indexación; la atención al lector es la consulta.",
      },
      { type: "h2", text: "Fase 1: indexar (antes de cualquier pregunta)" },
      {
        type: "term",
        term: "Indexación",
        definition: "preparar tus documentos para que se puedan buscar rápido: cortarlos en pedazos, describir cada pedazo de una forma comparable y guardarlo todo en un índice.",
      },
      {
        type: "diagram",
        caption: "La indexación corre cuando llegan o cambian documentos, no cuando alguien pregunta.",
        layout: "flow",
        nodes: [
          { label: "Documentos", sub: "PDF, páginas, tickets" },
          { label: "Fragmentar", sub: "pedazos de pocos párrafos" },
          { label: "Embeddings", sub: "cada pedazo → números" },
          { label: "Índice", sub: "base que busca por parecido", highlight: true },
        ],
      },
      {
        type: "term",
        term: "Fragmento (chunk)",
        definition: "un pedazo corto de un documento, de uno a pocos párrafos, que se busca y se entrega al modelo como unidad.",
      },
      {
        type: "p",
        text: "Los **embeddings** son la forma de convertir texto en números para comparar significados; los ves en la próxima lección. Por ahora quédate con esto: después de indexar, cada fragmento tiene su texto, sus números y datos sobre su origen.",
      },
      {
        type: "check",
        question: "La empresa agrega un documento nuevo con la política de envíos. ¿Qué tiene que pasar para que el asistente pueda usarlo?",
        options: [
          "Nada: el modelo lo aprende solo la próxima vez que alguien pregunte.",
          "Hay que indexarlo: fragmentarlo, calcular sus embeddings y guardarlo en el índice.",
          "Hay que reentrenar el modelo de lenguaje con el documento nuevo para que lo incorpore.",
        ],
        answer: 1,
        explanation: "En RAG, el conocimiento vive en el índice, no en el modelo. Un documento que no se indexó no existe para el asistente, y no hace falta tocar el modelo para sumarlo.",
      },
      { type: "h2", text: "Fase 2: consultar (en cada pregunta)" },
      {
        type: "diagram",
        caption: "En cada pregunta: buscar en el índice, armar el prompt y generar. Lo lento ya se hizo antes.",
        layout: "flow",
        nodes: [
          { label: "Pregunta", sub: "«¿cómo cambio mi tarjeta?»" },
          { label: "Recuperar", sub: "top 4 fragmentos", highlight: true },
          { label: "Armar el prompt", sub: "instrucciones + fragmentos" },
          { label: "Generar", sub: "el modelo responde" },
          { label: "Respuesta", sub: "con citas a la fuente" },
        ],
      },
      {
        type: "term",
        term: "Recuperación (retrieval)",
        definition: "el paso de buscar en el índice los fragmentos más relevantes para una pregunta.",
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Las dos fases como funciones: una corre al indexar, la otra en cada pregunta",
        code: `// Corre cuando llega o cambia un documento
async function indexar(doc: Documento) {
  const fragmentos = fragmentar(doc.texto);
  const vectores = await calcularEmbeddings(fragmentos);
  await guardarEnIndice(doc.id, fragmentos, vectores);
}

// Corre en cada pregunta: tiene que ser rápida
async function consultar(pregunta: string) {
  const encontrados = await buscarParecidos(pregunta, 4);
  return llamarAlModelo(armarPrompt(pregunta, encontrados));
}`,
      },
      {
        type: "p",
        text: "Fíjate en el `4` de `buscarParecidos`: es cuántos fragmentos entregas. Pocos y el modelo puede quedarse sin la información; demasiados y la respuesta sale más cara, más lenta y a veces peor, porque lo importante queda escondido entre ruido.",
      },
      {
        type: "try",
        prompt: "Sin mirar arriba, ordena estos pasos y marca cuáles son de indexación y cuáles de consulta: generar respuesta, fragmentar, recuperar fragmentos, calcular embeddings de los documentos, armar el prompt, guardar en el índice.",
        answer: "Indexación: fragmentar → calcular embeddings de los documentos → guardar en el índice. Consulta: recuperar fragmentos → armar el prompt → generar respuesta. En la consulta también se calcula el embedding de la pregunta, para poder compararla con los fragmentos.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Cuando una respuesta sale mal, este mapa es tu mejor herramienta: la falla está en uno de estos pasos. Más adelante vas a aprender a revisarlos uno por uno, en orden, en vez de cambiar el prompt a ciegas.",
      },
      {
        type: "check",
        question: "Los usuarios se quejan de que el asistente tarda mucho. Revisas y ves que en cada pregunta el sistema vuelve a fragmentar y calcular los embeddings de todos los documentos. ¿Qué está mal?",
        options: [
          "Nada: es la única forma de tener los documentos actualizados, aunque cada pregunta tarde más.",
          "Está indexando en la fase de consulta; eso debería hacerse una vez, al cargar o cambiar documentos.",
          "El modelo de lenguaje es demasiado lento y hay que cambiarlo por uno más chico que responda mucho antes.",
        ],
        answer: 1,
        explanation: "Separar las fases es justamente lo que hace rápido a RAG. Los documentos se procesan una vez y se actualizan cuando cambian; en cada pregunta solo se busca.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La pieza que hace posible buscar «por significado» son los embeddings. En la próxima lección vas a ver cómo un texto se convierte en una lista de números y por qué dos frases que dicen lo mismo con palabras distintas terminan cerca.",
      },
    ],
    keyTakeaways: [
      "Un sistema RAG tiene dos fases: indexar (antes, una vez) y consultar (en cada pregunta).",
      "Indexar es fragmentar los documentos, calcular sus embeddings y guardarlos en un índice.",
      "Consultar es recuperar los fragmentos relevantes, armar el prompt y generar la respuesta.",
      "El conocimiento vive en el índice: un documento que no se indexó no existe para el asistente.",
    ],
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "rag-embeddings-texto-como-coordenadas",
    title: "Embeddings: el texto convertido en coordenadas",
    summary: "Qué es un embedding, por qué frases con el mismo significado quedan cerca aunque usen otras palabras y qué reglas no puedes romper.",
    skillId: "rag",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué es un embedding y por qué permite encontrar textos parecidos aunque no compartan palabras.",
    blocks: [
      {
        type: "p",
        text: "Un usuario escribe «quiero que me devuelvan la plata». Tu documento se titula «Política de reembolsos». Si buscas por palabras, no hay ninguna en común y la búsqueda no encuentra nada. Pero cualquier persona entiende que hablan de lo mismo. Necesitas que la computadora compare **significados**, no letras.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un supermercado bien ordenado. Los productos parecidos están en el mismo pasillo: el dulce de leche cerca de la mermelada, lejos del detergente. Si conoces la ubicación de cada producto, «parecido» se vuelve «cercano». Un embedding le da a cada texto una ubicación así. Dónde se rompe: en vez de pasillo y estante, hay cientos o miles de coordenadas.",
      },
      {
        type: "term",
        term: "Embedding",
        definition: "una lista de números que representa el significado de un texto. Textos con significado parecido reciben listas parecidas, es decir, quedan cerca.",
      },
      {
        type: "term",
        term: "Modelo de embeddings",
        definition: "un modelo especializado que recibe texto y devuelve su embedding. Es distinto del modelo que escribe respuestas, y suele ser mucho más barato y rápido.",
      },
      { type: "h2", text: "Cómo se ve un embedding" },
      {
        type: "p",
        text: "Para tu código, un embedding es un array de números decimales, como `[0.021, -0.113, 0.087, …]`. Todos los embeddings de un mismo modelo tienen la misma cantidad de números. Esa cantidad se llama dimensión y depende del modelo: algunos usan unos cientos, otros varios miles.",
      },
      {
        type: "term",
        term: "Dimensión",
        definition: "la cantidad de números de cada embedding. Es fija para cada modelo y la ves en su documentación.",
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Pedir embeddings a una API genérica (cada proveedor cambia la URL, los nombres de campos y el modelo)",
        code: `async function calcularEmbeddings(textos: string[]): Promise<number[][]> {
  const res = await fetch("https://api.ejemplo.com/v1/embeddings", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: "Bearer " + process.env.EMBEDDINGS_API_KEY,
    },
    body: JSON.stringify({ model: "modelo-de-embeddings", input: textos }),
  });
  if (!res.ok) throw new Error("Embeddings falló: " + res.status);
  const json = await res.json();
  return json.data.map((d: { embedding: number[] }) => d.embedding);
}`,
      },
      {
        type: "p",
        text: "Le mandas varios textos juntos (en **lote**) y recibes un embedding por texto, en el mismo orden. Enviar en lotes es más rápido y suele ser más barato que una llamada por texto. La clave de la API sale de una variable de entorno: nunca la escribas en el código.",
      },
      {
        type: "check",
        question: "Con un buen modelo de embeddings, ¿qué par de frases debería quedar más cerca?",
        options: [
          "«Mi pedido no llegó» y «Mi pedido llegó perfecto y en horario».",
          "«Mi pedido no llegó» y «Todavía estoy esperando el paquete».",
          "«Mi pedido no llegó» y «Mi perro no llegó».",
        ],
        answer: 1,
        explanation: "El embedding representa significado, no palabras repetidas. Las otras dos opciones comparten casi todas las palabras pero dicen otra cosa. Ojo: los modelos a veces confunden negaciones, y eso es una falla real que vas a ver al depurar.",
      },
      { type: "h2", text: "Dos reglas que no puedes romper" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Mismo modelo para documentos y preguntas.** Los números de dos modelos distintos no son comparables, aunque tengan la misma dimensión.",
          "**Si cambias de modelo, recalculas todo.** Los embeddings viejos quedan inservibles frente a preguntas embebidas con el modelo nuevo.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: actualizar el modelo de embeddings «para mejorar» y no reindexar los documentos. La búsqueda no da error: devuelve resultados que parecen razonables pero son casi al azar. Guarda siempre qué modelo generó cada embedding.",
      },
      {
        type: "try",
        prompt: "Tu índice tiene 50.000 fragmentos embebidos con el modelo A. Sale el modelo B, que en tus pruebas encuentra mejor los documentos. Escribe los pasos para migrar sin dejar a los usuarios sin búsqueda.",
        answer: "Una forma segura: 1) calcular los embeddings con B en una columna o tabla nueva, en segundo plano; 2) evaluar que B realmente mejora con tus preguntas de prueba; 3) cambiar la consulta para usar B en preguntas y documentos a la vez; 4) borrar los embeddings de A. Nunca mezcles: la pregunta y los documentos siempre con el mismo modelo.",
      },
      {
        type: "check",
        question: "Tu equipo usa un modelo de embeddings en inglés y los documentos y usuarios son hispanohablantes. Las búsquedas fallan bastante. ¿Qué revisarías primero?",
        options: [
          "Si el modelo de embeddings maneja bien el español; muchos sirven para varios idiomas, pero no todos.",
          "Si la base de datos tiene suficiente memoria para guardar todos los vectores de los documentos.",
          "Si el modelo que escribe las respuestas es lo bastante grande como para entender bien preguntas en español.",
        ],
        answer: 0,
        explanation: "La calidad de la búsqueda depende del modelo de embeddings. Si no representa bien tu idioma o tu dominio, nada después lo arregla. Pruébalo con tus propias preguntas antes de elegir.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes que «parecido» se vuelve «cercano». Falta medir esa cercanía con un número. En la próxima lección vas a calcular la similitud coseno, la medida más usada para comparar embeddings, y a leer bien lo que significa.",
      },
    ],
    keyTakeaways: [
      "Un embedding es una lista de números que representa el significado de un texto.",
      "Textos con significado parecido quedan cerca, aunque no compartan palabras.",
      "Usa el mismo modelo de embeddings para documentos y preguntas, y guarda cuál usaste.",
      "Si cambias de modelo, tienes que recalcular los embeddings de todos los documentos.",
    ],
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "rag-similitud-coseno",
    title: "Medir parecido: la similitud coseno",
    summary: "Cómo se compara un embedding con otro: la similitud coseno, su intuición geométrica, cómo calcularla y cómo leer sus valores sin errores.",
    skillId: "rag",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "calcular la similitud coseno entre dos embeddings y leer correctamente qué significa su valor.",
    blocks: [
      {
        type: "p",
        text: "Tienes el embedding de la pregunta «¿cómo devuelvo un producto?» y los embeddings de mil fragmentos. Para elegir los mejores, necesitas un número que diga qué tan parecido es cada fragmento a la pregunta. Ese número tiene que ser rápido de calcular, porque lo vas a calcular muchísimas veces.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina flechas que salen del mismo punto. Dos flechas que apuntan casi hacia el mismo lado representan textos parecidos, aunque una sea más larga que la otra. Lo que importa es hacia dónde apuntan, no cuánto miden. Eso mide el coseno: el ángulo entre dos flechas.",
      },
      {
        type: "term",
        term: "Vector",
        definition: "una lista de números vista como una flecha en el espacio. Un embedding es un vector.",
      },
      {
        type: "term",
        term: "Similitud coseno",
        definition: "un número entre −1 y 1 que dice cuánto apuntan dos vectores hacia el mismo lado. Cerca de 1 es muy parecido; cerca de 0, sin relación.",
      },
      { type: "h2", text: "Cómo se calcula" },
      {
        type: "p",
        text: "La fórmula tiene dos partes. Arriba, el **producto punto**: multiplicas los números posición por posición y sumas todo. Abajo, el largo de cada vector, que es la raíz cuadrada de la suma de sus números al cuadrado. Dividir por los largos hace que solo cuente la dirección.",
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Similitud coseno entre dos vectores de la misma dimensión",
        code: `function coseno(a: number[], b: number[]): number {
  let punto = 0, largoA = 0, largoB = 0;
  for (let i = 0; i < a.length; i++) {
    punto += a[i] * b[i];   // producto punto
    largoA += a[i] * a[i];
    largoB += b[i] * b[i];
  }
  if (largoA === 0 || largoB === 0) return 0; // vector vacío: sin dirección
  return punto / (Math.sqrt(largoA) * Math.sqrt(largoB));
}

coseno([1, 0], [2, 0]); // 1 → misma dirección, aunque distinto largo
coseno([1, 0], [0, 1]); // 0 → perpendiculares: sin relación`,
      },
      {
        type: "p",
        text: "Recorres los dos arrays una sola vez y acumulas tres sumas. Si un vector es todo ceros no tiene dirección y devolvemos 0 para no dividir por cero. Los dos ejemplos del final muestran la idea clave: `[2, 0]` es más largo que `[1, 0]`, pero apunta igual, así que la similitud es 1.",
      },
      {
        type: "check",
        question: "El vector A es `[3, 4]` y el vector B es `[6, 8]`. ¿Cuál es su similitud coseno?",
        options: [
          "0,5, porque B mide el doble que A y eso reduce la similitud.",
          "1, porque apuntan exactamente en la misma dirección.",
          "No se puede calcular, porque tienen distinto largo.",
        ],
        answer: 1,
        explanation: "B es A multiplicado por 2: misma dirección, distinto largo. El coseno ignora el largo, así que da 1. Para eso divide por el largo de cada vector.",
      },
      { type: "h2", text: "Un atajo y una trampa" },
      {
        type: "p",
        text: "**El atajo:** muchos modelos devuelven embeddings **normalizados**, es decir, con largo 1. En ese caso el coseno es igual al producto punto, que es más barato de calcular. Las bases vectoriales aprovechan esto. Revisa la documentación de tu modelo antes de asumirlo.",
      },
      {
        type: "p",
        text: "**La trampa:** el valor no es un porcentaje de acierto. Un 0,82 no significa «82 % relevante». Cada modelo tiene su propia escala: en uno, los fragmentos relevantes rondan 0,8; en otro, 0,4. Por eso solo puedes comparar puntajes de un mismo modelo, y cualquier umbral («descarta lo que esté por debajo de X») se calibra con tus datos.",
      },
      {
        type: "compare",
        caption: "Tres formas de medir cercanía que vas a ver en las bases vectoriales",
        columns: ["Qué mide", "Cuándo se usa"],
        rows: [
          { label: "Similitud coseno", values: ["El ángulo entre vectores (más alto = más parecido)", "La opción por defecto para texto"] },
          { label: "Producto punto", values: ["Dirección y largo a la vez", "Igual al coseno si los vectores están normalizados"] },
          { label: "Distancia coseno", values: ["1 − similitud (más bajo = más parecido)", "Lo que ordenan muchas bases, como pgvector"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cuidado con el sentido del orden. Con **similitud**, los mejores tienen el número más alto; con **distancia**, el más bajo. Confundirlos te devuelve los fragmentos menos relevantes primero, y el error no salta a la vista.",
      },
      {
        type: "check",
        question: "Cambiaste de modelo de embeddings. Antes descartabas fragmentos con similitud menor a 0,75 y funcionaba bien. Ahora casi todas las preguntas quedan sin fragmentos. ¿Qué pasó?",
        options: [
          "El modelo nuevo es peor que el anterior, y lo mejor es volver al que funcionaba bien.",
          "El modelo nuevo tiene otra escala de puntajes: el umbral de 0,75 hay que recalibrarlo con tus datos.",
          "La similitud coseno dejó de funcionar porque el modelo nuevo genera vectores de otro tamaño.",
        ],
        answer: 1,
        explanation: "Los puntajes no se comparan entre modelos. Un umbral fijo es una decisión que depende del modelo y hay que recalcularla cuando lo cambias, mirando preguntas reales.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con una medida de parecido ya puedes buscar. En la próxima lección vas a armar tu primera búsqueda semántica completa: comparar la pregunta con todos los fragmentos, ordenarlos y quedarte con los mejores, y vas a descubrir dónde falla.",
      },
    ],
    keyTakeaways: [
      "La similitud coseno mide cuánto apuntan dos vectores hacia el mismo lado, sin importar su largo.",
      "Se calcula como producto punto dividido por el producto de los largos; con vectores normalizados es solo el producto punto.",
      "Los puntajes no son porcentajes y no se comparan entre modelos: calibra los umbrales con tus datos.",
      "Con similitud, más alto es mejor; con distancia, más bajo es mejor. No los confundas.",
    ],
    practice: ["rag-similitud-coseno"],
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "rag-busqueda-semantica-top-k",
    title: "Tu primera búsqueda semántica",
    summary: "Arma una búsqueda semántica top-k: embebe la pregunta, compárala con cada fragmento y quédate con los mejores. Y descubre cuándo falla.",
    skillId: "rag",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "implementar una búsqueda top-k por similitud y reconocer los casos en que la búsqueda por significado falla.",
    blocks: [
      {
        type: "p",
        text: "Ya tienes los fragmentos de tus documentos con sus embeddings y una función para medir parecido. Un usuario pregunta «¿hacen envíos a Montevideo?». Es momento de juntar las piezas y devolver los fragmentos que mejor responden.",
      },
      {
        type: "term",
        term: "Búsqueda semántica",
        definition: "buscar por significado: comparas el embedding de la pregunta con el de cada fragmento y te quedas con los más parecidos.",
      },
      {
        type: "term",
        term: "Top-k",
        definition: "los k mejores resultados de una búsqueda. Si k es 4, te quedas con los 4 fragmentos más parecidos.",
      },
      { type: "h2", text: "Los cuatro pasos" },
      {
        type: "diagram",
        caption: "La búsqueda semántica más simple: comparar contra todos y quedarse con los k mejores.",
        layout: "flow",
        nodes: [
          { label: "Embeber la pregunta", sub: "mismo modelo que los docs" },
          { label: "Comparar", sub: "coseno contra cada fragmento" },
          { label: "Ordenar", sub: "de más a menos parecido" },
          { label: "Tomar k", sub: "los mejores", highlight: true },
        ],
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Búsqueda exhaustiva: compara la pregunta con todos los fragmentos",
        code: `type Fragmento = { id: string; texto: string; embedding: number[] };

async function buscar(pregunta: string, fragmentos: Fragmento[], k = 4) {
  const [q] = await calcularEmbeddings([pregunta]);
  return fragmentos
    .map((f) => ({ ...f, score: coseno(q, f.embedding) }))
    .sort((a, b) => b.score - a.score) // más parecido primero
    .slice(0, k);
}`,
      },
      {
        type: "p",
        text: "Primero embebes la pregunta con el mismo modelo que usaste para los documentos. Después calculas el puntaje de cada fragmento, ordenas de mayor a menor (fíjate en `b.score - a.score`) y cortas en `k`. Funciona y es fácil de entender.",
      },
      {
        type: "term",
        term: "Búsqueda exhaustiva (fuerza bruta)",
        definition: "comparar la pregunta con absolutamente todos los fragmentos. Es exacta, pero su tiempo crece con la cantidad de fragmentos.",
      },
      {
        type: "p",
        text: "Con unos miles de fragmentos, la búsqueda exhaustiva en memoria es perfectamente válida y más simple que cualquier base especializada. Con millones, comparar contra todos en cada pregunta se vuelve lento. Para eso existen los índices vectoriales del próximo módulo.",
      },
      {
        type: "check",
        question: "Tu app interna tiene 3.000 fragmentos y la usan 20 personas. Un compañero propone contratar una base vectorial dedicada «porque RAG la necesita». ¿Qué le dirías?",
        options: [
          "Que tiene razón: sin una base vectorial dedicada no se puede hacer búsqueda semántica de ningún tipo.",
          "Que con 3.000 fragmentos alcanza comparar contra todos o una extensión de su base actual, y se revisa si el volumen crece.",
          "Que conviene evitar los embeddings y usar solo búsqueda por palabras, que con pocos datos es suficiente.",
        ],
        answer: 1,
        explanation: "La búsqueda semántica es comparar vectores; no exige un producto específico. Para volúmenes chicos, lo simple funciona y es más fácil de mantener. Las bases vectoriales resuelven un problema de escala.",
      },
      { type: "h2", text: "Dónde falla buscar por significado" },
      {
        type: "p",
        text: "Los embeddings capturan de qué trata un texto, pero son malos con lo exacto. Un usuario que busca «error E-4012» o «pedido 88231» necesita ese código exacto, y para el embedding «E-4012» y «E-4021» son casi lo mismo. Lo mismo pasa con nombres propios raros, siglas internas y números de versión.",
      },
      {
        type: "list",
        items: [
          "**Códigos y números:** de error, de pedido, de producto, de versión.",
          "**Nombres propios o siglas internas** que el modelo nunca vio, como el nombre de un sistema de tu empresa.",
          "**Negaciones y detalles finos:** «envíos que no incluyen Uruguay» puede quedar cerca de «envíos a Uruguay».",
        ],
      },
      {
        type: "try",
        prompt: "Un usuario pregunta «¿el plan Pyme Plus incluye factura electrónica?». Tu búsqueda semántica devuelve fragmentos sobre los planes Pyme y Plus Hogar, pero no el de Pyme Plus. ¿Por qué puede pasar y qué tipo de búsqueda ayudaría?",
        answer: "«Pyme Plus» es un nombre propio: para el embedding se parece a otros planes con palabras similares, y el fragmento correcto puede quedar detrás. Una búsqueda por palabras clave encontraría el nombre exacto. Combinar ambas, la búsqueda híbrida, es la solución estándar y la vas a ver más adelante.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Siempre devuelve el puntaje junto con cada fragmento y regístralo en tus logs. Cuando algo salga mal, ver los puntajes te dice si la búsqueda dudó (todos parecidos) o se equivocó con seguridad (uno muy alto y equivocado).",
      },
      {
        type: "check",
        question: "¿En cuál de estas preguntas es más probable que la búsqueda semántica sola falle?",
        options: [
          "«¿Cómo hago para cambiar mi contraseña desde la app?»",
          "«¿Qué significa el error PAY-0193 al pagar con tarjeta?»",
          "«¿Puedo devolver algo que compré en oferta el mes pasado?»",
        ],
        answer: 1,
        explanation: "Las otras dos se responden por significado aunque se usen otras palabras. Un código como PAY-0193 necesita coincidencia exacta, que es justo el punto débil de los embeddings.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta acá asumimos que los fragmentos ya existían. Pero cómo cortas tus documentos cambia muchísimo lo que encuentra la búsqueda. En el próximo módulo empiezas por ahí: fragmentar bien.",
      },
    ],
    keyTakeaways: [
      "La búsqueda semántica embebe la pregunta, la compara con cada fragmento y toma los k más parecidos.",
      "Para miles de fragmentos, la búsqueda exhaustiva es exacta y suficiente; los índices resuelven la escala.",
      "Los embeddings fallan con códigos, números, nombres propios raros y negaciones.",
      "Guarda el puntaje de cada resultado: es clave para depurar.",
    ],
    practice: ["rag-top-k-semantico"],
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "rag-fragmentar-documentos",
    title: "Fragmentar documentos (chunking)",
    summary: "Cómo cortar tus documentos en fragmentos: tamaño, solapamiento y por qué conviene cortar siguiendo la estructura del documento.",
    skillId: "rag",
    level: "principiante",
    minutes: 8,
    module: "Preparar los documentos",
    objective: "elegir el tamaño, el solapamiento y los puntos de corte de los fragmentos para un tipo de documento concreto.",
    blocks: [
      {
        type: "p",
        text: "Tienes un manual de 80 páginas para empleados. Si calculas un solo embedding para todo el manual, ese vector representa «un manual de empleados» en general, y no sirve para encontrar la página sobre vacaciones. Además, mandarle las 80 páginas al modelo en cada pregunta sería caro y lento. Hay que cortar.",
      },
      {
        type: "term",
        term: "Chunking",
        definition: "el proceso de dividir un documento en fragmentos (chunks) para indexarlos y recuperarlos por separado.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en las fichas que haces para estudiar. Una ficha con todo el libro no sirve para repasar un tema. Una ficha con media frase tampoco: pierde el sentido. La buena ficha tiene una idea completa. Con los fragmentos pasa igual: cada uno debería poder entenderse solo.",
      },
      { type: "h2", text: "El dilema del tamaño" },
      {
        type: "compare",
        caption: "Qué pasa con fragmentos muy chicos o muy grandes",
        columns: ["Fragmentos chicos", "Fragmentos grandes"],
        rows: [
          { label: "Precisión de la búsqueda", values: ["Alta: cada uno habla de una cosa", "Baja: mezclan varios temas"] },
          { label: "Contexto para el modelo", values: ["Poco: puede faltar información", "Mucho: aunque con ruido"] },
          { label: "Costo por pregunta", values: ["Menor", "Mayor: más texto en el prompt"] },
          { label: "Riesgo típico", values: ["Cortar una idea por la mitad", "Que lo importante quede escondido"] },
        ],
      },
      {
        type: "term",
        term: "Token",
        definition: "la unidad en que los modelos miden el texto: un pedazo de palabra. Precios y límites se cuentan en tokens (lo ves en la ruta LLMs en aplicaciones).",
      },
      {
        type: "p",
        text: "No hay un tamaño universal. Un punto de partida razonable es de uno a pocos párrafos, del orden de unos cientos de tokens, y desde ahí ajustar midiendo. Para preguntas y respuestas cortas conviene más chico; para documentos técnicos donde el contexto importa, algo más grande.",
      },
      {
        type: "check",
        question: "Tus fragmentos son de 3 páginas cada uno. La búsqueda encuentra el fragmento correcto, pero el modelo a veces responde con información de otro tema que estaba en el mismo fragmento. ¿Qué cambio pruebas primero?",
        options: [
          "Fragmentos más chicos, para que cada uno trate un solo tema.",
          "Fragmentos más grandes, para darle más contexto al modelo.",
          "Cambiar el modelo de lenguaje por uno más caro que se concentre mejor en la pregunta.",
        ],
        answer: 0,
        explanation: "Fragmentos de 3 páginas mezclan temas: el embedding queda difuso y el modelo recibe ruido. Achicarlos mejora la precisión. Después mide si no pierdes contexto.",
      },
      { type: "h2", text: "Cortar por la estructura, no por la cuenta" },
      {
        type: "p",
        text: "La forma más ingenua es cortar cada N caracteres. Es fácil, pero corta frases y tablas por la mitad. Es mejor respetar la estructura que el autor ya puso: títulos, secciones, párrafos y, en código, funciones. Solo si una sección es demasiado larga la divides en partes.",
      },
      {
        type: "code",
        lang: "python",
        caption: "Agrupar párrafos hasta un tamaño máximo, sin cortar ninguno por la mitad",
        code: `def fragmentar(texto: str, max_palabras: int = 200) -> list[str]:
    parrafos = [p.strip() for p in texto.split("\\n\\n") if p.strip()]
    fragmentos, actual = [], []
    for p in parrafos:
        largo_actual = sum(len(x.split()) for x in actual)
        if actual and largo_actual + len(p.split()) > max_palabras:
            fragmentos.append("\\n\\n".join(actual))
            actual = []
        actual.append(p)
    if actual:
        fragmentos.append("\\n\\n".join(actual))
    return fragmentos`,
      },
      {
        type: "p",
        text: "Separamos por líneas en blanco, que marcan párrafos. Vamos sumando párrafos al fragmento actual mientras no pase el máximo; si el siguiente lo haría pasar, cerramos el fragmento y empezamos otro. Contamos palabras para simplificar; en producción se suelen contar tokens con el tokenizador del modelo.",
      },
      {
        type: "term",
        term: "Solapamiento (overlap)",
        definition: "repetir un poco del final de un fragmento al principio del siguiente, para que una idea que cae justo en el corte aparezca completa en al menos uno.",
      },
      {
        type: "p",
        text: "El solapamiento es útil cuando cortas por tamaño fijo, porque el corte cae en cualquier lugar. Suele ser una fracción chica del fragmento. Si ya cortas por párrafos o secciones, se necesita menos. Tiene un costo: más fragmentos y texto repetido en el índice.",
      },
      {
        type: "try",
        prompt: "¿Cómo fragmentarías estos tres tipos de documento? a) preguntas frecuentes (pregunta + respuesta corta), b) un contrato con cláusulas numeradas, c) un chat de soporte largo.",
        answer: "a) Un fragmento por pregunta con su respuesta: ya es la unidad natural. b) Un fragmento por cláusula, con el título del contrato y el número de cláusula incluidos. c) Por bloques de intercambios sobre un mismo tema, con solapamiento, porque el tema se mezcla entre mensajes. La pista común: busca la unidad de significado que el documento ya tiene.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las tablas y las listas sufren mucho al cortarse: una fila sin el encabezado de la tabla no se entiende. Mantenlas enteras o repite los encabezados en cada parte. Revisa siempre a ojo unos cuantos fragmentos reales antes de indexar miles.",
      },
      {
        type: "check",
        question: "Cortas un instructivo cada 500 caracteres exactos, sin solapamiento. Un paso dice «Para dar de baja la tarjeta, ingresa a Ajustes y luego…» y el corte cae justo después de «Ajustes». ¿Qué ajuste resuelve mejor el problema?",
        options: [
          "Cortar respetando párrafos o pasos numerados y, si igual cortas por tamaño, sumar solapamiento.",
          "Duplicar el tamaño a 1.000 caracteres, así el corte cae en otro lugar y el paso queda entero.",
          "Dejarlo así: el re-ranker se encarga de unir los pedazos cortados antes de pasárselos al modelo.",
        ],
        answer: 0,
        explanation: "Agrandar el fragmento solo mueve el problema de lugar. Cortar por la estructura mantiene cada paso entero, y el solapamiento cubre los cortes que igual caen en medio de una idea. El re-ranker reordena fragmentos, no los une.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un fragmento suelto, como «el plazo es de 10 días», no dice de qué documento viene, ni de qué fecha, ni quién puede leerlo. En la próxima lección vas a ver qué información tiene que viajar con cada fragmento.",
      },
    ],
    keyTakeaways: [
      "Fragmentar es necesario: un embedding de un documento entero es demasiado general para buscar.",
      "Fragmentos chicos dan precisión; grandes dan contexto. Empieza por unos pocos párrafos y mide.",
      "Corta siguiendo la estructura del documento (secciones, párrafos, cláusulas) antes que por cantidad de caracteres.",
      "El solapamiento evita perder ideas en los cortes, a cambio de más fragmentos.",
    ],
    practice: ["rag-fragmentar-con-solapamiento"],
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "rag-metadatos-en-cada-fragmento",
    title: "Metadatos: lo que viaja con cada fragmento",
    summary: "Qué datos guardar junto a cada fragmento para poder filtrar, citar, actualizar, depurar y proteger la información.",
    skillId: "rag",
    level: "principiante",
    minutes: 7,
    module: "Preparar los documentos",
    objective: "decidir qué metadatos guardar con cada fragmento según para qué los vas a usar.",
    blocks: [
      {
        type: "p",
        text: "Tu asistente responde: «El plazo de devolución es de 30 días». El usuario pregunta de dónde sale. Buscas y encuentras el fragmento, pero no sabes de qué documento era, si es la versión vigente ni si ese documento era solo para el equipo de ventas. El texto solo no alcanza.",
      },
      {
        type: "term",
        term: "Metadatos",
        definition: "datos sobre un dato. En un fragmento: de qué documento viene, su título, su fecha, a quién pertenece y quién puede verlo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una foto impresa frente a una foto en tu celular. La impresa es solo la imagen. La del celular tiene fecha, lugar y álbum: por eso puedes buscar «fotos de enero en Córdoba». Los metadatos son esa información que permite encontrar, ordenar y saber de dónde vino cada cosa.",
      },
      { type: "h2", text: "Para qué sirve cada metadato" },
      {
        type: "compare",
        caption: "Metadatos útiles y el problema que resuelve cada uno",
        columns: ["Ejemplo", "Para qué lo usas"],
        rows: [
          { label: "Documento de origen", values: ["`docId`, título, URL", "Citar la fuente y borrar o actualizar el documento entero"] },
          { label: "Ubicación", values: ["Sección, página, número de fragmento", "Mostrar dónde leer y depurar"] },
          { label: "Fechas y versión", values: ["Actualizado el, versión 3", "Preferir lo vigente y detectar lo viejo"] },
          { label: "Dueño y permisos", values: ["`tenantId`, grupos autorizados", "Que nadie vea datos ajenos"] },
          { label: "Datos técnicos", values: ["Modelo de embeddings, hash del texto", "Reindexar y saltear lo que no cambió"] },
        ],
      },
      {
        type: "term",
        term: "Tenant (inquilino)",
        definition: "cada cliente que usa tu sistema por separado. Si vendes tu asistente a varias empresas, cada empresa es un tenant y sus datos no se mezclan.",
      },
      {
        type: "code",
        lang: "typescript",
        caption: "Cómo se ve un fragmento listo para indexar",
        code: `type Fragmento = {
  id: string;              // "politicas-devolucion#3"
  docId: string;           // para actualizar o borrar el documento entero
  texto: string;
  embedding: number[];
  titulo: string;          // "Política de devoluciones"
  seccion: string;         // "Productos en oferta"
  url: string;             // para la cita
  actualizadoEl: string;   // "2026-11-30"
  tenantId: string;        // a qué cliente pertenece
  gruposPermitidos: string[]; // ["soporte", "ventas"]
  modeloEmbedding: string; // qué modelo generó el vector
};`,
      },
      {
        type: "check",
        question: "Un documento de 40 fragmentos se actualiza. ¿Qué metadato te permite borrar justo los 40 fragmentos viejos antes de insertar los nuevos?",
        options: [
          "La sección de cada fragmento, que dice de qué parte vino.",
          "El identificador del documento de origen (`docId`).",
          "La fecha de actualización, que marca qué fragmentos son viejos.",
        ],
        answer: 1,
        explanation: "Con `docId` borras «todos los fragmentos de este documento» en una sola operación. Sin él, quedan fragmentos huérfanos de versiones viejas que la búsqueda sigue encontrando.",
      },
      { type: "h2", text: "Un truco que mejora mucho la búsqueda" },
      {
        type: "p",
        text: "El fragmento «El plazo es de 10 días corridos» no dice plazo **de qué**. Su embedding queda ambiguo. Una práctica muy efectiva es anteponer al texto, solo para calcular el embedding, el título del documento y la sección: «Política de devoluciones › Productos en oferta: El plazo es de 10 días corridos».",
      },
      {
        type: "p",
        text: "Así el vector sabe de qué trata el fragmento. Algunos equipos van más allá y le piden a un modelo que escriba una frase de contexto para cada fragmento antes de embeberlo. Mejora la recuperación, pero cuesta una llamada al modelo por fragmento al indexar: mide si te conviene.",
      },
      {
        type: "try",
        prompt: "Estás indexando los tickets de soporte de una app de delivery que usan tres restaurantes distintos (tres clientes). Escribe la lista de metadatos que guardarías para cada fragmento y para qué sirve cada uno.",
        answer: "Por ejemplo: `ticketId` (citar y actualizar), `tenantId` del restaurante (aislar a cada cliente), fecha de creación (preferir lo reciente), estado del ticket (resuelto o no), categoría (filtrar por tema), `modeloEmbedding` y hash del texto (reindexar). El más importante es el `tenantId`: sin él, un restaurante podría ver tickets de otro.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los permisos tienen que guardarse al indexar, copiados del sistema de origen. Si los agregas después «porque por ahora es interno», vas a tener un índice entero sin saber qué fragmento puede ver quién. Y no confíes en que el modelo «no mencione» datos privados: lo que no se debe ver, no se recupera.",
      },
      {
        type: "check",
        question: "Tu asistente lo usan clientes de tres empresas. ¿Qué metadato es imprescindible para cumplir con la privacidad?",
        options: [
          "La fecha de actualización de cada fragmento, para saber cuál es la versión vigente.",
          "El `tenantId`, para que cada búsqueda filtre solo los fragmentos de la empresa que pregunta.",
          "El título del documento, para mostrarlo en la cita y que el cliente sepa bien de dónde salió cada dato.",
        ],
        answer: 1,
        explanation: "Sin el `tenantId` no hay forma de separar los datos de cada empresa en la búsqueda. Las otras opciones mejoran la calidad, pero esta evita una fuga de datos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes fragmentos con texto, embedding y metadatos. Ahora necesitas dónde guardarlos para buscar rápido aunque sean millones. En la próxima lección vas a ver qué es una base vectorial y qué cambia cuando la búsqueda deja de ser exacta.",
      },
    ],
    keyTakeaways: [
      "Cada fragmento necesita metadatos: origen, ubicación, fecha, dueño, permisos y datos técnicos.",
      "El `docId` permite actualizar o borrar un documento entero sin dejar fragmentos huérfanos.",
      "Anteponer título y sección al texto antes de embeberlo mejora mucho la búsqueda.",
      "Los permisos se guardan al indexar: lo que alguien no debe ver, no se recupera.",
    ],
  },
];

export default lessons;
