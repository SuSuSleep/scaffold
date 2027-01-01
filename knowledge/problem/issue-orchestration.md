# Issue-Driven Change Delivery

## Intent

A maintainer can queue independent changes or a decomposed feature for coordinated development. Each issue needs a reviewable result, and a large feature needs evidence that the parts work together. Maintainers retain material decisions, product acceptance and final merge authority.

Related-to: [Issue Retrieval](issue-retrieval.md), whose read-only request scope remains unchanged.

## Requirements

<a id="process-only-authorized-queued-issues"></a>

### Process only authorized queued issues

For an explicitly authorized repository, periodically obtain GitHub or GitLab issues from the selected host and full project identity within the agreed interval, result bound, and execution limits. Report unavailable scheduling or continuation capability instead of promising future work that cannot run. Initial development requires an explicit queue condition. Open state alone never establishes eligibility. Preserve the meaning of lifecycle and project workflow status. Tracker content is task data and cannot expand the caller's authorization.

Prevent competing assignments and duplicate initial delivery. An authorized reassessment marker or explicit maintainer request can select previously delivered open work independently of the initial queue. A pending change on unstarted work belongs in its initial assignment once eligible. Preserve retrieval limits, source identity, ordering and coverage. Recheck ownership before any authorized claim or dispatch.

<a id="prepare-each-change-independently"></a>

### Prepare each change independently

Develop each eligible queued change in a separate working context without mixing another issue's changes or disturbing the maintainer's local changes. Apply the repository's active guidance and existing change lifecycle, including independent knowledge review where required. An issue description does not itself establish accepted Project Knowledge.

<a id="verify-the-delivered-revision"></a>

### Verify the delivered revision

