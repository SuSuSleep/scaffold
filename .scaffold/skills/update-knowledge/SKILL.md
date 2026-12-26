---
name: update-knowledge
description: Write a proposed Project Knowledge delta as the reconciliation writer step; this skill never accepts the candidate.
---

# Update Knowledge

## Goal

Mutate candidate Project Knowledge while restoring as much internal consistency as current evidence permits.

## Entry Conditions

- A sufficiently understood Project Knowledge delta is being reconciled.
- `reconcile-project-change` has assigned this iteration to a fresh writer subagent.

## Phases

### Phase — Establish Knowledge Context

#### Goal

Understand the accepted Git baseline, current candidate state, intended semantic change, and applicable project rules.

#### Required Outcome

The accepted baseline, candidate diff, intended semantic change, classification decisions, selected Template when applicable, existing related project knowledge, and applicable guidance are understood before editing. Carry the coordinator's pending questions, answer status, and blocked dependencies into the assignment.

#### Relevant Knowledge

- Active-Model records being created or updated, when applicable.

#### Relevant Rules

- core.*
- documentation.*

#### Suggested Skills

- collect-context

### Phase — Determine Knowledge Impact

#### Goal

Identify knowledge that depends on or is contradicted by the intended change.

#### Required Outcome

Check the proposed effects with `analyze-change-impact`. Apply `analyze-knowledge-impact` to recheck the caller's findings against the accepted baseline and current candidate. Identify missing or stale coverage, material relationship effects and remaining consistency updates. Preserve valid candidate changes, avoid duplicate objects and report conflicts with their evidence. Complete this analysis before editing.

#### Relevant Knowledge

- Any applicable active-Model record that constrains or is affected by the intended change.

#### Required Skills

- analyze-change-impact
- analyze-knowledge-impact

### Phase — Reconcile Knowledge

#### Goal

Make the semantic change while restoring candidate knowledge consistency.

#### Required Outcome

Resolvable stale knowledge is corrected, removed, or explicitly superseded; classification decisions and material relationships are represented; each affected field is completed according to the selected Template's local instructions when applicable; and the candidate is ready for independent review. Necessary semantic migration is identified for deliberate handling. Only the reconciliation coordinator can accept the candidate after independent review.

Complete independently resolvable changes within scope and return all available user-needed questions, evidence, alternatives and effects, and blocked work to the coordinator. Preserve unresolved baseline portions or explicit candidate uncertainty. Do not assume an unanswered owner decision, extend dependent reasoning or edits, or generate follow-up questions that rely on its answer. An uncertainty label does not authorize those extensions. Partial replies release only settled dependencies; silence or elapsed time does not supply an answer. Question batching and user clarification belong to the coordinating reconciliation workflow.

#### Relevant Knowledge

- Durable project knowledge remains independently evolvable and does not require Harness reinitialization.

## Required Outcomes

- Candidate Project Knowledge reflects the intended semantic change and addressed findings, ready for independent review.
