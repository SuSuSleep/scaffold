---
name: migrate-project
description: Adapt a project when an approved Scaffold candidate update requires deliberate migration beyond ordinary artifact replacement. Use for incompatible semantic or representation changes; candidate adoption choices and final update-review recording belong to adopt-harness-update.
---

# Migrate Project

## Goal

Safely adapt a project when an approved candidate update requires more than deliberate project-local artifact changes.

## Entry Conditions

- A Scaffold update requires deliberate project migration.

## Phases

### Phase — Establish Migration Context

#### Goal

Establish the versions, candidate differences, and affected project-local artifacts.

#### Required Outcome

The current project-local behavior, candidate differences, and all affected Knowledge Schema, Project Rules, workflows, and skills are identified. A legacy monolithic Project Rules file is treated as an explicit migration subject, not an active Rule collection.

#### Suggested Skills

- collect-context

### Phase — Define Model Migration Crosswalk

#### Goal

Make semantic correspondences and non-correspondences between a retiring and target Knowledge Model explicit before adapting project knowledge.

#### Required Outcome

When a Knowledge Model changes, propose a project-owned Model Migration Crosswalk for reconciliation during Realize Migration. Identify source and target Model identities for concept and relationship mappings. When represented fields require migration, it also identifies the source and target Schema identities that own those fields. Each entry records mapping kinds and cardinalities, ID and reference treatment, migration disposition, review decisions, and unresolved ambiguity. The Crosswalk does not activate both Models or authorize automatic semantic rewriting.

### Phase — Determine Migration Impact

#### Goal

Determine which project-owned artifacts and knowledge require deliberate adaptation.

#### Required Outcome

Project-local schemas, workflows, skills, and Rules are reviewed as active artifacts; candidate differences, Rule migration, necessary knowledge changes, and any Model Migration Crosswalk are identified.

#### Suggested Skills

- analyze-change-impact

### Phase — Realize Migration

#### Goal

Apply the necessary project-owned migration decisions safely.

#### Required Outcome

Identify the Git baseline representing accepted knowledge. Pass sufficiently defined, authorized Project Knowledge changes, including any durable Model Migration Crosswalk, to `reconcile-project-change` with source and target evidence. Require a fresh writer and distinct read-only reviewer. Only clean review accepts the candidate. A Schema or template change alone triggers no rewrite.

Keep unresolved decisions with the owner. Without a baseline retain the proposal and identify missing evidence. Never assume an empty baseline or automatically create an initial commit. Continue independent migration work.

### Phase — Verify Migration

#### Goal

Confirm the migrated project has the intended version and remains usable.

#### Required Outcome

Distinguish infrastructure changes, maintainer decisions, Git baseline, independent review and knowledge acceptance. Keep dependent migration pending on gaps. Return verified migration, target version and supported lifecycle facts to `adopt-harness-update`. Only that workflow records completion in the final guide state after the full review. Legacy metadata is historical only.

#### Suggested Skills

- verify-change

## Required Outcomes

- The project is deliberately adapted to the intended Scaffold version.

## Conditional Outcomes

- Create a specialized project migration workflow when the project has materially different migration needs.