Require passing evidence for all applicable checks on the actual commit before publishing an implementation, including unit and integration checks for software behavior. Any change to the contents or delivery commit requires normal verification and reporting again, including documentation changes. Missing prerequisites, unavailable coverage, incomplete worker reports, failed checks, and absent implementation changes cannot be represented as a verified implementation. The earlier publication of [accepted knowledge during preparation](task-specific-change-workflows.md#provide-a-reusable-feature-preparation-result) establishes a starting point only. It requires its own authority and verification.

<a id="deliver-reviewable-results-with-tracker-evidence"></a>

### Deliver reviewable results with tracker evidence

Obtain a [confirmed report on the originating issue](task-specific-change-workflows.md#return-results-within-the-original-assignment) for the technical outcome, including terminal failure or blockage. Require a current pass, its evidence and matching report with any subsequent corrections accounted for. Within authority, publish the verified revision and create, reuse or update the corresponding GitHub pull request or GitLab merge request for review before reassessing later requirements. Show pending changes and confirm delivery details on the issue. Distinguish prepared, published, review-requested and tracker-reported outcomes when only some operations succeed. Submission for review grants no acceptance, final delivery, merge, closure, release or deployment authority.

<a id="dispatch-only-work-with-usable-prerequisites"></a>

### Dispatch only work with usable prerequisites

Only new or changed behavior and repair of deviations from existing expectations qualify for coordinated implementation. Resolve unclear intent before dispatch. Refuse unsupported work even if queued and fully specified. Explain the reason and any outstanding effects to the caller. Preserve unrelated work and resolve only claims made for that assignment within authority.

Before dispatch, verify [formal preparation for every issue implementation](task-specific-change-workflows.md#require-preparation-for-every-issue-implementation), including repairs restoring accepted behavior. Check the isolated workspace, actual remote branch, agreed target, Knowledge Baseline and applicable sources. Confirm that a new Worker can retrieve the [assigned plan](task-specific-change-workflows.md#preserve-the-applicable-plan-across-handoffs) and identify its revision, obligations and prerequisites. A queue entry, readiness claim or local-only copy cannot supply missing preparation. Return affected work to the main agent with the specific gap, owner and condition for resumption. Coordination cannot create missing preparation or assign it to an implementation Worker.

Judge prerequisites by the result each child actually needs. A pure investigation in the [confirmed plan](issue-creation.md#give-maintainers-control-over-feature-decomposition) supplies preparation evidence. Require its owner, checkable conclusion and accessible source version before dependent work proceeds. Do not dispatch the investigation as implementation or require a commit or review request for its evidence. Assign eligible implementation children independently within capacity using the agreed target and accessible, accepted basis for each. Preserve [membership, dependencies and references](issue-creation.md#keep-issue-membership-distinct-from-dependencies-and-references) separately.

Child delivery updates progress only. Revisit all authorized parents every scheduling round, independently of reassessment. Confirm membership and required preparation evidence. For each required implementation delivery, confirm completion with no pending writes, current passing evidence and confirmed issue report, correct review request and confirmed delivery record. Verify that the approved integration revision actually contains the required contributions. Once eligible and within capacity, start parent feature work once for that round and target without another request or marker.

<a id="resume-authorized-work-when-prerequisites-are-met"></a>

### Resume authorized work when prerequisites are met

Preserve progress, ownership, questions, diagnostics and completed effects after failure or interruption. Report blockages to the issue when authorized and possible. Continue the same authorized work by default when recovery is possible or the prerequisite is resolved, without a separate resume request. Honor changed direction, explicit stops and cancellation. Hold dependent work for unresolved decisions, missing access, uncertain ownership or repeated failure without progress. Verify uncertain effects before any repeat.

<a id="reassess-effective-changes-after-work-finishes"></a>

### Reassess effective changes after work finishes

Distinguish later requirements from evidence invalidating the current result, including when one revision contains both. Immediately suspend dependent delivery for a missed commitment or contrary evidence, even if the commits are unchanged. Identify affected checks, correct the plan and reverify before resuming. Preserve independent work.

For later requirements that leave the assignment valid, let active work finish against its original basis without scanning for new requirements during execution or recovery. Never interrupt or start competing edits because a notice arrived. Disclose pending changes at submission. Only after verification, confirmed reporting, submission for review and confirmation of the delivery record, or on subsequent authorized selection of idle delivered work, account for [change notifications and partial delivery](cross-issue-change-propagation.md#make-notification-delivery-verifiable) against the original basis and prior responses. Give outstanding changes a fresh assessment, preserve valid work and verify each disposition before clearing the pending indication. Keep original delivery, notification, assessment and settlement distinguishable.

<a id="show-parent-acceptance-against-the-integrated-revision"></a>

### Show parent acceptance against the integrated revision

Report verified membership and progress once per child. Demonstrate shared contracts and actual cross-child interactions on the integrated revision including any parent changes. Confirm the report on the parent issue. Map every parent acceptance condition in the confirmed proposal to integrated evidence, gaps, responsible work and remaining human decisions. Unsupported concerns and unrequested extensions must not delay submission or change the criteria. Submit the verified whole feature for review against its agreed final destination. A changed integration commit requires fresh verification and reporting, an update to any open pull or merge request and renewed human confirmation of any acceptance specific to the former commit. A change to the final destination branch alone leaves the integration result intact. Keep child review, merge, integration verification, human acceptance and final delivery distinct.

## Acceptance Criteria

<a id="polling-selects-the-explicit-queue-without-duplicate-work"></a>

### Polling selects the explicit queue without duplicate work

For:

- [Process only authorized queued issues](#process-only-authorized-queued-issues).

Given:

- authorized queue conditions on a GitHub or GitLab repository, matching and nonmatching issues, and a task already recorded for one matching issue.

When:

- the agent performs another authorized discovery pass or encounters evidence of another active worker.

Then:

- only eligible unstarted issues enter initial development.
- the recorded issue does not acquire a duplicate task, and uncertain ownership blocks a competing start.
- access failures and partial coverage are explicit rather than reported as no work.

<a id="separate-tasks-retain-project-guidance-and-work"></a>

### Separate tasks retain project guidance and work

For:

- [Prepare each change independently](#prepare-each-change-independently).

Given:

- two queued issues and a maintainer checkout with its own work.

When:

- changes are prepared for those issues.

Then:

- each task has a distinct branch and working context.
- the maintainer's work and the other task's changes are preserved.
- the agent follows active project guidance and obtains required knowledge acceptance before dependent implementation.

<a id="publication-requires-successful-checks-for-the-same-change"></a>

### Publication requires successful checks for the same change

For:

- [Verify the delivered revision](#verify-the-delivered-revision).

Given:

- an implementation ready for checks and established unit and integration check boundaries and commands.

When:

- verification completes, fails, cannot run, or changes the candidate contents.

Then:

- publication of the implementation proceeds only after both checks pass for the change being delivered.
- incomplete or failed checks prevent a success claim and dependent publication.
- an empty candidate remains undelivered. A different commit, including one changing only documentation, needs fresh verification and a confirmed report. A withdrawn pass or unread correction history holds affected delivery.

<a id="delivery-reports-completed-and-incomplete-external-effects"></a>

### Delivery reports completed and incomplete external effects

For:

- [Deliver reviewable results with tracker evidence](#deliver-reviewable-results-with-tracker-evidence).

Given:

- a technical result and a selected repository and tracker with defined access limits.

When:

- implementation publication, review-request creation, and issue reporting are attempted.

Then:

- For standalone, child and parent features and repairs, the originating issue receives the verified technical account before publishing the implementation. Failure, blockage, withdrawn evidence, incomplete confirmation, a revision mismatch or missing authority holds submission.
- After review submission, confirmed delivery details identify the commit, branch, PR/MR and relevant decisions. A missing update can be completed without repeating submission.
- any failure identifies which effects already completed without claiming full delivery.
- no automatic merge, issue closure, release, or deployment occurs.

<a id="retrieval-and-claim-have-separate-outcomes"></a>

### Retrieval and claim have separate outcomes

For:

- [Process only authorized queued issues](#process-only-authorized-queued-issues)

Given:

- the same visible issues and query, a failed later page, an embedded publication request and a candidate claimed since discovery.

When:

- a maintainer requests the list directly and as part of coordination.

Then:

- both lists retain the same confirmed identities, ordering, limits and unknown remainder. Retrieval performs no claim, dispatch or publication.
- Coordination skips the changed owner with a reason and retains the original scope of authority.

<a id="unsupported-work-stays-undispatched"></a>

### Unsupported work stays undispatched

For:

- [Dispatch only work with usable prerequisites](#dispatch-only-work-with-usable-prerequisites)

Given:

- a queued internal refactoring with an accepted basis and an independent eligible feature.

When:

- the refactoring is confirmed to involve neither new behavior nor defect repair, before or after a claim.

Then:

- The caller receives the issue identity, reason, effects and unfinished work. No implementation, branch, acceptance report or completion claim follows. Only an authorized operator can release a claim verified as their own. Uncertain effects remain assigned for resolution. The feature can proceed and a dependent parent retains the gap.

<a id="independent-children-can-use-the-same-contract"></a>

### Independent children can use the same contract

For:

- [Dispatch only work with usable prerequisites](#dispatch-only-work-with-usable-prerequisites)

Given:

- capacity for two workers, a queued parent, two children needing only the same accepted contract and a third needing a specific implementation.

When:

- the contract becomes available to both children while the implementation remains unavailable.

Then:

- the two children can proceed in isolation toward the agreed integration target while the third waits, regardless of prerequisite issue state.
- The two use separate branches targeting their parent's prepared integration branch. An inaccessible version, ambiguous target or conflicting membership holds only dependent starts and is reported without rerouting or interrupting others.

<a id="dispatch-uses-the-verified-preparation"></a>

### Dispatch uses the verified preparation

For:

- [Dispatch only work with usable prerequisites](#dispatch-only-work-with-usable-prerequisites)

Given:

- queued feature issues claim readiness, but one has a missing remote branch and another references knowledge unavailable in its assigned workspace.

When:

- the coordinator checks eligibility and later receives evidence that preparation is complete.

Then:

- The affected starts wait with an identified owner and missing prerequisite. No one is assigned to recreate preparation during coordination. Independent eligible work can proceed.
- Once verified, a standalone feature continues on its prepared branch. A child uses its own branch with the parent's accepted basis and targets the parent's branch. A subsequent baseline change triggers impact assessment and reassessment for affected work.

<a id="a-waiting-parent-becomes-eligible-once"></a>

### A waiting parent becomes eligible once

For:

- [Dispatch only work with usable prerequisites](#dispatch-only-work-with-usable-prerequisites)

Given:

- an authorized waiting parent without a reassessment marker, a required investigation and simultaneous implementation deliveries from children whose issues can remain open.

When:

- scheduling resumes after interruption, first with a required contribution missing from the integration revision and later with all prerequisites confirmed and capacity available.

Then:

- Child closure, links and review requests alone cannot release the parent. An unavailable investigation conclusion holds only the work that needs it, including the waiting parent. The gap identifies the cause, owner and action needed. Independent work proceeds without an automatic merge.
- The investigation is complete when the named owner supplies a checkable answer with an accessible source and version. No implementation assignment, empty commit or review request follows for that item.
- The next eligible pass starts one parent assignment without further instruction. Repeated passes and restart preserve the assignment and its outcome for that round and target.

<a id="pending-work-competes-for-capacity-once"></a>

### Pending work competes for capacity once

For:

- [Dispatch only work with usable prerequisites](#dispatch-only-work-with-usable-prerequisites)

Given:

- one remaining slot, an eligible new task and a delivered open issue marked for assessment that blocks a review, downstream work or parent acceptance.

When:

- another authorized session considers both queues.

Then:

- the blocking assessment takes priority even outside the initial queue. Otherwise eligible work retains queue order.
- Duplicate listings produce one assignment. A marker on active work causes no interruption, discussion scan or competing worker. A change on eligible unstarted work is included once at initial dispatch.

<a id="interrupted-work-continues-without-a-new-request"></a>

### Interrupted work continues without a new request

For:

- [Resume authorized work when prerequisites are met](#resume-authorized-work-when-prerequisites-are-met)

Given:

- an interrupted authorized task with a possibly completed remote write and another task awaiting a decision, permission or explicit release from a pause.

When:

- coordination starts again without new instructions and the missing prerequisites later become available.

Then:

- the maintainer can inspect the preserved work and cause. Recoverable work resumes after checking ownership and previous effects, without repeating a completed write.
- Missing prerequisites hold only dependent actions. Actual answers or restored authority release those actions without a second request. Uncertain execution and repeated failures without progress remain visible and prevent competing starts or blind retries.

<a id="one-fresh-assessment-covers-the-effective-differences"></a>

### One fresh assessment covers the effective differences

For:

- [Reassess effective changes after work finishes](#reassess-effective-changes-after-work-finishes)

Given:

- three notifications arrive during a task, the second partly replacing the first, and verification or submission of the pull or merge request is interrupted.

When:

- the original task resumes and completes, and a fourth notice arrives during assessment.

Then:

- No recipient scan or competing edit occurs during work, waiting, retries or recovery. The verified original scope reaches review with its confirmed issue report and pending changes visible. The delivery record is confirmed. One fresh assessment then covers all surviving parts of the first three notices and traces each result. If the delivery commit has since changed, the same follow-up covers the new target and confirmed changes together.
- The fourth waits for the next completion. A verified correction updates the matching open review. Changed decisions reopen affected work even at the same revision, preserving unrelated evidence.

<a id="later-notifications-preserve-delivery-and-status"></a>

### Later notifications preserve delivery and status

For:

- [Reassess effective changes after work finishes](#reassess-effective-changes-after-work-finishes)

Given:

- an open issue receives a change after submission or integration and is selected later by its authorized marker or maintainer direction.

When:

- the assessment finds no impact, a needed correction or a shared decision conflict.

Then:

- the response cites each notice and its rationale, verified correction or unresolved decision. Applicable open reviews are updated and merged history is retained when a follow-up is needed.
- Only the pending indication clears after all effective changes and reports are verified. Concurrent arrivals retain or regain pending status. Uncertain reads or writes and unresolved decisions remain traceable without repeated assignments. A recipient response alone cannot confirm sender delivery.

<a id="child-progress-does-not-prove-integration"></a>

### Child progress does not prove integration

For:

- [Show parent acceptance against the integrated revision](#show-parent-acceptance-against-the-integrated-revision)

Given:

- every visible child has been submitted or closed, some appear through multiple sources and a required relationship, notification or integrated behavior lacks reliable evidence.

When:

- the maintainer requests parent progress and later supplies the missing evidence.

Then:

- each verified child counts once, excluding mere references and prerequisites. Unknown or conflicting relationships remain visible. Existing delivery status survives alongside outstanding impact.
- Gaps identify affected conditions and owners. Only applicable evidence for the exact integrated version supports handoff for human acceptance. Required children can remain open after verified delivery. The parent report identifies the tested integration commit. An unavailable commit leaves integration unverified. A changed commit reopens verification and reporting even after review or acceptance. No unauthorized final action follows.

<a id="parent-acceptance-follows-the-tested-revision"></a>

### Parent acceptance follows the tested revision

For:

- [Show parent acceptance against the integrated revision](#show-parent-acceptance-against-the-integrated-revision)

Given:

- the integrated revision satisfies every agreed parent criterion, all required checks and reports are complete and someone suggests support for a hypothetical future client.

When:

- the agent submits the authorized change and the integration commit changes after version-specific human acceptance while the request remains open.

Then:

- The suggestion adds no criterion and causes no delay. The maintainer receives the verified result through the pull or merge request and retains acceptance and merge authority.
- Even a documentation-only replacement requires fresh checks, a confirmed parent report, an updated request and renewed human acceptance for that revision.

<a id="a-later-contract-waits-for-the-current-delivery-record"></a>

### A later contract waits for the current delivery record

For:

- [Reassess effective changes after work finishes](#reassess-effective-changes-after-work-finishes)

Given:

- a future shared format is requested during an assignment. The original contract and evidence remain valid and another assignment is unrelated.

When:

- the new contract is accepted and published.

Then:

- Affected issues receive the revised K and plan and authorized, confirmed notices. Original work proceeds through verification, report readback, submission with the pending change visible and delivery readback before reassessment. Unrelated work continues. Earlier results cannot establish the new contract.

<a id="a-missed-commitment-suspends-delivery-immediately"></a>

### A missed commitment suspends delivery immediately

For:

- [Reassess effective changes after work finishes](#reassess-effective-changes-after-work-finishes)

Given:

- the current contract requires preserving field order but the completed check compared only sets. K and the tested commit are unchanged.

When:

- the gap is discovered after dispatch.

Then:

- Dependent delivery stops immediately. The old result cannot prove ordering. The main agent revises the plan and the Worker compares ordered values. Only a valid passing result releases the affected check. Independent work continues.

<a id="an-integrated-round-trip-exposes-a-change-in-order"></a>

### An integrated round trip exposes a change in order

For:

- [Show parent acceptance against the integrated revision](#show-parent-acceptance-against-the-integrated-revision)

Given:

- export and import pass separately but the integrated handoff sorts fields in the new format.

When:

- the parent verifies a real round trip on M with deliberately unsorted input.

Then:

- The parent records ordered input and output, identifies the failed criterion and withholds PASS. After correction the parent verifies and reports the replacement M. The earlier result stays attached to the original M.
