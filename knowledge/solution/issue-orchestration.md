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

Arrange shared preparation when needed. Prepare an independent branch and worktree for each implementation issue and delegate to a separate worker host. Supply task scope, project context, available evidence, and actual maintainer direction. The worker checks the applicable declared guidance and obtains required knowledge acceptance before dependent implementation. Assess its returned evidence and unanswered questions rather than treating confidence as completion.

<a id="verify-and-deliver-reviewable-results"></a>

##### Verify and deliver reviewable results

Realizes: [Issue-driven change preparation](#issue-driven-change-preparation).

Check required coverage, revision identity, technical judgment and confirmed issue text against the assignment. Return gaps to the responsible operator. Publish only the verified change. Identify or create its PR/MR and confirm missing delivery details on the issue. Preserve partial work and reconcile uncertain effects before retry. Assemble integrated evidence for the maintainer separately from each child delivery.

#### Components and Boundaries

- **Coordinating agent host**, initially Codex, assigns one Coordinator to own all three responsibilities above. Coordination and semantic assessment remain adaptive agent behavior.
- **Project-local `orchestrate-issues` Skill** guides that host with coordination phases, outcomes, and provider references. Discovery metadata exposes the entry Skill through existing host integration. The Skill does not execute, poll, persist a process, or supply a clock independently.
- **Separate worker agent hosts** execute delegated tasks in assigned worktrees. Each reads the active local Harness, follows the assigned role and declared Workflow, and returns evidence under [delegation and restart](skill-composition.md#delegation-and-restart). Required independent knowledge review retains its own participants.
- **Task Workers** own [implementation and technical verification](task-specific-change-workflows.md#task-completion-requires-specific-evidence-and-original-authority). A separate integration Worker checks the parent candidate. For formal issue work, each Worker [publishes and confirms its own result](task-specific-change-workflows.md#report-the-assigned-result) in the same session. A fresh review chair organizes applicable parent review. The Coordinator retains the delivery decision within authority.
- **Existing host or external scheduling capability** provides actual waiting and reinvocation when available and authorized. It supplies no implicit promise of execution after a session ends.
- **Git, sufficient connected tracker tools, authenticated CLIs, and provider APIs** perform exact reads and writes. The agent chooses and interprets operations for the actual repository and provider. This capability is delivered as local Skill guidance and discovery metadata; execution and tool interfaces remain host-provided.

## Satisfies

[Issue-driven change preparation](#issue-driven-change-preparation) satisfies the following obligations.

- [Process only authorized queued issues](../problem/issue-orchestration.md#process-only-authorized-queued-issues)
- [Prepare each change independently](../problem/issue-orchestration.md#prepare-each-change-independently)
- [Verify the delivered revision](../problem/issue-orchestration.md#verify-the-delivered-revision)
- [Deliver reviewable results with tracker evidence](../problem/issue-orchestration.md#deliver-reviewable-results-with-tracker-evidence)
- [Dispatch only work with usable prerequisites](../problem/issue-orchestration.md#dispatch-only-work-with-usable-prerequisites)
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

`orchestrate-issues` directly declares the applicable delegated entry points for `prepare-feature-development`, `develop-feature` and `fix-bug`. For a decomposed feature, honor the project's explicit branch strategy. Otherwise verify or prepare a parent Feature Integration Branch from the confirmed final target baseline under specific authority. Verify ownership, remote, revision and availability before reuse or creation. An uncertain branch or missing permission holds dependent work without overwriting existing refs or silently switching to the main branch. Single features retain their ordinary target.

Reuse applicable [feature preparation](task-specific-change-workflows.md#reusable-feature-preparation). When shared preparation is missing, assign a separate Parent Worker to `prepare-feature-development` and check its returned shared sources, prerequisites and decisions per child. Parent work covers preparation, management and overall acceptance only. An accepted source still confined to the Parent Worker's checkout cannot release dependent children.

For each child, verify membership and the exact required result in its own workspace. An accessible accepted contract can suffice even with its provider open. A needed implementation must actually be available even if its issue closed. Treat native blockers as equivalent only where their meaning matches the stated prerequisite. Shared reads can proceed concurrently. Coordinate or sequence conflicting writes. Conflicting membership suspends affected starts and relationship edits for human resolution while existing assignments and independent work continue.

Assign each Child Worker a separate branch and worktree from a qualifying integration revision. Record the agreed PR/MR target, starting revision, task scope, authority, ownership, applicable guidance, acceptance conditions, incorporated decisions and notifications, known evidence, questions and return point in the task handoff. Check any reused workspace first. Return actual changes, knowledge and review outcomes, test results, limitations and external effects.

Before claiming where possible, classify [task-specific work](task-specific-change-workflows.md#concrete-phase-contracts-before-generic-lifecycle-routing) by intent. The Coordinator can dispatch implementation only through `develop-feature` for new or changed behavior and `fix-bug` for deviations from existing expectations. Investigate unclear intent and hold assignment if unresolved. Refuse unsupported work through the original channel with identity, reason, effects and unfinished obligations. No branch, implementation, reporting assignment or completion claim follows. Neither accepted scope nor the public `implement-change` entry permits a bypass. Expansion requires a suitable Workflow with defined responsibilities, return and acceptance, and explicit dispatch conditions.

If the Coordinator identifies unsupported work after claiming, compare prior state, this claim, current ownership and in-flight effects. Only the authorized original operator may release this run's verified claim, preserving other assignments and fields. On restart or lost response inspect current state first. Reuse confirmed release. Repair and verify only proven omissions with clear authority and no pending write. Keep uncertain ownership, denied access or unavailable reads pending with an owner and prerequisite. Do not redispatch unchanged work. Preserve dependent parent gaps and continue independent tasks.

Verify the complete shared [reporting guidance](task-specific-change-workflows.md#direct-reporting-on-the-originating-issue), including recovery and propagation, wherever needed. Check source revision, reachability, path, linked decisions and actual working contents per workspace before dependent assignment. Partial reads across checkouts cannot establish availability. Recheck a repaired source in the affected workspace. Check direct declarations before actual use.

Reuse checked accepted meaning where sufficient and independently reconcile material new meaning before implementation. Missing isolation or required independent review blocks only dependent work.

<a id="verification-and-publication-remain-evidence-driven"></a>

### Verification and publication remain evidence-driven

The task Worker establishes commands and prerequisites, self-checks, commits, verifies the actual commit and confirms its own [issue report](task-specific-change-workflows.md#direct-reporting-on-the-originating-issue) before submission. The Coordinator or sole assigned delivery operator checks the required conditions, decision sources, repository, commit, unit and integration passes, applicable task evidence, technical owner and verdict. Verify the assignment, native issue text and later corrections across necessary pages before relying on it, including in standalone delivery with a formal obligation. A summary, PASS alone or readback alone cannot release work. Hold affected delivery for missing evidence, unread corrections, withdrawal, unresolved changes or failed checks. Return technical and publication gaps to the same Worker under [report recovery](task-specific-change-workflows.md#recover-or-correct-an-issue-report). The Coordinator neither runs the technical checks nor posts the Worker's report.

Any changed contents or delivery commit requires the normal checks and a new confirmed report, even for documentation alone. Preserve earlier results against their original scope. A lost reporting response alone resumes the same assignment.

The Coordinator retains delivery unless explicitly assigned to one operator. Recheck ownership, eligibility, permissions, destination and existing effects. Push only the verified branch and confirm the remote commit. Check actual source and target projects, branches, commit and open state before reusing or creating the PR/MR. Children target the agreed integration branch by default. Confirm submission, then add and read back only missing commit, branch, link and decision dispositions on the originating issue. Track push, submission and update separately in the responsible Context and authorized issue reports. Orchestration grants no merge, issue closure, release or deployment authority.

<a id="recover-the-original-task-and-preserve-effects"></a>

### Recover the original task and preserve effects

On startup, inspect the main workspace's Git-ignored `.scaffold-runtime/coordinator.log` or project equivalent before discovery. Absent an index, establish coordination from the current request and check prior work. Otherwise reconcile project, execution, latest direction, authorization, workspaces and live ownership before continuing. The index locates Contexts. It cannot establish permission, liveness, cross-session availability or a wakeup.

Only the Coordinator maintains this temporary index. Record Coordinator and Worker Context IDs, roles, issue ownership and necessary change sources on creation or replacement. Keep deduplication decisions, sender assignments and pending evidence in the Coordinator Context. Each Worker retains its own progress, diagnostics and effects. No per-worktree logs, copied conversations, credentials, per-operation updates or recovery snapshots belong in the index. Exclude it from version control and Project Knowledge.

Manage a live execution in place. Verify unreported results of a completed worker before handoff. Resume the original Context where possible. Confirm the previous execution stopped before replacing it if the ID is unavailable or the Context full. Reconstruct from handoffs, issue evidence, worktree, branch, tested revision, remote refs, PR/MR and actual platform effects, preserving role isolation. Unknown execution blocks replacement. Unknown effects block replay. A failed lookup does not establish absence.

Retain progress, cause, questions and diagnostics, reporting blockages when permitted and recording failed reports. Resolve recoverable failures and continue the original authorized task without a resume prompt as soon as its prerequisites hold. Preserve explicit pauses and cancellations, honor limits and apply new instructions only to affected work. Missing authority, unanswered decisions and repeated corrections without progress require direction on the dependent part. No recipient comment scan accompanies waiting, failure, interrupted review or recovery. Checking a prior write or its corrections is separate from scanning for new requirements.

Remove an entry only after completed handoff or verified transfer of responsibility. Keep the index while active tasks, untransferred blockers or pending sends remain. Delete it when this run has no outstanding responsibilities, independently of feature closure.

<a id="completion-and-later-selection-share-one-reassessment"></a>

### Completion and later selection share one reassessment

New requirements wait while the original Worker finishes verification against its assigned conditions and publishes and confirms that result. Preserve the attribution to that earlier scope. [Immediate impact analysis and authorized notifications](cross-issue-change-propagation.md#early-discovery-and-read-only-impact-analysis) continue independently. Contrary evidence about the current result follows report recovery.

After that return, or when an idle issue is selected for reassessment, the Coordinator compares that issue's relevant notifications with the assignment baseline and prior linked responses. Retain effective portions after partial supersession. Account for unread ranges and unresolved decisions without repeated dispatch. Verified prior settlement needs no new worker. For outstanding actionable differences, give the entire set to one new worker with a fresh Context. If the delivery commit also changed, this same follow-up covers the current target and confirmed requirements together. Do not send the former Worker to reverify in parallel. Notifications received during this work wait for its completion.

Recheck the existing branch, worktree, PR/MR endpoints, original verification version and actual changes as the integration branch advances. Reuse applicable work and revisit the earliest affected phase, including when decisions changed without a Git change. Feature work rechecks accepted and accessible sources, tests and review coverage through preparation. Defects retain their repair path. Return shared conflicts to the parent and raise new [cross-issue differences](cross-issue-change-propagation.md#early-discovery-and-read-only-impact-analysis) through the outer owner. Preserve original delivery while decisions are pending.

Resolve known impacts before first submission. Update an applicable open request after checking its source and target. After merge, preserve history and determine whether an open issue needs a new branch and follow-up PR/MR to the same integration target. Closed work follows [notification and follow-up handling](cross-issue-change-propagation.md#confirm-tracker-effects-in-order).

The Coordinator retains responsibility for decision dispositions and clearing the pending marker. Keep both separate from the Worker's technical report. Append an authorized work handoff linking each notice to its disposition, exclusion rationale, correction and new verification, or outstanding decision. Keep assessment evidence separate from the sender's missing confirmations. Only after verifying all reports, establishing complete coverage and resolving every effective change may the operator clear the pending marker, preserving or restoring prior status. Use conditional updates where available, otherwise check immediately before and after clearing. Retain or restore the marker for concurrent arrivals. A race or uncertain operation leaves a recoverable obligation to check before retry. Marker absence alone cannot prove settlement.

<a id="parent-acceptance-uses-integrated-evidence"></a>

### Parent acceptance uses integrated evidence

The Coordinator assembles progress. Count only verified membership, deduplicating GitHub Sub-issues and Work Items or using reciprocal GitLab links. Exclude mere references and blockers. Report sources, one-sided or conflicting evidence and visibility limits without exposing restricted details. Use existing delivery readbacks, unresolved sender assignments, markers and linked assessment results without polling every child's discussion. Native progress supplements those sources.

Before integration checks require each necessary child to have finished implementation with no outstanding implementation writes, a verified current PASS and issue report, a confirmed PR/MR to the agreed integration branch and confirmed delivery details. Children can remain open and need no prior parent acceptance. Verify the candidate includes the deliveries. Identify M by repository, Feature Integration Branch and actual full commit SHA. Check the intended final destination separately. Movement of main alone triggers no new parent checks, report or review. Never merge to supply a missing candidate.

The `orchestrate-issues` Workflow directly declares `verify-change` for a separate read-only integration Worker assigned by the Coordinator. This Worker checks M against parent conditions, shared contracts and real cross-child interactions. Return missing cases and code changes to the responsible child. Under the same Workflow’s direct declaration of `report-acceptance-results`, the same integration Worker publishes on the parent issue without altering the source checkout. Cite child evidence in place. Confirm the parent report of M, results, limits and gaps, including known failure. Immediately escalate possible cross-issue changes for analysis even while reporting continues.

If M is missing or the check cannot start, the Coordinator uses `report-acceptance-results` within authority to publish and confirm only verified facts, affected conditions, missing prerequisites, owner and next action. Report the unavailable target where applicable, untested scope and absence of a technical round under a recoverable reporting assignment. Keep publication pending if writing is unavailable. The first actual check gets a technical round and new assignment linked to that record. A technical BLOCKED after execution starts retains its own round.

Map each condition to the observed evidence, changes, missing scope and unresolved decisions. Outstanding required delivery, sender confirmation, reassessment, verification or relationship evidence prevents completion. Route shared choices and missing coverage through impact analysis and [decomposition](issue-creation.md#decompose-by-outcome-and-responsibility) for human direction.

At the enabled [Committee Review](committee-review.md) checkpoint with verified capability and complete summary, the Coordinator directly assigns a fresh chair in another session under the declared `committee-review` Skill before human acceptance. Supply original scope, M, shared contracts, child interactions, criteria, observed coverage, unsettled notifications and pending decisions. The chair organizes three seats, tallies without voting and returns execution status, verdict, individual views, evidence and limits. The Coordinator receives the result and owns authorized follow-up and linked reporting. On recovery verify the original session and progress first.

Recheck M before review, acceptance and final delivery. For any new M repeat integration verification, publication and readback, including documentation-only changes. Preserve prior votes with their version. For a previously submitted candidate the independent chair returns the new version and differences to all three seats. Renew human confirmation when acceptance covered the previous commit. Verify human scope and authority separately for final delivery, merge and closure.

Wait for all three seats during retry. An unavailable or partial review retains known blockers and permits only otherwise eligible work. Count each submitted correction version once, without a fixed round limit while progress continues. Retries preserve votes and trigger neither a coding assignment nor notification scan. If corrections repeat without progress or designs conflict, pause the affected work and seek human direction with evidence, alternatives and consequences. Neither review nor a clean integration run grants product acceptance, publication or merge authority.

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
- workers follow the active lifecycle, retain required independent review, and return unanswered prerequisites without speculative implementation.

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

- Actual issue text and Git history distinguish the initial confirmed technical report, push, submission and delivery update. After interruption only missing effects resume. No automatic merge or closure follows.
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

- Parent preparation and actual delegated child workspaces, including default and project-specific integration targets.

Expected evidence:

- Two independent agent and Git handoffs demonstrate available shared sources, isolated branches and the agreed target. Check actual source reads in each workspace including recovery guidance. A missing section or local override obscuring the agreed source requires successful recheck there. A missing implementation, source confined to another checkout, disputed membership or unauthorized branch leaves only dependent starts pending.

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

- Host, commit and issue records show original verification and report readback before reassessment. A concurrent replacement commit and changed requirements reach one follow-up Worker together. The original task and review retry retain their assignments without new recipient scans. A single fresh worker handles three notices after completion, traces surviving parts and reevaluates decision changes even at a fixed revision. Later arrivals remain for the next completion.

<a id="reconcile-delivery-and-settlement"></a>

### Reconcile delivery and settlement

Verifies:

- [Later notifications preserve delivery and status](../problem/issue-orchestration.md#later-notifications-preserve-delivery-and-status)

Scope:

- Authorized agent, Git and tracker interactions after submission or merge, including a change during marker removal.

Expected evidence:

- Readbacks show the correct existing request or follow-up target, preserved history and status, and the Coordinator's dispositions with evidence for each change separate from the Worker's technical report. A concurrent change retains or restores pending work. Uncertain reporting, incomplete reads or unclear marker effects remain recoverable. Independent sender gaps survive recipient processing. Report untested race and provider paths.

<a id="trace-integrated-acceptance-across-providers"></a>

### Trace integrated acceptance across providers

Verifies:

- [Child progress does not prove integration](../problem/issue-orchestration.md#child-progress-does-not-prove-integration)

Scope:

- Parent evidence assembled from equivalent GitHub and GitLab plans and actual integrated revisions.

Expected evidence:

- Verified membership counts match without duplicate references. Unread relationships, failed integration, missing reports and unresolved markers remain explicit despite closure. Each condition links to applicable evidence or an owner. Verify the integration Worker starts only after required child delivery, checks actual interactions on M and publishes and confirms its result directly on the parent before returning to the Coordinator. With M or a checker unavailable, the Coordinator publishes and confirms only blocked facts under a recoverable assignment without a technical round. Restart confirms the original post before later testing receives its own round and report. Every changed M requires new checks and a confirmed parent report.

<a id="recover-propagation-through-parent-acceptance"></a>

### Recover propagation through parent acceptance

Verifies:

- [Child progress does not prove integration](../problem/issue-orchestration.md#child-progress-does-not-prove-integration)

Scope:

- Interaction from converging worker reports through interrupted sending, reassessment and parent reporting.

Expected evidence:

- An integration failure reaches analysis during reporting without premature notification. After confirmation a second recipient proceeds while the original sender recovers a confirmed Comment and completes its missing marker. Distinct decisions on one recipient retain separate native IDs. Conflicting text and receipts prevent replay or marking for the uncertain decision. Parent evidence stays incomplete until both deliveries, subsequent assessment and integrated checks are traceable. Keep real host and tracker interactions in scope for any end-to-end claim.

<a id="apply-the-integration-review-checkpoint"></a>

### Apply the integration review checkpoint

Verifies:

- [Integration review preserves outstanding decisions](../problem/issue-orchestration.md#integration-review-preserves-outstanding-decisions)

Scope:

- Declared review handoff after the summary and before human acceptance.

Expected evidence:

- Session identities and assignment history show a fresh chair distinct from the Coordinator organizing three reviewers, tallying and returning their views. The task includes the exact version, shared behavior and unsettled changes. Two matching votes with a retrying third remain pending. Partial coverage preserves blockers. Multiple fixes count as one revised submission, further progress permits more rounds and conflicting designs retain prior evidence for the maintainer. No automatic acceptance or publication follows.
- A replacement M before review, after review or after version-specific acceptance receives fresh checks and parent readback. After submission all three seats reconsider the new version. Prior votes remain intact and version-specific human acceptance is renewed even after documentation edits.

<a id="refuse-unsupported-implementation"></a>

### Refuse unsupported implementation

Verifies:

- [Unsupported work stays undispatched](../problem/issue-orchestration.md#unsupported-work-stays-undispatched)

Scope:

- Coordinator dispatch history and tracker ownership before and after claiming work outside both implementation entries.

Expected evidence:

- An unsupported internal refactor triggers no generic implementation, acceptance report or branch creation. The caller sees the reason and effects. After a lost response actual ownership distinguishes completed release from a missing operation. Unclear state, another owner and denied authority protect existing effects. Dependent gaps stay visible and independent features proceed.
