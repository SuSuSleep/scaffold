---
name: define-change
description: Define an ambiguous Project Knowledge change when no more specific task workflow owns its preparation, or handle a generic definition handoff. Produces a proposed delta without editing Project Knowledge; a sufficiently defined proposal proceeds directly to reconciliation.
---

# Define Change

## Goal

Turn an idea, request, problem, or discovered need into a sufficiently defined proposed knowledge change.

## Entry Conditions

- A meaningful change intent exists.
- The intended project semantics are not yet sufficiently defined.

Use `define-issue` for issue-specific preparation and this workflow for generic Project Knowledge proposals, including work without an issue. The host selects this entry separately when generic definition is needed. Preserve the caller's evidence, pending questions and resume point. A sufficiently defined task proposal does not need another definition pass solely to follow a fixed sequence.

## Phases

### Phase — Establish Change Context

#### Goal

Understand the change intent, relevant existing knowledge, and applicable rules without assuming the user's wording is the final project semantics.

#### Required Outcome

The change intent, applicable guidance, relevant durable knowledge, and authoritative project records are identified.

#### Relevant Rules

- core.*

#### Suggested Skills

- collect-context

### Phase — Build a Shared Change Picture

#### Goal

Elicit the decisions needed to understand the intended change without silently filling material gaps.

#### Required Outcome

The intent is represented as a decision tree. The user and agent share a detailed, evidence-informed picture of the desired outcome, scope, constraints, and observable success; material uncertainty is either resolved or explicitly retained for reconciliation or an owner decision.

#### Method

- Use the collected evidence to establish settled decisions and prerequisites in the change-decision tree before eliciting the remaining choices.
- Begin with decisions whose prerequisites are known. Ask the whole currently answerable frontier as one concise round, including a recommended answer and the trade-off when useful. Defer dependent questions until their prerequisites are settled.
- Recompute the decision tree after each answer. Continue until every material branch is settled, explicitly unknown, or intentionally out of scope.
- Explore the dimensions that apply: desired outcome and rationale; users or other affected parties; current and desired behavior; scope and non-goals; scenarios and observable acceptance conditions; constraints and dependencies; failure, boundary, and lifecycle cases; data, security, compatibility, operational, rollout, and migration implications; alternatives and their trade-offs.
- When a proposed solution combines agent-executed adaptive behavior with deterministic programs, elicit the material responsibility allocation, agent host and Skill distinction, tool and integration interfaces, dependencies, rationale, authority and failure concerns, and layered verification expectations. Do not assume the project must implement an agent runtime or move behavior into a program merely because it can be automated.
- Retain the classification decisions and material relationships in the shared change picture.
- Treat minor, reversible assumptions as assumptions. Treat an ambiguity as material when a reasonable answer would change durable knowledge, acceptance conditions, scope, or implementation direction.

### Phase — Determine Knowledge Impact

#### Goal

Determine the semantic impact and the knowledge relationships affected by the shared change picture.

#### Required Outcome

Trace the proposed effects with `analyze-change-impact`. Use `analyze-knowledge-impact` to compare them with accepted sources and identify the affected knowledge, classification decisions, changes in meaning, relationships, verification expectations and potentially stale records. Carry unresolved dependencies forward. Where existing knowledge already covers the change, retain the evidence and avoid a nominal proposal.

#### Suggested Skills

- analyze-change-impact
- analyze-knowledge-impact

### Phase — Prepare Reconciliation Handoff

#### Goal

Provide `reconcile-project-change` with a sufficiently defined, non-mutating proposal when durable changes remain. Otherwise return the checked coverage or limits to the caller.

#### Required Outcome

For a proposed delta, carry the knowledge impact findings into the handoff alongside the intent, scope, non-goals, decisions, rationale, acceptance scenarios, assumptions and remaining questions. Distinguish a sufficiently defined proposal for `reconcile-project-change` from any parts still awaiting evidence or a decision. A proposal has no acceptance authority.

Do not create, edit, or draft Project Knowledge documents in this Workflow. `reconcile-project-change` owns candidate-document editing through its fresh `update-knowledge` writer, followed by independent review and any required owner decision.

## Required Outcomes

- Intent and expected outcome are understood.
- Relevant existing knowledge and Project Rules are considered.
- A detailed shared change picture is established through evidence gathering and prerequisite-aware questioning.
- Material ambiguities are resolved or explicitly recorded.
- Conflicts with existing project knowledge are addressed.
- The intended knowledge delta is established without assuming knowledge is append-only.
- A proposed Project Knowledge delta is sufficiently defined for `reconcile-project-change`, or the caller receives the evidence for unchanged coverage or the outstanding prerequisite.

## Conditional Outcomes

- Use `evolve-project-rules` when project-wide engineering practices change.
- Identify implementation impact without requiring production code changes.
