# Scaffold

Scaffold is a portable, knowledge-first software development harness. `init` materializes its complete active guidance in the project, including the Knowledge Model, Schema, Skills, Templates, Rules, and agent guide. The installed package is a starter and update-candidate bundle, never a runtime authority. The Schema defines representation only; Project Rules are a project-local collection with unique stable identities.

Workflows are the high-level interface: each Skill owns an ordered sequence of Phases, their goals, required outcomes, and supporting Skills. Select a workflow using its `SKILL.md` frontmatter `description`, then read its full instructions before use. Explicit user invocation is optional. The [workflow inventory](.scaffold/agent-guide.md#workflow-skills) lists the bundled entry points; applicability belongs in each Skill's description. Internal model-invoked Skills supply reusable methods and lifecycle steps. Project Rules may require a particular method, such as TDD, without changing a workflow's outcome.

The default Harness can describe hybrid solutions without supplying a new AI runtime. Existing general-purpose agent hosts execute adaptive behavior under Skill guidance; deterministic tools or bridges provide exact operations; and bounded integration components install Skills, expose tools, or update host configuration. Hybrid Solution knowledge records the responsibility allocation, interfaces, dependencies, rationale, relevant authority and failure boundaries, and verification of both components and real agent-tool interactions. This guidance is vendor-neutral and does not require a machine-readable tool manifest.

## Requirements

Node.js 20 or later.

## Install and use

```bash
npm install --global @sususleep/scaffold
scaffold init /path/to/project
scaffold status /path/to/project
scaffold diff /path/to/project
```

`init` materializes the Harness bundle, fills missing children on retry, preserves existing content, and records completion in the final state section of `.scaffold/agent-guide.md` only after required work and verification succeed. Failures and unresolved skill-link conflicts leave initialization retryable. Templates are organized under `.scaffold/templates/`; Rules under `.scaffold/rules/`; and all active Skills under `.scaffold/skills/`. It does not impose a `knowledge/` layout: the active Knowledge Model, Knowledge Schema, and `initialize-project` workflow Skill establish project knowledge semantics and representation.

The initialization workflow establishes only a lightweight project foundation: domain terms and glossary plus goals as Project Knowledge; and evidence-based code/style, testing/quality-gate, and Git/PR/branch/release practices as Project Rules. Requirements, architecture, integrations, operational constraints, and Harness customization remain change- or discovery-driven.

Every independently resolvable Rule is a Markdown file whose H1 is its stable dotted identity, for example `# verification.risk-proportionate`. Rules state `Applies When` and `Guidance`. The local collection must not contain duplicate identities. `status` reports it mechanically; `analyze-rule-conflicts` provides agent-driven semantic review, and `evolve-project-rules` owns its lifecycle.

Use `evolve-project-artifact` when deliberately adding or replacing a local Knowledge Schema, Skill, or Template. It reviews dependency and shadow impact while preserving full-replacement semantics; Rule changes remain in `evolve-project-rules`.

For a Project Knowledge change, use `define-change` followed by `reconcile-project-change`. Reconciliation records a Git baseline for accepted knowledge, then uses a fresh writer subagent to run `update-knowledge` and a distinct fresh reviewer subagent to run read-only `review-change` against the current candidate diff. Findings needing user direction are collected while independent analysis, candidate changes, and review continue within scope. Once no independent work remains, the agent presents currently answerable questions together with evidence, selectable alternatives and effects, affected knowledge, and blocked work. Unanswered prerequisites block dependent assumptions, inference, edits, and next-level questions; only actual replies release those dependencies. Partial replies release only settled portions, while silence or elapsed time supplies no answer. Replies refresh context for fresh writer/reviewer iterations; unresolved portions remain non-accepted. A clean independent review automatically accepts the candidate and shows the changed knowledge. Only accepted, implementation-affecting knowledge proceeds to `implement-change`. Reconstruction and finding-learning work feed this same reconciliation path when they change normal Project Knowledge.

Use `reconstruct-project-knowledge` to recover documentation from repository evidence. It maps equivalent existing content to the active Schema and applicable Templates, distinguishes representation differences from genuine knowledge gaps, and searches for sufficient evidence within scope. It completes independently supportable reconstruction before consolidating questions; unanswered dependencies stay pending. Evidence-backed inference remains `Inferred`, unsupported content remains `Unknown`, and neither label permits guessing a pending owner decision. Its non-mutating proposed knowledge and question/dependency handoff go to reconciliation without repeating unanswered questions.

For agent discovery, `init` copies the bundled agent guide into `.scaffold/agent-guide.md` and fills missing files in `.scaffold/skills/`, preserving existing project-owned guidance. It then links only workflow Skills into `.agents/skills/` for Codex CLI and `.claude/skills/` for Claude Code. Scaffold identifies workflow directories by the presence of both `SKILL.md` and `agents/openai.yaml`; the latter provides UI metadata, including the display-only `interface.short_description`. This classification convention does not itself control host invocation policy; the links provide native discovery. When host-exposed descriptions are unavailable, read the project-local workflow descriptions. It creates root `AGENTS.md` and `CLAUDE.md` only when absent. Existing host-owned instruction files and agent-skill entries are preserved; an interactive terminal may add or preview a managed Scaffold block, while non-interactive runs report incomplete integration. Existing managed blocks may be updated without changing surrounding content.

`status` inventories active project-local artifacts and reports Rules, initialization state, review currency, structure, and workflow discovery integrity separately. Structure requires the guide, Model, and Schema files plus the Rules, Templates, and Skills directories; it does not validate semantics or require package-candidate Skill names. Discovery checks `.agents/skills/` and `.claude/skills/` against local workflow Skills and reports missing, broken, wrong-target, wrong-type, and stale Scaffold links without editing host entries. Diagnostic findings do not themselves make `status` or `diff` return a nonzero exit status.

`scaffold diff` compares `agent-guide.md`, `knowledge-model.md`, `knowledge-schema.md`, and ordinary files under `rules/`, `templates/`, and `skills/` with the installed candidate bundle. It reports additions, changes, and package removals and separately reports local workflow discovery integrity. It does not compare arbitrary `.agents/` or `.claude/` configuration, fetch an online release, store an old-version baseline, or edit files. The full guide state participates, so a reviewed project can retain expected differences.

Use `adopt-harness-update` for owner-directed adoption, link reconciliation, and legacy state migration. After verification, the executing agent directly records actual project review state in the guide's final bounded section. Both `scaffold update` and `scaffold update --diff` are removed; use `scaffold diff` for inspection. Legacy `.scaffold/metadata.md` is historical migration evidence, not runtime state or proof of successful initialization. The Skill guides migration and retirement of that file after checking actual project consistency.

The default knowledge representation locates documents by descriptive relative file paths and objects by descriptive headings with title-derived explicit anchors. For example, `[Preserve accepted work](../problem/task-recovery.md#preserve-accepted-work)` resolves from the referring file. No document or object numbers are allocated. Renaming an object regenerates its locator and requires reference repair. The former `id next` / `id check` commands remain retired; `id` reports an unknown command.

Use `migrate-references` for reference repair and document or object conflicts, including competing contents at one path, duplicate subjects, title or fragment collisions, and contradictory claims. Read-only subagents assess referring contexts with source-version or occurrence provenance and prepare proposals for independent knowledge reconciliation. Equivalent meanings may be consolidated with evidence; distinct meanings need descriptive disambiguation. Unsupported choices require owner direction rather than overwrites, name-only merges, or numeric suffixes. Recheck source and target edits, repair repository links, and remove obsolete files without old-anchor aliases or redirect stubs. External references and search limits must be reported.

When a new Scaffold version cannot be adopted through ordinary replacement, use the `migrate-project` workflow Skill. Migration remains an explicit, project-owned activity; Scaffold does not perform automatic semantic migrations.

## Development

The repository’s `.scaffold/` is the single maintained source for both its active Harness and the distributed starter bundle. Edit guidance there; the same files are followed locally and packaged for other projects. There are no separate root `defaults/` or `skills/` copies. The package explicitly includes the agent guide, Knowledge Model, Schema, Rules, Templates, and Skills. The guide’s final lifecycle-state section is included unchanged in the published bundle and in comparison; initialization records target-specific state only after successful completion. Practices specific to developing Scaffold belong in repository instructions outside the distributed Harness.

```bash
npm test
```
