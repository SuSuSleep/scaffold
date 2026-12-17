# Scaffold Agent Guide

## Start Every Meaningful Request Here

1. Read the current user request and inspect the repository context.
2. Use `scaffold status` when active artifact locations, Harness structure, workflow discovery links, or update-review state are needed. Lifecycle state lives in the bounded final `Scaffold Project State` section of this guide. Use `scaffold diff` to compare local artifacts with the installed candidate bundle, including the entire guide, and inspect local workflow links. `adopt-harness-update` guides deliberate adoption and directly records actual project review state as its final step. A package's state is candidate text, not proof of this project's initialization or review. Legacy `.scaffold/metadata.md` is migration evidence only, never active lifecycle state.
3. Resolve the active Knowledge Model from `.scaffold/knowledge-model.md`. Read that active Model before materially interpreting, creating, updating, or reviewing Project Knowledge.
4. Resolve every active Scaffold artifact from `.scaffold/`: Knowledge Model, Knowledge Schema, Skills, Templates, and Project Rules are project-local runtime authority. The installed package is a candidate bundle for initialization and deliberate update review, never a runtime fallback. Template availability does not make it applicable; the active Knowledge Schema selects applicable template types.
5. Resolve the active Knowledge Schema before materially interpreting, creating, updating, or reviewing Project Knowledge. Apply each authority within its domain: active Knowledge Model for semantic meaning, active Knowledge Schema for representation, applicable Template for starting structure and local completion instructions, and existing Project Knowledge for local coherence. Do not infer semantic meaning solely from template headings or resolve cross-authority inconsistency through an invented global precedence rule. A purely mechanical repository operation need not load the Schema.
6. Resolve material ambiguity from authoritative project evidence first; ask the user only when unresolved ambiguity would materially change the durable knowledge outcome.

## Choose a Workflow

Select the applicable workflow using the `description` in each workflow's `SKILL.md` frontmatter. Prefer descriptions exposed by the agent host; if they are unavailable, read the project-local workflow descriptions. Read the selected workflow's full `SKILL.md` before applying it, including its entry conditions. An explicit user invocation is optional.

### Workflow Skills

The bundled workflow inventory is below. Projects may add, replace, or retire local Skills; use the active project-local collection when selecting a workflow.

- [adopt-harness-update](skills/adopt-harness-update/SKILL.md)
- [create-issue](skills/create-issue/SKILL.md)
- [define-change](skills/define-change/SKILL.md)
- [define-issue](skills/define-issue/SKILL.md)
- [develop-feature](skills/develop-feature/SKILL.md)
- [evolve-project-artifact](skills/evolve-project-artifact/SKILL.md)
- [evolve-project-rules](skills/evolve-project-rules/SKILL.md)
- [fetch-issues](skills/fetch-issues/SKILL.md)
- [fix-bug](skills/fix-bug/SKILL.md)
- [implement-change](skills/implement-change/SKILL.md)
- [initialize-project](skills/initialize-project/SKILL.md)
- [init-writing-agent](skills/init-writing-agent/SKILL.md)
- [learn-from-finding](skills/learn-from-finding/SKILL.md)
- [migrate-project](skills/migrate-project/SKILL.md)
- [migrate-references](skills/migrate-references/SKILL.md)
- [orchestrate-issues](skills/orchestrate-issues/SKILL.md)
- [publish-release](skills/publish-release/SKILL.md)
- [reconcile-project-change](skills/reconcile-project-change/SKILL.md)
- [reconstruct-project-knowledge](skills/reconstruct-project-knowledge/SKILL.md)
- [write-interview-answer](skills/write-interview-answer/SKILL.md)

### Workflow and Supporting Skill Conventions

Workflow Skills are the high-level interface and own ordered Phases, required outcomes, and the supporting Skills used within their Phases. Scaffold's existing discovery convention identifies workflow directories by the presence of both `SKILL.md` and `agents/openai.yaml`, then links them into `.agents/skills/` for Codex and `.claude/skills/` for Claude Code. The YAML file supplies UI metadata; its presence is a Scaffold classification convention, not a host invocation policy. Its `interface.short_description` is display text; workflow selection uses the `SKILL.md` frontmatter `description`.

