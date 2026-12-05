---
name: implement-change
description: Implement and verify a change whose Project Knowledge has been accepted through reconcile-project-change. Use to realize an accepted change and keep resulting durable knowledge current; unresolved intent or an unaccepted proposal needs definition or reconciliation first.
---

# Implement Change

## Goal

Bring the implementation into compliance with an accepted change while preserving knowledge consistency.

## Entry Conditions

- `reconcile-project-change` has produced `ACCEPTED` Project Knowledge for an implementation-affecting change.

## Phases

### Phase — Establish Context

#### Goal

Establish the request, constraints, and relevant project context.

#### Required Outcome

The requested change, applicable rules, relevant durable knowledge, and affected scope are understood.

Resolve the applicable implementation-method policy before dependent production changes. The starter `verification.tdd` Rule requires test-first implementation for its applicable software changes without a separate user request; deliberate local policy changes and explicit user direction remain authoritative. Establish the required test boundaries, commands, and prerequisites before realization.

Identify the languages and package boundaries of affected code and resolve applicable local lint Rules. Establish the active sources (local preset defaults, initialized project sources, or user overrides), available tools, and check/fix commands using `lint-code` in its plan stage. A missing or unusable source blocks dependent lint work without blocking independent implementation; do not switch sources through runtime discovery or request a source choice for an already valid default.

#### Relevant Knowledge

- Applicable active-Model constraints.

#### Relevant Rules

- coding.*
- documentation.*
- security.*
- architecture.*
- verification.*

#### Suggested Skills

- collect-context
- lint-code

### Phase — Determine Impact

#### Goal

Determine the change's effects on behavior, interfaces, tests, and durable knowledge.

#### Required Outcome

Relevant obligations or other durable expectations, constraints, implementation areas, evidence boundaries, and durable knowledge updates are identified.

For affected software call chains, material failure outcomes, handling owners, propagation, downstream execution and side effects, and verification needs are identified before dependent implementation begins. Material unresolved contract or handling-policy questions are explicit; independent settled work may proceed. This outcome applies under TDD and any deliberately established local alternative.

#### Relevant Knowledge

- Applicable active-Model constraints.

#### Relevant Rules

- verification.*
- security.*
- coding.*

#### Suggested Skills

- analyze-change-impact

### Phase — Realize Change

#### Goal

Make the accepted change while preserving applicable constraints.

#### Required Outcome

The implementation satisfies the accepted change, applicable constraints are preserved, and required durable knowledge is kept current.

Follow the resolved method policy. When TDD applies, read and apply `implement-with-tdd` before modifying affected production code: observe the intended failing unit and integration checks, implement the passing change, and refactor with passing checks. Missing test prerequisites remain explicit rather than authorizing a silent switch to tests after implementation.

Affected failure paths follow the established handling responsibilities and caller-visible expectations, including any applicable retry, recovery, or partial-completion behavior. Discoveries that materially change accepted expectations return through reconciliation before dependent handling is implemented.

Use `lint-code` in its repair stage for affected code with resolved selections. Inspect automatic fixes, repair remaining lint diagnostics within scope, and preserve accepted behavior without weakening the selected rules. Reassess languages and selections when implementation adds files or crosses package boundaries.

#### Relevant Knowledge

- Applicable active-Model constraints.

#### Relevant Rules

- coding.*
- security.*
- architecture.*
- verification.*

#### Suggested Skills

- implement-with-tdd
- lint-code

### Phase — Verify Result

#### Goal

Demonstrate that the completed change satisfies its accepted expectations without unacceptable regression risk.

#### Required Outcome

Proportionate verification is complete and any remaining limits or risks are known.

Material outcomes identified during impact analysis are matched to verification evidence or explicit coverage limits. Verification checks error propagation and translation, downstream execution, and side effects as applicable; success-path evidence alone does not demonstrate failure handling.

Use `lint-code` in its verify stage for final non-mutating checks of all affected language scopes. Report selected sources, actual coverage and results; missing selections, unavailable tools, configuration failures, skipped files, or remaining violations must not be reported as lint success.

#### Relevant Knowledge

- Applicable active-Model constraints.

#### Relevant Rules

- verification.*
- security.*
- coding.*

#### Suggested Skills

- verify-change
- lint-code

### Phase — Reconcile Knowledge

#### Goal

Ensure durable project knowledge reflects discoveries made while realizing and verifying the change.

#### Required Outcome

Mechanical durable synchronization is completed where needed, with affected evidence and relationships kept current. A discovery that materially changes Project Knowledge semantics returns through `reconcile-project-change`; the implementation agent must not silently accept it.

#### Relevant Knowledge

- Any active-Model knowledge affected by a durable discovery.

#### Relevant Rules

- documentation.*

## Required Outcomes

- The accepted change is implemented.
- Required durable knowledge is current.
- Proportionate verification is complete.
