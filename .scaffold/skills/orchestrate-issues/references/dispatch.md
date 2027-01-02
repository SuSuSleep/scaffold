# Verify prerequisites and dispatch

## Select an implementation Worker

Before claiming, distinguish preparation evidence from implementation deliveries in the confirmed plan. Check pure investigation as preparation evidence from its owner. Never claim or dispatch it as implementation, create an empty commit or require technical PASS or a PR/MR for the evidence.

Use only the declared feature path for new or changed behavior or the repair path for deviations. Resolve uncertainty from authorized evidence and keep unclear intent unassigned. Refuse unsupported work such as pure internal refactoring. Return identity, reason, effects and unfinished state to the requester. Do not repackage, delegate, start a branch, assign a report, write to the tracker or claim completion on refusal. Neither accepted knowledge nor a public technical entry extends dispatch. A new role requires a covering Workflow with return and acceptance responsibilities and an explicit dispatch declaration.

If discovered after claiming, stop this assignment. Compare initial state, this operation, live ownership and pending effects. Only the authorized original operator may release this run's verified claim. Preserve prior assignments, others' effects and unrelated fields. On restart or lost response inspect first. Reuse confirmed release. Retry and verify only a proven omission with clear ownership, permission and no pending operation. Otherwise retain the unresolved effect, owner and prerequisites. Do not redispatch unchanged work. Keep dependent parent gaps open and continue independent work.

## Identify the base

For every issue implementation, including a diagnosed repair restoring accepted behavior, verify formal preparation and **Ready for Development** before dispatch. A queue entry, diagnosis or reusable K cannot waive preparation.

