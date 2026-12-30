# Change Lifecycle and Reconciliation

## Intent

Scaffold must establish an acceptance-first lifecycle for meaningful changes and ensure Project Knowledge candidates are independently reconciled before a clean review automatically accepts them as project truth.

Interaction context:

- The owner can request a proposal, prepare agreed work and obtain independent knowledge acceptance before implementation.
- A proposed Project Knowledge delta is reconciled against its accepted Git baseline through distinct writer/reviewer iterations, with consolidated user clarification after independent work is completed and dependent work is held for actual answers.

## Actors and Goals

- **Project owner**: choose among viable changes and resolve conflicts or material ambiguities when authoritative evidence cannot do so.
- **Developer or coding agent**: define and route meaningful changes through the appropriate downstream work.
- **Fresh writer and reviewer subagents**: update and independently inspect candidate Project Knowledge without either role accepting it.

## Requirements

<a id="accepted-change-lifecycle"></a>

### Accepted-change lifecycle

The Harness must support a lifecycle in which a meaningful change is defined and reviewed for acceptance before dependent implementation. Projects can choose methods that meet these outcomes. Authorized issue filing and preparation can precede knowledge acceptance. Neither establishes it.

Already accepted behavior and design may supply the basis for implementation of a sufficiently specified feature or a bounded restoration of implementation conformance. Review must establish that this accepted baseline covers the selected behavior, design and scope and that no material new meaning is introduced; it must not infer new acceptance from code or tests. A goal or requirement alone is insufficient when material design decisions remain unsettled. A new requirement or knowledge document is not required solely to restate unchanged accepted intent. Any conflicting expectation or material durable change follows independent knowledge reconciliation before dependent implementation.

Relationships:

