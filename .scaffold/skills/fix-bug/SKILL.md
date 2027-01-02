---
name: fix-bug
description: Diagnose a suspected defect, including diagnosis-only requests, or implement and verify an authorized repair. Route new or changed expectations to define-change.
---

# Fix Bug

## Goal

Establish what is wrong, why it happens, which repair is justified, and whether the observed defect is corrected without breaking required behavior. The agent executes this workflow; existing tools supply observations and test results. Keep diagnostic uncertainty visible rather than turning a plausible explanation into a confirmed cause.

## Inputs and Scope

Start with an issue or direct report and the authorized investigation/change scope. Use available revision, environment, expectation and diagnostic evidence. Resolve omitted details from project evidence.

Retain a lightweight task brief throughout the work. Diagnostic history belongs in task evidence unless it meets the active knowledge-update threshold. Investigation does not authorize production experiments, destructive data changes, unrelated cleanup, publication, or tracker writes beyond the caller's scope.

For diagnosis-only work, stop after assessment. Report evidence, cause or uncertainty, recovery criteria and the next missing observation to the caller. Do not edit files, start preparation, implement, publish a formal report or change tracker state.

For formal issue work, read the entire [reporting contract](../report-acceptance-results/references/contract.md) before starting, including recovery and cross-issue handling. Retain the original assignment, criteria, decisions, scope, permissions, evidence and return point throughout this session. Keep new requirements for the next round. Knowledge reconciliation remains independent.

## Phase — Assess the Defect Definition

### Inputs

The issue or direct report, prior diagnosis and discussion, current revision, reported conditions and applicable contracts.

### Method

- Apply `assess-issue` first. Return mixed work or a request for changed behavior to the host with evidence. Compare the current scope and revision with the original incident, accepted expectation and any earlier diagnostics.
- Use the [Bug standard](../assess-issue/references/bug.md) to check the reproduction or alternative evidence, controls, competing causal explanations, affected paths, repair rationale and recovery criteria. A changed validation path can invalidate the diagnosis even if the symptom still matches.
- Reuse supported findings. For gaps, use `collect-context` and the standard's diagnostic method within the authorized environment. Use `analyze-change-impact` only after identifying a repair proposal. Return material new design choices to the host for `define-change`. Preserve current diagnostic findings. Diagnosis requires no remote issue.
- Reuse current knowledge impact findings. For a supported repair with missing or stale findings, apply `analyze-knowledge-impact` to distinguish restoration from changed intent or verification expectations.
- Pursue independent observations while holding disputed repair choices. If evidence cannot distinguish material causes, return a bounded next check or missing prerequisite and resume point. Reassess affected parts as evidence changes.

### Output

A defect brief with observed deviation, expectation and provenance, diagnostic evidence and limits, supported mechanism, proposed repair, affected interactions, regression observations, knowledge impact and remaining questions.

### Gate

For authorized repairs proceed to establish the accepted basis for parts meeting **Ready for Implementation**. A reportable symptom alone cannot justify a repair. Diagnostic checks do not waive applicable test-first requirements.

### Required Skills

- `assess-issue` first for every report.
- `collect-context` for gaps in the diagnostic evidence.
- `analyze-change-impact` once a repair proposal exists, to trace its effects.
- `analyze-knowledge-impact` when a supported repair lacks current knowledge impact findings.

## Phase — Establish the Implementation Basis

### Inputs

The defect brief, selected repair, accepted-behavior provenance, knowledge-impact disposition and recovery criteria.

### Method

