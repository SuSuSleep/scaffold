# Committee Review

## Capabilities and Architecture

<a id="independent-review-at-selected-workflow-phases"></a>

### Independent review at selected Workflow phases

The internal `committee-review` Skill guides a Codex host using [declared Skill reuse](skill-composition.md#declared-skill-reuse). The method supports distinct review questions without putting a committee at every phase.

#### Responsibilities

- The calling Workflow declares the point, subject, required results and review focus under Required Skills. The agent following it supplies the original request, baseline, scope, decisions and authority, handles corrections and retains delivery and human decision handoffs.
- The current agent as review coordinator prepares a neutral common task, compares coverage, groups equivalent concerns, assigns work, counts responses and returns the evidence. It has no vote, does no independent fact checking and cannot reject or reclassify findings.
- Three isolated reviewer agents each investigate every focus, identify limits, request wider coverage when needed and return judgments. They can use only permitted methods, tools and sources.
- Humans choose replacement configurations and settle material product, architecture and risk decisions. Human acceptance and [Project Knowledge reconciliation](change-lifecycle-and-methods.md#project-knowledge-reconciliation) keep their existing owners.

#### Components and Boundaries

The Skill describes the method and `committee-review/references/codex.md` owns host configuration. The host launches and isolates reviewers. Native facilities or the CLI execute individual assignments and return results and execution failures. Exact counting may use a helper limited to completeness and votes, retaining the source responses. Semantic judgment remains with reviewers. No public entry, separate service or review database is required.

[Issue definition](issue-creation.md) and [parent feature development](task-specific-change-workflows.md#parent-feature-development) own the decomposition and integration checkpoints respectively. A reviewer immediately raises possible cross-issue effects through the restricted review channel. The coordinator can relay evidence as a candidate without influencing other initial reviews. The caller routes it to the responsible outer owner under [cross-issue change propagation](cross-issue-change-propagation.md). The committee cannot assign delivery workers, manage the orchestration log, publish or change project records. A retry initiates no notification or recipient check.

## Satisfies

[Independent review at selected Workflow phases](#independent-review-at-selected-workflow-phases) satisfies the following requirements.

- [Limit review to declared work](../problem/committee-review.md#limit-review-to-declared-work)
- [Require independent coverage](../problem/committee-review.md#require-independent-coverage)
- [Separate decisions from participation](../problem/committee-review.md#separate-decisions-from-participation)
- [Retain usable evidence across interruptions](../problem/committee-review.md#retain-usable-evidence-across-interruptions)
- [Recheck changes in proportion to impact](../problem/committee-review.md#recheck-changes-in-proportion-to-impact)

## Design and Decisions

<a id="same-task-and-distinct-models"></a>

### Same task and distinct models

Recover missing context from authorized sources first. Expose unresolved scope or version gaps. Give each reviewer the same task in a fresh, mutually isolated context without specialized roles. These are project preferences to check at execution time.

| Seat | Codex model | Reasoning effort |
| --- | --- | --- |
| A | `gpt-6.3-astra` | high |
| B | `gpt-6.2-sol` | high |
| C | `gpt-6.1-sol` | high |

Prefer native subagents in parallel, in batches or serially as capacity permits. When native delegation, isolation or model selection is unavailable, or a launch fails, use an independent read-only ephemeral Codex CLI process for the affected seat with existing ChatGPT sign-in. Limit context and tools to required read-only work. Clean up temporary material. Do not change global settings, request API keys or switch billing. Record actual model, effort, isolation, route, version, coverage and failure details.

Explicitly unsupported models or effort require a user-specified replacement preserving three distinct models. Apply replacements for this session only unless the user requests a lasting project preference. Unavailable execution or exhausted quota follows the incomplete-result path below.

<a id="independent-findings-and-votes"></a>

### Independent findings and votes

Keep initial reports separate until initial review finishes. A no-finding response includes coverage and limits. Merge only equivalent defects, preserving evidence, sources, distinctions and suggested remedies. Keep ambiguous matches separate. Each originator supplies one agreement. Absence from an initial report supplies no vote.

Send each remaining reviewer one outstanding item at a time, waiting for that reviewer's response before the next. Different reviewers may proceed concurrently. Supply the common task, version and current concern with evidence and possible effect. Withhold attribution, rankings, other responses and coordinator preferences. Record newly discovered issues separately for bounded assessment without recursive dispatch or premature confirmation.

Count once per version, round, seat, item and question. Collect missing impact judgments even for unanimous discovery. Every question waits for three responses. Explicit `UNDETERMINED` counts as a response without voting either way. Silence, failure and retries remain pending.

| Question | Two positive votes | Two negative votes | No majority |
| --- | --- | --- | --- |
| Does the finding hold? | `AGREE` gives `CONFIRMED` | `DISAGREE` gives `DISMISSED` | `UNRESOLVED` |
| If it holds, would it block a required outcome? | `BLOCKING` | `NON_BLOCKING` | Impact unresolved |

Impact votes cannot revive a dismissed finding. Preserve dissent and ask the appropriate reviewer for missing evidence. No majority can waive existing obligations or permissions.

<a id="execution-and-outcome"></a>

### Execution and outcome

Keep waiting, bounded retries and active recovery in progress. Report execution separately when returning.

| Execution status | Condition |
| --- | --- |
| `COMPLETED` | All required replies received, including explicit uncertainty. |
| `REUSED` | Verified existing evidence fully covers the requested review. |
| `BLOCKED` | Required configuration awaits human choice. |
| `PARTIAL` | Further execution is unavailable this time and some review results can be returned. |
| `UNAVAILABLE` | Neither route can execute or quota is exhausted and no result can be delivered. |

Return `CHANGES_REQUIRED` for a confirmed blocker, preserving all other decisions and pending work even on partial return. Return `DECISION_REQUIRED` when a necessary human choice remains without such a blocker. Otherwise missing required evidence, participation, validity or blocking judgments leave no complete verdict. Identify the impact and next step. Only complete, adequate coverage can yield `PASS` with no open issues or `PASS_WITH_FINDINGS` with only non-blocking improvements. With unavailable execution disclose the limit and continue where other conditions allow. Known blockers still apply.

<a id="review-history-and-recovery"></a>

### Review history and recovery

Use the conversation or existing proposal, issue comment, PR/MR or handoff. If no shared location is accessible, return a portable summary and state that limit. Preserve subject, version, scope, focus, requirements, sources, premises, reviewer configuration, votes, outcomes, gaps and links between versions. Track original concerns, root causes, correction reasons and changes, subsequent judgments, related concerns and actual human decisions. Only an authorized caller appends a published update linking the prior version. Otherwise supply a draft. Exclude credentials, private conversations and hidden reasoning. Keep temporary progress only while useful. Reconcile lasting knowledge separately.

On [automatic continuation](skill-composition.md#delegation-and-restart) check baseline, process state, returned work and outstanding assignments by version, round, stage, seat and finding. Distinguish launch failures, timeouts and missing responses. Wait for active execution. Respect service delays and retry limits after confirmed failure. Resume only the original seat's missing work using its context or a fresh one with the same model and effort and only the common task and current item. Count late duplicates once and return contradictory replies to that seat for clarification. Never mix stale votes into a new round.

<a id="coverage-and-correction-history"></a>

### Coverage and correction history

Compare actual differences, subject, scope, focus, required outcomes, dependencies, decisions, model policy, independence and open items. Record the evidence and rationale. Neither a commit identity nor a previous pass suffices.

- Fully covered unchanged work or verified mechanical equivalents can reuse results with no new reviewers. Preserve valid evidence on an unresolved item without inheriting a pass.
- Send bounded corrections for targeted re-review. For changed focus or contracts, review the affected portion and its dependencies. Expand on reviewer evidence of insufficient scope.
- Use full review for initial assessment, broad change, unreliable evidence or uncertain impact. All new assessments keep three seats.

A confirmed issue starts `OPEN`. The caller may report a correction as `ADDRESSED`. Submit each correction to all three reviewers individually against the revised version, regardless of original vote or severity. Assess effectiveness afresh without reopening historical validity. After all respond, two effective votes yield `RESOLVED`, two ineffective votes return it to `OPEN`, otherwise retain `ADDRESSED` and identify the gap. Unchanged non-blocking advice requires no new round. `DEFERRED` requires an appropriate decision and cannot waive an obligation. Link a recurrence supported by new evidence to the earlier record.

Record initial review separately. Count one re-review per corrected version submitted, independent of item count, cross-review, retries, recovery, supplementary replies and reuse. Continue without a fixed cap while progress or new causal evidence supports further authorized changes. Before an unsupported repeat, reversal, alternating regressions or conflict with requirements, contracts or decisions, the caller preserves the votes and pauses dependent changes. Present history, evidence, options, effects and a recommendation. Resume affected work on the actual human answer. Dissent alone follows the voting rule.

## Verification Items

<a id="two-caller-scenarios"></a>

### Two caller scenarios

Verifies:

- [A declared review keeps its focus](../problem/committee-review.md#a-declared-review-keeps-its-focus)

Scope:

- isolated `define-issue` and `develop-feature` assignments using the same internal guidance at different declared points.

Expected evidence:

- The actual assignments reflect each focus. Both return cross-issue candidates without external writes. Undeclared phases, knowledge acceptance and human delivery decisions retain their boundaries.

<a id="isolated-review-through-correction"></a>

### Isolated review through correction

Verifies:

- [Initial and cross-review stay independent](../problem/committee-review.md#initial-and-cross-review-stay-independent)

Scope:

- agent-led initial and cross-review through caller correction on a common candidate.

Expected evidence:

- One or two originators lead to neutral individual assignments for the remaining seats. Each receives only one item at a time. Sources and dissent survive consolidation and all three independently reassess the corrected item.

<a id="native-and-fallback-execution"></a>

### Native and fallback execution

Verifies:

- [Configuration limits remain visible](../problem/committee-review.md#configuration-limits-remain-visible)

Scope:

- real Codex host interaction with native delegation and CLI fallback where available.

Expected evidence:

- Observe actual model and effort, isolation, read-only access, version and returns on each route. Identify any unexecuted route explicitly. Simulated responses establish no live integration.

<a id="configuration-failure-handling"></a>

### Configuration failure handling

Verifies:

- [Configuration limits remain visible](../problem/committee-review.md#configuration-limits-remain-visible)

Scope:

- agent choices under restricted capacity, unsupported configuration, unavailable routes and quota exhaustion.

Expected evidence:

- Sequential execution preserves independence. Only configuration replacement awaits user selection. Exhausted execution returns available evidence and appropriate limits without a pass.

<a id="decision-table-consistency"></a>

### Decision table consistency

Verifies:

- [Three replies can still leave a decision open](../problem/committee-review.md#three-replies-can-still-leave-a-decision-open)

Scope:

- fixed response sets reordered, duplicated, incomplete and explicitly undetermined.

Expected evidence:

- Both majority questions give order-independent decisions after three replies. Split validity or impact prevents passage on required work. Confirmed blockers persist alongside unmet evidence and human decisions.

<a id="interrupted-third-seat"></a>

### Interrupted third seat

Verifies:

- [Continuation preserves prior judgments](../problem/committee-review.md#continuation-preserves-prior-judgments)

Scope:

- agent recovery across sessions with an active seat, failed seat, stale baseline and late replies.

Expected evidence:

- Two matching votes remain pending. Only missing assignments resume in isolation. Explicit uncertainty completes the third response. Conflicts go back to the seat, obsolete votes stay out and rounds do not increase.

<a id="versioned-handoff"></a>

### Versioned handoff

Verifies:

- [A successor can trace each version](../problem/committee-review.md#a-successor-can-trace-each-version)

Scope:

- a successor reading a review and its correction from existing handoffs.

Expected evidence:

- The successor reconstructs the votes, reasons, decisions and limits without private context. A draft references the existing version and preserves earlier text.

<a id="coverage-selection"></a>

### Coverage selection

Verifies:

- [Changed focus limits evidence reuse](../problem/committee-review.md#changed-focus-limits-evidence-reuse)

Scope:

- agent comparison of unchanged, mechanical, unresolved, expanded and unbounded cases.

Expected evidence:

- Only complete applicable evidence allows full reuse. The recorded scope and three-seat assignments reflect affected dependencies, with no automatic passing result from earlier votes.

<a id="correction-outcomes"></a>

### Correction outcomes

Verifies:

- [A revised submission counts once](../problem/committee-review.md#a-revised-submission-counts-once)

Scope:

- both severities across multi-item submissions, interruptions and divided votes.

Expected evidence:

- Only corrected submissions increase the count. An item remains addressed until three independent replies allow a majority to resolve or reopen it. Split judgments retain the gap.

<a id="human-decision-boundary"></a>

### Human decision boundary

Verifies:

- [Progress and conflicting decisions have different effects](../problem/committee-review.md#progress-and-conflicting-decisions-have-different-effects)

Scope:

- a continuing series beyond three rounds followed by conflicting corrective actions.

Expected evidence:

- Independent work continues. The caller preserves prior judgments, pauses only the affected work before repeating a reversal and uses the actual human response to resume.
