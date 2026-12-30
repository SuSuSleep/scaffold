---
name: review-change
description: Independently and read-only review a candidate Project Knowledge change against its accepted baseline.
---

# Review Change

## Goal

Independently and read-only determine whether candidate Project Knowledge is semantically correct, internally consistent, and compliant with active representation rules.

Check fidelity to confirmed decisions and acceptance criteria. Ground each finding in the candidate, applicable knowledge, Model, Schema or Rules and show the material conflict or missing decision. Implementation preferences and speculative future constraints cannot introduce requirements or veto an agreed design.

## Entry Conditions

- A proposed Project Knowledge delta and candidate state exist within `reconcile-project-change`.
- A fresh read-only reviewer subagent distinct from the writer is assigned for this iteration.

## Phases

### Phase — Review Semantic Correctness

#### Goal

Validate use of Knowledge Model concepts and their semantic boundaries.

#### Required Outcome

The candidate is semantically correct, with classification decisions and material relationships justified by the applicable guidance and evidence. When hybrid architecture is in scope, verify that the executing agent host remains distinct from its Skill guidance and that material deterministic-tool and integration responsibilities and boundaries are not collapsed or left ambiguous.

### Phase — Review Representation

#### Goal

Validate the proposal against the active Knowledge Schema.

#### Required Outcome

Applicable document types, required sections, identifiers, relationship representation, and Schema-specific rules are satisfied.

### Phase — Review Relationships

#### Goal

Validate important semantic relationships affected by the proposal.

#### Required Outcome

Affected relationships are semantically valid and internally consistent.

### Phase — Review Project Constraints

#### Goal

Check applicable Project Rules and durable project constraints.

#### Required Outcome

Applicable constraints are satisfied and no unresolved material rule conflict remains.

#### Relevant Knowledge

- Applicable active-Model records that constrain the change.

#### Relevant Rules

- verification.* when Solution verification items are affected
- core.*
- Other Rules applicable to the proposed change

### Phase — Report Review Result

#### Goal

Report whether the candidate can complete reconciliation; do not accept it or mutate it.

#### Required Outcome

The reviewer reports `ACCEPTABLE` only when, within the proposed change and materially affected scope, no material semantic contradiction, unresolved ambiguity, incoherent relationship, Schema or Model violation, applicable knowledge or Rule violation, materially stale dependent knowledge, authoritative reliance on `Inferred` or `Unknown`, or a finding that needs user direction remains. Otherwise it reports `NOT ACCEPTABLE` with findings classified as Resolvable, User Input Needed, Blocking Conflict, or Unresolved Ambiguity. The reviewer does not modify Project Knowledge or treat a writer summary as evidence.

Continue all independently assessable checks within scope and return the available findings together rather than stopping at the first user-needed decision. Carry pending question/dependency context, identify checks blocked by unanswered decisions, and give evidence, affected knowledge, viable alternatives and effects, and blocked work for new questions. Do not assume answers or extend dependent reasoning or next-level questions. Unreviewed dependent portions and unresolved questions prevent `ACCEPTABLE`; do not narrow the proposal to hide them. Return findings to the coordinator for consolidated clarification rather than independently prompting the user.

## Required Outcomes

- Return `ACCEPTABLE` or `NOT ACCEPTABLE` with findings to the coordinator. Remain read-only.
