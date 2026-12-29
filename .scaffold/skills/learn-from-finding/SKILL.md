---
name: learn-from-finding
description: Analyze an observed finding to determine whether reusable Project Knowledge beyond its specific resolution is justified. Use for evidence-backed learning and safe generalization; direct defect investigation and repair belong to fix-bug, and proposed knowledge still requires reconciliation.
---

# Learn From Finding

## Goal

Identify reusable lessons supported by the finding.

## Entry Conditions

- A relevant finding or observed problem exists.

Reuse supported diagnosis and resolution evidence supplied by a repair task, checking its provenance, scope and uncertainty. This workflow assesses reusable learning; it is not a mandatory extra stage for every bug or a substitute for completing its repair.

## Phases

### Phase — Establish Finding Context

#### Goal

Establish the evidence, conditions, and project context surrounding the finding.

#### Required Outcome

The finding, its evidence, relevant conditions, and applicable project knowledge are understood.

#### Suggested Skills

- collect-context

### Phase — Determine Root Cause and Scope

#### Goal

Identify the cause of the finding and whether it can be safely generalized.

#### Required Outcome

Root cause, affected scope, and safe generalization are identified from the finding's evidence and conditions. Distinguish observed symptoms from supported causal explanations, test those explanations against counterexamples or alternative causes where evidence permits, and retain uncertainty where generalization is not justified.

### Phase — Reconcile Reusable Knowledge

#### Goal

Prepare justified learning for independent review.

#### Required Outcome

Pass scoped evidence, classification and relationships to `reconcile-project-change` without accepting the proposal.

### Phase — Link Resolution and Evidence

#### Goal

Connect the finding's resolution to evidence that it has been addressed.

#### Required Outcome

The solution change and verification are linked where appropriate.

#### Suggested Skills

- verify-change

## Required Outcomes

- Preserve only justified lessons.
