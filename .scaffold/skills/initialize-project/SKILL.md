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

When repository evidence sufficiently establishes proposed foundational knowledge, present the evidence-derived content to the project maintainer and ask them to confirm or correct it before recording. When evidence is insufficient, including for a greenfield repository, ask the maintainer direct questions for the needed context without inventing or suggesting project-specific answers. Do not record foundational knowledge until the maintainer has supplied, confirmed, or corrected its content. These are agent-run workflow responsibilities; they do not change CLI behavior.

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
- Inspect relevant languages and project/package boundaries for existing linter settings. Use configuration content, lint scripts, CI commands, and repository instructions to establish each source's actual applicability. For example, consider ESLint flat/legacy configurations or `package.json`'s `eslintConfig`, and Ruff settings in `ruff.toml`, `.ruff.toml`, or `pyproject.toml`. An ordinary manifest without lint settings is not a linter configuration. Follow evidence for a different project-owned linter instead of imposing the preset's tool.
- When an existing source is established, replace the corresponding starter Rule's source reference and related working directory, toolchain, and check/fix commands with the project configuration. Record project-relative source paths and separate language/package scopes; a nested source governs its applicable files, while other files retain their root source or preset. Preserve configuration composition and use commands compatible with its format; do not force preset or flat-config flags onto a different setup.
- Keep the local preset where no existing source applies. Preserve explicit user choices and customized local guidance; do not overwrite original project configuration files or infer that every language uses the same source. Resolve competing candidates from repository evidence and applicable tool behavior, or request direction before dependent source changes if intent remains ambiguous. Continue independent baseline work.
- Review the resulting Rules for conflicts and report which sources were retained or adopted for each scope. Recording a source does not establish installed dependencies or passing lint checks. Tool installation follows project authorization; lint verification belongs to the applicable implementation/verification work.

This source inspection and Rule editing is performed by the agent guided by this Skill. The `scaffold init` CLI only materializes the Harness and does not discover or adopt project lint configurations.

## Required Outcomes

- The project has a lightweight, evidence-based foundation: terms and goals as Project Knowledge, plus code, testing, and delivery conventions as Project Rules.
- Later discovery- or change-driven knowledge is not required before useful work begins.
