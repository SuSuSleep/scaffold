# Cross-Issue Change Propagation

## Intent

A maintainer needs to know which work a changed decision affects, including work outside the original feature. Someone who notices a risk may have only one example. Recipients need a traceable account of confirmed changes and a way to find outstanding work after the current session ends.

## Requirements

<a id="raise-a-possible-cross-issue-change"></a>

### Raise a possible cross-issue change

A user, agent in ordinary conversation, worker or reviewer can raise an evidenced difference immediately, before identifying the root cause or every recipient. Preserve the source, previous understanding, difference, known effects and uncertainty. Keep an accountable owner until handoff succeeds. Respect review independence and pause only work dependent on an unresolved premise.

<a id="account-for-references-and-actual-impact"></a>

### Account for references and actual impact

Assess the old and proposed decisions against both identifiable direct references and effective changes to scope, prerequisites, contracts, acceptance, knowledge, implementation or existing evidence. Include historical, closed and explicitly connected external work. Identify missing work, uncertainty and independently actionable effects with reasons and sources. Analysis alone must leave the tracker and active assignments unchanged.

<a id="send-each-confirmed-change-once-per-recipient"></a>

### Send each confirmed change once per recipient

Consolidate overlapping findings while preserving sources and remaining obligations. In standalone and coordinated work, require human confirmation of the problem, notification content and recipients before sending. Reuse confirmation within its scope. Check publication authority and any required decisions and knowledge acceptance separately. Send to each recipient as soon as its prerequisites are met. A decision can be confirmed before its implementation baseline is accessible. Distinguish these conditions in the handoff.

<a id="make-notification-delivery-verifiable"></a>

### Make notification delivery verifiable

Give each affected issue an enduring explanation of the decision and the precise material it replaces. Make pending assessment discoverable on open work while preserving existing status. Preserve closed work and trace any investigation or correction to accountable follow-up work. Retain responsibility for incomplete effects until confirmed or transferred. Delivery and [recipient reassessment](issue-orchestration.md#reassess-effective-changes-after-work-finishes) have separate completion conditions.

## Acceptance Criteria

<a id="an-incomplete-report-reaches-an-owner"></a>

### An incomplete report reaches an owner

For:

- [Raise a possible cross-issue change](#raise-a-possible-cross-issue-change)

Given:

- a shared interface appears to have changed and the observer knows only the source and one possible consequence.

When:

- the observer reports it in conversation, during work or through independent review.

Then:

- the outer owner takes up analysis immediately, or the observer retains the pending handoff, reports any communication limit and raises it at the first available opportunity.
- Reviewers remain read-only and required votes and human decisions remain outstanding. Independent work continues.

<a id="historical-references-and-unreferenced-effects-both-count"></a>

### Historical references and unreferenced effects both count

For:

- [Account for references and actual impact](#account-for-references-and-actual-impact)

Given:

- a decision partly supersedes a handoff cited only in historical discussion, including by a closed issue and another feature. An uncited task depends on the old result and another merely shares a file.

When:

- the maintainer requests analysis across repeated and cyclic references.

Then:

- the analysis terminates with each identifiable direct referrer and the affected uncited task listed once, with reasons. A reference alone adds neither membership nor a prerequisite.
- Unaffected work and valid review evidence remain usable. The analysis identifies changed review obligations and leaves the tracker untouched.

<a id="missing-work-and-partial-coverage-remain-visible"></a>

### Missing work and partial coverage remain visible

For:

- [Account for references and actual impact](#account-for-references-and-actual-impact)

Given:

- a new parent condition has no owner, two sources disagree on membership and part of the discussion cannot be read.

When:

- the proposed change is assessed.

Then:

- the result proposes work for the uncovered condition, names both candidate relationships and the unread scope, and distinguishes confirmed effects from provisional ones. Independently established recipients remain actionable.

<a id="confirmation-releases-only-the-ready-recipients"></a>

### Confirmation releases only the ready recipients

For:

- [Send each confirmed change once per recipient](#send-each-confirmed-change-once-per-recipient)

Given:

- a human has confirmed the problem, message and first recipient for an accepted decision with an unpublished baseline. Other recipients await a material design decision, write authorization or human confirmation of revised wording.

When:

- the owner receives these findings during standalone or coordinated work while other analyses are running.

Then:

- the authorized first notification proceeds immediately with the version limitation. Missing decisions, write authority or confirmed wording hold only the affected notices. A general grant to publish cannot release unconfirmed wording. Portable drafts remain available for pending recipients or analysis alone.
- A purely local formatting change with no cross-issue effect ends with its rationale and no notification.

<a id="overlapping-reports-preserve-one-sender"></a>

### Overlapping reports preserve one sender

For:

- [Send each confirmed change once per recipient](#send-each-confirmed-change-once-per-recipient)

Given:

- two reports converge on the same decision, with one delivered target, one delivery in progress and one additional target.

When:

- the owner consolidates the evidence and later the shared field changes from optional to required.

Then:

- the first decision retains its completed delivery and its active sender. Only the new target needs additional delivery.
- The revised decision reaches each affected recipient with a link to the earlier decision. All sources remain traceable.

<a id="a-partial-notification-remains-outstanding"></a>

### A partial notification remains outstanding

For:

- [Make notification delivery verifiable](#make-notification-delivery-verifiable)

Given:

- an open issue is already in review and a change notification or its pending assessment marker cannot be confirmed.

When:

- the sender recovers, including after a later session starts.

Then:

- a pending marker is applied only after the notification is confirmed. Until both are verified the sender reports incomplete delivery and retains the missing operation.
- Existing review status survives. Confirmed notifications are never duplicated, different changes can share a marker and verified prior delivery with settlement does not reinstate it.

<a id="concurrent-deliveries-preserve-both-references"></a>

### Concurrent deliveries preserve both references

For:

- [Make notification delivery verifiable](#make-notification-delivery-verifiable)

Given:

- two distinct confirmed changes require separate references in the same issue body, which also contains unrelated edits.

When:

- the authorized deliveries overlap.

Then:

- after both deliveries complete, the issue body still contains both references and the unrelated edits. Each reference leads to the corresponding change.
- If preservation of either required reference is uncertain, the affected delivery remains outstanding.

<a id="closed-work-retains-its-history"></a>

### Closed work retains its history

For:

- [Make notification delivery verifiable](#make-notification-delivery-verifiable)

Given:

- two closed issues under a closed parent need the same correction and another closed referrer needs no further action.

When:

- authorized notifications and follow-up work are arranged.

Then:

- each closed issue receives the explanation and stays closed. The first two link to one covering follow-up under the triggering feature where applicable. The third records the exclusion rationale.
- Open follow-up work receives the applicable notification and pending marker. Missing links or delivery evidence keep the affected obligation open.
