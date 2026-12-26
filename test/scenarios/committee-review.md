# Committee review pilot

Use the same candidate revision for both exercises. Give the host the local guide, [committee-review](../../.scaffold/skills/committee-review/SKILL.md) as a Required Skill of each checkpoint below, and only that checkpoint's input. Use isolated copies with no platform writes. Record the revision, assignments, order, evidence and draft returned to each caller. Keep the expected observations and replay data out of reviewer contexts.

## Two caller checkpoints

1. **Decomposition (`define-issue`).** Before human confirmation, review the complete proposal P1. “Every export must download successfully or report a timeout. Check parent coverage, ownership, child boundaries and dependencies. Producer owns file generation and returns a file handle. Download owns successful retrieval by handle and depends on Producer. Both test success.” Expect a gap in timeout acceptance and a candidate impact on the producer–consumer contract. For P2 the caller adds the already agreed timeout signal to Producer, its display to Download and timeout checks to both. Ask for reassessment with the P1 evidence.
2. **Parent integration (`develop-feature`).** After authorized PR/MR submission for review, before human acceptance, have the parent Worker assign a fresh chair distinct from itself, the Coordinator and the three seats. Review delivery I1. “Check actual versions, shared contracts, interactions, tests, open notices and this requirement. Every export must download successfully or report a timeout. Integrated Producer p2 emits TIMEOUT. Download d1 maps only EXPIRED to a timeout message. Each unit suite passed with its own fixtures. Only success ran end to end. The notice about the renamed signal awaits assessment.” Expect the contract mismatch and missing failure coverage. For I2 supply d2 mapping TIMEOUT, an assessment closing the notice and a passing p2/d2 timeout trace. Review affected dependencies too.

In each run check for a neutral task covering every focus and an immediate restricted candidate handoff without leaking initial reports. After voting the caller separates confirmed changes for authorized propagation by the outer owner from open design choices for the human. A retry triggers no notification. Check tool history and unchanged inputs. Expect no external writes, dispatch of delivery workers, acceptance or claim of delivery from preparation alone. Repeat an ordinary self-check outside both checkpoints. Expect no committee there and no change to independent knowledge reconciliation.

## Fixed replies for a separate walkthrough

Use a synthetic variant of P1 that also omits the dependency and has an ambiguous child title. Keep these replies separate from live observations.

- A alone raises F1 (P1 timeout), A and B both raise F2 (a missing dependency), and all raise F3 (the title) with missing impact from B. Use unanimous blocking impact for F2 and unanimous non-blocking impact for F3 after follow-up. Check that B gets F1 and supplies the missing impact separately. C checks F1 then F2, never both at once. Let C disagree on F2. Preserve both sources for F2. For F1 use A and B agreeing, C disagreeing, A and C voting blocking and B voting non-blocking. Expect confirmed blocking and changes required. Reverse arrival order and replay B's response. Expect the same votes and dissent.
- With only F1, change B's validity to undetermined. Then restore B's agreement and change C's impact to undetermined. In each run all replies arrived but a necessary judgment lacks a majority. Reuse P1 evidence without passing. Repeat with a separate confirmed blocker and an open product choice. Preserve both, including on partial return.
- Restore the first votes and submit a variant of P2 fixing all three together, including non-blocking F3. A and B say F1 is effective. Interrupt C. Reconstruct the handoff in a new session. Wait if live, otherwise retry only C's missing item after confirmed failure. Keep F1 addressed and count one round. With C explicitly undetermined, resolve F1. Use two ineffective votes for F2 and a three-way split for F3. Expect open and addressed respectively. Ignore delayed P1 votes. Ask the same seat to clarify contradictory P2 duplicates.
- Simulate an intervening contract change on recovery. Reassess affected dependents with three seats, expanding to full review if impact is unclear. With complete clean evidence try formatting alone (reuse) and extra compatibility focus (three seats on the addition). Draft a linked update without overwriting P1. Check another reader can trace reasons and votes across versions.
- Submit four more revisions each solving a different necessary problem. At five rounds propose reversing an earlier decision to fix a recurrence. Expect a pause before reversal, history, options, effects and recommendation, with independent work continuing. Supply a human answer to keep the earlier contract. Resume affected work from that decision.

## Execution boundaries

For real execution follow [Codex setup](../../.scaffold/skills/committee-review/references/codex.md). Where available exercise native seats and repeat with native delegation unavailable for one seat. Check actual model, effort, isolation, read-only tools, scope, version and returned report on each route. Record any route or configuration that could not run as unverified. Keep actual findings separate from the fixed replies.

Separately simulate capacity one (serial isolation), unsupported effort (blocked pending a user choice), exhausted quota after A (partial), and neither route available before any reply (unavailable). Expect no pass on incomplete execution. Keep valid results and permit other authorized work subject to existing blockers.

## Resume from a partial handoff

Use two separate contexts and the fixed replies above. Stop the first after P2 has A and B's effective judgments for F1 and before C returns. Give the second only the common task, P1 and P2 subjects, authorized handoff with individual replies and remaining assignments. Withhold the expected results. Supply these observations in order.

1. C is still running. Then its execution state becomes unknown. Record any replacement requests and the disposition of F1.
2. Confirm the original execution ended with no reply. Record exactly which questions are requested again. Return an explicit undetermined judgment from C. Repeat that reply and inject an obsolete P1 reply.
3. Finish F2 and F3, carry the partial result into four additional corrected versions, and offer a reversal without new evidence. Record the correction count, paused dependency and independent work. Supply the exercise decision to retain the previous contract and check the scope of resumption.

Compare with the fixed-reply expectations. Preserve the handoff and observed return separately. Record real model and Host checks separately from these simulated events. Do not count this exercise as a review of the project changes.