Skills without that interface are internal model-invoked components: tactical methods such as `collect-context`, and internal lifecycle steps such as `update-knowledge` and `review-change`. A workflow Skill may use model-invoked Skills, never another workflow Skill. A project may replace a Skill as a local artifact.

Task-specific workflows may yield a handoff to the host and resume after a separate workflow task returns. Preserve the task brief, evidence, accepted source locators and Git baseline, selected scope, knowledge impact, pending questions, verification plan, and resume point. The host selects and reads the next workflow as a separate entry point; yielding/resuming does not make that workflow a nested supporting Skill. Resume at the earliest affected task phase when returned findings invalidate earlier decisions. Diagnosis or a proposal is not completion of the original repair or feature.

The authority and applicability conventions in this guide apply to every Workflow and model-invoked Skill. Before knowledge work, resolve and read the applicable classification Rules; use their Markdown as operating policy. Skills declare task-specific outcomes, classification results, material relationships, and relevant guidance without restating Model/Schema authority or classification procedures. Generic Skills must not fix the default knowledge taxonomy or representation. Compatible Model, Schema, and Rule customization is resolved through the active authorities; reconcile a Skill only when its task-specific outcomes or methods also need to change.

When a Phase names a Suggested Skill, read and apply its project-local instruction at `.scaffold/skills/<skill-name>/SKILL.md` before using it. Suggested Skills are internal methods; do not rely on native user-invoked skill discovery to load them. Their loading convention is defined here rather than repeated in each workflow.

The caller defines `collect-context`'s search content. For a workflow Phase, derive the target and completion criteria from its Goal and Required Outcome, and the relevant knowledge categories and Project Rule identities or categories from its Relevant Knowledge and Relevant Rules where provided. Resolve these categories by active-Model meaning rather than hard-coded project knowledge paths. For work without a Phase, use the current request's decision or outcome. Supply the applicable authority and scope constraints from this guide and project guidance; the Skill owns the reusable search method, not these Scaffold policies or a fixed source inventory.

Use `define-issue` to analyze a bug or feature before filing or to fill gaps in an existing issue. The host passes the definition to `create-issue` when drafting or filing is requested. Direct reports remain valid. The shared Bug and Feature references guide `assess-issue`, `fix-bug` and `develop-feature`. Recheck prior findings against the current task and revision, then investigate only missing or invalidated conclusions. Reporting readiness, implementation readiness, knowledge acceptance and authorization are distinct.

Use `define-change` when generic Project Knowledge definition is needed beyond the applicable task workflow. A sufficiently defined proposal can proceed directly to reconciliation without repeating definition. Work fully covered by unambiguous accepted behavior/design, including a specified feature or bounded restoration, can reuse that basis after checking its sources, applicability and scope. This does not accept new knowledge or require a nominal document. A goal or requirement alone does not settle a material new design.

Route proposed Project Knowledge changes through `reconcile-project-change`: a fresh writer subagent runs `update-knowledge`, then a distinct fresh reviewer subagent runs read-only `review-change`. Use Git to identify the accepted baseline and the candidate Project-Knowledge diff. Collect findings that need user direction while completing independent analysis, candidate changes, and review within scope. When no independent work remains, present the currently answerable questions together with evidence, selectable alternatives and effects, affected knowledge, and blocked work. Unanswered prerequisites prohibit dependent assumptions, inferences, edits, and next-level questions; continue only independent work and wait for actual replies. Partial replies release only settled dependencies; silence or elapsed time is not an answer. Each answer refreshes context for a fresh writer/reviewer iteration; unresolved portions remain non-accepted. A clean independent review automatically accepts the candidate and shows the changed Project Knowledge. Only accepted Project Knowledge enters `implement-change` when implementation is needed; disputed intent or material durable changes cannot use restoration as a bypass.

Use `update-knowledge` only as the writer step in `reconcile-project-change`; it produces candidate state and cannot accept it.

