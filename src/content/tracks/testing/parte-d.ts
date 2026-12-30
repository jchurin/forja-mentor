import type { Lesson } from "../../types";

/**
 * Testing (formato guiado), parte D: "En el equipo y en producción" (cobertura, CI, seguridad, carga, errores comunes).
 * Plan: docs/curriculum/testing.md. Ver docs/LESSON_GUIDE.md.
 */
const lessons: Lesson[] = [
  {
    slug: "testing-cobertura-y-mutacion",
    title: "Cobertura: qué mide y qué no",
    summary: "Qué te dice un reporte de cobertura, por qué un 100 % puede no probar nada y cómo el mutation testing mide si tus tests detectan errores.",
    skillId: "testing",
    level: "intermedio",
    minutes: 7,
    module: "En el equipo y en producción",
    objective: "leer un reporte de cobertura, configurar un umbral razonable y explicar qué agrega el mutation testing.",
    blocks: [
      {
        type: "p",
        text: "Tu líder técnica pide «al menos 90 % de cobertura» antes de aceptar cambios. Una semana después, todos los módulos superan el 90 %. Pero los errores en producción siguen igual. Alguien revisa y encuentra tests que llaman a las funciones… sin comprobar nada. La cifra subió; la confianza, no.",
      },
      {
        type: "term",
        term: "Cobertura de código",
        definition: "el porcentaje de líneas de tu código que se ejecutaron mientras corrían los tests. Dice qué se recorrió, no qué se comprobó.",
      },
      { type: "h2", text: "Medirla en tu proyecto" },
      {
        type: "p",
        text: "En Vitest, la cobertura se activa con un paquete extra (`@vitest/coverage-v8`) y se configura en `vitest.config.ts`. Puedes fijar un umbral: si la cobertura baja de ese número, el comando falla.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// vitest.config.ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      provider: "v8",
      include: ["src/**"],
      thresholds: { lines: 80, branches: 75 },
    },
  },
});
// Se ejecuta con: npx vitest run --coverage`,
        caption: "El reporte muestra cada archivo con su porcentaje y marca en rojo las líneas que ningún test ejecutó.",
      },
      {
        type: "term",
        term: "Cobertura de ramas",
        definition: "qué porcentaje de los caminos posibles se recorrió: en un `if`, ¿se probó tanto el caso verdadero como el falso? Suele ser más reveladora que la de líneas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La cobertura es como el registro de un guardia de seguridad que dice por qué pasillos caminó. Si un pasillo no aparece, seguro nadie lo revisó: eso es información valiosa. Pero que haya caminado por todos no significa que haya mirado bien: pudo pasar con los ojos cerrados.",
      },
      {
        type: "check",
        question: "Un test llama a `calcularDescuento(1000, \"VIP\")` pero no tiene ningún `expect`. ¿Qué pasa con la cobertura?",
        options: [
          "No cuenta, porque el test no tiene aserciones y la herramienta solo mide los tests que comparan algo.",
          "Las líneas ejecutadas cuentan como cubiertas, aunque el test no compruebe nada.",
          "El test falla automáticamente, porque Vitest exige al menos un `expect` en cada test.",
        ],
        answer: 1,
        explanation: "La cobertura solo registra qué código se ejecutó. Un test sin aserciones sube el porcentaje y no detecta ningún error. Por eso la cobertura sirve para encontrar huecos, no para medir calidad.",
      },
      { type: "h2", text: "Para qué sí sirve" },
      {
        type: "p",
        text: "Úsala como un **mapa de lo no probado**. Si el módulo de pagos tiene 40 % de cobertura de ramas, ahí hay caminos que nadie recorrió nunca, quizás el de un pago rechazado. Eso merece atención. En cambio, perseguir el 100 % suele llevar a tests forzados de código trivial.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Un umbral razonable impide que la cobertura caiga sin que nadie lo note. Elige uno cercano al nivel actual del proyecto y súbelo poco a poco, en lugar de imponer un número alto de golpe que invite a escribir tests vacíos.",
      },
      { type: "h2", text: "Mutation testing: ¿tus tests detectan errores?" },
      {
        type: "term",
        term: "Mutation testing",
        definition: "una técnica que introduce errores pequeños a propósito en tu código (cambiar `>=` por `>`, un `+` por un `-`) y comprueba si algún test falla. Si ninguno falla, a tus tests se les escapó ese error.",
      },
      {
        type: "p",
        text: "Cada versión alterada se llama **mutante**. Si un test falla, el mutante «murió»: bien. Si todos los tests siguen pasando, el mutante «sobrevivió»: hay un error posible que tus tests no ven. En JavaScript y TypeScript, la herramienta más usada es Stryker, que funciona con Vitest. Es lenta, así que se suele correr sobre los módulos críticos o de vez en cuando, no en cada cambio.",
      },
      {
        type: "try",
        prompt: "Stryker cambia `if (compra >= 30000)` por `if (compra > 30000)` en el cálculo de envío y todos tus tests siguen pasando. ¿Qué test falta?",
        answer: "Falta probar el valor frontera exacto: una compra de 30.000. Con `>=` el envío es gratis y con `>` no, así que un test con 30.000 que espera envío 0 mataría al mutante. Es el mismo error de la lección sobre qué casos probar.",
      },
      {
        type: "check",
        question: "Dos módulos tienen 85 % de cobertura. En uno, el mutation testing muestra que sobreviven 3 de 100 mutantes; en el otro, 45 de 100. ¿Qué concluyes?",
        options: [
          "Que los dos están igual de bien probados, porque tienen la misma cobertura de líneas.",
          "Que los tests del segundo recorren el código pero detectan muchos menos errores: sus aserciones son débiles.",
          "Que el segundo módulo tiene más código, y por eso es normal que sobrevivan más mutantes.",
        ],
        answer: 1,
        explanation: "La cobertura dice que ambos se recorren igual. El mutation testing dice cuánto detectan esos tests. Que sobrevivan 45 mutantes indica aserciones débiles o casos frontera sin probar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus tests son útiles solo si se ejecutan siempre, no cuando alguien se acuerda. En la próxima lección vas a configurar la integración continua para que cada cambio pase por los tests antes de entrar al proyecto.",
      },
    ],
    keyTakeaways: [
      "La cobertura dice qué código se ejecutó en los tests, no si se comprobó bien.",
      "Úsala como mapa de huecos, con un umbral cercano al nivel actual del proyecto.",
      "La cobertura de ramas revela caminos sin probar mejor que la de líneas.",
      "El mutation testing introduce errores a propósito para medir si tus tests los detectan.",
    ],
  },
  {
    slug: "testing-tests-en-ci",
    title: "Los tests en CI",
    summary: "Haz que los tests corran solos en cada pull request: un pipeline con GitHub Actions, qué tests correr en cada momento y cómo mantenerlo rápido.",
    skillId: "testing",
    level: "intermedio",
    minutes: 8,
    module: "En el equipo y en producción",
    objective: "armar un pipeline que ejecute los tests en cada pull request y decidir qué tests correr en cada etapa para que siga siendo rápido.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo tiene buenos tests, pero se corren «cuando alguien se acuerda». Un viernes alguien sube un cambio sin correrlos porque estaba apurado. El lunes nadie sabe en qué momento se rompió la app. Los tests no sirven si dependen de la memoria de las personas.",
      },
      {
        type: "term",
        term: "Integración continua (CI)",
        definition: "la práctica de que, cada vez que alguien propone un cambio, un servidor descarga el código y ejecuta automáticamente los tests y otros controles.",
      },
      {
        type: "term",
        term: "Pipeline",
        definition: "la lista de pasos que ejecuta la CI en orden: instalar dependencias, correr los tests, construir la app. Si un paso falla, se detiene y avisa.",
      },
      { type: "h2", text: "Un pipeline mínimo" },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el control de seguridad de un aeropuerto: todo el que quiere subir al avión pasa por ahí, sin excepciones y sin importar el apuro. No depende de que cada pasajero se acuerde de revisarse a sí mismo.",
      },
      {
        type: "p",
        text: "Con GitHub Actions, el pipeline se describe en un archivo dentro de `.github/workflows/`. Este se ejecuta en cada pull request, es decir, cada propuesta de cambio:",
      },
      {
        type: "code",
        lang: "yaml",
        code: `name: tests
on: pull_request
jobs:
  tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npx vitest run   # unitarios e integración (el runner ya trae Docker)
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test`,
        caption: "Descarga el código, instala Node y las dependencias exactas, y ejecuta los tests de cada nivel.",
      },
      {
        type: "p",
        text: "Dos detalles importantes. `npm ci` instala exactamente las versiones del archivo de bloqueo (`package-lock.json`), así todos prueban lo mismo. Y `vitest run` ejecuta los tests una vez y termina, en lugar del modo que se queda mirando archivos. Para que la CI sirva, configura el repositorio para que **no se pueda unir** un cambio si el pipeline está en rojo.",
      },
      {
        type: "check",
        question: "El pipeline está en rojo en un pull request, pero el autor dice que «en su máquina pasa». ¿Qué es lo más razonable?",
        options: [
          "Unir el cambio igual, porque si en la máquina del autor funciona, el problema es del servidor de CI.",
          "Investigar la diferencia: dependencias, zona horaria, variables de entorno o un test flaky. La CI es el árbitro.",
          "Desactivar la CI para ese pull request y volver a activarla cuando el autor tenga tiempo de revisarla.",
        ],
        answer: 1,
        explanation: "La CI existe justamente para tener un entorno neutral y repetible. Si falla ahí y no en tu máquina, hay una diferencia real que puede aparecer también en producción.",
      },
      { type: "h2", text: "Cada test en su momento" },
      {
        type: "p",
        text: "No todo tiene que correr en cada momento. La idea es dar respuestas rápidas cuando estás programando y confianza completa antes de llegar a producción. **Staging** es una copia de producción que se usa para probar antes de publicar:",
      },
      {
        type: "diagram",
        caption: "Cuanto más cerca de producción, más completa la revisión; cuanto más cerca de quien programa, más rápida.",
        layout: "flow",
        nodes: [
          { label: "Tu computadora", sub: "unitarios en modo watch" },
          { label: "Pull request", sub: "unitarios, integración y e2e clave", highlight: true },
          { label: "Antes de desplegar", sub: "e2e completos en staging" },
          { label: "Tras desplegar", sub: "tests de humo en producción" },
        ],
      },
      {
        type: "term",
        term: "Test de humo",
        definition: "un puñado de comprobaciones rápidas que se corren justo después de desplegar, por ejemplo que la página principal cargue y que se pueda iniciar sesión, para detectar un despliegue roto.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Si la suite se vuelve lenta, hay herramientas antes de quitar tests: ejecutarlos en paralelo, guardar en caché las dependencias y dividir los e2e entre varias máquinas. Playwright lo hace con `--shard=1/4`, `--shard=2/4`…, cada máquina corre un cuarto de los tests.",
      },
      {
        type: "try",
        prompt: "Los tests de tu pull request tardan 35 minutos y el equipo empezó a unir cambios sin esperar. Propón tres medidas, ordenadas por impacto.",
        answer: "1) Revisar la pirámide: mover a unitarios o de API los e2e que prueban variantes, dejando en el pull request solo los e2e críticos. 2) Paralelizar y dividir los e2e entre máquinas (sharding). 3) Caché de dependencias y de los navegadores de Playwright. Y lo innegociable: proteger la rama para que no se pueda unir con la CI pendiente o en rojo.",
      },
      {
        type: "check",
        question: "¿Qué conviene ejecutar justo después de desplegar a producción?",
        options: [
          "La suite completa de e2e, incluidos los que crean y borran datos, para confirmar que todo funciona en producción.",
          "Unos pocos tests de humo que revisen lo vital (la app carga, se puede entrar) sin modificar datos reales.",
          "Nada: si pasó la CI, producción está bien, porque el código es exactamente el mismo que se probó.",
        ],
        answer: 1,
        explanation: "Producción puede fallar por cosas que la CI no ve: una variable de entorno, una migración, un certificado. Los tests de humo lo detectan en minutos. La suite completa en producción podría ensuciar o borrar datos reales.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con la CI en marcha, cada cambio pasa por tus tests. Ahora vas a sumar un tipo de test que muchos equipos olvidan y que protege a tus usuarios: los tests de seguridad.",
      },
    ],
    keyTakeaways: [
      "La CI ejecuta los tests en cada cambio propuesto, sin depender de la memoria de nadie.",
      "Protege la rama principal: un cambio con el pipeline en rojo no se une.",
      "Corre cada test en su momento: rápidos al programar, completos antes de desplegar, de humo después.",
      "Si la suite es lenta, revisa la pirámide, paraleliza y divide los e2e entre máquinas.",
    ],
  },
  {
    slug: "testing-tests-de-seguridad",
    title: "Tests de seguridad",
    summary: "Tests que protegen a tus usuarios: rutas sin sesión, acceso a datos de otra persona y entradas maliciosas, comprobados en cada cambio.",
    skillId: "testing",
    level: "avanzado",
    minutes: 7,
    module: "En el equipo y en producción",
    objective: "escribir tests que comprueben que una API exige sesión, impide ver datos de otros usuarios y responde bien a entradas maliciosas.",
    blocks: [
      {
        type: "p",
        text: "En una app de turnos médicos, cada paciente ve sus estudios en `/api/estudios/1534`. Alguien prueba cambiar el número por `1535` y ve los estudios de otra persona. La app tenía cientos de tests; ninguno probó qué pasa cuando alguien pide algo que no es suyo. Es uno de los errores de seguridad más comunes en APIs.",
      },
      {
        type: "term",
        term: "Autenticación",
        definition: "comprobar quién eres, por ejemplo con email y contraseña. Si falla, la respuesta típica es 401.",
      },
      {
        type: "term",
        term: "Autorización",
        definition: "comprobar si quien ya inició sesión tiene permiso para hacer esto en particular, como ver ese estudio. Si falla, se responde 403, o 404 para no revelar que el recurso existe.",
      },
      { type: "h2", text: "Probar los permisos, no solo el camino feliz" },
      {
        type: "callout",
        tone: "analogy",
        text: "En un edificio, la tarjeta de acceso en la entrada es la autenticación. Pero que puedas entrar al edificio no significa que puedas abrir cualquier oficina: eso es la autorización. Un test de seguridad prueba ambas puertas, y sobre todo la segunda, que es la que más se olvida.",
      },
      {
        type: "term",
        term: "IDOR (referencia directa insegura)",
        definition: "un fallo de autorización en el que basta cambiar un identificador en la petición, como el número del estudio, para acceder a datos de otra persona.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `describe("GET /api/estudios/:id", () => {
  it("sin sesión responde 401", async () => {
    const res = await request(app).get("/api/estudios/1");
    expect(res.status).toBe(401);
  });

  it("no deja ver el estudio de otro paciente", async () => {
    const estudioDeLuis = await crearEstudio({ paciente: "luis@ejemplo.com" });
    const tokenDeAna = await iniciarSesionComo("ana@ejemplo.com");

    const res = await request(app).get("/api/estudios/" + estudioDeLuis.id).set("Authorization", "Bearer " + tokenDeAna);

    expect(res.status).toBe(404);
  });
});`,
        caption: "El segundo test usa dos usuarios distintos: es la única forma de comprobar la autorización.",
      },
      {
        type: "p",
        text: "El patrón clave es tener **dos usuarios** en el test: uno es dueño del recurso y el otro intenta acceder. Repite este test para cada endpoint que devuelve o modifica datos de una persona: ver, editar y borrar. Un helper como `iniciarSesionComo` hace que escribirlo sea rápido.",
      },
      {
        type: "check",
        question: "Un endpoint para editar el perfil tiene un test que comprueba que Ana puede editar el suyo. ¿Qué test de seguridad le falta más urgentemente?",
        options: [
          "Uno que compruebe que Ana puede editar su perfil dos veces seguidas sin perder ninguno de los cambios.",
          "Uno que compruebe que Ana, con su sesión, no puede editar el perfil de Luis cambiando el id.",
          "Uno que compruebe que la edición es rápida aunque Ana suba una foto de perfil muy pesada.",
        ],
        answer: 1,
        explanation: "El caso feliz no prueba la autorización. El ataque real es usar una sesión válida sobre datos ajenos. Sin un test con dos usuarios, ese error pasa desapercibido.",
      },
      { type: "h2", text: "Entradas maliciosas" },
      {
        type: "p",
        text: "Las personas no solo mandan datos raros por error: a veces lo hacen a propósito. Tus tests pueden mandar lo que mandaría un atacante y comprobar que la app responde con calma: un error de validación claro (400), nunca un error interno (500) ni datos de más.",
      },
      {
        type: "list",
        items: [
          "Un texto con `' OR 1=1 --` en un buscador: la respuesta debe ser normal, sin resultados extra.",
          "Un nombre con `<script>`: al mostrarlo, debe verse como texto, no ejecutarse.",
          "Campos que el usuario no debería poder enviar, como `\"rol\": \"admin\"` al registrarse: deben ignorarse.",
          "Un archivo gigante o un JSON enorme: la API debe rechazarlo con un límite claro.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca uses datos reales de clientes ni secretos de producción en tus tests: los tests viven en el repositorio y los lee mucha gente. Usa datos inventados y cuentas de prueba. Y no muestres contraseñas ni tokens en los logs de la CI, que suelen ser visibles para todo el equipo.",
      },
      {
        type: "try",
        prompt: "Tienes `POST /api/registro`, que recibe nombre, email y contraseña. Escribe dos tests de seguridad para este endpoint.",
        answer: "Por ejemplo: 1) si el cuerpo incluye `rol: \"admin\"`, el usuario se crea con el rol normal (comprobándolo en la base); 2) la respuesta nunca incluye la contraseña ni su hash. Otros válidos: un email ya registrado no revela datos del usuario existente, y una contraseña muy corta se rechaza con 400.",
      },
      {
        type: "check",
        question: "Un test manda `' OR 1=1 --` al buscador de productos y la API responde 500. ¿Qué indica?",
        options: [
          "Nada grave: el buscador simplemente no encontró resultados y devolvió un error en lugar de una lista vacía.",
          "Que la entrada probablemente llega sin protección a la consulta SQL; hay que usar consultas parametrizadas.",
          "Que el test está mal escrito porque nadie busca eso, y conviene probar con nombres de productos reales.",
        ],
        answer: 1,
        explanation: "Un 500 ante ese texto sugiere que la entrada está rompiendo la consulta SQL, la señal típica de una inyección. Con consultas parametrizadas, ese texto es solo una búsqueda más, sin resultados.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu app es correcta y segura. Queda una pregunta que solo aparece con mucha gente a la vez: ¿aguanta? En la próxima lección vas a escribir una prueba de carga y leer sus resultados.",
      },
    ],
    keyTakeaways: [
      "Autenticación es saber quién eres; autorización, si puedes hacer esto en particular.",
      "Prueba la autorización con dos usuarios: uno dueño del recurso y otro que intenta acceder.",
      "Manda entradas maliciosas y exige respuestas tranquilas: 400, nunca 500 ni datos de más.",
      "Usa datos inventados en los tests; nunca datos reales ni secretos de producción.",
    ],
  },
  {
    slug: "testing-pruebas-de-carga",
    title: "Pruebas de carga",
    summary: "¿Tu app aguanta mucha gente a la vez? Escribe una prueba de carga con k6, lee el percentil 95 y fija umbrales que fallen como un test.",
    skillId: "testing",
    level: "avanzado",
    minutes: 8,
    module: "En el equipo y en producción",
    objective: "escribir una prueba de carga con k6, interpretar el percentil 95 de los tiempos de respuesta y fijar umbrales que la hagan fallar.",
    blocks: [
      {
        type: "p",
        text: "Tu tienda anuncia una semana de grandes ofertas. Todos los tests pasan. Llega el lunes, entran miles de personas a la vez y la página de productos tarda 20 segundos en cargar. Los tests funcionales prueban que algo funciona con un usuario; nadie probó qué pasa con miles al mismo tiempo.",
      },
      {
        type: "term",
        term: "Prueba de carga",
        definition: "un test que simula a mucha gente usando tu app a la vez para medir cuánto tarda en responder y cuántos errores aparecen.",
      },
      {
        type: "term",
        term: "Usuario virtual",
        definition: "un programa que imita a una persona usando la app: pide una página, espera un momento, pide otra. La prueba ejecuta muchos a la vez.",
      },
      { type: "h2", text: "Una prueba con k6" },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el ensayo general de un estadio antes de un partido grande: haces entrar a mucha gente por los torniquetes para ver dónde se forman filas. Mejor descubrir el cuello de botella en el ensayo que con el estadio lleno.",
      },
      {
        type: "p",
        text: "**k6** es una herramienta gratuita y de código abierto para pruebas de carga. Los escenarios se escriben en JavaScript y se ejecutan con `k6 run carga.js`:",
      },
      {
        type: "code",
        lang: "javascript",
        code: `import http from "k6/http";
import { check, sleep } from "k6";
export const options = {
  stages: [
    { duration: "1m", target: 50 }, // sube de 0 a 50 usuarios virtuales
    { duration: "3m", target: 50 }, // se mantiene en 50
    { duration: "30s", target: 0 }, // baja
  ],
  thresholds: { http_req_duration: ["p(95)<500"], http_req_failed: ["rate<0.01"] },
};
export default function () {
  const res = http.get("https://staging.mitienda.example/api/productos");
  check(res, { "responde 200": (r) => r.status === 200 });
  sleep(1); // una persona no hace clic sin parar
}`,
        caption: "Cada usuario virtual repite la función: pide productos, comprueba la respuesta y espera un segundo.",
      },
      {
        type: "p",
        text: "`stages` describe cómo crece la carga: subir poco a poco permite ver en qué punto la app empieza a sufrir. `thresholds` son los umbrales: si se superan, k6 termina con error, igual que un test que falla. Así puedes correrla en un pipeline.",
      },
      { type: "h2", text: "Leer los resultados: el percentil 95" },
      {
        type: "term",
        term: "Percentil 95 (p95)",
        definition: "el tiempo por debajo del cual quedan el 95 % de las respuestas. Si el p95 es 500 ms, 95 de cada 100 respuestas tardaron 500 ms o menos.",
      },
      {
        type: "p",
        text: "¿Por qué no mirar el promedio? Porque esconde a los que esperan mucho. Si 90 respuestas tardan 100 ms y 10 tardan 5 segundos, el promedio da unos 590 ms: parece aceptable, pero una de cada diez personas espera 5 segundos. El p95 muestra la experiencia de los que peor la pasan.",
      },
      {
        type: "check",
        question: "Una prueba muestra promedio de 180 ms y p95 de 3 segundos. ¿Qué significa para tus usuarios?",
        options: [
          "Que la app es rápida para todos, porque el promedio es bajo y el p95 solo mide casos raros.",
          "Que la mayoría tiene una buena experiencia, pero al menos 5 de cada 100 respuestas tardan 3 segundos o más.",
          "Que la prueba está mal hecha, porque el promedio y el p95 deberían ser parecidos si la carga es pareja.",
        ],
        answer: 1,
        explanation: "El promedio bajo esconde una cola de respuestas lentas. Que el p95 sea 3 segundos indica que un 5 % de las respuestas tarda eso o más: en una tienda con miles de visitas, son muchas personas.",
      },
      {
        type: "compare",
        caption: "Variantes de pruebas de rendimiento, según la pregunta",
        columns: ["Qué pregunta responde", "Cómo se hace"],
        rows: [
          { label: "Carga", values: ["¿Aguanta el uso esperado?", "La cantidad normal de usuarios, sostenida"] },
          { label: "Estrés", values: ["¿Dónde se rompe?", "Subir la carga hasta que falle"] },
          { label: "Pico", values: ["¿Aguanta una avalancha repentina?", "De pocos a muchos usuarios en segundos"] },
          { label: "Resistencia", values: ["¿Se degrada con las horas?", "Carga normal durante horas"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca lances una prueba de carga contra producción ni contra servicios de terceros sin acordarlo antes: para ellos es indistinguible de un ataque, y puedes dejar sin servicio a usuarios reales. Usa un entorno de pruebas (staging) lo más parecido posible a producción y simula los servicios externos.",
      },
      {
        type: "try",
        prompt: "Tu app de delivery espera, en la hora pico de un viernes, unas 200 personas pidiendo a la vez. ¿Qué umbrales pondrías en la prueba y qué endpoints probarías?",
        answer: "Por ejemplo: p95 de la búsqueda de restaurantes por debajo de 500 ms, p95 de crear pedido por debajo de 1 segundo y menos de 1 % de errores. Probaría el recorrido real (buscar, ver menú, crear pedido), no solo la página principal. Los números exactos se acuerdan con el equipo de producto según lo que se considere aceptable.",
      },
      {
        type: "check",
        question: "La prueba muestra que el p95 se dispara cuando se superan los 120 usuarios. ¿Qué es lo primero que haces?",
        options: [
          "Contratar servidores más grandes de inmediato, porque con más CPU y memoria el p95 debería volver a bajar.",
          "Mirar las métricas durante la prueba (base, CPU, consultas lentas) para encontrar el cuello de botella.",
          "Bajar el umbral de la prueba a 100 usuarios para que pase, ya que hoy nunca hay más que eso.",
        ],
        answer: 1,
        explanation: "Una prueba de carga dice dónde duele, no por qué. Muchas veces la causa es una consulta sin índice o un servicio externo lento, y agrandar servidores no lo arregla. Mide, encuentra la causa, corrige y vuelve a probar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Recorriste todos los niveles: de un test unitario a una prueba de carga. La última lección junta los errores más comunes que hacen que una suite se vuelva inútil con el tiempo, y cómo evitarlos en tu equipo.",
      },
    ],
    keyTakeaways: [
      "Una prueba de carga simula a mucha gente a la vez para medir tiempos y errores.",
      "Mira el percentil 95, no el promedio: muestra la experiencia de quienes más esperan.",
      "Los umbrales de k6 hacen que la prueba falle como un test y pueda correr en un pipeline.",
      "Prueba contra un entorno de staging, nunca contra producción ni terceros sin acordarlo.",
    ],
  },
  {
    slug: "testing-errores-comunes",
    title: "Errores comunes y cómo mantener la suite sana",
    summary: "Los errores que vuelven inútil una suite de tests: falsos verdes, tests olvidados con only, snapshots gigantes y tests que nadie corre.",
    skillId: "testing",
    level: "intermedio",
    minutes: 7,
    module: "En el equipo y en producción",
    objective: "detectar en una suite real los errores más comunes (falsos verdes, snapshots gigantes, tests saltados, estado compartido) y corregirlos.",
    blocks: [
      {
        type: "p",
        text: "Te unes a un equipo nuevo. El proyecto tiene 2.000 tests y la CI está en verde. En tu primera semana, un bug grave llega a producción. Al investigar descubres que la mitad de los tests de pagos estaban saltados con `.skip` desde hace meses, y nadie lo había notado. Una suite no se arruina de golpe: se arruina poco a poco.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una suite de tests es como un jardín: no se mantiene sola. Si nadie saca las malezas, cada semana hay un poco más, hasta que un día ya no se ven las plantas. Revisar los tests con la misma atención que el código es sacar las malezas a tiempo.",
      },
      { type: "h2", text: "Los errores que más se repiten" },
      {
        type: "compare",
        caption: "Errores frecuentes, cómo se notan y cómo se corrigen",
        columns: ["Cómo se nota", "Corrección"],
        rows: [
          { label: "Falso verde", values: ["Falta `await` o `expect`; pasa siempre", "Verlo fallar una vez; aserciones concretas"] },
          { label: "`.only` o `.skip` olvidados", values: ["Corren menos tests que antes", "Que la CI falle si encuentra `.only`"] },
          { label: "Estado compartido", values: ["Pasa solo, falla con otros", "Cada test prepara y limpia lo suyo"] },
          { label: "Tests de detalles internos", values: ["Se rompen con cada refactor", "Probar comportamiento visible"] },
          { label: "Bug sin test", values: ["El mismo error vuelve", "Test de regresión antes del arreglo"] },
        ],
      },
      {
        type: "p",
        text: "El de `.only` merece atención: sirve para correr un solo test mientras trabajas, pero si llega al repositorio, la CI ejecuta solo ese y todo lo demás deja de probarse en silencio. Playwright trae `forbidOnly` en su configuración, y Vitest, en CI, falla por defecto si encuentra un `.only`.",
      },
      {
        type: "check",
        question: "Un test de pagos falla y alguien lo marca con `.skip` «para destrabar el deploy». ¿Qué debería pasar después?",
        options: [
          "Nada: si el deploy salió y nadie se quejó, el problema del test de pagos se resolvió solo.",
          "Registrar un pendiente con responsable para investigarlo; un `.skip` sin seguimiento es un agujero permanente.",
          "Borrar el test para que no moleste en el próximo deploy, ya que de todos modos estaba saltado.",
        ],
        answer: 1,
        explanation: "Saltar un test puede ser una decisión válida en una urgencia, pero tiene que ser temporal y visible. Sin un responsable, ese `.skip` queda para siempre y el comportamiento deja de estar protegido.",
      },
      { type: "h2", text: "Snapshots: útiles y peligrosos" },
      {
        type: "term",
        term: "Snapshot",
        definition: "una foto del resultado de tu código que el test guarda la primera vez y compara en cada ejecución. Si el resultado cambia, el test falla y te muestra la diferencia.",
      },
      {
        type: "p",
        text: "Los snapshots son cómodos para resultados pequeños y estables, como el texto de un recibo. El problema aparece con snapshots enormes, de cientos de líneas: cuando fallan, nadie lee la diferencia, se actualizan con `vitest -u` sin mirar y el test termina aprobando cualquier cosa.",
      },
      {
        type: "code",
        lang: "typescript",
        code: `// ✅ Snapshot pequeño, dentro del test: se revisa en el code review
it("arma la línea del recibo", () => {
  expect(lineaRecibo({ producto: "Café", cantidad: 2, precio: 1500 }))
    .toMatchInlineSnapshot(\`"2 x Café ........ $ 3.000"\`);
});

// ❌ Snapshot de toda la página: 400 líneas que nadie lee
it("renderiza el checkout", () => {
  expect(renderizarCheckout(pedido)).toMatchSnapshot();
});`,
        caption: "`toMatchInlineSnapshot` escribe el resultado dentro del propio test la primera vez que corre.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Antes de actualizar un snapshot, lee la diferencia como si fuera código nuevo. Si no puedes explicar por qué cambió, no lo actualices: puede ser justo el error que el test vino a atrapar.",
      },
      { type: "h2", text: "Hábitos de un equipo con buenos tests" },
      {
        type: "list",
        items: [
          "Los tests se revisan en el code review con el mismo cuidado que el código.",
          "Cada bug corregido trae su test de regresión.",
          "La suite que corre en cada pull request se mantiene en pocos minutos.",
          "Los tests flaky y saltados tienen responsable y fecha, y se revisan con frecuencia.",
        ],
      },
      {
        type: "try",
        prompt: "Revisas un pull request con este test: `it(\"procesa el pedido\", async () => { procesarPedido(pedido); expect(true).toBe(true); })`. Escribe el comentario que dejarías.",
        answer: "Algo así: «Este test pasa siempre: no espera la promesa (falta `await`) y la aserción `expect(true).toBe(true)` no comprueba nada del pedido. Propongo `await procesarPedido(pedido)` y comprobar el efecto visible, por ejemplo que el estado pasó a «pagado» y que se envió la confirmación. Y verlo fallar una vez antes de aprobarlo.»",
      },
      {
        type: "check",
        question: "Después de un cambio de diseño, falla un snapshot de 300 líneas. ¿Qué es lo más sano a largo plazo?",
        options: [
          "Actualizarlo con `-u` sin revisar, porque el diseño cambió y el snapshot nuevo es por definición el correcto.",
          "Revisar la diferencia y, si el snapshot es tan grande que nadie lo lee, cambiarlo por aserciones concretas.",
          "Borrar todos los snapshots del proyecto y probar el diseño solo a mano antes de cada versión.",
        ],
        answer: 1,
        explanation: "Un snapshot gigante que se actualiza a ciegas no protege nada. Lo sano es probar explícitamente lo que importa (el total, el botón de pago, el mensaje de error) y dejar snapshots solo para resultados pequeños que alguien realmente lee.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya sabes qué probar, cómo probarlo en cada nivel y cómo mantener la suite sana en un equipo. El siguiente paso es aplicarlo en tu lenguaje: las rutas de cada tecnología en Forja tienen su lección de testing con sus herramientas propias.",
      },
    ],
    keyTakeaways: [
      "Una suite se arruina poco a poco: tests saltados, falsos verdes y snapshots que nadie lee.",
      "Haz que la CI falle si encuentra un `.only`, y da seguimiento a cada `.skip`.",
      "Usa snapshots pequeños y legibles; reemplaza los gigantes por aserciones concretas.",
      "Revisa los tests en el code review y acompaña cada bug corregido con su test de regresión.",
    ],
  },
];

export default lessons;
