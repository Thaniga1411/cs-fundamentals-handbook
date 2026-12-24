# 11 · Git and Professional Workflow

## How Git thinks
Git stores **snapshots** of your project as commits. Each commit points to its parent(s), which forms a history graph. A **branch** is just a movable pointer to a commit, and `HEAD` points to where you are now.

Files move through three areas:

```
working directory  --git add-->  staging area  --git commit-->  repository
```

## Everyday commands

```bash
git status                       # what changed?
git add file.js                  # stage one file (git add -p to stage pieces)
git commit -m "Add cart total"   # save a snapshot
git log --oneline --graph        # compact history
git diff                         # unstaged changes
git diff --staged                # staged changes

git switch -c feature/login      # create and move to a new branch
git switch main                  # move back
git pull --rebase                # update from the remote, keeping history linear
git push -u origin feature/login # publish the branch
```

## Merge vs rebase

| | Merge | Rebase |
|---|---|---|
| What | Joins histories with a merge commit | Replays your commits on top of another branch |
| History | Shows exactly what happened | Linear and clean |
| Safe on shared branches? | Yes | **No**: never rebase commits others have pulled |

## Undoing things

| Situation | Command |
|---|---|
| Discard changes to a file | `git restore file.js` |
| Unstage a file | `git restore --staged file.js` |
| Fix the last commit message or add a forgotten file | `git commit --amend` (only before pushing) |
| Undo a pushed commit safely | `git revert <sha>` (creates a new commit that reverses it) |
| Move a branch back, keeping the changes | `git reset --soft <sha>` |
| Put away work in progress | `git stash` then `git stash pop` |
| Find a lost commit | `git reflog` |

`git reset --hard` and `git push --force` throw work away. Use them only when you are sure, and prefer `--force-with-lease`.

## Resolving merge conflicts
1. Git marks the conflict in the file between `<<<<<<<`, `=======` and `>>>>>>>`.
2. Edit the file to the correct final version and delete the markers.
3. `git add` the file, then continue (`git commit`, or `git rebase --continue`).

## Writing good commit messages
- **Subject:** imperative, about 50 characters, no full stop: *"Add low-stock alert to dashboard"*.
- **Body (optional):** *why* the change was made, not just what.
- One logical change per commit.

Many teams use **Conventional Commits:** `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`.

## Pull request workflow (how teams work)
1. Create a branch from `main`: `feature/...` or `fix/...`.
2. Make small, focused commits and push.
3. Open a **pull request** with a clear description, screenshots for UI changes, and how you tested it.
4. **CI** runs the tests and linting automatically.
5. A teammate **reviews**; you address the comments.
6. Squash-merge or merge into `main`, then delete the branch.

## A good repository has
- A **README**: what it does, how to run it, how to test it, screenshots.
- A **`.gitignore`**: never commit `node_modules`, build output, or `.env` files with secrets.
- A **licence** and **CI** (GitHub Actions).
- Meaningful commit history.

## If you accidentally commit a secret
Deleting it in a new commit is **not enough**, because it stays in the history. **Revoke or rotate the key immediately**, then clean the history if needed (e.g. with `git filter-repo`).

**Further reading:** [Pro Git book](https://git-scm.com/book/en/v2) (free) · [Conventional Commits](https://www.conventionalcommits.org/)