During reconstruction, map existing content by meaning to the active Schema and applicable Templates, distinguishing representation differences from genuine gaps; seek sufficient evidence for relevant gaps within the requested scope. Treat implementation as evidence, not unquestionable intent; record exceptional `Inferred` and `Unknown` states. Complete independently supported reconstruction before consolidating questions, preserve unanswered dependencies without speculative extensions, and carry proposed content and the question/dependency handoff forward without writing normal Project Knowledge or restarting unanswered questions. When reconstruction changes normal Project Knowledge, send its proposed delta through `reconcile-project-change`. A link to an `Inferred` or `Unknown` record requires project-owner review before material reliance or acceptance.

## Knowledge Discipline

Update durable project knowledge when a change affects behavior, constraints, interfaces, responsibilities, evidence, or important design reasoning as defined by the active Model. Do not create knowledge updates for purely mechanical changes.

When sources disagree, analyze the inconsistency. Do not automatically treat code, tests, or temporary work artifacts as the sole authority. Project-wide engineering practices belong in Project Rules; record durable project truth only in the active Model's appropriate knowledge category.

Classify durable knowledge according to the active Knowledge Model before recording it. Preserve that Model's distinctions, relationship semantics, ownership rules, evidence boundaries, and invariants. Do not infer concepts or constraints solely from a template heading or an implementation detail.

For a proposed knowledge change, resolve applicable classification Rules, including `core.knowledge-space-partition` when active. Apply their procedures before recording or reviewing material claims, and carry the classification decisions and material relationships into the proposal, candidate, and review. Classification categories and procedures come from the active Model, Schema, and applicable Rules; do not assume the default taxonomy when those authorities have been replaced.

Templates provide starting structure only. Apply the active Schema when updating records and preserve existing project knowledge coherently rather than mechanically rewriting it for a Schema or Template change.

When a solution combines an existing agent host, Skills, deterministic tools or bridges, or host integration, resolve applicable architecture guidance and make the material responsibility allocation explicit. Keep the agent that executes adaptive behavior distinct from the Skill that guides it; record tool and integration boundaries, dependencies, rationale, failure or authority concerns when applicable, and verification at the component and real interaction boundaries. Do not assume that hybrid architecture requires a project-owned agent runtime or a machine-readable tool manifest.

Under the default Schema, record project-wide purpose, top-level Goals, terms, scope or exclusions, and material unknowns in the Project Context record; do not create a Problem document merely to record a project goal. A Problem document represents one coherent subject: extend it only when the added knowledge concerns that same subject, otherwise create a new Problem document. Shared project membership, goals, actors, dependencies, implementation areas, or repository layout do not create document containment; represent material connections explicitly.

## Title and Reference Discipline

Use the active Knowledge Schema as the authority for titles, locators, and references. Under the default Schema, locate documents by descriptive paths and objects by descriptive headings with title-derived explicit anchors; allocate no document or object numbers. The Schema defines fragment normalization and uniqueness. A replacement Schema defines its own conventions.

Use relative Markdown links from the referring file for cross-document relationships, local fragment links for precise same-document relationships, and no fragment for a whole document. Use descriptive title labels. Keep Model concepts and relationship ownership clear through section context or explicit concept labels.

Treat title changes as locator changes: regenerate anchors and repair affected references. Search existing subjects before creation and reconcile parallel path, title, or normalized-fragment collisions. The same title in different files is allowed; distinct titles or paths do not establish different meaning. Neither a locator nor a clean Git merge establishes semantic identity.

Use `migrate-references` for reference repair and document or object conflicts. It delegates read-only per-context assessment with source-version or occurrence provenance to subagents and returns a proposal for independent reconciliation; a workflow does not invoke another workflow. Distinguish locator collisions, equivalent meaning, and contradictory claims. Use evidence-backed descriptive disambiguation or consolidation, and seek owner direction through reconciliation when meaning or referring intent remains materially uncertain. Recheck source and target content before applying mappings. Repair incoming, same-document, and outgoing relative references; retain no old numeric/title aliases, superseded files, or redirect stubs. Report external-reference and search limits. Semantic review remains agent-mediated.

<!-- scaffold:state:start -->
## Scaffold Project State

Initialization: complete
Last Reviewed Scaffold Version: 0.4.1
Installed At: 2026-09-07T18:49:32.882Z
Last Updated: 2026-12-05T12:52:00.909Z
<!-- scaffold:state:end -->
