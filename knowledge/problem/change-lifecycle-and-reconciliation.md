# Change Lifecycle and Reconciliation

## Intent

Scaffold must establish an acceptance-first lifecycle for meaningful changes and ensure Project Knowledge candidates are independently reconciled before a clean review automatically accepts them as project truth.

Interaction context:

- A meaningful change is defined, reviewed for acceptance, and routed to downstream work.
- A proposed Project Knowledge delta is reconciled against its accepted Git baseline through distinct writer/reviewer iterations, with consolidated user clarification after independent work is completed and dependent work is held for actual answers.

## Actors and Goals

- **Project owner**: resolve a reviewer-reported conflict or material ambiguity when authoritative evidence cannot do so.
- **Developer or coding agent**: define and route meaningful changes through the appropriate downstream work.
- **Fresh writer and reviewer subagents**: update and independently inspect candidate Project Knowledge without either role accepting it.

## Requirements

<a id="accepted-change-lifecycle"></a>

### Accepted-change lifecycle

The Harness must support a lifecycle in which a meaningful change is defined and reviewed for acceptance before downstream work, while allowing project-specific methods to satisfy the lifecycle outcomes.

Relationships:

- Satisfied-by: [Accepted-change lifecycle management](../solution/change-lifecycle-and-methods.md#accepted-change-lifecycle-management).
- Satisfied-by: [Method-flexible work guidance](../solution/change-lifecycle-and-methods.md#method-flexible-work-guidance).
- Related-to: [Initial product scope boundaries](../governance/product-operating-boundaries.md#initial-product-scope-boundaries).

<a id="independently-reconciled-project-knowledge"></a>

### Independently reconciled Project Knowledge

The Harness must support Git-backed, iterative reconciliation of a Project Knowledge change. A fresh writer execution may update candidate knowledge, and a distinct fresh reviewer execution must inspect the resulting repository state before reconciliation can complete. When authoritative evidence cannot resolve a conflict or material ambiguity, the Harness must collect the needed user decisions and complete all remaining independent analysis, candidate updates, and review within the requested scope before presenting a consolidated question list. Each question must identify the evidence, viable selectable alternatives and effects, affected candidate knowledge, and work blocked by its answer. An unanswered question must not be treated as an assumed answer or used to extend dependent reasoning, edits, or follow-up questions. When no independent work remains, clarification is due; the Harness must not indefinitely postpone it. Candidate knowledge becomes accepted automatically after a clean independent review.

Relationships:

- Satisfied-by: [Project Knowledge reconciliation](../solution/change-lifecycle-and-methods.md#project-knowledge-reconciliation).
- Related-to: [Durable knowledge update threshold](../governance/product-operating-boundaries.md#durable-knowledge-update-threshold).
- Related-to: [Git-backed candidate-state boundary](../governance/product-operating-boundaries.md#git-backed-candidate-state-boundary).

## Acceptance Criteria

<a id="accepted-changes-are-reviewed-before-downstream-work"></a>

### Accepted changes are reviewed before downstream work

For:

- [Accepted-change lifecycle](#accepted-change-lifecycle)

Given:

- a meaningful change has been sufficiently defined.

When:

- the change enters the lifecycle.

Then:

- review establishes acceptance before its selected downstream Workflow begins.

<a id="project-knowledge-is-independently-reconciled"></a>

### Project Knowledge is independently reconciled

For:

- [Independently reconciled Project Knowledge](#independently-reconciled-project-knowledge)

Given:

- a proposed Project Knowledge delta and a Git baseline representing accepted Project Knowledge.

When:

- reconciliation runs one or more writer/reviewer iterations.

Then:

- each writer and reviewer uses a distinct fresh subagent context;
- the reviewer inspects the candidate knowledge diff and current repository state without modifying reviewed Project Knowledge;
- unresolved findings remain non-accepted; the agent completes independent work and collects all independently assessable findings before presenting currently answerable user decisions together with evidence, viable selectable alternatives and effects, affected candidate knowledge, and blocked work;
- unanswered prerequisites block dependent reasoning, edits, and follow-up questions without blocking unrelated work; the agent preserves the unresolved baseline content or explicit candidate uncertainty instead of inventing an answer;
- a user clarification refreshes context and repeats the loop with fresh writer and reviewer contexts; partial answers release only the portions whose prerequisites are now settled, while silence, elapsed time, or a suggested default does not supply an answer;
- a clean review automatically accepts the candidate; and
- completion shows the changed Project Knowledge records and a concise semantic delta.
