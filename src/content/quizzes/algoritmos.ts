import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "alg-01",
    skillId: "algoritmos",
    difficulty: 1,
    prompt: "¿Qué describe la notación Big O?",
    options: [
      "El tiempo exacto en segundos que tarda un programa",
      "La cantidad de líneas de código de un algoritmo",
      "Cómo crece el trabajo de un algoritmo según aumenta el tamaño de la entrada",
      "El lenguaje de programación más eficiente para un problema",
    ],
    answer: 2,
    explanation: "Big O describe la tasa de crecimiento del coste en función de n, ignorando constantes y detalles del hardware.",
  },
  {
    id: "alg-02",
    skillId: "algoritmos",
    difficulty: 1,
    prompt: "¿Qué requisito debe cumplir una lista para aplicar búsqueda binaria?",
    options: [
      "Estar ordenada",
      "Tener un número par de elementos",
      "No contener números negativos",
      "Estar almacenada en un hash map",
    ],
    answer: 0,
    explanation: "La búsqueda binaria descarta la mitad de los datos en cada paso, lo cual solo es válido si están ordenados.",
  },
  {
    id: "alg-03",
    skillId: "algoritmos",
    difficulty: 1,
    prompt: "¿Cuál es la complejidad de dos bucles anidados que recorren completos la misma lista de n elementos?",
    options: ["O(n)", "O(log n)", "O(2n)", "O(n²)"],
    answer: 3,
    explanation: "Por cada uno de los n elementos del bucle externo se recorren n en el interno, lo que da n × n operaciones.",
  },
  {
    id: "alg-04",
    skillId: "algoritmos",
    difficulty: 2,
    prompt: "Un algoritmo hace `3n + 100` operaciones y luego `n² / 2` más. ¿Cuál es su complejidad?",
    options: ["O(n)", "O(n²)", "O(3n + n²)", "O(100)"],
    answer: 1,
    explanation: "Los pasos consecutivos se suman y domina el término de mayor crecimiento; las constantes se ignoran.",
  },
  {
    id: "alg-05",
    skillId: "algoritmos",
    difficulty: 2,
    prompt: "En JavaScript, ¿qué devuelve `[10, 9, 1].sort()`?",
    options: ["[1, 9, 10]", "[10, 9, 1]", "[1, 10, 9]", "[9, 10, 1]"],
    answer: 2,
    explanation:
      "Sin función de comparación, `sort` compara los elementos como texto, y \"10\" va antes que \"9\". Para números usa `(a, b) => a - b`.",
  },
  {
    id: "alg-06",
    skillId: "algoritmos",
    difficulty: 2,
    prompt: "¿Qué característica distingue a merge sort frente a quicksort?",
    options: [
      "Merge sort garantiza O(n log n) en el peor caso y es estable",
      "Merge sort no necesita memoria adicional",
      "Merge sort es O(n) en el peor caso",
      "Merge sort solo funciona con números enteros",
    ],
    answer: 0,
    explanation:
      "Merge sort siempre es O(n log n) y conserva el orden de elementos iguales, a cambio de memoria extra; quicksort puede degradar a O(n²).",
  },
  {
    id: "alg-07",
    skillId: "algoritmos",
    difficulty: 3,
    prompt: "Aproximadamente, ¿cuántas comparaciones necesita como máximo una búsqueda binaria sobre mil millones de elementos ordenados?",
    options: ["Unas 1.000", "Unas 500 millones", "Unas 30", "Unas 1.000 millones"],
    answer: 2,
    explanation: "log₂(10⁹) es aproximadamente 30, porque cada comparación divide el espacio de búsqueda a la mitad.",
  },
  {
    id: "alg-08",
    skillId: "algoritmos",
    difficulty: 3,
    prompt:
      "Una búsqueda binaria usa `while (izq < der)` y en la rama «menor» hace `izq = medio`. ¿Qué problema puede aparecer?",
    options: [
      "Ninguno, es una variante equivalente",
      "Solo funciona con listas de tamaño impar",
      "Devuelve siempre el primer elemento de la lista",
      "Puede quedarse en un bucle infinito y no examinar el último candidato",
    ],
    answer: 3,
    explanation:
      "Si `izq` no avanza más allá de `medio`, el intervalo puede dejar de reducirse; además, con `<` se omite el caso en que izq y der coinciden.",
  },
];

export default questions;
