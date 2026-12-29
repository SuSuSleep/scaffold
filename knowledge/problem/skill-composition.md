# Skill Composition

## Intent

Project authors want to reuse a complete result across tasks without copying the procedure or exposing internal work as a new user entry. For example, maintainers can request a read-only issue list directly or use the same information to decide which issues are eligible for coordination. The original request determines what counts as completion.

## Requirements

<a id="keep-public-entry-distinct-from-reuse"></a>

### Keep public entry distinct from reuse

Scaffold must let either kind of Skill reuse either kind under explicit, applicable declarations. Only Workflows may start a user task. Project authors must retain control over local replacements, conditional requirements and optional methods. This extends [project-local Harness authority](knowledge-authority-and-customization.md#project-local-active-harness-authority).

<a id="preserve-the-obligations-of-each-participant"></a>

### Preserve the obligations of each participant

For the requested scope, each participant must check its own required outcomes, including applicable Rule obligations, before reporting completion. A caller may reuse adequate evidence in any supported form. It must retain gaps, respect required procedures and recheck only missing or invalidated conclusions and their consequences. The outer Workflow remains accountable for the original goal.

<a id="keep-delegation-within-authority"></a>

### Keep delegation within authority

Reuse must preserve the narrowest applicable scope, access, independence and ownership constraints. A method requirement may apply to a particular role without granting any operational permission. Neither delegation nor self-verification may replace [independent knowledge reconciliation](change-lifecycle-and-reconciliation.md#independently-reconciled-project-knowledge).

<a id="resume-authorized-work-safely"></a>

### Resume authorized work safely

Maintainers must be able to continue interrupted work without repeating instructions, losing valid results or duplicating operations. The host must recognize an unfinished request returning to itself, preserve uncertainty and respect stops, changed direction and unresolved prerequisites.

## Acceptance Criteria

<a id="public-and-internal-entry-stay-distinct"></a>

### Public and internal entry stay distinct

For:

- [Keep public entry distinct from reuse](#keep-public-entry-distinct-from-reuse)

Given:

- a project has a customized Workflow and an internal method.

When:

- a user names either Skill or describes the Workflow goal.

Then:

- the local Workflow works by either route. A direct internal request gets an explanation and an applicable public route without starting the method or adding discovery entries.

<a id="only-applicable-declarations-enable-reuse"></a>

### Only applicable declarations enable reuse

For:

- [Keep public entry distinct from reuse](#keep-public-entry-distinct-from-reuse)

Given:

- a caller declares a direct dependency which declares its own methods.

When:

- an author uses each of the four caller and callee combinations, then limits a declaration to one phase, removes it or removes a local instruction.

Then:

- all four declared combinations work within their declared scope. Resuming a phase preserves the same limits. A declaration confined to another phase, indirect dependencies, examples, references and newly installed alternatives grant no direct use. An unavailable requirement blocks only dependent work when its condition holds. A missing suggestion leaves other permitted means available.

<a id="each-result-is-assessed-in-context"></a>

### Each result is assessed in context

For:

- [Preserve the obligations of each participant](#preserve-the-obligations-of-each-participant)

Given:

- a conversation, issue or handoff supplies evidence for some outcomes.

When:

- a dependency returns partial results, a decision changes or the revision changes.

Then:

- the agent identifies supported scope, sources and gaps, preserves unaffected work, and resumes from the earliest affected phase. A fulfilled inner request can still leave outer acceptance unresolved.

<a id="read-only-work-stays-read-only"></a>

### Read-only work stays read-only

For:

- [Keep delegation within authority](#keep-delegation-within-authority)

Given:

- a role must raise a possible cross-issue effect and another role is responsible for delivery.

When:

- a delegated read-only investigation discovers such an effect.

Then:

- the investigator passes the evidence upwards without writing. Only the designated owner may initiate the required method and only authorized operations proceed. An unsent draft leaves delivery outstanding.

<a id="independent-work-retains-its-prerequisites"></a>

### Independent work retains its prerequisites

For:

- [Keep delegation within authority](#keep-delegation-within-authority)

Given:

- a composed request needs a new knowledge decision or an isolated worker.

When:

- the required independent role or workspace cannot be supplied.

Then:

- the host identifies the missing prerequisite and leaves its dependent work pending. No prior approval, committee result or local substitute accepts a new candidate or authorizes implementation.

<a id="an-active-cycle-stops-locally"></a>

### An active cycle stops locally

For:

- [Resume authorized work safely](#resume-authorized-work-safely)

Given:

- an unfinished objective is on the current call path.

When:

- the same objective recurs directly or across delegated work.

Then:

- the host reports the cycle path, stops the affected branch and continues independent work. A completed call does not prevent a justified later retry.

<a id="restart-preserves-effects-and-direction"></a>

### Restart preserves effects and direction

For:

- [Resume authorized work safely](#resume-authorized-work-safely)

Given:

- authorized work stopped after an operation with no confirmed response.

When:

- the task starts again with or without the original context.

Then:

- the owner checks for active execution and prior effects before any retry. Confirmed work survives, unknown effects remain pending and independent work resumes automatically. An explicit pause, missing decision or authority, or persistent failure without progress holds the affected work. A status question alone does not cancel it.