- Satisfied-by: [Accepted-change lifecycle management](../solution/change-lifecycle-and-methods.md#accepted-change-lifecycle-management).
- Satisfied-by: [Method-flexible work guidance](../solution/change-lifecycle-and-methods.md#method-flexible-work-guidance).
- Related-to: [Initial product scope boundaries](../governance/product-operating-boundaries.md#initial-product-scope-boundaries).

<a id="independent-proposals-for-ambiguous-changes"></a>

### Independent proposals for ambiguous changes

When a feature, architecture change, repair involving new intent or other change needs definition, the owner must receive independent perspectives by default through one conversation. The owner may request a single agent. The comparison must explain meaningful trade-offs and recommend a direction while leaving material choices to the owner.

The proposal must identify evidence, scope, affected behavior and design, knowledge impact, observable acceptance conditions and remaining decisions. Reuse settled choices and recheck only affected conclusions. A proposal request alone must leave project files, issues and branches unchanged.

Satisfied-by: [Accepted-change lifecycle management](../solution/change-lifecycle-and-methods.md#accepted-change-lifecycle-management).

<a id="tdd-by-default-with-local-policy-ownership"></a>

### TDD by default with local policy ownership

The starter Harness must require test-driven development for additions or changes to software behavior and defect fixes without a separate user opt-in. Initialization must retain that supplied baseline unless explicit project guidance or user direction establishes a deliberate local alternative. Projects must remain able to revise or retire the local policy. Existing tests or a test framework alone do not establish an alternative policy.

The default must require observing relevant tests fail for the intended missing behavior before changing production code, followed by passing tests and safe refactoring. Verification remains proportionate to the changed behavior; purely documentary, formatting, or equivalent mechanical changes must not require artificial failing tests. Unavailable test prerequisites must remain visible rather than being treated as completed TDD or silently authorizing implementation before tests.

Relationships:

- Related-to: [Accepted-change lifecycle](#accepted-change-lifecycle).
- Related-to: [Project-local Project Rule collection](knowledge-authority-and-customization.md#project-local-project-rule-collection).
- Satisfied-by: [Method-flexible work guidance](../solution/change-lifecycle-and-methods.md#method-flexible-work-guidance).

<a id="independently-reconciled-project-knowledge"></a>

### Independently reconciled Project Knowledge

The Harness must support Git-backed, iterative reconciliation of a Project Knowledge change. A fresh writer execution may update candidate knowledge, and a distinct fresh reviewer execution must inspect the resulting repository state before reconciliation can complete. Review must check fidelity to the confirmed decisions and consistency with applicable knowledge. A preference for another design cannot overturn a settled choice. When authoritative evidence cannot resolve a conflict or material ambiguity, the Harness must collect the needed user decisions and complete all remaining independent analysis, candidate updates, and review within the requested scope before presenting a consolidated question list. Each question must identify the evidence, viable selectable alternatives and effects, affected candidate knowledge, and work blocked by its answer. An unanswered question must not be treated as an assumed answer or used to extend dependent reasoning, edits, or follow-up questions. When no independent work remains, clarification is due; the Harness must not indefinitely postpone it. Candidate knowledge becomes accepted automatically after a clean independent review.

This applies to [confirmed foundational Project Context](scaffold-product.md#confirmed-foundational-project-context) and durable knowledge changes during project migration. Report infrastructure, human decisions, Git baseline, independent review and acceptance separately. A missing baseline holds the knowledge change without an automatic initial commit.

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

- review establishes acceptance before dependent implementation. An applicable confirmed proposal proceeds without repeating design.
- when unambiguous accepted behavior and design already cover a specified feature implementation or restoration-only repair, its accepted sources and checked scope supply that basis without manufacturing a knowledge delta; and
- a disputed expectation, unsettled material design choice or material knowledge change cannot use baseline reuse as a bypass for independent reconciliation.

<a id="the-owner-resolves-shared-questions-once"></a>

### The owner resolves shared questions once

For:

- [Independent proposals for ambiguous changes](#independent-proposals-for-ambiguous-changes)

Given:

- a feature, architecture change or repair involving new intent needs definition, independent work is available and the owner has left the number of agents unspecified.

When:

- the owner requests a proposal and answers only some of the questions raised.

Then:

- independent proposals inform one conversation. After checking available evidence, the agent presents each unresolved material choice once, grouped with other choices whose prerequisites are settled.
- every proposal reflects confirmed answers, including answers to questions it did not raise. Unanswered choices and their consequences remain pending.
- the owner receives a recommendation with the relevant alternatives and trade-offs. Agreement is reported without inventing differences or treating consensus as approval. The proposal traces its scope, design, knowledge impact and observable acceptance conditions to the evidence and actual answers. Definition makes no changes to project files, branches or the tracker.

<a id="proposal-coverage-is-explicit"></a>

### Proposal coverage is explicit

For:

- [Independent proposals for ambiguous changes](#independent-proposals-for-ambiguous-changes)

Given:

- the owner requests one agent or independent work is unavailable or incomplete.

When:

- the agent defines an ambiguous change.

Then:

- a request for one agent is honored. If independent work falls short, the agent discloses missing contributions and continues supported work without claiming additional independent perspectives.

<a id="new-adoption-receives-the-tdd-baseline"></a>

### New adoption receives the TDD baseline

For:

- [TDD by default with local policy ownership](#tdd-by-default-with-local-policy-ownership)

Given:

- a project adopts the starter Harness without an established alternative testing policy.

When:

- guidance is materialized and the agent-run initialization workflow establishes the Rule baseline.

Then:

- an active local TDD policy is present and retained without asking the user to opt in; and
- supplying the policy does not claim that tests have run or that a testing framework has been installed.

<a id="behavior-changes-follow-the-test-first-default"></a>

### Behavior changes follow the test-first default

For:

- [TDD by default with local policy ownership](#tdd-by-default-with-local-policy-ownership)

Given:

- the default TDD policy applies to an accepted software behavior change or defect fix.

When:

- the agent implements the change.

Then:

- relevant tests demonstrate the intended missing behavior before production code changes, then pass after implementation;
- test scope remains proportionate, including real affected interactions where their verification is required;
- unavailable test prerequisites are reported without a false completion claim or an implicit switch to tests after implementation; and
- changes outside the policy's behavior scope do not acquire artificial failing tests merely to imitate TDD.

<a id="explicit-local-testing-policy-remains-owned-by-the-project"></a>

### Explicit local testing policy remains owned by the project

For:

- [TDD by default with local policy ownership](#tdd-by-default-with-local-policy-ownership)

Given:

- project guidance or user direction establishes a deliberate scoped alternative to the starter TDD policy.

When:

- initialization or later Rule evolution resolves the applicable policy.

Then:

- explicit project choices are preserved or deliberately reconciled rather than overwritten by the starter bundle;
- actual policy conflicts remain visible until resolved; and
- ordinary test files or framework dependencies alone are not interpreted as a decision to replace the default.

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

Given:

- a maintainer has confirmed initial context or approved a semantic migration.

When:

- the agent identifies a durable change but cannot establish the accepted Git baseline.

Then:

- the proposal stays pending without knowledge edits or an automatic commit. The result distinguishes completed setup and human decisions from the missing baseline and outstanding review and acceptance.
