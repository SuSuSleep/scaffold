---
name: develop-feature
description: Develop new or changed software behavior through scenario definition, existing-feature collaboration analysis, design decisions, knowledge acceptance, implementation handoff, and acceptance verification. Use for feature requests; deviations from existing intended behavior belong to fix-bug.
---

# Develop Feature

## Goal

Turn a desired capability into a justified, accepted change that works with existing behavior and has observable acceptance evidence. The agent investigates, decides, and executes under project guidance; tools provide repository observations and actual verification outcomes.

## Inputs and Scope

Start with an issue or direct request, repository context, available project knowledge, and authorized change scope. Resolve missing details from evidence before asking for decisions.

Retain the original task, authority, scope, revision, evidence and return point across direct reuse or separate host handoffs. If a local project uses an earlier handoff, keep it where it still satisfies the local instructions. Report missing prerequisites rather than bypassing them.

## Phase — Prepare the feature

### Required Skills

- `prepare-feature-development` for the applicable standalone, parent or child scope. Return the request, earlier findings, decisions, current baseline, knowledge impact and verification boundaries for assessment. Use existing evidence where valid.

### Required Outcome

Identify accepted behavior and design, the obtainable revision, prerequisites, permission and checks for each slice. Hold work that lacks a decision, independent acceptance, accessible source or implementation authority. Keep independent work moving. Return shared conflicts to the parent. Preparation alone, including preparation of a tracking Issue, ends at handoff.

## Phase — Realize the Feature

### Required Skills

- `implement-change` for each eligible implementation scope.

### Inputs

The accepted basis, bounded implementation slices, current collaboration decisions, and verification prerequisites.

### Method

- Apply the required `implement-change` Workflow to authorized, accepted and available slices, including concrete behavior, interfaces/owners, dependency order, observable criteria, preserved invariants, and unresolved excluded work. That task designs and runs the tests, applies `implement-with-tdd` when required and owns lint and knowledge consistency.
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

### Required Skills

- `verify-change` against the delivered revision and affected interactions. Use the result to check the original feature criteria above.
