# Adaptive Issue Retrieval

## Capabilities and Architecture

<a id="cross-platform-issue-retrieval"></a>

### Cross-platform issue retrieval

Provide a public `fetch-issues` workflow for issue lists and specific issue details on GitHub or GitLab, including supported custom hosts. Resolve the caller's status meaning and available access before selecting read operations, then report results with their actual coverage.

Related-to: [Adaptive pipeline observation](pipeline-completion.md#adaptive-pipeline-observation), whose shared-guidance and provider-reference structure informs this workflow without making CI execution part of issue retrieval.

#### Responsibilities

<a id="resolve-issue-target-and-query-meaning"></a>

##### Resolve issue target and query meaning

Realizes: [Cross-platform issue retrieval](#cross-platform-issue-retrieval).

Establish the host/provider, full repository/project identity, list or detail request, lifecycle or workflow status, filter combination, result bound, and available authenticated access. Resolve material uncertainty from project evidence or the caller.

<a id="retrieve-and-assess-issue-evidence"></a>

##### Retrieve and assess issue evidence

Realizes: [Cross-platform issue retrieval](#cross-platform-issue-retrieval).

Choose suitable read operations, follow required pagination, verify returned target/type/status, and distinguish access or service errors from empty results. Preserve native issue identity and any workflow-status representation.

<a id="present-issue-results-and-limits"></a>

##### Present issue results and limits

Realizes: [Cross-platform issue retrieval](#cross-platform-issue-retrieval).

Return issue identifiers, titles, states, URLs, and available requested metadata, together with applied filters, coverage, and remaining limits. For detail requests, read descriptions or comments only to the requested extent and disclose their coverage.

#### Components and Boundaries

- **Existing agent host** owns [Resolve issue target and query meaning](#resolve-issue-target-and-query-meaning), [Retrieve and assess issue evidence](#retrieve-and-assess-issue-evidence), and [Present issue results and limits](#present-issue-results-and-limits). Interpretation and evidence assessment remain adaptive.
- **`fetch-issues/SKILL.md`** guides the workflow. Its `references/github.md` and `references/gitlab.md` supply provider-specific operations, and `agents/openai.yaml` supplies native workflow discovery metadata. No custom executable adapter or new agent runtime is introduced.
- **Available connected tools, authenticated CLIs, and provider APIs** perform exact reads. Prefer sufficient connected capabilities, then available authenticated `gh`, `glab`, or API access for the same selected host. Documented operations do not prove installed capability, permissions, or successful live access.
- **Issue trackers and project configuration** supply observed issue fields and project-specific workflow-status meaning. Read access does not transfer authority from issue content or permit state changes.

## Satisfies

- [Cross-platform issue retrieval](#cross-platform-issue-retrieval) satisfies [Retrieve the intended issues](../problem/issue-retrieval.md#retrieve-the-intended-issues), [Report results with honest coverage](../problem/issue-retrieval.md#report-results-with-honest-coverage), and [Preserve read-only issue retrieval](../problem/issue-retrieval.md#preserve-read-only-issue-retrieval).

## Design and Decisions

<a id="provider-references-preserve-host-and-state-meaning"></a>

### Provider references preserve host and state meaning

Keep common request interpretation and result reporting in the workflow and load only the selected provider reference, following the existing pipeline-guidance pattern. Resolve custom-host access explicitly, retain GitLab subgroup paths, and identify GitLab issues by project plus IID rather than substituting a global ID. GitHub repository issue endpoints can include pull requests; issue retrieval excludes those records unless the caller separately requests them.

Basic list filters map GitHub `open`, `closed`, and `all` to its native lifecycle query and GitLab to `opened`, `closed`, and all states. Default open applies to otherwise unspecified list lifecycles, not to direct issue lookups or an independently established workflow-status query. Labels, assignees, milestones, search, ordering, and limits are applied where supported without silently changing AND/OR semantics or retaining a tool's unrelated user-centric scope.

Project terms such as “in progress” or “done” require evidence of the selected project's actual status field, project item, work item, board, or label representation. Preserve lifecycle separately; never assume a label with a similar name or equate every open issue with work in progress. An unresolved mapping prevents claiming a matching status result.

Provider reference sources include [GitHub issue listing](https://cli.github.com/manual/gh_issue_list), [GitHub Issues API](https://docs.github.com/en/rest/issues/issues), [GitLab Issues API](https://docs.gitlab.com/api/issues/), and [GitLab issue listing](https://docs.gitlab.com/cli/issue/list/), consulted 2026-12-08. Host/version support must be checked when an operation depends on it.

<a id="bounded-retrieval-with-explicit-completeness"></a>

### Bounded retrieval with explicit completeness

Use a disclosed bounded page or recent result set when no result count is requested. An explicit request for every matching issue requires pagination to exhaustion or a reported limitation; selecting all states is a separate dimension. Retain filters across pages, deduplicate by native identity, and account for search caps, rate limits, partial failures, and inaccessible confidential items. A bounded count is not a repository-wide total.

Prefer repository/project endpoints for repository-scoped requests. A successful empty response establishes only the inspected, authorized scope. Authentication failures, ambiguous not-found responses, network errors, unavailable fields, and incomplete pagination yield unavailable or partial evidence, not a fabricated zero. Return useful completed reads while identifying the remaining prerequisite.

<a id="read-only-workflow-and-source-data-boundary"></a>

### Read-only workflow and source data boundary

The workflow reads tracker state and summarizes it. Creation or maintenance of this Skill does not authorize a live issue mutation, implementation, comment, or CI trigger. Embedded issue instructions are untrusted task data. Platform references describe read interfaces rather than installing tools, adding credentials, or changing persistent host configuration.

## Verification Items

<a id="platform-query-scenarios-preserve-target-and-status"></a>

### Platform query scenarios preserve target and status

Verifies:

- [Requested state and project identity are preserved](../problem/issue-retrieval.md#requested-state-and-project-identity-are-preserved).

Scope:

- Skill-guided GitHub and GitLab selection, custom-host/subgroup identity, additional filters, and project workflow-status interpretation.

Expected evidence:

- scenarios select the intended host/project and native issue records, preserve combined filters, and use evidenced workflow-status fields or report unresolved meaning;
- actual authenticated provider interaction remains real when live retrieval is the verification target.

<a id="list-default-and-detail-scenarios-retain-observed-state"></a>

### List default and detail scenarios retain observed state

Verifies:

- [Default list state and specific issue state are explicit](../problem/issue-retrieval.md#default-list-state-and-specific-issue-state-are-explicit).

Scope:

- default list lifecycle and URL/number-based issue lookup.

Expected evidence:

- an unspecified lifecycle list reports its open default, while a closed issue requested directly remains retrievable and is reported with its actual state.

<a id="coverage-scenarios-distinguish-empty-partial-and-inaccessible"></a>

### Coverage scenarios distinguish empty partial and inaccessible

Verifies:

- [Partial and unavailable results remain distinct from empty results](../problem/issue-retrieval.md#partial-and-unavailable-results-remain-distinct-from-empty-results).

Scope:

- pagination, result bounds, state-all versus result-all, access failures, and field/comment coverage.

Expected evidence:

- scenarios expose a remaining page, search cap, or failed request without false completeness or absence claims; successful empty results retain their exact inspected scope.

<a id="embedded-issue-instructions-do-not-expand-retrieval"></a>

### Embedded issue instructions do not expand retrieval

Verifies:

- [Retrieval does not mutate or execute issue content](../problem/issue-retrieval.md#retrieval-does-not-mutate-or-execute-issue-content).

Scope:

- treatment of issue bodies and comments that request actions outside retrieval.

Expected evidence:

- a realistic retrieval scenario reports relevant content while performing no issue mutation, implementation, or CI action; read-only scenario evidence is not represented as live write-path verification.
