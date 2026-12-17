# Skill-Guided Issue Creation

## Capabilities and Architecture

<a id="issue-drafting-and-filing"></a>

### Issue drafting and filing

The public `create-issue` workflow guides an existing agent host from a natural-language report to a draft or an authorized GitHub or GitLab issue.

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

- The existing agent host owns both responsibilities. The `create-issue` Skill supplies instructions and provider references. It uses the internal [shared assessment at task entry](task-specific-change-workflows.md#shared-assessment-at-task-entry) without nesting other workflows.
- Connected tools or authenticated same-host CLIs and APIs perform exact searches, creation and reads. The host checks each required capability separately. Provider references preserve host and native issue identity using the same conventions as [cross-platform issue retrieval](issue-retrieval.md#cross-platform-issue-retrieval).

## Satisfies

- [Issue drafting and filing](#issue-drafting-and-filing) satisfies [Prepare a faithful issue draft](../problem/issue-creation.md#prepare-a-faithful-issue-draft), [Respect the requested filing scope](../problem/issue-creation.md#respect-the-requested-filing-scope) and [Account for existing issues and filing results](../problem/issue-creation.md#account-for-existing-issues-and-filing-results).

## Design and Decisions

<a id="separate-report-quality-from-permission-to-file"></a>

### Separate report quality from permission to file

The agent applies `assess-issue` and uses the local [Bug](../../.scaffold/templates/issue/bug.md) or [Feature](../../.scaffold/templates/issue/feature.md) prompts to organize the report. A useful report may document an unanswered implementation question. Assessment readiness neither authorizes filing nor determines whether a problem is worth reporting.

The agent removes sensitive details and template examples, checks the intended destination and visibility, and reuses explicit authorization within its scope. If a material filing prerequisite remains unresolved, the agent returns the draft and the missing prerequisite.

<a id="check-for-prior-effects-before-repeating-a-write"></a>

### Check for prior effects before repeating a write

Compare relevant existing issues by behavior and scope. A similar title alone cannot establish identity. Check the actual destination, native number or project-local IID, link, content and requested metadata against tracker evidence. A missing field or failed lookup after submission can coexist with successful creation. Retain the available identity and verify the original attempt before considering another write.

## Verification Items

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
