import type { QuizQuestion } from "../types";

const questions: QuizQuestion[] = [
  {
    id: "ed-01",
    skillId: "estructuras-datos",
    difficulty: 1,
    prompt: "¿Qué principio sigue una pila (stack)?",
    options: [
      "Primero en entrar, primero en salir (FIFO)",
      "Los elementos salen ordenados de menor a mayor",
      "Último en entrar, primero en salir (LIFO)",
      "Se accede a cualquier elemento por su clave",
    ],
    answer: 2,
    explanation: "En una pila solo se añade y se quita por la cima, así que el último elemento apilado es el primero en salir.",
  },
  {
    id: "ed-02",
    skillId: "estructuras-datos",
    difficulty: 1,
    prompt: "¿Qué estructura es la más adecuada para procesar tareas en el orden en que llegan?",
    options: ["Una cola", "Una pila", "Un árbol binario", "Un conjunto (Set)"],
    answer: 0,
    explanation: "Una cola es FIFO: los elementos salen en el mismo orden en que entraron.",
  },
  {
    id: "ed-03",
    skillId: "estructuras-datos",
    difficulty: 1,
    prompt: "¿Cuál es el coste típico de acceder a un elemento de un array por su índice?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    answer: 3,
    explanation: "La posición en memoria se calcula directamente a partir del índice, así que el acceso es constante.",
  },
  {
    id: "ed-04",
    skillId: "estructuras-datos",
    difficulty: 2,
    prompt:
      "Dentro de un bucle sobre n pedidos buscas el cliente de cada uno con `clientes.find(...)` sobre un array de m clientes. ¿Qué mejora es más eficaz?",
    options: [
      "Ordenar el array de pedidos antes del bucle",
      "Construir antes un Map de clientes por id y consultarlo dentro del bucle",
      "Cambiar `find` por `filter`",
      "Recorrer el array de clientes de atrás hacia delante",
    ],
    answer: 1,
    explanation:
      "Un Map permite buscar por clave en O(1) promedio, con lo que el total pasa de O(n·m) a O(n + m).",
  },
  {
    id: "ed-05",
    skillId: "estructuras-datos",
    difficulty: 2,
    prompt: "¿Qué recorrido encuentra el camino con menos aristas entre dos nodos de un grafo no ponderado?",
    options: [
      "Búsqueda en profundidad (DFS)",
      "Recorrido en orden (in-order)",
      "Búsqueda en anchura (BFS)",
      "Ordenamiento topológico",
    ],
    answer: 2,
    explanation: "BFS explora por niveles, así que la primera vez que alcanza el destino lo hace por el camino más corto en saltos.",
  },
  {
    id: "ed-06",
    skillId: "estructuras-datos",
    difficulty: 2,
    prompt: "¿Por qué usar `shift()` sobre un array grande en JavaScript es una mala implementación de cola?",
    options: [
      "Porque `shift()` es O(n): desplaza todos los elementos restantes",
      "Porque `shift()` elimina el último elemento en lugar del primero",
      "Porque `shift()` no existe en arrays",
      "Porque `shift()` ordena el array cada vez que se llama",
    ],
    answer: 0,
    explanation:
      "Quitar el primer elemento obliga a reindexar el resto, por lo que cada operación cuesta O(n) en lugar de O(1).",
  },
  {
    id: "ed-07",
    skillId: "estructuras-datos",
    difficulty: 3,
    prompt: "Insertas en un árbol binario de búsqueda sin autoequilibrado los valores 1, 2, 3, ..., n en ese orden. ¿Cuánto cuesta después buscar un valor?",
    options: [
      "O(1), porque los valores están ordenados",
      "O(log n), como en cualquier árbol binario de búsqueda",
      "O(n log n)",
      "O(n), porque el árbol degenera en una lista",
    ],
    answer: 3,
    explanation:
      "Cada valor nuevo va siempre a la derecha, así que el árbol queda como una cadena de altura n y la búsqueda es lineal.",
  },
  {
    id: "ed-08",
    skillId: "estructuras-datos",
    difficulty: 3,
    prompt: "Necesitas determinar en qué orden compilar módulos que dependen unos de otros. ¿Cómo modelarías el problema?",
    options: [
      "Como una pila de módulos ordenada alfabéticamente",
      "Como un grafo dirigido acíclico y aplicarías un ordenamiento topológico",
      "Como un hash map de módulos sin relaciones entre ellos",
      "Como un árbol binario de búsqueda ordenado por tamaño de archivo",
    ],
    answer: 1,
    explanation:
      "Las dependencias forman un DAG, y el ordenamiento topológico produce un orden en el que cada módulo va después de aquellos de los que depende.",
  },
];

export default questions;
