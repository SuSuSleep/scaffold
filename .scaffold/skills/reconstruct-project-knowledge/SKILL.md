---
name: reconstruct-project-knowledge
description: Recover durable Project Knowledge from repository evidence when asked to reconstruct project documentation, document an existing subsystem, or recover knowledge from a codebase. Preserve supported inference and unknowns; proposed normal Project Knowledge goes through reconciliation before acceptance.
---

# Reconstruct Project Knowledge

## Goal

Recover durable project knowledge from an existing repository without treating implementation as unquestionable project intent.

## Entry Conditions

- A repository contains existing behavior, architecture, or constraints that are insufficiently documented, or existing documents need reconstruction against the active representation.

## Phases

### Phase — Establish Repository Context

#### Goal

Understand the relevant repository area and its available evidence.

#### Required Outcome

Relevant repository structure, existing documentation, instructions, implementation areas, and available evidence are understood. The requested reconstruction boundary, active Schema, and applicable Templates are identified before assessing documentation gaps. Retain any already-pending owner questions and the work dependent on them.

#### Relevant Knowledge

- Existing durable project constraints when they are evidence for reconstruction.

#### Relevant Rules

- documentation.*
- coding.*
- verification.*
- security.*
- architecture.*

#### Suggested Skills

- collect-context

### Phase — Identify Knowledge Subjects

#### Goal

Divide the repository area into coherent subjects suitable for incremental reconstruction.

#### Required Outcome

Coherent knowledge subjects are identified without using file count or directory structure alone as documentation boundaries. For each subject, map existing content by meaning to the active Schema and applicable Templates, regardless of its current heading or location. Distinguish equivalent content in a different representation, evidence-backed content not yet documented, genuine unresolved knowledge gaps, and optional or nonapplicable content. A missing heading is not proof of missing knowledge; a required structural section may be empty when no applicable knowledge exists. Do not derive obligations solely from Template headings.

### Phase — Reconstruct Evidence-Based Knowledge

#### Goal

Recover relevant durable knowledge from available evidence.

#### Required Outcome

Relevant durable knowledge is reconstructed from existing documentation, source code, tests, configuration, interfaces, deployment definitions, repository history, or user knowledge as appropriate. Exceptional conclusions are explicitly marked Inferred or Unknown. Existing code is not converted directly into durable obligations or other intended knowledge without supporting evidence.

The reconstruction retains the evidence for classification decisions and material relationships. Use the subject/gap inventory to seek the smallest sufficient evidence for each relevant gap within scope; report search limits rather than claim exhaustive absence. Complete all independently supportable reconstruction before consolidating material questions. Supported inferences retain their evidence and explicit `Inferred` status; unsupported conclusions remain `Unknown`, not invented content. Develop proposed content without writing or accepting normal Project Knowledge; candidate-document mutation belongs to reconciliation.

When implementation-origin vocabulary has established stakeholder use, distinguish evidence for the term itself, its agreed domain meaning and intended behavior, and its technical representation. Shared naming or code alone does not establish an intended lifecycle. Preserve supported stakeholder meanings and keep unsupported meanings or obligations Inferred or Unknown.

For a hybrid solution, reconstruct the material distinction among the existing agent host that executes adaptive behavior, Skills that guide it, deterministic tools or bridges, and integration components. Recover evidenced responsibility assignments, interfaces, dependencies, allocation rationale, and failure or authority boundaries without treating a Skill as an independent runtime or inferring intended ownership solely from repository layout.

#### Relevant Rules

- core.*

### Phase — Resolve Material Uncertainty

#### Goal

Resolve or make visible uncertainty that affects durable knowledge.

#### Required Outcome

Ambiguities that materially affect durable knowledge are resolved from authoritative evidence, clarified with the user, or explicitly recorded as Unknown. Retaining, renaming, or sharing a term does not resolve uncertainty about its domain meaning, intended lifecycle, or obligations. Inferred or Unknown knowledge is not materially relied upon without review or clarification.

Track unresolved questions, evidence, and the work each answer blocks. Continue independent evidence collection and reconstruction within scope instead of interrupting at the first question. Do not assume an unanswered owner decision or extend dependent inferences, edits, or next-level questions; marking a speculative extension `Inferred` or `Unknown` does not permit it. Preserve the unresolved source content and identify dependent reconstruction as pending.

Once no further independent work remains, present the currently answerable questions as a consolidated list, with evidence, viable alternatives and effects, affected subjects, and blocked work. If an unresolved scope or authority choice blocks all work, ask the current questions at that point. Wait for actual replies before dependent work; silence, elapsed time, or a suggested default is not an answer. Partial replies release only work whose prerequisites are now settled. Resolve newly exposed dependent questions in a later round after their prerequisites are answered.

### Phase — Review Reconstructed Knowledge

#### Goal

Confirm the reconstruction is coherent and usable.

#### Required Outcome

Reconstructed knowledge is internally consistent, supported by evidence, and explicit about classification decisions, material relationships, and unresolved uncertainty. The handoff includes the subject/gap inventory, evidence-supported proposed content, supported inference, unknowns, completed independent work, pending questions with their answer status, and blocked dependencies. If it creates or changes normal Project Knowledge, it supplies a non-mutating proposed delta for the caller to route to `reconcile-project-change`; reconstruction does not invoke that workflow, write normal Project Knowledge, or accept that knowledge. Carry the existing question list into reconciliation rather than restarting unanswered questions. Unresolved portions prevent a claim of complete reconstruction or accepted knowledge; completed independent portions can still be shown.

## Required Outcomes

- The selected repository area has evidence-based durable knowledge suitable for future human and agent work.
- Important inference and unresolved uncertainty remain visible.
- Equivalent existing content and genuine gaps are distinguished against the active representation; independent reconstruction precedes consolidated questions, and dependent work waits for actual answers.
