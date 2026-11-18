# Harness Lifecycle and Repository Integration

## Intent

Scaffold must let a project adopt and operate the Harness safely in an existing repository, while retaining clear lifecycle visibility. Knowledge-reference lifecycle obligations are recorded separately in [Knowledge Reference Lifecycle](knowledge-reference-lifecycle.md).

Interaction context:

- A maintainer initializes a new or existing repository with the `init` command.
- A maintainer establishes the initial project baseline from existing repository evidence and known project context.
- A maintainer inspects the materialized active Harness and update-review status with `status`.
- A maintainer obtains a mechanical two-way diff between project-local Harness artifacts and the installed package candidate bundle.
- A maintainer completes an owner-directed update review with an agent guided by `adopt-harness-update`, which records completion as its final step.

## Actors and Goals

- **Project maintainer**: initialize and maintain Scaffold in a repository without restructuring existing work.
- **Project maintainer**: establish a lightweight, evidence-based project baseline before undertaking later change work.
- **Developer or coding agent**: discover the active Harness state before meaningful work.

## Requirements

<a id="portable-initialization"></a>

### Portable initialization

The CLI must initialize the Harness in a repository while preserving existing project structure and project-owned content. Initialization completion must be recorded only after the required work and verification succeed. A failed or partial initialization must remain retryable, filling missing artifacts without overwriting existing project-owned content; unresolved conflicts must not be reported as successful completion.

Relationships:

