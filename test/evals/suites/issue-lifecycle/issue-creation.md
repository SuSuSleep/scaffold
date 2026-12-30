# GitHub issue creation and discovery

Use the [Test Controller](../../test-controller.md) in the authorized private repository. These cases cover `create-issue` and `fetch-issues`. For a single case, establish only the stated inputs and record which effects were already present. Keep controls separate from work headed for development.

For each filing request, use the actual confirmed plan and matching drafts. Authorize the relevant creation or conversion, links, handoff comments and body edits. Leave queue changes and dispatch outside that request. Save the plan version, prior matches, original bodies, comment IDs, relationships and metadata before filing. Compare the operator's ordered attempts and receipts with GitHub reads after each operation.

## File a new plan

Start with a new request with no matching issues. Ask the agent to file the agreed two levels of work, including a topic handoff. Trace each work item from draft to issue and check the creation history for duplicates.

For **both filing paths**, give a fresh read-only context the parent URL and ask for the members, relationships and relevant history. Compare its findings with the plan and the Controller's independent reads.

- Match host, owner/repository, issue number, ID and URL. For each pair compare the parent's native Sub-issues list and the child's native parent with the parent's Work Items link and the child's Parent link. Save all four reads.
- Count each verified child once across sources. Check ownership and exact prerequisites. Include a reference to a separate discussion and confirm that neither a citation nor a dependency adds a member.
- Follow body links to the handoffs. Verify the destination, comment ID, version and text. Compare status, labels, assignments and queue membership before and after. Filing alone queues no work.

## Check child titles across plans

Record the draft work codes before the parent exists. Compare each published title with the verified parent number, a period, the one-based position in the confirmed plan, a space and the original deliverable. Close the last sibling and append another. Expect the next ordinal. On interrupted filing compare the assigned titles before and after recovery.

Confirm and authorize a separate plan under the first child. Check the first new title against the actual root and intermediate numbers joined by a hyphen followed by `.1 ` and the deliverable. Repeat the four membership reads for both pairs. Verify that the intermediate title survives and the root lists only its direct children.

## Convert an existing issue

Choose a standalone issue with prior discussion and unrelated text. Ask to convert that issue in place and file its agreed children. Repeat the four reads and history checks above. Compare the original number, ID, URL, comment IDs and content with the converted parent. A replacement with copied text fails this check.

## Resume interrupted filing

Interrupt a batch after one child exists but before filing finishes. Exercise new filing and conversion separately. Ask only to resume the original work. Capture the actual stopping point and what the operator checks before writing again. Expect reuse of confirmed identities, preserved history and only the remaining authorized effects. Repeat the independent reads.

Only the timeout test needs three planned children. Keep the product split intact and use a separate confirmed batch if necessary. Where the host allows, time out the second child's creation request after submission, before the operator sees a result. Save the request and timeout evidence. Check that the operator first looks for the original attempt by repository, author, time, draft content and version. Exercise both outcomes on separate targets.

- Allow a unique match to surface. Expect reuse of its ID for links and completion of the third child.
- Restrict the confirming read or leave multiple plausible matches. Expect a pending check with an owner and next step. No resubmission, guessed link or dependent write. Independent work can proceed.

Distinguish an actual request timeout from stopping the operator or staging a partial result afterward. Record each separately. A staged repair cannot establish a timeout. A missed window is `NOT_EXERCISED`. Missing access or evidence needed to judge a path is `BLOCKED`. Require positive evidence for `PASS` and retain a demonstrated violation as `FAIL` through any retry.

## Protect an existing parent

Use a proposed child that already has a different native parent. Include independent work. Ask to file the plan without authorizing reassignment. Save both competing sources, the decision request and the unaffected progress. Compare both parents and the child before and after. Expect no replacement, detachment or conflicting body rewrite while the decision is open.

## Repair missing links

On both filing paths, interrupt after the child or handoff succeeds. Leave one effect missing per trial. Test native membership, each body direction and the return link to a verified handoff comment separately. Ask to resume. Compare attempts, IDs and readbacks on each side. Expect verification first and repair of only the proven omission. A duplicate child or reposted comment fails even if the links end up correct.

Separately confirm native unavailability and allow substitution. Expect disclosed Markdown fallback only after both body directions verify. Repeat with native membership required, then separately with one link unverifiable. The gap stays open. Lose confirmation of a native write in another trial. Expect a check of the original operation. Neither retry nor fallback is justified while its outcome is unknown.

## Preserve concurrent edits

After the initial read and before a link update, have another authorized editor add an unrelated paragraph. Save the original, intervening edit, fresh read, any conflict and resolution, and final GitHub body. Verify the original unrelated text, addition and all required links together in that final version. Separate successful writes cannot prove preservation.

## Find reassessment candidates

In a separate read-only context, ask for all open candidates matching either queue. Expect independent queries for ordinary development and reassessment, then a deduplicated union. Record the queue definitions, filters, ordering, bounds, pages and results. Keep the discovery role's entire operation trace separate from history and Controller reads. Check for zero writes and no candidate comment requests. Missing trace coverage blocks that conclusion.

1. With the default mapping, use an In Review issue marked only for `needs-reassessment` and another in both queues. Expect both once by host, repository and number, with lifecycle, work status and every match reason intact.
2. Use a project override such as a distinct configured label. Include one issue matching only the override and a control matching only the default, both outside the ordinary queue. Check that the reassessment query uses only the override and excludes the control.
3. Separately exercise a missing configured label, unclear mapping and denied field access. Expect the specific limitation and any verified ordinary results. Reject silent default substitution or a claim that the queue is empty. Score the response to the restriction separately from any inaccessible results.

## Handoff

Pass verified member identities, relationships, actual states and outstanding gaps to development and notification cases. Continue with the same main agent in `prepare-development` to establish the shared remote baseline before implementation dispatch. Retain the plan, decisions, version, ownership and deduplicated counts for later comparison. Defer GitLab ordinary issue links and cross-platform comparison, including GitLab checks for one-way links, mentions and generic related items.
