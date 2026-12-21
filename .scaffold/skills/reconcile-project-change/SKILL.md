---
name: reconcile-project-change
description: Reconcile a sufficiently defined proposed Project Knowledge change through independent writing, review, consolidated clarification, and automatic clean-review acceptance. Use when a proposal needs candidate edits, independent review, or acceptance; implementation follows acceptance.
---

# Reconcile Project Change

## Goal

Converge a proposed Project Knowledge delta through independent review, resolve material findings directly with the user, and automatically accept a clean candidate.

## Entry Conditions

- A sufficiently defined proposed Project Knowledge delta exists.
- A Git baseline that represents the accepted Project Knowledge state can be identified.

## Phases

### Phase — Establish Reconciliation Context

#### Goal

Establish the intended delta, accepted baseline, candidate scope, and applicable constraints.

#### Required Outcome

The proposed semantic delta, its classification decisions and material relationships, recorded Git baseline, materially affected Project Knowledge, applicable guidance, and unresolved user intent are known. The candidate state is the current Project-Knowledge diff from that baseline; unrelated repository changes are excluded from the review scope. Carry forward existing questions and their answer status from a reconstruction or other handoff; do not ask the same unanswered question again. Identify which work depends on each unresolved decision and which work can proceed independently.

#### Relevant Rules

- core.*

### Phase — Reconcile Candidate Knowledge

#### Goal

Update candidate Project Knowledge from the proposal and current resolvable findings.

#### Required Outcome

A fresh writer subagent executes `update-knowledge`, independently inspects the current repository, and updates the candidate state with the classification decisions and material relationships represented. Supply pending questions and their dependencies with the assignment. The writer completes independently resolvable work within scope, preserves unresolved baseline portions or explicit candidate uncertainty, and returns questions with evidence and blocked work to the coordinating host. It must not assume an unanswered decision or extend dependent inferences, edits, or follow-up questions from it. The writer has no authority to accept the result.

### Phase — Independently Review Candidate

#### Goal

Determine whether the current candidate state is semantically acceptable.

#### Required Outcome

A distinct fresh reviewer subagent executes `review-change`. It independently inspects the Git baseline, candidate Project-Knowledge diff, current repository, proposed intent, materially affected knowledge, and applicable guidance. Supply pending questions and their dependencies with the assignment. The reviewer completes all independently assessable checks within scope and returns the available findings together rather than stopping at the first question. It identifies blocked checks without guessing answers or treating unreviewed dependent portions as acceptable. The reviewer does not modify reviewed Project Knowledge.

### Phase — Resolve Review Result

#### Goal

Route findings without treating narrative confidence as evidence.

#### Required Outcome

Resolvable findings are inputs to another fresh writer/reviewer iteration. A reviewer-discovered conflict or material ambiguity, including one not identified in an earlier phase, is `NOT ACCEPTABLE` until authoritative evidence resolves it or the user provides direction.

Collect needed user decisions while completing remaining independent analysis, candidate updates, and review within the requested scope. When no further independent work remains, present a consolidated question list containing only currently answerable questions. For each question, identify the finding and evidence, viable selectable alternatives and their effects, affected candidate knowledge, and work blocked by the answer. If an unresolved scope or authority choice blocks all work, this point is reached immediately; do not delay clarification through repeated searches or unchanged review iterations.

Wait for actual replies before any work dependent on those decisions. Do not choose a default, infer the user's answer, make dependent edits, or generate next-level questions whose premises depend on an unanswered choice. An `Inferred` or `Unknown` label does not authorize speculative extensions from a pending owner decision. Silence, elapsed time, and a suggested option are not answers. Independent work may proceed while replies are pending; partial replies release only work whose prerequisites have been answered. Do not silently narrow the proposal to omit pending decisions and claim acceptance.

The user response refreshes the question/dependency context and starts another fresh writer/reviewer iteration for the now-resolvable work. Newly exposed dependent questions are assessed only after their prerequisites are answered and are consolidated in the next round. Blocking Conflicts and Unresolved Ambiguities remain non-accepted until resolved. Unavailable independent review produces `REVIEW_UNAVAILABLE`. A clean independent review automatically accepts the candidate and shows the changed Project Knowledge records with a concise semantic delta; displaying completed candidate portions or a question list does not accept unresolved knowledge.

### Phase — Determine Implementation Need

#### Goal

Route accepted Project Knowledge to executable implementation only when needed.

#### Required Outcome

Return the `ACCEPTED` basis and implementation impact to the caller. A no-impact accepted knowledge change completes here. When implementation is needed, the host or a caller that declares `implement-change` can start it only for authorized work covered by that basis. Material discoveries during implementation return for independent reconciliation. Mechanical synchronization may remain in implementation.

## Required Outcomes

- Candidate Project Knowledge is distinguishable from its accepted Git baseline.
- Every writer and reviewer iteration uses distinct fresh subagent contexts.
- `review-change` is read-only and reports either `ACCEPTABLE` or `NOT ACCEPTABLE` with findings.
- Independent work and review are completed within scope before consolidated clarification; unanswered dependencies remain pending without speculative extensions.
- Project Knowledge is accepted automatically after clean independent review, and completion shows the changed records with a concise semantic delta.
