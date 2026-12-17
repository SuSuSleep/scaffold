---
name: develop-feature
description: Develop new or changed software behavior through scenario definition, existing-feature collaboration analysis, design decisions, knowledge acceptance, implementation handoff, and acceptance verification. Use for feature requests; deviations from existing intended behavior belong to fix-bug.
---

# Develop Feature

## Goal

Turn a desired capability into a justified, accepted change that works with existing behavior and has observable acceptance evidence. The agent investigates, decides, and executes under project guidance; tools provide repository observations and actual verification outcomes.

## Inputs and Scope

Start with an issue or direct request, repository context, available project knowledge, and authorized change scope. Resolve missing details from evidence before asking for decisions.

Keep a lightweight feature brief with decisions, evidence, dependencies, questions, and verification expectations. The brief is working context, not accepted Project Knowledge. This workflow owns feature-specific preparation and final assessment; the host selects independent knowledge reconciliation and generic implementation as separate tasks at the stated handoff points.

## Phase — Frame the Desired Behavior

### Inputs

The request, relevant discussion and attachments, prior assessment if any, affected actors, existing behavior, and relevant goals/contracts.

### Method

- Apply `assess-issue` first. Carry its outcome and evidence into the feature brief. Return routing conflicts to the host. For a feature, establish who needs what outcome and why, the current behavior, desired difference, and representative triggering scenarios. Separate the need from a suggested technology or screen/API shape.
- Identify observable success, important boundaries, non-goals, and constraints. Establish what must remain unchanged as well as what is new.
- Distinguish a new/changed obligation from a defect against an existing one. If the report is actually a defect, return the evidence to the host for the appropriate task workflow; do not redefine an established expectation to match faulty code.
- Gather facts independently and consolidate currently answerable decisions. Leave dependent choices pending rather than guessing answers or asking downstream design questions before their premises are settled.

### Output

A bounded feature statement with users, scenarios, current/desired behavior, success observations, non-goals, constraints, and material unknowns.

### Gate

When ready, map existing collaboration for the stated need. For an investigation gap, pursue only the independent checks identified in the brief and reassess. If blocked, return the missing prerequisite and resume point to the caller. Hold design and implementation that depend on unresolved choices.

### Suggested Skill

- assess-issue
- collect-context

## Phase — Map Existing Behavior and Collaboration

### Inputs

The feature statement and current project/repository evidence.

### Method

- Trace representative existing scenarios through entry points, responsible components, interfaces, data owners, state transitions, and downstream consumers. Inspect implementation, tests, contracts, and project knowledge together; discrepancies require analysis.
- Identify where the new behavior would enter or alter that collaboration. Include relevant background jobs/events, configuration/flags, permission boundaries, retries, concurrency, and failure ownership rather than stopping at the files likely to be edited.
- Inspect existing extension points and conventions before adding a parallel mechanism. Determine which consumers or feature combinations depend on the old behavior and which constraints come from external systems or stored data.
- Record observed relationships separately from inferred or missing ones. Expand searches to resolve relationships that could change the design; do not make unrelated subsystems part of the task merely because they share a repository.

### Output

An evidence-backed current collaboration map, relevant responsibilities/contracts/invariants, affected consumers, extension opportunities, and material gaps.

### Gate

There is enough evidence to compare feasible approaches and identify important integration boundaries. Missing material ownership or contract information blocks dependent decisions, not unrelated analysis.

### Suggested Skill

- collect-context

## Phase — Compare Approaches and Trace Their Effects

### Inputs

The proposed behavior, current collaboration map, constraints, and viable alternatives.

### Method

- Compare meaningful approaches: extending existing responsibilities, changing an interface/state model, or adding a boundary where justified. Explain trade-offs in correctness, collaboration, complexity, compatibility, operation, and verification; do not force multiple options for a trivial settled choice.
- For each material candidate, use `analyze-change-impact` to trace direct and consequential effects. Relate changed behavior to callers, downstream effects, data/state ownership, and existing user scenarios rather than producing only a file list.
- Establish important outcomes and handling owners: successful completion, invalid/unauthorized input, dependency failure, timeout, retry, partial completion, and conflicting updates where relevant. Decide what the caller observes and which effects may already have occurred.
- Assess applicable compatibility, data migration, configuration/default, performance/capacity, security, rollout, and recovery concerns. Mark dimensions inapplicable with a reason rather than inventing requirements for all projects.
- Select a justified approach, record rejected meaningful alternatives, and identify coherent implementation slices and their dependencies. A plan or technical preference does not accept new requirements or design knowledge.

### Output

A selected approach with rationale, changed collaboration/responsibilities, success/failure effects, compatibility/transition decisions, and an implementation dependency outline.

### Gate

The chosen approach fits the intended outcome and existing obligations. Material behavior, ownership, compatibility, migration, or failure-handling decisions are resolved before dependent implementation; conflicting obligations return to scenario/scope clarification.

### Suggested Skill

- analyze-change-impact

## Phase — Complete Acceptance and Verification Planning

### Inputs

The feature scenarios, selected approach, affected existing behavior, and unresolved decisions.

### Method

