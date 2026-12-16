import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "prog-01",
    skillId: "programacion",
    difficulty: 1,
    prompt: "¿Qué describe mejor la actividad de programar?",
    options: [
      "Memorizar la sintaxis de un lenguaje de programación",
      "Describir con precisión un proceso para que una máquina lo ejecute",
      "Escribir la mayor cantidad de código posible en poco tiempo",
      "Configurar el hardware de una computadora",
    ],
    answer: 1,
    explanation:
      "Programar consiste en expresar un proceso de forma precisa y sin ambigüedades; el lenguaje es solo la herramienta para hacerlo.",
  },
  {
    id: "prog-02",
    skillId: "programacion",
    difficulty: 1,
    prompt: "En TypeScript, ¿qué palabra clave usarías por defecto para declarar una variable que no se va a reasignar?",
    options: ["var", "let", "static", "const"],
    answer: 3,
    explanation:
      "`const` impide reasignar la variable y comunica la intención; `let` se reserva para valores que deben cambiar.",
  },
  {
    id: "prog-03",
    skillId: "programacion",
    difficulty: 1,
    prompt: "¿Qué tipo de valor produce una comparación como `edad >= 18`?",
    options: ["Un booleano", "Un número", "Una cadena de texto", "Un valor nulo"],
    answer: 0,
    explanation: "Toda comparación se evalúa como `true` o `false`, es decir, un booleano.",
  },
  {
    id: "prog-04",
    skillId: "programacion",
    difficulty: 2,
    prompt: "En JavaScript, ¿cuál es el resultado de `\"5\" + 1`?",
    options: ["6", "\"6\"", "\"51\"", "Un error de tipos"],
    answer: 2,
    explanation:
      "Con el operador `+`, si uno de los operandos es texto, JavaScript convierte el otro a texto y concatena, dando \"51\".",
  },
  {
    id: "prog-05",
    skillId: "programacion",
    difficulty: 2,
    prompt: "¿Cuál de estas funciones es pura?",
    options: [
      "Una que guarda un registro en la base de datos y devuelve su id",
      "Una que devuelve la suma de los dos números que recibe",
      "Una que devuelve la fecha y hora actuales",
      "Una que incrementa un contador global cada vez que se llama",
    ],
    answer: 1,
    explanation:
      "Una función pura depende solo de sus parámetros y no produce efectos secundarios; las demás leen o modifican estado externo.",
  },
  {
    id: "prog-06",
    skillId: "programacion",
    difficulty: 2,
    prompt: "¿Cuál es la causa más habitual de un bucle `while` infinito?",
    options: [
      "Usar demasiadas variables dentro del bucle",
      "Declarar el bucle dentro de una función",
      "Usar `const` para la variable de la condición",
      "Que nada dentro del bucle haga que la condición llegue a ser falsa",
    ],
    answer: 3,
    explanation:
      "Si en cada iteración no cambia nada que acerque la condición a ser falsa, el bucle nunca termina.",
  },
  {
    id: "prog-07",
    skillId: "programacion",
    difficulty: 3,
    prompt:
      "Una función `procesarPedido` valida los datos, calcula el total, guarda en la base de datos y envía un email. ¿Cuál es la mejor refactorización para facilitar su testeo?",
    options: [
      "Extraer la validación y el cálculo como funciones puras, y dejar los efectos en una función orquestadora pequeña",
      "Unir todo en una sola expresión para reducir líneas",
      "Mover los datos del pedido a variables globales para no pasar parámetros",
      "Añadir comentarios explicando cada paso sin cambiar la estructura",
    ],
    answer: 0,
    explanation:
      "Separar la lógica pura de los efectos secundarios permite probar la validación y el cálculo sin base de datos ni email.",
  },
  {
    id: "prog-08",
    skillId: "programacion",
    difficulty: 3,
    prompt:
      "Una función clasifica temperaturas con `if (t < 0)`, `else if (t < 20)` y `else if (t < 30)`. ¿Qué conjunto de entradas es más valioso para comprobarla?",
    options: [
      "Valores aleatorios entre 0 y 100",
      "Solo un valor típico, como 25",
      "Los valores frontera 0, 20 y 30, y valores justo por debajo de cada uno",
      "Únicamente valores negativos muy grandes",
    ],
    answer: 2,
    explanation:
      "Los errores suelen estar en los límites entre ramas, así que los valores frontera y sus vecinos son los casos más informativos.",
  },
];

export default questions;
