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

## Phase — Assess the Feature Definition

### Inputs

The issue or direct request, prior definition and discussion, current revision, applicable project knowledge and contracts.

### Method

- Apply `assess-issue` first. Return mismatched or mixed work to the host with the supporting evidence. Check the sources of earlier decisions against the current request and revision. Preserve valid analysis even when it came from a direct request.
- Use the [Feature standard](../define-issue/references/feature.md) to check the desired scenario, current collaboration, selected approach, trade-offs, effects and acceptance criteria. For example, a changed state contract can invalidate compatibility conclusions while leaving the user goal intact.
- Revisit only missing or stale analysis. Use `collect-context` to check specific relationships and `analyze-change-impact` for affected proposals. For substantial definition work, yield the gaps to the host for a separate `define-issue` task and resume with its findings. Do not require a new issue or repeat settled questions.
- Reuse current knowledge impact findings. For a supported approach with missing or stale findings, apply `analyze-knowledge-impact` to trace changed obligations, design and verification expectations.
- Continue bounded independent investigation while holding dependent design. If blocked, return the prerequisite and resume point. Reassess the affected parts after new evidence or answers.

### Output

A feature brief with evidence, scope, non-goals, decisions, acceptance observations, preserved behavior, interaction boundaries, dependencies, knowledge impact and unresolved choices.

### Gate

Proceed to establish the accepted basis for parts meeting **Ready for Implementation**. A reportable request alone can still lack a material collaboration or design decision.

### Suggested Skills

- assess-issue
- collect-context
- analyze-change-impact
- analyze-knowledge-impact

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

- Hand the accepted work to the host for a separate `implement-change` task, including concrete behavior, interfaces/owners, dependency order, observable criteria, preserved invariants, and unresolved excluded work. That task designs and runs the tests, applies `implement-with-tdd` when required and owns lint and knowledge consistency.
- Require each slice to preserve its prerequisite contracts and return actual change/revision, unit/integration, and failure-path evidence. Do not use partial slice success to claim feature completion.
- If implementation reveals a different contract, owner, failure outcome, migration need, or materially changed design, return to the earliest affected analysis phase and independent reconciliation before dependent realization. Do not silently implement a new expectation discovered while coding.

### Output

The implementation host task's returned changes and evidence, with slice completion, remaining scope, and any reopened design or acceptance findings.

### Gate

Required implementation slices and their checks are complete against the accepted basis. Unavailable prerequisites, skipped integration boundaries, and unresolved discoveries remain incomplete work.

## Phase — Verify Acceptance and Return the Feature Result

### Inputs

The actual changed contents/revision, accepted scenarios, implementation evidence, and required verification environments.

### Method

- Inspect the result against each material acceptance observation and preserved invariant. Run or confirm actual project-required checks, with integration evidence for changed collaborations and relevant failure effects.
- Verify applicable old-client/data/default/configuration and feature-combination behavior, not only the isolated new function. Check transition and recovery scenarios required by the accepted plan without performing an unauthorized production migration or rollout.
- Bind observations to the delivered contents/revision; account for later changes, hooks, generated source, and differing environments. Passing tests for an earlier candidate do not verify a changed one.
- Distinguish a failed implementation from an invalidated requirement/design or an unavailable environment. Return defects to the appropriate implementation or analysis phase with evidence. Bound retries and retain unresolved questions.
- Report delivered behavior and non-goals, important collaboration/design choices, actual tests, compatibility/transition implications, revision, and any blocked or intentionally deferred work.
- Preserve justified durable changes under the accepted outcome and keep temporary execution history available only as appropriate for task recovery. Do not hide a remaining requirement behind a generic success statement.
- Return the result to the caller or orchestrating host. Publication, tracker updates, migration execution, deployment, and closure follow the caller's actual scope and assigned owner; this Skill does not grant those operations automatically.

### Output and Completion Gate

Map the accepted scenarios and preserved interactions to results for the delivered revision. Declare the feature verified only when required behavior, collaboration and applicable transition checks are demonstrated. Otherwise return the incomplete evidence and next step. Implementation, publication and live rollout remain separately observed outcomes.

### Suggested Skill

- verify-change
