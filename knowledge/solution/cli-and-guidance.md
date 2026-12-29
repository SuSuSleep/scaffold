# CLI and Guidance Baseline

> Historical implementation evidence: [`src/cli.js`](../../src/cli.js), [`src/project.js`](../../src/project.js), and [`test/cli.test.js`](../../test/cli.test.js), inspected 2026-11-13. The source materializes project-local guidance and provides two-way update comparison using the single-source package layout in [One source for active and distributed Harness artifacts](default-artifacts.md#one-source-for-active-and-distributed-harness-artifacts). Extracted-package initialization and non-mutating comparison were verified on 2026-11-13. Those results predate the lifecycle-state, retry, discovery, and command changes defined below and do not verify those changes.

## Capabilities and Architecture

<a id="harness-lifecycle-management"></a>

### Harness lifecycle management

Initialize, inspect, and record update-review state for a target repository.

#### Responsibilities

Uses shared Responsibilities [Command dispatcher](#command-dispatcher), [Project lifecycle service](#project-lifecycle-service) defined in Shared Architecture.

#### Components and Boundaries

See Shared Architecture for component assignments and interaction boundaries.

<a id="superseded-sharedlocal-artifact-resolution"></a>

### Superseded: shared/local artifact resolution

Superseded by [Materialized Harness lifecycle management](#materialized-harness-lifecycle-management). This historical capability described shared runtime defaults and an effective shared-plus-local Rule collection; it is not an active solution capability.

<a id="agent-guidance-integration"></a>

### Agent guidance integration

Provide a materialized project-local agent guide and managed instruction blocks for supported existing agent hosts without owning surrounding host instructions or supplying an agent runtime.

Relationships:

- Satisfies: [Safe agent integration](../problem/scaffold-product.md#safe-agent-integration).
- Related-to: [Existing-agent tool integration](hybrid-agent-tool-architecture.md#existing-agent-tool-integration).

#### Responsibilities

<a id="host-instruction-reconciler"></a>

##### Host-instruction reconciler

Realizes: [Agent guidance integration](#agent-guidance-integration)

Create absent agent instruction files or update only an existing managed Scaffold block.

Uses shared Responsibilities [Command dispatcher](#command-dispatcher) defined in Shared Architecture.

#### Components and Boundaries

- **`AGENTS.md` and `CLAUDE.md` managed blocks** expose Scaffold guidance to the currently supported Codex and Claude Code host integrations. They preserve host-owned content and do not turn Scaffold into the agent runtime.

See Shared Architecture for component assignments and interaction boundaries.

<a id="retired-mechanical-document-id-inspection"></a>

### Retired: mechanical document-ID inspection

Retired with [Retired: mechanical document-ID support](../problem/scaffold-product.md#retired-mechanical-document-id-support) by [Retire document-ID CLI commands](#retire-document-id-cli-commands). The historical document-ID inspector Responsibility [Retired: document-ID inspector](#retired-document-id-inspector) is retired; lifecycle components no longer own that Responsibility. This object remains historical context, not an active capability.

#### Responsibilities

<a id="retired-document-id-inspector"></a>

##### Retired: document-ID inspector

Historical Responsibility of retired [Retired: mechanical document-ID inspection](#retired-mechanical-document-id-inspection); no current component assignment.

<a id="materialized-harness-lifecycle-management"></a>

### Materialized Harness lifecycle management

Initialize a complete project-local Harness, inspect it, mechanically compare it with an installed candidate bundle, and record completion of owner-directed update review.

Relationships:

- Satisfies: [Portable initialization](../problem/scaffold-product.md#portable-initialization).
- [Materialized Harness lifecycle management](#materialized-harness-lifecycle-management) supersedes [Superseded: shared/local artifact resolution](#superseded-sharedlocal-artifact-resolution). [Superseded: shared/local artifact resolution](#superseded-sharedlocal-artifact-resolution) remains as historical traceability only; active implementation and verification target [Materialized Harness lifecycle management](#materialized-harness-lifecycle-management) and its listed current Requirements.

#### Responsibilities

Uses shared Responsibilities [Command dispatcher](#command-dispatcher), [Project lifecycle service](#project-lifecycle-service) defined in Shared Architecture.

#### Components and Boundaries

See Shared Architecture for component assignments and interaction boundaries.

### Shared Architecture

#### Responsibilities

<a id="command-dispatcher"></a>

##### Command dispatcher

Realizes: [Harness lifecycle management](#harness-lifecycle-management), [Agent guidance integration](#agent-guidance-integration), [Materialized Harness lifecycle management](#materialized-harness-lifecycle-management)

Validate CLI commands and target path arguments, then delegate lifecycle work.

<a id="project-lifecycle-service"></a>

##### Project lifecycle service

Realizes: [Harness lifecycle management](#harness-lifecycle-management), [Materialized Harness lifecycle management](#materialized-harness-lifecycle-management)

Create infrastructure, record initialization completion only after successful work and verification, resolve local artifacts, inspect workflow discovery links, and format lifecycle results. Read lifecycle state from the bounded final section of the project-local agent guide; the CLI does not record update-review completion.

Relationships:

- Lifecycle representation: [Lifecycle state in the agent guide](#lifecycle-state-in-the-agent-guide).

#### Components and Boundaries

- **`bin/scaffold.js`** exposes the command-line entry point.
- **`src/cli.js`** is assigned-to [Command dispatcher](#command-dispatcher) and exposes the `init`, `status`, and `diff` command interface.
- **`src/project.js`** is assigned-to [Project lifecycle service](#project-lifecycle-service) and [Host-instruction reconciler](#host-instruction-reconciler). It owns local filesystem interactions within the target project.
- **The existing agent host** executes adaptive candidate review, owner-directed adoption, contextual link repair, legacy-state migration, and final review-state recording. **`adopt-harness-update`** supplies instructions for that work; it is not the executing runtime. The agent invokes the read-only CLI `status` and `diff` interfaces for mechanical evidence and directly edits the bounded local guide state only after completing review and verification.
- **Project-local Harness artifacts** expose the active Knowledge Model, Schema, categorized Rules, workflow Skills, model-invoked Skills, templates, and agent guide. The agent guide directs meaningful work to the other materialized local guidance. The installed package distributes candidate artifacts for initialization and comparison only; it is never a runtime fallback.

<a id="scaffold-command-line-interface"></a>

##### Scaffold command-line interface

Concept: Interface

Exposed by `bin/scaffold.js` through `src/cli.js`.

- `scaffold init [directory]` initializes or resumes incomplete Harness infrastructure, fills missing artifacts while preserving existing content, establishes workflow discovery, and writes initialization completion only as its last successful filesystem operation.
- `scaffold status [directory]` reports the project-local active artifacts, including the agent guide, structural completeness, lifecycle-state availability, update-review state, and workflow discovery integrity as distinct observations. Both `status` and `diff` can inspect a partial or legacy `.scaffold/` without requiring a completed new guide-state section or treating legacy metadata as runtime authority.
- `scaffold diff [directory]` reports a two-way add/change/package-removal comparison between project-local active artifacts and the installed package candidate bundle, including the entire guide state, and separately reports local workflow discovery integrity. It makes no edits or merge decisions.
- `scaffold update` and `scaffold update --diff` are removed, without compatibility aliases. Final update-review recording belongs to the agent guided by `adopt-harness-update`.
- The former `scaffold id next` and `scaffold id check` commands are removed; `id` follows unknown-command handling under [Retire document-ID CLI commands](#retire-document-id-cli-commands).
- `scaffold --help` and `scaffold --version` report usage and the running package version; an unknown command or more than one directory argument returns a nonzero exit status.
- When existing `AGENTS.md` or `CLAUDE.md` lacks a managed Scaffold block, interactive execution may add or preview the block; non-interactive execution preserves the file and reports that integration remains incomplete. Choosing to leave host-owned instructions unchanged is not itself an initialization filesystem failure.
- A legacy `.scaffold/project-rules.md` is reported and ignored; it requires deliberate project migration.

Relationships:

- [Supported Node.js runtime](../governance/runtime-and-distribution.md#supported-nodejs-runtime).
- **Known governance**: [Supported Node.js runtime](../governance/runtime-and-distribution.md#supported-nodejs-runtime) constrains the supported runtime. No external contracts or reusable security controls have been established for this project.

## Satisfies

- [Materialized Harness lifecycle management](#materialized-harness-lifecycle-management) satisfies:
  - [Portable initialization](../problem/scaffold-product.md#portable-initialization)
  - [Review-aware updates](../problem/scaffold-product.md#review-aware-updates)
  - [Foundational Project Context baseline](../problem/scaffold-product.md#foundational-project-context-baseline)
  - [Confirmed foundational Project Context](../problem/scaffold-product.md#confirmed-foundational-project-context)
  - [Rule-based engineering-practice baseline](../problem/scaffold-product.md#rule-based-engineering-practice-baseline)
  - [Diff-led, project-owned update adoption](../problem/scaffold-product.md#diff-led-project-owned-update-adoption)
  - [Project-local active Harness authority](../problem/knowledge-authority-and-customization.md#project-local-active-harness-authority)
  - [Materialized Harness initialization](../problem/knowledge-authority-and-customization.md#materialized-harness-initialization)
  - [Project-local Project Rule collection](../problem/knowledge-authority-and-customization.md#project-local-project-rule-collection)
- [Agent guidance integration](#agent-guidance-integration) satisfies:
  - [Safe agent integration](../problem/scaffold-product.md#safe-agent-integration)

## Design and Decisions

The entries in this section are Decisions; explicitly superseded entries remain historical.

<a id="project-local-active-harness-with-package-candidates"></a>

### Project-local active Harness with package candidates

Initialization materializes the complete active Harness in `.scaffold/`; ordinary operation resolves only those project-local artifacts. The package ships a starter/candidate bundle used to seed initialization and produce update diffs, but it never becomes a runtime fallback. Its source is the Scaffold repository's active `.scaffold/`, as defined by [One source for active and distributed Harness artifacts](default-artifacts.md#one-source-for-active-and-distributed-harness-artifacts); the package's `.scaffold/` is the copy source for target initialization and comparison, including the guide's lifecycle-state section as ordinary candidate text.

Relationships:

- Related-to: [Project-local active Harness authority](../problem/knowledge-authority-and-customization.md#project-local-active-harness-authority).
- Related-to: [Project-local Project Rule collection](../problem/knowledge-authority-and-customization.md#project-local-project-rule-collection).

<a id="materialized-cli-initialization"></a>

### Materialized CLI initialization

`init` materializes or resumes the active Harness artifacts, establishes agent-discovery infrastructure, verifies required results, and only then records completion in the guide as its final operation. It fills missing children in existing artifact directories, preserves local content and leaves failed or conflicting work retryable. Lifecycle state copied from a package cannot establish target completion. The CLI leaves Project Knowledge unchanged.

The agent-run workflow establishes the external-facing foundation in the Schema-selected Project Context record. It covers project purpose, domain terms and glossary, goals, scope and exclusions, and material unknowns. The agent presents evidence-derived content for maintainer confirmation or correction. Where evidence is insufficient, ask directly without suggesting invented answers. Only after the maintainer supplies, confirms or corrects the content does the agent route proposed changes through [Git-backed candidate knowledge and independent reconciliation](change-lifecycle-and-methods.md#git-backed-candidate-knowledge-and-independent-reconciliation). Project Context provides orientation. It creates no fourth Knowledge Model space or need for a Problem document merely to record a project goal.

The workflow records evidence-backed code-style, build or compiler, formatting or linting, testing or quality-gate, and Git/pull-request/branching/release practices as Project Rules. It leaves a Rule undefined when no reliable evidence or maintainer input establishes the practice. Project Context may identify an absent practice only when that absence is material to orientation, and never serves as its authoritative procedure or configuration record. Requirements and acceptance scenarios, architecture, integrations and external contracts, security and operational constraints, and Harness customization remain discovery- or change-driven unless current evidence makes them necessary.

Relationships:

- Related-to: [Foundational Project Context baseline](../problem/scaffold-product.md#foundational-project-context-baseline).
- Related-to: [Rule-based engineering-practice baseline](../problem/scaffold-product.md#rule-based-engineering-practice-baseline).
- Related-to: [Confirmed foundational Project Context](../problem/scaffold-product.md#confirmed-foundational-project-context).
- Related-to: [Materialized Harness initialization](../problem/knowledge-authority-and-customization.md#materialized-harness-initialization).

<a id="managed-block-integration"></a>

### Managed-block integration

A bounded `<!-- scaffold:start -->` / `<!-- scaffold:end -->` block permits Scaffold to refresh its own instruction while preserving host-owned content. In a non-interactive terminal, an unintegrated existing host file is left unchanged.

<a id="diff-led-agent-mediated-updates"></a>

### Diff-led, agent-mediated updates

The CLI `diff` command produces the current-project versus installed-package two-way artifact diff and a separate observation of local workflow discovery integrity. It never merges artifacts, stores a baseline snapshot, or compares arbitrary `.agents/` or `.claude/` configuration against the package. The artifact comparison covers `agent-guide.md`, `knowledge-model.md`, `knowledge-schema.md`, and all ordinary files in `rules/`, `templates/`, and `skills/`; it includes the full guide state and does not generally scan other `.scaffold/` paths.

The agent guided by the update-review Skill analyzes new capabilities and behavioral changes, discusses the project's actual needs with the owner, and changes artifacts only under the owner's adopt, adapt, keep, retire, or defer decisions. It preserves actual project lifecycle facts while adopting candidate guide content, resolves relevant discovery links against the adopted local Skills, verifies consistency, and directly updates the guide's final lifecycle-state section as the last phase. A copied package review record cannot substitute for this project-specific completion step. Removing the standalone `update` command makes this responsibility explicit; no deterministic command attests that adaptive review occurred.

Relationships:

- Related-to: [Diff-led, project-owned update adoption](../problem/scaffold-product.md#diff-led-project-owned-update-adoption).

<a id="superseded-mechanical-document-id-inspection"></a>

### Superseded: mechanical document-ID inspection

Superseded by [Retire document-ID CLI commands](#retire-document-id-cli-commands). The former CLI scanned Markdown document-ID declarations for availability; the path-based design no longer needs a document-ID allocation service.

<a id="superseded-pending-local-only-lifecycle-implementation"></a>

### Superseded: pending local-only lifecycle implementation

This historical implementation-stage note is superseded by [Project-local active Harness with package candidates](#project-local-active-harness-with-package-candidates). Source inspection shows complete local Harness materialization, project-local artifact resolution, and mechanical two-way update comparison. The implemented consolidation changes the package artifact source as defined by [One source for active and distributed Harness artifacts](default-artifacts.md#one-source-for-active-and-distributed-harness-artifacts); it does not restore shared-runtime resolution. Verification must still demonstrate the affected boundaries rather than infer success from source inspection.

<a id="separate-harness-structure-from-update-review-currency"></a>

### Separate Harness structure from update-review currency

Realizes: [Project lifecycle service](#project-lifecycle-service).

Status inventories the active project-local agent guide, Knowledge Model, Knowledge Schema, Skills, Templates, and Rules. Its structural completeness check requires the root files `agent-guide.md`, `knowledge-model.md`, and `knowledge-schema.md`, and the `rules/`, `templates/`, and `skills/` directories. Missing or incorrectly typed entries are reported separately from the last-reviewed-version comparison. This mechanical check does not validate semantics, require candidate-named Skills or Templates, or introduce package fallback; projects retain deliberate local customization. A current review attestation alone does not establish structural completeness.

<a id="retire-document-id-cli-commands"></a>

### Retire document-ID CLI commands

The path-based representation in [Superseded: paths with stable numeric object anchors](knowledge-reference-lifecycle.md#superseded-paths-with-stable-numeric-object-anchors) removes the need for document-ID namespace inspection. Remove `id next` and `id check` from CLI dispatch, help, service exports, documentation, and required checks. An `id` invocation follows the ordinary unknown-command path and returns a nonzero exit status; it must not allocate or modify knowledge. Customized Schemas remain free to define identifiers but do not make the retired allocator a Scaffold obligation. That document-ID retirement did not itself change lifecycle behavior; current lifecycle interfaces are defined by [Scaffold command-line interface](#scaffold-command-line-interface).

CLI dispatch and service exports implement this retirement. It follows design reconciliation and precedes existing knowledge-format migration, as specified by [Design, implementation, then representation migration](knowledge-reference-lifecycle.md#design-implementation-then-representation-migration). [Removed ID commands are rejected](#removed-id-commands-are-rejected) retains the bounded verification expectation.

<a id="lifecycle-state-in-the-agent-guide"></a>

### Lifecycle state in the agent guide

Realizes: [Project lifecycle service](#project-lifecycle-service).

Store initialization and reviewed-version lifecycle information in one explicitly bounded final section of `.scaffold/agent-guide.md`, replacing `.scaffold/metadata.md`. This keeps the small lifecycle record with the guide already used by agents. Initialization writes target-specific completion as its final successful filesystem operation; update adoption records project-specific review completion through the Skill-guided agent's final phase. The state section is ordinary distributed and compared guide content: packaging and `diff` apply no special exclusion or normalization. Consequently, a guide-state difference can remain after a fully reviewed adoption, and copying candidate state cannot establish target completion.

Legacy metadata is evidence for deliberate migration by the agent, not a runtime fallback or initialization gate. The agent assesses actual Harness and discovery consistency, preserves supported historical installation facts, writes the new local guide state, and removes the retired metadata file only after successful migration. Missing or incomplete guide state is reported explicitly rather than inferred from legacy file existence.

<a id="workflow-discovery-against-local-skills"></a>

### Workflow discovery against local Skills

Realizes: [Project lifecycle service](#project-lifecycle-service), [Host-instruction reconciler](#host-instruction-reconciler).

Derive expected discovery entries from local `.scaffold/skills/<name>/` directories containing both `SKILL.md` and `agents/openai.yaml`. This is Scaffold's existing convention for classifying interface-bearing workflow Skills; `openai.yaml` supplies UI metadata and does not itself make a Skill user-invocable. Links into the host-readable `.agents/skills/` and `.claude/skills/` locations provide native discovery of those local Skills. Workflow selection follows [Description-led workflow selection](change-lifecycle-and-methods.md#description-led-workflow-selection) without changing this deterministic classification or link behavior. Inspect `.agents/skills/<name>` and `.claude/skills/<name>` for links resolving to those same target-local directories. Report missing, broken, wrong-target and wrong-type entries and stale Scaffold links for retired local workflow Skills. Do not require package-candidate Skill names or treat unrelated host entries as Scaffold-owned. `status` and `diff` inspect without mutation; initialization creates missing links and can repair recognized legacy Scaffold targets, while conflicts remain visible and prevent successful initialization. The Skill-guided agent handles owner-directed adoption repairs, preserving unrelated host entries. Mechanical integrity results support, but do not replace, contextual adoption and semantic verification.

[Declared Skill reuse](skill-composition.md#declared-skill-reuse) leaves discovery unchanged. Both managed link sets expose Workflows only. Supporting and nested methods stay internal even when their caller is publicly linked. The CLI does not validate dependency semantics or enforce host access. An installed package update confers no local invocation rights. During partial adoption use a compatible existing handoff where permitted or report the specific gap.

## Verification Items

<a id="repository-initialization-preserves-structure"></a>

### Repository initialization preserves structure

Verifies:

- [A repository initializes without restructuring](../problem/scaffold-product.md#a-repository-initializes-without-restructuring).

Scope:

- `init` creates only Scaffold infrastructure in a selected repository.

Expected evidence:

- `init` preserves existing project structure and content, fills missing children on retry, and records completion only after all required filesystem work and verification succeed; injected failures and unresolved conflicts leave retryable state without a new successful-completion record.

<a id="managed-agent-integration-preserves-host-content"></a>

### Managed agent integration preserves host content

Verifies:

- [Host-owned agent instructions are preserved](../problem/scaffold-product.md#host-owned-agent-instructions-are-preserved).

Scope:

- replacement of the bounded Scaffold-managed instruction block.

Expected evidence:

- managed updates preserve surrounding `AGENTS.md` and `CLAUDE.md` content.

<a id="update-differences-are-reported-and-recorded-safely"></a>

### Update differences are reported and recorded safely

Verifies:

- [Update differences are visible and adopted deliberately](../problem/scaffold-product.md#update-differences-are-visible-and-adopted-deliberately).

Scope:

- `status`, `diff`, and agent-recorded update-review completion behavior.

Expected evidence:

- `status` reports review drift and local discovery integrity; `diff` reports two-way artifact differences including guide state and separate discovery findings without edits; removed `update` invocations fail without writes; and a Skill-guided adoption scenario records project-specific review state only after owner-directed adoption and verification.

<a id="legacy-update-review-attestation-remains-safe"></a>

### Legacy update-review attestation remains safe

Verifies:

- [Update review is visible and attested safely](../problem/scaffold-product.md#update-review-is-visible-and-attested-safely).

Scope:

- `status` review-drift reporting and Skill-guided migration of legacy lifecycle records for existing project-local replacements.

Expected evidence:

- review drift is visible; legacy metadata is not runtime authority or proof of successful initialization; and a Skill-guided migration preserves supported installation facts and project-local replacements, verifies actual project consistency, writes the guide state, and retires the legacy metadata file.

<a id="retired-document-id-commands-remain-mechanical"></a>

### Retired: document-ID commands remain mechanical

Historical verification expectation for retired [Retired: document IDs are inspected mechanically](../problem/scaffold-product.md#retired-document-ids-are-inspected-mechanically). It no longer verifies active behavior; [Removed ID commands are rejected](#removed-id-commands-are-rejected) targets the command-removal contract instead.

<a id="initialization-scopes-the-project-baseline"></a>

### Initialization scopes the project baseline

Verifies:

- [Initialization establishes the foundational Project Context baseline](../problem/scaffold-product.md#initialization-establishes-the-foundational-project-context-baseline).

Scope:

- the initialization workflow's classification of initial Project Knowledge and Project Rules, and its deferral of non-foundational knowledge.

Expected evidence:

- initialization records the project purpose, terms, goals, scope and exclusions, and material unknowns in Project Context without creating a Problem document merely to record a goal; captures or explicitly leaves unresolved evidence-based engineering and delivery practices as Project Rules; and does not require later discovery- or change-driven concerns for a usable baseline.

<a id="initialization-validates-proposed-project-context"></a>

### Initialization validates proposed Project Context

Verifies:

- [Initialization confirms Project Context before recording it](../problem/scaffold-product.md#initialization-confirms-project-context-before-recording-it).

Scope:

- the agent-run initialization workflow's treatment of evidence-derived and absent Project Context content.

Expected evidence:

- evidence-derived context is presented for maintainer confirmation or correction before recording; insufficient evidence causes direct maintainer questions without invented suggestions; and no Project Context is created before maintainer input.
- The agent reports setup, maintainer confirmation, Git baseline, independent review and acceptance separately. An unavailable baseline leaves the proposal pending without an automatic initial commit.

<a id="initialization-classifies-engineering-practices-as-rules"></a>

### Initialization classifies engineering practices as Rules

Verifies:

- [Initialization separates Project Context from Project Rules](../problem/scaffold-product.md#initialization-separates-project-context-from-project-rules).

Scope:

- the agent-run initialization workflow's classification of evidence-backed and unresolved engineering and delivery practices.

Expected evidence:

- evidence-backed practices are represented by applicable Project Rules; absent practices remain undefined rather than inferred; and Project Context is not used as an authoritative procedure or configuration record.

<a id="harness-inventory-and-structural-completeness-remain-distinct-from-review-currency"></a>

### Harness inventory and structural completeness remain distinct from review currency

Verifies:

- [Update review is visible and attested safely](../problem/scaffold-product.md#update-review-is-visible-and-attested-safely).

Scope:

- status reporting for intact, incomplete, and deliberately customized local Harness artifacts.

Expected evidence:

- status includes the local agent guide in its active artifact inventory;
- absent or incorrectly typed required root files or artifact directories are reported as structural incompleteness even when the reviewed version is current; and
- a structurally complete customized Harness is not reported incomplete merely because its Skill or Template names differ from the package candidate.

<a id="removed-id-commands-are-rejected"></a>

### Removed ID commands are rejected

Verifies:

- [Independent creation needs no numeric allocation](../problem/knowledge-reference-lifecycle.md#independent-creation-needs-no-numeric-allocation).

Scope:

- CLI dispatch and help after retirement of the document-ID service.

Expected evidence:

- help exposes lifecycle commands without advertising an ID allocator;
- former `id next` and `id check` invocations return unknown-command failure without changing the target repository; and
- ordinary lifecycle commands still operate without document-ID declarations.

<a id="local-workflow-discovery-is-inspected-and-reconciled"></a>

### Local workflow discovery is inspected and reconciled

Verifies:

- [Local workflow skills are discoverable without host overwrite](../problem/scaffold-product.md#local-workflow-skills-are-discoverable-without-host-overwrite).

Scope:

- deterministic local workflow discovery inspection in `status` and `diff`, initialization links, and the Skill-guided adoption repair boundary.

Expected evidence:

- inspection distinguishes missing, broken, wrong-target, wrong-type, and stale Scaffold links against local workflow Skills, including customized collections, without writes;
- initialization creates target-local discovery and preserves conflicting or unrelated host entries; and
- an agent adoption scenario uses actual CLI findings to resolve relevant links, verifies the result, and only then records project-specific completion. Inspection of Skill text alone does not demonstrate execution of this scenario.
