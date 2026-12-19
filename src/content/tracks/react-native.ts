import type { Lesson, Track } from "../types";
import parteA from "./react-native/parte-a";
import parteB from "./react-native/parte-b";
import parteC from "./react-native/parte-c";

/** Orden del temario (formato guiado). Plan: docs/curriculum/react-native.md */
const order = [
  // Primeros pasos
  "react-native-que-es-react-native",
  "react-native-tu-primer-proyecto-con-expo",
  "react-native-view-text-e-image",
  "react-native-estilos-y-flexbox",
  "react-native-pressable-y-textinput",
  // Pantallas de verdad
  "react-native-pantallas-que-se-adaptan",
  "react-native-listas-con-flatlist",
  "react-native-listas-rapidas-y-flashlist",
  // Navegar entre pantallas
  "react-native-navegacion-con-expo-router",
  "react-native-tabs-modales-y-rutas-protegidas",
  // Datos y dispositivo
  "react-native-datos-remotos-con-tanstack-query",
  "react-native-red-movil-y-ciclo-de-vida",
  "react-native-guardar-datos-en-el-telefono",
  "react-native-apps-offline-first",
  "react-native-permisos-y-apis-del-dispositivo",
  // Por dentro y con fluidez
  "react-native-como-funciona-por-dentro",
  "react-native-animaciones-con-reanimated",
  "react-native-gestos-que-siguen-al-dedo",
  // En producción
  "react-native-rendimiento-medir-y-optimizar",
  "react-native-testing-de-la-app",
  "react-native-seguridad-secretos-y-tokens",
  "react-native-deep-links-seguros",
  "react-native-publicar-con-eas-y-ota",
  "react-native-errores-comunes-y-actualizaciones",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "react-native",
  title: "React Native desde cero",
  description:
    "Crea apps para iPhone y Android con React Native y Expo, paso a paso: pantallas, listas, navegación, datos sin conexión, animaciones, testing, seguridad y publicación.",
  kind: "tecnologia",
  format: "guiado",
  icon: "📱",
  skillIds: ["react-native"],
  fastTrack: {
    fromSlug: "react-native-datos-remotos-con-tanstack-query",
    note: "Si ya armaste pantallas con View, Text, estilos y FlatList, y navegaste con Expo Router, empieza por los datos remotos: desde ahí la ruta cubre red móvil, offline, permisos, hilos, animaciones y todo lo de producción.",
  },
  legacySlugs: {
    "react-native-arquitectura-nueva-jsi-fabric": "react-native-como-funciona-por-dentro",
    "react-native-expo-vs-bare-y-entorno": "react-native-tu-primer-proyecto-con-expo",
    "react-native-componentes-core-y-estilos-flexbox": "react-native-estilos-y-flexbox",
    "react-native-listas-flatlist-rendimiento": "react-native-listas-con-flatlist",
    "react-native-navegacion-expo-router": "react-native-navegacion-con-expo-router",
    "react-native-estado-y-datos-remotos": "react-native-datos-remotos-con-tanstack-query",
    "react-native-apis-de-plataforma-y-permisos": "react-native-permisos-y-apis-del-dispositivo",
    "react-native-almacenamiento-offline": "react-native-apps-offline-first",
    "react-native-animaciones-reanimated-y-gestos": "react-native-animaciones-con-reanimated",
    "react-native-rendimiento-y-perfilado": "react-native-rendimiento-medir-y-optimizar",
    "react-native-testing-publicacion-y-ota": "react-native-testing-de-la-app",
    "react-native-seguridad-almacenamiento-seguro-deep-links": "react-native-seguridad-secretos-y-tokens",
  },
  // Las lecciones que todavía no existen se omiten (el validador exige el temario completo).
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
