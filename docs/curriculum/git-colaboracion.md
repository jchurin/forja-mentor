# Git desde cero: historia, ramas y trabajo en equipo

**Para quién:** personas que nunca usaron Git (o que lo usan copiando comandos sin entenderlos) y quieren trabajar con código junto a otras personas en un equipo real.  
**Al terminar vas a poder:** guardar tu trabajo en commits claros y atómicos; crear ramas, integrarlas y resolver conflictos sin miedo; colaborar con remotos, pull requests y revisiones de código; deshacer casi cualquier error (incluso en `main` publicada) y encontrar el commit que rompió algo; y aplicar las prácticas de producción: flujos de trabajo, releases con tags, ramas protegidas, secretos fuera del historial y repositorios grandes que siguen siendo rápidos.  
**Antes conviene:** saber usar una terminal básica (moverte entre carpetas y ejecutar comandos). La ruta de Bash de Forja ayuda, pero no es obligatoria.  
**Duración estimada:** 3 horas y 11 minutos (191 minutos).

## Temario

### Primeros pasos
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 1 | `git-que-es-y-por-que-existe` Qué es Git y por qué existe | Al terminar vas a poder explicar qué problema resuelve el control de versiones, instalar Git y configurar tu nombre y correo. | 6 | — |
| 2 | `git-tu-primer-repositorio` Tu primer repositorio y tu primer commit | Al terminar vas a poder crear un repositorio, guardar cambios en commits con buenos mensajes y ver la historia. | 8 | — |
| 3 | `git-staging-y-commits-atomicos` La staging area y los commits atómicos | Al terminar vas a poder elegir con `git add -p` qué entra en cada commit y revisar lo preparado antes de confirmarlo. | 8 | — |
| 4 | `git-gitignore-que-no-versionar` Qué no va en el repositorio: .gitignore | Al terminar vas a poder escribir un `.gitignore`, dejar de versionar un archivo subido por error y saber por qué un secreto subido hay que rotarlo. | 7 | — |

### Cómo piensa Git
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 5 | `git-por-dentro-instantaneas-y-hashes` Por dentro: instantáneas y hashes | Al terminar vas a poder explicar qué guarda un commit, qué es su hash y por qué la historia no se puede cambiar sin que se note. | 8 | — |
| 6 | `git-ramas-y-head` Ramas y HEAD: etiquetas que se mueven | Al terminar vas a poder crear ramas, moverte entre ellas y salir de un «detached HEAD» sin perder commits. | 7 | — |
| 7 | `git-merge-integrar-ramas` Integrar ramas con merge | Al terminar vas a poder predecir si un merge será fast-forward o de tres vías y elegir entre merge normal, `--no-ff` y `--squash`. | 8 | — |
| 8 | `git-resolver-conflictos` Resolver conflictos con método | Al terminar vas a poder leer los marcadores de un conflicto, resolverlo con intención y terminar o abortar la operación. | 8 | — |

### Trabajar en equipo
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 9 | `git-remotos-clone-y-fetch` Remotos: clone, fetch y origin/main | Al terminar vas a poder clonar un repositorio, traer novedades con `fetch` sin tocar tu trabajo y saber cuántos commits vas adelante o atrás. | 8 | — |
| 10 | `git-pull-push-y-upstream` Pull, push y la rama upstream | Al terminar vas a poder publicar una rama nueva con upstream, actualizarla con `pull` y resolver un push rechazado sin forzar. | 8 | `git-crear-rama-y-publicar` |
| 11 | `git-rebase-y-force-with-lease` Rebase y el push forzado seguro | Al terminar vas a poder actualizar tu rama con rebase y publicarla con `--force-with-lease` sin romper el trabajo de nadie. | 8 | `git-rebase-rama-publicada-seguro` |
| 12 | `git-pull-requests-y-code-review` Pull requests y code review | Al terminar vas a poder abrir un pull request fácil de revisar, revisar el de otra persona con criterio y contribuir desde un fork. | 9 | — |
| 13 | `git-proteger-main-y-hooks` Controles automáticos: hooks y ramas protegidas | Al terminar vas a poder configurar reglas para `main` (PR, checks, CODEOWNERS) y un hook local, sabiendo qué protege cada uno. | 8 | — |

### Cuando algo sale mal
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 14 | `git-deshacer-restore-y-reset` Deshacer en local: restore y reset | Al terminar vas a poder elegir entre `restore`, `commit --amend` y los tres modos de `reset` según qué quieras deshacer. | 8 | — |
| 15 | `git-revert-y-reflog` Deshacer en público y recuperar lo perdido: revert y reflog | Al terminar vas a poder revertir un commit publicado sin reescribir historia y recuperar commits «perdidos» con el reflog. | 8 | `git-revertir-commit-publicado` |
| 16 | `git-stash-y-worktree` Interrupciones: stash y worktree | Al terminar vas a poder aparcar trabajo a medias con `stash` y atender un hotfix en otro directorio con `worktree`. | 7 | — |

