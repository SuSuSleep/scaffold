---
name: initialize-project
description: Establish Scaffold guidance, project structure, and a lightweight trusted knowledge foundation in a new or existing repository. Use when initializing or first adopting Scaffold; detailed knowledge recovery for an existing subsystem belongs to reconstruct-project-knowledge.
---

# Initialize Project

## Goal

Establish sufficient trusted knowledge and project structure for useful work to begin.

## Entry Conditions

- A repository is available.

## Phases

### Phase — Establish Repository Context

#### Goal

Understand the repository and its existing knowledge before introducing Scaffold guidance.

#### Required Outcome

Repository context, existing knowledge, and relevant repository instructions are identified from the smallest sufficient available evidence, such as project documentation, source, tests, CI or build configuration, and team-maintained delivery material.

#### Relevant Rules

- documentation.*
- coding.*
- verification.*
- security.*
- architecture.*

#### Suggested Skills

- collect-context

### Phase — Resolve Scaffold Guidance

#### Goal

Make the active Knowledge Model and applicable replaceable Scaffold artifacts available to the project.

#### Required Outcome

The complete active project-local Harness is available, including its Knowledge Model, Schema, Skills, Templates, and Rule collection. Host-owned `AGENTS.md` and `CLAUDE.md` integration is preserved or deliberately completed without replacing surrounding host instructions.

### Phase — Establish Foundational Project Knowledge

#### Goal

Establish the minimum external-facing Project Knowledge that lets people work usefully in the project.

#### Required Outcome

Project purpose, stakeholder or project goals, project-specific domain terms and glossary, scope or exclusions, and material unknowns are recorded from existing repository evidence or explicit project context in the applicable foundational knowledge records.

When repository evidence sufficiently establishes proposed foundational knowledge, present the evidence-derived content to the project maintainer and ask them to confirm or correct it before recording. When evidence is insufficient, including for a greenfield repository, ask the maintainer direct questions for the needed context without inventing or suggesting project-specific answers. Do not record foundational knowledge until the maintainer has supplied, confirmed, or corrected its content. Then identify a Git baseline representing accepted knowledge. Pass sufficiently defined, authorized changes and their evidence to `reconcile-project-change` for a fresh writer and distinct read-only reviewer. Only clean review accepts the candidate.

Without a baseline, retain the proposal and report what is missing. Never assume an empty baseline or automatically create an initial commit. Continue independent setup. These handoffs belong to the agent and they do not change CLI behavior. The CLI leaves Project Knowledge untouched.

Do not require requirements and acceptance scenarios, architecture, integrations and external contracts, security and operational constraints, or Harness customization for this baseline. Establish them later when discovery or a change workflow makes them relevant.

#### Relevant Rules

- core.*

### Phase — Establish Project Rule Baseline

#### Goal

Determine whether the materialized project-local Rule baseline needs project-specific adjustment without inventing engineering conventions.

#### Required Outcome

Applicable code and style conventions, reusable testing practices and quality gates, and Git, pull-request, branching, and release conventions are compared with the materialized local Rule baseline and retained, revised, or deliberately left unresolved. Applicable local Rules are created or revised from evidence; unsupported practices remain undefined. Material Rule conflicts are reviewed.

#### Relevant Rules

- core.*
- documentation.*
- coding.*
- verification.*
- security.*
- architecture.*

Revise local Rules only from explicit repository instructions, existing engineering documentation, build or CI conventions, formatter or linter configuration, test structure, or other strong evidence. Do not invent a project convention: leave it undefined or record the uncertainty. Review overlapping local Rules for compatible specialization, semantic contradiction, redundancy, or unknown intent.

Retain the materialized `verification.tdd` Rule as the starter testing policy without asking the user to opt in or supply another per-task TDD request. This is an explicit Harness default, not an inferred team convention. Review evidence for test commands, unit and integration boundaries, and prerequisites needed to follow it. Existing tests or framework dependencies alone do not establish an alternative policy. Preserve customized local Rules and explicit user choices. When the starter policy conflicts with project guidance, use `evolve-project-rules` to resolve the conflict. An owner may deliberately revise or retire the default. Retaining the Rule does not install a test framework or demonstrate a completed TDD cycle.

Establish language lint sources as part of this agent-run Phase:

- Start from the active local `.scaffold` preset sources in the starter language Rules; no initial source-selection question is required.
- Inspect actual lint settings, scripts, CI and repository instructions by language and package. A plain manifest is insufficient. Adopt established tools with their configuration composition, scope, working directory, dependencies and compatible commands in the matching Rule.
- Keep presets elsewhere. Preserve custom Rules, explicit choices and original configurations. Resolve competing sources from evidence or ask before dependent changes. Continue independent work.
- Review conflicts and report selections. The agent selects sources, while `scaffold init` materializes files. Selection neither installs tools nor proves lint passed. Respect installation authority and verify separately.

## Required Outcomes

- Report infrastructure, maintainer confirmation, Git baseline, independent review and knowledge acceptance separately. Identify any pending work and its owner.
- The foundation covers terms and goals as Project Knowledge and code, testing and delivery conventions as Project Rules.
- Later discovery- or change-driven knowledge is not required before useful work begins.
