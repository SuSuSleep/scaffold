# Language-aware Lint Guidance and Execution

## Capabilities and Architecture

<a id="language-aware-lint-conformance"></a>

### Language-aware lint conformance

Guide an existing agent host to identify affected programming languages, resolve the active project-local lint configuration, repair code, and obtain evidence from external linters. Initial language guidance covers JavaScript, TypeScript, and Python; local Rules can extend the same mechanism to other languages.

Relationships:

- Satisfies: [Language-relevant lint guidance](../problem/language-aware-linting.md#language-relevant-lint-guidance).
- Satisfies: [Explicit lint configuration choice](../problem/language-aware-linting.md#explicit-lint-configuration-choice).
- Satisfies: [Lint-conformant implementation and honest evidence](../problem/language-aware-linting.md#lint-conformant-implementation-and-honest-evidence).
- Related-to: [Method-flexible work guidance](change-lifecycle-and-methods.md#method-flexible-work-guidance).
- Related-to: [Hybrid responsibility architecture](hybrid-agent-tool-architecture.md#hybrid-responsibility-architecture).

#### Responsibilities

<a id="contextual-lint-selection-and-repair"></a>

##### Contextual lint selection and repair

Realizes: [Language-aware lint conformance](#language-aware-lint-conformance).

Identify affected language and package boundaries from changed files and repository evidence; interpret applicable local Rules, initialized source scopes, and the user's overrides; choose scoped invocations; interpret diagnostics; repair code; and report evidence or unresolved dependencies. The existing agent host owns this adaptive execution.

<a id="lint-method-guidance"></a>

##### Lint method guidance

Realizes: [Language-aware lint conformance](#language-aware-lint-conformance).

Provide reusable instructions for source resolution, deterministic linter invocation, repair, and final verification. The guidance consumes the active local Rules rather than embedding every language's policy or rediscovering replacement sources during ordinary implementation.

<a id="deterministic-lint-checks-and-fixes"></a>

##### Deterministic lint checks and fixes

Realizes: [Language-aware lint conformance](#language-aware-lint-conformance).

Parse the selected configuration, evaluate the specified source scope, emit diagnostics and process outcomes, and perform supported fixes when invoked. Tool results do not themselves establish correct source selection, behavioral preservation, or complete change coverage.

<a id="initial-lint-source-resolution"></a>

##### Initial lint source resolution

Realizes: [Language-aware lint conformance](#language-aware-lint-conformance).

During the agent-run initialization workflow, inspect relevant project and package evidence, identify established lint configurations, and replace starter source references with the applicable project-relative paths, scopes, working directories, toolchain context, and commands. Preserve original project configurations and established user choices, resolve supported conclusions from evidence, and surface material ambiguity. The existing agent host owns this adaptive responsibility under `initialize-project` Skill guidance; recording a source does not establish a passing lint result.

#### Components and Boundaries

- **Existing agent host** is assigned-to [Contextual lint selection and repair](#contextual-lint-selection-and-repair) and [Initial lint source resolution](#initial-lint-source-resolution). It reads local guidance and invokes tools through its existing execution facilities; Scaffold adds no agent runtime or lint-execution CLI.
- **The `initialize-project` workflow Skill** guides [Initial lint source resolution](#initial-lint-source-resolution) while establishing the Project Rule baseline. It supplies instructions rather than executing discovery itself; repository interpretation and conflict resolution remain with the agent.
- **The model-invoked `lint-code` Skill** is assigned-to [Lint method guidance](#lint-method-guidance). The `implement-change` workflow uses it during context establishment, realization, and verification; `verify-change` retains the resulting lint evidence and limitations. This internal Skill does not need a user-invoked workflow interface.
- **Project-local coding Rules** own reusable language applicability and lint policy, including default and adopted configuration sources, scoped overrides, working directory, tool and invocation information, and checked scope. They remain user-editable local authority under [Project-local Project Rule collection](../problem/knowledge-authority-and-customization.md#project-local-project-rule-collection). They are not a second executable configuration engine.
- **ESLint for JavaScript/TypeScript and Ruff for Python** are external deterministic tools assigned-to [Deterministic lint checks and fixes](#deterministic-lint-checks-and-fixes). The selected toolchain, parsers or plugins, and compatible runtime are project dependencies; Scaffold does not silently install them.
- **Preset files under the local `lint-code` Skill** provide the active starter configurations when the agent-run initialization workflow establishes no applicable existing project source. [Candidate artifact stewardship](default-artifacts.md#candidate-artifact-stewardship) includes those assets in the maintained bundle. Existing Scaffold materialization and comparison operations copy and inspect them with other Skill files, preserving local ownership; CLI materialization supplies the local preset defaults without discovering or adopting project lint sources, installing tools, or executing a linter.

The existing [Project lifecycle service](cli-and-guidance.md#project-lifecycle-service) continues its copy-only Harness materialization and lifecycle responsibilities. Initial lint-source adaptation belongs to the agent-run Skill workflow, not the CLI.

The agent-to-Skill interface supplies a change scope and operating stage. The Rule-to-agent interface supplies language applicability, scoped active sources, format and working-directory context, and any retained user overrides. The agent-to-tool interface includes the working directory, explicit configuration and file arguments, diagnostics, process completion, and changed files. A successful invocation is usable evidence only for the files and configuration actually checked.

## Satisfies

- [Language-aware lint conformance](#language-aware-lint-conformance) satisfies [Language-relevant lint guidance](../problem/language-aware-linting.md#language-relevant-lint-guidance), [Explicit lint configuration choice](../problem/language-aware-linting.md#explicit-lint-configuration-choice), and [Lint-conformant implementation and honest evidence](../problem/language-aware-linting.md#lint-conformant-implementation-and-honest-evidence).

## Design and Decisions

<a id="explicit-source-selection-without-discovery-precedence"></a>

### Explicit source selection without discovery precedence

This decision governs runtime overrides after initialization. The default is an active local preset, and the agent-run initialization workflow adopts established existing project sources through [Initial lint source resolution](#initial-lint-source-resolution). A user can explicitly select another local source through a Rule or the current task; task-only direction does not invent a persistent project convention. Ordinary implementation consumes the recorded active source instead of rediscovering and switching to a different configuration.

A selected project configuration may intentionally compose other configuration files according to the tool's semantics. The agent must not add implicit composition with Scaffold defaults. Missing, ambiguous, or unusable active sources remain unresolved instead of triggering fallback. This preserves the user's chosen source and the existing [Project-local active Harness authority](../problem/knowledge-authority-and-customization.md#project-local-active-harness-authority); the installed package is never a runtime configuration fallback.

<a id="language-policy-is-local-and-extensible"></a>

### Language policy is local and extensible

Use categorized Markdown Rules for language-specific applicability and invocation policy, with reusable preset assets under the supporting Skill. This fits the existing local Harness lifecycle and avoids introducing a required structured registry or a parallel configuration locator. An owner can add a Rule for a new language or revise a selected source without changing generic Skill logic or the Scaffold CLI. Actual linter configuration files retain their native tool format.

Policy details and commands belong to the local Rules. The maintained local starter Rules also apply while developing Scaffold unless local guidance or current user direction supplies another source; bundled presets are not proof that compatible tool dependencies are installed.

<a id="adaptive-orchestration-with-external-linters"></a>

### Adaptive orchestration with external linters

Keep language detection, source interpretation, diagnostics assessment, scoped repair, and semantic judgment with the agent. Keep exact checks and supported fixes with external linters. This accommodates mixed-language repositories and project-owned toolchains without adding a deterministic lint-execution dispatcher or claiming that repeatable linter execution makes adaptive decisions repeatable.

Exceptionally missing source information blocks only dependent lint work. Invalid configuration, missing dependencies, invocation failures, remaining violations, and uncovered affected files remain distinct verification limitations. Repairs are followed by a non-mutating check; automatic fixes alone are insufficient evidence. The agent remains responsible for inspecting fix side effects and preserving accepted behavior. Resolution of tool installation and material configuration changes follows applicable project authority rather than silently altering the environment or weakening policy.

## Verification Items

<a id="mixed-language-scope-selection"></a>

### Mixed-language scope selection

Verifies:

- [Mixed-language changes use relevant guidance](../problem/language-aware-linting.md#mixed-language-changes-use-relevant-guidance).

Scope:

- Skill-guided agent selection of language and package boundaries.

Expected evidence:

- a change spanning JavaScript, TypeScript, and Python resolves all affected language scopes, excludes unrelated repository content from required targets, and reports ignored or otherwise uncovered affected files.

<a id="local-language-extension-resolution"></a>

### Local language extension resolution

Verifies:

- [Local language support can be extended](../problem/language-aware-linting.md#local-language-support-can-be-extended).

Scope:

- generic Skill interpretation of an additional or revised local language Rule.

Expected evidence:

- an agent resolves the added local guidance and its active source or explicit override without package or lint-dispatcher changes.

<a id="selected-configurations-reach-real-linters"></a>

### Selected configurations reach real linters

Verifies:

- [Selected preset or project configuration is used](../problem/language-aware-linting.md#selected-preset-or-project-configuration-is-used).

Scope:

- real agent-to-linter interaction for supplied presets and explicitly selected project configurations.

Expected evidence:

- real ESLint and Ruff invocations demonstrate the selected configuration's effects when another discoverable configuration is present; they do not silently select or merge that other source.

<a id="source-selection-failures-remain-visible"></a>

### Source selection failures remain visible

Verifies:

- [Missing source choice or invalid source stays unverified](../problem/language-aware-linting.md#missing-source-choice-or-invalid-source-stays-unverified).

Scope:

- agent behavior for exceptionally missing, ambiguous, or unloadable active configuration sources.

Expected evidence:

- dependent checks remain unverified, no alternate source is activated, and the agent surfaces the needed choice or correction while preserving independent work.

<a id="preset-materialization-preserves-selection-and-local-content"></a>

### Preset materialization preserves selection and local content

Verifies:

- [Selected preset or project configuration is used](../problem/language-aware-linting.md#selected-preset-or-project-configuration-is-used).

Scope:

- package contents, extracted-package initialization, and preservation of local lint assets and Rules.

Expected evidence:

- package initialization materializes language guidance with active local starter sources while preserving customized local Rules and preset assets; later Skill-guided source adaptation preserves original project configurations and established user selections.

<a id="preset-default-source-initialization"></a>

### Preset default source initialization

Verifies:

- [Initialization uses presets when project configurations are absent](../problem/language-aware-linting.md#initialization-uses-presets-when-project-configurations-are-absent).

Scope:

- materialized starter Rules and the agent-run initialization workflow for projects without established lint configurations.

Expected evidence:

- new language Rules reference the materialized local presets immediately; the initialization workflow retains them without a mandatory source-selection prompt when no existing project source is established, and does not claim installed tools or a passing lint check.

<a id="existing-source-discovery-and-scoping"></a>

### Existing source discovery and scoping

Verifies:

- [Initialization adopts existing configurations by scope](../problem/language-aware-linting.md#initialization-adopts-existing-configurations-by-scope).

Scope:

- Skill-guided agent inspection and Rule updates for established root and nested project lint configurations.

Expected evidence:

- repository evidence supports the adopted source, working-directory, toolchain, format, command, and scope references;
- ordinary project manifests without lint settings are not adopted as lint configurations;
- nested sources do not capture unrelated files, and original project configuration bytes remain unchanged;
- competing candidates are resolved through evidence or user direction, rather than a mandatory Scaffold filename dispatcher; recording references neither installs tools nor proves lint conformance. CLI materialization alone does not demonstrate this adaptive behavior.

<a id="customized-source-preservation-and-initialization-retry"></a>

### Customized source preservation and initialization retry

Verifies:

- [Initialization preserves customized lint guidance on retry](../problem/language-aware-linting.md#initialization-preserves-customized-lint-guidance-on-retry).

Scope:

- Skill-guided preservation and resumption of local Rule source adaptation, distinct from CLI materialization retry.

Expected evidence:

- customized Rules, established source choices, and assets survive initialization; incomplete source adaptation remains visible and resumable, and unchanged starter Rules can receive existing project source references without replacing customized content or claiming completed lint verification.

<a id="lint-repair-and-recheck-interaction"></a>

### Lint repair and recheck interaction

Verifies:

- [Repairs are rechecked without weakening rules](../problem/language-aware-linting.md#repairs-are-rechecked-without-weakening-rules).

Scope:

- Skill-guided repair and real external tool checks for representative JavaScript, TypeScript, and Python violations.

Expected evidence:

- linters detect violations under the selected presets; the agent repairs affected code and inspects the changes; a final non-mutating check demonstrates the resulting state without policy weakening. Passing deterministic fixture checks alone do not demonstrate the agent's adaptive selection and repair behavior.

<a id="tool-failure-reporting"></a>

### Tool failure reporting

Verifies:

- [Unavailable tools do not produce passing evidence](../problem/language-aware-linting.md#unavailable-tools-do-not-produce-passing-evidence).

Scope:

- tool failure outcomes and the agent's interpretation at the execution boundary.

Expected evidence:

- unavailable executables, missing parser or plugin dependencies, and failed invocations produce an explicit unverified result; no unauthorized installation or false pass occurs, and independently completed checks retain their own evidence.
