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
- [Cross-platform issue retrieval](#cross-platform-issue-retrieval) satisfies [Distinguish membership evidence from other issue links](../problem/issue-retrieval.md#distinguish-membership-evidence-from-other-issue-links) and [Separate queue discovery from investigation](../problem/issue-retrieval.md#separate-queue-discovery-from-investigation).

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

<a id="queue-discovery-and-assigned-evidence"></a>

### Queue discovery and assigned evidence

Direct callers and [issue orchestration](issue-orchestration.md) use the same read-only `fetch-issues` contract. The agent checks target, filters, ordering, requested fields, bound and currency of prior evidence. Reuse applicable pages and fetch gaps. Return source and coverage by query. A list cannot establish current ownership for a claim.

- For discovery, restrict reads to identity, lifecycle, status, queue signals and other fields needed for selection. Deduplicate across queues by provider, actual host, full namespace and project, and native number or IID. Retain each matching source. For reassessment use the `needs-reassessment` label by default. An explicit project label, status, project field or queue mapping replaces it. Preserve the underlying status or report why it cannot be recovered. Report ambiguous mappings, unavailable labels or unreadable fields as limits. Discovery and recovery of ongoing work add no comment scans.
- For an assigned inquiry, read the requested relationships, specific comments or relevant history, including closed work. Keep notification, source revision, exact supersession claim and response backlinks distinct. Report gaps for each source. The agent supplies evidence to [cross-issue change propagation](cross-issue-change-propagation.md) and orchestration without deciding effect, dispatch or acceptance. There is no background monitoring.
- Check [two-level issue relationships](issue-creation.md#two-level-issue-relationships) by comparing native child and parent evidence independently with Work Items and Parent in the respective bodies. GitLab ordinary issues with verified reciprocal links provide expected Markdown membership. Distinguish permitted fallback from missing native proof. Preserve conflicting targets and affected issues, including visibility limits. Keep dependencies and References separate even when they point to the same issue.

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

<a id="directed-membership-across-providers"></a>

### Directed membership across providers

Verifies:

- [Distinct sources reveal missing or contradictory parents](../problem/issue-retrieval.md#distinct-sources-reveal-missing-or-contradictory-parents)

Scope:

- Real, authorized GitHub and GitLab reads of native and body evidence across repositories, hosts and subgroups.

Expected evidence:

- The agent verifies both directions where available, distinguishes GitLab ordinary issue links from generic Linked Items, and reports disagreements, inaccessible sides and closed issue identity without merging same-number issues.

<a id="read-only-the-selected-queue-fields"></a>

### Read only the selected queue fields

Verifies:

- [Reassessment appears independently of work status](../problem/issue-retrieval.md#reassessment-appears-independently-of-work-status)

Scope:

- Direct and reused candidate queries on equivalent visible data under default, overridden and unavailable marker configurations.

Expected evidence:

- Results preserve ordering, native identity, match reasons, review status and limits. Query traces show no added comment reads, ownership claims or assignments. Prior usable pages remain in scope when another page fails.

<a id="follow-requested-discussion-pages"></a>

### Follow requested discussion pages

Verifies:

- [Historical handoffs retain their versions and limits](../problem/issue-retrieval.md#historical-handoffs-retain-their-versions-and-limits)

Scope:

- Agent and provider interaction for a selected issue with versioned comments, notifications and response links on separate pages.

Expected evidence:

- The agent returns locatable sources and reported replacement scope. Partial history or a summary alone leaves explicit unknowns. No comment is executed or published.
