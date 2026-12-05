# Pipeline Completion

## Intent

Pipeline assistance should determine whether the requested project outcome has occurred. A successful CI run may be sufficient for one request, while another requires an authorized manual continuation or evidence from a deployed environment. Pipeline platform and completion meaning are independent concerns.

## Actors and Goals

- **Project maintainer**: follow the intended pipeline and receive evidence that the project's requested outcome is complete, or a precise explanation of what remains.

## Requirements

<a id="respect-project-defined-completion"></a>

### Respect project-defined completion

Pipeline assistance must establish completion conditions from the request and applicable project guidance and evaluate actual outcomes against those conditions. It must accept required CI success as sufficient when that is the requested outcome, and require destination evidence when publication or deployment is part of that outcome. It must not impose npm, a release service, or a cloud deployment check on unrelated projects, nor infer complete deployment from a green pipeline alone. Materially missing or conflicting completion conditions must remain unresolved rather than be invented.

Relationships:

- Satisfied-by: [Adaptive pipeline observation](../solution/pipeline-completion.md#adaptive-pipeline-observation).
- Related-to: [Confirm requested tagged release outcomes](package-release.md#confirm-requested-tagged-release-outcomes).

<a id="follow-the-intended-pipeline-across-platforms"></a>

### Follow the intended pipeline across platforms

Pipeline assistance must support GitHub and GitLab projects without confusing host, project, ref, source commit, pipeline, or current execution identity. Custom hosts and explicitly configured CI destinations must not be rejected or replaced merely because they differ from a public hosting service or repository remote. A platform's documented support must remain distinct from available authenticated access and completed verification; unavailable access must not produce a success claim.

Relationships:

- Satisfied-by: [Adaptive pipeline observation](../solution/pipeline-completion.md#adaptive-pipeline-observation).

<a id="preserve-required-gates-and-visible-partial-outcomes"></a>

### Preserve required gates and visible partial outcomes

Pipeline assistance must distinguish required continuation or approval from optional jobs according to the requested outcome. It may continue an authorized manual operation, but must not bypass an independent human approval or treat waiting as completed work. Monitoring and recovery must be bounded, retain completed external effects, and report failures or uncertain results before repeating writes. Existing authorization remains effective for in-scope operations; unrelated publication, source changes, and destructive recovery must not be inferred from a monitoring request.

Relationships:

- Satisfied-by: [Adaptive pipeline observation](../solution/pipeline-completion.md#adaptive-pipeline-observation).

## Acceptance Criteria

<a id="ci-only-completion-needs-no-publication"></a>

### CI-only completion needs no publication

For:

- [Respect project-defined completion](#respect-project-defined-completion)

Given:

- project guidance and the request establish successful required CI checks as the complete outcome.

When:

- the intended execution completes those checks successfully.

Then:

- assistance reports completion with matching execution evidence without requiring a package release or deployment.

<a id="external-completion-needs-destination-evidence"></a>

### External completion needs destination evidence

For:

- [Respect project-defined completion](#respect-project-defined-completion)

Given:

- the requested outcome includes a published artifact or an updated target environment, with its expected identity and verification conditions established.

When:

- the pipeline reports success.

Then:

- assistance checks the required destination identity and content or behavior before reporting completion; missing or mismatched destination evidence remains an explicit incomplete or failed outcome.

<a id="platform-observation-retains-exact-identity-and-access-limits"></a>

### Platform observation retains exact identity and access limits

For:

- [Follow the intended pipeline across platforms](#follow-the-intended-pipeline-across-platforms)

Given:

- a request identifies a GitHub or GitLab pipeline context, potentially on a custom host, with other runs or projects sharing the same ref or commit.

When:

- assistance selects and follows the execution.

Then:

- it retains the intended host, project, ref, source, execution, and current retry identity, follows required downstream work, and reports unavailable tools, authority, or evidence without substituting an unrelated successful run.

<a id="manual-continuation-respects-required-outcomes-and-authority"></a>

### Manual continuation respects required outcomes and authority

For:

- [Preserve required gates and visible partial outcomes](#preserve-required-gates-and-visible-partial-outcomes)

Given:

- execution includes required or optional manual jobs, or a required independent approval.

When:

- assistance determines its next action.

Then:

- it starts only required, already authorized continuations; it exposes required unresolved approval as waiting and does not start or block on an optional job solely because that job exists.

<a id="recovery-preserves-confirmed-and-uncertain-effects"></a>

### Recovery preserves confirmed and uncertain effects

For:

- [Preserve required gates and visible partial outcomes](#preserve-required-gates-and-visible-partial-outcomes)

Given:

- monitoring reaches its deadline or a pipeline operation fails after some external work may have completed.

When:

- assistance reports or attempts recovery.

Then:

- it separates completed, waiting, failed, and unverified stages; any retry follows diagnosis and verified prior state within authorization and a bounded retry policy, without overwriting conflicting content or silently repeating uncertain writes.
