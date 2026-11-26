# Language-aware Linting

## Intent

Implementation work should start with usable lint guidance without a mandatory configuration-choice step. Scaffold supplies defaults for supported languages, guides the agent to adopt a project's existing configuration during the initialization workflow, and preserves the owner's ability to use and evolve local conventions.

## Actors and Goals

- **Project owner**: retain existing lint conventions or use the supplied defaults, and override or extend configuration sources as the project changes.
- **Developer or coding agent**: identify the languages affected by implementation, correct lint violations, and report reliable verification results.

## Requirements

<a id="language-relevant-lint-guidance"></a>

### Language-relevant lint guidance

The Harness must guide implementation according to the languages in the affected scope, including changes spanning multiple languages. Its initial defaults must support JavaScript, TypeScript, and Python, and project owners must be able to add language support and update the supplied guidance without depending on a new Scaffold release.

Relationships:

- Related-to: [Phase-relevant guidance consumption](selective-guidance-consumption.md#phase-relevant-guidance-consumption).
- Related-to: [Project-local Project Rule collection](knowledge-authority-and-customization.md#project-local-project-rule-collection).

<a id="explicit-lint-configuration-choice"></a>

### Explicit lint configuration choice

The Harness must provide active project-local lint defaults without requiring an initial user selection. During agent-run initialization, established existing project lint configurations must replace the corresponding starter source references for their applicable scopes, while the original configurations and customized local Rules remain preserved. The user must retain the ability to explicitly override a source for the project or current task. After initialization, discovering another configuration or encountering an unusable active source must not silently switch that source or merge in defaults.

Relationships:

- Related-to: [Project-local active Harness authority](knowledge-authority-and-customization.md#project-local-active-harness-authority).

<a id="lint-conformant-implementation-and-honest-evidence"></a>

### Lint-conformant implementation and honest evidence

The implementation guidance must enable the executing agent to repair code against the selected lint configuration and verify the result. Repairs must preserve accepted behavior and must not weaken lint rules merely to obtain a passing result. Reporting must distinguish a completed passing check, remaining violations, and checks that could not be completed because configuration, tools, dependencies, or applicable coverage are unavailable.

Relationships:

- Related-to: [Accepted-change lifecycle](change-lifecycle-and-reconciliation.md#accepted-change-lifecycle).

## Acceptance Criteria

<a id="mixed-language-changes-use-relevant-guidance"></a>

### Mixed-language changes use relevant guidance

For:

- [Language-relevant lint guidance](#language-relevant-lint-guidance)

Given:

- an implementation affects JavaScript, TypeScript, and Python files in a project with unrelated files outside the change.

When:

- the agent establishes and verifies the implementation scope.

Then:

- all affected languages are identified and their applicable lint guidance is considered;
- unrelated languages are not treated as required lint targets solely because they exist in the repository; and
- unavailable guidance or uncovered affected files are reported rather than represented as verified.

<a id="local-language-support-can-be-extended"></a>

### Local language support can be extended

For:

- [Language-relevant lint guidance](#language-relevant-lint-guidance)

Given:

- a project owner supplies local guidance for another language or revises existing language guidance.

When:

- implementation affects that language.

Then:

- the agent uses the applicable local guidance without requiring a Scaffold package update or treating the installed bundle as runtime authority.

<a id="initialization-uses-presets-when-project-configurations-are-absent"></a>

### Initialization uses presets when project configurations are absent

For:

- [Explicit lint configuration choice](#explicit-lint-configuration-choice)

Given:

- a project has no established existing lint configuration and no customized local language Rule.

When:

- the initialization workflow establishes its Rule baseline.

Then:

- the local language Rules reference the supplied local presets as their active sources, without an `unselected` state or mandatory user choice; and
- retaining a default source does not install a linter or establish a passing check of project code.

<a id="initialization-adopts-existing-configurations-by-scope"></a>

### Initialization adopts existing configurations by scope

For:

- [Explicit lint configuration choice](#explicit-lint-configuration-choice)

Given:

- existing project lint configurations are established by repository evidence at the root or within nested project scopes; and
- the relevant language Rules are new or unchanged starter guidance.

When:

- the agent establishes lint sources during the initialization workflow.

Then:

- the Rules reference the established project configurations for their applicable scopes, including the working-directory, toolchain, configuration-format, and command context needed for later invocation;
- nested configuration scopes do not replace sources for unrelated files;
- original project configurations remain unchanged, and recording a source does not itself claim lint verification;
- the agent resolves competing candidates using repository evidence and applicable tool conventions, and surfaces material ambiguity for user direction rather than silently choosing a source; and
- files without a more specific adopted source retain their applicable root source or supplied local preset.

<a id="initialization-preserves-customized-lint-guidance-on-retry"></a>

### Initialization preserves customized lint guidance on retry

For:

- [Explicit lint configuration choice](#explicit-lint-configuration-choice)

Given:

- a project has customized local language Rules or preset assets, or initialization previously stopped before completion.

When:

- the initialization workflow starts or resumes its Rule-baseline work.

Then:

- customized local sources, Rules, and assets are preserved;
- unchanged starter Rules can receive initial source resolution without overriding established user choices; and
- incomplete source resolution remains visible and resumable without claiming lint verification or silently replacing local choices.

<a id="selected-preset-or-project-configuration-is-used"></a>

### Selected preset or project configuration is used

For:

- [Explicit lint configuration choice](#explicit-lint-configuration-choice)

Given:

- supplied presets and an existing project lint configuration are both available; and
- the user explicitly selects one of those sources for the affected language and scope.

When:

- the agent invokes lint verification.

Then:

- it uses the selected source;
- selecting a supplied preset does not silently activate the existing project configuration; and
- selecting an existing configuration does not silently merge or substitute the supplied preset.

<a id="missing-source-choice-or-invalid-source-stays-unverified"></a>

### Missing source choice or invalid source stays unverified

For:

- [Explicit lint configuration choice](#explicit-lint-configuration-choice)

Given:

- customized guidance has no resolvable source, or the active source is missing or cannot be loaded. This is an exceptional condition rather than the supplied default state.

When:

- the agent reaches work dependent on lint configuration.

Then:

- it reports the unresolved choice or source failure and requests the needed user direction;
- it does not select an alternative source or report lint success; and
- independent work can continue while dependent lint work remains unresolved.

<a id="repairs-are-rechecked-without-weakening-rules"></a>

### Repairs are rechecked without weakening rules

For:

- [Lint-conformant implementation and honest evidence](#lint-conformant-implementation-and-honest-evidence)

Given:

- affected source files contain violations under the active configuration; and
- the required linter and dependencies are available.

When:

- the agent implements and verifies the change.

Then:

- it corrects violations within the accepted change scope, inspects the resulting changes, and reruns a non-mutating lint check;
- it preserves accepted behavior and does not disable rules or broaden exclusions solely to make the check pass; and
- its report identifies the configuration, checked scope, and observed result, including any remaining violations or coverage limits.

<a id="unavailable-tools-do-not-produce-passing-evidence"></a>

### Unavailable tools do not produce passing evidence

For:

- [Lint-conformant implementation and honest evidence](#lint-conformant-implementation-and-honest-evidence)

Given:

- a configuration is active, but the linter, a required dependency, or the tool invocation is unavailable or fails before completing the check.

When:

- the agent attempts lint verification.

Then:

- it reports the obstacle and affected unverified scope;
- it does not claim success or install tools without applicable authorization; and
- evidence for independently completed checks remains distinguishable from incomplete verification.
