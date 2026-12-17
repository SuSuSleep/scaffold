---
name: analyze-knowledge-impact
description: Compare a proposed change with accepted Project Knowledge. Identify what to create, update, supersede or reuse, what has no durable impact, and which dependencies or decisions remain unresolved. Use for a read-only proposal or to recheck one before candidate edits.
---

# Analyze Knowledge Impact

## Purpose and inputs

Explain how a proposed change affects durable project meaning. Use the caller's scope, proposed behavior or decision, evidence, acceptance observations, prior impact findings and pending questions. Reuse relevant findings from `analyze-change-impact` about what changes and who is affected. This method determines what those effects mean for the knowledge already maintained by the project.

Keep the analysis read-only. Return findings to the caller without editing documents, accepting a proposal, changing tracker state or starting implementation. Use the active project guide, Model, Schema, applicable classification Rules and selected Templates. Do not infer a concept, mandatory record or storage path from a heading in a starter template.

## Method

### 1. Establish the comparison

- Separate the intended change from observed implementation, reported symptoms, hypotheses and temporary work evidence. Identify what must remain true. Keep evidence and assumptions attached to the claims they support.
- Identify the accepted sources and applicable revision. During reconciliation, compare against the recorded Git baseline and inspect the candidate diff separately. An existing candidate edit may already address a finding without establishing a new accepted baseline.
- For missing context, read and apply [collect-context](../collect-context/SKILL.md) to a focused question. Search by subject, meaning, alternative terms and connected records. Record search limits. An incomplete search cannot establish absence, coverage or lack of impact.

### 2. Locate the affected knowledge

- Separate independently changeable claims. Apply the active classification Rules and retain the decisions and rationale. Distinguish a change in intended behavior from a change in how it is represented or realized. Keep transient diagnostics and routine implementation details outside durable knowledge unless evidence establishes lasting significance.
- Compare each claim with the actual meaning, scope, conditions and authority of existing records. Cite the relevant object or passage using the active Schema. Check applicability before reusing a similarly named record. Resolve contradictions through evidence or flag them for the caller.
- Identify the affected portion of the applicable Template or existing record where useful. Use the Schema's organization rules to decide whether a new object fits an existing subject or needs a separate document. A new issue alone never determines document boundaries.

### 3. Propose an action per affected item

| Action | Evidence and proposed treatment |
| --- | --- |
| Create | A durable claim or relationship is missing after a sufficient search. Name its proposed owner or subject and explain why existing coverage is insufficient. |
| Update | The same object remains applicable. Compare current and proposed meaning, identify what stays valid and describe the specific additions, corrections or removals. |
| Supersede | A distinct decision or obligation replaces an earlier one. Identify both, the reason, effective scope, surviving exceptions and which dependencies must follow the replacement. |
| Reuse | An accepted source already covers this part unchanged. Cite it and show why its conditions and scope still apply. |
| No Impact | The checked concern introduces no durable claim or relationship change. Explain why, for example when a local diagnostic detail only helps reproduce the incident. |

These actions describe the proposal. They are neither record statuses nor new Schema fields. A single change can reuse one decision, update another and introduce an object in an existing document. Describe a replacement once even if it touches multiple records.

When evidence, a trusted baseline or an owner decision is missing, leave the affected conclusion pending. State the precise gap, affected work and next check. Continue independent analysis without treating uncertainty as No Impact or proposing dependent changes from an unanswered choice.

### 4. Check relationships and verification

- Follow incoming and outgoing relationships and check semantic dependents even when a link still resolves. Identify each changed relationship's direction, meaning, owners and targets. Flag stale or contradictory statements and affected references. Preserve valid shared relationships and distinguish locator repair from a change of meaning.
- Trace proposed outcomes to their governing obligations and the design or responsibilities that satisfy them. Where the Model distinguishes acceptance conditions and verification expectations, identify the primary owner or target of each, the behavior or interaction in scope and the expected observable evidence. Check whether existing expectations still cover the change.
- Identify which verification expectations can be reused and which should change. Leave test cases, fixtures, commands and execution to implementation. Never present planned evidence as an observed result.

## Return to the caller

Give a concise account in the caller's working brief. Group identical effects when their evidence and scope agree. Include the baseline and sources, classification, affected locator or proposed subject, action, current and proposed meaning, reason, dependent changes, verification implications, limits and unresolved prerequisites as applicable. No separate file or fixed response format is required.

Distinguish a supported proposal for independent reconciliation, checked coverage without a durable change, and unresolved portions. A Reuse or No Impact finding alone cannot authorize implementation. When the evidence or proposal changes, recheck affected conclusions and their dependents.

## Example

An accepted checkout rule already rejects nonpositive quantities before charging. A negative charge can justify repairing the implementation while reusing that rule. The incident's temporary request ID has no durable impact. If the project also needs a previously missing verification expectation for the absence of a charge, propose creating that item under the applicable existing subject and link it to the relevant acceptance condition. The requirement itself can stay unchanged.
