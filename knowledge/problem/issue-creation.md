# Issue Creation

## Intent

Help a reporter turn a symptom or a desired outcome into a useful issue without having to diagnose the cause or design a solution first. For larger features, let maintainers agree on how to divide the work, preview the resulting issues and recover from partial filing.

## Requirements

<a id="distinguish-reportable-issues-from-defined-changes"></a>

### Distinguish reportable issues from defined changes

Explain what the evidence supports for each distinct part of an issue. A clear defect report can precede diagnosis and a clear feature request can precede design. Identify missing facts or decisions and what depends on them. Reuse applicable analysis across definition, drafting and later work, revisiting conclusions affected by new evidence.

A proposal ready for implementation planning additionally requires a supported [defect diagnosis](task-specific-change-workflows.md#establish-evidence-for-defect-repair) or [feature interaction analysis](task-specific-change-workflows.md#establish-feature-behavior-and-existing-function-interactions), a justified approach, material effects, [shared contracts](change-lifecycle-and-reconciliation.md#settle-shared-design-before-assigning-work), assessable verification scenarios, observable acceptance conditions and identified knowledge impact. A complete proposal can still need knowledge acceptance. Every issue implementation requires [formal preparation](task-specific-change-workflows.md#require-preparation-for-every-issue-implementation). Definition alone grants no authority to file, queue or implement work.

<a id="prepare-a-faithful-issue-draft"></a>

### Prepare a faithful issue draft

Produce a title and description from the report and available evidence. For a defect, distinguish observed and expected behavior and describe how to recognize recovery. For a feature, explain the user need, current limitation and observable desired outcome. Seek clarification where missing information would change the report. Preserve uncertainty and distinguish suggestions from established facts.

For a decomposed feature, present the current plan and individually usable work definitions. Preserve responsibility for joint acceptance, decisions, unresolved questions and relevant handoffs. Keep a history of handoffs with precise references to what later information replaces.

<a id="respect-the-requested-filing-scope"></a>

### Respect the requested filing scope

Return a draft without changing the tracker unless the caller explicitly authorizes a tracker operation. File only the intended issues in the selected GitHub or GitLab repository or project, with content appropriate for its audience and only authorized metadata. Check the scope of batch creation, conversion, links, comments and metadata separately. Filing alone grants no permission to change existing issues, queue tasks or begin implementation.

Related-to: [Preserve read-only issue retrieval](issue-retrieval.md#preserve-read-only-issue-retrieval) and [Process only authorized queued issues](issue-orchestration.md#process-only-authorized-queued-issues).

<a id="account-for-existing-issues-and-filing-results"></a>

### Account for existing issues and filing results

Avoid unintended duplicates. Distinguish an existing match, a verified new issue, a failed attempt and an uncertain or partial result. Account separately for the issue, each relationship, comment and return link. Give the reporter available issue links and explain unresolved effects before any further attempt.

<a id="give-maintainers-control-over-feature-decomposition"></a>

### Give maintainers control over feature decomposition

Starting from the confirmed scope and design, explain when one issue suffices and when independently acceptable outcomes warrant separate work. Reopen material choices with the maintainer only when evidence or a changed decision invalidates them. Distinguish preparation evidence from implementation deliveries in the plan. Show the proposed responsibilities, dependencies, possible parallel work, knowledge scope and coverage of every parent acceptance condition.

Check the complete plan against the agreed outcomes before seeking the maintainer's confirmation. Correct omissions and recheck affected work. Keep speculative concerns and optional additions outside the acceptance conditions. Only the maintainer can confirm the plan. Confirmation alone grants no authority to file, assign or change knowledge.

<a id="keep-issue-membership-distinct-from-dependencies-and-references"></a>

### Keep issue membership distinct from dependencies and references

Represent a confirmed plan as one parent and its direct children. Preserve the identity and history of an existing issue converted to a parent. Make membership traceable in both directions and distinguish it from prerequisites and supporting sources. Report which relationships were actually established. Preserve conflicting evidence for human resolution and protect existing assignments from implicit changes.

Make ancestry visible in each new child title. Start with the issue numbers from the root through the direct parent joined by hyphens, a period and a stable sibling number, then a space and the descriptive title. Number siblings from one in confirmed order. Preserve existing titles and membership when a child becomes the parent of a separately confirmed plan.

Related-to: [Issue Retrieval](issue-retrieval.md) and [Issue-Driven Change Delivery](issue-orchestration.md).

## Acceptance Criteria

<a id="the-handoff-reflects-the-evidence-for-each-part"></a>

### The handoff reflects the evidence for each part

For:

- [Distinguish reportable issues from defined changes](#distinguish-reportable-issues-from-defined-changes)

Given:

- a reported deviation with an untested cause and a feature request with unresolved effects on existing users.

When:

- the agent evaluates the parts and later receives evidence settling one of them.

Then:

- Both can be reported with their uncertainties visible. Only the part meeting the stronger definition standard can proceed to assessment of its implementation basis. Neither part gains development readiness from its report or proposal alone.
- The handoff preserves supported decisions and explains the remaining gap and next action for the other part.

<a id="the-report-preserves-evidence-and-open-questions"></a>

### The report preserves evidence and open questions

For:

- [Prepare a faithful issue draft](#prepare-a-faithful-issue-draft)

Given:

- an intermittent failure with incomplete steps or a requested feature with an unresolved boundary.

When:

- the reporter asks for an issue draft.

Then:

- The title and body identify the affected scenario, available observations and intended result.
- Material unknowns remain visible without invented steps, causes or design decisions.

<a id="only-authorized-reports-reach-the-tracker"></a>

### Only authorized reports reach the tracker

For:

- [Respect the requested filing scope](#respect-the-requested-filing-scope)

Given:

- a useful report and either a draft request or explicit permission to file it at a specific destination.

When:

- the agent handles the request.

Then:

- A draft request produces no tracker writes.
- Successful filing returns the intended issue identity and link, with any requested metadata discrepancies disclosed.
- No unrelated updates, queue actions or implementation follow from filing alone.

<a id="possible-duplicates-and-uncertain-writes-remain-visible"></a>

### Possible duplicates and uncertain writes remain visible

For:

- [Account for existing issues and filing results](#account-for-existing-issues-and-filing-results)

Given:

- an apparent prior report or a filing attempt whose outcome is unclear.

When:

- the agent considers creating an issue.

Then:

- The agent reports relevant matches and evidence limits, avoids an unintended repeat and identifies any remaining decision or verification needed.

<a id="one-outcome-stays-together-and-independent-outcomes-remain-traceable"></a>

### One outcome stays together and independent outcomes remain traceable

For:

- [Give maintainers control over feature decomposition](#give-maintainers-control-over-feature-decomposition)

Given:

- one feature spans three code layers for a single result and another has several testable outcomes with overlapping responsibilities and a circular dependency.

When:

- the maintainer requests a plan and subsequently changes a boundary.

Then:

- The first proposal explains why one issue suffices. The second identifies the cycle and overlap, offers consolidation, a contract decision or a different split, and keeps undecided choices open.
- The revised work shows goals, exclusions, knowledge sources, prerequisites and acceptance for each outcome. For a pure investigation, it identifies the owner, question, evidence needed and dependent work. Every parent condition traces to contributing work or integrated acceptance. Existing children proposed for restructuring retain their identity and history.

<a id="the-maintainer-receives-a-plan-checked-against-agreed-outcomes"></a>

### The maintainer receives a plan checked against agreed outcomes

For:

- [Give maintainers control over feature decomposition](#give-maintainers-control-over-feature-decomposition)

Given:

- a proposed split omits a required migration and the agent suggests support for an additional platform outside the agreed scope.

When:

- the agent checks the complete proposal before requesting confirmation.

Then:

- The revised plan covers the migration, its owner and affected dependencies. The optional platform neither changes the plan nor delays presentation.
- The maintainer receives the plan and any outstanding decisions. A confirmed design does not settle the split. Plan confirmation remains pending until the maintainer responds. No filing, dispatch or knowledge edits follow from the check.

<a id="a-shared-outcome-survives-drafting"></a>

### A shared outcome survives drafting

For:

- [Prepare a faithful issue draft](#prepare-a-faithful-issue-draft)

Given:

- a plan with two contributors to one outcome, an open design question and supporting comments relevant to different work.

When:

- the maintainer requests a preview for either platform.

Then:

- The parent draft and one draft per child preserve both responsibilities, prerequisites and the open question. A worker can identify scope, applicable decisions, sources and acceptance from their draft. Each draft links only relevant supplementary discussions. Nothing is published.

<a id="a-converted-issue-retains-its-history-and-verifiable-children"></a>

### A converted issue retains its history and verifiable children

For:

- [Keep issue membership distinct from dependencies and references](#keep-issue-membership-distinct-from-dependencies-and-references)

Given:

- an existing issue, two confirmed work items and an external comment cited by one of them.

When:

- the maintainer authorizes conversion, child creation and linking under the platform defaults with all necessary capabilities.

Then:

- The original number and history remain available. Both children lead back to the parent, which lists only those children. GitHub also shows native sub-issues. GitLab uses ordinary issues. A prerequisite for one child stays separate from membership and the comment. No work enters a queue.

<a id="child-titles-show-ancestry-across-plans"></a>

### Child titles show ancestry across plans

For:

- [Keep issue membership distinct from dependencies and references](#keep-issue-membership-distinct-from-dependencies-and-references)

Given:

- root issue 37 has two new children in confirmed order and the first receives issue number 38.

When:

- the maintainer closes the second child, adds another under 37 and authorizes a separate plan under 38.

Then:

- The original titles retain `37.1 ` and `37.2 `. The next sibling starts with `37.3 ` and the first child of 38 starts with `37-38.1 `. Each prefix precedes the descriptive title. Issue 38 still points to 37 and only 38 lists the new descendant as a direct child.

<a id="unavailable-or-conflicting-relationships-remain-explicit"></a>

### Unavailable or conflicting relationships remain explicit

For:

- [Keep issue membership distinct from dependencies and references](#keep-issue-membership-distinct-from-dependencies-and-references)

Given:

- native membership is unavailable, its write is unconfirmed or the proposed child already belongs to another parent.

When:

- the agent accounts for a requested link.

Then:

- An allowed alternative is identified only after both directions are verified and native unavailability is established. A required native link remains outstanding. Uncertain writes stay open for verification. Conflicts retain both sources and await human resolution without reparenting.

<a id="recovery-completes-only-missing-effects"></a>

### Recovery completes only missing effects

For:

- [Account for existing issues and filing results](#account-for-existing-issues-and-filing-results)

Given:

- the second of three child submissions times out, a link fails for a created child and a posted handoff lacks its return link.

When:

- the authorized work resumes.

Then:

- A confirmed prior issue and comment retain their identities. Only missing links are repaired. If submission remains uncertain, the reporter receives the outstanding check without a duplicate submission.
