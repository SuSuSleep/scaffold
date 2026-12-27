# Acceptance reporting contract

Read this whole file in each participating workspace, including recovery and cross-issue handling. Use the active Workflow's direct declarations and actual authority. This contract supplies neither. Existing host assignments, issue comments, links and accessible originals suffice.

## Assign one owner

- The Coordinator assigns implementation only to a feature Worker for new or changed behavior or a repair Worker for a deviation. Resolve unclear intent first. Refuse unsupported work through the original channel. Follow the dispatch reference for any claim already made. No generic implementation fallback.
- The same Worker implements, self-checks, commits and verifies. For formal issue work that Worker also publishes and reads back the result through the outer Workflow in the same session. The parent feature Worker can add integration tests and reports directly on the parent. Do not start a separate reporting agent. The Coordinator checks the return and never performs technical checks.
- A standalone technical request returns through its conversation or task handoff, even with an issue link and commenting rights. Keep the tested revision, originals, limits, responsibility and progress there. Resume from that handoff and workspace, recheck contrary evidence and return there without creating an issue or waiting for a comment. A formal assignment retains its reporting duty through access failures.

## Identify the record

Use the existing Worker assignment, platform, host, full project, source issue number or IID, scope, decision references, permissions and return point. The Worker is the sole writer of its technical report. Use that same issue for lookup, publication, confirmation and corrections. Parent reports belong to the parent and link child records in place.

1. Bind the report to a recoverable unique host assignment or source issue assignment link before writing. Time, commit, account or session name alone cannot identify it. Only if none exists may the authorized assigner append and verify a neutral assignment comment without a judgment. Resolve an uncertain write before creating anything else.
2. When a technical judgment exists, identify its round, owner and scope. The same assignment ID suffices if unique to that judgment. A technical recheck gets a new round and report identity even at the same SHA. Use the recoverable Worker assignment plus round to distinguish reports without creating an agent. Keep the original assignment through retries, transfer, readback and transcription corrections.
3. If missing prerequisites prevent parent dispatch, the Coordinator publishes and confirms verified facts within authority, including the missing prerequisites, affected criteria, owner and next action. Report checks not started, items untested, round inapplicable and any unobtained target explicitly. Never infer a verdict. Link the first actual round and its new assignment to that record. A technical BLOCKED after starting retains its round.

## Establish the technical result

Before implementation map accepted criteria, interactions, failure and regression paths to cases. Fill gaps and return ambiguous expectations for decision. Follow the applicable test-first policy. Both intended unit and integration failures must be observed when required. Setup errors or a green suite added afterward cannot demonstrate that sequence.

For changes, commit within authority after self-checks pass. When existing tests suffice on an unchanged candidate use its commit directly. Inspect actual contents including hooks and generated changes. Verify the exact repository and full SHA with passing unit and integration checks, applicable lint, regression and task-specific checks before PASS. Supply per-item observations, judgment, owner, originals and limits. Include applicable screenshots, counts, measured coverage or agent events. Identify skips and unmeasured items.

Correct recoverable failures in the same Worker, self-check, commit and verify again. Return FAIL for repeated failure without progress, BLOCKED for unavailable prerequisites. Report actual integration failures directly and route fixes to the responsible Workers. Without a verifiable commit describe the base, differences, incomplete work and untested scope. Never claim success. Report terminal failures and blocks honestly.

## Present the result

Use one evidence set per assignment, round and tested target. Apply the relevant local templates in the reader's language. Remove prompts, examples and unused rows. Keep limitations, risks, failed checks, pending actions, owners and decisions visible outside folds. Use Markdown `<details>` with a summary and blank lines around its contents. Where unsupported, link accessible evidence or put essential details last.

- **Worker** — Start the [issue comment](../../../templates/issue-comment/acceptance-report.md) directly with Acceptance Criteria, then Metadata. Copy every originally assigned criterion verbatim in order, including bug recovery checks. Preserve safe text and escape unintended tracker actions. Hold unsafe publication for resolution. Show the summary, risks and next action before folded implementation, verification, knowledge and evidence. Include dependencies and parent impact for children. Each technical recheck gets its own complete snapshot linked to the previous report in Metadata, even at the same SHA. Preserve prior comments. A retry or transcription correction keeps its round.
- **Delivery owner** — Use the [PR/MR description](../../../templates/review-request/description.md) for creation and authorized updates. Highlight review decisions, include verification by category and link the confirmed report for the submitted target. Preserve unrelated reviewer text. Verify the actual description and link on readback.
- **Responding agent** — Use the [conversation result](../../../templates/conversation/development-result.md) for the concise human handoff. Keep internal assignment evidence available to the caller. Show only confirmed links and distinguish pending publication, checklist sync, submission and human acceptance. Standalone work uses this view alone.

Count each assigned criterion once. Show verified / total and the percentage, including all unchecked items in the denominator. Check only supported satisfaction. For every unchecked item give the reason and FAIL for an observed violation, BLOCKED for a missing prerequisite or NOT TESTED for an unperformed check. Derive marks from this round's evidence, never from existing marks. If no criteria exist, state the gap and omit the percentage. Never infer technical PASS from the count. Shorter PR/MR and chat labels must still map one-to-one to the same items. Update delivery facts as they occur without rewriting historical snapshots.

## Publish and confirm

For a GitHub assignment that includes reporting, use the existing permission to comment unless restricted. Verify destination and scope. Check GitLab authority from the assignment and account, using permitted reads when unclear. Apply these limits to assignment, publication, additions, corrections and recovery. Local-only, prohibited, uncertain authority or uncertain destination means no external writes. Keep a safe draft and pending owner. Never test access by posting. Stop writes on denial.

