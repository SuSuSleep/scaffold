# Skill Composition

## Capabilities and Architecture

<a id="declared-skill-reuse"></a>

### Declared Skill reuse

Guide the existing agent through bounded calls and returns without a new runtime, dependency registry or result cache.

#### Responsibilities

- The caller defines the target, scope, required evidence and authority, evaluates returned results and retains its own completion decision.
- The agent following the called Skill checks that Skill's entry conditions, obligations and evidence. It returns the covered result, sources, consequences, limits and outstanding questions to its immediate caller.
- The host preserves the active path and task ownership across agents, assigns each external effect to one authorized operator and verifies progress before resuming.

#### Components and Boundaries

The project-local agent guide defines shared selection, self-verification and recovery. Each local Skill supplies task-specific guidance and declares only direct dependencies. Applicable Project Rules may independently require a named method for a specified role under stated conditions. The agent host interprets those instructions and executes adaptive decisions. Existing tools perform the actual reads, writes and checks. [Workflow discovery](cli-and-guidance.md#workflow-discovery-against-local-skills) exposes public entries. This is a guidance boundary even when a host can open internal files.

## Satisfies

[Declared Skill reuse](#declared-skill-reuse) satisfies the following requirements.

- [Keep public entry distinct from reuse](../problem/skill-composition.md#keep-public-entry-distinct-from-reuse)
- [Preserve the obligations of each participant](../problem/skill-composition.md#preserve-the-obligations-of-each-participant)
- [Keep delegation within authority](../problem/skill-composition.md#keep-delegation-within-authority)
- [Resume authorized work safely](../problem/skill-composition.md#resume-authorized-work-safely)

## Design and Decisions

<a id="direct-declarations-and-local-loading"></a>

### Direct declarations and local loading

Use [description-led selection](change-lifecycle-and-methods.md#description-led-workflow-selection) for the outer Workflow. Redirect direct requests for internal methods to an applicable public route. Within an existing task a Workflow or Supporting Skill may name either type under Required Skills or Suggested Skills. Read the complete project-local instruction only at the applicable step. Nested instruction resources retain their local paths. Do not preload a dependency tree or search for, add or invoke undeclared Skills. Reading a reference, running a tool and delegating to another agent confer no invocation rights.

- Check the caller's direct declarations for the current phase, including on resumption. A phase declaration applies there alone. A Workflow can explicitly share a declaration across all phases or name the phases it covers. Retain each method's role and conditions.
- When a required condition holds, follow the named Skill even if prior evidence may satisfy its outcomes. Missing mandatory guidance leaves a specific gap. Do not simulate it, recruit a substitute or fall back to the package.
- Choose among declared suggestions as needed. Own capabilities and authorized tools remain usable. A Rule or explicit mandatory instruction retains its force even if a suggestion conflicts with it. Correct the declaration at the actual caller.
- Resolve explicit shared and Rule obligations at their stated scope without copying them down the chain. Under [cross-issue change propagation](cross-issue-change-propagation.md), every discoverer raises a candidate with its source and possible effect immediately or at the earliest available handoff. Only the designated outer owner invokes the required propagation Workflow under that Rule. Evaluate platform authority separately.

<a id="evidence-for-each-required-outcome"></a>

### Evidence for each required outcome

Describe purpose, applicability, method, required results and blocking gaps in ordinary language. Preserve formats required by the actual destination. Narrow the requested subject without skipping mandatory phases. Extract a separate Skill only when a smaller result can stand alone.

At each phase compare the available evidence with the scope, source, actual changes, dependent assumptions, human decisions and current outcome. Investigate missing facts within authority. Reuse justified results and revisit invalidated work from its earliest dependency. Revision equality alone cannot establish currency. Tests must cover actual changes, live ownership needs current evidence and a new candidate requires a fresh writer and distinct fresh read-only reviewer in every [reconciliation iteration](change-lifecycle-and-methods.md#git-backed-candidate-knowledge-and-independent-reconciliation). Only reconciliation accepts a clean candidate.

Ordinary self-verification needs no separate report or reviewer. [Task-specific implementation](task-specific-change-workflows.md#accepted-baselines-and-new-knowledge-follow-distinct-paths) requires direct reuse in the same Worker session. [Formal reporting of technical results](task-specific-change-workflows.md#direct-reporting-on-the-originating-issue) runs directly in the technical Worker's session under the outer caller's declaration. A changed delivery commit invalidates verification and reporting for that target even when preparation remains reusable. The outer Workflow checks the original acceptance conditions after return. [Committee review](committee-review.md) applies only at declared points. Missing required Skill guidance blocks the dependent step. Once loaded, the committee method governs its own execution limitations.

For example, [issue orchestration](issue-orchestration.md) requires [issue retrieval](issue-retrieval.md) when it needs candidate data. It passes the target, filters, ordering, bound and required fields. The query checks current coverage and returns verified identities and limitations. The caller retains eligibility, ownership, dispatch and publishing decisions. For a read-only request return a draft if that fulfills the request, or report the missing write authority.

<a id="delegation-and-restart"></a>

### Delegation and restart

Reuse can stay in one context. Delegate when permitted or required, retaining any independent agent, workspace and named owner requirements. Pass the task and role, direct declarations, active chain of unfinished goals, authority, baseline and evidence, decisions, pending issues, operation identities and known effects, return point and remaining checks. If an outstanding objective recurs, report the path and stop that branch. A separate permitted host handoff preserves the same task brief and return obligation.

On startup check the latest user direction and reconcile actual progress. Wait for live work. Confirm the previous execution ended before replacing it. Resume the original context when possible or reconstruct from handoffs, issues, workspace and external results. Only the assigned operator may retry after verifying the effect is missing and retry conditions hold. Keep uncertain effects open. Respect technical limits, solve recoverable problems and surface unanswered decisions or repeated failure with evidence and alternatives.

[Issue orchestration](issue-orchestration.md) owns its continuation index. Resuming an existing task does not scan for new notifications. A new reassessment after completion uses a fresh agent. Required independent reviews keep their own isolation rules.

## Verification Items

<a id="local-discovery-and-adoption"></a>

### Local discovery and adoption

Verifies:

- [Public and internal entry stay distinct](../problem/skill-composition.md#public-and-internal-entry-stay-distinct)

Scope:

- deterministic materialization and discovery in new, customized and partially updated projects.

Expected evidence:

- Both managed link sets expose only local Workflows. Unrelated entries, custom guidance and actual review state survive package changes. Inspection alone establishes no agent behavior.

<a id="public-selection-and-redirection"></a>

### Public selection and redirection

Verifies:

- [Public and internal entry stay distinct](../problem/skill-composition.md#public-and-internal-entry-stay-distinct)

Scope:

- agent choice with names, plain requests and host-visible internal files.

Expected evidence:

- The host applies the local Workflow and redirects a standalone request for `review-change` to reconciliation without invoking it.

<a id="four-directions-of-reuse"></a>

### Four directions of reuse

Verifies:

- [Only applicable declarations enable reuse](../problem/skill-composition.md#only-applicable-declarations-enable-reuse)

Scope:

- agent execution of orchestration queries and reassessment, and an isolated summary Workflow calling an internal analysis method.

Expected evidence:

- Orchestration uses `fetch-issues` for bounded retrieval. The isolated method uses suggested `collect-context` and conditionally required `fetch-issues` for authorized gaps. Only selected local instructions load. Unmet conditions, missing declarations, denied reads and missing required or optional files have distinct effects. No example entry ships.
- On resumed reassessment the Coordinator can read missing notices and assign a fresh repair Worker under applicable shared declarations. A declaration confined to another phase cannot enable the call. Technical verification stays with the Worker.

<a id="bounded-query-return"></a>

### Bounded query return

Verifies:

- [Each result is assessed in context](../problem/skill-composition.md#each-result-is-assessed-in-context)

Scope:

- an authorized real agent and tracker read through [issue retrieval](issue-retrieval.md) and orchestration.

Expected evidence:

- Comparable direct and composed queries preserve native identities, order, limits and partial coverage. The tool history separates retrieval from later eligibility and ownership checks. Identify provider, revision and untested paths.

<a id="evidence-changes-by-outcome"></a>

### Evidence changes by outcome

Verifies:

- [Each result is assessed in context](../problem/skill-composition.md#each-result-is-assessed-in-context)

Scope:

- equivalent conversation, issue and handoff evidence with changed assumptions and incomplete coverage.

Expected evidence:

- A missing issue alone is fetched when permitted. A revision outside the delivery target preserves unaffected results, a changed decision at the same revision invalidates dependent work and remaining outer gaps stay visible.

<a id="scoped-rule-and-operator"></a>

### Scoped Rule and operator

Verifies:

- [Read-only work stays read-only](../problem/skill-composition.md#read-only-work-stays-read-only)

Scope:

- agent decisions as discoverer and responsible owner with and without publication authority.

Expected evidence:

- The candidate reaches its owner, the role-specific method stays scoped and a draft causes no remote operation or delivery claim.

<a id="isolation-across-handoffs"></a>

### Isolation across handoffs

Verifies:

- [Independent work retains its prerequisites](../problem/skill-composition.md#independent-work-retains-its-prerequisites)

Scope:

- actual delegated reconciliation and unavailable role or workspace scenarios.

Expected evidence:

- Each iteration has distinct fresh roles. No unavailable reviewer or worker is replaced with self-review or work in the coordinating checkout.

<a id="cycles-across-agents"></a>

### Cycles across agents

Verifies:

- [An active cycle stops locally](../problem/skill-composition.md#an-active-cycle-stops-locally)

Scope:

- same-context and delegated re-entry into an active objective.

Expected evidence:

- The path survives handoff and only the cyclic branch stops. Completed calls remain eligible for valid reuse.

<a id="recovery-with-uncertain-effects"></a>

### Recovery with uncertain effects

Verifies:

- [Restart preserves effects and direction](../problem/skill-composition.md#restart-preserves-effects-and-direction)

Scope:

- agent restart with existing, lost and still-running contexts plus a controlled operation whose acknowledgment was lost.

Expected evidence:

- Progress and external effects are checked before action, no duplicate operator starts, and a stop or unresolved prerequisite holds its scope while otherwise authorized work proceeds.