- Every issue repair requires formal preparation and **Ready for Development** before implementation, even a diagnosed restoration using existing knowledge. Check the [Knowledge Baseline](../prepare-development/references/knowledge-baseline.md#verify-independent-retrieval), actual working contents and [assigned plan](../prepare-development/references/knowledge-baseline.md#verify-the-assigned-plan). Reuse verified steps. Return gaps to the main agent with the affected work and release condition. Do not create a missing branch or start the affected repair.
- For a direct request, including one citing an issue only as background, keep the plan in a transferable Task Brief. No issue or remote preparation branch is required. Include the [required cases and expected results](../implement-change/references/coverage.md#required-cases-and-expected-results) for the original trigger, recovery and adjacent regressions. State prohibited effects and reference the remaining design and verification details.
- Preserve the original failure, reproduction, causal reasoning, scope, alternatives, required behavior, affected boundaries, acceptance criteria, source versions, decisions, knowledge impact and pending questions. Carry the plan revision, local design, check owners, evidence needed, limits, outstanding checks and resume point into implementation. Return changes to shared checks, evidence or ownership to the main agent.
- When restoring unambiguous accepted behavior/design without changing durable meaning, identify that accepted baseline and show why the repair stays within it. An applicability check of accepted knowledge does not accept new knowledge. Keep ordinary diagnostic history temporary.
- When intent is disputed, insufficiently defined, or materially changed, yield the corresponding proposal/questions to the host. The host selects definition or independent reconciliation as a separate task and returns its outcome. Do not write or accept candidate knowledge within this workflow.
- Preserve settled evidence while waiting. A returned answer or knowledge outcome may invalidate the expected behavior, diagnosis, repair, or test plan; revisit the earliest affected phase before proceeding.

### Output

An implementation-ready task brief bound to an existing accepted baseline or a newly accepted change, with unresolved dependent work explicitly held.

### Gate

The behavior/design basis is accepted, the authorized repair scope is justified, and material prerequisites are resolved. Changed knowledge requires independent acceptance; evidence of faulty implementation cannot establish a new intended behavior.

## Phase — Realize the Repair and Verify the Defect

### Inputs

The implementation-ready brief and accepted basis.

### Required Skills

- `implement-change` in this Worker session and workspace. Do not launch another implementation agent or host task.

### Method

- Before selecting tests, [check each required case](../implement-change/references/coverage.md#check-each-case-before-implementation) for the original trigger, recovery and adjacent regressions at the affected boundaries. Carry the mapping into `implement-change`.
- Apply `implement-change` to the accepted scope, self-check, commit within authority and verify the actual commit. Resume this Workflow for the repair judgment.
- On return, inspect the actual changes and revision. Check that the repair addresses the supported mechanism instead of hiding an error or changing the expectation merely to pass a test.
- Use the technical evidence for the original trigger and selected controls. Return only missing or invalidated checks to `implement-change`. Inspect actual unit and integration results, failing-before/passing-after evidence where required, and the affected error/retry/state outcomes. Test names or a worker's success claim are not evidence of the observed defect's correction.
- If the original failure persists or new evidence contradicts the diagnosis, return to the affected investigation/decision phase with the new observations. Bound correction attempts. Route discoveries changing durable meaning through the host's reconciliation task before dependent work.

### Output

A repair assessment tied to the tested contents/revision, with original-failure and regression results, remaining limitations, and any reopened investigation.

### Gate

Call the defect corrected only when evidence demonstrates the intended behavior under the relevant conditions and required regression/interaction checks pass. Missing environments, unreproduced target behavior, or partial checks remain explicit incomplete evidence.

## Phase — Return the Resolution and Handoff

### Required Skills

- `report-acceptance-results` for formal issue reporting only. Apply it directly in this same Worker session after technical assessment, including reassessment and rechecks. Do not delegate reporting or readback. Recover the existing assignment after interruption.

### Inputs

The task brief, final assessment, accepted knowledge references, and completed external effects.

### Method

- Report the symptom, expectation, supported cause, repair rationale, affected scope, actual verification, revision, and remaining risks/questions. Distinguish corrected, partially verified, blocked investigation, and reclassified work.
- Keep temporary evidence available for recovery and retain only justified durable knowledge under the accepted outcome. Reusable prevention beyond this repair may warrant a separate finding-learning task; do not force one for every bug.
- For formal work return the [Verification Plan locator and revision](../report-acceptance-results/references/contract.md#cite-the-verification-plan) even in a draft, failure or block. Include the verified SHA, judgment, confirmed comment ID and link. Identify any gaps and their owners. Hold delivery without evidence and readback. Report each changed target before reassessment.

Use the [conversation format](../report-acceptance-results/references/contract.md#present-the-result). Standalone work stays in its original channel even with an issue link. Respect delivery and closure authority.

### Output and Completion Gate

A reviewable resolution or an explicit blocker/next diagnostic step. Neither a proposed patch nor an unverified workaround is reported as a completed fix.
