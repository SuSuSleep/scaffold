# Change Lifecycle and Reconciliation

## Intent

Scaffold must establish an acceptance-first lifecycle for meaningful changes and ensure Project Knowledge candidates are independently reconciled before a clean review automatically accepts them as project truth.

Maintainers need to judge shared decisions and verification feasibility during planning. Success means less total review time across proposal, plan, code and testing, fewer existing design gaps or missing checks first discovered after production edits, and less rework from conflicting interpretations. Compare like tasks and track time, token use, incomplete work and false passes alongside those outcomes. These measures have no fixed threshold for accepting a change.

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

When an issue defines the assignment, implementation requires [formal preparation](task-specific-change-workflows.md#require-preparation-for-every-issue-implementation), including work that reuses an accepted design. A direct request may cite an issue as background without taking on the issue itself.

Relationships:

- Satisfied-by: [Accepted-change lifecycle management](../solution/change-lifecycle-and-methods.md#accepted-change-lifecycle-management).
- Satisfied-by: [Method-flexible work guidance](../solution/change-lifecycle-and-methods.md#method-flexible-work-guidance).
- Related-to: [Initial product scope boundaries](../governance/product-operating-boundaries.md#initial-product-scope-boundaries).

<a id="independent-proposals-for-ambiguous-changes"></a>

### Independent proposals for ambiguous changes

When a feature, architecture change, repair involving new intent or other change needs definition, the owner must receive independent perspectives by default through one conversation. The owner may request a single agent. The comparison must explain meaningful trade-offs and recommend a direction while leaving material choices to the owner.

The proposal must identify evidence, scope, affected behavior and design, knowledge impact, observable acceptance conditions and remaining decisions. Reuse settled choices and recheck only affected conclusions. A proposal request alone must leave project files, issues and branches unchanged.

Satisfied-by: [Accepted-change lifecycle management](../solution/change-lifecycle-and-methods.md#accepted-change-lifecycle-management).

<a id="settle-shared-design-before-assigning-work"></a>

### Settle shared design before assigning work

Once the maintainer chooses an approach, explain its rationale, exclusions, affected callers and data, and the shared LLD needed to implement it consistently. Identify who owns each behavior, the guarantees across boundaries, and how failure and recovery affect callers. Reuse applicable decisions with their source, version and any differences. Make the shared design and acceptance scenarios available before dispatch.

Resolve material questions from accepted sources first. When confirming the proposal or plan, give the maintainer the remaining options, recommendation, consequences and work that must wait. This includes choices affecting promised behavior, acceptance, shared interfaces, compatibility, recovery or division of work. Reuse valid decisions without another sign-off. Leave reversible local choices to the Worker, who completes local design before editing the affected production code. A conflict with a current commitment holds dependent work for resolution and any required [independent reconciliation](#independently-reconciled-project-knowledge).

<a id="demonstrate-compliance-with-module-boundaries"></a>

### Demonstrate compliance with module boundaries

Show where each new or changed responsibility belongs in the project and which public entry points, dependencies and protected internals that choice entails. Demonstrate compliance with the project's boundaries using required checks and verifiable evidence for what tools cannot cover. Report limitations. File counts and directory depth cannot establish conformance.

<a id="account-for-every-affected-obligation"></a>

### Account for every affected obligation

Determine required coverage from confirmed intent, repair evidence and impact, then check it against the actual change. Include affected callers, downstream effects, compatibility, interactions across work items, invariants and applicable Rules. Trace every obligation through the [Verification Plan](task-specific-change-workflows.md#make-verification-reviewable-before-implementation) to all required observations. An accepted equivalent expectation can establish what to verify. Implementation and passing tests alone cannot.

Hold only work that depends on a missing, obsolete, ambiguous or inadequate basis, check or result. Explain exclusions and reassess them when scope changes. Preserve failures and the original criteria. Success requires valid evidence for every necessary check on the actual delivery version. Neither a coverage percentage nor the number of linked records establishes that result.

<a id="tdd-by-default-with-local-policy-ownership"></a>

### TDD by default with local policy ownership

The starter Harness must require test-driven development for additions or changes to software behavior and defect fixes without a separate user opt-in. Initialization must retain that supplied baseline unless explicit project guidance or user direction establishes a deliberate local alternative. Projects must remain able to revise or retire the local policy. Existing tests or a test framework alone do not establish an alternative policy.

The default must require observing relevant unit and integration tests fail for the intended missing behavior before changing production code, followed by passing tests and safe refactoring. Verification remains proportionate to the changed behavior; purely documentary, formatting, or equivalent mechanical changes must not require artificial failing tests. Unavailable test prerequisites must remain visible rather than being treated as completed TDD or silently authorizing implementation before tests.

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

- the agent implements the change, including a case where the integration environment first needs repair.

Then:

- unit and integration tests fail for the intended behavior before production edits and pass afterward. A setup failure requires resolving the environment and observing the intended failure before proceeding.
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

<a id="a-selected-option-leaves-private-choices-to-the-worker"></a>

### A selected option leaves private choices to the Worker

For:

- [Settle shared design before assigning work](#settle-shared-design-before-assigning-work)

Given:

- two viable approaches and a reversible private naming choice.

When:

- the maintainer selects one approach.

Then:

- Only the selected approach receives a detailed design. Responsibility, shared contracts and exclusions are clear. The Worker chooses the private name without a further approval.

<a id="a-caller-visible-retry-decision-reaches-the-owner-once"></a>

### A caller-visible retry decision reaches the owner once

For:

- [Settle shared design before assigning work](#settle-shared-design-before-assigning-work)

Given:

- returning no value and throwing an error would trigger different retries and no accepted source resolves the choice.

When:

- the agent traces both outcomes and the maintainer decides.

Then:

- The maintainer sees affected callers, possible duplicate effects and what must wait. The resulting function contract records the decision. Preparation reuses it without asking again.

<a id="a-forbidden-dependency-is-visible-with-or-without-automation"></a>

### A forbidden dependency is visible with or without automation

For:

- [Demonstrate compliance with module boundaries](#demonstrate-compliance-with-module-boundaries)

Given:

- an API must use a service to reach storage.

When:

- a change adds direct storage access in one project with a mandatory architecture check and another without one.

Then:

- Both results identify the prohibited dependency and its location. The first includes the check result. The second shows the actual dependency path. Neither reports compliance.

<a id="every-required-observation-counts"></a>

### Every required observation counts

For:

- [Account for every affected obligation](#account-for-every-affected-obligation)

Given:

- a criterion needs two checks and the plan covers only one.

When:

- the omission is discovered and the missing check is later skipped, blocked by an unavailable environment or run with a contrary result.

Then:

- The plan is completed or dependent work held. The respective outcomes are NOT TESTED, BLOCKED and FAIL. None permits an overall PASS even if the first check passes.

<a id="a-downstream-change-brings-an-old-gap-into-scope"></a>

### A downstream change brings an old gap into scope

For:

- [Account for every affected obligation](#account-for-every-affected-obligation)

Given:

- a project uses custom knowledge terms and locators. A documented coverage gap lies outside the proposed work.

When:

- the actual change adds a downstream dependency on that contract.

Then:

- The agent traces the dependency using the local terms and sources, brings the gap into scope and holds only affected work. No default document sections are required.

<a id="an-accepted-expectation-can-supply-a-missing-item"></a>

### An accepted expectation can supply a missing item

For:

- [Account for every affected obligation](#account-for-every-affected-obligation)

Given:

- an accepted criterion has no separate Verification Item.

When:

- the agent finds an accepted equivalent expectation in one case and only passing tests with an unclear interaction boundary in another.

Then:

- The first plan cites the source, revision, criterion and required checks, preserving K. The second identifies the missing expectation and returns dependent work to definition and knowledge acceptance. Independent work continues.
