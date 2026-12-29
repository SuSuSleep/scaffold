---
name: evolve-project-artifact
description: Deliberately add or replace a project-local Knowledge Model, Knowledge Schema, Skill, or Template and reconcile its dependencies. Use for Harness artifact customization with full-replacement semantics; Project Rule changes belong to evolve-project-rules.
---

# Evolve Project Artifact

## Goal

Deliberately add or replace a project-local Knowledge Model, Knowledge Schema, Skill, or Template without introducing implicit merge semantics.

## Entry Conditions

- A project-local full-replacement artifact change is intended or required.

## Phases

### Phase — Establish Artifact Context

#### Goal

Identify the local artifact and relevant package version.

#### Required Outcome

Establish active source, resolution and dependencies.

#### Suggested Skills

- collect-context

### Phase — Define Intended Evolution

#### Goal

Define and justify the change.

#### Required Outcome

Specify addition or full replacement without inheritance.

### Phase — Determine Resolution Semantics

#### Goal

Check the artifact type.

#### Required Outcome

Replace Model, Schema, Skill or Template by identity. Route Rules to `evolve-project-rules`.

### Phase — Review Dependency and Update Impact

#### Goal

Identify drift and affected knowledge or guidance before activating the local artifact.

#### Required Outcome

Affected workflows, skills, templates, project knowledge, and package-candidate differences are reviewed. A Knowledge Model replacement identifies whether a project-owned Model Migration Crosswalk is required for concepts or relationships; a Schema replacement identifies whether one is required for represented fields. Cross-authority inconsistency is identified for reconciliation rather than solved through an invented precedence rule.

#### Suggested Skills

- analyze-change-impact

### Phase — Apply Artifact Change

#### Goal

Apply the local update.

#### Required Outcome

No automatic package content merge.

### Phase — Reconcile Affected Knowledge or Guidance

#### Goal

Restore coherence in dependent artifacts and project knowledge.

#### Required Outcome

Affected knowledge or guidance is deliberately reconciled, and any unresolved owner decision is recorded.

## Required Outcomes

- Each full-replacement artifact retains its defined resolution behavior.
- Affected authority-domain conflicts are resolved without changing unrelated workflow outcomes.
- Project Rules remain governed by their dedicated evolution workflow Skill.
