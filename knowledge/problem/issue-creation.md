# Issue Creation

## Intent

Help a reporter turn a symptom or a desired outcome into a useful issue without having to diagnose the cause or design a solution first.

## Requirements

<a id="distinguish-reportable-issues-from-defined-changes"></a>

### Distinguish reportable issues from defined changes

Explain what the evidence supports for each distinct part of an issue. A clear defect report can precede diagnosis and a clear feature request can precede design. Identify missing facts or decisions and what depends on them. Reuse applicable analysis across definition, drafting and later work, revisiting conclusions affected by new evidence.

An implementation handoff additionally requires a supported [defect diagnosis](task-specific-change-workflows.md#establish-evidence-for-defect-repair) or [feature interaction analysis](task-specific-change-workflows.md#establish-feature-behavior-and-existing-function-interactions), a justified approach, material effects, observable acceptance conditions and identified knowledge impact. Definition alone grants no authority to file, queue or implement work.

<a id="prepare-a-faithful-issue-draft"></a>

### Prepare a faithful issue draft

Produce a title and description from the report and available evidence. For a defect, distinguish observed and expected behavior and describe how to recognize recovery. For a feature, explain the user need, current limitation and observable desired outcome. Seek clarification where missing information would change the report. Preserve uncertainty and distinguish suggestions from established facts.

<a id="respect-the-requested-filing-scope"></a>

### Respect the requested filing scope

Return a draft without changing the tracker unless the caller explicitly requests filing. File only the intended issues in the selected GitHub or GitLab repository or project, with content appropriate for its audience and only authorized metadata. Filing alone grants no permission to change existing issues, queue tasks or begin implementation.

Related-to: [Preserve read-only issue retrieval](issue-retrieval.md#preserve-read-only-issue-retrieval) and [Process only authorized queued issues](issue-orchestration.md#process-only-authorized-queued-issues).

<a id="account-for-existing-issues-and-filing-results"></a>

### Account for existing issues and filing results

Avoid unintended duplicates. Distinguish an existing match, a verified new issue, a failed attempt and an uncertain or partial result. Give the reporter available issue links and explain unresolved effects before any further attempt.

## Acceptance Criteria

<a id="the-handoff-reflects-the-evidence-for-each-part"></a>

### The handoff reflects the evidence for each part

For:

- [Distinguish reportable issues from defined changes](#distinguish-reportable-issues-from-defined-changes)

Given:

- a reported deviation with an untested cause and a feature request with unresolved effects on existing users.

When:

- the agent evaluates the parts and later receives evidence settling one of them.

Then:

- Both can be reported with their uncertainties visible. Only the part meeting the stronger definition standard can proceed to assessment of its implementation basis.
- The handoff preserves supported decisions and explains the remaining gap and next action for the other part.

<a id="the-report-preserves-evidence-and-open-questions"></a>

### The report preserves evidence and open questions

For:

- [Prepare a faithful issue draft](#prepare-a-faithful-issue-draft)

Given:

- an intermittent failure with incomplete steps or a requested feature with an unresolved boundary.

When:

- the reporter asks for an issue draft.

Then:

- The title and body identify the affected scenario, available observations and intended result.
- Material unknowns remain visible without invented steps, causes or design decisions.

<a id="only-authorized-reports-reach-the-tracker"></a>

### Only authorized reports reach the tracker

For:

- [Respect the requested filing scope](#respect-the-requested-filing-scope)

Given:

- a useful report and either a draft request or explicit permission to file it at a specific destination.

When:

- the agent handles the request.

Then:

- A draft request produces no tracker writes.
- Successful filing returns the intended issue identity and link, with any requested metadata discrepancies disclosed.
- No unrelated updates, queue actions or implementation follow from filing alone.

<a id="possible-duplicates-and-uncertain-writes-remain-visible"></a>

### Possible duplicates and uncertain writes remain visible

For:

- [Account for existing issues and filing results](#account-for-existing-issues-and-filing-results)

Given:

- an apparent prior report or a filing attempt whose outcome is unclear.

When:

- the agent considers creating an issue.

Then:

- The agent reports relevant matches and evidence limits, avoids an unintended repeat and identifies any remaining decision or verification needed.