1. Check the actual issue and [Knowledge Baseline](../../prepare-development/references/knowledge-baseline.md#verify-independent-retrieval). Verify repository, remote, branch ownership, full knowledge SHA K, final target and commit-pinned sources. Check applicable decisions, remote tip, ancestry and contents.
2. [Verify the assigned plan](../../prepare-development/references/knowledge-baseline.md#verify-the-assigned-plan) through the Body and any linked Comment. Compare its revision and contents independently of K. Match parent and child records to the confirmed plan. Recheck actual obligations, evidence, limits and prerequisites in each receiving workspace. Repeat for reassignment and reassessment. For recovery preserve the original basis and [applicable corrections](reassessment.md#classify-changes-to-active-work).
3. If a plan is stale even at the same K, identify the current source and revision. Return any missing, conflicting or inaccessible preparation to the main agent with affected work, owner and release condition. Hold only dependent starts. Never assign preparation to a Worker, create a missing remote feature branch or substitute the default branch. Readiness grants no queue, claim or publication authority.

## Check each obligation

- Verify parent and child links against the confirmed plan. Keep membership separate from Dependencies and References. Preserve conflicting native and Body evidence for human resolution. Hold only affected new starts and relationship edits. Existing work continues.
- For each required investigation, check that the named owner's conclusion answers the question, is supported by the evidence and has an applicable source version accessible to each dependent. Hold only work missing its prerequisite.
- Identify what each implementation child needs. An accepted accessible contract can suffice with its provider still open. A required implementation must actually be present even after closure. Use native blocking links only where they express the same condition. Shared reads permit parallel work. Coordinate or sequence conflicting writes.

## Verify one child before dispatch

Apply this check to **every assignment**, including standalone and parent work, recovery and reassessment. Inspect branches, worktrees, staged and local changes and ownership before reuse. Protect the maintainer's checkout. Provide an isolated writable Git worktree and dedicated branch per task within authority.

- A standalone feature or repair continues on the prepared branch toward the final target.
- Each implementation child uses its own branch from a qualified current parent integration revision containing K and targets the parent feature branch. Verify any reused branch against that revision and its prerequisites.
- The parent uses the integrated feature branch at the verified integration commit M toward the final target. Keep K and M distinct.

The Coordinator owns this check. Launching a Worker to check availability or wait for a source already counts as dispatch.

1. Identify the accepted revision and all required files, including linked requirements and decisions. Check the **whole set in this worktree**. Reading some files in one worktree and the rest in another leaves both checks incomplete.
2. Confirm the starting commit, verify ancestry and read the actual files. Compare the committed, staged and working contents and applicable decisions with the accepted version. A fetch, branch name or file hash alone cannot show which decisions apply.
3. On a missing, unreadable or uncertain result keep this assignment pending. Report the gap and what would unblock it. Continue independent work. Repeat the affected checks in the assigned worktree when the source becomes available.

For formal reporting, include the full [reporting contract](../../report-acceptance-results/references/contract.md) with recovery and cross-issue instructions in each participating workspace. Verify the actual source, path, revision and complete working contents there. Check the calling phase's direct declarations before using a method. When developing these resources, let the provider deliver its own verified instructions first. Hold only dependent work until available. A declaration being developed is checked before invocation, not required to start authoring it.

For example, when ordinary tracked files must match one accepted Git commit, check both the starting commit and the working files in each assigned worktree. Local edits can hide a different decision in the starting commit. Set `worktree` and `accepted` to the verified path and commit. Supply the complete set of repository-relative file paths as positional arguments.

```sh
(
  cd -- "$worktree" || exit 1
  test "$#" -gt 0 || exit 1
  start=$(git rev-parse --verify HEAD) || exit 1
  printf '%s\n' "$start"
  git merge-base --is-ancestor "$accepted" "$start" || exit 1
  for source_file do
    test -f "./$source_file" && test ! -L "./$source_file" || exit 1
    entry=$(git --literal-pathspecs ls-files -v -- "$source_file") || exit 1
    case "$entry" in
      'H '*) ;;
      *) printf 'Check index state for %s\n' "$source_file" >&2; exit 1 ;;
    esac
    attrs=$(git check-attr text eol filter ident working-tree-encoding -- "$source_file") || exit 1
    printf '%s\n' "$attrs" | awk '!/: (unspecified|unset)$/ {print "Check attribute:", $0; exit 1}' >&2 || exit 1
    expected=$(git rev-parse --verify "$accepted:$source_file") || exit 1
    actual=$(git hash-object --no-filters -- "./$source_file") || exit 1
    test "$actual" = "$expected" || {
      printf 'Working bytes differ for %s\n' "$source_file" >&2
      exit 1
    }
    git --literal-pathspecs diff --quiet "$accepted" "$start" -- "$source_file" || exit 1
    git --literal-pathspecs diff --cached --quiet "$accepted" -- "$source_file" || exit 1
    cat -- "./$source_file" || exit 1
  done
)
```

Hold on any failure. Inspect special index flags, filtering, encoding and line ending conversions separately before accepting equivalence. Never clear flags or rewrite files to pass this check. On success still inspect the applicable decisions before launch. Re-read any omitted decisions in smaller sections. If a later revision intentionally changes a file, resolve which approved decisions still apply and verify that basis before assigning work.

## Hand off one workspace

Launch an isolated Worker through the available host with its working directory set. Pass the assignment separately from tracker data. Include role and direct entry, active chain of unfinished goals, local guidance, issue identity, observed queue and claim evidence, scope, acceptance criteria, authority, branch, worktree, starting revision, full K and accepted sources, agreed target, decisions and notifications incorporated, relevant discussion, questions, prior effects and return point.

Include the verified plan locator, revision, effective scope, owner of each check, prerequisites, evidence and limits. Ask the Worker to return the exact plan locator and revision together, even when only a draft is authorized. Retain a comparable snapshot when the link cannot distinguish revisions. Include the parent's cross-child checks and the integrated target M when assigned. Check that a fresh Worker can recover the assignment without earlier conversation.

Require the Worker to check the active Harness, follow the assigned workflow, return material discoveries for decisions, independent reconciliation and any affected baseline updates before dependent implementation and cover applicable tests and lint. Give the formal Worker its source issue, original ordered criteria, comment and Body permissions separately and return point. Track checklist synchronization separately from technical judgment. Require the tested commit, judgment, originals and confirmed report or explicit gaps before delivery. Obtain paths, revision, actual outcomes against criteria, knowledge acceptance evidence, test commands and results, effects and identifiers, unresolved questions and limitations. A proposal alone cannot complete an implementation task.

## Revisit waiting parents

Include each authorized parent on each scheduling pass, even without a new instruction or reassessment marker. Recheck the [prepared basis](#identify-the-base). Return missing evidence to its owner. Use these checks before the normal claim and capacity decision.

1. Count confirmed members once. Reconcile GitHub Sub-issues with reciprocal Work Items and Parent links, or reciprocal GitLab issue links, respecting verified project alternatives. Distinguish references and dependencies, permitted fallbacks, one-sided evidence, conflicts and unreadable relationships. Protect restricted details.
2. Recheck required preparation evidence, including investigations, against the plan. For each required implementation delivery confirm implementation ended, no writes remain, current PASS and supporting evidence match the confirmed issue report, the correct PR/MR reaches the agreed target and delivery details were read back. Open children can qualify. Use verified records and targeted checks, without repeating child discussion scans.
3. Inspect the approved integration repository, branch, full SHA and actual contents for every required implementation contribution. Closure, dependency links and review requests alone prove no inclusion. Never merge to satisfy this check.
4. On gaps keep the parent waiting. Identify cause, affected criteria, owner and release condition. Confirm any authorized [progress record](../../report-acceptance-results/references/contract.md#identify-the-record) and continue independent work.
5. Match parent identity, assignment round and integration revision against live, interrupted and completed work, including the resulting SHA if the Worker changed it. Reconcile uncertain effects first. Concurrent completions, overlapping queries, rescans and restarts must reuse the same assignment. A move of the final target alone changes no integration revision.
6. Once ready, dispatch one ordinary `develop-feature` with parent scope from the verified commit, even if only verification is needed. Provide an isolated writable workspace, child and contract evidence, approved source, final target and outstanding obligations. Track the returned condition map, report and human decisions. Missing membership, technical evidence, delivery, notification or settlement keeps final completion open.
