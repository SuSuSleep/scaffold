# collaboration.cross-issue-change-propagation

## Applies When

Anyone, including a human, a conversational agent outside a Workflow, a Worker or a Reviewer, finds evidence that another issue's scope, dependency, acceptance, shared contract, Project Knowledge, review or verification evidence, or work coverage may change.

## Guidance

- Raise the candidate immediately in ordinary language. Give the source, prior decision, difference, known effects and uncertainties as far as known. A root cause and complete recipient list can come later. Skip purely local effects and already handled matters with no new difference.
- Workers and internal methods report up through the caller. Reviewers remain read-only and use the isolated review channel, preserving independent reports and required votes. If communication is limited, retain the pending handoff and disclose the limitation at the earliest opportunity. Pause only work relying on an unsettled premise.
- The outermost responsible agent (the single Coordinator during orchestration, otherwise the main agent) must take up the report immediately using `propagate-issue-change`. Retain responsibility until the handoff is confirmed. Discovery confers no authority to change shared design, publish, interrupt workers or bypass human decisions and knowledge acceptance.
- Apply the [human confirmation and authorization checks](../../skills/propagate-issue-change/references/delivery.md#before-each-send) in standalone and coordinated work. Release each ready notice immediately. Keep outstanding delivery with the sender and assessment with the recipient's coordinator.
