---
name: implement-change
description: Implement and verify work covered by newly or previously accepted Project Knowledge, including specified features and bounded restorations. Use after preparation establishes the accepted behavior/design basis and scope; new or conflicting intent and material knowledge changes need definition or reconciliation first.
---

# Implement Change

## Goal

Bring the implementation into compliance with an accepted change while preserving knowledge consistency.

## Entry Conditions

- Implementation is authorized for the requested scope. Check that the accepted sources are available and applicable in the working revision.
- For **every issue implementation**, including a repair restoring accepted behavior, verify [formal preparation](../prepare-development/references/knowledge-baseline.md) before starting. Check the actual remote branch and target, retrievable K, issue readback and applicable Verification Plan against the assignment, including its revision, contents, owners and prerequisites. Return missing or stale preparation to the main agent. Apply this check on public entry and reuse alike. A direct request, even with an issue as background, uses a Task Brief with equivalent design and verification checks and needs no issue or remote preparation branch.
- An accepted behavior/design basis and justified implementation scope exist: either `reconcile-project-change` has accepted an implementation-affecting delta, or an applicability review establishes that existing accepted Project Knowledge unambiguously covers the intended work, including an already specified feature or bounded restoration of implementation conformance.
- For existing-baseline work, retain the accepted source locators and Git baseline, task-specific evidence, selected scope, knowledge-impact disposition, and verification boundaries. A repair supplies diagnostic evidence; a specified feature supplies scenario, collaboration and design evidence. Reusing existing acceptance does not accept new intent; code, tests, issue labels, and confidence are not substitutes for accepted sources. A goal or requirement alone is insufficient when material design remains undecided. Do not manufacture a nominal knowledge delta to satisfy this entry condition.
- New or disputed expectations, material design changes, and important new durable reasoning require independent reconciliation before dependent implementation. If the existing basis does not actually cover the scope, return that discrepancy to the host instead of assuming acceptance.

These conditions apply to standalone entry, declared reuse and host handoffs. When called by a feature or repair Worker, stay in that Worker's session and workspace. Return the evidence to the calling phase for task judgment and any formal reporting in the same session. Do not start an implementation subagent or publish an acceptance report from this method.

