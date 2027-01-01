---
name: develop-feature
description: Implement and verify an agreed standalone, child or integrated parent feature against accepted behavior, design and acceptance criteria. Use define-change for unresolved design and fix-bug for deviations.
---

# Develop Feature

## Goal

Turn a desired capability into a justified, accepted change that works with existing behavior and has observable acceptance evidence. The agent investigates, decides, and executes under project guidance; tools provide repository observations and actual verification outcomes.

## Inputs and Scope

Start with an issue or direct request, repository context, available project knowledge, and authorized change scope. Resolve missing details from evidence before asking for decisions.

For standalone, child and parent features, use the confirmed proposal's acceptance criteria or the agreed outcomes of a direct request. Hypothetical scenarios, implementation preferences and unsolicited enhancements cannot add criteria or block delivery. Tie each gap to a criterion, an observed regression or a required project check. Show what failed or which evidence is missing.

Identify standalone, child or parent scope. For parent development read [parent responsibilities](references/parent.md) before checking the basis and use them throughout. Use the realization phase for verification of an existing integration commit even if no edits are needed. Add missing parent tests through the realization phase.

For formal issue work, read the entire [reporting contract](../report-acceptance-results/references/contract.md) before starting, including recovery and cross-issue handling. Retain the original assignment, criteria, decisions, scope, permissions, evidence and return point throughout this session. Keep new requirements for the next round.

## Phase — Check the accepted basis

Check the [Feature standard](../assess-issue/references/feature.md) using current proposal evidence. Distinguish the accepted knowledge commit from the working revision. Reuse verified retrieval and prior findings where current.

- Every issue implementation requires formal preparation and **Ready for Development**. Compare the [Knowledge Baseline](../prepare-development/references/knowledge-baseline.md#verify-independent-retrieval), [assigned plan](../prepare-development/references/knowledge-baseline.md#verify-the-assigned-plan), actual files in this worktree and applicable decisions. Preserve the assigned plan version, owners, evidence and joint obligations. Return shared changes to the main agent for revision and readback.
- For direct work, including an issue cited only as background, use a transferable Task Brief without requiring an issue or remote preparation branch. Carry the same applicable design and verification checks, including [required cases and expected results](../implement-change/references/coverage.md#required-cases-and-expected-results). Preserve scope, decisions, source versions, plan revision, owners, limits, unfinished work and resume point.

Identify the accepted sources, preserved interactions, available revision, local prerequisites, permission and checks for each slice. Return a missing or invalidated basis to the host for preparation or reconciliation. Return shared conflicts to the parent owner. Keep unaffected work moving. Do not repeat design exploration, create a missing feature branch or change the agreed scope.

## Phase — Realize the Feature

### Required Skills

- `implement-change` for each eligible implementation or verification scope in this Worker session and workspace. Do not launch another implementation agent or host task.

### Inputs

The accepted basis, bounded implementation slices, current collaboration decisions, and verification prerequisites.

### Method

- Before selecting tests, [check each required case](../implement-change/references/coverage.md#check-each-case-before-implementation) for the feature and preserved interactions. Carry the mapping into `implement-change`.
- Apply the required `implement-change` Workflow to authorized, accepted and available slices, including concrete behavior, interfaces/owners, dependency order, observable criteria, preserved invariants, and unresolved excluded work. With sufficient existing tests and no edits, verify the actual integration revision through that same Workflow. In this same session self-check, commit within authority and verify the actual commit. Resume this Workflow for the feature judgment using the returned evidence.
- Require each slice to preserve its prerequisite contracts and return actual change/revision, unit/integration, and failure-path evidence. Do not use partial slice success to claim feature completion.
- If implementation reveals a different contract, owner, failure outcome, migration need, or materially changed design, hold the affected work and return the discovery to the host for decisions, reconciliation and any needed baseline update before resuming. Do not silently implement a new expectation discovered while coding.

### Output

The actual changes and verification evidence, with slice completion, remaining scope, and any reopened design or acceptance findings.

### Gate

Required implementation slices and their checks are complete against the accepted basis. Unavailable prerequisites, skipped integration boundaries, and unresolved discoveries remain incomplete work.

## Phase — Verify Acceptance and Return the Feature Result

### Inputs

The actual changed contents/revision, accepted scenarios, implementation evidence, and required verification environments.

### Method

- Inspect the result against each material acceptance observation and preserved invariant. Reuse commit verification results. Return only missing or invalidated checks to the realization phase, with integration evidence for changed collaborations and relevant failure effects.
- Verify applicable old-client/data/default/configuration and feature-combination behavior, not only the isolated new function. Check transition and recovery scenarios required by the accepted plan without performing an unauthorized production migration or rollout.
- Bind observations to the delivered contents/revision; account for later changes, hooks, generated source, and differing environments. Passing tests for an earlier candidate do not verify a changed one.
- Distinguish a failed implementation from an invalidated requirement/design or an unavailable environment. Return defects to the appropriate implementation or analysis phase with evidence. Bound retries and retain unresolved questions.
- Report delivered behavior and non-goals, important collaboration/design choices, actual tests, compatibility/transition implications, revision, and any blocked or intentionally deferred work.
- Preserve justified durable changes under the accepted outcome and keep temporary execution history available only as appropriate for task recovery. Do not hide a remaining requirement behind a generic success statement.
- Return the result to the caller or orchestrating host. Publication, tracker updates, migration execution, deployment, and closure follow the caller's actual scope and assigned owner; this Skill does not grant those operations automatically.

### Output and Completion Gate

Map the accepted scenarios and preserved interactions to results for the delivered revision. Declare the feature verified only when required behavior, collaboration and applicable transition checks are demonstrated. Otherwise return the incomplete evidence and next step. Implementation, publication and live rollout remain separately observed outcomes.

## Phase — Return the verified result

### Required Skills

- `report-acceptance-results` for formal issue reporting only. Apply it directly in this same Worker session after technical assessment, including reassessment and rechecks. Do not delegate reporting or readback. Recover the existing assignment after interruption.

### Required Outcome

For formal work return the [Verification Plan locator and revision](../report-acceptance-results/references/contract.md#cite-the-verification-plan) even in a draft, failure or block. Include the verified SHA, judgment, confirmed comment ID and link. Identify any gaps and their owners. Hold delivery without evidence and readback. Report each changed target before reassessment.

Use the [conversation format](../report-acceptance-results/references/contract.md#present-the-result). Standalone work stays in its original channel even with an issue link. Respect delivery and closure authority.
