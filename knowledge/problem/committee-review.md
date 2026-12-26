# Committee Review

## Intent

Maintainers want an independent check of major decisions before human confirmation and integrated work before human acceptance. A single reviewer may notice a gap that the others initially missed. Authors need a reproducible way to see whether the concern holds, whether it blocks delivery and whether a later correction worked.

## Requirements

<a id="limit-review-to-declared-work"></a>

### Limit review to declared work

Workflow authors must be able to specify when to obtain a committee review, what to inspect and which outcomes matter. Ordinary work continues to use [self-verification](skill-composition.md#preserve-the-obligations-of-each-participant). The committee has no authority to change the work, publish, decide product trade-offs, accept delivery or replace [independent Project Knowledge review](change-lifecycle-and-reconciliation.md#independently-reconciled-project-knowledge).

<a id="require-independent-coverage"></a>

### Require independent coverage

Three distinct models must independently review the same subject, version, scope and focus with the same permitted sources and read-only authority. Reviewers must assess outstanding concerns one at a time without learning who raised them or how others voted. Model substitutions require human direction.

<a id="separate-decisions-from-participation"></a>

### Separate decisions from participation

Every required judgment must have all three responses before two matching votes decide it. Decide validity and potential blocking impact independently. Preserve dissent, outstanding evidence and human decisions. The author and coordinator cannot overrule the reviewers. Report execution coverage separately from conclusions about the work.

<a id="retain-usable-evidence-across-interruptions"></a>

### Retain usable evidence across interruptions

A successor must be able to identify the reviewed version, coverage, judgments, corrections and remaining work. Resume only missing work without counting an old or duplicate reply. Expose execution limits, preserve completed decisions and allow other authorized work subject to its own prerequisites.

<a id="recheck-changes-in-proportion-to-impact"></a>

### Recheck changes in proportion to impact

Maintainers must be able to reuse applicable evidence, expand review when scope changes and obtain independent review by all three models for each submitted correction. A claimed fix alone cannot resolve a finding. Continue while making progress and reserve consequential trade-offs or stalled corrections for the human decision maker.

## Acceptance Criteria

<a id="a-declared-review-keeps-its-focus"></a>

### A declared review keeps its focus

For:

- [Limit review to declared work](#limit-review-to-declared-work)

Given:

- a complete decomposition proposal and an integrated delivery each have a declared review before human consideration.

When:

- the respective Workflows reach those points.

Then:

- the first review addresses responsibility, dependencies and parent acceptance coverage. The second addresses actual versions, shared contracts, interactions, verification and unresolved notifications. A cross-issue risk goes to the caller as a candidate. Other phases trigger no implicit committee, publication or acceptance.

<a id="initial-and-cross-review-stay-independent"></a>

### Initial and cross-review stay independent

For:

- [Require independent coverage](#require-independent-coverage)

Given:

- three configured models can inspect one version.

When:

- one or two identify the same problem in their independent initial responses.

Then:

- every remaining reviewer gets the same concern individually without attribution or votes. The record preserves original sources, duplicate reports and distinct defects. Each reviewer assesses potential impact even if disputing validity.

<a id="configuration-limits-remain-visible"></a>

### Configuration limits remain visible

For:

- [Require independent coverage](#require-independent-coverage)

Given:

- capacity is limited or a requested model or effort is expressly unsupported.

When:

- the host attempts to arrange independent review.

Then:

- limited capacity permits sequential independent execution. Unsupported configuration awaits a human choice without silent replacement, downgrade, duplicate models or a pass.

<a id="three-replies-can-still-leave-a-decision-open"></a>

### Three replies can still leave a decision open

For:

- [Separate decisions from participation](#separate-decisions-from-participation)

Given:

- two reviewers agree while a third is still running.

When:

- the third replies that the evidence is inconclusive.

Then:

- no earlier decision is made. The two matching votes now decide their question. A three-way split on a necessary finding or its blocking impact prevents either passing result even with complete participation. Existing blockers and separate human decisions remain visible.

<a id="continuation-preserves-prior-judgments"></a>

### Continuation preserves prior judgments

For:

- [Retain usable evidence across interruptions](#retain-usable-evidence-across-interruptions)

Given:

- two reviewers have replied and another is interrupted on one item.

When:

- the review resumes or execution proves unavailable.

Then:

- only outstanding work resumes after checking prior activity and version. Duplicates do not add votes and conflicting replies require clarification. If execution cannot continue, the caller receives the available results, reason and next step without a pass.

<a id="a-successor-can-trace-each-version"></a>

### A successor can trace each version

For:

- [Retain usable evidence across interruptions](#retain-usable-evidence-across-interruptions)

Given:

- an earlier review was published and a correction was reassessed.

When:

- an authorized caller shares the update.

Then:

- the new account links to the intact original and identifies the correction, rationale, votes, decisions, coverage and remaining work. Without publishing authority only a draft is returned.

<a id="changed-focus-limits-evidence-reuse"></a>

### Changed focus limits evidence reuse

For:

- [Recheck changes in proportion to impact](#recheck-changes-in-proportion-to-impact)

Given:

- a prior assessment covers an interface but leaves a necessary question unresolved.

When:

- the caller repeats the request, adds a compatibility concern or changes a shared contract.

Then:

- valid evidence survives without implying a pass. New or affected coverage gets all three reviewers, including relevant downstream effects. Unbounded impact triggers full review.

<a id="a-revised-submission-counts-once"></a>

### A revised submission counts once

For:

- [Recheck changes in proportion to impact](#recheck-changes-in-proportion-to-impact)

Given:

- a caller submits several corrections in one revision.

When:

- all reviewers assess each change, including one interrupted response.

Then:

- the submission counts once. Each item waits for all three fresh judgments. Two effective votes resolve it, two ineffective votes reopen it and no majority leaves it awaiting evidence. Technical retries add no rounds.

<a id="progress-and-conflicting-decisions-have-different-effects"></a>

### Progress and conflicting decisions have different effects

For:

- [Recheck changes in proportion to impact](#recheck-changes-in-proportion-to-impact)

Given:

- several revisions have each solved a different required problem.

When:

- a further correction would reverse an earlier decision or repeat an ineffective fix without new evidence.

Then:

- no fixed round limit stops progress. Before repeating the change the caller pauses the affected work, presents history and options, keeps independent work moving and resumes the affected part after an actual answer.
