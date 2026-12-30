# Publish a remote feature branch

## Start from the issue

Resolve the issue's repository, authorized remote, final target and exact target commit. Choose the project's branch name using the verified issue identity. Use the parent issue for a split plan. Its branch is also the feature integration branch. Children later work from qualified revisions on separate branches and target this one. The standalone or parent review targets the final branch.

Inspect local and remote refs, worktrees, owners and uncommitted work. Start a new, isolated worktree and branch at the fetched target commit. For an existing branch verify its identity, ownership, base, prior handoff and actual contents before continuing from its confirmed tip. Preserve pending work. Hold ambiguous collisions, drift or missing authority for the owner. Never reset a branch or move the final target to make preparation succeed.

## Publish only the accepted scope

Verify the entire outgoing range against the confirmed base. The only new material published here is independently accepted knowledge. Exclude implementation, unrelated commits, unapproved edits and tags. With existing coverage, the new branch may point directly at the verified target commit. Keep the full applicable knowledge SHA separately if it predates the tip. Require authority for this specific branch publication. Implementation pushes have their own PASS and reporting requirements.

For an ordinary named Git remote, confirm the fetch endpoint and sole push endpoint identify the authorized repository. Rule out mirror, conflicting ref mappings and unintended automation. Verify the target and ownership first. Set `remote`, short `branch` and `target` names, full checked `prepared` HEAD, and `previous` to the verified remote commit or explicitly empty for creation. Use an exact lease to guard concurrent changes only after checking fast-forward ancestry. This example requires the local preparation branch checked out.

```sh
(
  set -eu
  test -n "$remote" && test -n "$target" || exit 1
  test "$branch" != "$target" || exit 1
  ref="refs/heads/$branch"
  git check-ref-format "$ref"
  test "$(git symbolic-ref HEAD)" = "$ref"
  head=$(git rev-parse --verify HEAD)
  test "$head" = "$prepared"
  observed=$(git ls-remote --refs -- "$remote" "$ref")
  if test -n "$previous"; then
    test "$observed" = "$(printf '%s\t%s' "$previous" "$ref")"
    git merge-base --is-ancestor "$previous" "$prepared"
  else
    test -z "$observed"
  fi
  git push --no-follow-tags --force-with-lease="$ref:$previous" -- "$remote" "$prepared:$ref"
  actual=$(git ls-remote --exit-code --refs -- "$remote" "$ref")
  test "$actual" = "$(printf '%s\t%s' "$prepared" "$ref")"
)
```

On rejection, interruption or uncertain response, inspect the actual remote before retrying. Reuse a confirmed publication. If another writer advanced the branch, re-establish ownership, contents, ancestry and acceptance before any further operation. Never rewrite history. Verify [independent retrieval](knowledge-baseline.md) before writing the issue.
