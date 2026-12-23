# Verify prerequisites and dispatch

## Identify the base

Check the actual source repository, selected remote and authorized push destination, final target and base commit. Keep ordinary single features on the project's usual path. For a parent and children, prefer the explicit project strategy. Otherwise use a parent Feature Integration Branch.

Confirm branch ownership, local and remote refs and exact revision before reuse. If missing, prepare the integration branch from the verified target baseline only within authority. Creation, publication and merge each need appropriate permission. Preserve unrelated changes and conflicting refs. An unknown owner, inaccessible version or missing permission holds dependent work. Never silently switch the target to the main branch.

## Check each obligation

- Verify parent and child links against the confirmed plan. Keep membership separate from Dependencies and References. Preserve conflicting native and Body evidence for human resolution. Hold only affected new starts and relationship edits. Existing work continues.
- If shared preparation is incomplete, assign the Parent Worker the confirmed responsibilities, contracts, compatibility, migration and cross-issue acceptance boundaries. Obtain an accepted, accessible basis and the prerequisites still open for each child. Integrate needed changes through authorized project procedures. A revision available only in the Parent Worker's checkout cannot release other workspaces.
- Identify what each child needs. An accepted accessible contract can suffice with its provider still open. A required implementation must actually be present even after closure. Use native blocking links only where they express the same condition. Shared reads permit parallel work. Coordinate or sequence conflicting writes.

## Verify one child before dispatch

Inspect existing branches and worktrees, staged and local changes and ownership before reuse. Protect the maintainer's checkout and uncertain work. Create a distinct branch and Git worktree per task from its qualifying commit when needed. Bind each Child Worker to its own workspace and agree on the parent integration branch as the default PR/MR target.

The Coordinator owns this check. Launching a Child Worker to check availability or wait for a source already counts as dispatch.

1. Identify the accepted revision and the files this child needs, including the linked requirements and decisions that govern its work. Check the **whole set in this worktree**. Reading some files in one worktree and the rest in another leaves both checks incomplete.
2. Confirm the starting commit, verify ancestry or equivalent evidence, and read the actual files. Compare their contents and applicable decisions with the accepted version. A fetch, branch name or file hash alone cannot show which decisions apply.
3. On a missing, unreadable or uncertain result, keep this child unassigned. Report the gap and what would unblock it. Continue independent work. When the source becomes available, repeat the check in the child's worktree.

For example, when ordinary tracked files must match one accepted Git commit, check both the starting commit and the working files in each child's worktree. Local edits can hide a different decision in the starting commit. Set `worktree` and `accepted` to the verified path and commit. Supply the complete set of repository-relative file paths as positional arguments.

```sh
(
  cd -- "$worktree" || exit 1
  test "$#" -gt 0 || exit 1
  start=$(git rev-parse --verify HEAD) || exit 1
  printf '%s\n' "$start"
  git merge-base --is-ancestor "$accepted" "$start" || exit 1
  for source_file do
    git cat-file -e "$accepted:$source_file" || exit 1
    git --literal-pathspecs diff --quiet "$accepted" "$start" -- "$source_file" || exit 1
    git --literal-pathspecs diff --quiet "$accepted" -- "$source_file" || exit 1
    cat -- "./$source_file" || exit 1
  done
)
```

Check the exit status and inspect the results before launch. Re-read any omitted decisions in smaller sections. If a later revision intentionally changes a file, resolve which approved decisions still apply and verify that basis before assigning work.

## Hand off one workspace

Launch an isolated Worker through the available host with its working directory set. Pass the assignment separately from tracker data. Include role and direct entry, active chain of unfinished goals, local guidance, issue identity, source links, observed queue and claim evidence, scope, acceptance criteria, authority, branch, worktree, starting revision, agreed target, accepted sources, incorporated decisions and notifications, relevant discussion, questions, prior effects and return point.

Require the Worker to check the active Harness, follow the assigned workflow, reconcile material new knowledge independently before dependent implementation and cover applicable tests and lint. Obtain paths, revision, actual outcomes against criteria, knowledge and review evidence, test commands and results, effects and identifiers, unresolved questions and limitations. A proposal alone cannot complete an implementation task.