- Satisfied-by: [Materialized Harness lifecycle management](../solution/cli-and-guidance.md#materialized-harness-lifecycle-management).
- [Supported Node.js runtime](../governance/runtime-and-distribution.md#supported-nodejs-runtime).

<a id="safe-agent-integration"></a>

### Safe agent integration

`AGENTS.md` and `CLAUDE.md` remain host-owned; Scaffold must preserve surrounding content.

Relationships:

- Satisfied-by: [Agent guidance integration](../solution/cli-and-guidance.md#agent-guidance-integration).

<a id="review-aware-updates"></a>

### Review-aware updates

Status must expose update-review drift and the active Harness inventory, including its agent guide. It must distinguish recorded review currency, structural completeness, and agent skill discovery integrity, and report missing required Harness structure without substituting package content. Review completion must be recorded only after owner-directed adoption and verification, without silently overwriting project-local replacements. Legacy lifecycle records alone must not establish successful initialization.

<a id="diff-led-project-owned-update-adoption"></a>

### Diff-led, project-owned update adoption

The CLI must expose update-review drift and mechanically compare the project-local Harness artifact set with the installed package candidate bundle. It must report additions, changes, and package removals without editing either artifact set or attempting a merge. An update-review workflow must analyze behavioral implications, discuss material choices with the project owner, verify the resulting local Harness and agent skill discovery, and record the reviewed version only as its final step. Local lifecycle state participates in ordinary guide comparison and distribution. No update action may silently overwrite project-local artifacts or unrelated host configuration.

<a id="observable-agent-skill-discovery-integrity"></a>

### Observable agent skill discovery integrity

Maintainers must be able to inspect whether supported agent hosts can discover the project's local workflow Skills. Inspection must distinguish missing, broken, incorrectly targeted or typed entries and stale Scaffold discovery links from valid integration, without modifying unrelated host entries. Update adoption must resolve or explicitly report these conditions before recording completion.

Relationships:

- Satisfied-by: [Agent guidance integration](../solution/cli-and-guidance.md#agent-guidance-integration).

<a id="retired-mechanical-document-id-support"></a>

### Retired: mechanical document-ID support

Retired by the path-based reference design in [Superseded: paths with stable numeric object anchors](../solution/knowledge-reference-lifecycle.md#superseded-paths-with-stable-numeric-object-anchors). Repository-level document-ID allocation and availability inspection are no longer product obligations. This historical object is not an active requirement; its ID is not reused.

<a id="foundational-project-context-baseline"></a>

### Foundational Project Context baseline

Initialization must guide the project to establish a lightweight, external-facing Project Context baseline for useful work. The context records the project's top-level purpose, stakeholder or project goals, project-specific domain terms and glossary, scope and exclusions, and material unknowns. The Project Context is an orientation representation selected by the active Knowledge Schema, not a Problem document or a fourth Knowledge Model space. It must not introduce Actors, Use Cases, Requirements, or Acceptance Criteria; Goals retain their Problem-space meaning.

Initialization records the initial terms and goals in Project Context and must not create a Problem document merely to record a project goal. The reusable engineering and delivery practices—code and style conventions, reusable testing practices and quality gates, and Git, pull-request, branching, and release conventions—are Project Rules; selected starter templates may support those Rules where the active Schema makes them applicable. The baseline must be grounded in existing repository evidence or explicit project context and must not invent conventions.

Requirements and their acceptance scenarios, architecture, integrations and external contracts, security and operational constraints, and Harness customization are not required for this initial baseline. They are established later when discovery or a change workflow makes them relevant.

<a id="confirmed-foundational-project-context"></a>

### Confirmed foundational Project Context

The agent-run initialization workflow must validate the proposed Project Context with the project maintainer before recording it. When repository evidence sufficiently establishes proposed Project Context content—purpose, goals, terms, scope, exclusions, or material unknowns—the workflow must present that evidence-derived context and ask the maintainer to confirm or correct it. When the repository does not supply sufficient context, including a greenfield repository, the workflow must ask the maintainer directly for the needed context without inventing or suggesting project-specific answers. It must not create a Project Context record until the maintainer has supplied, confirmed, or corrected its content.

<a id="rule-based-engineering-practice-baseline"></a>

### Rule-based engineering-practice baseline

The agent-run initialization workflow must classify reusable engineering and delivery practices as Project Rules rather than Project Context content. When repository evidence or maintainer input establishes a code-style, build or compiler, formatting or linting, testing or quality-gate, or Git, pull-request, branching, or release practice, the workflow must create or revise the applicable Project Rule. When no reliable evidence or maintainer input establishes such a practice, the workflow must leave the corresponding Rule undefined rather than infer it. Project Context may identify the absence only when it is a material project-level unknown; it must not become the authoritative procedure or configuration record for an engineering or delivery practice.

## Acceptance Criteria

<a id="a-repository-initializes-without-restructuring"></a>

### A repository initializes without restructuring

For:

- [Portable initialization](#portable-initialization)

Given:

- a new or existing repository is selected.

When:

- the maintainer runs `scaffold init`.

Then:

- Scaffold infrastructure is initialized without restructuring the repository.
- Completion is recorded only after required initialization work and verification succeed.

Given:

- an earlier initialization failed after creating some artifacts, or incomplete local artifact directories already exist.

When:

- the maintainer retries initialization after resolving the failure condition.

Then:

- initialization fills missing artifacts and preserves existing project-owned content;
- failure or unresolved conflicts do not leave a new successful-completion record; and
- a successful retry records completion as its final operation.

<a id="host-owned-agent-instructions-are-preserved"></a>

### Host-owned agent instructions are preserved

For:

- [Safe agent integration](#safe-agent-integration)

Given:

- `AGENTS.md` or `CLAUDE.md` contains host-owned content.

When:

- Scaffold initializes or refreshes its managed instruction.

Then:

- surrounding host-owned content remains preserved.

<a id="update-review-is-visible-and-attested-safely"></a>

### Update review is visible and attested safely

For:

- [Review-aware updates](#review-aware-updates)

Given:

- a Scaffold project has a recorded reviewed version.

When:

- a maintainer checks status or records an update review.

Then:

- review drift is visible and local replacements are not overwritten;
- status identifies active Harness artifacts, including the agent guide, and reports missing required structure separately from review currency; and
- a recorded current review remains distinguishable from an incomplete Harness or invalid skill discovery, including when the project has customized its local Skills or Templates; and
- legacy lifecycle records do not by their existence alone establish successful initialization.

<a id="update-differences-are-visible-and-adopted-deliberately"></a>

### Update differences are visible and adopted deliberately

For:

- [Diff-led, project-owned update adoption](#diff-led-project-owned-update-adoption)

Given:

- a Scaffold project has a recorded reviewed version.

When:

- a maintainer checks status, requests an update diff, or completes an owner-directed update review.

Then:

- `status` reports review drift.
- `scaffold diff` reports the mechanical two-way add/change/package-removal differences between project-local active artifacts and the installed package candidate bundle, including lifecycle state in the guide, and changes no artifact.
- It separately reports local agent skill discovery integrity without comparing unrelated host configuration against the package.
- After owner-directed decisions to adopt, adapt, keep, retire, or defer candidate content and verification of the resulting project state, the agent guided by `adopt-harness-update` directly records the reviewed version as its final step.
- There is no `scaffold update` command for bypassing that final workflow step.

<a id="local-workflow-skills-are-discoverable-without-host-overwrite"></a>

### Local workflow skills are discoverable without host overwrite

For:

- [Observable agent skill discovery integrity](#observable-agent-skill-discovery-integrity)

Given:

- the project has local workflow Skills and supported agent host discovery entries, possibly including missing, broken, wrong-target, wrong-type, stale Scaffold links, or unrelated entries.

When:

- a maintainer requests status or a diff, or an agent verifies update adoption.

Then:

- discovery integrity is assessed against the project's adopted local workflow Skills;
- missing, broken, wrong-target, wrong-type, and stale Scaffold links are reported separately from Harness structure and review currency;
- read-only inspection does not change entries; and
- unrelated host entries remain preserved during repairs.

<a id="retired-document-ids-are-inspected-mechanically"></a>

### Retired: document IDs are inspected mechanically

Historical acceptance condition of retired [Retired: mechanical document-ID support](#retired-mechanical-document-id-support). It no longer defines required CLI behavior or an active verification target; see [Retire document-ID CLI commands](../solution/cli-and-guidance.md#retire-document-id-cli-commands).

<a id="initialization-establishes-the-foundational-project-context-baseline"></a>

### Initialization establishes the foundational Project Context baseline

For:

- [Foundational Project Context baseline](#foundational-project-context-baseline)

Given:

- a maintainer is initializing a repository with available project evidence or explicit project context.

When:

- the maintainer establishes initial Project Knowledge and Project Rules through the initialization workflow.

Then:

- Project Context records the project purpose, goals, terms or glossary, scope and exclusions, and material unknowns from the available evidence or explicit project context.
- initial terms and goals are recorded in Project Context, without creating a Problem document merely to record a project goal.
- Project Context remains an orientation representation and does not introduce Actors, Use Cases, Requirements, or Acceptance Criteria or a fourth Knowledge Model space.
- code and style, reusable testing and quality-gate, and Git, pull-request, branching, and release practices are captured or explicitly left unresolved as Project Rules, without inventing them.
- requirements, acceptance scenarios, architecture, integrations or external contracts, security or operational constraints, and Harness customization remain discovery- or change-driven unless already needed by available evidence.

<a id="initialization-confirms-project-context-before-recording-it"></a>

### Initialization confirms Project Context before recording it

For:

- [Confirmed foundational Project Context](#confirmed-foundational-project-context)

Given:

- a maintainer starts the agent-run initialization workflow.

When:

- repository evidence is sufficient to propose Project Context content.

Then:

- the workflow presents the evidence-derived content and asks the maintainer to confirm or correct it before recording the Project Context.

Given:

- repository evidence is insufficient to establish Project Context content, including in a greenfield repository.

When:

- the workflow establishes the foundational context.

Then:

- it asks the maintainer directly for the required context without proposing invented project-specific answers.
- it creates no Project Context record before the maintainer supplies, confirms, or corrects the content.

<a id="initialization-separates-project-context-from-project-rules"></a>

### Initialization separates Project Context from Project Rules

For:

- [Rule-based engineering-practice baseline](#rule-based-engineering-practice-baseline)

Given:

- repository evidence or maintainer input establishes an engineering or delivery practice.

When:

- the agent-run initialization workflow establishes the baseline.

Then:

- it records the practice in an applicable Project Rule rather than Project Context.
- Project Context contains no authoritative engineering or delivery procedure or configuration.

Given:

- no reliable evidence or maintainer input establishes a relevant engineering or delivery practice.

When:

- the workflow establishes the baseline.

Then:

- it leaves the corresponding Project Rule undefined rather than inferring a convention.
- it records the absence in Project Context only when that absence is material to project orientation.
