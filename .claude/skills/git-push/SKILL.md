---
name: git-push
description: Push the current branch to its remote following this project's git standards (docs/git-standards.md) - validates the branch, checks what will be pushed, never force-pushes shared branches, and pushes only after the user confirms.
argument-hint: "[optional: force-with-lease]"
disable-model-invocation: true
---

# git-push

Push the CURRENT branch to `origin`, following `docs/git-standards.md`.

- Questions and messages: in the language the user is using in the session.
- One question per turn with `AskUserQuestion`; recommended option first with ` (Recommended)`.

## Steps

1. Read `docs/git-standards.md` (Branch naming, Merging and history, Commits).
2. Preconditions — stop and report if any fails:
   - Not in a detached HEAD (`git branch --show-current` is not empty) and no rebase/merge in progress.
   - The branch is a base branch or its name matches the branch regex and length limit. If it is a protected branch where direct pushes are forbidden, stop and suggest a work branch and a PR.
   - A remote exists (`git remote -v`).
3. If the working tree has uncommitted changes, mention that they will not be pushed and ask: `Push only the commits (Recommended)` / `Commit first (/git-commit)` / `Cancel`.
4. `git fetch origin`, then compare with the upstream (`git rev-list --left-right --count @{u}...HEAD`, or treat as new if there is no upstream):
   - Nothing ahead: say it is up to date and stop.
   - Behind but not diverged: suggest `/git-pull` first and stop.
   - Diverged: if it is the base branch or a shared branch, stop — never force-push it; suggest `/git-pull`. If it is your own unmerged work branch (e.g. after a rebase), offer `git push --force-with-lease` only, never plain `--force`.
5. Show the commits to push (`git log --oneline @{u}..HEAD`, or `origin/<base>..HEAD` for a new branch). Check each header against the commit regex and warn about any that fail.
6. If pushing directly to the base branch, run the required checks listed in the standards first and stop if they fail.
7. Ask: `Push (Recommended)` / `Cancel`. Pushing is visible to others: never do it without this confirmation.
8. Push: `git push` (or `git push -u origin <branch>` when there is no upstream; `--force-with-lease` only as allowed in step 4). Never use `--no-verify`. If the `pre-push` hook rejects it, show its output and fix the cause (e.g. rename the branch), not the hook.
9. Report the branch, the remote and the number of commits pushed in one line.
