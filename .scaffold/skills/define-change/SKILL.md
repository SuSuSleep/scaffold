---
name: define-change
description: Define an ambiguous Project Knowledge change through independent proposals by default when no more specific task workflow owns preparation. Handles generic definition handoffs without editing Project Knowledge. Sufficiently defined proposals proceed directly to reconciliation.
---

# Define Change

## Goal

Turn an idea, request, problem, or discovered need into a sufficiently defined proposed knowledge change.

## Entry Conditions

- A meaningful change intent exists.
- The intended project semantics are not yet sufficiently defined.

Issue-specific preparation belongs to `define-issue`. This workflow handles generic Project Knowledge proposals, including work without an issue, through standalone entry, declared reuse or host handoff. Preserve the caller's evidence, pending questions and resume point. A sufficiently defined task proposal does not need another definition pass solely to follow a fixed sequence.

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

Compare approaches using an evidence-based decision tree for scope, constraints and observable success.

#### Required Outcome

Present the viable options, trade-offs and recommendation. Record actual owner decisions, assumptions and unresolved dependencies separately.

#### Required Skills

- [explore-change-proposals](../explore-change-proposals/SKILL.md) for multi-agent exploration by default. The main agent coordinates independent proposals and handles all user questions. If the user requests single-agent mode, skip delegation and perform the same analysis directly.

#### Method

- Start with the original request, collected evidence, settled decisions and open questions. Keep the decision tree and its prerequisites in one shared brief.
- Resolve questions from evidence first. Combine the remaining questions whose prerequisites are known into one concise round. Include a recommendation and trade-offs when useful. Keep dependent choices pending until answered.
- Update the decision tree and recheck affected conclusions after each answer. Continue until each material choice is settled, explicitly unknown or out of scope.
- Explore the dimensions that apply: desired outcome and rationale; users or other affected parties; current and desired behavior; scope and non-goals; scenarios and observable acceptance conditions; constraints and dependencies; failure, boundary, and lifecycle cases; data, security, compatibility, operational, rollout, and migration implications; alternatives and their trade-offs.
- When a proposed solution combines agent-executed adaptive behavior with deterministic programs, elicit the material responsibility allocation, agent host and Skill distinction, tool and integration interfaces, dependencies, rationale, authority and failure concerns, and layered verification expectations. Do not assume the project must implement an agent runtime or move behavior into a program merely because it can be automated.
- Retain the classification decisions and material relationships in the shared change picture.
- Treat minor, reversible assumptions as assumptions. Treat an ambiguity as material when a reasonable answer would change durable knowledge, acceptance conditions, scope, or implementation direction.

### Phase — Determine Knowledge Impact

#### Goal

Determine the semantic impact and the knowledge relationships affected by the shared change picture.

#### Required Outcome

Trace the proposed effects with `analyze-change-impact`. Use `analyze-knowledge-impact` to compare them with accepted sources and identify the affected knowledge, classification decisions, changes in meaning, relationships, verification expectations and potentially stale records. Carry unresolved dependencies forward. Where existing knowledge already covers the change, retain the evidence and avoid a nominal proposal.

#### Required Skills

- analyze-change-impact
- analyze-knowledge-impact

### Phase — Prepare Reconciliation Handoff

#### Goal

Return a proposal, checked coverage or limits.

#### Required Outcome

Only for a sufficiently defined durable knowledge delta, pass intent, scope, exclusions, decisions, rationale, scenarios, assumptions, knowledge impact and questions to `reconcile-project-change`. Return coverage evidence for unchanged portions. Keep unresolved premises and dependent work pending. Do not draft, edit or accept Project Knowledge. Only reconciliation's fresh writer edits, followed by independent review and required owner decisions.

## Required Outcomes

- Resolve or expose conflicts and gaps against existing knowledge and Rules. Supply the delta including replacements or return unchanged coverage and remaining prerequisites.

## Conditional Outcomes

- Use `evolve-project-rules` when project-wide engineering practices change.
- Identify implementation impact without requiring production code changes.
