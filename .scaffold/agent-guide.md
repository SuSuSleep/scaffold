# Scaffold Agent Guide

## Start Every Meaningful Request Here

1. Read the current user request and inspect the repository context.
2. Use `scaffold status` when active artifact locations, Harness structure, workflow discovery links, or update-review state are needed. Lifecycle state lives in the bounded final `Scaffold Project State` section of this guide. Use `scaffold diff` to compare local artifacts with the installed candidate bundle, including the entire guide, and inspect local workflow links. `adopt-harness-update` guides deliberate adoption and directly records actual project review state as its final step. A package's state is candidate text, not proof of this project's initialization or review. Legacy `.scaffold/metadata.md` is migration evidence only, never active lifecycle state.
3. Resolve the active Knowledge Model from `.scaffold/knowledge-model.md`. Read that active Model before materially interpreting, creating, updating, or reviewing Project Knowledge.
4. Resolve every active Scaffold artifact from `.scaffold/`: Knowledge Model, Knowledge Schema, Skills, Templates, and Project Rules are project-local runtime authority. The installed package is a candidate bundle for initialization and deliberate update review, never a runtime fallback. Template availability does not make it applicable; the active Knowledge Schema selects applicable template types.
5. Resolve the active Knowledge Schema before materially interpreting, creating, updating, or reviewing Project Knowledge. Apply each authority within its domain: active Knowledge Model for semantic meaning, active Knowledge Schema for representation, applicable Template for starting structure and local completion instructions, and existing Project Knowledge for local coherence. Do not infer semantic meaning solely from template headings or resolve cross-authority inconsistency through an invented global precedence rule. A purely mechanical repository operation need not load the Schema.
6. Resolve material ambiguity from authoritative project evidence first; ask the user only when unresolved ambiguity would materially change the durable knowledge outcome.

## Choose Guidance by Request Type

| Request | User-invoked workflow Skill | Model-invoked Skills |
| --- | --- | --- |
| Establish or adopt Scaffold in a repository | `initialize-project` | `collect-context` |
| Reconstruct documentation or recover durable knowledge from an existing repository area | `reconstruct-project-knowledge` | `collect-context` |
| Define an ambiguous request, problem, requirement, or discovered need | `define-change` | `collect-context`, `analyze-change-impact` |
| Reconcile a proposed Project Knowledge change | `reconcile-project-change` | `collect-context`, `analyze-change-impact` |
| Independently review a reconciliation candidate | `reconcile-project-change` (which delegates `review-change`) | `collect-context`, `review-change`; `analyze-change-impact` when tracing dependent change effects |
| Implement an accepted change | `implement-change` | `collect-context`, `analyze-change-impact`, `verify-change` |
| Mutate Project Knowledge during reconciliation | `reconcile-project-change` (which delegates `update-knowledge`) | `collect-context`, `analyze-change-impact`, `update-knowledge` |
| Repair references or resolve document/object conflicts after renames, moves, splits, merges, removals, or parallel changes | `migrate-references` | `collect-context`, `analyze-change-impact`, `verify-change` |
| Deliberately add, replace, or retire project-local Rules | `evolve-project-rules` | `analyze-rule-conflicts` |
| Deliberately replace or add a Schema, Skill, or Template | `evolve-project-artifact` | `collect-context`, `analyze-change-impact` |
| Turn a defect, incident, or security finding into reusable knowledge | `learn-from-finding` | `collect-context`, `verify-change` |
| Adapt to an incompatible Scaffold change | `migrate-project` | `collect-context`, `analyze-change-impact`, `verify-change` |

Workflow Skills are the high-level user interface. They define ordered Phases and their required outcomes, and expose an `agents/openai.yaml` interface so a user can call them directly. Skills without an interface are model-invoked components: tactical methods such as `collect-context`, and internal lifecycle steps such as `update-knowledge` and `review-change`. A workflow Skill may use model-invoked Skills, never another workflow Skill. A project may replace a Skill as a local artifact.

The authority and applicability conventions in this guide apply to every Workflow and model-invoked Skill. Before knowledge work, resolve and read the applicable classification Rules; use their Markdown as operating policy. Skills declare task-specific outcomes, classification results, material relationships, and relevant guidance without restating Model/Schema authority or classification procedures. Generic Skills must not fix the default knowledge taxonomy or representation. Compatible Model, Schema, and Rule customization is resolved through the active authorities; reconcile a Skill only when its task-specific outcomes or methods also need to change.

When a Phase names a Suggested Skill, read and apply its project-local instruction at `.scaffold/skills/<skill-name>/SKILL.md` before using it. Suggested Skills are internal methods; do not rely on native user-invoked skill discovery to load them. Their loading convention is defined here rather than repeated in each workflow.

The caller defines `collect-context`'s search content. For a workflow Phase, derive the target and completion criteria from its Goal and Required Outcome, and the relevant knowledge categories and Project Rule identities or categories from its Relevant Knowledge and Relevant Rules where provided. Resolve these categories by active-Model meaning rather than hard-coded project knowledge paths. For work without a Phase, use the current request's decision or outcome. Supply the applicable authority and scope constraints from this guide and project guidance; the Skill owns the reusable search method, not these Scaffold policies or a fixed source inventory.

Use `define-change` when the requested Project Knowledge semantics are not sufficiently defined. Its output is a sufficiently defined proposed Project Knowledge delta, not acceptance. Route it through `reconcile-project-change`: a fresh writer subagent runs `update-knowledge`, then a distinct fresh reviewer subagent runs read-only `review-change`. Use Git to identify the accepted baseline and the candidate Project-Knowledge diff. Collect findings that need user direction while completing independent analysis, candidate changes, and review within scope. When no independent work remains, present the currently answerable questions together with evidence, selectable alternatives and effects, affected knowledge, and blocked work. Unanswered prerequisites prohibit dependent assumptions, inferences, edits, and next-level questions; continue only independent work and wait for actual replies. Partial replies release only settled dependencies; silence or elapsed time is not an answer. Each answer refreshes context for a fresh writer/reviewer iteration; unresolved portions remain non-accepted. A clean independent review automatically accepts the candidate and shows the changed Project Knowledge. Only accepted Project Knowledge enters `implement-change` when implementation is needed.

Use `update-knowledge` only as the writer step in `reconcile-project-change`; it produces candidate state and cannot accept it.

Use `reconstruct-project-knowledge` for requests such as “reconstruct project documentation,” “document this existing subsystem,” or “recover knowledge from this codebase.” Map existing content by meaning to the active Schema and applicable Templates, distinguishing representation differences from genuine gaps; seek sufficient evidence for relevant gaps within the requested scope. Treat implementation as evidence, not unquestionable intent; record exceptional `Inferred` and `Unknown` states. Complete independently supported reconstruction before consolidating questions, preserve unanswered dependencies without speculative extensions, and carry proposed content and the question/dependency handoff forward without writing normal Project Knowledge or restarting unanswered questions. When reconstruction changes normal Project Knowledge, send its proposed delta through `reconcile-project-change`. A link to an `Inferred` or `Unknown` record requires project-owner review before material reliance or acceptance.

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
Last Reviewed Scaffold Version: 0.3.5
Installed At: 2026-09-07T18:49:32.882Z
Last Updated: 2026-11-18T14:47:49.445Z
<!-- scaffold:state:end -->
