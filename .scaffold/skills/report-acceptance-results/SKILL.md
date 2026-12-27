---
name: report-acceptance-results
description: Publish existing technical results on the originating issue and confirm the actual comment. Apply within the current feature or repair Worker, including parent development and reassessment.
---

# Report acceptance results

Use this method in the same session that owns the result. Do not start a reporting subagent or delegate readback. Read the complete [reporting contract](references/contract.md), including recovery and cross-issue responsibilities.

1. **Collect.** Compare the current round's item results with the originals in your workspace. Check source, technical owner, tested commit, figures and required attachments. Preserve skipped checks, limits and unmeasured options. If a PASS conflicts with two recorded failures, withhold it and return to the calling verification phase. This method makes no technical judgment and runs no tests.
2. **Publish.** Check authority, destination, existing reports and pending effects. Use the [issue comment format](references/contract.md#present-the-result) and post only missing content on the source issue. Identify the original assignment, round, target, item results, decision references, judgment and limits. Include safe excerpts, counts and accessible evidence links. A session-private path alone gives the reader no evidence. Redact sensitive details and use structured input or a body file.
3. **Read back.** Confirm the native comment and applicable corrections. Return the tested SHA, technical judgment, publication status, native ID and link, and unresolved obligations. After confirmation [synchronize the source checklist](references/contract.md#synchronize-the-source-checklist) and return its status separately. A receipt alone leaves confirmation pending. Resolve a lost response under the original assignment.

A pre-dispatch progress update is separate from a technical report. Once parent verification starts, keep any BLOCKED judgment with its actual round. Raise possible cross-issue effects immediately through the caller. Publication grants no permission to notify, label, push, submit reviews, merge or close.
