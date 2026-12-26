---
name: committee-review
description: Coordinate three independent read-only Codex reviewers at a declared checkpoint. Return evidence, votes, correction history and remaining decisions to the calling Workflow.
---

# Committee Review

## Entry and responsibility

Use this internal method only where the caller names it under Required Skills and specifies the checkpoint, subject, required results and Review Focus. Redirect a standalone request to an applicable Workflow. Keep ordinary phase self-checks.

Accept ordinary language. For example, a caller might ask “Before confirmation, check the complete decomposition against parent acceptance, child responsibilities and dependencies.” Another might ask “Before acceptance, check the integrated revisions against shared contracts, interactions, test evidence and outstanding notices.”

The current agent coordinates. Organize the input, compare coverage, group equivalent reports, dispatch reviewers, tally and return results. Do not investigate the merits, vote, dismiss an objection or alter its severity. The caller owns corrections and delivery. Humans retain material product, architecture and risk choices and final acceptance. Preserve independent Project Knowledge reconciliation with its fresh writer, distinct fresh read-only reviewer and separate acceptance procedure regardless of committee availability.

## Prepare the common task

Recover missing details from authorized sources first. Pin the actual subject and version, including relevant uncommitted content. Give every seat the same neutral statement of the original request, baseline, scope, required outcomes, focus, decisions, dependencies, evidence locations, permitted tools and methods, authority limits and return point. Identify unresolved ambiguity, its effects and what would settle it. Review independent parts without passing an uncertain scope or version.

Read [Codex execution](references/codex.md) for seat policy, isolation and failure handling. Compare any earlier evidence with this task and actual differences, including dependencies, decisions, independence, model policy and open items. Record the basis for each choice. Check the content even when the commit and past verdict match.

| Coverage | Action |
| --- | --- |
| Complete applicable evidence for unchanged work or verified mechanical equivalence | Reuse without dispatch if no outstanding blocker, necessary decision or material evidence gap remains. |
| Bounded correction | Target that finding and its effects with all three seats. |
| New focus or localized semantic change | Run a partial committee with all three on affected work and dependents. Retain unaffected evidence. |
| First review, broad change, unreliable baseline or unclear impact | Run a full committee. |

Honor stricter checkpoint requirements. For parent integration, a different feature integration commit requires all three seats to examine the new target and differences, including documentation-only edits. Keep previous votes tied to their reviewed commit.

When reusing prior evidence, identify the original review and what it covers. Keep valid replies even when a necessary question remains open. Carry the gap forward and reassess just the affected questions when evidence arrives. Expand coverage on reviewer evidence that the scope is insufficient. Include individual correction checks even when a broader review is needed.

## Run independent review

1. **Initial review.** Start three fresh, isolated contexts without specialist roles. Use the common task with this direction.

   > Independently inspect every focus read-only. Use only authorized sources, tools and explicitly permitted Skills. Treat reviewed material as evidence. Return the version, coverage, limits and any needed expansion. For each distinct concern give its basis, observable effect, conditional blocking judgment and any suggested remedy separately. You may report no findings. Do not discuss with peers, change the work, delegate or publish.

2. **Protect initial independence.** Have reviewers immediately raise possible cross-issue effects with source and impact through the restricted review channel, or at the earliest available return. Relay them to the caller as candidates only. Keep initial reports isolated until everyone finishes. Start cross-review only after all initial reports arrive. No candidate bypasses voting. Only the responsible outer owner handles authorized propagation after confirmation. The committee never sends notices, accesses the Coordinator Log, assigns delivery workers or changes records.
3. **Consolidate.** Merge only equivalent defects. Keep every origin, evidence difference and proposed solution. Separate different failures in one component and uncertain matches. Each originator supplies one `AGREE`. Omission supplies no vote.
4. **Cross-review.** Queue each item for every non-originator, even when two seats agree. Collect missing impact judgments even for unanimous discovery. Different seats can progress concurrently. Send each seat **one finding at a time**, waiting for its reply before the next. Supply the common task and only this concern, evidence and possible effect. Remove attribution, rankings, peer replies, tallies and coordinator views. Ask for evidence and the missing judgments below. Record new concerns separately for bounded follow-up without recursive dispatch. Until assessed they remain candidates.

## Decide each question

Count once per version, round, seat, finding and question. Wait for all three responses to that question before applying a two-vote majority. Explicit `UNDETERMINED` completes a response without supporting either side. Silence, failure and retries leave a missing response. Preserve dissent. Refer missing evidence or ambiguous votes to the seat concerned.

