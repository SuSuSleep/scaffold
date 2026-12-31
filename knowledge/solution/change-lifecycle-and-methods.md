# Change Lifecycle and Method Boundaries

> Evidence source: [`.scaffold/skills/`](../../.scaffold/skills/) and [`.scaffold/agent-guide.md`](../../.scaffold/agent-guide.md), inspected 2026-11-17.

## Capabilities and Architecture

<a id="accepted-change-lifecycle-management"></a>

### Accepted-change lifecycle management

Guide meaningful work from project initialization through change definition, iterative Project Knowledge reconciliation, consolidated conflict clarification after independent work, automatic acceptance after clean independent review, appropriate downstream routing, implementation, verification, knowledge update, artifact evolution, and explicit migration when ordinary replacement is insufficient.

Relationships:

- Satisfies: [Accepted-change lifecycle](../problem/change-lifecycle-and-reconciliation.md#accepted-change-lifecycle).

#### Responsibilities

<a id="workflow-lifecycle-definition"></a>

##### Workflow lifecycle definition

Realizes: [Accepted-change lifecycle management](#accepted-change-lifecycle-management)

Define lifecycle phases, entry conditions, and required outcomes for project initialization, evidence-led change definition, Project Knowledge reconciliation, implementation, knowledge updates, reconstruction, learning, local Harness evolution, update adoption review, and migration.

Relationships:

- Related-to: [Incremental brownfield reconstruction](../problem/knowledge-reconstruction-and-learning.md#incremental-brownfield-reconstruction).
- Related-to: [Evidence-based durable learning](../problem/knowledge-reconstruction-and-learning.md#evidence-based-durable-learning).
- Related-to: [Evidence-based knowledge reconstruction](default-artifacts.md#evidence-based-knowledge-reconstruction).
- Related-to: [Finding-to-knowledge learning](default-artifacts.md#finding-to-knowledge-learning).

<a id="acceptance-gate-enforcement"></a>

##### Acceptance-gate enforcement

Realizes: [Accepted-change lifecycle management](#accepted-change-lifecycle-management)

Require `reconcile-project-change` to obtain a clean independent review of candidate Project Knowledge, collect unresolved conflicts or material ambiguities for consolidated user direction after independent work, holding dependent work for actual answers, and route a clean candidate to acceptance and implementation when applicable. A writer cannot accept its own change and a reviewer cannot modify the candidate it reviews.

#### Components and Boundaries

See Shared Architecture for component assignments and interaction boundaries.

<a id="method-flexible-work-guidance"></a>

### Method-flexible work guidance

Support reusable methods without allowing a model-invoked Skill to redefine a workflow Skill's sequence and required outcomes.

Relationships:

- Satisfies: [TDD by default with local policy ownership](../problem/change-lifecycle-and-reconciliation.md#tdd-by-default-with-local-policy-ownership).

#### Responsibilities

Uses shared Responsibilities [Reusable method guidance](#reusable-method-guidance) defined in Shared Architecture.

#### Components and Boundaries

See Shared Architecture for component assignments and interaction boundaries.

<a id="context-and-impact-collection"></a>

### Context and impact collection

Provide reusable guidance for collecting evidence, deriving supported conclusions for a caller-defined decision or outcome, and tracing the direct and consequential effects of a specified change, with the caller selecting relevant content and completion criteria.

#### Responsibilities

Uses shared Responsibilities [Reusable method guidance](#reusable-method-guidance) defined in Shared Architecture.

#### Components and Boundaries

See Shared Architecture for component assignments and interaction boundaries.

<a id="project-knowledge-reconciliation"></a>

### Project Knowledge reconciliation

Converge a proposed Project Knowledge delta through separate fresh writer and reviewer subagent executions, using Git to distinguish the accepted baseline from candidate knowledge.

#### Responsibilities

<a id="candidate-state-boundary"></a>

##### Candidate-state boundary

Realizes: [Project Knowledge reconciliation](#project-knowledge-reconciliation)

Use a recorded Git baseline for accepted Project Knowledge and the current Project-Knowledge diff for the candidate state. Preserve findings as review output rather than as inherited reviewer confidence.

Relationships:

- Related-to: [Git-backed candidate-state boundary](../governance/product-operating-boundaries.md#git-backed-candidate-state-boundary).

#### Components and Boundaries

See Shared Architecture for component assignments and interaction boundaries.

### Shared Architecture

#### Responsibilities

<a id="reusable-method-guidance"></a>

##### Reusable method guidance

Realizes: [Method-flexible work guidance](#method-flexible-work-guidance) and [Context and impact collection](#context-and-impact-collection)

Provide concise Skills for methods such as context collection, change impact analysis, TDD under the active local policy, and verification without embedding project policy or complete lifecycle logic in a Skill. Context collection takes its target, completion criteria, and applicable scope and authority constraints from its caller, and returns source-located observations, evidence-linked inferences with rationale and material conditions, limits, and a completion assessment. Supported conclusions are distinguished from unverified hypotheses, and insufficient evidence does not require an inference. The external agent host executes these adaptive methods; the Skill supplies guidance rather than an independent runtime.

Relationships:

- Related-to: [Agent-mediated semantic validation](../governance/product-operating-boundaries.md#agent-mediated-semantic-validation).
- Related-to: [Adaptive behavior guidance](hybrid-agent-tool-architecture.md#adaptive-behavior-guidance).
- Related-to: [Phase-relevant guidance discovery](governance-context-resolution.md#phase-relevant-guidance-discovery).
- Related-to: [Language-aware lint conformance](language-aware-linting.md#language-aware-lint-conformance) provides implementation-time language detection, resolution of defaults or sources established by the `initialize-project` workflow, explicit overrides, repair, and verification through the supporting `lint-code` Skill.

#### Components and Boundaries

- **Project-local workflow Skills in `.scaffold/skills/`** are assigned-to [Workflow lifecycle definition](#workflow-lifecycle-definition), [Acceptance-gate enforcement](#acceptance-gate-enforcement), and [Candidate-state boundary](#candidate-state-boundary). Their user interfaces define the normal Project Knowledge path: define, reconcile candidate knowledge, complete independent work and consolidate unresolved decisions for the user without assuming answers, automatically accept a clean candidate, and implement when needed, as well as specialized work categories. The update-review workflow examines the two-way package candidate diff, explains additions and behavioral changes, and discusses material adoption choices with the project owner.
- **`explore-change-proposals`** supplies [Reusable method guidance](#reusable-method-guidance) for independent exploration within `define-change`. The host provides delegation and isolated contexts. The Supporting Skill has no public entry.
- **`.scaffold/skills/collect-context/`**, **`.scaffold/skills/analyze-change-impact/`**, **`.scaffold/skills/analyze-knowledge-impact/`**, **`.scaffold/skills/analyze-rule-conflicts/`**, **`.scaffold/skills/implement-with-tdd/`**, and **`.scaffold/skills/verify-change/`** are project-local model-invoked Skills assigned-to [Reusable method guidance](#reusable-method-guidance). The installed package supplies corresponding candidate Skills only for initialization and update review.
- **The project-local agent guide** owns the shared convention for selecting workflows from their descriptions, loading full Skill instructions before use, loading applicable declared dependencies, and supplying Scaffold policy to their callers. It retains a linked workflow-name inventory for discovery. Workflow and tactical Skills depend on that convention rather than maintaining separate copies.
- [Skill composition](skill-composition.md) permits direct reuse across both roles. The host checks each phase's required outcomes and applicable Rule obligations, including required methods such as TDD.

## Satisfies

- [Accepted-change lifecycle management](#accepted-change-lifecycle-management) satisfies:
  - [Accepted-change lifecycle](../problem/change-lifecycle-and-reconciliation.md#accepted-change-lifecycle)
  - [Independent proposals for ambiguous changes](../problem/change-lifecycle-and-reconciliation.md#independent-proposals-for-ambiguous-changes)
  - [Settle shared design before assigning work](../problem/change-lifecycle-and-reconciliation.md#settle-shared-design-before-assigning-work)
- [Method-flexible work guidance](#method-flexible-work-guidance) satisfies:
  - [Accepted-change lifecycle](../problem/change-lifecycle-and-reconciliation.md#accepted-change-lifecycle)
  - [TDD by default with local policy ownership](../problem/change-lifecycle-and-reconciliation.md#tdd-by-default-with-local-policy-ownership)
  - [Settle shared design before assigning work](../problem/change-lifecycle-and-reconciliation.md#settle-shared-design-before-assigning-work)
  - [Demonstrate compliance with module boundaries](../problem/change-lifecycle-and-reconciliation.md#demonstrate-compliance-with-module-boundaries)
  - [Account for every affected obligation](../problem/change-lifecycle-and-reconciliation.md#account-for-every-affected-obligation)
- [Context and impact collection](#context-and-impact-collection) supports [Accepted-change lifecycle management](#accepted-change-lifecycle-management) and [Method-flexible work guidance](#method-flexible-work-guidance).
- [Project Knowledge reconciliation](#project-knowledge-reconciliation) satisfies:
  - [Independently reconciled Project Knowledge](../problem/change-lifecycle-and-reconciliation.md#independently-reconciled-project-knowledge)

## Design and Decisions

The entries in this section are Decisions; explicitly superseded entries remain historical.

<a id="starter-tdd-policy-in-a-local-rule"></a>

### Starter TDD policy in a local Rule

Supply `verification.tdd` in the distributed Rule collection so newly adopting projects receive an active test-first policy without an additional user request. The agent guided by `initialize-project` retains that baseline while reviewing explicit project alternatives and conflicts. The `implement-change` workflow resolves it before realization, and the host follows the existing `implement-with-tdd` method when the Rule applies. Test scope, test-first sequencing, and exception procedures belong to the local Rule and method Skill rather than being duplicated in durable knowledge.

Keeping the requirement in a replaceable Rule preserves local policy ownership and method-flexible workflows. The host performs adaptive implementation and interprets test outcomes; the Skill provides instructions, and existing test tools execute checks. CLI materialization copies guidance without running tests or enforcing a deterministic TDD gate. Existing initialized projects receive this as a candidate for deliberate update adoption; a package update does not silently replace their policy.

<a id="workflow-skill-owns-outcomes-model-invoked-skill-owns-method"></a>

### Workflow Skill owns outcomes; model-invoked Skill owns method

Workflow Skills own sequence, phase intent, entry conditions, and completion outcomes; their workflow role does not require explicit user invocation. Model-invoked Skills are tactical, reusable method guidance. For context collection, the caller selects the search content and defines sufficient evidence; the reusable method does not select a Scaffold source inventory or redefine the caller's assignment. The agent guide resolves Scaffold-specific authority, applicable guidance, and invocation policy; applicable Project Rules supply operational knowledge-classification policy. Workflow and method Skills retain task-specific outcomes and relevant-guidance declarations without restating Model/Schema authority, classification procedures, or the default knowledge taxonomy. This keeps a project free to require or replace an implementation method without creating hidden workflow branches or changing the intended work result. Project Knowledge review is read-only and feeds reconciliation; artifact and Rule evolution retain their own workflow Skills.

Returning an inference from context collection does not accept it as Project Knowledge. A proposed durable knowledge change still follows reconciliation and independent review; the lookup result supplies evidence and reasoning to its caller rather than acceptance authority.

<a id="description-led-workflow-selection"></a>

### Description-led workflow selection

Realizes: [Workflow lifecycle definition](#workflow-lifecycle-definition).

Use each workflow's `SKILL.md` frontmatter `description` to guide the existing agent host's contextual workflow selection. Descriptions state applicability and meaningful boundaries with adjacent workflows so that the agent can distinguish their responsibilities before loading full instructions. Prefer descriptions exposed by the host; when the host does not expose them, read the project-local workflow descriptions. Read the selected Skill's full body before applying it. Selection remains adaptive agent behavior. Within a task, each caller follows its own [direct declarations and local loading](skill-composition.md#direct-declarations-and-local-loading) and the applicable shared guidance and Rules.

The agent guide keeps a plain linked inventory of workflow names, including update adoption, rather than repeating request descriptions or a request-to-workflow table. This preserves a visible entry point while keeping applicability with the Skill that owns it. The trade-off is reliance on useful, distinct descriptions and a local-read fallback when native host discovery does not expose them. Shared lifecycle, authority, and internal-Skill loading policy remains in the guide.

Workflow role and invocation policy are separate concerns: normal automatic selection and explicit user invocation remain available. Preserve the existing interface-bearing workflow classification and discovery-link convention in [Workflow discovery against local Skills](cli-and-guidance.md#workflow-discovery-against-local-skills); this selection design adds no role field, invocation flag, CLI behavior, or host adapter.

<a id="git-backed-candidate-knowledge-and-independent-reconciliation"></a>

### Git-backed candidate knowledge and independent reconciliation

Self-verification cannot supply independent knowledge acceptance. Only the reconciliation coordinator applies the clean-review result. `update-knowledge` and `review-change` stay internal to those specific assignments.

The agent following `initialize-project` or `migrate-project` hands sufficiently defined, authorized knowledge proposals to `reconcile-project-change`, including any durable [migration crosswalk](knowledge-architecture.md#explicit-model-migration-crosswalks). First establish a Git baseline representing accepted knowledge. If unavailable, retain the proposal and identify the missing evidence without assuming an empty baseline or creating an initial commit automatically. Continue independent setup.

For Project Knowledge, reconciliation records a Git baseline that represents the accepted state and reviews the candidate Project-Knowledge diff against that baseline. Every writer and reviewer iteration uses a fresh subagent context; the two roles must be distinct. “Fresh” means the cleanest available context: the agent independently reads the current repository and receives findings as evidence, not the previous agent’s confidence. For a confirmed design, review checks fidelity, completeness, classification, relationships and consistency against the decision and applicable evidence. A different design preference alone is outside review. A reviewer-discovered conflict or material ambiguity, including one missed in an earlier phase, makes the candidate `NOT ACCEPTABLE` until authoritative evidence resolves it or the user provides direction. When user direction is needed, the executing host collects the questions and their dependencies while completing independent analysis, candidate changes, and review within the requested scope. The writer preserves unresolved baseline portions or explicit candidate uncertainty; the reviewer continues all independent checks and returns the complete available findings rather than stopping at the first question. Neither role may assume an unanswered owner decision or extend dependent inferences, edits, or next-level questions from it. At the point where no further independent work remains, the host presents the currently answerable questions together, identifying evidence, viable alternatives and effects, affected candidate knowledge, and blocked work. If an unresolved scope or authority choice blocks all work, that point is reached immediately. The answer refreshes reconciliation context and begins a fresh writer/reviewer iteration. Partial answers release only the portions with settled prerequisites; silence, elapsed time, or a proposed default is not an answer. Blocking conflicts and unresolved ambiguities remain non-accepted. A clean independent review automatically accepts the candidate; `REVIEW_UNAVAILABLE` remains an operational result rather than an acceptance state. On completion, the workflow shows the changed Project Knowledge records and a concise semantic delta, while Git remains available for detailed inspection.

<a id="evidence-led-definition-and-non-mutating-handoff"></a>

### Evidence-led definition and non-mutating handoff

`define-change` guides the main agent whenever the proposed change is materially ambiguous, including features, architecture decisions and repairs requiring new intent. Use applicable [Bug and Feature standards](issue-creation.md#shared-issue-definition-standards) and prior diagnosis to establish current behavior, interactions and evidence. Reuse supported choices. For open design questions the Workflow directly declares `explore-change-proposals`. By default the main agent gives two read-only proposal agents the same intent, scope, evidence and pending decisions in separate fresh contexts. It may add a third on request or for a distinct perspective. Each returns its proposal, reasoning, trade-offs and questions to the main agent. Keeping proposals private from peers throughout avoids anchoring and peer review overhead.

Only the main agent communicates with the owner. It checks facts against the repository, active knowledge, Rules and tools, merges equivalent questions and asks all newly answerable material questions together. It shares confirmed answers and updates with every proposal agent, including those that did not ask, without exposing peer proposals. Each revisits only affected conclusions. Unanswered choices block dependent reasoning and questions. The main agent compares supported options, reports convergence and recommends a direction for the owner without voting or adding an approval gate.

Honor explicit single-agent requests. If delegation or isolation is unavailable or results are partial, disclose the limitation and continue with supported work, claiming only actual independent contributions. Direct reports go to `create-issue` and diagnosis alone to `fix-bug`. A sufficiently defined proposal can proceed to requested preparation or authorized reconciliation without repeating exploration.

Return the proposed scope, non-goals, sources and revision, current observations, design and alternatives, dependencies, material risks, acceptance scenarios, [knowledge impact](#knowledge-impact-before-candidate-edits) and pending decisions. Definition makes no knowledge, implementation, Git or tracker changes. Owner confirmation settles the proposal. For formal issue work the same main agent continues with [development preparation](task-specific-change-workflows.md#reusable-feature-preparation) within authority. Only a fresh `update-knowledge` writer within `reconcile-project-change` may change candidate knowledge before independent review.

<a id="shared-contracts-and-local-design"></a>

### Shared contracts and local design

The main agent following `define-change` develops the selected option at module level. Concentrate on decisions where two implementations could disagree. Reuse a versioned contract when it applies, explaining any differences. For each affected boundary establish the following as applicable.

- Identify the owner of behavior and data, its public entry points, allowed dependency direction, private state and prohibited access. Map each responsibility to an existing or proposed package, module or equivalent unit. Explain why an existing unit fits or consider a submodule for an independent responsibility.
- State inputs, results, errors, call order and compatibility with older callers or stored data. Describe legal state changes, write and commit points and invariants under concurrency, retries and partial completion.
- Trace each material failure to the handling layer, caller observation, downstream actions that must stop and recovery path.

Specify a function's signature, return, error type or effect order when it changes a shared guarantee or the module description still admits incompatible implementations. This keeps the owner's decision focused on observable differences. Preserve durable responsibilities, contracts, rationale and verification expectations under the active Model and Schema. The applicable Solution Template can prompt for these details without requiring an inventory of private methods or a new record type.

The Worker following `implement-change` checks the working revision and completes local module, file, execution order, test and necessary function choices in the Task Brief before production edits. A shared conflict goes to the main agent with its effects and dependent work held. Run mandatory architecture and import checks and retain results. Where automation is absent or misses dynamic dependencies, disclose the limit and inspect actual dependency paths, runtime evidence or the diff. Retain any remaining uncertainty.

<a id="explicit-specialization-update-adoption-and-migration"></a>

### Explicit specialization, update adoption, and migration

A substantially different work category receives an explicit additional workflow Skill rather than implicit inheritance or conditional complexity. An update-review Skill is an owner-facing adoption conversation: it analyzes what candidate artifacts add or change, what the project retains or loses by keeping local content, and whether each material difference serves the project's actual Harness needs. It asks the owner to choose `adopt`, `adapt`, `keep`, `retire`, or `defer`; it does not automatically merge. When an adopted Scaffold change requires durable semantic adaptation, migration is a deliberate project-owned workflow Skill rather than an automatic semantic rewrite.

The [defect and feature task workflows](task-specific-change-workflows.md#task-specific-change-execution) reuse applicable diagnosis, design and preparation evidence. Each directly declares `implement-change` for authorized implementation. The original Worker executes it in the same session. Definition supplies observable acceptance conditions. The main agent establishes [verification scenarios and ownership](task-specific-change-workflows.md#plan-scenarios-before-choosing-test-details) before plan confirmation. Once the basis is accepted and applicable prerequisites hold, the Worker follows `implement-change` for concrete test design, execution and technical verification, including `implement-with-tdd` when required and `verify-change`. The Worker resumes the specialized Workflow with the brief and results to assess task acceptance and report within scope.

<a id="accepted-intent-can-support-bounded-restoration"></a>

### Accepted intent can support bounded restoration

As a public entry or a declared dependency, `implement-change` requires implementation authority and an applicable, available accepted basis. It may realize a newly accepted delta or implement work fully covered by an existing unambiguous accepted behavior/design baseline, including bounded restoration and a sufficiently specified previously accepted feature. Retain accepted source locators and Git baseline, task-specific evidence, applicability review, selected scope, and verification boundaries. The evidence is diagnostic for a repair and scenario/collaboration/design evidence for a feature. A goal or requirement alone is insufficient when material realization choices remain unsettled. This reuses existing acceptance; it grants no authority to redefine expected behavior from a bug label, current code, tests, or agent confidence. New or conflicting intent, a material design choice/change, or important new durable reasoning returns through independent reconciliation before dependent implementation. When the accepted basis fully covers the work and no material delta remains, do not create an empty or nominal knowledge document or reconciliation pass merely to satisfy an entry condition.

For every issue implementation, including a bounded restoration, verify [formal preparation](task-specific-change-workflows.md#publish-the-accepted-knowledge-baseline) before starting. This applies to public entry, handoffs and declared reuse. A direct request that cites an issue as context uses the equivalent design and verification checks in its Task Brief without requiring tracker work or a remote preparation branch.

Independent `implement-change` returns the [tested commit, technical evidence and limits](task-specific-change-workflows.md#task-completion-requires-specific-evidence-and-original-authority) through the original channel, even with an issue reference. It assigns no reporter. When composed, the task-specific workflow resumes after implementation to check the original defect condition or feature acceptance and interactions, reuse the actual unit, integration and regression evidence for the tested commit without a second technical verification pass, and return unresolved outcomes. A diagnosis or proposal is not completion. The [task handoff design](task-specific-change-workflows.md#accepted-baselines-and-new-knowledge-follow-distinct-paths) defines how the brief and pending dependencies survive these transitions.

<a id="coverage-from-intent-to-observed-evidence"></a>

### Coverage from intent to observed evidence

The main agent starts with the commitments and impact of the change. The Worker checks that scope against the working revision before implementation and the actual diff and call paths during `verify-change`. Trace obligations using local concepts and locators. Changed files and existing tests help find effects but cannot define the full scope.

Under the default Model trace each Requirement through its Acceptance Criteria and Verification Items to planned checks and actual evidence. Each normal item has one primary criterion. Include every item needed to demonstrate it. One test can contribute to several obligations when each observation is identified separately. Link design constraints, invariants and Rules directly to checks and evidence without inventing product criteria.

If a separate item is missing, cite the accepted source, revision, criterion and check in the plan. The source must establish equivalent scope, required real interactions and expected evidence. Reuse that basis without a nominal edit or change to K. Missing, conflicting or materially ambiguous expectations go back to definition and independent reconciliation for affected work. Code and passing tests cannot settle them.

Record unrelated historical gaps separately with the reason for exclusion. Bring them into scope when the actual change reaches them. For any adjustment retain the reason, source and affected checks. Resolve material changes through the original decision process. Never erase a failed case, weaken the criterion or substitute the interaction being tested to obtain a pass. A local check may proceed against an accepted contract before its provider is complete if the plan preserves the owner and timing of real integration.

The same Worker uses `verify-change` within `implement-change` to [judge actual results](task-specific-change-workflows.md#task-completion-requires-specific-evidence-and-original-authority). Keep the plan separate from test code, run output and reports. Preserve the commit, environment, observations, original evidence and owner per check. Reuse only evidence still valid for the same target, scope and environment.

<a id="small-evidence-driven-skill-set"></a>

### Small, evidence-driven Skill set

Supporting Skills remain reusable within both Workflow and Supporting Skills. A new Skill is added only when an activity needs independent reusable guidance; candidate activities may remain represented by workflow phases or existing Skills rather than proliferating overlapping artifacts.

`analyze-change-impact` traces the direct and consequential effects of a specified proposed change and identifies necessary implementation, verification, or knowledge follow-up. Its caller supplies the change, scope, impact question, and applicable evidence constraints. This boundary keeps dependency tracing distinct from methods for root-cause analysis, safe generalization, performance measurement, option or adoption evaluation, and conflict analysis. Those activities use their own applicable methods; different subjects or qualitative versus quantitative results do not by themselves require separate Skills.

Change definition, candidate knowledge writing, implementation, artifact evolution, and migration use this method to identify affected elements and consistency work. Update adoption separates candidate-change effects from project-specific trade-offs and owner decisions; `analyze-rule-conflicts` retains Rule conflict analysis. Finding learning retains root-cause and generalization outcomes without assigning them to change impact analysis. Independent review may use change impact tracing to inspect dependent knowledge, while semantic and representation review remain the reviewer's responsibility.

<a id="knowledge-impact-before-candidate-edits"></a>

### Knowledge impact before candidate edits

The agent uses the read-only `analyze-knowledge-impact` method to translate proposed changes and relevant findings from `analyze-change-impact` into a knowledge proposal. It applies [operational knowledge-space partitioning](../problem/knowledge-authority-and-customization.md#operational-knowledge-space-partitioning) under the active Model and Rules. It searches the accepted baseline by meaning, checks representation against the active Schema and applicable Templates, and traces dependent records and relationships that could become stale.

For each affected claim or relationship, the handoff identifies the source and locator where available, current and proposed meaning, evidence and rationale. Create can add an object within an existing subject. Update revises an existing object. Supersede identifies the replacement and dependent references. Reuse cites applicable accepted knowledge that remains valid. No Impact explains why the work has no durable consequence. These are recommendations in a working brief. Insufficient evidence leaves the affected decision open with its prerequisite and dependent work identified.

`define-change` supplies this analysis for preparation or reconciliation. Recheck only missing or invalidated conclusions during preparation. The reconciliation writer rechecks the proposal against the accepted Git baseline and current candidate before editing with `update-knowledge`. The analysis itself neither writes nor accepts knowledge. Under the default Model, the handoff preserves the primary Requirement for each Acceptance Criterion and the target, scope and expected evidence of each Verification Item. Concrete tests belong to implementation.

## Verification Items

<a id="starter-tdd-policy-materialization"></a>

### Starter TDD policy materialization

Verifies:

- [New adoption receives the TDD baseline](../problem/change-lifecycle-and-reconciliation.md#new-adoption-receives-the-tdd-baseline).

Scope:

- package contents and ordinary materialization of the local default Rule.

Expected evidence:

- an extracted package supplies the TDD Rule to a newly initialized project without executing tests or overwriting customized local Rule content.

<a id="initialization-retains-the-tdd-default"></a>

### Initialization retains the TDD default

Verifies:

- [New adoption receives the TDD baseline](../problem/change-lifecycle-and-reconciliation.md#new-adoption-receives-the-tdd-baseline).

Scope:

- agent execution of the initialization Rule-baseline phase.

Expected evidence:

- the host retains the supplied TDD policy without an opt-in question or an unsupported inference from existing test files. Copying or inspecting Skill text alone does not establish this adaptive result.

<a id="default-test-first-implementation"></a>

### Default test-first implementation

Verifies:

- [Behavior changes follow the test-first default](../problem/change-lifecycle-and-reconciliation.md#behavior-changes-follow-the-test-first-default).

Scope:

- host-guided software implementation and actual test-tool outcomes under the default policy.

Expected evidence:

- A setup error in an integration run leaves test-first evidence incomplete. After recovery, tool output and edit history show both unit and integration failures caused by the missing behavior before production edits and passes after them. The integration check crosses the actual boundary. Unavailable prerequisites remain visible. Non-behavior changes require only applicable checks.

<a id="local-testing-policy-customization"></a>

### Local testing policy customization

Verifies:

- [Explicit local testing policy remains owned by the project](../problem/change-lifecycle-and-reconciliation.md#explicit-local-testing-policy-remains-owned-by-the-project).

Scope:

- agent resolution of explicit project testing policy during initialization or Rule evolution.

Expected evidence:

- an explicit local alternative is preserved or deliberately reconciled, genuine conflicts are surfaced, and test structure alone does not replace the starter policy.

<a id="project-knowledge-reconciliation-gate"></a>

### Project Knowledge reconciliation gate

Verifies:

- [Accepted changes are reviewed before downstream work](../problem/change-lifecycle-and-reconciliation.md#accepted-changes-are-reviewed-before-downstream-work).

Scope:

- independent review as the gate before downstream implementation routing, with consolidated clarification after independent work and no acceptance while material questions remain unresolved.

Expected evidence:

- A proposed Project Knowledge delta is reconciled through distinct fresh writer and reviewer subagents; a clean review automatically accepts it before any implementation begins.

<a id="method-boundary"></a>

### Method boundary

Verifies:

- [Accepted changes are reviewed before downstream work](../problem/change-lifecycle-and-reconciliation.md#accepted-changes-are-reviewed-before-downstream-work).

Scope:

- description-led workflow selection and separation between Workflow outcomes and project-selected methods.

Expected evidence:

- A Skill-guided scenario selects an applicable workflow using host-exposed descriptions or the local-description fallback, reads its full instructions before use, and respects each caller’s direct declarations and role-specific restrictions. The guide exposes linked workflow names without a duplicate request-routing table. Instruction inspection alone does not demonstrate adaptive selection.
- A Project Rule can require a method without changing a Workflow's required outcome.
- Changes confined to Model/Schema authority resolution or classification policy are made in the guide and applicable Rules without copying those policies into Workflow or method Skills. Task-specific review, representation, migration, and lifecycle outcomes remain explicit.

<a id="independent-proposal-rounds"></a>

### Independent proposal rounds

Verifies:

- [The owner resolves shared questions once](../problem/change-lifecycle-and-reconciliation.md#the-owner-resolves-shared-questions-once).

Scope:

- Actual host delegation, clarification and comparison for feature, architecture and changed repair intent.

Expected evidence:

- Two fresh read-only agents receive the same brief by default, with a third on request or for an additional perspective. Only the main agent asks the owner, after resolving facts and grouping equivalent questions.
- A partial answer reaches every agent, including one that did not ask. Agents revisit only affected conclusions, leave unresolved dependencies pending and neither see nor review peer proposals. The recommendation explains genuine trade-offs or convergence without implying acceptance.

<a id="limited-proposal-coverage"></a>

### Limited proposal coverage

Verifies:

- [Proposal coverage is explicit](../problem/change-lifecycle-and-reconciliation.md#proposal-coverage-is-explicit).

Scope:

- single-agent direction, unavailable delegation and incomplete returns during definition.

Expected evidence:

- An explicit opt-out prevents delegation. Missing isolation or responses are reported, and the main agent continues available analysis without simulating independent work.

<a id="definition-to-reconciliation-mutation-boundary"></a>

### Definition-to-reconciliation mutation boundary

Verifies:

- [Accepted changes are reviewed before downstream work](../problem/change-lifecycle-and-reconciliation.md#accepted-changes-are-reviewed-before-downstream-work).

Scope:

- evidence-led change definition, non-mutating proposal handoff, and reconciliation-owned candidate knowledge mutation.

Expected evidence:

- `define-change` traces the proposal and acceptance conditions to project evidence without modifying files, branches or issues. A confirmed proposal passes to the same main agent for requested preparation or directly to authorized reconciliation. Exploration is not repeated. Only a fresh `update-knowledge` writer within `reconcile-project-change` mutates the candidate before independent review.
- Given a changed obligation, the agent identifies a new criterion in the existing subject, its owner and affected verification expectations. The writer detects any intervening changes to those records before applying the proposal.
- Given a restoration covered by accepted intent, the agent cites reusable sources without proposing redundant edits. It distinguishes a mechanical change with no durable effect from a missing baseline that prevents a supported conclusion.

<a id="review-conflict-decision-routing"></a>

### Review-conflict decision routing

Verifies:

- [Project Knowledge is independently reconciled](../problem/change-lifecycle-and-reconciliation.md#project-knowledge-is-independently-reconciled).

Scope:

- initialization and migration handoffs, reviewer-discovered conflicts or ambiguity, question collection, blocked dependencies, consolidated user decision routing and return to a fresh iteration.

Expected evidence:

- A new project without a Git baseline can complete CLI setup while confirmed context remains pending. With an established baseline a semantic migration goes through a fresh writer and distinct read-only reviewer. Only a clean review yields acceptance.
- A scenario containing multiple independent findings and a dependent follow-up shows the writer completing resolvable candidate work and the read-only reviewer collecting all independent findings before reporting `NOT ACCEPTABLE`. The host then presents the currently answerable questions together with evidence, alternatives and effects, affected knowledge, and blocked work. Before answers arrive, dependent inferences, edits, and next-level questions remain held while unrelated work proceeds; the unresolved baseline or explicit candidate uncertainty is retained. A partial reply releases only settled dependencies, silence or elapsed time releases none, and an all-blocked scenario requests clarification without inventing more work. User clarification refreshes context and is followed by distinct fresh writer and reviewer executions. The conflict or ambiguity remains non-accepted until a clean review, which automatically accepts the candidate and shows the changed knowledge records with a concise semantic delta.

<a id="compare-the-choice-with-the-resulting-design"></a>

### Compare the choice with the resulting design

Verifies:

- [A selected option leaves private choices to the Worker](../problem/change-lifecycle-and-reconciliation.md#a-selected-option-leaves-private-choices-to-the-worker)

Scope:

- Main agent proposal and handoff after the owner selects one option.

Expected evidence:

- The handoff explains the selected option, boundaries, exclusions and rationale. It leaves private naming to the Worker. The conversation shows no extra approval or detailed design for discarded options.

<a id="trace-a-retry-decision-across-definition-and-preparation"></a>

### Trace a retry decision across definition and preparation

Verifies:

- [A caller-visible retry decision reaches the owner once](../problem/change-lifecycle-and-reconciliation.md#a-caller-visible-retry-decision-reaches-the-owner-once)

Scope:

- Agent analysis of caller behavior and reuse of the human decision.

Expected evidence:

- The proposal traces both return paths to retries and duplicate effects. A single answer settles the function contract. The plan reflects that answer and names the failure check.

<a id="inspect-actual-dependency-paths"></a>

### Inspect actual dependency paths

Verifies:

- [A forbidden dependency is visible with or without automation](../problem/change-lifecycle-and-reconciliation.md#a-forbidden-dependency-is-visible-with-or-without-automation)

Scope:

- Worker use of required architecture tools and direct inspection of the same boundary without automation.

Expected evidence:

- Tool history shows the required run and the prohibited import. With no tool, the Worker traces API access to storage in the actual change. A dynamic path missed by static checks receives a separate, documented check or remains an explicit gap.

<a id="follow-both-checks-through-the-verdict"></a>

### Follow both checks through the verdict

Verifies:

- [Every required observation counts](../problem/change-lifecycle-and-reconciliation.md#every-required-observation-counts)

Scope:

- Worker comparison of the plan, actual test execution and per-criterion evidence.

Expected evidence:

- One passing check leaves the omitted check open. Run records distinguish a skipped check, an unavailable prerequisite and an observed mismatch. Each result names the outstanding check and owner and withholds PASS until both checks have valid passing evidence.

<a id="recheck-reachability-under-a-custom-model"></a>

### Recheck reachability under a custom Model

Verifies:

- [A downstream change brings an old gap into scope](../problem/change-lifecycle-and-reconciliation.md#a-downstream-change-brings-an-old-gap-into-scope)

Scope:

- Comparison of the initial exclusion with changed callers and downstream effects in the diff.

Expected evidence:

- The Worker uses local locators to explain the original exclusion and identify the new dependency, affected checks and held work. The result retains unrelated exclusions and requires no document migration.

<a id="compare-an-accepted-source-with-tests-alone"></a>

### Compare an accepted source with tests alone

Verifies:

- [An accepted expectation can supply a missing item](../problem/change-lifecycle-and-reconciliation.md#an-accepted-expectation-can-supply-a-missing-item)

Scope:

- Agent assessment of scope, required interaction and expected evidence without a standalone item.

Expected evidence:

- The plan traces a sufficient versioned source to the criterion and checks with unchanged K. Removing that source exposes the missing interaction decision despite green tests. Only dependent work returns for definition and acceptance.