### Investigar y pulir la historia
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 17 | `git-leer-la-historia` Leer la historia: log, diff y blame | Al terminar vas a poder encontrar cuándo, quién y por qué cambió algo con filtros de `log`, `show`, `diff` y `blame`. | 9 | `git-contar-tipos-de-commit`, `git-resumen-diff-numstat` |
| 18 | `git-bisect-encontrar-el-error` Bisect: encontrar el commit que rompió todo | Al terminar vas a poder encontrar con `git bisect` (manual o con un test automático) el commit que introdujo un error. | 7 | — |
| 19 | `git-rebase-interactivo` Rebase interactivo: una historia que se entiende | Al terminar vas a poder unir, reordenar, corregir y dividir commits de tu rama antes de pedir revisión. | 9 | — |

### En producción
| # | Lección (slug) | Objetivo | Min | Práctica |
|---|---|---|---|---|
| 20 | `git-flujos-de-trabajo` Flujos de trabajo de equipo | Al terminar vas a poder elegir entre trunk-based, GitHub Flow y GitFlow según cómo despliega tu equipo, y usar feature flags. | 8 | — |
| 21 | `git-releases-tags-y-hotfixes` Releases, tags y hotfixes | Al terminar vas a poder marcar versiones con tags anotados y SemVer y llevar un hotfix a una rama de release con `cherry-pick -x`. | 8 | — |
| 22 | `git-secretos-y-firmas` Seguridad: secretos filtrados y commits firmados | Al terminar vas a poder actuar en el orden correcto ante un secreto filtrado y firmar tus commits con tu clave SSH. | 9 | — |
| 23 | `git-repos-grandes-y-rendimiento` Repositorios grandes y rendimiento | Al terminar vas a poder acelerar un repositorio enorme con clones parciales, sparse-checkout, Git LFS y mantenimiento. | 9 | — |
| 24 | `git-errores-comunes-y-como-salir` Errores comunes y cómo salir de ellos | Al terminar vas a poder diagnosticar los diez tropiezos más comunes con Git y elegir el comando que los arregla sin empeorarlos. | 8 | — |

## Ruta rápida
Si ya usas `add`, `commit`, `push` y `pull` todos los días y alguna vez hiciste un merge, empieza en `git-rebase-y-force-with-lease`: desde ahí aparece lo que separa a quien «usa Git» de quien trabaja cómodo en equipo (rebase, PRs, ramas protegidas, deshacer y recuperar). Si alguna vez un comando te asustó sin saber por qué, conviene repasar antes `git-por-dentro-instantaneas-y-hashes` y `git-ramas-y-head`.

## De la versión anterior
| Lección anterior | Dónde quedó |
|---|---|
| `modelo-mental-de-git-y-commits` | Repartida en lecciones 2, 3, 5 y 6 → redirige a `git-por-dentro-instantaneas-y-hashes` |
| `git-staging-area-configuracion-y-gitignore` | Repartida en lecciones 1, 3 y 4 → redirige a `git-staging-y-commits-atomicos` |
| `ramas-merge-y-rebase-en-git` | Repartida en lecciones 6, 7, 8 y 11 → redirige a `git-merge-integrar-ramas` |
| `git-remotos-fetch-pull-y-push` | Repartida en lecciones 9, 10 y 11 → redirige a `git-pull-push-y-upstream` |
| `git-rebase-interactivo-e-historia-limpia` | Lección 19 → `git-rebase-interactivo` |
| `git-inspeccionar-historia-log-blame-bisect` | Lecciones 17 y 18 → redirige a `git-leer-la-historia` |
| `git-deshacer-cambios-reset-revert-restore-reflog` | Lecciones 14 y 15 → redirige a `git-deshacer-restore-y-reset` |
| `git-stash-cherry-pick-y-worktrees` | Lecciones 16 (stash y worktree) y 21 (cherry-pick) → redirige a `git-stash-y-worktree` |
| `git-flujos-de-trabajo-trunk-based-y-gitflow` | Lecciones 20 y 21 → redirige a `git-flujos-de-trabajo` |
| `git-repositorios-grandes-y-monorepos` | Lección 23 → `git-repos-grandes-y-rendimiento` |
| `pull-requests-y-code-review` | Lecciones 12 y 13 → redirige a `git-pull-requests-y-code-review` |
| `git-seguridad-hooks-firmas-y-secretos` | Lecciones 13 (hooks) y 22 (secretos y firmas) → redirige a `git-secretos-y-firmas` |

## Fuera de alcance
- **Plataformas en detalle** (GitHub Actions, configuración de organizaciones, permisos de GitLab): se nombran donde hace falta; la CI se ve en las rutas de GitHub Actions y Docker y CI/CD.
- **Fontanería avanzada** (`git hash-object`, packfiles, `git replace`, `git notes`): la lección 5 muestra lo justo para entender el modelo.
- **Submódulos y subtree**: se mencionan como alternativa poco recomendada en la lección 23; no se enseñan paso a paso.
- **Herramientas de build para monorepos** (Nx, Turborepo, Bazel): se nombran; no son parte de Git.
- **GPG para firmar**: se explica la firma con SSH, que es lo más simple hoy; GPG funciona igual con otra configuración.
- **`git range-diff`, `git log -L` y `includeIf`**: detalles de nicho que estaban en la versión anterior; se dejaron fuera para no sobrecargar a quien empieza.