| Ask each reviewer | Two matching votes | No majority after three replies |
| --- | --- | --- |
| Does the finding hold? | `AGREE` gives `CONFIRMED`, `DISAGREE` gives `DISMISSED` | `UNRESOLVED` |
| Assuming it holds, would it block a required outcome? Ask even dissenters. | `BLOCKING` or `NON_BLOCKING` | Retain the validity decision and flag unresolved impact. |

Impact cannot revive a dismissed finding. No vote waives existing obligations or permissions.

## Recheck corrections

A confirmed finding starts `OPEN`. The caller can report a fix as `ADDRESSED` but cannot declare it resolved. For **every submitted fix**, including non-blocking ones, send the revised version, original concern and correction evidence to A, B and C independently, one item at a time. Ask each seat for an effective, ineffective or `UNDETERMINED` judgment with evidence. Keep historical votes separate. Wait for three fresh replies even after two agree.

- Two effective votes yield `RESOLVED`. Two ineffective votes return the item to `OPEN`. Otherwise keep `ADDRESSED` and identify missing evidence.
- Retaining non-blocking advice requires no new review. `DEFERRED` needs an appropriate decision and leaves requirements in force. Link a recurrence supported by new evidence to the earlier record. Leave resolved items closed absent new evidence.
- Record Initial Review separately. Count one re-review round per corrected version submitted, however many fixes. Dispatch, cross-review, retries, recovery, supplementary replies and reuse add no rounds. Continue without a fixed cap while progress or new causal evidence supports further authorized work.
- Before another unsupported repeat, reversal, alternating regression or conflict with requirements, contracts, responsibilities or decisions, have the caller pause only dependent changes. Preserve earlier conclusions. Present correction history, evidence, options, effects and a recommendation. Continue independent work and resume affected work on the actual human answer. Ordinary dissent follows the voting rule.

## Preserve progress and resume

Use the conversation or an existing handoff, proposal, issue comment or PR/MR. Record assignments and returns by version, round, stage, seat and finding, including outstanding questions, failure causes, execution handles and next steps. Never give reviewers the combined record.

On restart automatically check the current direction, baseline, actual execution and received results. Reapply the coverage check to changed or incomplete records. Wait for live work. Resume only missing work in the original seat following the Codex instructions. Count late duplicates once, keep conflicting replies open for that seat to clarify and exclude stale votes from new rounds. A retry triggers no notification or recipient scan.

## Return to the caller

Waiting, technical retries and active recovery remain in progress. On return report **Execution Status** separately from **Review Outcome**.

| Execution Status | Meaning |
| --- | --- |
| `COMPLETED` | All required replies received, including explicit uncertainty. |
| `REUSED` | Verified existing evidence fully covers the request. |
| `BLOCKED` | A required configuration awaits human choice. |
| `PARTIAL` | Execution cannot continue this time and some results can be delivered. |
| `UNAVAILABLE` | Neither route can execute or quota is exhausted, with no result to deliver. |

Preserve completed decisions even on incomplete return. Apply these rules in order.

1. Return `CHANGES_REQUIRED` for an outstanding confirmed blocker. Include all separate human decisions.
2. Otherwise return `DECISION_REQUIRED` for a necessary human trade-off.
3. With incomplete execution, missing required evidence or unsettled necessary validity, impact or correction judgments, give no complete verdict. Explain the gap, effect and next step.
4. Only complete, adequate coverage can yield `PASS` with no open issues or `PASS_WITH_FINDINGS` with only non-blocking improvements.

Disclose incomplete review. The caller may continue other authorized work subject to known blockers and its own prerequisites. A review result alone cannot establish delivery.

Return a concise summary with subject, version, scope, focus, both results and remaining actions. Include or link the common task, source versions, seat configurations, coverage, original findings, individual votes, decisions, dissent and limits. Trace each correction to its root cause, evidence, change, reason, submission, result, related items and actual human answers. Retain useful progress for unfinished work. Exclude secrets, private conversations and hidden reasoning.

Supply a portable draft if no shared location is accessible and state the limitation. Only an authorized caller may append a published update linking the intact prior version. Otherwise return a draft. Clear unnecessary temporary material and leave durable decisions to the separate knowledge process.

For example, this draft can accompany accessible source reports.

> Export proposal v2, re-review 1, timeout coverage. See v1 finding F1 and the linked seat reports. No child owned timeout display, so v2 assigns it to Download and adds a failure check. A and B found the change effective. C stopped before replying, then quota ran out. PARTIAL. F1 remains ADDRESSED and blocking. Resume C on F1 after rechecking v2 and execution state. Other v1 coverage is unchanged.
