import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "test-01",
    skillId: "testing",
    difficulty: 1,
    prompt: "Según la pirámide de testing, ¿de qué tipo de tests deberías tener más?",
    options: ["End-to-end", "Manuales", "Unitarios", "De carga"],
    answer: 2,
    explanation: "La base de la pirámide son los tests unitarios: rápidos, baratos y precisos al señalar fallos.",
  },
  {
    id: "test-02",
    skillId: "testing",
    difficulty: 1,
    prompt: "¿Qué significan las tres fases del patrón Arrange, Act, Assert?",
    options: [
      "Preparar los datos, ejecutar el código y comprobar el resultado",
      "Escribir el test, ejecutarlo y borrarlo",
      "Analizar, actualizar y archivar",
      "Ordenar los tests, agruparlos y ejecutarlos en paralelo",
    ],
    answer: 0,
    explanation: "Cada test prepara su contexto, ejecuta el comportamiento bajo prueba y verifica que el resultado sea el esperado.",
  },
  {
    id: "test-03",
    skillId: "testing",
    difficulty: 1,
    prompt: "¿Cuál es el orden correcto del ciclo de TDD?",
    options: [
      "Verde, rojo, refactor",
      "Refactor, rojo, verde",
      "Código, test, despliegue",
      "Rojo, verde, refactor",
    ],
    answer: 3,
    explanation: "Primero un test que falla (rojo), luego el código mínimo para pasarlo (verde) y después mejorar el código (refactor).",
  },
  {
    id: "test-04",
    skillId: "testing",
    difficulty: 2,
    prompt: "¿Qué es un test flaky?",
    options: [
      "Un test que tarda más de un minuto",
      "Un test que pasa o falla de forma intermitente sin que cambie el código",
      "Un test sin aserciones",
      "Un test que prueba varias funciones a la vez",
    ],
    answer: 1,
    explanation: "Un test flaky da resultados distintos con el mismo código, normalmente por esperas fijas, datos compartidos o dependencias externas.",
  },
  {
    id: "test-05",
    skillId: "testing",
    difficulty: 2,
    prompt: "¿Por qué es importante ver fallar un test antes de escribir el código que lo hace pasar?",
    options: [
      "Porque los frameworks de testing lo exigen",
      "Porque así el test se ejecuta más rápido",
      "Porque confirma que el test es capaz de detectar la ausencia del comportamiento",
      "Porque mejora la cobertura de código",
    ],
    answer: 2,
    explanation: "Un test que nunca ha fallado podría pasar por accidente, por ejemplo por una aserción mal escrita o ausente.",
  },
  {
    id: "test-06",
    skillId: "testing",
    difficulty: 2,
    prompt: "Tu app usa PostgreSQL en producción. ¿Qué base de datos conviene usar en los tests de integración?",
    options: [
      "PostgreSQL, por ejemplo levantado en un contenedor para los tests",
      "SQLite en memoria, porque es más rápida",
      "Ninguna: hay que simular todas las consultas con mocks",
      "La base de datos de producción, para usar datos reales",
    ],
    answer: 0,
    explanation: "Usar la misma tecnología que en producción detecta diferencias reales de SQL y comportamiento sin poner en riesgo los datos reales.",
  },
  {
    id: "test-07",
    skillId: "testing",
    difficulty: 3,
    prompt:
      "Tras refactorizar una clase sin cambiar su comportamiento, fallan muchos tests porque verificaban cada llamada interna con mocks. ¿Qué indica esto?",
    options: [
      "Que el refactor introdujo bugs y debe deshacerse",
      "Que hacen falta todavía más mocks",
      "Que la cobertura era insuficiente",
      "Que los tests estaban acoplados a la implementación en lugar de al comportamiento",
    ],
    answer: 3,
    explanation: "Los buenos tests prueban comportamiento observable; si se rompen con un refactor que no lo cambia, están atados a detalles internos.",
  },
  {
    id: "test-08",
    skillId: "testing",
    difficulty: 3,
    prompt: "¿Cuál es la mejor forma de esperar a que aparezca un elemento en un test e2e?",
    options: [
      "Añadir una espera fija de varios segundos antes de comprobarlo",
      "Usar una espera basada en una condición, como que el elemento sea visible",
      "Relanzar el test hasta que pase",
      "Desactivar las animaciones y comprobarlo inmediatamente",
    ],
    answer: 1,
    explanation: "Las esperas basadas en condiciones se adaptan al tiempo real de la aplicación, mientras que las fijas son lentas y siguen siendo inestables.",
  },
];

export default questions;
