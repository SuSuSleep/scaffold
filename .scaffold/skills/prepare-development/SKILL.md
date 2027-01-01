---
name: prepare-development
description: Prepare a confirmed feature or repair for issue-based development. Plan the work, create or reuse issues, publish accepted knowledge on a remote feature branch and record the baseline. Also supports read-only readiness checks.
---

# Prepare Development

Keep the main agent that facilitated the proposal as preparation owner. Carry forward the user's decisions, rationale, scope, exclusions, acceptance criteria, sources, questions and permissions. On a host handoff recover that same brief and prior effects. On interruption inspect existing issues, worktrees, commits, refs and in-flight operations before repeating only a verified omission. Keep independent knowledge roles intact. A readiness check or plan preview is read-only. Stop at the requested outcome without implementation, queueing or dispatch.

## Skills used across preparation

### Required Skills

- `assess-issue` first for definition and readiness, reusing current evidence.
- `create-issue` for requested drafts, filing, reuse, relationships and authorized body updates, including the final baseline.
- `reconcile-project-change` for a sufficiently defined and authorized durable delta. Preserve its fresh writer and distinct read-only reviewer for every iteration.

### Suggested Skills

You may use `collect-context` for missing project evidence, `analyze-change-impact` for changed interactions and `analyze-knowledge-impact` for affected design, obligations and checks.

## Phase — Confirm scope and plan

1. Check the [Feature](../assess-issue/references/feature.md) or [Bug](../assess-issue/references/bug.md) standard against the current sources. Preserve the confirmed criteria. Return only material gaps to the host for proposal decisions or diagnosis. Never reopen a settled choice for a hypothetical case or preferred implementation. A reportable issue can exist while design is pending.
2. Before preview or human confirmation, apply [decomposition and confirmation](references/decomposition.md) even for a single issue. In this phase locate sources and revisions (L1), separate shared and local responsibilities (L2), check the selected design, contracts, evidence and owners (L3), and determine the knowledge delta, existing coverage and verification obligations (L4). Build the Verification Plan for the affected scope. Reuse applicable design and prior analysis by version and explain any differences.
   For pure investigation obtain the named owner's checkable conclusion, evidence, accessible source and version, limits and dependent work. Keep unanswered dependencies pending.
3. Show the plan with the expected result for each required case. Include decisions, limits, gaps, their effects and independent work. Withhold readiness only where support is missing. **For a preview stop here.** Leave issues, knowledge, Git and scheduling untouched. For a read-only readiness check also inspect existing issues, refs, files, dependencies and body evidence against the later phases. Report missing effects without performing them.
4. For preparation confirm scope, responsibilities, dependencies and plan with the maintainer. Reuse valid answers. Establish **Ready for Implementation** for the confirmed scope before preparing its delivery. When the actual Git revision becomes available, revisit only missing or invalidated analysis and the conclusions that depend on it.

## Phase — Establish issue identity

Every issue implementation requires formal preparation, including existing and queued repairs. Reuse verified steps while they remain applicable. Reporting, diagnosis and pure investigation may proceed earlier.

Use `create-issue` to match existing work first. Check authority separately for creation, Body edits, Comments, relationships, branches, knowledge edits, commits and publication. Create only missing authorized issues, parent before direct children, and verify actual identities and relationships. Retain the confirmed scope, criteria, responsibilities, dependencies, decisions and Verification Plan. Omit unpublished baselines. Stop after a filing-only request. For formal preparation confirm issue identities before creating their branch.

## Phase — Establish and publish the accepted basis

1. Follow [remote branch preparation](references/remote-branch.md). Establish an isolated workspace from the verified target or resume the confirmed branch. Use one remote feature branch for a standalone issue or an entire parent family.
2. Compare the confirmed plan with the actual Git baseline. Revisit only missing or invalidated analysis and dependent conclusions, including design, contracts, evidence and ownership (L3), durable changes, accepted coverage and verification obligations (L4). Reuse applicable accepted behavior and design without nominal edits.
3. For each material delta give `reconcile-project-change` the decisions, rationale, exclusions, evidence, affected knowledge and relationships, verification boundaries, pending choices and Git baseline in that workspace. Resolve concrete conflicts through the owner. Preserve the independent acceptance result and compare the actual diff to the accepted candidate. Leave affected work pending without acceptance.
4. Commit only accepted knowledge changes within authority. Verify committed contents against the accepted candidate, including any hook changes. Reuse an applicable accepted revision when nothing changed. Publish and verify the remote branch under the separate preparation authority. Record the full knowledge commit even when a later branch tip is available.

## Phase — Return the handoff

Follow [Knowledge Baseline and readiness](references/knowledge-baseline.md) for independent retrieval, issue and plan updates via `create-issue`, revisions and remote readback. For each scope return issue identity, branch, target, K and source links, available revision, dependency results, plan locator, revision and any required snapshot, obligations, completed effects and readiness. Give any gap, owner and earliest resume point. Keep unrelated work available.
