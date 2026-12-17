# Skill-Guided Issue Creation

## Capabilities and Architecture

<a id="issue-drafting-and-filing"></a>

### Issue drafting and filing

The existing agent host can prepare an issue definition with `define-issue` and then select `create-issue` separately for drafting or authorized GitHub or GitLab filing. Direct drafting and direct defect or feature work remain available.

#### Responsibilities

<a id="clarify-and-compose-the-report"></a>

##### Clarify and compose the report

Realizes: [Issue drafting and filing](#issue-drafting-and-filing).

Interpret the request, resolve gaps from evidence and targeted questions, and compose a report suitable for its audience.

<a id="control-and-verify-filing"></a>

##### Control and verify filing

Realizes: [Issue drafting and filing](#issue-drafting-and-filing).

Establish scope, target and capabilities, evaluate prior matches, and account for each authorized write and its outcome.

#### Components and Boundaries

- The existing agent host owns both responsibilities. The public `define-issue` Skill guides analysis. The public `create-issue` Skill supplies drafting instructions and provider references. Both use the internal [shared assessment at task entry](task-specific-change-workflows.md#shared-assessment-at-task-entry) without nesting other workflows.
- Connected tools or authenticated same-host CLIs and APIs perform exact searches, creation and reads. The host checks each required capability separately. Provider references preserve host and native issue identity using the same conventions as [cross-platform issue retrieval](issue-retrieval.md#cross-platform-issue-retrieval).

## Satisfies

- [Issue drafting and filing](#issue-drafting-and-filing) satisfies [Distinguish reportable issues from defined changes](../problem/issue-creation.md#distinguish-reportable-issues-from-defined-changes).
- [Issue drafting and filing](#issue-drafting-and-filing) satisfies [Prepare a faithful issue draft](../problem/issue-creation.md#prepare-a-faithful-issue-draft), [Respect the requested filing scope](../problem/issue-creation.md#respect-the-requested-filing-scope) and [Account for existing issues and filing results](../problem/issue-creation.md#account-for-existing-issues-and-filing-results).

## Design and Decisions

<a id="shared-issue-definition-standards"></a>

### Shared issue definition standards

The [Bug](../../.scaffold/skills/define-issue/references/bug.md) and [Feature](../../.scaffold/skills/define-issue/references/feature.md) references supply the analysis methods and completion standards used throughout issue preparation and task assessment. This keeps the criteria consistent even when reports use different templates.

For each part, the agent checks project evidence, separates observations from hypotheses, and identifies decisions in dependency order. Bug analysis tests competing causes against reproduction or diagnostic evidence. Feature analysis traces existing collaborations and compares viable approaches. The brief carries sources and revision, scope, rationale, effects, open questions, observable outcomes and knowledge impact. The host passes shareable findings to drafting and retains the evidence needed to recheck later work.

The agent assesses Ready for Reporting and Ready for Implementation separately from the next preparation action. A reportable bug can still need investigation. A fully defined change can still require independent reconciliation. Definition produces no tracker writes or knowledge acceptance.

After identifying observable acceptance conditions, the agent carries the [knowledge impact analysis](change-lifecycle-and-methods.md#knowledge-impact-before-candidate-edits) into the implementation proposal. A report alone can preserve unresolved knowledge impact without waiting for a full proposal.

<a id="separate-report-quality-from-permission-to-file"></a>

### Separate report quality from permission to file

The agent applies `assess-issue` and uses the local [Bug](../../.scaffold/templates/issue/bug.md) or [Feature](../../.scaffold/templates/issue/feature.md) prompts to organize the report. A useful report may document an unanswered implementation question. Assessment readiness neither authorizes filing nor determines whether a problem is worth reporting.

The agent removes sensitive details and template examples, checks the intended destination and visibility, and reuses explicit authorization within its scope. If a material filing prerequisite remains unresolved, the agent returns the draft and the missing prerequisite.

<a id="check-for-prior-effects-before-repeating-a-write"></a>

### Check for prior effects before repeating a write

Compare relevant existing issues by behavior and scope. A similar title alone cannot establish identity. Check the actual destination, native number or project-local IID, link, content and requested metadata against tracker evidence. A missing field or failed lookup after submission can coexist with successful creation. Retain the available identity and verify the original attempt before considering another write.

## Verification Items

<a id="consistent-assessment-across-issue-handoffs"></a>

### Consistent assessment across issue handoffs

Verifies:

- [The handoff reflects the evidence for each part](../problem/issue-creation.md#the-handoff-reflects-the-evidence-for-each-part)

Scope:

- Agent use of both reference guides and actual project evidence during definition, drafting and task entry.

Expected evidence:

- The same evidence supports consistent conclusions across handoffs. A supported cause and bounded repair can advance the defect while an unsettled compatibility choice still holds the feature design.
- A changed contract reopens affected conclusions while unrelated decisions remain available. Definition alone makes no tracker or implementation changes.

<a id="drafting-from-incomplete-reports"></a>

### Drafting from incomplete reports

Verifies:

- [The report preserves evidence and open questions](../problem/issue-creation.md#the-report-preserves-evidence-and-open-questions)

Scope:

- Agent interpretation of a defect and a feature using the shared assessment and local prompts.

Expected evidence:

- Drafts retain the last observed failure or the requested user outcome, distinguish unverified suggestions and surface material questions. No tracker write occurs.

<a id="authorized-creation-and-readback"></a>

### Authorized creation and readback

Verifies:

- [Only authorized reports reach the tracker](../problem/issue-creation.md#only-authorized-reports-reach-the-tracker)

Scope:

- Real agent and tracker interactions in authorized test projects on GitHub and GitLab.

Expected evidence:

- The stored issue matches the intended target and sanitized report. Its native identity and URL match the returned result. Requested metadata is verified or discrepancies are disclosed. The agent performs no unrequested follow-up actions.

<a id="duplicate-and-interruption-handling"></a>

### Duplicate and interruption handling

Verifies:

- [Possible duplicates and uncertain writes remain visible](../problem/issue-creation.md#possible-duplicates-and-uncertain-writes-remain-visible)

Scope:

- Agent decisions with a plausible existing match, a lost creation response or an unavailable verification read.

Expected evidence:

- The agent compares available evidence, reports verified matches or remaining uncertainty and avoids blind retries.
