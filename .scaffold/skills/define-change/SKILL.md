---
name: define-change
description: Clarify a feature, behavior change, architecture decision, defect requiring new design or other Project Knowledge proposal. Compare independent approaches by default and agree on scope and acceptance before development.
---

# Define Change

## Goal

Turn an idea, request, problem, or discovered need into a sufficiently defined proposed knowledge change.

## Entry Conditions

- A meaningful change intent exists.
- The intended project semantics are not yet sufficiently defined.

Use this read-only workflow with or without an issue. Reuse the caller's decisions, evidence, pending questions and resume point. A confirmed proposal skips repeated exploration. For an observed deviation use the diagnosis from the repair workflow. Explore only genuine changes to the intended behavior or design. Direct reports can be filed separately.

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

- For new behavior trace the actor's scenario through existing features, responsibilities, contracts, side effects and failure handling using the [Feature standard](../assess-issue/references/feature.md). Preserve existing interactions, compatibility and migration decisions. For a changed repair expectation retain the [incident evidence](../assess-issue/references/bug.md).
- Start with the original request, collected evidence, settled decisions and open questions. Keep the decision tree and its prerequisites in one shared brief.
- Resolve questions from evidence first. Combine the remaining questions whose prerequisites are known into one concise round. Include a recommendation and trade-offs when useful. Keep dependent choices pending until answered.
- Update the decision tree and recheck affected conclusions after each answer. Continue until each material choice is settled, explicitly unknown or out of scope.
- Explore the dimensions that apply: desired outcome and rationale; users or other affected parties; current and desired behavior; scope and non-goals; scenarios and observable acceptance conditions; constraints and dependencies; failure, boundary, and lifecycle cases; data, security, compatibility, operational, rollout, and migration implications; alternatives and their trade-offs.
- When a proposed solution combines agent-executed adaptive behavior with deterministic programs, elicit the material responsibility allocation, agent host and Skill distinction, tool and integration interfaces, dependencies, rationale, authority and failure concerns, and layered verification expectations. Do not assume the project must implement an agent runtime or move behavior into a program merely because it can be automated.
- Retain the classification decisions and material relationships in the shared change picture.
- Once an approach is selected, the main agent completes its shared low-level design using [the selected design checks](../assess-issue/references/feature.md#check-the-selected-design). Keep alternatives at comparison depth. Explain module responsibilities, data, public boundaries, dependencies, failure handling and evidence. Go to function level only for shared guarantees or incompatible interpretations.
- Resolve material trade-offs at the existing proposal or plan confirmation. Show the maintainer the affected callers, possible side effects, alternatives, recommendation, consequences and work that must wait. This includes changes to behavior, acceptance, shared interfaces, compatibility, recovery or division of work. Carry the answer into the contract and scenarios. Leave reversible local choices such as private names to the Worker before production edits, without another approval.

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

Return the confirmed scope, exclusions, motivation, scenarios, selected design and rationale, assumptions, observable acceptance criteria, affected knowledge and source versions. Include the shared contracts, owners, differences from reused decisions, verification boundaries and choices left to the Worker. For each criterion identify the starting conditions, action and observable result, including any preserved interactions or prohibited side effects. Return coverage evidence for unchanged portions. Keep unresolved premises and dependent work pending.

- For an issue-based handoff, the same main agent continues with `prepare-development` after definition, within the requested authority. Preserve decisions and answers across both workflows.
- For a sufficiently defined durable knowledge delta without issue preparation, hand the proposal to the host for `reconcile-project-change`. A covered direct request can use its accepted basis.
- Stop here for a proposal alone. Do not file issues, edit or accept Project Knowledge, publish branches or implement in this workflow.

## Required Outcomes

- Resolve or expose conflicts and gaps against existing knowledge and Rules. Supply the delta including replacements or return unchanged coverage and remaining prerequisites.

## Conditional Outcomes

- Return proposed changes to project-wide engineering practices to the host for separate `evolve-project-rules` work.
- Identify implementation impact without requiring production code changes.
