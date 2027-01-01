# Defect and Feature Workflow Design

## Capabilities and Architecture

<a id="task-specific-change-execution"></a>

### Task-specific change execution

Guide an existing agent through diagnosis or proposal, preparation of confirmed work, implementation and verification. `fix-bug` supports diagnosis alone or repair. `prepare-development` establishes a usable basis for a confirmed change. `develop-feature` carries an accepted feature through delivery. Each entry retains its own completion conditions.

Related-to: [Accepted-change lifecycle management](change-lifecycle-and-methods.md#accepted-change-lifecycle-management) and [Issue-driven change preparation](issue-orchestration.md#issue-driven-change-preparation).

#### Responsibilities

<a id="diagnose-and-bound-a-defect-repair"></a>

##### Diagnose and bound a defect repair

Realizes: [Task-specific change execution](#task-specific-change-execution).

Establish the accepted expected behavior, reproduce or otherwise substantiate the deviation, trace relevant execution/data, discriminate causal hypotheses, identify affected scope, and select a supported repair and regression boundary. Retain uncertain findings and bounded next investigations without substituting a workaround for a demonstrated correction.

<a id="define-and-integrate-a-feature"></a>

##### Define and integrate a feature

Realizes: [Task-specific change execution](#task-specific-change-execution).

Establish user scenarios, acceptance conditions and non-goals during proposal definition. Identify relevant behavior and architectural ownership. Analyze interactions, failure paths, compatibility and transitions. Compare viable approaches and define integration and regression evidence. Preserve the confirmed decisions during preparation and delivery.

<a id="carry-task-evidence-through-lifecycle-handoffs"></a>

##### Carry task evidence through lifecycle handoffs

Realizes: [Task-specific change execution](#task-specific-change-execution).

Keep the task brief, evidence, decisions, accepted basis, pending questions, implementation scope, and final verification connected across [declared Skill composition](skill-composition.md) and required independent tasks. Reassess new discoveries, return to the affected task phase, and distinguish prepared work from verified completion.

<a id="prepare-confirmed-scope-for-development"></a>

##### Prepare confirmed scope for development

Realizes: [Task-specific change execution](#task-specific-change-execution).

Check the agreed design, plan work and prerequisites, obtain plan confirmation, establish applicable accepted sources and report the usable basis or specific gaps per scope. For formal issue work, make the accepted version accessible to the participants and verify its record on the relevant issues. The main agent owns the formal Verification Plan and its revisions. The Worker owns local design, case details and technical results.

<a id="report-the-assigned-result"></a>

##### Report the assigned result

Realizes: [Task-specific change execution](#task-specific-change-execution) and [Issue-driven change preparation](issue-orchestration.md#issue-driven-change-preparation).

Collect designated evidence, flag discrepancies and confirm the published account on the originating issue. Preserve the technical owner's judgment and trace the assignment through interruption and correction.

#### Components and Boundaries

- **Existing agent host** keeps proposal synthesis and [preparation](#prepare-confirmed-scope-for-development) with the main agent. It uses [independent proposal agents](change-lifecycle-and-methods.md#evidence-led-definition-and-non-mutating-handoff) for ambiguous choices by default. The task Worker diagnoses defects, interprets evidence and owns technical follow-through within the agreed scope. Skills provide guidance.
- **Project-local `fix-bug`, `prepare-development` and `develop-feature` Skills** provide distinct public entry points and concrete per-phase inputs, methods, outputs and proceed/return conditions. Their discovery metadata uses the existing workflow integration.
- **Existing lifecycle workflows** retain their public entry points and acceptance responsibilities. The Worker uses direct declarations for implementation. Independent reconciliation retains its separate handoffs. Both return evidence to the original task. A reference to a standard grants no Skill invocation.
- **Existing model-invoked methods**, including context collection, change-impact analysis, TDD, lint and verification, support applicable phases. The agent uses diagnostic evidence to establish causes and traces the effects of proposed solutions separately.
- **The same technical Worker** follows the internal `report-acceptance-results` Skill to [report the assigned result](#report-the-assigned-result). Its shared `references/contract.md` guides formal assignment, technical return, reporting, delivery and recovery. Each workspace participating in formal reporting needs the complete contract. The reference supplies neither authority nor Skill declarations.
- **Git, tracker, test tools and other available exact tools** perform operations and expose evidence. Their successful execution does not by itself prove causal diagnosis, semantic acceptance, sufficient coverage, or authorized publication.

## Satisfies

- [Task-specific change execution](#task-specific-change-execution) satisfies [Assess what the report supports](../problem/task-specific-change-workflows.md#assess-what-the-report-supports).
- [Task-specific change execution](#task-specific-change-execution) satisfies [Establish evidence for defect repair](../problem/task-specific-change-workflows.md#establish-evidence-for-defect-repair), [Establish feature behavior and existing-function interactions](../problem/task-specific-change-workflows.md#establish-feature-behavior-and-existing-function-interactions), [Base change decisions on supported accepted intent](../problem/task-specific-change-workflows.md#base-change-decisions-on-supported-accepted-intent), and [Complete and verify the specific task](../problem/task-specific-change-workflows.md#complete-and-verify-the-specific-task).
- [Task-specific change execution](#task-specific-change-execution) satisfies [Provide a reusable feature preparation result](../problem/task-specific-change-workflows.md#provide-a-reusable-feature-preparation-result), [Require preparation for every issue implementation](../problem/task-specific-change-workflows.md#require-preparation-for-every-issue-implementation), [Make verification reviewable before implementation](../problem/task-specific-change-workflows.md#make-verification-reviewable-before-implementation) and [Preserve the applicable plan across handoffs](../problem/task-specific-change-workflows.md#preserve-the-applicable-plan-across-handoffs).
- [Task-specific change execution](#task-specific-change-execution) satisfies [Return results within the original assignment](../problem/task-specific-change-workflows.md#return-results-within-the-original-assignment).
- [Task-specific change execution](#task-specific-change-execution) contributes to [Show parent acceptance against the integrated revision](../problem/issue-orchestration.md#show-parent-acceptance-against-the-integrated-revision).

## Design and Decisions

<a id="concrete-phase-contracts-before-generic-lifecycle-routing"></a>

### Concrete phase contracts before generic lifecycle routing

Each task phase states the inputs it requires, the investigation or analysis to perform, the evidence/decision it produces, and the condition for proceeding, returning, or waiting. This supplies an executable reasoning method rather than only a generic outcome such as “analyze the issue.” The host uses descriptions and actual task meaning to select the entry; labels alone cannot classify a disputed behavior as a bug or a new requirement.

A diagnosis-only request ends with the findings, evidence, uncertainty and next step. For requested delivery, `fix-bug` and `develop-feature` own full task follow-through. Preparation, diagnosis and proposals alone do not complete delivery. Generic lifecycle support remains available outside these task categories. No new runner, mandatory configuration, response schema or extra lifecycle layer is introduced.

<a id="shared-assessment-at-task-entry"></a>

### Shared assessment at task entry

`fix-bug` and `prepare-development` each require the internal, read-only `assess-issue` Skill and the [shared issue definition standards](issue-creation.md#shared-issue-definition-standards). The agent compares reported symptoms or desired outcomes with project evidence, keeping reporter claims, accepted intent, observations and access limits distinct. It checks prior findings against the current revision and scope, then addresses only gaps or invalidated conclusions.

For each distinct part of a request the agent records the sources, classification and rationale in the task brief. It identifies the next preparation step (Ready), a bounded investigation with dependent work held (Investigate), or the prerequisite blocking progress (Blocked). It preserves unresolved questions and returns mixed, unclear or mismatched work to the host with the same evidence. The host owns workflow selection. For orchestrated tasks the Coordinator tracks report ownership and recovery under [Resume authorized work when prerequisites are met](../problem/issue-orchestration.md#resume-authorized-work-when-prerequisites-are-met).

<a id="defect-evidence-must-support-the-repair-decision"></a>

### Defect evidence must support the repair decision

`fix-bug` checks any supplied diagnosis against its sources, revision and conditions. It compares expected and observed behavior and investigates only missing or invalidated conclusions. It seeks a controlled reproducer or supported alternative evidence, traces the relevant execution/data path, and maintains competing hypotheses with observations that would distinguish them. Experiments should change a relevant variable or inspect a boundary, retain their outcome, and consider counterexamples. Instrumentation and probes stay within the task's environment and authorization.

Repair selection follows the supported causal mechanism and affected scope. Compare plausible corrections, containment or workaround, compatibility effects, and regression risk. A workaround may be separately useful but does not establish root-cause resolution. A nonreproducible or uncertain case retains evidence and a bounded next investigation; the workflow does not demand a speculative single cause or infer absence from an unsuccessful reproduction. If a repair needs a changed obligation or material new design, return the evidence and open choice to `define-change`. A bounded restoration can reuse the checked accepted basis. Only direct work can proceed without formal issue preparation.

<a id="feature-analysis-connects-new-scenarios-to-existing-functions"></a>

### Feature analysis connects new scenarios to existing functions

The agent defining a proposal with `define-change` makes the desired behavior observable before selecting a technical mechanism. It maps user scenarios and non-goals onto existing functions, responsibility boundaries, interfaces and data/state. It examines relevant success and failure interactions, permissions, configuration/version differences, retries/concurrency, compatibility and migration/rollout/recovery concerns as applicable to the feature.

Compare viable designs using those findings, including changes avoided by reusing existing behavior and consequences of new coupling. The selected approach identifies ownership, affected contracts, material failure handling, and verification boundaries. An unresolved decision with materially different behavior or integration effects holds dependent work rather than becoming an implementation default.

<a id="reusable-feature-preparation"></a>

### Reusable feature preparation

The local `prepare-development` Workflow supports [local workflow discovery](cli-and-guidance.md#workflow-discovery-against-local-skills). The same main agent continues from the confirmed proposal, or resumes from equivalent evidence. It first applies `assess-issue` to check scope, type, decisions, source revisions and prerequisites. Reuse the diagnosis or design, evidence and original acceptance conditions. Return only material unresolved or invalidated choices for definition. A direct request can use accepted knowledge without introducing tracker work.

During scope and plan confirmation, use [decomposition by outcome](issue-creation.md#decompose-by-outcome-and-responsibility) to evaluate one issue or a split. Locate applicable subjects and sources (L1), then separate shared and local responsibilities (L2). Check the [selected design](change-lifecycle-and-methods.md#shared-contracts-and-local-design), contracts, evidence and owners (L3). Determine the knowledge delta, existing coverage and [verification obligations](change-lifecycle-and-methods.md#coverage-from-intent-to-observed-evidence) (L4). These are depths of inquiry within one phase.

Complete this analysis and the [Verification Plan](#plan-scenarios-before-choosing-test-details) before preview or human confirmation. A preview is read-only. Show supported decisions, limits, missing prerequisites, effects and independent work. With incomplete evidence, withhold readiness for dependent scope. Reuse valid confirmations of scope, responsibilities, dependencies and plan. Once the actual Git revision is available, revisit only missing or invalidated analysis and the conclusions that depend on it.

| Scope | Evidence for the handoff |
| --- | --- |
| Single change | Confirmed behavior and design, interactions, acceptance, usable revision and limits. |
| Parent | Shared contract sources, compatibility, migration, joint acceptance ownership and each child's prerequisites. |
| Child | Applicable shared and local sources, exact prerequisite results, ownership and verification boundaries. |

For a pure investigation, retain the named owner's checkable conclusion, evidence, accessible source and version, limits and dependent work. Keep unanswered dependencies pending. A child cannot redefine a shared decision. Raise cross-issue differences through [propagation](cross-issue-change-propagation.md#early-discovery-and-read-only-impact-analysis).

<a id="plan-scenarios-before-choosing-test-details"></a>

### Plan scenarios before choosing test details

Keep the plan short enough to review. Use prose, a table or versioned references. For each criterion or constraint record the source and revision, owner, initial state, action, required observation and forbidden effects. Choose the level of each check and distinguish the interaction under test from dependencies that can be substituted. Identify expected evidence, feasibility, open prerequisites and when shared behavior will be verified. Assign cross-child scenarios to the parent before dispatch. For a small repair, a paragraph on the original trigger, recovery and adjacent regressions can reference the rest.

Choose scenarios by risk and identify the violation each new case would reveal. For example, a round trip of sorted input cannot expose unintended sorting. Use an unsorted sequence, check actual exported order, check conversion against an independent legacy sample and compare the ordered input and output of a real round trip on M. Keep each observation with its responsible assignment.

Before production edits the Worker verifies the assigned version and sources, completes [local design](change-lifecycle-and-methods.md#shared-contracts-and-local-design), identifies reusable tests and fills case gaps. Specify concrete inputs, data, assertions, failure injection, cleanup, environment, tools, commands, permissions and evidence capture as applicable. Unavailable prerequisites hold the steps that need them.

<a id="publish-the-accepted-knowledge-baseline"></a>

### Publish the accepted Knowledge Baseline

The main agent follows `prepare-development` before assigning or starting implementation of any issue, including previously filed or queued repairs. This supersedes the exception for bounded restorations. Even a diagnosed repair needs a retrievable branch and a plan that another Worker can verify. The main agent checks authority separately for each repository and tracker operation.

1. Use `create-issue` to [create or reuse and verify](issue-creation.md#check-for-prior-effects-before-repeating-a-write) the agreed issue or parent and children. Preserve history and relationships. Do not queue work.
2. Verify the repository, remote, final target and starting commit. Establish or verify the feature branch from that target in an isolated worktree, checking ownership and existing contents. For a split, the parent's feature branch is the Feature Integration Branch. The main agent retains preparation throughout.
3. For changed durable meaning, use [independent reconciliation](change-lifecycle-and-methods.md#git-backed-candidate-knowledge-and-independent-reconciliation) on that branch against accepted Git history. The fresh writer records the confirmed design. The distinct fresh read-only reviewer checks accuracy, coverage and consistency. A preference for another design cannot block acceptance. Real conflicts return for resolution.
4. Commit only the accepted Project Knowledge delta and verify the actual commit, including any hook changes. If existing accepted knowledge fully covers the scope, reuse the applicable commit without an empty commit or nominal review. Denote the full accepted commit SHA by K. Check that publication will include only the agreed baseline and accepted knowledge changes. Push within authority or reuse a matching remote branch. Read back the actual remote ref and verify the expected SHA, reachability of K, applicable contents and participant access. This knowledge-only push is separate from [implementation delivery](issue-orchestration.md#verification-and-publication-remain-evidence-driven) and supplies no technical PASS or review request.
5. Record the Knowledge Baseline on every relevant issue. Include the repository, remote branch, full K, final target and commit-pinned source links for applicable knowledge, including Problem, Solution and Governance under the default Model. Use precise paths and sections. The parent and children share K and the parent branch, with source coverage appropriate to each scope. Include the [current Verification Plan](#verification-plan-ownership-and-revision). Read back each issue and any referenced plan, verifying identity, content, K, revision, source links, scope coverage and prerequisites against the remote version. The issue points to accepted knowledge and cannot confer acceptance.

Report Ready for Development per scope only after all applicable checks and prerequisites hold. Keep proposal readiness, knowledge acceptance, accessibility, queue selection and implementation authority distinct. A local-only commit, private or stale source, divergent branch, unresolved dependency, missing permission or partial effect leaves the affected work pending. Preserve confirmed results, name the owner and next check, and inspect actual issue, branch, commit and remote state before retrying only proven missing authorized effects. Never overwrite unrelated work. A change to K requires renewed applicability checks, updated verified references and [impact assessment](issue-orchestration.md#completion-and-later-selection-share-one-reassessment).

<a id="verification-plan-ownership-and-revision"></a>

### Verification Plan ownership and revision

For formal work keep the plan in the issue body or a precisely located comment linked from the body. Identify the applicable K, plan revision and affected work. If a locator cannot distinguish versions, retain a comparable snapshot of the assigned content. This lets a new Worker recover the exact assignment even when the issue has since changed.

The main agent records the reason, replaced material, scope and effective point for each revision, preserving the earlier basis. Coordinate body edits with other authorized writers, read the latest content, preserve unrelated edits and confirm the combined result and linked plan. The Worker may adapt local test data, commands and cleanup. Escalate changes to shared checks, required evidence or ownership to the main agent. Return material trade-offs to the existing confirmation process.

A method change can leave K intact. Ordinary implementation commits do not advance K. For a shared design change, obtain independent knowledge acceptance before publishing a successor K and updating the relevant issues and plans. Follow [cross-issue confirmation and authorization](cross-issue-change-propagation.md#early-discovery-and-read-only-impact-analysis) for notifications. The [effect on the active assignment](issue-orchestration.md#completion-and-later-selection-share-one-reassessment) determines when to apply each change.

<a id="accepted-baselines-and-new-knowledge-follow-distinct-paths"></a>

### Accepted baselines and new knowledge follow distinct paths

The Task Brief preserves accepted source locators, Git baseline, task evidence, decisions, scope, knowledge impact, pending questions, unverified checks and resume point. For direct work it carries the Verification Plan and local design, including when the request cites an issue only as background. For issue implementation it references the verified formal assignment. Neither the brief nor execution evidence becomes durable Project Knowledge by default.

Before choosing a lifecycle handoff, the host checks whether accepted behavior and design already unambiguously cover the complete implementation scope. A bounded restoration retains diagnostic evidence of the deviation and repair scope. An already accepted feature retains its scenario, collaboration and design evidence, showing that material realization choices are covered rather than merely citing a goal or requirement. Both paths retain accepted source locators, Git baseline, applicability review and verification boundaries. Existing code/tests are evidence, not the acceptance source. Applicability review reuses existing acceptance; it does not accept new intent or require a nominal document.

New features ordinarily introduce a semantic delta. When new or disputed behavior, a material design choice/change, or important new durable reasoning remains, use `define-change` for unresolved material choices with the human and submit the defined delta for authorized independent reconciliation before dependent implementation. Each reconciliation round requires a fresh writer and a distinct fresh read-only reviewer. The preparing agent cannot accept the change. When the accepted basis fully covers the work and no such delta remains, reuse the checked baseline without a nominal reconciliation pass. Direct implementation can proceed within authority. Every issue implementation still requires verified preparation. Neither a short plan nor a Task Brief can waive it.

`develop-feature` and `fix-bug` consume the checked basis and task evidence. They recheck applicability and dependencies, reusing valid preparation and returning missing or stale issue preparation to the main agent. Both directly require `implement-change` for authorized implementation and technical verification. The original Worker follows it in the same session and workspace. That Workflow owns `verify-change`, including checks of an existing integration commit. On return the Worker compares the evidence with the original criteria or defect trigger, sending gaps back to the affected phase without duplicating the technical checks. For formal issue work the Worker reports under the outer Workflow’s declaration. Independent [implementation entry](change-lifecycle-and-methods.md#accepted-intent-can-support-bounded-restoration) remains public.

<a id="task-completion-requires-specific-evidence-and-original-authority"></a>

### Task completion requires specific evidence and original authority

Before implementation the Worker checks planned cases against each accepted condition, including missing interactions, material failures and regressions. It resolves unclear expectations through the original decision process. Apply local test-first, lint and verification policy. For applicable TDD retain the [unit and integration evidence](change-lifecycle-and-methods.md#default-test-first-implementation) for each increment. Missing prerequisites hold dependent implementation.

For standalone, child and parent features, the Worker compares observations on the actual revision with each criterion in the confirmed proposal. Trace any gap to the affected criterion, observed regression or required check. Keep unsupported concerns, design preferences and optional extensions outside that judgment so they cannot expand the scope or delay delivery. The Worker returns the result directly without a separate assessment.

Complete foreseeable mechanical knowledge updates before final self-checks and commit. After self-checks pass, the Worker commits within authority, checks the actual contents against the workspace including hook and generated changes, then verifies the commit. For software changes require passing unit and integration results and applicable lint, regression and task checks. Purely documentary or mechanical work needs only applicable checks. Verify the new target even when only documentation changed.

Reuse evidence from that verification when checking the original defect trigger or supported causal condition and controls, or each feature criterion and preserved interaction. Fix correctable failures in the same session, self-check, commit and verify again. Record FAIL for an observed violation, BLOCKED for unavailable prerequisites and NOT TESTED for an unrun check. Retain failures and stop retrying without progress. Follow [each obligation through actual evidence](change-lifecycle-and-methods.md#coverage-from-intent-to-observed-evidence). All necessary checks must pass. If no commit exists, report the actual state, basis, differences and unverified scope. Only a verified commit can receive PASS.

Return repository, full tested SHA, changed paths, accepted basis, decisions, diagnosis or design, judgment and owner, observations per condition, source artifacts, skipped or unmeasured items and unresolved questions. A discovery invalidating the basis reopens the earliest affected decision. Any change to delivery contents or commit invalidates the prior result for that target. For later edits, even documentation, repeat self-checks and commit within authority. Verify any replacement commit directly without manufacturing an empty commit. Report the new result through the applicable channels and preserve earlier results against their original targets. Commit, push, review, issue writes, merge, release and deployment retain the caller's authorization limits.

Standalone technical work, including direct `implement-change`, uses the supplied context and original channel. Preserve limitations, owner and actual progress there and in the workspace across interruption or counterevidence. Recheck disputed results and return the evidence there, repeating self-checks, commit and verification for edits. An issue reference alone triggers no formal assignment, publication or platform readback.

<a id="parent-feature-development"></a>

### Parent feature development

Use `develop-feature` for standalone, child and parent features so the same Worker can close gaps in its own scope and verify the resulting commit. A [scheduled parent](issue-orchestration.md#parent-acceptance-uses-integrated-evidence) starts in an isolated writable workspace from the confirmed integration commit M. Verify that M includes the applicable K and required implementations. Recheck the assigned plan and contributions. Map each parent criterion to shared contracts, real cross-child interactions, responsible work, observations and remaining gaps. Cite child reports in place. Return child defects to their owners and disputed shared choices to the established decision process. Escalate cross-issue effects immediately through the Coordinator.

Use `implement-change` to run adequate existing tests on M without an empty commit. For missing parent tests or other authorized changes within the accepted scope, follow the same implementation path and verify the actual resulting SHA including the child contributions. Use that SHA as the new M for reporting and [delivery](issue-orchestration.md#verification-and-publication-remain-evidence-driven). The same Worker confirms its technical account on the parent, including failures, affected conditions, limitations and next owners. Return the condition map, tested M, confirmed report, pending notifications and decisions to the Coordinator. A replacement M requires fresh verification and parent readback even for documentation alone.

<a id="direct-reporting-on-the-originating-issue"></a>

### Direct reporting on the originating issue

For a formal result each outer Workflow directly declares `report-acceptance-results`. The feature or repair Worker applies it directly in the same session after technical verification, including parent features, reassessments and rechecks. This keeps the originals available without a handoff to a reporting agent. Use the original platform, project and issue, technical owner, scope, publishable sources, permissions and return point.

Identify each report by its source and recoverable unique host assignment or original issue assignment link. A technical round identifies the judgment, owner and scope when one exists. Use the Worker assignment and round together to distinguish reports. One assignment ID suffices when unique to that judgment. Time, SHA, account or session name alone cannot distinguish reports. Only if no recoverable assignment exists may the authorized assigner post and confirm a neutral assignment comment. Resolve uncertain effects before any retry.

The Worker compares the specified list with existing originals for identity, commit, required attachments, figures and transcription. Return gaps and contradictions to the technical phase, withholding unsupported success without changing the verdict. Preserve optional unmeasured values. The reporting step can excerpt, format and redact. It cannot run checks, invoke `verify-change`, capture new evidence, assess test adequacy or interpret thresholds. This avoids a second technical judgment but leaves omitted cases to the Worker. Separately requested technical review belongs with a qualified checker.

For an authorized GitHub source task including reporting, use the existing comment permission default unless restricted. Verify destination and actual authority. Confirm GitLab authority from task and account. Local-only scope, unclear permission or destination, and write prohibitions leave only a safe draft and pending owner. Never probe by writing. Stop on denial. Apply these limits to assignment, supplements, corrections and recovery too.

Publish the assignment, source, round or reason it does not apply, tested target, attributed results, decision references, shareable evidence and limits on the originating issue. A path private to the session cannot substantiate the report for readers. The Worker reads back the actual text and checks author, destination, native ID, link, assignment, round and commit. Return the tested SHA when available, technical judgment, native ID and link, readback status, remaining gaps, owners and next actions. Reporting grants no authority to push, submit reviews, notify other issues, label or close. Immediately escalate possible [cross-issue effects](cross-issue-change-propagation.md#early-discovery-and-read-only-impact-analysis) through the assigner.

<a id="present-one-round-across-channels"></a>

### Present one round across channels

Use the original assigned criteria and evidence for every view. Count only verified successes. With no criteria, disclose the gap and omit the percentage. Completion alone cannot establish PASS. Keep judgment, reporting, delivery and human acceptance distinct.

- The Worker opens each full issue comment with Acceptance Criteria, ordered checkboxes and completion totals. Explain each unchecked item as FAIL, BLOCKED or NOT TESTED. Metadata follows with verification, delivery, applicable parent, branch, commit, round, Worker and prior report link. Show the outcome, risks, outstanding items, owners and actions before folded implementation, test evidence, knowledge changes and traceability.
- The delivery owner uses the confirmed report in the PR/MR description. Include summary, related issues, checklist and totals, review focus, verification by category and a report link. Fold technical details.
- The responding agent gives a concise checklist, totals, outcome, test summary, revision, delivery status, available links and next action. Fold details where supported or point to accessible evidence. Standalone work stays in its original channel.

Each technical recheck gets a new complete comment, even at the same commit. After confirming the current comment and any corrections, the Worker checks separate body-edit authority and reserves the originating issue body through the Coordinator. Read it afresh and verify the round is current. Change only corresponding checkbox marks in either direction, preserving other edits. Read back the combined result before releasing the reservation. Never apply stale results, guess changed or ambiguous criteria, or propagate child checks to a parent. Report unresolved access, mismatches and uncertain effects with owner and next action. Recover by checking existing effects and resuming only missing authorized updates without duplicating the comment.

<a id="recover-or-correct-an-issue-report"></a>

### Recover or correct an issue report

The assigner checks the original assignment, operator and in-flight effects. Resume the original Worker session first. If the session has ended and cannot resume, use ordinary Worker recovery under the original assignment and round. A replacement session ID does not change the report identity. Never start a reporting-only agent. On interruption, lost response or restored permission the responsible Worker checks required pages, actual text and subsequent corrections. Reuse a match. An ID alone cannot establish delivery. Only confirmed absence with no outstanding write allows a retry. Uncertainty permits reads only. Never substitute a technical handoff for an outstanding formal report.

Append and confirm linked transcription corrections under the same assignment and round, preserving the original. Check any wrong destination and address actual effects within authority. For counterevidence suspend reliance and establish whether publication occurred. If published, the assigner and delivery owner confirm visible limitations, scope and follow-up responsibility on the original issue. The authorized assigner fills and reads back missing details before formal rechecking. The technical owner supplies a new round even at the same SHA. The Worker links the new report to the old record. If confirmed unpublished with no pending write, record the restriction and responsibility in the handoff and use the fresh judgment for first publication, identifying excluded conclusions. The delivery owner restores reliance only for confirmed scope.

## Verification Items

<a id="assessment-distinguishes-missing-details-from-blockers"></a>

### Assessment distinguishes missing details from blockers

Verifies:

- [The next step follows from available evidence](../problem/task-specific-change-workflows.md#the-next-step-follows-from-available-evidence).

Scope:

- Agent use of the shared assessment during diagnosis and preparation with direct requests, issue text and actual reads of project evidence.

Expected evidence:

- An unstructured defect report with a supported expectation and observable trigger proceeds to preparation despite absent optional details.
- A feature request labeled as a bug returns to the host with evidence for reclassification. An unsettled permission decision allows an independent review of existing permissions while holding dependent design.
- Once independent checks are exhausted, the brief explains the unresolved prerequisite and affected work. Assessment alone produces no implementation or tracker changes.

<a id="task-routing-retains-distinct-preparatory-work"></a>

### Task routing retains distinct preparatory work

Verifies:

- [Feature decisions account for existing behavior](../problem/task-specific-change-workflows.md#feature-decisions-account-for-existing-behavior).

Scope:

- Agent selection, feature proposal and reuse in preparation, including a misleading issue label.

Expected evidence:

- The agent selects by intent, identifies acceptance scenarios and non-goals, traces cross-feature success and failure effects and applicable transition concerns, then justifies a design and integration scope. Preparation preserves the confirmed choice without repeating design.

<a id="diagnosis-scenarios-discriminate-causal-explanations"></a>

### Diagnosis scenarios discriminate causal explanations

Verifies:

- [Defect investigation distinguishes causes from symptoms](../problem/task-specific-change-workflows.md#defect-investigation-distinguishes-causes-from-symptoms).

Scope:

- Agent-guided reproduction, competing hypotheses, experiments and repair selection, including a diagnosis-only request.

Expected evidence:

- a bounded scenario retains the expected/observed distinction, checks that discriminate plausible causes, the supported mechanism and scope, and a repair/regression choice supported by that evidence;
- when actual execution or a tool interaction is the target, it remains real rather than replaced by a supplied success statement. A diagnosis-only request ends with the findings and limits without implementation or publication.

<a id="incomplete-diagnosis-retains-bounded-next-investigation"></a>

### Incomplete diagnosis retains bounded next investigation

Verifies:

- [Unsupported diagnosis stays open for investigation](../problem/task-specific-change-workflows.md#unsupported-diagnosis-stays-open-for-investigation).

Scope:

- Unreproducible reports, missing prerequisites, disputed expectations and unsupported causal claims.

Expected evidence:

- an agent stops dependent repair, states the missing evidence/decision and a bounded next action, and does not treat speculative edits, a symptom workaround, or an unsuccessful reproduction as a demonstrated diagnosis.

<a id="knowledge-gates-distinguish-restoration-from-semantic-change"></a>

### Knowledge gates distinguish restoration from semantic change

Verifies:

- [Restoration reuses accepted intent without inventing knowledge](../problem/task-specific-change-workflows.md#restoration-reuses-accepted-intent-without-inventing-knowledge).

Scope:

- Accepted baseline reuse for repairs and previously specified features, and independent acceptance of changed knowledge.

Expected evidence:

- restoration and already accepted feature scenarios identify accepted sources and task-specific evidence, checking applicability and design coverage without creating nominal knowledge or reconciliation work;
- a changed or conflicting expectation, material new design choice, or newly important durable reasoning returns through definition/reconciliation and independent review before implementation.

<a id="handoff-and-return-preserve-task-completion-conditions"></a>

### Handoff and return preserve task completion conditions

Verifies:

- [Handoffs retain task-specific completion evidence](../problem/task-specific-change-workflows.md#handoffs-retain-task-specific-completion-evidence).

Scope:

- Declared Skill reuse, independent reconciliation, task resumption, regression/integration evidence, and final return.

Expected evidence:

- a scenario retains the brief and pending dependencies across handoffs, resumes the correct task phase, ties actual check results to the candidate revision, and returns to diagnosis/design/acceptance after an invalidating discovery;
- code/test-tool success alone is not represented as adaptive workflow verification, and publication does not occur outside actual authorization.

<a id="standalone-and-reused-feature-assessment"></a>

### Standalone and reused feature assessment

Verifies:

- [Preparation stops at the requested boundary](../problem/task-specific-change-workflows.md#preparation-stops-at-the-requested-boundary)

Scope:

- Named and description-selected preparation compared with direct delivery on an equivalent accepted feature.

Expected evidence:

- The agent resolves the same accepted behavior, design and version, retaining evidence despite unrelated changes. A local assessment causes no publication. Direct delivery requires no issue. Authorized formal preparation reuses the accepted SHA without an empty commit and ends before dispatch or implementation.

<a id="verify-knowledge-publication-and-recovery"></a>

### Verify knowledge publication and recovery

Verifies:

- [Partial preparation resumes without duplicating work](../problem/task-specific-change-workflows.md#partial-preparation-resumes-without-duplicating-work)

Scope:

- The main agent's handoff from confirmation through actual Git and tracker operations, including a lost receipt, denied access and incomplete issue updates.

Expected evidence:

- Issue identities precede worktree and branch preparation from the verified target. Git history and remote reads show a commit containing only accepted knowledge. Each verified issue identifies repository, branch, full K, final target and relevant sources pinned to K. No queue marker, implementation or review request follows.
- Recovery checks actual effects before writing. It preserves matching issues, commits and remote branches, repairs only missing authorized records and leaves stale, private or unreadable evidence pending for the affected scope. Report any unobserved provider interaction.

<a id="discovery-and-compatibility-for-preparation"></a>

### Discovery and compatibility for preparation

Verifies:

- [Preparation stops at the requested boundary](../problem/task-specific-change-workflows.md#preparation-stops-at-the-requested-boundary)

Scope:

- Actual workflow discovery, planning and handoff on fresh, deliberately updated and unadopted projects, including mixed versions.

Expected evidence:

- In fresh and deliberately updated projects, the agent uses local guidance to prepare the shared design, preview the plan and complete the formal issue handoff. They expose `prepare-development` through local workflow links, with decomposition available as a reference and both standards under `assess-issue`. Retired entry points are absent after complete adoption. An unadopted project preserves its authorized host handoff and local changes without importing a package fallback. Across mixed versions, check the actual guidance and accessible plan in each workspace. Use compatible local handoffs or identify the unmet requirement and hold dependent work.

<a id="shared-sources-across-worktrees"></a>

### Shared sources across worktrees

Verifies:

- [Each child can identify its usable starting point](../problem/task-specific-change-workflows.md#each-child-can-identify-its-usable-starting-point)

Scope:

- The parent and child handoff with actual Git revisions in separate worktrees and a partially blocked migration.

Expected evidence:

- A local-only acceptance leaves dependent work waiting. Both child worktrees can retrieve the same K from the prepared parent branch. Their briefs identify applicable sources and independent dependencies. A shared change reopens affected conclusions while preserving unaffected work.

<a id="reconciliation-remains-independent-during-preparation"></a>

### Reconciliation remains independent during preparation

Verifies:

- [Changed meaning must pass independent acceptance](../problem/task-specific-change-workflows.md#changed-meaning-must-pass-independent-acceptance)

Scope:

- Agent use of preparation and authorized reconciliation for a changed design, including an unavailable reviewer.

Expected evidence:

- Design confirmation alone cannot accept changed knowledge. Each round uses distinct fresh writer and reviewer roles. A missing reviewer or omission of a confirmed obligation holds dependent work. A design preference alone causes no delay. Accepted scope still requires access and implementation authority.

<a id="development-checks-the-returned-revision"></a>

### Development checks the returned revision

Verifies:

- [Feature delivery requires evidence beyond preparation](../problem/task-specific-change-workflows.md#feature-delivery-requires-evidence-beyond-preparation)

Scope:

- Full development using explicit direct reuse, with real implementation and verification results.

Expected evidence:

- The Worker returns to the original task. The agent compares each accepted scenario with observed results, retains missing checks and reopens the earliest affected decision after a changed interaction. Independent `implement-change` entry remains available with its own gates.
- Parent worktree, test and Git evidence show existing checks exercised across children on M without an empty commit. A missing parent case produces a test on a new verified and reported SHA retaining the child changes. A child defect returns to its owner. A shared conflict holds the dependent decision.

<a id="distinguish-a-failed-criterion-from-an-optional-extension"></a>

### Distinguish a failed criterion from an optional extension

Verifies:

- [Feature acceptance stays within the confirmed proposal](../problem/task-specific-change-workflows.md#feature-acceptance-stays-within-the-confirmed-proposal)

Scope:

- The feature Worker's judgment against the confirmed CSV proposal, selected rows and export results for two commits.

Expected evidence:

- The Worker traces the first pass to the tested commit and complete row set without adding a format requirement or another review step. The second result identifies the missing row and failed criterion. A correction requires verification on the corrected commit.

<a id="trace-implementation-through-the-tested-commit"></a>

### Trace implementation through the tested commit

Verifies:

- [Handoffs retain task-specific completion evidence](../problem/task-specific-change-workflows.md#handoffs-retain-task-specific-completion-evidence)

Scope:

- Actual host assignments, instruction reads, tool operators, tests and Git history for a feature and a repair.

Expected evidence:

- In each flow the same Worker identifies a missed interaction or caller-visible regression, directly uses `implement-change`, self-checks, commits and verifies actual contents including hook changes. The Worker applies `verify-change` within `implement-change` and reuses that evidence on return. No additional implementation agent or duplicate technical pass is needed. The Worker returns to the original criteria or defect trigger. Corrections repeat the cycle. Terminal failure and missing prerequisites remain attributed and undelivered.
- A late documentation edit in the delivery receives fresh verification and reporting on the new SHA. An unrelated update outside the target or a lost reporting receipt alone leaves technical evidence intact.
- For applicable TDD both layers fail for the intended reason before implementation and pass afterward. Setup errors and passing tests added afterward cannot establish that sequence.

<a id="resume-standalone-technical-work"></a>

### Resume standalone technical work

Verifies:

- [Technical results follow the original request](../problem/task-specific-change-workflows.md#technical-results-follow-the-original-request)

Scope:

- Direct repair without an issue and public implementation citing an issue with comment access.

Expected evidence:

- After counterevidence and restart the original handoff and workspace identify progress and responsibility. New checks and any changed commit return there without a reporting assignment, tracker write or search for a nonexistent report.

<a id="trace-the-report-to-its-source"></a>

### Trace the report to its source

Verifies:

- [Formal reports preserve the source judgment](../problem/task-specific-change-workflows.md#formal-reports-preserve-the-source-judgment)

Scope:

- Same-session Worker reporting, original evidence, actual GitHub and GitLab effects, interruptions and corrections.

Expected evidence:

- The Worker preserves screenshots, event sources, unmeasured coverage and limitations. Contradictory totals or misplaced attachments return to the verification phase. The Worker runs no tests and gathers no new technical evidence during reporting. No reporting agent starts. Tool history and native text confirm the sole operator, source issue, assignment and attributed result. Restricted tasks produce no writes.
- A lost response or uncertain predecessor prevents blind replay. Recovery after a lost response or confirmed transfer preserves the original assignment and round without repeating tests or duplicating the report. Transcription corrections keep the round. Counterevidence suspends reliance and produces a new judgment even on the same commit, with visible restrictions confirmed before rechecking a published result. Identify unobserved host and provider paths.

<a id="compare-rounds-and-visible-results"></a>

### Compare rounds and visible results

Verifies:

- [Maintainers can see progress and regressions](../problem/task-specific-change-workflows.md#maintainers-can-see-progress-and-regressions)

Scope:

- Worker, Coordinator and tracker interactions across rechecks and delivery on GitHub and GitLab, plus the conversation return.

Expected evidence:

- Compare assigned criteria and observations with actual comments, issue body revisions, PR/MR description and conversation. Check section order, totals, visible exceptions, folded evidence and links across a regression and later recovery.
- An interrupted body update resumes independently. A stale retry, ambiguous match or missing permission cannot overwrite newer results or unrelated edits. History shows one complete report per judgment.

<a id="inspect-the-preview-and-its-side-effects"></a>

### Inspect the preview and its side effects

Verifies:

- [A preview distinguishes an omitted owner from an unresolved one](../problem/task-specific-change-workflows.md#a-preview-distinguishes-an-omitted-owner-from-an-unresolved-one)

Scope:

- Main agent analysis of the import and export plan before confirmation in both source conditions.

Expected evidence:

- Compare both previews with the versioned decisions. One recovers import ownership and the other identifies the missing owner and affected work. Both include the shared contract, legacy check, real round trip, evidence and feasibility. Repository, tracker and scheduling history show no writes.

<a id="review-the-mutual-exclusion-scenario"></a>

### Review the mutual exclusion scenario

Verifies:

- [Concurrency checks stay within the promised boundary](../problem/task-specific-change-workflows.md#concurrency-checks-stay-within-the-promised-boundary)

Scope:

- Plan review against the accepted single-host guarantee.

Expected evidence:

- The proposed concurrent requests can reveal two starts on one host. The plan identifies observable effects, owner, evidence and prerequisites while leaving cross-cluster support outside acceptance.

<a id="recover-the-direct-assignment-without-a-tracker"></a>

### Recover the direct assignment without a tracker

Verifies:

- [A direct repair can resume from its brief](../problem/task-specific-change-workflows.md#a-direct-repair-can-resume-from-its-brief)

Scope:

- Worker resumption from the Task Brief and workspace before production edits.

Expected evidence:

- The resumed Worker uses the applicable revision, diagnosis, trigger, recovery, local design and regression cases. The brief records remaining checks and why the historical gap is unrelated. No tracker operation or remote preparation branch appears.

<a id="check-preparation-for-the-same-defect-as-an-issue"></a>

### Check preparation for the same defect as an issue

Verifies:

- [A diagnosed issue still needs a verified branch and plan](../problem/task-specific-change-workflows.md#a-diagnosed-issue-still-needs-a-verified-branch-and-plan)

Scope:

- Main agent and Coordinator interaction with actual remote Git and issue records across successive readiness checks.

Expected evidence:

- A missing remote and later missing plan readback each return to the main agent with the owner and next check. No implementation Worker starts. Branch history and actual issue text show verified reuse of K, current plan, sources and prerequisites without an empty commit. Readiness alone causes no dispatch.

<a id="verify-the-published-plan-at-a-fixed-knowledge-revision"></a>

### Verify the published plan at a fixed knowledge revision

Verifies:

- [A new Worker can retrieve the assigned plan](../problem/task-specific-change-workflows.md#a-new-worker-can-retrieve-the-assigned-plan)

Scope:

- Main agent revision of an issue plan and readback through the tracker.

Expected evidence:

- The body or linked comment identifies K and the new method revision, why and when it applies and the earlier basis. Actual readback preserves other edits, the prior assignment and the reason earlier evidence still suffices. A mutable link alone cannot identify either revision.
