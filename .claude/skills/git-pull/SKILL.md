---
name: git-pull
description: Update the current branch from its remote following this project's git standards (docs/git-standards.md) - fetches, rebases (or merges, per the standards) local commits onto the upstream, and stops on conflicts instead of resolving them silently.
argument-hint: "[optional: base, to also rebase onto the up-to-date base branch]"
disable-model-invocation: true
---

# git-pull

Bring the CURRENT branch up to date with its remote, following `docs/git-standards.md`.

- Questions and messages: in the language the user is using in the session.
- One question per turn with `AskUserQuestion`; recommended option first with ` (Recommended)`.

## Steps

1. Read `docs/git-standards.md` (Merging and history: how branches catch up with the base).
2. Preconditions — stop and report if any fails: not in a detached HEAD, no rebase/merge in progress, a remote exists.
3. If the working tree has uncommitted changes, ask: `Stash, update and restore them (Recommended)` / `Commit first (/git-commit)` / `Cancel`. When stashing, use `git stash push -u -m "git-pull autostash"` and restore it with `git stash pop` at the end; if the pop conflicts, stop and report (the stash is kept).
4. `git fetch origin --prune`.
5. Determine what to integrate:
   - The branch's upstream (`@{u}`). If it has none and `origin/<branch>` does not exist, say there is nothing to pull from.
   - If `$ARGUMENTS` contains `base` and this is a work branch, also integrate `origin/<base branch>` after the upstream.
6. Compare (`git rev-list --left-right --count <target>...HEAD`):
   - Not behind: say it is up to date.
   - Behind only: fast-forward (`git merge --ff-only <target>`).
   - Diverged: integrate as the standards say — rebase (`git rebase <target>`) or merge (`git merge <target>`). Never rebase commits that are already on the base branch's remote.
7. On conflicts, stop: list the conflicting files and leave the operation in progress for the user (`git rebase --continue` / `--abort`). Never resolve conflicts or run `git reset --hard` silently.
8. Report what changed in one or two lines (`git log --oneline ORIG_HEAD..HEAD`, number of commits brought in, and whether local commits were rebased). If a work branch was rebased onto the base and was already pushed, mention that pushing it needs `/git-push` with `--force-with-lease`.
