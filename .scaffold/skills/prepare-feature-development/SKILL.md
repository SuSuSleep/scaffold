---
name: prepare-feature-development
description: Prepare a feature, shared feature plan or child work item for development. Check accepted knowledge, available revisions, design decisions, dependencies and verification obligations. Use when the caller wants readiness or an accepted baseline without implementation.
---

# Prepare Feature Development

Return a usable basis for each deliverable and the precise boundary of any remaining work. Start from a request, Issue, discussion, previous preparation or verified artifact. Preserve the caller's authority and original delivery goal. Stop at handoff. A preparation-only request ends here. When called from parent development, return the shared basis and integration test needs to the calling feature Worker. This Workflow does not dispatch implementation, create branches, push, file issues or publish reports.

## Phase — Assess the feature definition

### Required Skills

- `assess-issue` first, to check the intended change and next supported step.
- `define-issue` when substantial definition gaps remain. Request only missing scenarios, collaboration or design decisions. Return with the updated brief. Keep filing separate.

### Suggested Skills

You may use `collect-context` to locate project evidence, `analyze-change-impact` for changed interactions and `analyze-knowledge-impact` for the affected obligations, design and verification. Honor any additional requirements in applicable Rules.

### Method and required outcome

Check prior findings against the [Feature standard](../define-issue/references/feature.md), source versions and current human decisions. Distinguish a requested capability from a defect. Return mismatched work with routing evidence. Preserve settled decisions, scope exclusions and unanswered questions. Check the actor, scenario, current interactions, selected approach and trade-offs, affected owners, side effects, failure handling, compatibility, transition and observable acceptance. Return material alternatives to the human before depending on a design.

Keep the confirmed acceptance criteria intact. Reopen a settled choice only when new evidence or a changed decision affects it. A hypothetical future use case or a preference for another implementation cannot hold preparation.

Use the subject and source map and the shared/local, read/change boundaries from definition when available. Fill gaps progressively. At L3 inspect applicable design, contracts, evidence and responsibilities. At L4 determine actual knowledge changes, accepted coverage and verification obligations. These are depths of inquiry, not forms or approval states.

| Scope | Examine | Return |
| --- | --- | --- |
| Standalone feature | Entire request, preserved behavior, compatibility and collaboration | Implementation slices, dependencies and evidence for each acceptance condition |
| Parent preparation or parent feature Worker | Human-confirmed shared design, contracts, migration, integration risks and acceptance across work items | Shared sources and decisions, per-child prerequisites, owners, usable versions and outstanding choices |
| Child Worker | Confirm parent identity, shared baseline, prerequisites and current decisions. Deepen only local design and affected tests | Local changes and checks or the precise shared conflict returned to the parent owner |

For a pure investigation in the confirmed plan, the Parent Worker obtains the named owner's checkable conclusion. Return the question, evidence, accessible source and version, limits and dependent work. Identify unanswered questions and hold only the affected scope. Route any durable change through the next phase.

A child cannot silently redefine the shared contract. Raise a newly discovered cross-issue impact immediately under the project Rule. If part of a shared design remains undecided, retain the resolved portions and indicate exactly which work depends on the answer.

## Phase — Establish the accepted change

### Required Skills

- `reconcile-project-change` when new or changed durable knowledge is needed, sufficiently defined and authorized. Preserve its separate fresh writer and fresh read-only reviewer on every iteration. Route questions and results back to this phase.

### Method and required outcome

1. For each slice identify accepted behavior **and** design, applicable source locators, Git baseline, scope and actual impact. Reuse sufficient accepted coverage without nominal edits. A report, goal, owner preference or earlier review of a different candidate cannot establish knowledge acceptance.
2. For a material delta hand over the scenarios, non-goals, classification and relationships, proposed changes and rationale, evidence, test boundaries, compatibility choices and pending decisions. Record the independent outcome. If authorization or acceptance is missing, state the gap and withhold affected implementation. Revisit invalidated prerequisites after return.
3. Distinguish accepted content from an obtainable revision. Check the exact commit and relevant files in the intended worktree or feature integration branch. For example, use `git rev-parse --verify HEAD`, verify the accepted commit is reachable with `git merge-base --is-ancestor` and inspect intervening changes to affected paths. Reachability alone cannot establish applicability. Identify local-only changes and pending integration. Do not assume a different worker can retrieve uncommitted work, or that an open prerequisite Issue blocks an already available contract.
4. Return each ready scope with its accepted sources and revision, actual available base, dependencies, preserved behavior, acceptance checks and remaining authority requirements. List blocked scopes with reason, owner and earliest point to revisit. If an accepted interface is only in the parent worktree, mark the dependent work as waiting for integration. Keep independent slices ready.

On re-entry recheck the affected assumptions and downstream conclusions only. A host-mediated return and a declared direct call must convey the same evidence. Leave a preparation-only request here, even when everything is ready.