- Express acceptance as observable preconditions, triggers, and outcomes. Cover representative success, boundary/negative, permission, failure, and feature-interaction scenarios appropriate to the change.
- State the old behavior/invariants that must still hold, and whether changed defaults, old clients, existing data, mixed versions, or in-flight operations need compatibility/transition checks.
- Map each required observation to unit, integration, or other appropriate evidence. Identify the actual interaction that must remain real, usable fixtures/environments, and setup prerequisites. A unit substitute for a dependency does not demonstrate the integration itself.
- Plan migration/recovery or staged enablement evidence only where the selected design requires it. Separate a verified implementation from authorization or evidence for a live rollout.
- Resolve answerable remaining questions together and update the dependency outline. Keep unsettled portions explicit; do not quietly remove a difficult acceptance condition to make the plan complete.

### Output

A testable feature brief with acceptance scenarios, preserved existing behavior, interaction/failure coverage, prerequisites, transition expectations, and bounded implementation slices.

### Gate

The feature and its material collaboration effects have observable acceptance conditions and a feasible verification plan. Missing required coverage or unanswered behavior decisions block dependent work.

## Phase — Establish the Accepted Change

### Inputs

The feature brief, current accepted baseline, selected approach, evidence, and proposed knowledge impact.

### Method

- Prepare the task handoff: desired behavior/non-goals, acceptance scenarios, affected existing obligations, design rationale/relationships, test boundaries, compatibility/transition decisions, evidence, pending questions, and any proposed semantic delta.
- First check whether existing accepted behavior and design already cover the intended implementation scope. Retain those accepted sources and their applicability evidence when sufficiently detailed; a goal or requirement alone does not settle a material new design. Reuse suitable knowledge subjects rather than manufacturing one document per feature or a nominal delta for already accepted work.
- When a proposed durable change remains, yield the handoff to the host for independent `reconcile-project-change` as a separate task. If intent is unsettled, the host selects definition first. Otherwise, return the checked existing basis for implementation without a redundant reconciliation task. Do not embed those workflows, edit candidate knowledge, or accept new knowledge within this workflow.
- Preserve task context across the handoff. On returned findings, answers, or accepted knowledge, revisit affected scenarios, collaboration analysis, design, and checks. A changed requirement can invalidate an earlier technical choice.

### Output

An accepted behavioral/design basis and implementation-ready brief, or a pending handoff with explicit blocked dependencies.

### Gate

Any proposed durable change is independently accepted before dependent implementation. A sufficiently detailed brief or owner preference alone is not knowledge acceptance. Previously accepted knowledge can be reused only when it actually covers the intended scope.

## Phase — Realize the Feature

### Inputs

The accepted basis, bounded implementation slices, current collaboration decisions, and verification prerequisites.

### Method

- Hand the accepted work to the host for a separate `implement-change` task, including concrete behavior, interfaces/owners, dependency order, tests, preserved invariants, and unresolved excluded work. Keep generic TDD, lint, and knowledge-consistency procedures in that existing entry point.
- Require each slice to preserve its prerequisite contracts and return actual change/revision, unit/integration, and failure-path evidence. Do not use partial slice success to claim feature completion.
- If implementation reveals a different contract, owner, failure outcome, migration need, or materially changed design, return to the earliest affected analysis phase and independent reconciliation before dependent realization. Do not silently implement a new expectation discovered while coding.

### Output

The implementation host task's returned changes and evidence, with slice completion, remaining scope, and any reopened design or acceptance findings.

### Gate

Required implementation slices and their checks are complete against the accepted basis. Unavailable prerequisites, skipped integration boundaries, and unresolved discoveries remain incomplete work.

## Phase — Verify Acceptance and Existing Collaboration

### Inputs

The actual changed contents/revision, accepted scenarios, implementation evidence, and required verification environments.

### Method

- Inspect the result against each material acceptance observation and preserved invariant. Run or confirm actual project-required checks, with integration evidence for changed collaborations and relevant failure effects.
- Verify applicable old-client/data/default/configuration and feature-combination behavior, not only the isolated new function. Check transition and recovery scenarios required by the accepted plan without performing an unauthorized production migration or rollout.
- Bind observations to the delivered contents/revision; account for later changes, hooks, generated source, and differing environments. Passing tests for an earlier candidate do not verify a changed one.
- Distinguish a failed implementation from an invalidated requirement/design or an unavailable environment. Return defects to the appropriate implementation or analysis phase with evidence; bound retries and retain unresolved questions.

### Output

An acceptance assessment mapping required scenarios and existing interactions to actual results, revision identity, limits, and remaining work.

### Gate

Declare the feature implemented and verified only when required behavior, preserved collaboration, and relevant transition checks are demonstrated. Partial checks and unavailable environments do not establish complete acceptance.

### Suggested Skill

- verify-change

## Phase — Return the Feature Result

### Inputs

The feature brief, accepted knowledge references, acceptance assessment, and completed effects.

### Method

- Report delivered behavior and non-goals, important collaboration/design choices, actual tests, compatibility/transition implications, revision, and any blocked or intentionally deferred work.
- Preserve justified durable changes under the accepted outcome and keep temporary execution history available only as appropriate for task recovery. Do not hide a remaining requirement behind a generic success statement.
- Return the result to the caller or orchestrating host. Publication, tracker updates, migration execution, deployment, and closure follow the caller's actual scope and assigned owner; this Skill does not grant those operations automatically.

### Output and Completion Gate

A reviewable, evidence-backed feature result or an explicit incomplete handoff. Implementation, publication, and live rollout remain separately observed outcomes.
