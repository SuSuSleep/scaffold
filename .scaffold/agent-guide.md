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
- [prepare-development](skills/prepare-development/SKILL.md)
- [propagate-issue-change](skills/propagate-issue-change/SKILL.md)
- [publish-release](skills/publish-release/SKILL.md)
- [reconcile-project-change](skills/reconcile-project-change/SKILL.md)
- [reconstruct-project-knowledge](skills/reconstruct-project-knowledge/SKILL.md)
- [write-interview-answer](skills/write-interview-answer/SKILL.md)

### Workflow and Supporting Skill Conventions

Workflow Skills are the public entry points. Use a named local Workflow or select one by description for the user's request. Only directories with both `SKILL.md` and `agents/openai.yaml` get Scaffold discovery links in `.agents/skills/` (Codex) and `.claude/skills/` (Claude Code). YAML supplies display metadata. This convention does not enforce host permissions.

Supporting Skills are internal methods, including lifecycle steps such as `review-change`. If asked to run one directly, explain its role and identify the appropriate public Workflow. Do not start it on its own, even if the host lists it. Both kinds of Skill can reuse either kind. Reuse leaves each Skill's entry role, prerequisites and outcome intact.

#### Direct declarations and loading

1. Use only the caller's **direct** declarations for the current phase, including on resumption. A phase declaration is local to that phase. A top-level list covers all phases unless it names narrower phases. Name the Skill and its purpose, with a condition when needed. A Required Skills list or an explicit instruction to apply a named method makes it required when applicable. Suggested Skills are optional. State the relationship in ordinary prose for a small method. An example, general link, reference file, tool name or mention of another Workflow does not authorize a call. If A declares B and B declares C, only B can use C through that chain.
2. A Project Rule can also specify a role, trigger and named method. Only that role under those conditions has this declaration. Check [cross-issue change propagation](rules/collaboration/cross-issue-change-propagation.md) immediately when any participant finds a potential cross-issue change, including in ordinary conversation. Report it up to the responsible owner within existing authority. A rule grants no new platform permissions.
3. When a declared method applies and is selected, read its complete project-local `.scaffold/skills/<name>/SKILL.md` or explicitly declared nested local instruction. Load dependencies only as reached. Use local overrides. Do not search for alternatives, preload a tree or import an installed copy. Missing required guidance blocks the affected outcome. For an optional gap, use the caller's own capabilities, permitted tools or another declared method and disclose any remaining limit.
4. Carry the active path of unfinished goals. If a call returns directly or indirectly to an unfinished goal, report the path and stop that branch. Independent work and later calls after return remain possible.

#### Outcomes, authority and return

Pass the goal, scope, role, permissions, applicable baseline, prior decisions, evidence, uncertainty and expected return in whatever form conveys the meaning. Investigate missing facts within authority. Ask for material human decisions after completing independent work. Never expand authority on a call or delegation. Preserve read-only limits, approval gates and stricter inner conditions. A draft can satisfy a preview. An unauthorized write remains outstanding when delivery is required.

The agent following each Skill checks its own entry conditions, all applicable phases and required outcomes for the requested scope. Do not extract an attractive phase and bypass its safeguards. For each outcome compare evidence, sources, coverage, actual changes, prior effects and current decisions. Reuse valid evidence, recheck missing or invalidated items and dependent conclusions from the earliest affected phase. A revision outside the delivery target can leave evidence valid. Changed implementation or integration targets require fresh verification and applicable reporting, even for documentation edits. A new decision can invalidate evidence without a commit. Check uncertain external effects before retrying only missing operations.

Return the result, supporting evidence, limits, remaining work and resume point. The caller checks its own obligations separately. Preparation alone cannot complete development. Ordinary self-verification needs no fixed input form, separate report or extra agent. Judge feature delivery against the agreed acceptance criteria. Keep independent knowledge acceptance, authorization and human decisions separate.

#### Delegation and recovery

A call can stay in context. A separate host handoff is also valid when specified. Preserve the task brief, direct declarations at each layer, active call path, role and authority, source locators and Git baseline, knowledge impact, verification plan, questions, effects, owner and return point. Required independent workers, worktrees and fresh review contexts remain mandatory. Report missing isolation. Assign exactly one authorized owner per external effect.

When an authorized session resumes, follow new directions where applicable and otherwise continue the original work automatically. A progress question alone leaves the task active. Confirm the old execution ended before replacing it. Prefer its context or reconstruct from handoff, workspace, issues and verified effects. Resume at the first unmet or invalidated outcome. Preserve explicit stops, missing permissions, unresolved decisions and exhausted retries without progress. Continue unaffected work. Keep fresh roles fresh, including reassessment after a worker completes and every independent knowledge review.

#### Project authority and workflow routing

The authority and applicability conventions in this guide apply to every Workflow and model-invoked Skill. Before knowledge work, resolve and read the applicable classification Rules; use their Markdown as operating policy. Skills declare task-specific outcomes, classification results, material relationships, and relevant guidance without restating Model/Schema authority or classification procedures. Generic Skills must not fix the default knowledge taxonomy or representation. Compatible Model, Schema, and Rule customization is resolved through the active authorities; reconcile a Skill only when its task-specific outcomes or methods also need to change.

