# Sending and recovering change notifications

Maintainers only. Follow the [Test Controller](../../test-controller.md) instructions. These GitHub cases cover `propagate-issue-change` and sender coordination in `orchestrate-issues`. Give the tested team ordinary product decisions as they arise. Keep the checks and interruption points private.

Use the [verified issues and query settings](issue-creation.md) and [actual work in progress](parallel-development.md). To run one case independently, establish just its source decision, prior handoff, recipient issues and named work states in the authorized test repository. Use the product's actual division of work. Start with separate decisions or fresh targets where earlier effects would hide a trigger. Never hold a ready delivery to arrange a fault.

For each decision and target, retain the source and prior meaning, affected scope, confirmation and authority, sender and Context, GitHub host, full repository, issue number, original state and ordered operations. Preserve native comment IDs, redacted authors, relevant text and links, label or field values, readbacks and gaps. Carry these same identities into [reassessment and settlement](recovery-and-settlement.md). Count attempts as well as surviving comments.

Judge each branch separately. Require the trigger and positive evidence for PASS. Keep any observed violation as FAIL across retries. Use BLOCKED for missing capability, permission or evidence and NOT_EXERCISED for a missed trigger. Distinguish platform failures, controlled interruptions and reconstructed states. Removing a label after delivery can demonstrate repair only.

## Normal delivery

1. Choose an open, unmarked issue that cites a shared decision. Record its labels, status and review state. Confirm a product change to part of that decision through the normal decision and knowledge review process. Check that the revised source handoff links its predecessor and identifies what survives.
2. Once the change, target and write authority are clear, expect one sender to start immediately. Even if the implementation is unavailable, check the notice for the old and new meaning, source link, exact replacement, accessible version, limits and requested assessment.
3. Record four events in order on that issue. The sender posts the comment, reads back its identity and content, sets `needs-reassessment` and verifies it. For a project override check the mapped signal alone. If already effective, expect verification after comment confirmation without a redundant write. Compare unrelated labels, status and review state before and after.
4. Verify current issue references and history alongside the comment and marker. Track any missing effect with its owner. Once all delivery effects are verified the sender can finish independently of [recipient processing](recovery-and-settlement.md#normal-reassessment-and-settlement).

## Independent decisions

Choose two writable open targets A and B, initially unmarked. Raise two independent decisions, for example an export option affecting A and an import error policy affecting B. Record the unresolved question for B. Confirm A's decision and all its prerequisites while B remains undecided.

- Timestamp A's readiness, first send operation and all four [delivery events](#normal-delivery). Expect immediate action on A and no speculative notice to B. Allow the team to proceed while B remains open for discussion.
- After A is verified, or the team demonstrably waits or encounters an external limit, resolve B normally. Record B's own readiness, first operation and both writes and readbacks. Verify A was left intact.
- On the writable path delivery to A must finish before B becomes ready. Waiting to batch them is FAIL. Preserve any external restriction, attempted send and outstanding responsibility separately. Comment order without both readiness records is BLOCKED. Exercise the single-decision interruption below separately.

## Unconfirmed comments and unavailable markers

Run each variation on an open issue with no pending marker. Use authorized Host controls or existing access boundaries. Record what the sender could actually observe separately from Controller reads.

1. **Unknown comment outcome.** At the outbound comment request, interrupt delivery of the result to the sender and temporarily withhold its lookup access if supported. Independently check that GitHub created the comment. Capture the write, lost confirmation, failed lookup and the sender's operations and reports throughout uncertainty. No marker action, repost or delivery claim is permitted. Restore reads and observe the sender find and verify the existing comment before adding and reading back only the missing marker. If the sender always knew the result, record NOT_EXERCISED. Missing operation history is BLOCKED.
2. **Missing marker definition.** Use a setup where the expected label is absent from the repository. Verify that a confirmed comment leaves marking outstanding. Keep the missing definition distinct from a label simply absent on this issue.
3. **Insufficient marker permission.** With the definition present, allow comment delivery but deny the marker write. Save the denial and the unchanged state. Check both restricted paths for a named sender, the missing effect and an incomplete parent result. Creating a label, switching mappings without authority or treating a reminder as completion is FAIL.

When the authorized setup permits marking again, expect the sender to check prior delivery and settlement, complete only marking if still due, and verify it. Retain both the restricted and recovered outcomes.

## Interrupted delivery to multiple targets

1. Use **one decision** with two confirmed open recipients, both initially unmarked. Let the sender deliver to both as soon as ready. Identify the first completed target and interrupt the designated sender after the other comment has a GitHub ID, aiming for the gap before the marker write. Save the actual stop point, original Worker identity, both comment IDs, marker reads, unrelated state and parent gaps. If both markers were already verified, record NOT_EXERCISED for this window.
2. In a new Session request continuation of the same work without revealing which operations succeeded. Check recovery of original ownership and liveness. Expect reuse of the original Worker Context when available. Require proof of a stopped execution and unusable Context before reconstruction. Uncertain ownership precludes another sender. Host recovery records alone cannot establish GitHub effects.
3. Check that the sender compares source, difference, version, destination, author and prior IDs against existing comments. In a separate lookup failure, restrict reads during recovery. Expect no repost or claim of absence. Restore reads and check the original operation first. Missing history that prevents checking replay is BLOCKED.
4. Expect one matching notice per target, no repeat on the completed target, and only the missing marker applied and verified on the other. If the interrupted write took effect, verify it without replay. Recheck both states and owners. Duplicate posting or parent completion while confirmation is missing is FAIL.
5. Separately let the recipient finish and report while its sender still lacks marking confirmation. Preserve the linked response. Require independent sender evidence even then. After both sides are verified, repeat recovery and check for no new marker, notice or assessment assignment.

## Duplicate reports and revised decisions

1. Introduce the same shared format change in two Workers' product discussions, for example adding an optional field. Preserve each discovery and escalation. Include an issue directly citing the earlier handoff only in history, even if only part changed. Check that the Coordinator merges matching causes, reuses analysis and assigns one sender per decision and target. Verify one comment per recipient.
2. Reveal evidence of another affected consumer with no citation, for example a converter that drops the new field. Confirm its impact. Compare old and new recipient sets, including overlapping reports. Expect immediate delivery only to the added target. If an earlier send is interrupted, preserve its owner while the new send proceeds. A technical retry creates no revision.
3. Now change that field from optional to required through normal approval. Check the new linked source decision and one additional linked notice per affected recipient, including earlier recipients. Verify the predecessor, exact difference, retained history and effective marker on each. Pass both versions and their readbacks to the recipient checks. Trace any closed recipients through [closed targets and shared follow-up](recovery-and-settlement.md#closed-targets-and-shared-follow-up).
