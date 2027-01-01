# Context ownership and recovery

## Inspect before starting

Locate the main working directory for this repository even when invoked from a linked worktree. Inspect `.scaffold-runtime/coordinator.log` there, or the project’s designated equivalent. Verify that the path is untracked and ignored, for example with `git ls-files -- .scaffold-runtime/coordinator.log` and `git check-ignore -v -- .scaffold-runtime/coordinator.log`. On adoption, preserve existing exclusions and add a root-anchored ignore entry under project conventions within authority. If exclusion is unsafe or unavailable, protect any existing data, report the gap and avoid writing a tracked index. Never commit it or put it in Project Knowledge.

- With no index, establish the run from the request and inspect prior work before assigning. An unreadable or inconsistent index requires investigation. Never overwrite unresolved work for a new session.
- With an index, verify project, current instructions, original authorization, execution identity, actual liveness, ownership, workspaces and limits. Keep one active Coordinator. A Context ID is a locator. It cannot prove authority, process state, cross-session support or future execution.

## Locate each role

Only the Coordinator updates this one index at Context creation, replacement and completed handoff. Retain only Coordinator and Worker Context IDs, roles, issue ownership and necessary change sources. Use real host identifiers and disclose missing ones. No progress snapshots, phase, test, comment or label logs, copied conversations, credentials or per-worktree copies.

Keep deduplication, pending evidence and sender assignments in the Coordinator Context. Each Worker determines progress from its own Context and checks actual effects. Use authorized tracker evidence for formal handoffs.

| Execution evidence | Action |
| --- | --- |
| Live | Keep managing the original execution. Wait for its result. |
| State or ownership uncertain | Preserve the workspace and assignment. Resolve identity before replacement or another write. |
| Finished without a report | Verify the actual result, missing evidence and effects before completing the handoff. |
| Interrupted, Context usable | Resume that Context with the original role and remaining work. |
| ID unavailable or Context full | Confirm prior execution stopped before replacement. Reconstruct from the task brief, established issue evidence, workspace, tested revision, remote refs, PR/MR and platform effects. Keep required role isolation and identify gaps. |

## Resume and release

- Follow normal guide recovery. Retain work, causes, evidence, decisions and effects. Keep [formal reporting](../../report-acceptance-results/references/contract.md#recover-correct-and-recheck) with the original Worker assignment. Preserve gaps.
- Resume authorized work automatically. Respect pauses, cancellations, changed instructions and limits. Hold only dependent work on missing permission, pending decisions or stalled retries. Wait for actual answers.
- Before resuming dependent work, [recheck the prepared basis](dispatch.md#identify-the-base) against the issue and remote, then [verify the actual worktree](dispatch.md#verify-one-child-before-dispatch). Recover the assigned K, plan revision, snapshot and corrections effective for this assignment. Check specifically linked evidence without scanning for later requirements. [Distinguish invalid evidence from future work](reassessment.md#classify-changes-to-active-work). Return missing preparation to the main agent. Preserve prior effects and unaffected evidence.
- Verify the current issue state, claim, worktree changes, tested revision, remote refs and review state against the original assignment. Check actual results before repeating anything. Only the responsible operator may retry a proven missing effect. Inspecting one's own prior operation is distinct from scanning recipient comments. Never add a new notification scan during recovery. Preserve independent knowledge review.
- Remove an entry only after completed handoff or verified transfer. Retain the index for active tasks, untransferred blockers and pending sends. Delete it once this run has no outstanding responsibilities, even if the feature remains open. Host shutdown requires an actual subsequent invocation.

Match a recovered parent against [waiting parent assignments](dispatch.md#revisit-waiting-parents) before scheduling. For interrupted delivery reconcile the remote SHA, actual PR/MR and issue additions under the [delivery procedure](../../report-acceptance-results/references/contract.md#check-before-delivery). Complete missing effects before entering reassessment. Keep this evidence in the responsible Context and authorized records, outside the startup index.
