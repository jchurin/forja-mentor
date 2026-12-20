import type { Lesson, Track } from "../types";
import parteA from "./git-colaboracion/parte-a";
import parteB from "./git-colaboracion/parte-b";
import parteC from "./git-colaboracion/parte-c";

/** Orden del temario (formato guiado). Cada lección vive en uno de los archivos de ./git-colaboracion/. Plan: docs/curriculum/git-colaboracion.md */
const order = [
  // Primeros pasos
  "git-que-es-y-por-que-existe",
  "git-tu-primer-repositorio",
  "git-staging-y-commits-atomicos",
  "git-gitignore-que-no-versionar",
  // Cómo piensa Git
  "git-por-dentro-instantaneas-y-hashes",
  "git-ramas-y-head",
  "git-merge-integrar-ramas",
  "git-resolver-conflictos",
  // Trabajar en equipo
  "git-remotos-clone-y-fetch",
  "git-pull-push-y-upstream",
  "git-rebase-y-force-with-lease",
  "git-pull-requests-y-code-review",
  "git-proteger-main-y-hooks",
  // Cuando algo sale mal
  "git-deshacer-restore-y-reset",
  "git-revert-y-reflog",
  "git-stash-y-worktree",
  // Investigar y pulir la historia
  "git-leer-la-historia",
  "git-bisect-encontrar-el-error",
  "git-rebase-interactivo",
  // En producción
  "git-flujos-de-trabajo",
  "git-releases-tags-y-hotfixes",
  "git-secretos-y-firmas",
  "git-repos-grandes-y-rendimiento",
  "git-errores-comunes-y-como-salir",
];

const bySlug = new Map<string, Lesson>([...parteA, ...parteB, ...parteC].map((l) => [l.slug, l]));

const track: Track = {
  slug: "git-colaboracion",
  title: "Git desde cero: historia, ramas y trabajo en equipo",
  description:
    "Aprende Git sin experiencia previa: guarda tu trabajo, usa ramas, colabora con pull requests y arregla errores sin miedo, hasta trabajar como en un equipo real.",
  kind: "tecnologia",
  format: "guiado",
  icon: "🌿",
  skillIds: ["git"],
  fastTrack: {
    fromSlug: "git-rebase-y-force-with-lease",
    note: "Si ya usas add, commit, push y pull a diario y hiciste algún merge, empieza por rebase: desde ahí aparece lo que hace falta para trabajar cómodo en equipo.",
  },
  legacySlugs: {
    "modelo-mental-de-git-y-commits": "git-por-dentro-instantaneas-y-hashes",
    "git-staging-area-configuracion-y-gitignore": "git-staging-y-commits-atomicos",
    "ramas-merge-y-rebase-en-git": "git-merge-integrar-ramas",
    "git-remotos-fetch-pull-y-push": "git-pull-push-y-upstream",
    "git-rebase-interactivo-e-historia-limpia": "git-rebase-interactivo",
    "git-inspeccionar-historia-log-blame-bisect": "git-leer-la-historia",
    "git-deshacer-cambios-reset-revert-restore-reflog": "git-deshacer-restore-y-reset",
    "git-stash-cherry-pick-y-worktrees": "git-stash-y-worktree",
    "git-flujos-de-trabajo-trunk-based-y-gitflow": "git-flujos-de-trabajo",
    "git-repositorios-grandes-y-monorepos": "git-repos-grandes-y-rendimiento",
    "pull-requests-y-code-review": "git-pull-requests-y-code-review",
    "git-seguridad-hooks-firmas-y-secretos": "git-secretos-y-firmas",
  },
  lessons: order.map((s) => bySlug.get(s)).filter((l): l is Lesson => l !== undefined),
};

export default track;
