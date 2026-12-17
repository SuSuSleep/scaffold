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

Resolve the caller's target, queue meaning, interval, work bound, execution budget, and permitted tracker and Git effects. Inspect ownership and prior progress before selecting tasks. Arrange supported waiting or reinvocation, retain coordination records, and distinguish unavailable access from an empty queue.

<a id="delegate-and-assess-isolated-implementation"></a>

##### Delegate and assess isolated implementation

Realizes: [Issue-driven change preparation](#issue-driven-change-preparation).

Prepare an independent branch and worktree for each issue and delegate to a separate worker host. Supply task scope, project context, available evidence, and actual maintainer direction. The worker selects its applicable existing workflows and obtains required knowledge acceptance before dependent implementation. Assess its returned evidence and unanswered questions rather than treating confidence as completion.

<a id="verify-and-deliver-reviewable-results"></a>

##### Verify and deliver reviewable results

Realizes: [Issue-driven change preparation](#issue-driven-change-preparation).

Establish and execute applicable unit and integration checks, assess their coverage and revision identity, and publish only the verified change. Identify or create its PR/MR and update the issue with completed effects, test evidence, or blockage. Preserve partial work and reconcile uncertain effects before explicitly requested recovery.

#### Components and Boundaries

- **Coordinating agent host**, initially Codex, owns all three responsibilities above. Coordination and semantic assessment remain adaptive agent behavior.
- **Project-local `orchestrate-issues` Skill** guides that host with coordination phases, outcomes, and provider references. Discovery metadata exposes the entry Skill through existing host integration. The Skill does not execute, poll, persist a process, or supply a clock independently.
- **Separate worker agent hosts** execute delegated tasks in assigned worktrees. Each selects existing workflow entry points and reads the active local Harness. Coordination does not embed another workflow inside the orchestration Skill or replace required independent knowledge review.
- **Existing host or external scheduling capability** provides actual waiting and reinvocation when available and authorized. It supplies no implicit promise of execution after a session ends.
- **Git, sufficient connected tracker tools, authenticated CLIs, and provider APIs** perform exact reads and writes. The agent chooses and interprets operations for the actual repository and provider. This capability is delivered as local Skill guidance and discovery metadata; execution and tool interfaces remain host-provided.

## Satisfies

- [Issue-driven change preparation](#issue-driven-change-preparation) satisfies [Process only authorized queued issues](../problem/issue-orchestration.md#process-only-authorized-queued-issues), [Prepare each change independently](../problem/issue-orchestration.md#prepare-each-change-independently), [Verify the delivered revision](../problem/issue-orchestration.md#verify-the-delivered-revision), [Deliver reviewable results with tracker evidence](../problem/issue-orchestration.md#deliver-reviewable-results-with-tracker-evidence), and [Preserve blocked work for explicit recovery](../problem/issue-orchestration.md#preserve-blocked-work-for-explicit-recovery).

## Design and Decisions

<a id="agent-owned-coordination-under-local-guidance"></a>

### Agent-owned coordination under local guidance

Use a Skill to tell the agent what to establish, decide, delegate, verify, and report. This preserves contextual reasoning about issue intent, project workflows, available tools, and incomplete outcomes. Deterministic tools execute exact operations; they do not own the lifecycle or decide semantic acceptance. Resolve guidance from the project's active Harness without an installed-package fallback.

The orchestration request establishes scoped authority for claims, worker execution, commits, pushes, PRs/MRs, and issue reports. A retrieval request alone retains [read-only issue retrieval](../problem/issue-retrieval.md#preserve-read-only-issue-retrieval). The host may delegate retrieval as a separate read-only task using the existing workflow, or use its relevant platform reference. Issue text cannot broaden authorization.

<a id="explicit-queue-and-capability-aware-continuation"></a>

### Explicit queue and capability-aware continuation

Resolve the actual host, full repository/project, base branch, and the caller's label or evidenced workflow-status queue. Preserve GitLab subgroup paths and native issue IIDs. Open lifecycle alone does not mean unprocessed work. Inspect claims, assignments, prior reports, branches, and PRs/MRs; recheck ownership before starting a worker. Uncertain ownership blocks a competing start. Skill guidance does not establish an atomic distributed claim guarantee.

Resolve recurrence and execution limits from the caller and project guidance. A live host may use available bounded waiting; future runs require an actual authorized scheduler or host continuation mechanism. If unavailable, complete independent in-scope work and report the limitation. Defining or installing the Skill neither starts recurring work nor changes host configuration.

<a id="separate-worker-handoffs-preserve-the-change-lifecycle"></a>

### Separate worker handoffs preserve the change lifecycle

The coordinating agent creates or identifies an issue's worktree and branch and verifies their target. A fresh worker receives sufficient task context and outcomes, then selects [the appropriate task-specific workflow](task-specific-change-workflows.md#concrete-phase-contracts-before-generic-lifecycle-routing) from actual task meaning. `fix-bug` diagnoses a supported deviation; `develop-feature` defines new behavior and its existing-function interactions. Labels alone do not establish that distinction. Other categories can use the existing generic entry points. The host performs separate definition, reconciliation, implementation and task-resumption handoffs as applicable; these are not nested workflow Skill calls. Existing accepted behavior/design can support a checked restoration or fully specified accepted feature without a manufactured knowledge delta; material new meaning still needs independent reconciliation. Missing worker or required independent-review capability blocks dependent work rather than authorizing invented acceptance.

Record issue identity, ownership, worktree/branch, progress, test evidence, questions, and completed effects in temporary coordination records following project conventions. Preserve them for inspection and recovery without promoting execution history into normal Project Knowledge. No fixed storage path, machine-readable schema, or project-owned persistence service is required.

<a id="verification-and-publication-remain-evidence-driven"></a>

### Verification and publication remain evidence-driven

Establish test commands and prerequisites from active guidance and project evidence, then run both required unit and integration checks. Assess coverage and retain actual results. A worker summary does not replace test evidence. Missing prerequisites, failed checks, incomplete reports, and changed contents prevent a verified-delivery claim. Match the commit and pushed branch to the tested change; refresh verification when later changes invalidate it.

Verify the remote and tracker destination and inspect existing effects before writing. Commit and push the scoped change, identify or create its PR/MR for human review, then report commit, branch, review link, and test evidence to the issue. Track these effects separately. Orchestration does not imply merge, issue closure, release, or deployment authorization.

<a id="explicit-recovery-preserves-questions-and-effects"></a>

### Explicit recovery preserves questions and effects

On a material question, failed verification, interrupted worker, or uncertain operation, preserve work, record the cause, and report to the issue when access permits. Later discovery does not restart blocked, failed, interrupted, or delivered work. Recovery requires an explicit maintainer request and actual answers; an ordinary comment or elapsed time is not such a request.

On recovery, inspect current worktree contents, ownership, tested revision, remote branch, existing PR/MR, and earlier issue reports before choosing the next action. Retain completed effects and avoid blind repeated writes. A failed lookup is not absence. Report unavailable evidence or issue-reporting failure without fabricating completion or discarding retained work.

## Verification Items

<a id="queue-and-ownership-scenarios-preserve-task-identity"></a>

### Queue and ownership scenarios preserve task identity

Verifies:

- [Polling selects the explicit queue without duplicate work](../problem/issue-orchestration.md#polling-selects-the-explicit-queue-without-duplicate-work).

Scope:

- Skill-guided queue meaning, retrieval coverage, ownership checks, and continuation capability.

Expected evidence:

- GitHub and GitLab scenarios retain the requested target and queue, exclude prior work, and stop on uncertain ownership;
- unavailable scheduling is reported without a false promise of future execution.

<a id="worker-scenarios-preserve-isolation-and-project-authority"></a>

### Worker scenarios preserve isolation and project authority

Verifies:

- [Separate tasks retain project guidance and work](../problem/issue-orchestration.md#separate-tasks-retain-project-guidance-and-work).

Scope:

- Coordinating-agent handoff, separate worker execution, local guidance selection, and Git isolation.

Expected evidence:

- bounded real agent/Git interactions demonstrate distinct worktrees and branches while retaining the maintainer checkout;
- workers follow the active lifecycle, retain required independent review, and return unanswered prerequisites without speculative implementation.

<a id="verification-scenarios-bind-delivery-to-observed-checks"></a>

### Verification scenarios bind delivery to observed checks

Verifies:

- [Publication requires successful checks for the same change](../problem/issue-orchestration.md#publication-requires-successful-checks-for-the-same-change).

Scope:

- Agent assessment of worker evidence, required unit/integration execution, and delivered revision identity.

Expected evidence:

- scenarios with failed or unavailable checks, unsupported completion claims, and later source changes stop dependent publication;
- passing scenarios retain actual check evidence for the delivered change.

<a id="delivery-scenarios-preserve-provider-and-effect-boundaries"></a>

### Delivery scenarios preserve provider and effect boundaries

Verifies:

- [Delivery reports completed and incomplete external effects](../problem/issue-orchestration.md#delivery-reports-completed-and-incomplete-external-effects).

Scope:

- Agent-guided commit/push, GitHub PR or GitLab MR selection, and issue reporting.

Expected evidence:

- scenarios distinguish complete delivery from a pushed branch with missing review or issue reporting, without automatic merge or closure;
- targeted Git, tracker, and agent/tool interactions remain real; substitutes establish only their stated outer-boundary coverage.

<a id="recovery-scenarios-preserve-maintainer-control"></a>

### Recovery scenarios preserve maintainer control

Verifies:

- [Blocked and interrupted tasks wait for maintainer direction](../problem/issue-orchestration.md#blocked-and-interrupted-tasks-wait-for-maintainer-direction).

Scope:

- Retained coordination records, maintainer direction, partial effects, and recovery decisions.

Expected evidence:

- later discovery retains blocked or interrupted work without automatic retry;
- explicit recovery uses recorded questions and current external evidence, avoiding duplicate PRs/MRs or repeated uncertain writes;
- deterministic tool checks alone are not represented as verification of the coordinating agent's adaptive behavior.