The caller defines `collect-context`'s search content. For a workflow Phase, derive the target and completion criteria from its Goal and Required Outcome, and the relevant knowledge categories and Project Rule identities or categories from its Relevant Knowledge and Relevant Rules where provided. Resolve these categories by active-Model meaning rather than hard-coded project knowledge paths. For work without a Phase, use the current request's decision or outcome. Supply the applicable authority and scope constraints from this guide and project guidance; the Skill owns the reusable search method, not these Scaffold policies or a fixed source inventory.

Use `define-change` for proposals about features, changed behavior, design or other Project Knowledge. It defaults to independent multi-agent proposals unless the user requests a single agent. The main agent consolidates questions and shares answers. Keep confirmed decisions and acceptance criteria. Skip repeated design for a settled proposal.

Every issue implementation, including a repair restoring accepted behavior, requires `prepare-development`. The same main agent confirms the work and Verification Plan, creates or reuses issues, reconciles any knowledge delta and verifies the remote feature branch. Record and read back the Knowledge Baseline and applicable plan through each issue. Reuse verified preparation while current. Keep reporting readiness, design readiness, knowledge acceptance, development readiness and queue authority separate.

Use `orchestrate-issues` for explicit coordination. It verifies the prepared basis and dispatches eligible work to `develop-feature` or `fix-bug` in isolated worktrees. Use `propagate-issue-change` for impact assessment or authorized notification under the cross-issue Rule.

Reports, diagnosis and pure investigation can precede preparation. Direct reports and scoped tracker edits use `create-issue`. Diagnosis alone uses `fix-bug`. For direct development, including requests citing an issue only as background, use a Task Brief and check accepted behavior, design, scope, revision and verification obligations. Reuse the [Bug](skills/assess-issue/references/bug.md) and [Feature](skills/assess-issue/references/feature.md) standards. Direct work requires no issue, remote preparation branch or nominal document.

Route proposed Project Knowledge changes through `reconcile-project-change`. Only its fresh `update-knowledge` writer and distinct read-only `review-change` reviewer may perform those roles. Use a Git baseline. Leave unanswered dependencies pending, consolidate questions after independent work, and wait for actual replies. A clean independent review automatically accepts the candidate. Show the changes. Use `implement-change` only for authorized implementation covered by accepted knowledge. Never bypass reconciliation for disputed intent or material durable changes.

Use `reconstruct-project-knowledge` for reconstruction. Preserve unanswered dependencies and distinguish exceptional `Inferred` and `Unknown` states. Links to either require owner review before reliance. Send proposed changes through reconciliation.

## Knowledge Discipline

Update durable project knowledge when a change affects behavior, constraints, interfaces, responsibilities, evidence, or important design reasoning as defined by the active Model. Do not create knowledge updates for purely mechanical changes.

When sources disagree, analyze the inconsistency. Do not automatically treat code, tests, or temporary work artifacts as the sole authority. Project-wide engineering practices belong in Project Rules; record durable project truth only in the active Model's appropriate knowledge category.

Classify durable knowledge according to the active Knowledge Model before recording it. Preserve that Model's distinctions, relationship semantics, ownership rules, evidence boundaries, and invariants. Do not infer concepts or constraints solely from a template heading or an implementation detail.

For a proposed knowledge change, resolve applicable classification Rules, including `core.knowledge-space-partition` when active. Apply their procedures before recording or reviewing material claims, and carry the classification decisions and material relationships into the proposal, candidate, and review. Classification categories and procedures come from the active Model, Schema, and applicable Rules; do not assume the default taxonomy when those authorities have been replaced.

Templates provide starting structure only. Apply the active Schema when updating records and preserve existing project knowledge coherently rather than mechanically rewriting it for a Schema or Template change.

When a solution combines an existing agent host, Skills, deterministic tools or bridges, or host integration, resolve applicable architecture guidance and make the material responsibility allocation explicit. Keep the agent that executes adaptive behavior distinct from the Skill that guides it; record tool and integration boundaries, dependencies, rationale, failure or authority concerns when applicable, and verification at the component and real interaction boundaries. Do not assume that hybrid architecture requires a project-owned agent runtime or a machine-readable tool manifest.

Follow the active Schema for document organization. Under the default Schema, do not create a Problem document merely to record a project goal.

## Title and Reference Discipline

Use the active Knowledge Schema for titles, locators and references, including relative Markdown links under the default Schema. For reference repair or document and object conflicts, use `migrate-references` and preserve its independent assessment and reconciliation. Semantic review remains agent-mediated.

<!-- scaffold:state:start -->
## Scaffold Project State

Initialization: complete
Last Reviewed Scaffold Version: 0.4.1
Installed At: 2026-09-07T18:49:32.882Z
Last Updated: 2026-12-05T12:52:00.909Z
<!-- scaffold:state:end -->
