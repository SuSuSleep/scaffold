# Task-Specific Change Workflows

## Intent

Help a developer or coding agent carry a defect repair or new feature from investigation to verified completion. Shared change-lifecycle support remains useful, but each task needs concrete preparation that supplies evidence for its decisions and implementation.

Related-to: [Change Lifecycle and Reconciliation](change-lifecycle-and-reconciliation.md) and [Issue-Driven Change Delivery](issue-orchestration.md).

## Requirements

<a id="assess-what-the-report-supports"></a>

### Assess what the report supports

Determine whether a reported problem concerns an existing obligation or a requested change, and what preparation can proceed. Use the request, relevant discussion and available project evidence. Equivalent information in a direct request or an issue must support the same assessment regardless of labels, formatting or omitted optional details.

Explain material gaps and which work depends on them. Continue independent investigation where possible. When no useful independent step remains, identify the missing evidence or decision needed to proceed. A complete report alone grants no authority to implement a change or update the tracker.

<a id="establish-evidence-for-defect-repair"></a>

### Establish evidence for defect repair

Before selecting a repair, establish the expected behavior and its authoritative basis, the observed deviation, relevant conditions, and evidence supporting the causal explanation and affected scope. Distinguish symptoms, competing explanations, confirmed causes, and remaining uncertainty. An issue label, a plausible code location, or a changed test expectation cannot establish a defect or its cause by itself.

Use a reproduction or sufficiently supported alternative evidence. When investigation cannot establish the expected behavior or support a safe repair decision, retain the evidence and the next bounded investigation or owner decision rather than claiming diagnosis or completion. Do not require an unsupported universal root cause or expose production to unauthorized experiments. A diagnosis-only request ends with the findings, limits and next steps. It entails no implementation or publication.

<a id="establish-feature-behavior-and-existing-function-interactions"></a>

### Establish feature behavior and existing-function interactions

Before choosing a new feature's realization, establish users, relevant scenarios, observable acceptance conditions, scope, and non-goals. Determine how the intended behavior cooperates with existing functions and constraints, including applicable ownership, interfaces, state/data, failure behavior, compatibility, and transition concerns. Existing code or a requested technical mechanism alone does not establish the desired product behavior.

Materially unresolved behavior or integration choices must remain explicit and block dependent implementation while independent investigation continues.

<a id="base-change-decisions-on-supported-accepted-intent"></a>

### Base change decisions on supported accepted intent

Select a justified repair or feature approach using relevant evidence, alternatives, effects, and observable verification boundaries. Preserve the existing acceptance-first lifecycle and independent reconciliation of changed Project Knowledge.

A sufficiently specified feature implementation or bounded repair may reuse an unambiguous accepted behavior and design baseline when its applicability and scope are checked and it introduces no material semantic change. Record the accepted source and why it covers the selected scope; do not manufacture a new requirement or knowledge document solely to permit implementation. A goal or requirement alone does not cover an unsettled material design decision. Conflicting intent, new obligations, changed design meaning, or newly material durable reasoning require definition and independent reconciliation before dependent implementation.

