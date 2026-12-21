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

Use a reproduction or sufficiently supported alternative evidence. When investigation cannot establish the expected behavior or support a safe repair decision, retain the evidence and the next bounded investigation or owner decision rather than claiming diagnosis or completion. Do not require an unsupported universal root cause or expose production to unauthorized experiments.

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

Repair completion must demonstrate the original failure or supported causal condition is addressed and relevant existing behavior remains valid. Feature completion must demonstrate the new acceptance scenarios and affected existing-function interactions. Follow applicable testing and lint policy, retain actual unit/integration evidence and revision identity, and report unavailable coverage or unresolved outcomes. A discovery invalidating the diagnosis, acceptance, or design returns work to the affected decision stage. Publication or tracker changes remain limited to the caller's actual authorization.

<a id="provide-a-reusable-feature-preparation-result"></a>

### Provide a reusable feature preparation result

Support standalone preparation and reuse the same completion standard during development. Identify the decisions confirmed by people, applicable accepted sources, accessible revision, prerequisites, acceptance observations and outstanding blockers for each scope. Keep implementation authority separate. Preparing a feature alone does not authorize product implementation, dispatch, branch creation or publication.

For a divided feature, prepare shared contracts, compatibility, migration and joint acceptance once. Identify each child's usable portion and remaining dependencies. Local preparation checks that basis and covers the child's own design and verification. Return conflicting shared choices to the maintainer. Hold only affected work while preserving current evidence for the rest.

Related-to: [Give maintainers control over feature decomposition](issue-creation.md#give-maintainers-control-over-feature-decomposition) and [Independently reconciled Project Knowledge](change-lifecycle-and-reconciliation.md#independently-reconciled-project-knowledge).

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
- the proposed repair follows the supported causal explanation rather than only its visible symptom.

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
- actual checks demonstrate the specific repair or feature and relevant regressions for the delivered revision;
- a new contradiction returns to the affected analysis or acceptance stage; and
- preparation, skipped verification, or unauthorized publication is not presented as completed delivery.

<a id="preparation-stops-at-the-requested-boundary"></a>

### Preparation stops at the requested boundary

For:

- [Provide a reusable feature preparation result](#provide-a-reusable-feature-preparation-result)

Given:

- the same single feature described directly, in an issue or through earlier preparation, with an applicable accepted design.

When:

- the developer requests preparation alone or starts full development.

Then:

- Both routes identify equivalent scope, applicable sources and revision, interactions, acceptance and gaps. Valid decisions survive reuse. Preparation alone returns the result without implementation, scheduling, branch creation, push or publication.

<a id="each-child-can-identify-its-usable-starting-point"></a>

### Each child can identify its usable starting point

For:

- [Provide a reusable feature preparation result](#provide-a-reusable-feature-preparation-result)

Given:

- an accepted shared contract is initially available only to its author and one of two children also needs a migration decision.

When:

- the parent is prepared and the contract subsequently becomes available at the agreed integration revision.

Then:

- The first handoff identifies both availability gaps. Another workspace can then obtain the same contract. The independent child can prepare its local work while the other retains the migration blocker. A later shared change reopens only affected conclusions, with disputed choices returned to the maintainer.

<a id="changed-meaning-must-pass-independent-acceptance"></a>

### Changed meaning must pass independent acceptance

For:

- [Base change decisions on supported accepted intent](#base-change-decisions-on-supported-accepted-intent)

Given:

- a newly confirmed design with a favorable proposal review but no accepted change to Project Knowledge.

When:

- the developer requests preparation for implementation.

Then:

- The design remains pending for dependent work until authorized independent reconciliation accepts it. Unrelated accepted scope remains reusable. Acceptance alone grants no implementation authority.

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
