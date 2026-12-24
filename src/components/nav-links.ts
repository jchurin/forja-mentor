// Datos de navegación (sin "use client"): los usan componentes de servidor y de cliente.
export const appLinks = [
  { href: "/app", label: "Inicio", icon: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" },
  { href: "/aprender", label: "Aprender", icon: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7" },
  { href: "/app/plan", label: "Plan", icon: "M4 20l5-14 5 9 3-5 3 10M3 20h18" },
  { href: "/app/evaluaciones", label: "Evaluar", icon: "M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" },
  { href: "/app/reportes", label: "Reportes", icon: "M4 20V10M10 20V4M16 20v-7M22 20H2" },
];

/** Destinos que no entran en la barra inferior: van en el sidebar y en el menú del encabezado en mobile. */
export const moreLinks = [
  { href: "/app/repaso", label: "Repaso", icon: "M4 12a8 8 0 1 0 2.3-5.7M4 4v5h5" },
  { href: "/app/liga", label: "Liga", icon: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4" },
  { href: "/app/logros", label: "Logros", icon: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14 7 22l5-3 5 3-1.5-8" },
  { href: "/app/tienda", label: "Tienda", icon: "M3 7h18l-2 13H5zM8 7a4 4 0 0 1 8 0" },
  { href: "/roadmap", label: "Roadmap", icon: "M5 12h14M12 5l7 7-7 7" },
  { href: "/mentor", label: "Mentor", icon: "M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 21a8 8 0 0 1 16 0" },
];