For human-facing development results follow the [conversation format](../report-acceptance-results/references/contract.md#present-the-result) for each reported outcome. Preserve required handoff evidence.

Standalone technical work returns through the original channel, even with an issue link. Keep the tested revision, originals, limits, progress and responsible owner there. Resume from that handoff and workspace after interruption. Recheck counterevidence there without creating an issue or requiring platform readback.

Own technical verification in this session. Include the caller's feature criteria, repair trigger and controls, or integrated parent checks as applicable. Reuse evidence valid for the same commit, scope and environment. Fill missing or invalidated checks once. Return the results for the Worker's task judgment and formal reporting.

## Phases

### Phase — Establish Context

#### Goal

Establish the request, constraints, and relevant project context.

#### Required Outcome

Recover the original assignment, applicable corrections, accepted sources and decisions, permissions, scope, plan, working revision and unfinished work. Distinguish the plan version from the knowledge revision and the commit under test. For a small direct repair a short Task Brief can link the diagnosis and record the original trigger, expected recovery, neighboring regressions and pending checks.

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

#### Required Skills

- `lint-code` to plan checks for affected code.

#### Suggested Skills

- collect-context

### Phase — Determine Impact

#### Goal

Determine the change's effects on behavior, interfaces, tests, and durable knowledge.

#### Required Outcome

Before selecting tests, [trace coverage](references/coverage.md) against this checkout. Read the full applicable guidance and [check each required case](references/coverage.md#check-each-case-before-implementation). Reuse the caller's mapping where current. Compare the assigned plan with all required observations, including interactions, regressions, constraints and consequential effects. Identify applicable sources, missing checks, implementation areas and any durable knowledge impact.

Complete the local low-level design in the Task Brief. Map responsibilities to modules and files, public entry points, allowed dependencies and protected internals. Settle execution order, data ownership, state changes and function contracts where correctness depends on them. Leave reversible private choices with the Worker. Return conflicts with shared decisions to the main agent with their effects and hold only dependent work.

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

Specify inputs, setup, assertions, forbidden effects, failure injection, cleanup, environment, tools, permissions, commands and evidence capture as applicable. Before production edits, [recheck each case](references/coverage.md#check-each-case-before-implementation) against the actual tests or other checks. Fill local gaps and hold steps with missing prerequisites.

Follow the resolved method policy. When TDD applies, read and apply `implement-with-tdd` before modifying affected production code. Observe the intended failing unit and integration checks, implement the passing change, and refactor with passing checks. Keep the failure causes and edit sequence. Repair setup errors and retry before counting a behavior failure.

Affected failure paths follow the established handling responsibilities and caller-visible expectations, including any applicable retry, recovery, or partial-completion behavior. Discoveries that materially change accepted expectations return through reconciliation before dependent handling is implemented.

Use `lint-code` in its repair stage for affected code with resolved selections. Inspect automatic fixes, repair remaining lint diagnostics within scope, and preserve accepted behavior without weakening the selected rules. Reassess languages and selections when implementation adds files or crosses package boundaries.

Complete foreseeable mechanical knowledge synchronization, including affected evidence and links, before the final self-check and commit. Self-check the intended changes after repairs. When checks pass, commit within authority and compare actual contents with the workspace, including hooks and generated files. When the existing commit already contains the candidate and sufficient tests, including an integrated parent, verify it directly without edits or an empty commit. Without a commit return the base, differences, incomplete work and unverified scope. Do not claim PASS.

#### Relevant Knowledge

- Applicable active-Model constraints.

#### Relevant Rules

- coding.*
- security.*
- architecture.*
- verification.*

#### Required Skills

- `implement-with-tdd` when TDD applies under the resolved policy or user direction.
- `lint-code` for repair of affected code with resolved selections.

### Phase — Verify Result

#### Goal

Demonstrate that the completed change satisfies its accepted expectations without unacceptable regression risk.

#### Required Outcome

Apply `verify-change` to the actual commit. Supply the obligation trace, plan, local design, exclusions and actual change. For software behavior require unit and integration success plus applicable regression, lint and task checks. For documentary or mechanical work run applicable checks. Require valid passing evidence for every necessary check. Reverify any changed target including docs. Keep later requests separate from evidence invalidating the current result.

Self-check, commit and reverify repairs. Repeated failure without progress yields FAIL, missing prerequisites BLOCKED. Return gaps and discoveries.

Map material outcomes to evidence or limits, including caller-visible failures, downstream execution and side effects. Use `lint-code` for non-mutating final verification of each affected scope. Report sources, coverage and gaps.

#### Relevant Knowledge

- Applicable active-Model constraints.

#### Relevant Rules

- verification.*
- security.*
- coding.*

#### Required Skills

- `lint-code` for non-mutating verification of affected code.
- `verify-change` for the technical checks on the actual commit.

### Phase — Reconcile Knowledge

#### Goal

Ensure durable project knowledge reflects discoveries made while realizing and verifying the change.

#### Required Outcome

Check for remaining synchronization. Route material discoveries through `reconcile-project-change` before relying on them. Revisit the earliest affected decision.

Any change to delivery contents or SHA invalidates the prior result for that target. For late edits, even documentation, return to Realize Change for self-check and authorized commit. Verify the actual replacement commit in Verify Result. Return fresh evidence for the caller's judgment and applicable reporting in this session. Keep earlier results tied to their original SHAs. An unrelated record outside the target or a lost receipt alone requires no technical rerun. Recover uncertain effects before retrying.

#### Relevant Knowledge

- Any active-Model knowledge affected by a durable discovery.

#### Relevant Rules

- documentation.*

## Required Outcomes

- Deliver the accepted change with current knowledge and verification.
