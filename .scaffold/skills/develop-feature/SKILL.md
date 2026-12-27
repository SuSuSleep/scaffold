---
name: develop-feature
description: Develop new or changed software behavior through scenario definition, existing-feature collaboration analysis, design decisions, knowledge acceptance, implementation, and acceptance verification. Use for feature requests; deviations from existing intended behavior belong to fix-bug.
---

# Develop Feature

## Goal

Turn a desired capability into a justified, accepted change that works with existing behavior and has observable acceptance evidence. The agent investigates, decides, and executes under project guidance; tools provide repository observations and actual verification outcomes.

## Inputs and Scope

Start with an issue or direct request, repository context, available project knowledge, and authorized change scope. Resolve missing details from evidence before asking for decisions.

Identify standalone, child or parent scope. For parent development read [parent responsibilities](references/parent.md) before preparation and use them throughout. Reuse sufficient tests on the verified integration commit and proceed directly to verification when no edits are needed. Add missing parent tests through the realization phase.

For formal issue work, read the entire [reporting contract](../report-acceptance-results/references/contract.md) before starting, including recovery and cross-issue handling. Retain the original assignment, criteria, decisions, scope, permissions, evidence and return point throughout this session. Keep new requirements for the next round.

## Phase — Prepare the feature

### Required Skills

- `prepare-feature-development` for the applicable standalone, parent or child scope. Return the request, earlier findings, decisions, current baseline, knowledge impact and verification boundaries for assessment. Use existing evidence where valid.

### Required Outcome

Identify accepted behavior and design, the obtainable revision, prerequisites, permission and checks for each slice. Hold work that lacks a decision, independent acceptance, accessible source or implementation authority. Keep independent work moving. Return shared conflicts to the parent. Preparation alone, including preparation of a tracking Issue, ends at handoff.

## Phase — Realize the Feature

### Required Skills

- `implement-change` for each eligible implementation scope in this Worker session and workspace. Do not launch another implementation agent or host task.

### Inputs

The accepted basis, bounded implementation slices, current collaboration decisions, and verification prerequisites.

### Method

- Apply the required `implement-change` Workflow to authorized, accepted and available slices, including concrete behavior, interfaces/owners, dependency order, observable criteria, preserved invariants, and unresolved excluded work. Map each criterion and preserved interaction to tests and fill gaps before editing. In this same session self-check, commit within authority and verify the actual commit. Resume this Workflow for the feature judgment.
- Require each slice to preserve its prerequisite contracts and return actual change/revision, unit/integration, and failure-path evidence. Do not use partial slice success to claim feature completion.
- If implementation reveals a different contract, owner, failure outcome, migration need, or materially changed design, return to the earliest affected analysis phase and independent reconciliation before dependent realization. Do not silently implement a new expectation discovered while coding.

### Output

The actual changes and verification evidence, with slice completion, remaining scope, and any reopened design or acceptance findings.

### Gate

Required implementation slices and their checks are complete against the accepted basis. Unavailable prerequisites, skipped integration boundaries, and unresolved discoveries remain incomplete work.

## Phase — Verify Acceptance and Return the Feature Result

### Inputs

The actual changed contents/revision, accepted scenarios, implementation evidence, and required verification environments.

### Method

- Inspect the result against each material acceptance observation and preserved invariant. Use the results of your commit verification and run any missing project-required checks, with integration evidence for changed collaborations and relevant failure effects.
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

## Phase — Return the verified result

### Required Skills

- `report-acceptance-results` for formal issue reporting only. Apply it directly in this same Worker session after technical assessment, including reassessment and rechecks. Do not delegate reporting or readback. Recover the existing assignment after interruption.

### Required Outcome

Publish the assignment, tested commit, item results, judgment, shareable evidence and limits on the source issue, including terminal failure or blockage. Return confirmed results for authorized PR/MR submission before reassessment of later requirements. Return the tested SHA, judgment, confirmed comment ID and link, and any gaps with owner and next action. Keep detailed results on the issue. Hold delivery if evidence or readback is missing. Reverify and report every changed target.

For human-facing development results follow the [conversation format](../report-acceptance-results/references/contract.md#present-the-result) for each reported outcome. Preserve required handoff evidence.

For standalone work return evidence through the original channel. A reference issue alone creates no reporting task. Keep delivery and closure within the caller's actual authority.

## Phase — Arrange parent review

### Required Skills

- `committee-review` only for the enabled parent checkpoint before human acceptance. As parent Worker assign a fresh independent chair to organize three isolated seats under [parent review](references/parent.md#review-the-integrated-result).

### Required Outcome

Hand back the technical report for submission first. Resume the parent assignment for review of the confirmed integration commit. Set the Review Focus to parent criteria, shared contracts, cross-child behavior, test evidence and unsettled notices. Return execution status, verdict, individual votes, dissent, evidence, limits and next owners. Disclose unavailable capability or incomplete coverage and retain blockers. A new integration SHA requires verification and reporting again, renewed review of previously reviewed work and renewal of version-specific human acceptance. Keep human acceptance and merge separate.