Related-to: [Accepted-change lifecycle](change-lifecycle-and-reconciliation.md#accepted-change-lifecycle).

<a id="complete-and-verify-the-specific-task"></a>

### Complete and verify the specific task

Preserve the task's evidence, decisions, accepted basis, scope, pending questions, and completion conditions across lifecycle handoffs. Preparation alone must not be reported as a completed repair or implemented feature.

Repair completion must demonstrate the original failure or supported causal condition is addressed and relevant existing behavior remains valid. Judge a feature against the acceptance criteria of the confirmed proposal. Hypothetical constraints, preferences and unrequested extensions cannot add criteria or delay delivery. Demonstrate each agreed outcome and check affected existing interactions for regressions. For a [parent feature](issue-orchestration.md#show-parent-acceptance-against-the-integrated-revision), cover the integrated behavior and close gaps in cross-child tests within the accepted scope.

Before production edits, complete the [local design](change-lifecycle-and-reconciliation.md#settle-shared-design-before-assigning-work) and compare planned cases with accepted conditions. Close gaps in required interactions, failure handling and regressions. Follow applicable testing and lint policy. A successful result requires self-checks followed by verification of the actual commit. Any change to the contents or delivery commit, even documentation alone, requires fresh verification and a new result. Report unavailable coverage or unresolved outcomes. A discovery invalidating the diagnosis, acceptance, or design returns work to the affected decision stage. Publication or tracker changes remain limited to the caller's actual authorization.

<a id="return-results-within-the-original-assignment"></a>

### Return results within the original assignment

A technical result must identify the responsible party, tested scope, decisions, revision, observations, available evidence and limitations. Return standalone work and any follow-up verification through the original request, even when it cites an issue. A reference and comment access alone create no reporting assignment.

When formal reporting is part of the task, the party performing the verification must publish a faithful account on the originating issue and confirm its actual text there. Preserve the distinction between the technical judgment and successful reporting. Unavailable access leaves this obligation open. Keep errors, corrections and restrictions on reliance traceable to the original result. This also applies to [parent integration results](issue-orchestration.md#show-parent-acceptance-against-the-integrated-revision).

Give maintainers a consistent view of criterion completion, verification, delivery, risks and next actions across the applicable issue comment, review request and conversation. Keep technical details available on demand. Preserve the full history of verification rounds and keep the source issue checklist current within authority.

<a id="provide-a-reusable-feature-preparation-result"></a>

### Provide a reusable feature preparation result

Before plan confirmation, show the confirmed design, affected sources and versions, shared and local responsibilities, dependencies, knowledge changes, existing coverage and [Verification Plan](#make-verification-reviewable-before-implementation). Identify gaps, their effects and what can proceed independently. A read-only preview offers the same analysis, identifying any work that lacks a basis for readiness. It leaves knowledge, issues, branches, commits and scheduling untouched.

Preserve valid evidence and confirmed choices. Recheck invalidated conclusions and their consequences against actual preparation revisions. For issue work apply [formal preparation](#require-preparation-for-every-issue-implementation).

For a divided feature, prepare shared contracts, compatibility, migration and joint acceptance once. All children share the parent's baseline and integration branch. Identify each child's usable portion and remaining dependencies. A changed baseline requires reassessment of affected conclusions. Return disputed decisions to the maintainer.

Report Ready for Development only for scope with verified preparation and usable prerequisites. Identify missing permissions, stale or unavailable sources and uncertain effects. Preserve completed work and verify prior effects before retrying. Preparation alone never queues, dispatches or implements work, submits it for review or grants delivery authority.

Related-to: [Give maintainers control over feature decomposition](issue-creation.md#give-maintainers-control-over-feature-decomposition) and [Independently reconciled Project Knowledge](change-lifecycle-and-reconciliation.md#independently-reconciled-project-knowledge).

<a id="require-preparation-for-every-issue-implementation"></a>

### Require preparation for every issue implementation

Before dispatch or implementation, every issue must be Ready for Development. This includes existing and queued issues and small repairs that only restore accepted behavior. Reports, diagnosis and pure investigation may precede preparation. Reuse verified preparation while it remains applicable.

The main agent confirms scope, responsibilities, dependencies and the Verification Plan with the maintainer. Within authority, create or reuse and verify issue identities and relationships, confirm the target and establish or verify the remote development branch. Independently reconcile changed knowledge. Reuse an applicable accepted commit without an empty commit. Verify participants can retrieve the exact version and sources. Record and read back the Knowledge Baseline and applicable plan on each relevant issue. Check links, versions, coverage and prerequisites per scope. A brief or concise plan cannot waive these steps.

Related-to: [Dispatch only work with usable prerequisites](issue-orchestration.md#dispatch-only-work-with-usable-prerequisites).

<a id="make-verification-reviewable-before-implementation"></a>

### Make verification reviewable before implementation

For each [affected obligation](change-lifecycle-and-reconciliation.md#account-for-every-affected-obligation), identify the source and version, owner, starting conditions, trigger, expected observations and prohibited effects. Show the check level, interactions that must remain real, permissible substitutes, required evidence, feasibility, missing prerequisites and joint acceptance point. Cover material success, boundary, failure, regression, concurrency, migration and recovery risks. Each new case must expose a plausible violation of a commitment. Resolve missing methods or owners before dependent confirmation or implementation.

A direct assignment, including one citing an issue only as background, uses a transferable Task Brief with the same applicable design and verification checks. No issue or remote preparation branch is required. A small repair can describe the trigger, recovery and neighboring regressions briefly and reference the remaining details.

<a id="preserve-the-applicable-plan-across-handoffs"></a>

### Preserve the applicable plan across handoffs

Keep the current formal plan accessible from each issue. A new participant must be able to recover the assigned obligations, knowledge version, plan revision, sources and limitations without the original conversation. Preserve the prior basis and explain what changed, why, for whom and when it applies. A plan change need not change K. Preserve valid evidence only for the same tested version, scope and environment.

Workers can refine local tests. Changes to shared checks, required evidence or responsibilities go to the main agent for plan revision and readback. Handle [effects on active work](issue-orchestration.md#reassess-effective-changes-after-work-finishes) according to whether the original evidence remains sufficient.

## Acceptance Criteria

<a id="the-next-step-follows-from-available-evidence"></a>

### The next step follows from available evidence

For:

- [Assess what the report supports](#assess-what-the-report-supports).

Given:

- a report whose label or completeness may misrepresent what the requester needs.

When:

- the agent compares the report with available evidence before proceeding.

Then:

- The agent explains the supported task type or identifies what prevents classification.
- Sufficient evidence allows the corresponding preparation to proceed.
- With material gaps, the agent names a bounded independent check and holds dependent work, or reports the specific prerequisite blocking all further progress.

<a id="defect-investigation-distinguishes-causes-from-symptoms"></a>

### Defect investigation distinguishes causes from symptoms

For:

- [Establish evidence for defect repair](#establish-evidence-for-defect-repair).

Given:

- a reported defect with expected-behavior evidence and multiple plausible explanations.

When:

- the repair task is investigated.

Then:

- the observed conditions and reproduction or alternative evidence are retained;
- discriminating checks support or reject explanations, with scope and uncertainty stated; and
- the proposed repair follows the supported causal explanation. A diagnosis-only request returns the evidence and limits without starting the repair, issuing a report on the tracker or publishing a branch.

<a id="unsupported-diagnosis-stays-open-for-investigation"></a>

### Unsupported diagnosis stays open for investigation

For:

- [Establish evidence for defect repair](#establish-evidence-for-defect-repair).

Given:

- a report with unavailable reproduction prerequisites, disputed expected behavior, or insufficient causal evidence.

When:

- the agent reaches its investigation limit.

Then:

- it reports the missing evidence or decision and a bounded next step;
- it does not treat failure to reproduce as proof of absence, a guess as an accepted cause, or speculative production edits as diagnosis.

<a id="feature-decisions-account-for-existing-behavior"></a>

### Feature decisions account for existing behavior

For:

- [Establish feature behavior and existing-function interactions](#establish-feature-behavior-and-existing-function-interactions).

Given:

- a requested feature interacting with existing state, services, or user behavior.

When:

- the feature approach is selected.

Then:

- observable scenarios and non-goals define its intended behavior;
- relevant success/failure interactions, compatibility and transition concerns inform the selected approach and test scope; and
- unresolved material choices prevent dependent implementation rather than being silently defaulted.

<a id="restoration-reuses-accepted-intent-without-inventing-knowledge"></a>

### Restoration reuses accepted intent without inventing knowledge

For:

- [Base change decisions on supported accepted intent](#base-change-decisions-on-supported-accepted-intent).

Given:

- a repair or sufficiently specified feature with an unambiguous accepted baseline, or a task that changes or conflicts with that baseline.

When:

- its implementation basis is assessed.

Then:

- a restoration-only repair or already accepted feature implementation identifies accepted sources, task-specific evidence and checked scope without manufacturing new knowledge;
- a material knowledge change is independently reconciled before dependent implementation; and
- code, tests, labels, or the task agent's confidence do not independently accept new intent.

<a id="handoffs-retain-task-specific-completion-evidence"></a>

### Handoffs retain task-specific completion evidence

For:

- [Complete and verify the specific task](#complete-and-verify-the-specific-task).

Given:

- a prepared repair or feature that crosses definition, acceptance or implementation boundaries.

When:

- execution resumes or completion is assessed.

Then:

- its brief, accepted baseline and pending dependencies remain available;
- planned coverage accounts for the accepted conditions, including interactions missing from existing tests. Actual unit, integration and applicable regression results demonstrate the repair or feature on the committed revision.
- a later change requires the normal checks on the new revision before success, even for a documentation edit.
- a new contradiction returns to the affected analysis or acceptance stage; and
- preparation, skipped verification, or unauthorized publication is not presented as completed delivery.

<a id="technical-results-follow-the-original-request"></a>

### Technical results follow the original request

For:

- [Return results within the original assignment](#return-results-within-the-original-assignment)

Given:

- a standalone technical request with or without an issue reference and a later challenge to one observation.

When:

- the result is returned and follow-up checks resume after interruption.

Then:

- The original handoff identifies the disputed scope, owner, actual revision, evidence and updated result. Changed work receives fresh verification. No issue creation, report or platform confirmation is required or initiated.

<a id="formal-reports-preserve-the-source-judgment"></a>

### Formal reports preserve the source judgment

For:

- [Return results within the original assignment](#return-results-within-the-original-assignment)

Given:

- a task requires an issue report and the provided evidence may be incomplete, inconsistent or subject to correction.

When:

- publication is requested, interrupted or challenged.

Then:

- The party that performed the verification publishes the result on the originating issue and confirms that the text attributes each result and limitation to its source. A required attachment for a different commit or totals contradicting success leave the affected result pending clarification. Reporting supplies no new technical judgment.
- Uncertain publication remains open until verified. Resumption preserves confirmed effects. A transcription correction preserves the original decision. Counterevidence suspends reliance on the disputed conclusion until the limitation and responsibility are recorded and fresh results are confirmed.

<a id="maintainers-can-see-progress-and-regressions"></a>

### Maintainers can see progress and regressions

For:

- [Return results within the original assignment](#return-results-within-the-original-assignment)

Given:

- a formal assignment has an ordered set of criteria and an issue checklist.

When:

- verification leaves some items unmet, a recheck reverses an earlier result and a subsequent verified change goes to review.

Then:

- Each round has a full comment linking its predecessor when present. Acceptance Criteria comes first with every original criterion verbatim and in order, checked only for verified satisfaction. The count and percentage include every item in the denominator. Each unchecked item explains failure, blockage or missing verification. Metadata comes second.
- The authorized issue checklist reflects both gains and regressions. Older rounds remain available. A blocked update is visible separately from the technical judgment.
- The review description highlights what to review and links the report. The brief conversation gives progress and the next action. All applicable views agree for the same round and expose risks, blockers, limitations and decisions without expanding technical details.

<a id="preparation-stops-at-the-requested-boundary"></a>

### Preparation stops at the requested boundary

For:

- [Provide a reusable feature preparation result](#provide-a-reusable-feature-preparation-result)

Given:

- the same single feature described directly, in an issue or through earlier preparation, with an applicable accepted design.

When:

- the developer requests a local assessment, authorized formal preparation or direct delivery.

Then:

- Each route identifies equivalent scope, applicable sources and revision, interactions, acceptance and gaps. Valid decisions survive reuse. Local assessment requires no publication. Direct delivery can use the accepted basis without creating an issue or repeating preparation.
- Formal preparation verifies the issue, remote development branch, retrievable baseline and current plan before declaring readiness. The existing accepted revision suffices without an empty commit. No queue action, dispatch, implementation or review submission follows from preparation alone.

<a id="partial-preparation-resumes-without-duplicating-work"></a>

### Partial preparation resumes without duplicating work

For:

- [Provide a reusable feature preparation result](#provide-a-reusable-feature-preparation-result)

Given:

- a confirmed plan needs a change to accepted knowledge and an authorized issue creation, branch publication or baseline update has an uncertain outcome.

When:

- preparation resumes with limited access and later obtains the missing evidence or permission.

Then:

- Each affected issue stays pending while any required effect is uncertain or its baseline is inaccessible, stale or inconsistent. The maintainer sees the confirmed effects, outstanding check and owner.
- The agent preserves matching issues, branches and accepted revisions. Only missing authorized effects resume. Readers can verify each ready issue against the published knowledge without an implementation delivery.

<a id="each-child-can-identify-its-usable-starting-point"></a>

### Each child can identify its usable starting point

For:

- [Provide a reusable feature preparation result](#provide-a-reusable-feature-preparation-result)

Given:

- an accepted shared contract is initially available only to its author and one of two children also needs a migration decision.

When:

- the parent is prepared and the contract subsequently becomes available at the agreed integration revision with verified issue references.

Then:

- The first handoff identifies both availability gaps. Both children can then obtain the same contract at the same accepted revision. The independent child can proceed while the other retains the migration blocker. A later shared change reopens only affected conclusions, with disputed choices returned to the maintainer.

<a id="changed-meaning-must-pass-independent-acceptance"></a>

### Changed meaning must pass independent acceptance

For:

- [Base change decisions on supported accepted intent](#base-change-decisions-on-supported-accepted-intent)

Given:

- a design confirmed by the maintainer with no accepted change to Project Knowledge.

When:

- the developer requests preparation for implementation.

Then:

- The design remains pending for dependent work until authorized independent reconciliation accepts it. Review checks that the recorded knowledge faithfully represents the confirmed design and addresses actual conflicts. An alternative preference alone does not reopen it. Unrelated accepted scope remains reusable. Acceptance alone grants no implementation authority.

<a id="feature-delivery-requires-evidence-beyond-preparation"></a>

### Feature delivery requires evidence beyond preparation

For:

- [Complete and verify the specific task](#complete-and-verify-the-specific-task)

Given:

- a prepared feature with implementation authority, an available accepted basis and a change affecting an existing interaction.

When:

- implementation and verification results return to the original task.

Then:

- Each required behavior and affected interaction is checked against the delivered revision. A missing interaction check remains outstanding even when implementation succeeded. An invalidated decision reopens the affected work.
- For a parent feature, adequate existing tests can demonstrate integrated behavior without a new commit. Added parent tests appear in the verified and reported revision alongside the required child contributions.

<a id="feature-acceptance-stays-within-the-confirmed-proposal"></a>

### Feature acceptance stays within the confirmed proposal

For:

- [Complete and verify the specific task](#complete-and-verify-the-specific-task)

Given:

- the confirmed proposal requires a CSV export of every selected row. Support for XLSX falls outside the proposal.

When:

- the agent checks one revision that exports every selected row and passes the required checks, and another that omits the last selected row.

Then:

- The first revision can proceed to authorized delivery without adding another format or waiting for an extra assessment.
- The second fails the agreed criterion. The result identifies the missing row and affected revision, and delivery remains pending.

<a id="a-preview-distinguishes-an-omitted-owner-from-an-unresolved-one"></a>

### A preview distinguishes an omitted owner from an unresolved one

For:

- [Provide a reusable feature preparation result](#provide-a-reusable-feature-preparation-result)

Given:

- an export and import draft omits the owner of legacy conversion. One project has a confirmed allocation to import and another has none.

When:

- the maintainer requests a plan preview.

Then:

- Both previews show the joint round trip and evidence required. The first restores the owner from the confirmed source. The second identifies the gap, affected work and independent checks. Neither changes repository, knowledge, tracker or schedule.

<a id="concurrency-checks-stay-within-the-promised-boundary"></a>

### Concurrency checks stay within the promised boundary

For:

- [Make verification reviewable before implementation](#make-verification-reviewable-before-implementation)

Given:

- a promise of one upgrade at a time per host and a suggestion of cluster-wide exclusion.

When:

- the maintainer reviews the plan.

Then:

- The plan exercises simultaneous requests on one host, identifies the owner and rules out a second start and duplicate effects. It adds no cluster-wide condition.

<a id="a-direct-repair-can-resume-from-its-brief"></a>

### A direct repair can resume from its brief

For:

- [Make verification reviewable before implementation](#make-verification-reviewable-before-implementation)

Given:

- a direct request to repair an established defect, a background issue reference and an unrelated historical gap.

When:

- a Worker resumes the repair.

Then:

- The brief preserves the original trigger, expected recovery, regression checks, decisions, local design, revision, outstanding verification and resume point. The unrelated gap has a recorded reason for exclusion. Work proceeds without filing an issue or publishing a preparation branch.

<a id="a-diagnosed-issue-still-needs-a-verified-branch-and-plan"></a>

### A diagnosed issue still needs a verified branch and plan

For:

- [Require preparation for every issue implementation](#require-preparation-for-every-issue-implementation)

Given:

- a diagnosed repair is assigned as a queued issue and the existing K applies.

When:

- the remote preparation branch is missing, then present without verified plan readback, then all preparation requirements are met.

Then:

- The first two attempts leave readiness, dispatch and implementation pending. The Coordinator returns each gap, owner and release condition to the main agent. Verified preparation reuses K without an empty commit and grants no automatic dispatch.

<a id="a-new-worker-can-retrieve-the-assigned-plan"></a>

### A new Worker can retrieve the assigned plan

For:

- [Preserve the applicable plan across handoffs](#preserve-the-applicable-plan-across-handoffs)

Given:

- a new Worker has only the formal assignment. Later the main agent changes the test method without changing K or invalidating prior evidence.

When:

- the Worker reconstructs the first assignment and another dispatch is proposed using the previous plan.

Then:

- The first Worker recovers all applicable obligations and versions. The revised issue identifies the current plan and preserves the valid evidence and reuse rationale. The Coordinator holds only the stale assignment and identifies the source needed to resume.
