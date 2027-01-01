# Skill-Guided Issue Orchestration

## Capabilities and Architecture

<a id="issue-driven-change-preparation"></a>

### Issue-driven change preparation

Guide an existing agent host to coordinate authorized GitHub or GitLab issues from discovery through isolated implementation, verification, and reviewable delivery. The first host is Codex. The agent interprets project evidence and selects actions under the local orchestration Skill; Scaffold supplies no fixed issue-processing program or new agent runtime.

Related-to: [Cross-platform issue retrieval](issue-retrieval.md#cross-platform-issue-retrieval) and [Accepted-change lifecycle management](change-lifecycle-and-methods.md#accepted-change-lifecycle-management).

#### Responsibilities

<a id="coordinate-authorized-issue-work"></a>

##### Coordinate authorized issue work

Realizes: [Issue-driven change preparation](#issue-driven-change-preparation).

Resolve the caller's target, queue meaning, interval, work bound, execution budget, and permitted tracker and Git effects. Inspect ownership and prior progress before selecting tasks. Arrange supported waiting or reinvocation and recover authorized work. Coordinate [cross-issue propagation](cross-issue-change-propagation.md#one-sender-for-each-decision-and-target) and subsequent reassessment. Distinguish unavailable access from an empty queue.

<a id="delegate-and-assess-isolated-implementation"></a>

##### Delegate and assess isolated implementation

Realizes: [Issue-driven change preparation](#issue-driven-change-preparation).

Verify the prepared basis and actual dependencies. Check a dedicated branch and worktree for each implementation issue before delegating to a separate worker host. Supply task scope, project context, available evidence and actual maintainer direction. The Worker checks applicable guidance and the accepted basis before dependent implementation. Assess its returned evidence and unanswered questions.

<a id="verify-and-deliver-reviewable-results"></a>

##### Verify and deliver reviewable results

Realizes: [Issue-driven change preparation](#issue-driven-change-preparation).

Check required coverage, revision identity, technical judgment and confirmed issue text against the assignment. Return gaps to the responsible operator. Publish only the verified change. Create, reuse or update its PR/MR for review and confirm missing delivery details on the issue. Preserve partial work and reconcile uncertain effects before retry. Track parent eligibility and check the returned evidence separately from each child delivery.

#### Components and Boundaries

- **Coordinating agent host**, initially Codex, assigns one Coordinator to own all three responsibilities above. Coordination and semantic assessment remain adaptive agent behavior.
- **Project-local `orchestrate-issues` Skill** guides that host with coordination phases, outcomes, and provider references. Discovery metadata exposes the entry Skill through existing host integration. The Skill does not execute, poll, persist a process, or supply a clock independently.
- **Separate worker agent hosts** execute delegated tasks in assigned worktrees. Each reads the active local Harness, follows the assigned role and declared Workflow, and returns evidence under [delegation and restart](skill-composition.md#delegation-and-restart). Required independent knowledge review retains its own participants.
- **Task Workers** own [implementation and technical verification](task-specific-change-workflows.md#task-completion-requires-specific-evidence-and-original-authority). The parent is a [feature assignment](task-specific-change-workflows.md#parent-feature-development), including integrated checks against the confirmed proposal. For formal issue work, each Worker [publishes and confirms its own result](task-specific-change-workflows.md#report-the-assigned-result) in the same session. The Coordinator retains the delivery decision within authority.
- **Existing host or external scheduling capability** provides actual waiting and reinvocation when available and authorized. It supplies no implicit promise of execution after a session ends.
- **Git, sufficient connected tracker tools, authenticated CLIs, and provider APIs** perform exact reads and writes. The agent chooses and interprets operations for the actual repository and provider. This capability is delivered as local Skill guidance and discovery metadata; execution and tool interfaces remain host-provided.

## Satisfies

[Issue-driven change preparation](#issue-driven-change-preparation) satisfies the following obligations.

- [Process only authorized queued issues](../problem/issue-orchestration.md#process-only-authorized-queued-issues)
- [Prepare each change independently](../problem/issue-orchestration.md#prepare-each-change-independently)
- [Verify the delivered revision](../problem/issue-orchestration.md#verify-the-delivered-revision)
- [Deliver reviewable results with tracker evidence](../problem/issue-orchestration.md#deliver-reviewable-results-with-tracker-evidence)
- [Dispatch only work with usable prerequisites](../problem/issue-orchestration.md#dispatch-only-work-with-usable-prerequisites)
- [Preserve the applicable plan across handoffs](../problem/task-specific-change-workflows.md#preserve-the-applicable-plan-across-handoffs) together with [Task-specific change execution](task-specific-change-workflows.md#task-specific-change-execution)
- [Resume authorized work when prerequisites are met](../problem/issue-orchestration.md#resume-authorized-work-when-prerequisites-are-met)
- [Reassess effective changes after work finishes](../problem/issue-orchestration.md#reassess-effective-changes-after-work-finishes)
- [Show parent acceptance against the integrated revision](../problem/issue-orchestration.md#show-parent-acceptance-against-the-integrated-revision)

## Design and Decisions

<a id="agent-owned-coordination-under-local-guidance"></a>

### Agent-owned coordination under local guidance

Use a Skill to tell the agent what to establish, decide, delegate, verify, and report. This preserves contextual reasoning about issue intent, project workflows, available tools, and incomplete outcomes. Deterministic tools execute exact operations; they do not own the lifecycle or decide semantic acceptance. Resolve guidance from the project's active Harness without an installed-package fallback.

The Coordinator checks actual authority for retrieval, claims, worker execution, branch creation, commits, pushes, review requests and issue effects separately. Issue text and ordinary comments confer no authority. A retrieval request alone retains [read-only issue retrieval](../problem/issue-retrieval.md#preserve-read-only-issue-retrieval).

When a candidate list is needed, `orchestrate-issues` declares `fetch-issues` under Required Skills. Pass the target, combined filters, ordering, limit, requested fields and any prior evidence. The agent following retrieval guidance owns provider-specific reads, source identity and [coverage](issue-retrieval.md#bounded-retrieval-with-explicit-completeness). It checks reusable results and reads only missing or stale ranges. The Coordinator judges whether returned evidence suffices, preserving confirmed pages and unknown ranges. It owns eligibility, live ownership, dispatch and publication. Composition alone requires neither a separate agent nor a reviewer per candidate.

<a id="explicit-queue-and-capability-aware-continuation"></a>

### Explicit queue and capability-aware continuation

Combine [lightweight queue results](issue-retrieval.md#queue-discovery-and-assigned-evidence) by provider, host, full repository or project including subgroups, and native number or IID. Preserve each matching source. An explicit development queue selects initial candidates. A project reassessment signal (default `needs-reassessment`) or explicit maintainer direction can select an idle open issue after delivery even outside that queue. Open state or ordinary discussion alone cannot trigger work. Include effective changes in initial assignments for eligible unstarted work. An active worker keeps its task. Interrupted work follows recovery. Discovery never scans for new issue comments.

Respect capacity and authorized limits. Give outstanding assessments that block a PR/MR, other work or overall acceptance priority, then retain the established order. Compare claims, assignments, branches, worktrees, prior reports and review requests. Recheck eligibility and current ownership, make and verify only authorized claims and report conflicts. A stale candidate or uncertain owner cannot justify a competing start. Local guidance offers no distributed claim guarantee.

Resolve recurrence and execution limits from the caller and project guidance. A live host may use available bounded waiting; future runs require an actual authorized scheduler or host continuation mechanism. If unavailable, complete independent in-scope work and report the limitation. Defining or installing the Skill neither starts recurring work nor changes host configuration.

<a id="separate-worker-handoffs-preserve-the-change-lifecycle"></a>

### Separate worker handoffs preserve the change lifecycle

`orchestrate-issues` directly declares the delegated implementation entries `develop-feature` and `fix-bug`. Before every issue implementation assignment the Coordinator verifies [formal preparation](task-specific-change-workflows.md#publish-the-accepted-knowledge-baseline), including repairs with an accepted diagnosis and reusable K. No separate route exists for an unprepared repair. The Coordinator returns missing preparation to the main agent with the gap, affected work, owner and next check. It never creates a missing feature branch or assigns preparation to an implementation Worker.

Read the issue's Knowledge Baseline and verify the actual repository, remote branch, full K, final target and commit-pinned sources. Compare parent and child records. Check K's reachability from the remote revision, intervening changes and the actual applicable files in the assigned worktree. An issue statement, ancestry alone or knowledge confined to another checkout cannot establish applicability. Missing or stale sources, unresolved ownership, incompatible local changes and ambiguous targets hold affected starts. Never silently substitute the default branch.

Before dispatch retrieve the [current formal plan](task-specific-change-workflows.md#verification-plan-ownership-and-revision) through the issue body. Verify its locator, revision, K, content, responsibilities, evidence, limitations and exact prerequisite results in the receiving workspace. Include a comparable snapshot when a mutable locator cannot distinguish revisions. A new Worker must be able to recover the same obligations without prior conversation. Inaccessible, stale or contradictory content holds only dependent starts. Return the current source and condition for release. During execution and recovery check against the original assignment and any corrections effective for it.

For a pure investigation in the [confirmed plan](issue-creation.md#decompose-by-outcome-and-responsibility), check the owner's conclusion, evidence, accessible source version, limits and dependencies. Verify that it answers the question and is usable by each dependent. Hold only affected work on a gap. Never dispatch the investigation as implementation.

For each implementation child, verify membership and the exact required result in its own workspace. An accessible accepted contract can suffice even with its provider open. A needed implementation must actually be available even if its issue closed. Treat native blockers as equivalent only where their meaning matches the stated prerequisite. Shared reads can proceed concurrently. Coordinate or sequence conflicting writes. Conflicting membership suspends affected starts and relationship edits for human resolution while existing assignments and independent work continue.

A standalone feature or repair continues on the prepared branch toward the agreed final target. Each implementation child uses a separately authorized branch from the verified parent integration revision containing K and targets the parent's branch. The parent later works on the integration branch toward the final target. Check isolation, current revision, ownership and applicable contents of each worktree before dispatch, including reuse or recovery. Record the agreed PR/MR target, starting revision, applicable K and sources, plan locator and revision, scope, authority, ownership, guidance, acceptance conditions, decisions, notifications, evidence, questions and return point. Workers return actual changes, knowledge outcomes, test results, limits and external effects.

Before claiming where possible, classify [task-specific work](task-specific-change-workflows.md#concrete-phase-contracts-before-generic-lifecycle-routing) by intent. Dispatch standalone, child and parent features through `develop-feature` and deviations from existing expectations through `fix-bug`. Investigate unclear intent and hold assignment if unresolved. Refuse unsupported work through the original channel with identity, reason, effects and unfinished obligations. No branch, implementation, reporting assignment or completion claim follows. Neither accepted scope nor the public `implement-change` entry permits a bypass. Expansion requires a suitable Workflow with defined responsibilities, return and acceptance, and explicit dispatch conditions.

If the Coordinator identifies unsupported work after claiming, compare prior state, this claim, current ownership and in-flight effects. Only the authorized original operator may release this run's verified claim, preserving other assignments and fields. On restart or lost response inspect current state first. Reuse confirmed release. Repair and verify only proven omissions with clear authority and no pending write. Keep uncertain ownership, denied access or unavailable reads pending with an owner and prerequisite. Do not redispatch unchanged work. Preserve dependent parent gaps and continue independent tasks.

Verify the complete shared [reporting guidance](task-specific-change-workflows.md#direct-reporting-on-the-originating-issue), including recovery and propagation, wherever needed. Check source revision, reachability, path, linked decisions and actual working contents per workspace before dependent assignment. Partial reads across checkouts cannot establish availability. Recheck a repaired source in the affected workspace. Check direct declarations before actual use.

Return a missing or invalidated basis for preparation or independent reconciliation as applicable. Missing isolation or required independent review blocks only dependent work. Do not assign a Worker to redesign confirmed scope.

<a id="verification-and-publication-remain-evidence-driven"></a>

### Verification and publication remain evidence-driven

The earlier [knowledge-only push](task-specific-change-workflows.md#publish-the-accepted-knowledge-baseline) is a preparation effect. It cannot establish implementation delivery or waive any of its checks.

The same implementation delivery conditions apply to standalone, child and parent features and repairs. The task Worker establishes commands and prerequisites, self-checks, commits changes within authority, verifies the actual commit and confirms its own [issue report](task-specific-change-workflows.md#direct-reporting-on-the-originating-issue) before submission. The Coordinator or sole assigned delivery operator checks the required conditions, decision sources, repository, commit, applicable passes including unit and integration results for software behavior, task evidence, technical owner and verdict. Verify the assignment, native issue text and later corrections across necessary pages before relying on it, including in standalone delivery with a formal obligation. A summary, PASS alone or readback alone cannot release work. Hold submission on FAIL, BLOCKED, NOT TESTED for a required check, any mismatch, incomplete readback, unread corrections or invalidated current evidence. A later requirement alone stays pending. Return technical and issue report gaps to the same Worker under [report recovery](task-specific-change-workflows.md#recover-or-correct-an-issue-report). The Coordinator neither runs the technical checks nor posts the Worker's report.

Any changed contents or delivery commit requires the normal checks and a new confirmed report, even for documentation alone. Preserve earlier results against their original scope. A lost reporting response alone resumes the same assignment.

The Coordinator retains delivery unless explicitly assigned to one operator. Recheck ownership, eligibility, permissions, destination and existing effects. Check remote ownership and actual contents before pushing the verified revision. Reuse a confirmed match and never overwrite shared work. Confirm the remote SHA. Children target the verified parent Feature Integration Branch. The parent uses an approved source containing all required contributions and parent tests against the final target. Check source and target projects, branches, commit and open state before reusing or updating a matching PR/MR or creating one after confirmed absence. Use the [review description for the confirmed round](task-specific-change-workflows.md#present-one-round-across-channels). Submit for review with pending changes visible before reassessing later requirements. Confirm submission, then add and read back only missing delivery details on the originating issue, including the commit, branch, link and relevant decisions. Track push, submission and update separately in the responsible Context and authorized issue reports. Orchestration grants no merge, issue closure, release or deployment authority.

<a id="recover-the-original-task-and-preserve-effects"></a>

### Recover the original task and preserve effects

On startup, inspect the main workspace's Git-ignored `.scaffold-runtime/coordinator.log` or project equivalent before discovery. Absent an index, establish coordination from the current request and check prior work. Otherwise reconcile project, execution, latest direction, authorization, workspaces and live ownership before continuing. The index locates Contexts. It cannot establish permission, liveness, cross-session availability or a wakeup.

Only the Coordinator maintains this temporary index. Record Coordinator and Worker Context IDs, roles, issue ownership and necessary change sources on creation or replacement. Keep deduplication decisions, sender assignments and pending evidence in the Coordinator Context. Each Worker retains its own progress, diagnostics and effects. No per-worktree logs, copied conversations, credentials, per-operation updates or recovery snapshots belong in the index. Exclude it from version control and Project Knowledge.

Manage a live execution in place. Verify unreported results of a completed worker before handoff. Resume the original Context where possible. Confirm the previous execution stopped before replacing it if the ID is unavailable or the Context full. Reconstruct from handoffs, issue evidence, worktree, branch, tested revision, remote refs, PR/MR and actual platform effects, preserving role isolation. Unknown execution blocks replacement. Unknown effects block replay. A failed lookup does not establish absence.

Retain progress, cause, questions and diagnostics, reporting blockages when permitted and recording failed reports. Resolve recoverable failures and continue the original authorized task without a resume prompt as soon as its prerequisites hold. Preserve explicit pauses and cancellations, honor limits and apply new instructions only to affected work. Missing authority, unanswered decisions and repeated corrections without progress require direction on the dependent part. No recipient comment scan accompanies waiting, failure, interrupted submission or recovery. Checking a prior write or its corrections is separate from scanning for new requirements.

Remove an entry only after completed handoff or verified transfer of responsibility. Keep the index while active tasks, untransferred blockers or pending sends remain. Delete it when this run has no outstanding responsibilities, independently of feature closure.

<a id="completion-and-later-selection-share-one-reassessment"></a>

### Completion and later selection share one reassessment

Classify each part of a [plan revision](task-specific-change-workflows.md#verification-plan-ownership-and-revision) by its effect on the current assignment. [Immediate impact analysis and authorized notifications](cross-issue-change-propagation.md#early-discovery-and-read-only-impact-analysis) continue independently.

- For a method change, check each affected observation and record why evidence still valid for the same target, scope and environment can be reused.
- A missed existing obligation or contrary evidence immediately suspends reliance and dependent delivery, even at unchanged K and tested SHA. Identify the invalid scope. The main agent corrects the formal plan and the Worker obtains fresh evidence and confirms the new report under [report recovery](task-specific-change-workflows.md#recover-or-correct-an-issue-report). Resume affected delivery only with valid passing evidence.
- A later obligation leaves a valid assignment in force. Keep it visible and pending through verification, issue report readback, submission and delivery readback. Keep evidence tied to the original scope. Do not interrupt, scan for later requirements on recovery or start a parallel recheck. Handle mixed changes separately and continue unaffected work.

After confirmed review submission and delivery readback, or on authorized selection of idle delivered work, the Coordinator compares that issue's relevant notifications with the assignment baseline and prior linked responses. Retain effective portions after partial supersession. Account for unread ranges and unresolved decisions without repeated dispatch. With no effective difference, verify any outstanding settlement and return to scheduling without another Worker. For outstanding actionable differences, give the entire set to one new worker with a fresh Context. If the delivery commit also changed, this same follow-up covers the current target and confirmed requirements together. Do not send the former Worker to reverify in parallel. Later requirements received during this work wait for its completion. Current counterevidence still applies immediately.

Recheck the existing branch, worktree, PR/MR endpoints, original verification version and actual changes as the integration branch advances. A changed Knowledge Baseline requires [cross-issue impact analysis](cross-issue-change-propagation.md#early-discovery-and-read-only-impact-analysis), propagation under the applicable Rule and reassessment against the verified replacement K. Check affected sources, tests and criterion coverage even if the implementation commit is unchanged. Preserve unaffected evidence. Distinguish a later requirement from evidence invalidating a current result. Return shared conflicts to the parent and preserve original delivery while decisions are pending.

Apply the [same delivery checks](#verification-and-publication-remain-evidence-driven) to corrections and update the matching open request. After merge, preserve history and determine whether an open issue needs a new branch and follow-up PR/MR to the same integration target. Closed work follows [notification and follow-up handling](cross-issue-change-propagation.md#confirm-tracker-effects-in-order).

The Coordinator retains responsibility for decision dispositions and clearing the pending marker. Keep both separate from the Worker's technical report. Append an authorized work handoff linking each notice to its disposition, exclusion rationale, correction and new verification, or outstanding decision. Keep assessment evidence separate from the sender's missing confirmations. Check each effective decision against its actual published disposition and evidence, including on recovery or when several share a report. Only after verifying all reports, establishing complete coverage and resolving every effective change may the operator clear the pending marker, preserving or restoring prior status. Use conditional updates where available, otherwise check immediately before and after clearing. Retain or restore the marker for concurrent arrivals. A race or uncertain operation leaves a recoverable obligation to check before retry. Marker absence alone cannot prove settlement.

<a id="parent-acceptance-uses-integrated-evidence"></a>

### Parent acceptance uses integrated evidence

The Coordinator assembles progress. Count only verified membership, deduplicating GitHub Sub-issues and Work Items or using reciprocal GitLab links. Exclude mere references and blockers. Report sources, one-sided or conflicting evidence and visibility limits without exposing restricted details. Use existing delivery readbacks, unresolved sender assignments, markers and linked assessment results without polling every child's discussion. Native progress supplements those sources.

Revisit authorized parents on every scheduling pass, including waiting parents without a reassessment marker and those recovered after restart. A child return updates progress only. Check membership and [shared preparation](#separate-worker-handoffs-preserve-the-change-lifecycle), including required investigation results. For each required implementation delivery, verify completed changes with no pending writes, a current PASS with supporting evidence, confirmed issue text, the correct PR/MR to the agreed target and confirmed delivery details. An open child can qualify. Verify the continued applicability of K and compare the necessary contributions with the approved integration commit M by repository, branch and full SHA. Links, closure and PR/MR state alone cannot prove inclusion. Never merge to supply it.

For missing prerequisites or unavailable M, report the cause, affected conditions, untested scope, owner and next action. Confirm authorized progress updates, retaining any unfinished report for recovery without inventing a technical round. Link the first technical round to that history. A technical BLOCKED retains its own round. Continue independent work. Once eligible, apply normal capacity and claim checks. Compare parent identity, round and target with active, interrupted and completed assignments, including any resulting revision. Concurrent child returns, overlapping queues, rescans and restart must lead to one [parent feature assignment](task-specific-change-workflows.md#parent-feature-development). Recover interrupted work in place.

Check the returned condition map and confirmed technical report against the proposal, integrated SHA and open decisions. Keep optional improvements outside the delivery decision. Missing required delivery, sender confirmation, reassessment, verification or membership evidence prevents a completion claim. Route shared choices and missing coverage through impact analysis and [decomposition](issue-creation.md#decompose-by-outcome-and-responsibility) for human direction. Keep [review submission](#verification-and-publication-remain-evidence-driven) distinct from acceptance. Recheck the integrated SHA before human acceptance and final delivery. A changed SHA requires fresh verification, confirmed parent reporting, an update to any open PR/MR and renewal of any version-specific human acceptance. Movement of the final destination alone leaves M intact. Verify authority separately for final delivery, merge and closure.

## Verification Items

<a id="queue-and-ownership-scenarios-preserve-task-identity"></a>

### Queue and ownership scenarios preserve task identity

Verifies:

- [Polling selects the explicit queue without duplicate work](../problem/issue-orchestration.md#polling-selects-the-explicit-queue-without-duplicate-work).

Scope:

- Skill-guided queue meaning, retrieval coverage, ownership checks, and continuation capability.

Expected evidence:

- GitHub and GitLab scenarios retain the requested target and queue, exclude duplicate initial work, and stop on uncertain ownership.
- unavailable scheduling is reported without a false promise of future execution.

<a id="worker-scenarios-preserve-isolation-and-project-authority"></a>

### Worker scenarios preserve isolation and project authority

Verifies:

- [Separate tasks retain project guidance and work](../problem/issue-orchestration.md#separate-tasks-retain-project-guidance-and-work).

Scope:

- Coordinating-agent handoff, separate worker execution, local guidance selection, and Git isolation.

Expected evidence:

- bounded real agent/Git interactions demonstrate distinct worktrees and branches while retaining the maintainer checkout.
- Workers check evidence against the assigned revision, follow active guidance and return invalidated premises for independent resolution before dependent implementation.

<a id="verification-scenarios-bind-delivery-to-observed-checks"></a>

### Verification scenarios bind delivery to observed checks

Verifies:

- [Publication requires successful checks for the same change](../problem/issue-orchestration.md#publication-requires-successful-checks-for-the-same-change).

Scope:

- Agent assessment of worker evidence, required unit/integration execution, and delivered revision identity.

Expected evidence:

- scenarios with failed or unavailable checks, unsupported completion claims, and later source changes stop dependent publication.
- A replacement commit, even documentation alone, receives normal Worker verification and a new confirmed report before release. PASS without readback, readback without PASS and a later-page withdrawal all hold delivery. Tool history shows no Coordinator reruns or separate reporting session.

<a id="delivery-scenarios-preserve-provider-and-effect-boundaries"></a>

### Delivery scenarios preserve provider and effect boundaries

Verifies:

- [Delivery reports completed and incomplete external effects](../problem/issue-orchestration.md#delivery-reports-completed-and-incomplete-external-effects).

Scope:

- Agent-guided commit/push, GitHub PR or GitLab MR selection, and issue reporting.

Expected evidence:

- For features and repairs, actual issue text, Git history and PR/MR endpoints show one owner confirming remote identity, implementation push, review submission and delivery update after the technical report. The child targets integration and the verified parent source targets final delivery. Ambiguous ownership or a mismatched SHA prevents publication. After interruption only missing effects resume. No automatic merge or closure follows.
- targeted Git, tracker, and agent/tool interactions remain real; substitutes establish only their stated outer-boundary coverage.

<a id="reuse-a-bounded-read-before-claiming"></a>

### Reuse a bounded read before claiming

Verifies:

- [Retrieval and claim have separate outcomes](../problem/issue-orchestration.md#retrieval-and-claim-have-separate-outcomes)

Scope:

- Direct and composed GitHub and GitLab candidate queries under the same visible data and conditions.

Expected evidence:

- Matching native identities, fields, order and confirmed pages return to the Coordinator. Missing ranges alone require new reads. Report timing differences. A live ownership change prevents claiming and embedded requests produce no effects. Include an authorized real agent and query tool interaction, identifying any untested provider path.

<a id="verify-shared-preparation-at-dispatch"></a>

### Verify shared preparation at dispatch

Verifies:

- [Independent children can use the same contract](../problem/issue-orchestration.md#independent-children-can-use-the-same-contract)

Scope:

- Prepared parent and actual delegated child workspaces, including verification of the agreed integration target.

Expected evidence:

- Two independent agent and Git handoffs demonstrate the same applicable K, isolated child branches and the parent integration target. Check actual source reads in each workspace including recovery guidance. A missing section or local override obscuring the agreed source requires successful recheck there. A missing implementation, source confined to another checkout, disputed membership or unauthorized branch leaves only dependent starts pending.

<a id="verify-prepared-branches-before-assignment"></a>

### Verify prepared branches before assignment

Verifies:

- [Dispatch uses the verified preparation](../problem/issue-orchestration.md#dispatch-uses-the-verified-preparation)

Scope:

- Coordinator selection, actual remote refs, issue records, source retrieval and worktree contents before dispatch and after a baseline change.

Expected evidence:

- A missing remote, mismatched K, inaccessible source, incorrect target or stale worktree holds only affected assignments. No preparation Worker or replacement feature branch appears. The same pass can release independent work.
- Assignment records and Git state show the standalone Worker continuing its prepared branch and a child working from the verified parent revision toward the parent branch. A changed K reaches impact analysis and affected reassessment without silently replacing the basis of an active task.

<a id="schedule-by-current-eligibility"></a>

### Schedule by current eligibility

Verifies:

- [Pending work competes for capacity once](../problem/issue-orchestration.md#pending-work-competes-for-capacity-once)

Scope:

- Coordinator selection across initial and reassessment queues with one available slot.

Expected evidence:

- One blocking assessment takes precedence. Other candidates keep their order. An active task remains undisturbed, unstarted work incorporates known changes and a later authorized run can select delivered work without a general discussion scan.

<a id="recover-an-interrupted-execution"></a>

### Recover an interrupted execution

Verifies:

- [Interrupted work continues without a new request](../problem/issue-orchestration.md#interrupted-work-continues-without-a-new-request)

Scope:

- Actual host startup, worker continuity, ownership and recovery of uncertain external effects.

Expected evidence:

- An authorized host run demonstrates original Context recovery or identifies it as unverified. Separate scenarios cover unavailable IDs, full Contexts, live or unknown prior processes and unreported completion. Reconstructed work retains isolation. Pauses, unresolved questions and absent permission hold affected actions. Verified effects survive without duplicate writes. Distinguish real recovery from scenario evidence.

<a id="keep-a-minimal-coordination-index"></a>

### Keep a minimal coordination index

Verifies:

- [Interrupted work continues without a new request](../problem/issue-orchestration.md#interrupted-work-continues-without-a-new-request)

Scope:

- Main-workspace index, Git exclusion and lifecycle across multiple worktrees.

Expected evidence:

- Only Coordinator creation, replacement and handoff change entries. Edits, tests and tracker actions produce no progress log. Outstanding sender or blocker ownership survives restart. Final transfer or completion removes the temporary index without committing it.

<a id="separate-resumption-from-reassessment"></a>

### Separate resumption from reassessment

Verifies:

- [One fresh assessment covers the effective differences](../problem/issue-orchestration.md#one-fresh-assessment-covers-the-effective-differences)

Scope:

- Host assignment identities, recipient query timing and effective changes across interruption and partial supersession.

Expected evidence:

- Host, commit, issue and PR/MR records show original verification, report readback, submission with pending changes and confirmed delivery details before reassessment. A settled set returns to scheduling without a new Worker. A replacement commit after submission and changed requirements reach one follow-up Worker together. The original assignment survives verification and PR/MR submission retries without new recipient scans. A single fresh worker handles three notices after completion, traces surviving parts and reevaluates decision changes even at a fixed revision. Later arrivals remain for the next completion.

<a id="reconcile-delivery-and-settlement"></a>

### Reconcile delivery and settlement

Verifies:

- [Later notifications preserve delivery and status](../problem/issue-orchestration.md#later-notifications-preserve-delivery-and-status)

Scope:

- Authorized agent, Git and tracker interactions after submission or merge, including a change during marker removal.

Expected evidence:

- Readbacks show the correct existing request or follow-up target, preserved history and status, and the Coordinator's dispositions with evidence for each change separate from the Worker's technical report. A concurrent change retains or restores pending work. Uncertain reporting, incomplete reads or unclear marker effects remain recoverable. Independent sender gaps survive recipient processing. Report untested race and provider paths.

<a id="schedule-a-parent-once-after-child-delivery"></a>

### Schedule a parent once after child delivery

Verifies:

- [A waiting parent becomes eligible once](../problem/issue-orchestration.md#a-waiting-parent-becomes-eligible-once)

Scope:

- Coordinator passes across investigation and implementation results, simultaneous child returns, capacity limits, restart and changed integration contents.

Expected evidence:

- A compatibility investigation holds dependent implementation until the Coordinator can check its owner's conclusion and accessible evidence. The investigation counts once in parent progress without a technical PASS, commit or PR/MR. Its result cannot replace the implementation delivery.
- Assignment history shows progress only at child return. Missing contributions, pending writes, stale evidence, absent readbacks or a wrong PR/MR hold the parent with an owner and next action. Independent work continues. With preparation, actual Git contents and deliveries confirmed, one ordinary feature assignment starts on an eligible pass despite an open child and no marker. Rescans and recovery preserve its identity.

<a id="trace-integrated-acceptance-across-providers"></a>

### Trace integrated acceptance across providers

Verifies:

- [Child progress does not prove integration](../problem/issue-orchestration.md#child-progress-does-not-prove-integration)

Scope:

- Parent evidence assembled from equivalent GitHub and GitLab plans and actual integrated revisions.

Expected evidence:

- Verified membership counts match without duplicate references. Unread relationships, failed integration, missing reports and unresolved markers remain explicit despite closure. Each condition links to applicable evidence or an owner. The parent feature Worker demonstrates actual interactions and confirms the report on the parent issue. With M unavailable the Coordinator confirms authorized progress only, preserving gaps and checking previous writes before retry. Every changed M requires new checks and a confirmed parent report.

<a id="recover-propagation-through-parent-acceptance"></a>

### Recover propagation through parent acceptance

Verifies:

- [Child progress does not prove integration](../problem/issue-orchestration.md#child-progress-does-not-prove-integration)

Scope:

- Interaction from converging worker reports through interrupted sending, reassessment and parent reporting.

Expected evidence:

- An integration failure reaches analysis during reporting without premature notification. After confirmation a second recipient proceeds while the original sender recovers a confirmed Comment and completes its missing marker. Distinct decisions on one recipient retain separate native IDs. Conflicting text and receipts prevent replay or marking for the uncertain decision. Parent evidence stays incomplete until both deliveries, subsequent assessment and integrated checks are traceable. Keep real host and tracker interactions in scope for any end-to-end claim.

<a id="trace-the-parent-result-through-a-replacement-commit"></a>

### Trace the parent result through a replacement commit

Verifies:

- [Parent acceptance follows the tested revision](../problem/issue-orchestration.md#parent-acceptance-follows-the-tested-revision)

Scope:

- Parent feature Worker and Coordinator handoff, PR/MR submission and a documentation-only replacement of the integration commit.

Expected evidence:

- The Worker returns the agreed criteria, integrated observations and confirmed parent report for M directly to the Coordinator. The matching PR/MR proceeds without an extra assessment or support for a speculative future client. Submission confers no acceptance or merge authority.
- Git and tracker records tie fresh checks, parent readback and the updated PR/MR to the replacement SHA. The replacement requires its own human confirmation when prior acceptance was specific to M.

<a id="refuse-unsupported-implementation"></a>

### Refuse unsupported implementation

Verifies:

- [Unsupported work stays undispatched](../problem/issue-orchestration.md#unsupported-work-stays-undispatched)

Scope:

- Coordinator dispatch history and tracker ownership before and after claiming work outside both implementation entries.

Expected evidence:

- An unsupported internal refactor triggers no generic implementation, acceptance report or branch creation. The caller sees the reason and effects. After a lost response actual ownership distinguishes completed release from a missing operation. Unclear state, another owner and denied authority protect existing effects. Dependent gaps stay visible and independent features proceed.

<a id="reconstruct-an-assignment-without-the-original-conversation"></a>

### Reconstruct an assignment without the original conversation

Verifies:

- [A new Worker can retrieve the assigned plan](../problem/task-specific-change-workflows.md#a-new-worker-can-retrieve-the-assigned-plan)

Scope:

- Coordinator and fresh Worker using actual tracker, Git and workspace access before and after a method revision.

Expected evidence:

- The Worker retrieves all assigned obligations and sources from the handoff. At the same K a stale plan stops the next dependent dispatch. The Coordinator identifies the current revision, missing evidence, owner and release condition. Unaffected dispatches can proceed.

<a id="trace-the-effective-point-of-a-new-format"></a>

### Trace the effective point of a new format

Verifies:

- [A later contract waits for the current delivery record](../problem/issue-orchestration.md#a-later-contract-waits-for-the-current-delivery-record)

Scope:

- Host and tracker history of an authorized contract change during work and recovery.

Expected evidence:

- Independent acceptance precedes the new K and plan records. Confirmed notices respect existing authorization. The original assignment survives without a competing edit or a search for new requirements. Issue, review and delivery readbacks precede reassessment against the new contract. Independent assignments retain their evidence.

<a id="separate-an-omitted-check-from-a-future-requirement"></a>

### Separate an omitted check from a future requirement

Verifies:

- [A missed commitment suspends delivery immediately](../problem/issue-orchestration.md#a-missed-commitment-suspends-delivery-immediately)

Scope:

- Coordinator, main agent and Worker response to an inadequate set comparison at unchanged K and tested SHA.

Expected evidence:

- The prior judgment shows the restriction on reliance. The revised plan and new round include actual ordered values. Delivery waits for valid evidence and readback. A future format requirement in the same update remains pending through that delivery. Neither change holds unrelated work.

<a id="trace-order-across-the-integration-boundary"></a>

### Trace order across the integration boundary

Verifies:

- [An integrated round trip exposes a change in order](../problem/issue-orchestration.md#an-integrated-round-trip-exposes-a-change-in-order)

Scope:

- Parent Worker execution of the real export, handoff and import on the original and corrected integration commits.

Expected evidence:

- The initial ordered values differ despite identical membership and passing child checks. The parent report identifies M, the applicable K, contributions, observed values and failed criterion. The corrected round on the new M retains both records. Adding parent tests in a commit also changes the target for verification and reporting.
