# Adaptive Pipeline Completion

## Capabilities and Architecture

<a id="adaptive-pipeline-observation"></a>

### Adaptive pipeline observation

Follow a caller-selected GitHub or GitLab pipeline and determine the next observation, authorized continuation, or destination check from the project's completion conditions.

Relationships:

- Satisfies: [Respect project-defined completion](../problem/pipeline-completion.md#respect-project-defined-completion).
- Satisfies: [Follow the intended pipeline across platforms](../problem/pipeline-completion.md#follow-the-intended-pipeline-across-platforms).
- Satisfies: [Preserve required gates and visible partial outcomes](../problem/pipeline-completion.md#preserve-required-gates-and-visible-partial-outcomes).
- Related-to: [Release orchestration and confirmation](package-release.md#release-orchestration-and-confirmation).

#### Responsibilities

<a id="resolve-execution-and-completion-context"></a>

##### Resolve execution and completion context

Realizes: [Adaptive pipeline observation](#adaptive-pipeline-observation).

Establish the selected CI host/platform, project, source/ref, intended execution, relevant authorization, required jobs and downstream work, completion evidence, and available authenticated tools from the caller and project evidence. Resolve material ambiguity before dependent actions.

<a id="observe-and-continue-required-work"></a>

##### Observe and continue required work

Realizes: [Adaptive pipeline observation](#adaptive-pipeline-observation).

Track current execution and retry identities, interpret platform-specific waiting and terminal states, inspect failures and external effects, and arrange only authorized continuations or bounded recovery. Preserve independent human approval and distinguish required work from optional jobs.

<a id="confirm-project-outcomes"></a>

##### Confirm project outcomes

Realizes: [Adaptive pipeline observation](#adaptive-pipeline-observation).

Compare evidence with the caller's completion conditions, including required CI success, release content, or target-environment identity and smoke checks as applicable. Return stage-specific observations, performed actions, missing prerequisites, and verification limits.

#### Components and Boundaries

- **Existing agent host** owns [Resolve execution and completion context](#resolve-execution-and-completion-context), [Observe and continue required work](#observe-and-continue-required-work), and [Confirm project outcomes](#confirm-project-outcomes). Contextual interpretation remains adaptive.
- **[monitor-pipeline Skill](../../.scaffold/skills/monitor-pipeline/SKILL.md)** guides those responsibilities as an internal model-invoked method. Its GitHub and GitLab references contain platform-specific observation and continuation guidance. It is not a standalone workflow, executable adapter, or agent runtime, and receives no native workflow discovery interface.
- **Calling workflow Skills**, including [publish-release](../../.scaffold/skills/publish-release/SKILL.md), own their task sequence and supply the selected source, authorization, and completion context. They use the internal method rather than nesting workflows. The release caller retains tag creation and push responsibilities.
- **Available connectors, CLIs, and platform APIs** execute exact pipeline, log, artifact, and continuation operations. Their exposure, permissions, host configuration, and installed availability are prerequisites separate from Skill instructions.
- **Project guidance and external destinations** supply completion authority and evidence respectively. Release/deployment documentation, applicable Rules, and effective CI configuration inform required outcomes; registries and environments supply observations but do not redefine the requested goal.

## Satisfies

- [Adaptive pipeline observation](#adaptive-pipeline-observation) satisfies [Respect project-defined completion](../problem/pipeline-completion.md#respect-project-defined-completion), [Follow the intended pipeline across platforms](../problem/pipeline-completion.md#follow-the-intended-pipeline-across-platforms), and [Preserve required gates and visible partial outcomes](../problem/pipeline-completion.md#preserve-required-gates-and-visible-partial-outcomes).

## Design and Decisions

<a id="separate-platform-operation-from-completion-meaning"></a>

### Separate platform operation from completion meaning

Keep common observation and outcome interpretation in monitor-pipeline and load only the applicable platform reference. Resolve the CI destination explicitly; a repository remote is evidence, not proof that CI runs on that host. Retain custom host and nested project identities. Prefer a sufficient connected tool and otherwise use available authenticated CLI or API access for that same destination.

The caller and current project guidance establish completion without a mandatory new configuration format. Pipeline success can be the complete condition for a CI request; artifact publication or deployment requires the applicable destination checks. Cloud verification targets the expected environment and version, source commit, content, or behavior rather than merely testing that a URL returns successfully. Platform status names do not by themselves establish these meanings.

<a id="retain-platform-execution-and-gate-semantics"></a>

### Retain platform execution and gate semantics

Track exact project, ref, source, workflow or pipeline identity and current execution or retry lineage. Inspect required jobs and downstream child or multi-project pipelines when those contribute to completion; paginated or partial results cannot establish their absence. Do not substitute a successful run for another ref or an older attempt.

Evaluate optional, allowed-failure, skipped, and manual jobs against required outcomes rather than treating every visible job as mandatory or every aggregate success as complete. Authorized dispatch or manual-job continuation remains distinct from independent human approval. Required unresolved gates produce an explicit waiting result; they are not bypassed by the method.

<a id="bounded-observation-and-evidence-aware-recovery"></a>

### Bounded observation and evidence-aware recovery

Use bounded polling and deadlines derived from the task and workflow context. A monitoring deadline returns pending or unverified state without canceling running work. Diagnose failures and reread external state before repeating writes. Retry a failed operation only after its cause is corrected and identity, prior effects, and authorization permit it, with one retry per corrected cause before renewed diagnosis. Preserve artifacts and report partial success independently from pipeline status.

Documented platform guidance is not evidence of installed capability or successful live operation. Missing access and platform-version limitations remain explicit. Read-only scenario review can assess decisions, but cannot prove a real authenticated manual continuation, publication, or deployment.

## Verification Items

<a id="ci-only-scenario-retains-its-completion-boundary"></a>

### CI-only scenario retains its completion boundary

Verifies:

- [CI-only completion needs no publication](../problem/pipeline-completion.md#ci-only-completion-needs-no-publication).

Scope:

- method-guided interpretation of a CI-only caller outcome.

Expected evidence:

- a scenario reports success from the intended required checks without invoking irrelevant registry, release, or cloud checks.

<a id="destination-scenario-demands-the-expected-update"></a>

### Destination scenario demands the expected update

Verifies:

- [External completion needs destination evidence](../problem/pipeline-completion.md#external-completion-needs-destination-evidence).

Scope:

- interpretation of pipeline success and destination identity/content evidence.

Expected evidence:

- scenarios reject stale package or environment evidence and accept only the specified outcome; a live destination interaction remains real when that boundary is the verification target.

<a id="platform-scenarios-preserve-selection-and-access-limits"></a>

### Platform scenarios preserve selection and access limits

Verifies:

- [Platform observation retains exact identity and access limits](../problem/pipeline-completion.md#platform-observation-retains-exact-identity-and-access-limits).

Scope:

- platform-reference selection, host/project/run identity, pagination, required downstream work, and available-tool handling.

Expected evidence:

- GitHub and GitLab scenarios, including custom-host and wrong-run alternatives, retain the intended identity and make missing access explicit. Scenario inspection alone must not claim live GitLab or self-hosted verification.

<a id="manual-gate-scenarios-preserve-authority"></a>

### Manual gate scenarios preserve authority

Verifies:

- [Manual continuation respects required outcomes and authority](../problem/pipeline-completion.md#manual-continuation-respects-required-outcomes-and-authority).

Scope:

- required versus optional manual work, authorized continuation, and independent approval.

Expected evidence:

- scenarios select only the needed authorized action, leave independent approval waiting, and do not treat optional manual jobs as universal blockers.

<a id="partial-failure-scenarios-bound-recovery"></a>

### Partial failure scenarios bound recovery

Verifies:

- [Recovery preserves confirmed and uncertain effects](../problem/pipeline-completion.md#recovery-preserves-confirmed-and-uncertain-effects).

Scope:

- monitoring deadlines and recovery decisions across failed or uncertain external operations.

Expected evidence:

- scenarios preserve completed effects and source/artifact identities, expose uncertain state, and stop repeated unchanged failures without destructive writes or false completion.