Compare the listed results with the originals. Return contradictions, missing required material or wrong-revision evidence to the technical phase in this same session before claiming success. Preserve the owner's judgment separately from delivery status. On the source issue inspect relevant pages, original bodies and later corrections. Verify platform, project, issue, author, native ID and link, assignment, round, target and actual content. The current confirmed issue text is the formal record. A local copy, draft or returned ID cannot establish it.

### Synchronize the source checklist

After confirming the current comment and any corrections, the same Worker checks separate Body edit authority. Comment permission alone is insufficient. Follow the [shared Issue Body procedure](../../create-issue/references/issue-body.md) through reservation, fresh read, conditional update where available and combined readback. Verify the latest applicable round and exact item correspondence before editing. Change only the matching acceptance checkbox marks, including clearing prior passes on regression, blockage or missing verification. Leave unrelated tasks, later requirements, wording, order and other issues untouched. A child cannot check a parent criterion.

Verify an already matching Body without rewriting. Stop affected edits on a stale round, changed or ambiguous text, missing checklist, competing edit or uncertain access. Keep the confirmed report and technical judgment separate from sync status. Return confirmed, pending or inapplicable sync with the reason, owner and next action. On recovery check current effects and round again, repair only proven omissions within authority and never repost a report to retry a Body edit.

## Recover, correct and recheck

- **Interrupted session.** Recover the original Worker assignment, actual effects and pending writes. Resume that Worker first. If the session ended and cannot resume, use normal task recovery with one authorized owner. Keep the original assignment and round even if the host session changes. Never create a reporting-only session. Leave unconfirmed work pending. Other agents must not repost.
- **Uncertain receipt or restored access.** The Worker inspects the actual issue and all necessary pages as above. Reuse a matching record. Stay read-only while lookup, match or pending writes are uncertain. Send only after ruling out existing and in-flight effects. No technical rerun for a lost receipt.
- **Transcription error.** Compare originals, append a linked same-round correction and read it back. Preserve history. For a misplaced post establish actual effects first, handle the wrong location within authority and supply only what is missing on the correct issue.
- **Contrary technical evidence.** Hold affected reliance and any pending false success. Establish whether publication occurred and exclude in-flight effects before retry. If published, the assigner and delivery owner verify visible limits, scope and recheck ownership on the source issue. The authorized assigner supplies and reads back missing limitations before formal recheck. If confirmed unpublished, document limits and responsibility in the original handoff. The technical owner rechecks, then a new report links the new judgment to the previous record or identifies the discarded conclusion in the first report. Restore only supported scope after confirmation.

## Finish one round before the next

Changed contents or a different delivery commit always require fresh verification and reporting, including README-only edits. Self-check and commit edits. For an existing new commit verify it directly without an empty commit. Preserve earlier evidence for its original target only. Standalone work uses its original channel.

A later requirement leaves this round's criteria intact. Finish verification, issue publication and readback, then submit the verified result for review as below. Keep later requirements visible and pending for reassessment. Combine concurrent target changes and effective requirements in one follow-up assignment. Never assign a parallel recheck to the previous Worker. Contrary evidence about this round follows recovery above.

## Check before delivery

Use one procedure for standalone, child and parent features and repairs. The Coordinator owns delivery unless explicitly assigned to one authorized operator. Keep each effect separate in the responsible Context.

1. Verify scope, eligibility, permissions, ownership, current contents and full SHA, assigned criteria and decisions, technical owner's PASS, unit and integration passes, applicable regression, lint and task evidence. Compare the confirmed source issue text including later corrections. Hold submission on FAIL, BLOCKED, incomplete or withdrawn evidence, missing readback, a mismatch or insufficient authority. Return technical and publication gaps to the original Worker. A later requirement alone does not invalidate a current PASS.
2. Check actual source and destination projects, branches, ownership and remote refs. Children normally target the Feature Integration Branch. For a parent require an approved source containing all contributions and parent tests against the final target. Push only the verified task revision when needed and authorized. Never overwrite shared work. Confirm the full remote SHA.
3. Inspect requests by actual endpoints, commit and state. Reuse or update the matching open PR/MR. Create only after confirmed absence. Link the technical report and show pending work to reviewers. Verify request identity, source SHA, target and the [review description](#present-the-result). Append and read back only missing delivery details on the originating issue, including commit, branch, request link, relevant decisions and next human action. Verify any authorized status change separately.
4. On interruption or uncertain effects check refs, requests, issue pages, authors, identifiers, bodies and in-flight writes first. Reuse confirmed effects and retry only proven omissions. A failed lookup never justifies a new write. Keep credentials and private diagnostics out of reports.
5. After delivery readback reassess applicable later requirements. Pending work prevents final completion. Submission for review does not authorize acceptance, merge, closure, release or deployment. Merge requires human decision.

## Handle cross-issue effects immediately

Raise possible effects to the assigner immediately. A Worker passes them up the chain and retains responsibility until acknowledged. The Coordinator or standalone main agent starts read-only impact analysis immediately under the collaboration Rule, even while publication is pending. Trace references, dependencies, criteria, evidence, recipients, uncertainty and owners. Hold only affected work. Do not redefine requirements.

Only after human confirmation of the problem, notification content and targets and required acceptance and authority may the designated sender act. Send immediately with a distinct comment and native ID per decision per destination. Read back the body before checking or applying a required marker. These notices are separate from acceptance reports.

On recovery inspect each actual comment, marker, follow-up, return link and later disposition. Repair only confirmed omissions, such as a still-required missing marker. A receipt contradicting text or an uncertain effect blocks resending, replacement and marking for that item. Preserve verified work elsewhere. The receiving Coordinator verifies each disposition and its evidence before clearing a marker. Keep parent obligations open until required sends, reassessments, rechecks and current integration evidence are complete.
