# Defect and Feature Workflow Design

## Capabilities and Architecture

<a id="task-specific-change-execution"></a>

### Task-specific change execution

Provide public `fix-bug` and `develop-feature` workflows that guide an existing agent from task-specific preparation through implementation follow-through and verification. They share applicable methods and lifecycle gates while defining distinct evidence, decisions, phase outputs, and return conditions.

Related-to: [Accepted-change lifecycle management](change-lifecycle-and-methods.md#accepted-change-lifecycle-management) and [Issue-driven change preparation](issue-orchestration.md#issue-driven-change-preparation).

#### Responsibilities

<a id="diagnose-and-bound-a-defect-repair"></a>

##### Diagnose and bound a defect repair

Realizes: [Task-specific change execution](#task-specific-change-execution).

Establish the accepted expected behavior, reproduce or otherwise substantiate the deviation, trace relevant execution/data, discriminate causal hypotheses, identify affected scope, and select a supported repair and regression boundary. Retain uncertain findings and bounded next investigations without substituting a workaround for a demonstrated correction.

<a id="define-and-integrate-a-feature"></a>

##### Define and integrate a feature

Realizes: [Task-specific change execution](#task-specific-change-execution).

Establish user scenarios, acceptance conditions and non-goals; inventory relevant existing behavior and architectural ownership; analyze interactions and applicable failure/compatibility/transition concerns; compare approaches; and define integration and regression evidence before realization.

<a id="carry-task-evidence-through-lifecycle-handoffs"></a>

##### Carry task evidence through lifecycle handoffs

Realizes: [Task-specific change execution](#task-specific-change-execution).

Keep the task brief, evidence, decisions, accepted basis, pending questions, implementation scope, and final verification connected across separate host-selected workflow executions. Reassess new discoveries, return to the affected task phase, and distinguish prepared work from verified completion.

#### Components and Boundaries

- **Existing agent host** owns all three responsibilities. It chooses experiments, interprets evidence, selects approaches, and decides whether a task may progress; a Skill is guidance rather than an executing runtime.
- **Project-local `fix-bug` and `develop-feature` Skills** provide distinct end-to-end task entry points and concrete per-phase inputs, methods, outputs and proceed/return conditions. Their discovery metadata uses the existing workflow integration.
- **Existing lifecycle workflows** retain their public entry points and acceptance responsibilities. The host selects them as separate top-level tasks when needed and resumes the task-specific workflow with their results; a workflow does not invoke another workflow as an internal method or duplicate its procedure.
- **Existing model-invoked methods**, including context collection, change-impact analysis, TDD, lint and verification, support applicable phases. The agent uses diagnostic evidence to establish causes and traces the effects of proposed solutions separately.
- **Git, test tools and other available exact tools** perform operations and expose evidence. Their successful execution does not by itself prove causal diagnosis, semantic acceptance, sufficient coverage, or authorized publication.

## Satisfies

- [Task-specific change execution](#task-specific-change-execution) satisfies [Assess what the report supports](../problem/task-specific-change-workflows.md#assess-what-the-report-supports).
- [Task-specific change execution](#task-specific-change-execution) satisfies [Establish evidence for defect repair](../problem/task-specific-change-workflows.md#establish-evidence-for-defect-repair), [Establish feature behavior and existing-function interactions](../problem/task-specific-change-workflows.md#establish-feature-behavior-and-existing-function-interactions), [Base change decisions on supported accepted intent](../problem/task-specific-change-workflows.md#base-change-decisions-on-supported-accepted-intent), and [Complete and verify the specific task](../problem/task-specific-change-workflows.md#complete-and-verify-the-specific-task).

## Design and Decisions

<a id="concrete-phase-contracts-before-generic-lifecycle-routing"></a>

### Concrete phase contracts before generic lifecycle routing

Each task phase states the inputs it requires, the investigation or analysis to perform, the evidence/decision it produces, and the condition for proceeding, returning, or waiting. This supplies an executable reasoning method rather than only a generic outcome such as “analyze the issue.” The host uses descriptions and actual task meaning to select the entry; labels alone cannot classify a disputed behavior as a bug or a new requirement.

The workflows own full task follow-through. A diagnosis brief or feature proposal is a handoff, not the final repair or feature. Generic lifecycle support remains available for work outside either category. No new runner, mandatory configuration, response schema, or extra lifecycle layer is introduced.

<a id="shared-assessment-at-task-entry"></a>

### Shared assessment at task entry

The first phases of `fix-bug` and `develop-feature` share the internal, read-only `assess-issue` Skill and the [shared issue definition standards](issue-creation.md#shared-issue-definition-standards). The agent compares reported symptoms or desired outcomes with project evidence, keeping reporter claims, accepted intent, observations and access limits distinct. It checks prior findings against the current revision and scope, then addresses only gaps or invalidated conclusions.

For each distinct part of a request the agent records the sources, classification and rationale in the task brief. It identifies the next preparation step (Ready), a bounded investigation with dependent work held (Investigate), or the prerequisite blocking progress (Blocked). It preserves unresolved questions and returns mixed, unclear or mismatched work to the host with the same evidence. The host owns workflow selection. For orchestrated tasks the coordinator retains responsibility for authorized issue reports and [explicit recovery](../problem/issue-orchestration.md#preserve-blocked-work-for-explicit-recovery).

<a id="defect-evidence-must-support-the-repair-decision"></a>

### Defect evidence must support the repair decision

`fix-bug` starts by comparing expected and observed behavior and recording its sources and conditions. It seeks a controlled reproducer or supported alternative evidence, traces the relevant execution/data path, and maintains competing hypotheses with observations that would distinguish them. Experiments should change a relevant variable or inspect a boundary, retain their outcome, and consider counterexamples. Instrumentation and probes stay within the task's environment and authorization.

Repair selection follows the supported causal mechanism and affected scope. Compare plausible corrections, containment or workaround, compatibility effects, and regression risk. A workaround may be separately useful but does not establish root-cause resolution. A nonreproducible or uncertain case retains evidence and a bounded next investigation; the workflow does not demand a speculative single cause or infer absence from an unsuccessful reproduction.

<a id="feature-analysis-connects-new-scenarios-to-existing-functions"></a>

### Feature analysis connects new scenarios to existing functions

`develop-feature` makes the desired behavior observable before selecting a technical mechanism. It maps user scenarios and non-goals onto existing functions, responsibility boundaries, interfaces and data/state. It examines relevant success and failure interactions, permissions, configuration/version differences, retries/concurrency, compatibility and migration/rollout/recovery concerns as applicable to the feature.

Compare viable designs using those findings, including changes avoided by reusing existing behavior and consequences of new coupling. The selected approach identifies ownership, affected contracts, material failure handling, and verification boundaries. An unresolved decision with materially different behavior or integration effects holds dependent work rather than becoming an implementation default.

<a id="accepted-baselines-and-new-knowledge-follow-distinct-paths"></a>

### Accepted baselines and new knowledge follow distinct paths

A task brief records the accepted source locators and Git baseline, task-specific evidence and scope, chosen approach, knowledge impact, pending questions, verification plan, and where execution resumes. It is temporary work context unless material durable meaning justifies Project Knowledge.

Before choosing a lifecycle handoff, the host checks whether accepted behavior and design already unambiguously cover the complete implementation scope. A bounded restoration retains diagnostic evidence of the deviation and repair scope. An already accepted feature retains its scenario, collaboration and design evidence, showing that material realization choices are covered rather than merely citing a goal or requirement. Both paths retain accepted source locators, Git baseline, applicability review and verification boundaries. Existing code/tests are evidence, not the acceptance source. Applicability review reuses existing acceptance; it does not accept new intent or require a nominal document.

New features ordinarily introduce a semantic delta. When new or disputed behavior, a material design choice/change, or important new durable reasoning remains, yield that proposed delta for definition and independent reconciliation before dependent implementation. When the accepted basis fully covers the work and no such delta remains, hand off the checked baseline directly for implementation without a nominal reconciliation pass.

The host carries the brief into separate definition, reconciliation or implementation entry points as applicable. The task workflow resumes with accepted sources and actual outcomes, revisiting the relevant diagnosis/design stage when a finding invalidates it. Existing `implement-change` supports newly accepted deltas and checked existing accepted behavior/design for specified features or restoration; it does not infer acceptance from an issue or a test.

<a id="task-completion-requires-specific-evidence-and-original-authority"></a>

### Task completion requires specific evidence and original authority

Apply active test-first, lint and verification policy. A defect needs regression evidence tied to the original failure or supported causal condition and relevant existing interactions. A feature needs observable acceptance and affected-function integration evidence, including material failure paths. Missing tools or environments, skipped checks, and later candidate changes remain limits; actual results bind to the revision delivered.

A final task return retains changed paths/revision, knowledge basis, diagnosis or design decision, actual checks, remaining limits, and unresolved questions. A changed finding returns to the appropriate task phase or reconciliation before dependent changes. Commit, push, PR/MR, issue writes, merge, release, and deployment follow the original caller's scope; selecting either task Skill does not grant them. Issue orchestration can supply scoped delivery authority while reusing these task workflows.

## Verification Items

<a id="assessment-distinguishes-missing-details-from-blockers"></a>

### Assessment distinguishes missing details from blockers

Verifies:

- [The next step follows from available evidence](../problem/task-specific-change-workflows.md#the-next-step-follows-from-available-evidence).

Scope:

- Agent use of the shared assessment in both workflows with direct requests, issue text and actual reads of project evidence.

Expected evidence:

- An unstructured defect report with a supported expectation and observable trigger proceeds to preparation despite absent optional details.
- A feature request labeled as a bug returns to the host with evidence for reclassification. An unsettled permission decision allows an independent review of existing permissions while holding dependent design.
- Once independent checks are exhausted, the brief explains the unresolved prerequisite and affected work. Assessment alone produces no implementation or tracker changes.

<a id="task-routing-retains-distinct-preparatory-work"></a>

### Task routing retains distinct preparatory work

Verifies:

- [Feature decisions account for existing behavior](../problem/task-specific-change-workflows.md#feature-decisions-account-for-existing-behavior).

Scope:

- Agent selection and feature preparation, including a misleading issue label.

Expected evidence:

- a Skill-guided scenario selects from actual intent, identifies acceptance scenarios and non-goals, traces cross-feature success/failure effects and applicable compatibility/transition concerns, and uses them to justify a design and integration scope rather than only emitting a generic lifecycle plan.

<a id="diagnosis-scenarios-discriminate-causal-explanations"></a>

### Diagnosis scenarios discriminate causal explanations

Verifies:

- [Defect investigation distinguishes causes from symptoms](../problem/task-specific-change-workflows.md#defect-investigation-distinguishes-causes-from-symptoms).

Scope:

- Agent-guided reproduction, competing hypotheses, experiments and repair selection.

Expected evidence:

- a bounded scenario retains the expected/observed distinction, checks that discriminate plausible causes, the supported mechanism and scope, and a repair/regression choice supported by that evidence;
- when actual execution or a tool interaction is the target, it remains real rather than replaced by a supplied success statement.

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

- Separate host-selected lifecycle tasks, task resumption, regression/integration evidence, and final return.

Expected evidence:

- a scenario retains the brief and pending dependencies across handoffs, resumes the correct task phase, ties actual check results to the candidate revision, and returns to diagnosis/design/acceptance after an invalidating discovery;
- code/test-tool success alone is not represented as adaptive workflow verification, and publication does not occur outside actual authorization.
