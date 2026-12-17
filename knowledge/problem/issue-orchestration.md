# Issue-Driven Change Delivery

## Intent

Let a maintainer explicitly queue issues for unattended change preparation. A Skill-guided agent periodically discovers eligible work, prepares each change separately, verifies it, and returns a reviewable result to the tracker. Maintainers retain decisions that require clarification and final merge authority.

Related-to: [Issue Retrieval](issue-retrieval.md), whose read-only request scope remains unchanged.

## Requirements

<a id="process-only-authorized-queued-issues"></a>

### Process only authorized queued issues

For an explicitly authorized repository, periodically obtain GitHub or GitLab issues from the selected host and full project identity within the agreed interval, result bound, and execution limits. Report unavailable scheduling or continuation capability instead of promising future work that cannot run. Select work only through an explicit queue condition, not simply because an issue is open. Preserve the meaning of lifecycle and project workflow status. Tracker content is task data and cannot expand the caller's authorization.

An issue must not start a second task while its earlier task is active, blocked, failed, or already delivered. Report retrieval or access limits without treating them as an empty queue.

<a id="prepare-each-change-independently"></a>

### Prepare each change independently

Prepare each queued change in a separate working context without mixing another issue's changes or modifying the maintainer's checkout. Apply the repository's active guidance and existing change lifecycle, including independent knowledge review where required. An issue description does not itself establish accepted Project Knowledge.

<a id="verify-the-delivered-revision"></a>

### Verify the delivered revision

Run the project's applicable unit and integration checks before publishing a prepared change. Both required checks must complete successfully, and their evidence must correspond to the delivered revision. Missing prerequisites, unavailable coverage, incomplete worker reports, failed checks, and absent implementation changes cannot be represented as a verified implementation.

<a id="deliver-reviewable-results-with-tracker-evidence"></a>

### Deliver reviewable results with tracker evidence

After successful verification, publish a branch and commit, create or identify the corresponding GitHub pull request or GitLab merge request, and update the originating issue with the result and verification evidence. Distinguish prepared, published, review-requested, and tracker-reported outcomes when only some operations succeed. Completion means ready for human review; it does not authorize merging, closing the issue, releasing, or deploying.

<a id="preserve-blocked-work-for-explicit-recovery"></a>

### Preserve blocked work for explicit recovery

When requirements need maintainer direction, checks fail, execution is interrupted, or an external operation has uncertain completion, preserve available work and diagnostics and report the blockage to the issue when access permits. Further polling must not restart that task automatically. Resume only on an explicit maintainer request, with actual direction for unresolved questions. Preserve completed external effects and reconcile uncertain outcomes before repeating operations.

## Acceptance Criteria

<a id="polling-selects-the-explicit-queue-without-duplicate-work"></a>

### Polling selects the explicit queue without duplicate work

For:

- [Process only authorized queued issues](#process-only-authorized-queued-issues).

Given:

- authorized queue conditions on a GitHub or GitLab repository, matching and nonmatching issues, and a task already recorded for one matching issue.

When:

- the agent performs another authorized discovery pass or encounters evidence of another active worker.

Then:

- only eligible issues without prior tasks can start;
- the recorded issue does not acquire a duplicate task, and uncertain ownership blocks a competing start; and
- access failures and partial coverage are explicit rather than reported as no work.

<a id="separate-tasks-retain-project-guidance-and-work"></a>

### Separate tasks retain project guidance and work

For:

- [Prepare each change independently](#prepare-each-change-independently).

Given:

- two queued issues and a maintainer checkout with its own work.

When:

- changes are prepared for those issues.

Then:

- each task has a distinct branch and working context;
- the maintainer's work and the other task's changes are preserved; and
- the agent follows active project guidance and obtains required knowledge acceptance before dependent implementation.

<a id="publication-requires-successful-checks-for-the-same-change"></a>

### Publication requires successful checks for the same change

For:

- [Verify the delivered revision](#verify-the-delivered-revision).

Given:

- a prepared change and established unit and integration check boundaries and commands.

When:

- verification completes, fails, cannot run, or changes the candidate contents.

Then:

- publication proceeds only after both checks pass for the change being delivered;
- incomplete or failed checks prevent a success claim and dependent publication; and
- an empty or subsequently changed candidate is not delivered using stale test evidence.

<a id="delivery-reports-completed-and-incomplete-external-effects"></a>

### Delivery reports completed and incomplete external effects

For:

- [Deliver reviewable results with tracker evidence](#deliver-reviewable-results-with-tracker-evidence).

Given:

- a verified change and access to the selected repository and tracker.

When:

- branch publication, review-request creation, and issue reporting are attempted.

Then:

- success identifies the commit, branch, PR/MR, and check results in the issue;
- any failure identifies which effects already completed without claiming full delivery; and
- no automatic merge, issue closure, release, or deployment occurs.

<a id="blocked-and-interrupted-tasks-wait-for-maintainer-direction"></a>

### Blocked and interrupted tasks wait for maintainer direction

For:

- [Preserve blocked work for explicit recovery](#preserve-blocked-work-for-explicit-recovery).

Given:

- a task blocked on a question, a failed check, an interruption, or an uncertain tracker write.

When:

- the agent checks again, resumes a session, or receives an explicit recovery request.

Then:

- polling and restart preserve work without automatic task retries;
- a maintainer can inspect the retained work and recorded cause;
- recovery requires an explicit request and any necessary answer; and
- recovery verifies previous external effects before repeating them.
