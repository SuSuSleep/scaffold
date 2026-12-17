---
name: fix-bug
description: Investigate and correct a reported deviation from intended software behavior through reproduction, causal diagnosis, repair decisions, implementation handoff, and regression verification. Use for defect reports; requests for new or changed behavior belong to develop-feature.
---

# Fix Bug

## Goal

Establish what is wrong, why it happens, which repair is justified, and whether the observed defect is corrected without breaking required behavior. The agent executes this workflow; existing tools supply observations and test results. Keep diagnostic uncertainty visible rather than turning a plausible explanation into a confirmed cause.

## Inputs and Scope

Start with an issue or direct report and the authorized investigation/change scope. Use available revision, environment, expectation and diagnostic evidence. Resolve omitted details from project evidence.

Retain a lightweight task brief throughout the work. Diagnostic history belongs in task evidence unless it meets the active knowledge-update threshold. Investigation does not authorize production experiments, destructive data changes, unrelated cleanup, publication, or tracker writes beyond the caller's scope.

This workflow owns the defect-specific preparation and final assessment. Knowledge reconciliation and generic implementation are separate host-selected tasks at the stated handoff points. Preserve the brief and resume this workflow after their results; do not invoke another workflow as an internal supporting Skill.

## Phase — Establish the Defect Boundary

### Inputs

The report, relevant discussion and attachments, prior assessment if any, project knowledge/contracts, and current execution context.

### Method

- Apply `assess-issue` first. Carry its outcome and evidence into the defect brief. Return routing conflicts to the host. For a suspected defect, establish the trigger, expected and actual observations, affected actor and consequence separately from any proposed cause or fix.
- Locate the source of the expectation and its accepted baseline. Compare requirements, contracts, documented decisions, tests, and implementation; investigate disagreement rather than picking whichever source is easiest to change.
- Establish the affected revision, environment, data shape, frequency, and known working cases or versions. Distinguish urgency and a temporary containment need from permanent repair scope.
- If the requested result changes intended behavior, return a feature/change-definition handoff to the host. Complete independent evidence gathering while consolidating material questions.

### Output

A bounded defect statement with expected-behavior provenance, observed deviation, affected conditions, knowns/unknowns, and investigation scope.

### Gate

When ready, proceed to reproduction or diagnostics. For an investigation gap, pursue only the independent checks identified in the brief and reassess. If blocked, return the missing prerequisite and resume point to the caller. Do not select a corrective behavior while its expectation remains materially disputed or missing.

### Suggested Skill

- assess-issue
- collect-context

## Phase — Reproduce or Establish Diagnostic Evidence

### Inputs

The defect statement, reported conditions, available access, and baseline revision.

### Method

- Attempt the smallest faithful reproduction in an appropriate isolated environment. Record commands or steps, inputs, dependency/configuration versions, timing, state, and the observed failure signal.
- Compare with a working control: another input, revision, environment, ordering, or state. Preserve important boundary conditions while simplifying the reproducer.
- For intermittent behavior, collect repeated observations, traces, request/event identities, and ordering evidence. State which conditions correlate with failure and which remain untested.
- If local reproduction is unavailable, inspect existing diagnostics and identify specific missing observations, access, or experiments. Bound the next investigation step; do not change production behavior merely to see whether a guess helps.

### Output

A reproducible failure or a clearly scoped evidence packet, working controls, reproduction limits, and an actionable next observation where needed.

### Gate

Proceed to causal analysis when the evidence can distinguish explanations. If it cannot, report an investigation blocker and the missing evidence. An unreproduced report is neither disproved nor fixed. Diagnostic evidence does not waive an applicable test-first implementation prerequisite.

## Phase — Localize and Test Causal Explanations

### Inputs

Failure observations, controls, execution/data paths, and the expected contract.

### Method

- Trace the relevant request, event, state transition, or data transformation across its actual boundaries. Find where behavior first diverges from the expectation; the last stack frame or visible error need not be the cause.
- Form explicit hypotheses. For each, state the mechanism, predicted observation, a discriminating check, supporting/contradicting evidence, and current confidence. Prioritize checks by relevance and cost rather than selecting the first plausible explanation.
- Use focused tests, instrumentation, controlled input/configuration changes, revision comparisons, or timing experiments as appropriate. Change one relevant condition at a time when possible and compare results with the control.
- Test practical alternatives and counterexamples. Distinguish the causal defect, trigger, contributing conditions, and downstream symptoms. Trace which other paths share the mechanism and where the conclusion does not apply.

### Output

An evidence-supported causal explanation, affected scope, tested alternatives, remaining hypotheses, and limits on the conclusion.

### Gate

The evidence must support choosing a repair at a specific boundary and explain the important observations. A suspicious line or correlation is insufficient. If alternatives remain material, return to evidence collection or report the unresolved investigation; do not claim certainty or require proof about every imaginable cause.

