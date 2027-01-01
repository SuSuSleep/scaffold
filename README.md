# Scaffold

Scaffold is a portable, knowledge-first software development harness. `init` materializes its complete active guidance in the project, including the Knowledge Model, Schema, Skills, Templates, Rules, and agent guide. The installed package is a starter and update-candidate bundle, never a runtime authority. The Schema defines representation only; Project Rules are a project-local collection with unique stable identities.

Public Workflows own phases, their goals, required outcomes and the Skills used to reach them. Select a workflow using its `SKILL.md` frontmatter `description`, then read its full instructions before use. Explicit user invocation is optional. The [workflow inventory](.scaffold/agent-guide.md#workflow-skills) lists the bundled entry points; applicability belongs in each Skill's description. Internal model-invoked Skills supply reusable methods and lifecycle steps. The starter Project Rules require TDD for applicable software changes while leaving workflow outcomes and deliberate local policy choices intact.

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

New projects receive [verification.tdd](.scaffold/rules/verification/tdd.md) as an active default. For software behavior additions, changes, and defect fixes, the agent follows `implement-with-tdd`: write unit and integration tests, observe the intended failures before changing production code, make the checks pass, and refactor with passing tests. `initialize-project` retains this baseline without a TDD opt-in question; it uses repository evidence to establish test commands and boundaries rather than infer another policy from the presence of tests. Missing test prerequisites remain explicit, and pure documentation, formatting, or equivalent mechanical changes do not require artificial failing tests.

Projects can deliberately revise or retire their local TDD Rule through `evolve-project-rules`; explicit user instructions take precedence. CLI initialization copies the Rule without installing or running test tools. Already initialized projects review this addition through `adopt-harness-update`; updating the installed package does not silently replace an active local policy.

Use `define-change` for open design decisions. A confirmed proposal can proceed directly to preparation or, for a knowledge-only change, to `reconcile-project-change`. Reconciliation records a Git baseline, then uses a fresh `update-knowledge` writer and a distinct fresh read-only `review-change` reviewer for each candidate. Review checks the confirmed decisions, material relationships and applicable project constraints. The main agent groups questions after independent work and rechecks affected conclusions after each reply. Unanswered dependencies remain pending. A clean review automatically accepts the candidate and shows the changes. Reconstruction and finding-learning work use this same path for durable changes.

Use `reconstruct-project-knowledge` to recover documentation from repository evidence. It maps equivalent existing content to the active Schema and applicable Templates, distinguishes representation differences from genuine knowledge gaps, and searches for sufficient evidence within scope. It completes independently supportable reconstruction before consolidating questions; unanswered dependencies stay pending. Evidence-backed inference remains `Inferred`, unsupported content remains `Unknown`, and neither label permits guessing a pending owner decision. Its non-mutating proposed knowledge and question/dependency handoff go to reconciliation without repeating unanswered questions.

For agent discovery, `init` copies the bundled agent guide into `.scaffold/agent-guide.md` and fills missing files in `.scaffold/skills/`, preserving existing project-owned guidance. It then links only workflow Skills into `.agents/skills/` for Codex CLI and `.claude/skills/` for Claude Code. Scaffold identifies workflow directories by the presence of both `SKILL.md` and `agents/openai.yaml`; the latter provides UI metadata, including the display-only `interface.short_description`. This classification convention does not itself control host invocation policy; the links provide native discovery. When host-exposed descriptions are unavailable, read the project-local workflow descriptions. It creates root `AGENTS.md` and `CLAUDE.md` only when absent. Existing host-owned instruction files and agent-skill entries are preserved; an interactive terminal may add or preview a managed Scaffold block, while non-interactive runs report incomplete integration. Existing managed blocks may be updated without changing surrounding content.

`status` inventories active project-local artifacts and reports Rules, initialization state, review currency, structure, and workflow discovery integrity separately. Structure requires the guide, Model, and Schema files plus the Rules, Templates, and Skills directories; it does not validate semantics or require package-candidate Skill names. Discovery checks `.agents/skills/` and `.claude/skills/` against local workflow Skills and reports missing, broken, wrong-target, wrong-type, and stale Scaffold links without editing host entries. Diagnostic findings do not themselves make `status` or `diff` return a nonzero exit status.

`scaffold diff` compares `agent-guide.md`, `knowledge-model.md`, `knowledge-schema.md`, and ordinary files under `rules/`, `templates/`, and `skills/` with the installed candidate bundle. It reports additions, changes, and package removals and separately reports local workflow discovery integrity. It does not compare arbitrary `.agents/` or `.claude/` configuration, fetch an online release, store an old-version baseline, or edit files. The full guide state participates, so a reviewed project can retain expected differences.

Use `adopt-harness-update` for owner-directed adoption, link reconciliation, and legacy state migration. After verification, the executing agent directly records actual project review state in the guide's final bounded section. Both `scaffold update` and `scaffold update --diff` are removed; use `scaffold diff` for inspection. Legacy `.scaffold/metadata.md` is historical migration evidence, not runtime state or proof of successful initialization. The Skill guides migration and retirement of that file after checking actual project consistency.

The default knowledge representation locates documents by descriptive relative file paths and objects by descriptive headings with title-derived explicit anchors. For example, `[Preserve accepted work](../problem/task-recovery.md#preserve-accepted-work)` resolves from the referring file. No document or object numbers are allocated. Renaming an object regenerates its locator and requires reference repair. The former `id next` / `id check` commands remain retired; `id` reports an unknown command.

Use `migrate-references` for reference repair and document or object conflicts, including competing contents at one path, duplicate subjects, title or fragment collisions, and contradictory claims. Read-only subagents assess referring contexts with source-version or occurrence provenance and prepare proposals for independent knowledge reconciliation. Equivalent meanings may be consolidated with evidence; distinct meanings need descriptive disambiguation. Unsupported choices require owner direction rather than overwrites, name-only merges, or numeric suffixes. Recheck source and target edits, repair repository links, and remove obsolete files without old-anchor aliases or redirect stubs. External references and search limits must be reported.

When a new Scaffold version cannot be adopted through ordinary replacement, use the `migrate-project` workflow Skill. Migration remains an explicit, project-owned activity; Scaffold does not perform automatic semantic migrations.

## Composing local Skills

Start with a public Workflow by name or intent. A Supporting Skill is internal even if your host can see its files. For example, ask for knowledge reconciliation to get an independent review of a candidate. A direct request for the internal reviewer does not launch it.

Both kinds can reuse either kind. Declare only the immediate method, its purpose and any condition in the calling phase. For example, `orchestrate-issues` requires `fetch-issues` to establish candidate coverage. A caller can suggest `collect-context` for missing local evidence. Required methods apply when their conditions hold. Suggestions are optional. An example or a reference link grants no invocation rights. The agent loads the selected local instruction on demand and never discovers undeclared substitutes. A Project Rule can explicitly assign a method to a particular role.

Each Skill checks its own outcomes and reuses evidence when it still applies. An agent can pass a conversation, issue or previous result without a fixed input form. The caller checks the returned scope, versions, effects and limits against its own goal. Reuse preserves authority, independent roles, active call paths and human decisions. For details see [the guide](.scaffold/agent-guide.md#workflow-and-supporting-skill-conventions). The source repository includes an isolated exercise in `test/scenarios/composition.md`.

## Exploring a change

For a feature, architecture decision, repair requiring new design or other change that still needs definition, [`$define-change`](.scaffold/skills/define-change/SKILL.md) starts with two independent proposal agents by default. The main agent can use a third for an important trade-off or at your request. Say “Use `$define-change` with a single agent” to work directly with the main agent.

Only the main agent asks you questions. It combines duplicates and shares confirmed answers with everyone while keeping proposals private from one another. It compares the options and recommends a direction. You decide material trade-offs. Similar proposals can be presented together without a vote.

The proposal records the need, selected approach, rationale, exclusions, interactions, failure and compatibility decisions, affected knowledge and observable acceptance criteria. Only the chosen design gets detailed module boundaries. A shared function may need a precise contract, for example when a return value changes caller retries. The Worker chooses private names. This stage is read-only. Keep settled answers when continuing to [development preparation](#taking-a-large-feature-from-plan-to-delivery). A direct report can skip proposal work.

Ask for a `$prepare-development` plan preview to review the sources, shared and local responsibilities, dependencies, knowledge changes and verification scenarios before filing. The preview shows who checks each result, which interactions must run together and what can proceed while a decision is open. It leaves issues, Git, knowledge and scheduling untouched. Try the [design and preview walkthrough](test/scenarios/design-preview.md) in a disposable checkout.

## Knowledge impact

The internal [analyze-change-impact](.scaffold/skills/analyze-change-impact/SKILL.md) method traces the effects of a proposal. [analyze-knowledge-impact](.scaffold/skills/analyze-knowledge-impact/SKILL.md) compares those effects with accepted knowledge. For each affected claim or relationship the agent explains what to **Create**, **Update**, **Supersede** or **Reuse**, or why there is **No Impact** on durable knowledge. Insufficient evidence leaves a question open.

`define-change` carries this analysis into the confirmed proposal. A new acceptance condition can belong in an existing document. A repair can reuse an existing obligation unchanged. The reconciliation writer rechecks the analysis against the Git baseline and current candidate before editing. The analysis itself changes no documents and requires no additional template fields.

## Issue readiness

Use [$fix-bug](.scaffold/skills/fix-bug/SKILL.md) for diagnosis alone or an authorized repair. The [Bug standard](.scaffold/skills/assess-issue/references/bug.md) covers reproduction, competing causes and repair scope. The [Feature standard](.scaffold/skills/assess-issue/references/feature.md) covers existing interactions, alternatives and compatibility.

| Definition level | Bug example | Feature example |
| --- | --- | --- |
| Ready for Reporting | Checkout recorded a negative charge for a negative quantity. The cause is unknown. | Customers need to cancel orders before dispatch. Paid-order eligibility is open. |
| Ready for Implementation | Evidence isolates a validation gap. The proposed repair and recovery criteria cover charges and working inputs. | Eligibility, payment callbacks and existing clients are accounted for in the selected design and acceptance scenarios. |

Every issue implementation needs **Ready for Development**, even a small repair restoring accepted behavior. The main agent verifies the remote preparation branch, accepted knowledge and source versions, reads back the issue and applicable Verification Plan, and checks prerequisites for that scope. Queue selection and authorization are separate.

The internal [assess-issue](.scaffold/skills/assess-issue/SKILL.md) method uses those standards for each part. It separately identifies the next step. **Ready** allows normal preparation, **Investigate** names a bounded independent check and **Blocked** identifies a prerequisite. A report can be ready to file while investigation is blocked.

For example, “Use `$define-change` to analyze this cancellation request, then draft an issue.” The main agent carries the proposal into `create-issue` and returns a preview without filing or queueing.

## Defect and feature workflows

Use [$fix-bug](.scaffold/skills/fix-bug/SKILL.md) for a reported deviation from intended behavior and [$develop-feature](.scaffold/skills/develop-feature/SKILL.md) for new or changed behavior. Each phase defines its inputs, concrete method, evidence output, and proceed/return condition. Select from the actual task rather than its issue label.

| Workflow | Starting evidence | Task-specific completion |
| --- | --- | --- |
| `fix-bug` | Check the failure, controls, cause, accepted expectation and justified repair. | Demonstrate correction of the original failure and the required regression cases. |
| `develop-feature` | Check the agreed scenarios, design, source versions and dependencies in the assigned workspace. | Demonstrate the original acceptance criteria and preserved interactions, including agreed transition checks. |

The same Worker follows `implement-change` for implementation and technical verification of the actual commit. It uses those results to judge the original task, filling only missing or invalidated checks. This also covers verification of an existing integrated commit with sufficient tests. A standalone technical request returns through the original channel, even when it links an issue.

For formal issue work the same Worker uses the internal [reporting method](.scaffold/skills/report-acceptance-results/SKILL.md) to collect existing results, publish them on the source issue and confirm the text. It returns discrepancies to its technical verification phase. Every changed target, including a documentation-only commit, needs fresh verification and reporting.

The [report formats](.scaffold/skills/report-acceptance-results/references/contract.md#present-the-result) use one verified result for the issue, PR/MR and conversation. Each verification round opens a new issue comment with the original checklist and completion count, then Metadata and a summary. Rechecks link earlier rounds. With separate edit permission the Worker updates the source checklist in both directions after confirming the comment. Risks and actions stay visible above folded evidence. Standalone results stay in the conversation.

Reporting, diagnosis and pure investigation can precede formal preparation. For a direct repair, even when an issue link provides background, keep the trigger, recovery, prohibited effects and regression checks in a Task Brief. A direct assignment needs no issue or remote preparation branch. To develop the same repair as an issue, follow [formal preparation](.scaffold/skills/prepare-development/SKILL.md) first. Both routes can reuse applicable accepted behavior and design without an empty commit. New or conflicting intent, material design changes and important new durable reasoning require independent reconciliation before implementation.

An unreproduced defect retains a bounded next investigation rather than a guessed cause. A feature with unsettled behavior or collaboration holds dependent implementation while independent analysis continues. Test-first, lint, and verification obligations remain governed by active project Rules. `learn-from-finding` remains a separate entry for justified reusable learning beyond a specific repair. Existing projects adopt these new local Skills through `adopt-harness-update`.

## Issue creation

Use [$create-issue](.scaffold/skills/create-issue/SKILL.md) to turn a conversation into a Bug or Feature report. It uses the shared assessment and templates below, asks about details that would change the report, and keeps unresolved questions visible.

- “Draft a bug report from these checkout logs. I only saw the failure once.” The agent returns a title and Markdown body without writing to the tracker.
- “Open a feature issue in this GitLab project so customers can cancel orders before dispatch. Leave refund eligibility open.” The agent checks the destination and prior reports, submits within the requested scope and verifies the result.

Filing requires an explicit request. A draft needs no tracker access. If submission is uncertain, the agent looks for the original issue before any retry. Filing alone does not authorize queueing or implementation. See the [GitHub](.scaffold/skills/create-issue/references/github.md) and [GitLab](.scaffold/skills/create-issue/references/gitlab.md) references for platform details.

### Choosing a template

| Request | Editable Markdown |
| --- | --- |
| Report a deviation and its recovery criteria | [Bug report](.scaffold/templates/issue/bug-report.md) |
| Request one outcome with observable acceptance | [Feature request](.scaffold/templates/issue/feature-request.md) |
| Track a shared design, work and integrated acceptance | [Feature tracking](.scaffold/templates/issue/feature-tracking.md) |
| Deliver a bounded part with its own scope, dependencies and checks | [Feature work item](.scaffold/templates/issue/feature-work-item.md) |
| Preserve supplemental decisions for the items that need them | [Work handoff](.scaffold/templates/issue-comment/work-handoff.md) |
| Ask affected owners to reassess a change | [Change notification](.scaffold/templates/issue-comment/change-notification.md) |

These files do not configure tracker issue pickers. A reference in an issue is neither ownership nor a prerequisite. Current scope belongs in the body. Keep detailed handoffs in comments and link them from the relevant items.

### Taking a large feature from plan to delivery

1. **Define** with `$define-change`. Settle the design and observable acceptance criteria. Skip this step when the brief already covers them.
2. **Prepare** with [`$prepare-development`](.scaffold/skills/prepare-development/SKILL.md). The same main agent [plans one issue or a parent and direct children](.scaffold/skills/prepare-development/references/decomposition.md), confirms any open decisions and uses `create-issue` to file or reuse the agreed issues. It then starts an isolated branch from the verified target, reconciles any durable delta and commits only accepted knowledge. Existing coverage needs no empty commit. Within authority it [publishes the remote feature branch](.scaffold/skills/prepare-development/references/remote-branch.md), verifies independent access and records the [Knowledge Baseline](.scaffold/skills/prepare-development/references/knowledge-baseline.md) in each relevant issue. A readiness preview alone makes no writes.
3. **Deliver** through [issue orchestration](#issue-orchestration) when explicitly queued and authorized. A standalone assignment continues on the prepared branch. Children work on isolated branches targeting the parent's prepared branch. The parent verifies the integrated result against the original criteria before submission to the final target.

For example, issue #42 might record repository `example.org/team/store`, branch `feature/42`, full knowledge commit K, target `main` and permalinks to decisions at K. Its Body includes Verification Plan v1 or a link to the exact Comment. The main agent can [revise the plan](.scaffold/skills/prepare-development/references/knowledge-baseline.md#revise-the-plan) to change a test method while K stays fixed. Keep the earlier basis and record what changed, why, for whom and when. Read back the updated issue and plan. A change to shared design requires independent knowledge acceptance and a verified successor K.

The agent checks the plan against the proposed acceptance criteria and presents it to the maintainer for confirmation. At delivery it shows what happened for each agreed criterion on the tested revision. A preference for another design or a hypothetical future use case cannot block delivery. Existing project checks, independent knowledge reconciliation and human decisions still apply.

### Adopting the change

Updating the package alone leaves project-owned instructions in force. Migrate `define-issue` callers to proposal, diagnosis or filing as appropriate. Move `decompose-issue` callers to the planning reference inside `prepare-development`, which replaces `prepare-feature-development`. Check the moved Bug and Feature standards, [internal proposal method](.scaffold/skills/explore-change-proposals/SKILL.md) and both hosts' discovery links. Retire obsolete entries after checking local customizations.

Compare with `scaffold diff` and use `adopt-harness-update` to review the guide, dependent Skills, Rule, templates and discovery links together. Reconcile custom prompts in `templates/issue/bug.md` and `feature.md` with `bug-report.md` and `feature-request.md` respectively under `.scaffold/`. Update local references and retire superseded files after checking consumers. Keep custom content and working host handoffs until the new dependencies are available. Report partial adoption gaps. Do not mark a project reviewed merely for installing the package.

Direct reports and development requests can skip a separate definition pass. The development workflows check the same standards, reuse current evidence and address only gaps. Definition identifies observable acceptance criteria. After acceptance, `implement-change` handles concrete test design and execution, using `implement-with-tdd` when required.

## Issue retrieval

Use `$fetch-issues` to list GitHub or GitLab issues by state and other requested filters, or read a specific issue. For example: “List closed bug issues,” “Find open issues assigned to me,” or “Read issue #42.” The Skill resolves the selected host/project, prefers available connected tools, and otherwise uses authenticated CLI/API reads. It keeps native open/closed state separate from evidenced project workflow statuses such as “In progress,” and reports pagination and access limits. It does not change issues or start implementation work. Platform-specific instructions live under `.scaffold/skills/fetch-issues/references/`, following the pipeline-guidance structure.

## Specialized Writing Agent

Use `$init-writing-agent` to delegate writing to a separate `codex exec` process with its own local basic instructions. The entry Skill, owner-provided `SOUL.md`, launch script, and discovery metadata live in `.scaffold/skills/init-writing-agent/`. The main agent passes the task and context; the Writing Agent chooses its own methods. Optional internal `skills/` and `prompts/` can be added locally; the first version needs neither.

The extension requires Bash, Node.js 20 or later, and an authenticated Codex CLI supporting `model_instructions_file`. Pass the writing task through stdin and native `codex exec` options as arguments:

```bash
bash .scaffold/skills/init-writing-agent/scripts/invoke.sh \
  --sandbox read-only --ephemeral <<'TASK'
Rewrite this sentence in plain English: We will utilize the existing mechanism.
TASK
```

The launcher preserves the working directory, input, output, diagnostics, and process outcome. It applies the Soul only to the child invocation and does not edit project or global configuration. Other applicable host/project instructions and configuration may still be loaded; this is not complete context isolation. Existing projects adopt this new Skill through `adopt-harness-update`.

## Interview answers

Use `$write-interview-answer` with an interview question, company/role/culture context, and your source facts. It launches a direct writer and a fresh reviewer under the Writing Agent Soul. The reviewer receives the original context and first draft, improving the listener's understanding only where needed. An effective draft stays unchanged. The result contains narrative issues, a revised spoken answer, and material limitations when applicable.

The public Skill and its two internal Skills and Prompts live in `.scaffold/skills/write-interview-answer/`. The workflow reuses the project-local `init-writing-agent` launcher and Soul. To invoke the runner directly, pass JSON on stdin:

```bash
bash .scaffold/skills/write-interview-answer/scripts/invoke.sh <<'CONTEXT'
{
  "question": "Why did you choose an incremental rollout?",
  "companyCultureContext": "Engineering role; values measured risk and clear communication.",
  "sourceFacts": "I chose a small traffic share to detect compatibility problems before expanding. No timing or revenue metrics were collected."
}
CONTEXT
```

`question` and `sourceFacts` are required nonempty strings; `companyCultureContext` is optional. The runner accepts no CLI arguments. It inherits the configured model and working directory, uses two fresh ephemeral read-only Codex invocations, cleans temporary results, and writes only the successful final response to stdout. Diagnostics go to stderr; failed or empty stages stop without retries or a draft fallback. The experimental no-Skills/no-external-sources/no-file-edits instructions are separate test controls, not production Prompt requirements. Inherited host guidance and Skills can still affect either process.

## Language-aware linting

`implement-change` uses the internal `lint-code` Skill to identify affected languages and package boundaries, repair lint violations, and rerun non-mutating checks. Initial language Rules cover JavaScript/TypeScript with ESLint and Python with Ruff. Mixed-language changes resolve each affected scope separately.

Configuration sources default to the local `.scaffold/skills/lint-code/configs/` presets. During the `initialize-project` Skill's **Establish Project Rule Baseline** phase, the agent inspects existing project lint configurations, scripts and CI evidence, then replaces starter source references with applicable project configurations. Without an existing source, it retains the preset; no initial selection prompt is needed. This is Skill-guided agent work: the `scaffold init` CLI only copies the Harness and does not discover or adopt lint sources.

The Skill records project-relative paths and compatible working directories, toolchains and check/fix commands in `.scaffold/rules/coding/lint-javascript-typescript.md` or `lint-python.md`. It preserves original configuration files and customized user choices, records separate sources for package-specific scopes, and asks for direction when competing candidates cannot be resolved from evidence. A Rule retaining the default JS/TS source looks like:

```markdown
- Configuration source: `.scaffold/skills/lint-code/configs/eslint.config.mjs`.
- Working directory: project root.
```

Users can still override a source in a local Rule or select one for a single task, such as `eslint.config.mjs` or `backend/pyproject.toml`. Ordinary implementation reads the recorded source instead of discovering replacements. A missing or invalid active source never causes fallback to another config, and the installed Scaffold package is never a runtime source.

Preset assets live under `.scaffold/skills/lint-code/configs/`. The [JavaScript/TypeScript Rule](.scaffold/rules/coding/lint-javascript-typescript.md) and [Python Rule](.scaffold/rules/coding/lint-python.md) describe their dependencies, scope and command templates. Install tools through the project's chosen dependency workflow when authorized; materializing or recording a source does not install tools or prove conformance. Presets are starting points: project wrappers can deliberately compose them and add runtime globals, framework rules, or project-specific settings. The ESLint preset uses [ESLint flat configuration](https://eslint.org/docs/latest/use/configure/configuration-files) and [typescript-eslint recommended rules](https://typescript-eslint.io/getting-started/); the Ruff preset uses [explicit configuration](https://docs.astral.sh/ruff/configuration/).

Preset revision 2 adds ESLint `array-callback-return`, `no-promise-executor-return`, and `no-unreachable-loop`. TypeScript additionally enables `no-floating-promises` and `no-misused-promises` through the TypeScript project service: affected TS files must belong to a discoverable `tsconfig.json` project. The selected working directory supplies `tsconfigRootDir` instead of the nested preset directory; JavaScript remains independent of TS project setup. Missing TS project coverage is a failed prerequisite, not a reason to skip the typed rules. See [typed linting](https://typescript-eslint.io/getting-started/typed-linting/) for project setup.

The Ruff preset adds `B006`, `B012`, `B023`, `B904`, `RUF100`, and `I001`. Unsafe fixes remain disabled. Import ordering can have behavior effects: document actual order dependencies and limit sorting exceptions to the necessary imports using [isort action comments](https://docs.astral.sh/ruff/linter/#isort-action-comments). Existing project configurations adopted by the initialization Skill retain their own rules; these preset additions are not merged into them automatically.

Local Rules and assets can be updated through their existing evolution workflows. Add another language by supplying a uniquely identified coding Rule with applicability, a local default source, working directory, toolchain and check/fix commands; no generic Skill or CLI dispatcher change is required. The agent reports passed checks, remaining violations and unverified scopes separately, including ignored files and unavailable tools. The same active local Rules apply while developing Scaffold; a preset reference does not imply its dependencies are installed.

Real preset integration tests are optional in the dependency-free test suite. To run them, provide an isolated directory containing `node_modules` with ESLint, `@eslint/js`, `typescript-eslint`, and compatible TypeScript, plus a Ruff executable:

```bash
SCAFFOLD_LINT_TEST_TOOLS=/path/to/tool-directory \
SCAFFOLD_RUFF=/path/to/ruff \
node --test test/lint-presets.test.js
```

## Issue orchestration

Use [`$orchestrate-issues`](.scaffold/skills/orchestrate-issues/SKILL.md) with an explicit issue set or queue, repository, capacity, limits and permitted effects. Read-only retrieval returns coverage and gaps. The Coordinator verifies ownership, dependencies and exact bases, delegates isolated worktrees and checks results. Branch publication, PR/MR creation and tracker updates follow the requested delivery scope. Merge, closure, release and deployment require separate authority.

Any participant who identifies a possible cross-issue impact reports it immediately under the [project rule](.scaffold/rules/collaboration/cross-issue-change-propagation.md). The responsible owner uses [`$propagate-issue-change`](.scaffold/skills/propagate-issue-change/SKILL.md) to compare old and new decisions, direct references, scope, dependencies and acceptance. An analysis-only request produces a draft. With authority, send confirmed changes immediately. Verify the comment before applying and verifying the `needs-reassessment` label on open items. Preserve closed work and link necessary follow-up.

Before dispatch, resumption and reassessment, the Coordinator checks the actual issue baseline, applicable plan revision and content, remote branch, ancestry and sources in each worktree. Include a snapshot when a link cannot distinguish plan versions. Return missing or stale preparation to the main agent with the gap and release condition. The Coordinator cannot create a missing feature branch or dispatch a preparation Worker.

The Coordinator assigns implementation only through `develop-feature` or `fix-bug`. Refuse unsupported work and hold unclear assignments. Before pushing implementation, check the current commit, passing technical evidence and confirmed issue report. After PR/MR submission, add missing delivery details to the issue and confirm them. See the [reporting contract](.scaffold/skills/report-acceptance-results/references/contract.md) for role boundaries and recovery.

The last child delivery updates progress. Each scheduling pass checks authorized parents for required deliveries and actual inclusion in the integration commit. When ready, the parent uses the same `develop-feature` entry as standalone and child features. Its Worker can [add cross-child tests](.scaffold/skills/develop-feature/references/parent.md), verifies the resulting commit and confirms the report on the parent. It maps each parent criterion to the integrated evidence for human acceptance. Movement of the final target alone does not change the integration commit.

Missing evidence for an existing commitment immediately holds dependent delivery, even at unchanged K and tested commit. Correct the plan, reverify and confirm the report before resuming. For later requirements that leave this assignment valid, finish verification, confirm the report, submit the passing revision for review within authority and confirm delivery before reassessment. Show pending changes to reviewers.

A marker or authorized explicit request can return delivered work for reassessment. Give actionable differences together to one fresh Worker. Otherwise return to the queue. Polling, failures and recovery do not trigger extra recipient scans.

Only the Coordinator maintains the temporary `.scaffold-runtime/coordinator.log` in the main workspace or its project-defined equivalent. Add `/.scaffold-runtime/coordinator.log` to the project’s ignore file on adoption when using this path. Keep it out of source control and retain context identifiers only as needed. On startup continue authorized work unless new instructions change it. Reconcile prior effects before retrying. Explicit pauses, missing authority, unresolved decisions or repeated failures without progress still hold affected work. Recurring execution needs an available host wait or schedule. Installing a Skill starts no service.

## Development

Use the project-local [publish-release Skill](.scaffold/skills/publish-release/SKILL.md) with an exact prepared tag to create and push it, follow the pipeline, and verify the project's required results. Its internal [monitor-pipeline method](.scaffold/skills/monitor-pipeline/SKILL.md) has GitHub Actions and GitLab CI/CD references, including custom-host guidance. It separates platform operations from completion conditions: CI checks alone, authorized manual continuation, published artifacts, or a verified cloud update. Existing project guidance supplies those conditions without a mandatory new configuration file. Documented support does not establish installed tools, authentication, or live platform verification.

Unprefixed stable release tags trigger GitHub Actions to verify the committed version, run the tests, and publish the same checked `.tgz` to npm and GitHub Releases. A tag such as `0.4.1` must match `package.json` and both lockfile version fields. Configure npm Trusted Publishing once before the first run; see the repository's [release procedure](https://github.com/SuSuSleep/scaffold/blob/main/.github/RELEASING.md) for setup, tagging, and recovery.

The repository’s `.scaffold/` is the single maintained source for both its active Harness and the distributed starter bundle. Edit guidance there; the same files are followed locally and packaged for other projects. There are no separate root `defaults/` or `skills/` copies. The package explicitly includes the agent guide, Knowledge Model, Schema, Rules, Templates, and Skills. The guide’s final lifecycle-state section is included unchanged in the published bundle and in comparison; initialization records target-specific state only after successful completion. Practices specific to developing Scaffold belong in repository instructions outside the distributed Harness.

```bash
npm test
```