## Phase — Select the Repair and Its Verification Scope

### Inputs

The supported mechanism, affected conditions, accepted expectation, and viable repair approaches.

### Method

- Compare meaningful alternatives at the responsible boundary. Explain how each would correct the mechanism, what behavior it preserves or changes, and its risks. Separate a workaround or containment from a complete repair.
- Trace the chosen proposed change with `analyze-change-impact`: callers, downstream operations, shared state, failure propagation, compatibility, and relevant concurrent/retry behavior. Use impact tracing after a repair proposal exists; it does not establish the cause.
- Select the smallest justified scope, measured by correctness and affected responsibility rather than line count. Keep unrelated refactoring or independently discovered defects separate.
- Define regression evidence for the reported failure and representative working/adjacent cases, including unit and affected interaction boundaries. Identify real dependencies that the targeted integration check must retain and missing test prerequisites.
- Classify knowledge impact. Identify any changed requirement, contract, design, important decision, or reusable finding; do not invent a new requirement or document solely to record that code violated existing intent.

### Output

A selected repair with rationale/trade-offs, affected success/failure paths, regression and integration plan, and a supported knowledge-impact disposition.

### Gate

The repair follows from the diagnosis, preserves intended behavior, and has observable acceptance evidence. Unresolved semantic choices or material handling decisions block dependent implementation.

### Suggested Skill

- analyze-change-impact

## Phase — Establish the Implementation Basis

### Inputs

The defect brief, selected repair, accepted-behavior provenance, knowledge-impact disposition, and verification plan.

### Method

- Prepare a handoff containing the original failure, reproduction/evidence, causal reasoning, scope, alternatives, required behavior, affected boundaries, tests/prerequisites, proposed knowledge delta if any, and pending questions.
- When restoring unambiguous accepted behavior/design without changing durable meaning, identify that accepted baseline and show why the repair stays within it. An applicability check of accepted knowledge does not accept new knowledge. Keep ordinary diagnostic history temporary.
- When intent is disputed, insufficiently defined, or materially changed, yield the corresponding proposal/questions to the host. The host selects definition or independent reconciliation as a separate task and returns its outcome. Do not write or accept candidate knowledge within this workflow.
- Preserve settled evidence while waiting. A returned answer or knowledge outcome may invalidate the expected behavior, diagnosis, repair, or test plan; revisit the earliest affected phase before proceeding.

### Output

An implementation-ready task brief bound to an existing accepted baseline or a newly accepted change, with unresolved dependent work explicitly held.

### Gate

The behavior/design basis is accepted, the authorized repair scope is justified, and material prerequisites are resolved. Changed knowledge requires independent acceptance; evidence of faulty implementation cannot establish a new intended behavior.

## Phase — Realize the Repair and Verify the Defect

### Inputs

The implementation-ready brief and accepted basis, followed by the implementation host task's returned changes and evidence.

### Method

- Hand the accepted scope to the host for a separate `implement-change` task. Carry the diagnosis and concrete test boundaries into that task; preserve its TDD, lint, impact, and knowledge-consistency requirements rather than copying or weakening them here.
- On return, inspect the actual changes and revision. Check that the repair addresses the supported mechanism instead of hiding an error or changing the expectation merely to pass a test.
- Verify the original trigger and the selected controls/adjacent cases. Inspect actual unit and integration results, failing-before/passing-after evidence where required, and the affected error/retry/state outcomes. Test names or a worker's success claim are not evidence of the observed defect's correction.
- If the original failure persists or new evidence contradicts the diagnosis, return to the affected investigation/decision phase with the new observations. Bound correction attempts. Route discoveries changing durable meaning through the host's reconciliation task before dependent work.

### Output

A repair assessment tied to the tested contents/revision, with original-failure and regression results, remaining limitations, and any reopened investigation.

### Gate

Call the defect corrected only when evidence demonstrates the intended behavior under the relevant conditions and required regression/interaction checks pass. Missing environments, unreproduced target behavior, or partial checks remain explicit incomplete evidence.

### Suggested Skill

- verify-change

## Phase — Return the Resolution and Handoff

### Inputs

The task brief, final assessment, accepted knowledge references, and completed external effects.

### Method

- Report the symptom, expectation, supported cause, repair rationale, affected scope, actual verification, revision, and remaining risks/questions. Distinguish corrected, partially verified, blocked investigation, and reclassified work.
- Keep temporary evidence available for recovery and retain only justified durable knowledge under the accepted outcome. Reusable prevention beyond this repair may warrant a separate finding-learning task; do not force one for every bug.
- Return results to the caller or orchestrating host. Commit/push, PR/MR, issue updates, deployment, and closure follow the caller's actual authorization and assigned publication owner; this Skill does not grant them automatically.

### Output and Completion Gate

A reviewable resolution or an explicit blocker/next diagnostic step. Neither a proposed patch nor an unverified workaround is reported as a completed fix.
